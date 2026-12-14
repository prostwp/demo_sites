import fs from 'node:fs'
import path from 'node:path'
import net from 'node:net'
import { once } from 'node:events'
import { PNG } from 'pngjs'
import pixelmatch from 'pixelmatch'
import * as pw from 'playwright'
import lighthouse from 'lighthouse'
import { links, checkLinks } from './static.js'

export const devices = [
  ['iPhone SE', 375, 667, 'webkit', 'iPhone SE'],
  ['iPhone 15', 393, 852, 'webkit', 'iPhone 15'],
  ['Pixel 7', 412, 915, 'chromium', 'Pixel 7'],
  ['iPad', 768, 1024, 'webkit', 'iPad (gen 7)'],
  ['ПК 1440', 1440, 900, 'chromium'],
  ['ПК 1920', 1920, 1080, 'firefox'],
]

export async function launch(engine) {
  if (engine !== 'chromium') return { browser: await pw[engine].launch({ timeout: 20000 }) }
  const probe = net.createServer().listen(0, '127.0.0.1')
  await once(probe, 'listening')
  const port = probe.address().port
  await new Promise((resolve) => probe.close(resolve))
  const browser = await pw.chromium.launch({
    timeout: 20000,
    args: [
      '--remote-debugging-port=' + port,
      '--enable-unsafe-swiftshader',
      '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1',
      '--proxy-server=http://127.0.0.1:1',
      '--proxy-bypass-list=127.0.0.1',
    ],
  })
  return { browser, port }
}

export async function audit(url, port, type, add) {
  const limits = { performance: 80, accessibility: 90, 'best-practices': 90 }
  if (type === 'prod') limits.seo = 90
  const { lhr } = await lighthouse(url, {
    port,
    logLevel: 'error',
    onlyCategories: Object.keys(limits),
    formFactor: 'mobile',
    screenEmulation: { mobile: true, width: 393, height: 852, deviceScaleFactor: 3, disabled: false },
    emulatedUserAgent: pw.devices['iPhone 15'].userAgent,
  })
  if (lhr.runtimeError) throw Error(lhr.runtimeError.message)
  for (const [name, min] of Object.entries(limits)) {
    const category = lhr.categories[name]
    if (category.score == null) throw Error('Нет оценки ' + name)
    const score = Math.round(category.score * 100)
    const notes = category.auditRefs
      .map((x) => lhr.audits[x.id])
      .filter((x) => x?.score != null && x.score < 0.9)
      .slice(0, 5)
      .map((x) => x.id)
    add(
      'Lighthouse',
      `${name} ${score}/100, минимум ${min}` + (score < min ? ' · ' + notes.join(', ') : ''),
      score < min ? 'fail' : 'pass',
    )
  }
}

// These functions are serialized into the page by Playwright.
export async function revealContent() {
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
  const move = (top) => window.scrollTo({ top, left: 0, behavior: 'instant' })
  move(0)
  try {
    for (let step = 0; step < 250; step++) {
      await wait(150)
      const bottom = document.documentElement.scrollHeight - window.innerHeight
      if (window.scrollY >= bottom - 0.5) return
      move(Math.min(bottom, window.scrollY + window.innerHeight))
    }
    throw Error('Не удалось дойти до конца страницы за 250 шагов')
  } finally {
    move(0)
    await wait(800)
    await document.fonts.ready
  }
}

export function layout(viewport) {
  const phone = viewport < 500
  const errors = []
  const name = (el) =>
    el.localName +
    (el.id ? '#' + el.id : el.classList.length ? '.' + [...el.classList].join('.') : '') +
    ' ' +
    (el.innerText || el.ariaLabel || '').trim().slice(0, 35)
  const width = document.documentElement.scrollWidth
  if (width !== innerWidth || innerWidth !== viewport) {
    const out = [...document.body.querySelectorAll('*')]
      .filter((e) => e.getBoundingClientRect().right > innerWidth + 0.5)
      .sort((a, b) => b.getBoundingClientRect().right - a.getBoundingClientRect().right)
    errors.push([
      'Ширина',
      `Документ ${width} px, окно ${innerWidth} px, профиль ${viewport} px · ${out.slice(0, 5).map(name).join(', ') || 'body'}`,
    ])
  }
  // DOM position distinguishes buttons with identical labels across viewport sizes.
  const identity = (el) => {
    const parts = []
    for (let node = el; node; node = node.parentElement) {
      if (!node.parentElement || node === document.body) {
        parts.unshift(node.localName)
        break
      }
      if (node.id) {
        parts.unshift('#' + node.id)
        break
      }
      parts.unshift(
        node.localName + ':nth-child(' + (1 + [...node.parentElement.children].indexOf(node)) + ')',
      )
    }
    return parts.join(' > ')
  }
  const hidden = new Set()
  for (const el of document.body.querySelectorAll('*')) {
    const r = el.getBoundingClientRect()
    const css = getComputedStyle(el)
    if (!r.width || !r.height || css.visibility !== 'visible' || el.closest('[hidden]')) continue
    const text = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())
    if (text) {
      // A section can hide all its children even when their own opacity is 1.
      for (let node = el; node; node = node.parentElement) {
        const opacity = parseFloat(getComputedStyle(node).opacity)
        if (opacity < 0.1) {
          if (!hidden.has(node)) {
            hidden.add(node)
            errors.push([
              'Контент',
              name(node) + ' · контент не появился после прокрутки, opacity ' + opacity,
              'fail',
              identity(node),
            ])
          }
          break
        }
      }
    }
    if (!phone || el.checkVisibility?.({ opacityProperty: true }) === false) continue
    const inline =
      el.matches('a:not([role=button])') &&
      (el.closest('p') ||
        (css.display === 'inline' &&
          [...el.parentElement.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())))
    const side = Math.min(r.width, r.height)
    if (
      !inline &&
      side < 44 &&
      el.matches('a[href],button,[role=button],input[type=submit],input[type=button]')
    ) {
      const small = side < 32
      errors.push([
        'Касания',
        name(el) +
          ' · ' +
          r.width.toFixed(1) +
          '×' +
          r.height.toFixed(1) +
          (small ? ' px, минимум 32×32' : ' px, желательно 44×44'),
        small ? 'fail' : 'warn',
        identity(el),
      ])
    }
    if (!text && !el.matches('input[placeholder],textarea[placeholder]')) continue
    const min = /mono|courier|menlo/i.test(css.fontFamily) ? 11 : 12
    if (parseFloat(css.fontSize) < min)
      errors.push([
        'Текст',
        name(el) + ' · ' + css.fontSize + ', минимум ' + min + ' px',
        'fail',
        identity(el),
      ])
  }
  return errors
}

export function compare(bytes, key, base, out, update, add) {
  const file = path.join(base, key + '.png')
  if (update || !fs.existsSync(file)) {
    fs.mkdirSync(base, { recursive: true })
    fs.writeFileSync(file, bytes)
    add('Вид', update ? 'Эталон обновлён' : 'Создан первый эталон, сравнения ещё нет', 'warn')
    return
  }
  const a = PNG.sync.read(fs.readFileSync(file)),
    b = PNG.sync.read(bytes)
  if (a.width !== b.width || a.height !== b.height)
    return add('Вид', `Размер изменился с ${a.width}×${a.height} до ${b.width}×${b.height}`)
  const diff = new PNG({ width: a.width, height: a.height })
  const fraction =
    pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0.15 }) / (a.width * a.height)
  if (fraction > 0.003) {
    fs.writeFileSync(path.join(out, key + '-diff.png'), PNG.sync.write(diff))
    add('Вид', `Изменилось ${(fraction * 100).toFixed(2)}% пикселей, предел 0,3% · ${key}-diff.png`)
  }
}

async function smoke(page, s, add) {
  if (s.canvas) {
    const canvas = page.locator(s.canvas)
    await canvas.scrollIntoViewIfNeeded()
    await page.waitForTimeout(600)
    const { data } = PNG.sync.read(await canvas.screenshot())
    let min = 255,
      max = 0
    for (let i = 0; i < data.length; i += 4) {
      const l = (data[i] + data[i + 1] + data[i + 2]) / 3
      min = Math.min(l, min)
      max = Math.max(l, max)
    }
    if (max - min < 3) add('Интерактив', s.canvas + ' — однотонный canvas, не видно 3D')
  }
  if (s.button) {
    const btn = page.locator(s.button)
    const state = () => (s.hash ? new URL(page.url()).hash : btn.getAttribute(s.attribute))
    const before = await state()
    await btn.click()
    const expected = s.hash || s.expected
    await page
      .waitForFunction(
        ({ button, attribute, hash, expected }) =>
          (hash ? location.hash : document.querySelector(button).getAttribute(attribute)) === expected,
        { ...s, expected },
        { timeout: 2000 },
      )
      .catch(() => {})
    if (
      before === expected ||
      (await state()) !== expected ||
      (s.hash && !(await page.locator(s.hash).count()))
    )
      add('Интерактив', s.button + ' — нет перехода в ' + expected)
  }
  if (s.field) {
    const value = 'Ш'.repeat(120),
      field = page.locator(s.field)
    await field.fill(value)
    const fits = await page.evaluate(({ field, output, container }) => {
      const list = [
        document.querySelector(field),
        document.querySelector(container),
        document.documentElement,
      ]
      return (
        list.every((e) => e.scrollWidth <= e.clientWidth + 1) &&
        document.querySelector(output).textContent === list[0].value
      )
    }, s)
    if (!fits || (await field.inputValue()) !== value)
      add('Интерактив', s.field + ' — 120 символов обрезаны или выходят за границы')
  }
}

export async function testPage({
  browser,
  device,
  url,
  site,
  add,
  key,
  out,
  base,
  update,
  cache,
  referenceOnly,
}) {
  const [, width, height, , profile] = device
  fs.mkdirSync(out, { recursive: true })
  const context = await browser.newContext({
    ...pw.devices[profile],
    viewport: { width, height },
    screen: { width, height },
    reducedMotion: 'reduce',
    locale: 'ru-RU',
    timezoneId: 'Europe/Moscow',
    serviceWorkers: 'block',
  })
  try {
    const page = await context.newPage()
    page.setDefaultTimeout(8000)
    await page.clock.setFixedTime(new Date('2026-12-14T10:00:00Z'))
    await context.route('**/*', (route) => {
      const target = new URL(route.request().url())
      if (target.origin === url.origin) return route.continue()
      add('Ресурсы', 'Заблокирован внешний ресурс ' + target.hostname)
      return route.fulfill({ status: 200, contentType: 'text/css', body: '' })
    })
    await context.routeWebSocket('**/*', (socket) => socket.close())
    page.on('console', (m) => {
      if (m.type() === 'error') add('JS', m.location().url + ' ' + m.text())
    })
    page.on('pageerror', (e) =>
      add('JS', 'Ошибка JavaScript · ' + e.message + ' ' + (e.stack?.split('\n')[1] || '')),
    )
    page.on('requestfailed', (r) => add('Сеть', r.url() + ' ' + r.failure()?.errorText))
    page.on('response', (r) => {
      if (r.status() >= 400) add('Сеть', r.url() + ' HTTP ' + r.status())
    })
    const response = await page.goto(url.href, { waitUntil: 'load', timeout: 20000 })
    if (response?.status() !== 200) throw Error('HTTP ' + response?.status() + ' · ' + url.pathname)
    const broken = await page.evaluate(async () => {
      document.querySelectorAll('img').forEach((el) => (el.loading = 'eager'))
      await Promise.all([...document.images].map((el) => el.decode().catch(() => {})))
      await document.fonts.ready
      return [...document.images].filter((el) => !el.naturalWidth).map((el) => el.currentSrc || el.src)
    })
    for (const src of broken) add('Ссылки', 'Не декодируется картинка ' + src)
    await page.evaluate(revealContent)
    for (const item of await page.evaluate(layout, width)) add(...item)
    await checkLinks(await page.evaluate(links), url, add, cache)
    const bytes = await page.screenshot({
      path: path.join(out, key + '.png'),
      fullPage: true,
      animations: 'disabled',
      scale: 'css',
    })
    compare(bytes, key, base, out, update, add)
    if (referenceOnly) return
    try {
      await smoke(page, site.smoke || {}, add)
    } catch (e) {
      add(
        'Интерактив',
        'Не удалось проверить ' + JSON.stringify(site.smoke) + ' · ' + e.message.slice(0, 350),
      )
    }
    await page.waitForTimeout(150)
  } finally {
    await context.close()
  }
}
