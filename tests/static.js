import fs from 'node:fs'
import path from 'node:path'
import http from 'node:http'
import { once } from 'node:events'
import { spawnSync } from 'node:child_process'
import { parseHTML } from 'linkedom'
import { parse } from 'acorn'
import mime from 'mime-types'
import rules from './impeccable-rules.json' with { type: 'json' }

export async function serve(root) {
  root = fs.realpathSync(root)
  const server = http.createServer((req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost')
      const parts = decodeURIComponent(url.pathname).split('/').filter(Boolean)
      if (parts.some((x) => x.startsWith('.') || ['node_modules', 'tests'].includes(x))) throw Error()
      let file = path.join(root, ...parts)
      if (fs.statSync(file).isDirectory()) file = path.join(file, 'index.html')
      if (!fs.realpathSync(file).startsWith(root + path.sep) || !fs.statSync(file).isFile()) throw Error()
      res.setHeader(
        'Content-Security-Policy',
        "default-src 'self' data: blob: 'unsafe-inline' 'unsafe-eval'; form-action 'self'; base-uri 'self'",
      )
      res.setHeader('X-DNS-Prefetch-Control', 'off')
      res.setHeader('content-type', mime.contentType(path.extname(file)) || 'application/octet-stream')
      res.end(fs.readFileSync(file))
    } catch {
      res.writeHead(404).end()
    }
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  return { server, origin: 'http://127.0.0.1:' + server.address().port }
}

const patterns = {
  Telegram: /(?:bot)?\d{5,16}:[\w-]{10,}/i,
  'приватный ключ': /-----BEGIN [\w ]*PRIVATE KEY-----/,
  'ключ API':
    /(?:AIza[\w-]{35}|AKIA[A-Z0-9]{16}|gh[pousr]_[\w]{30,}|github_pat_[\w]{40,}|sk[-_][\w-]{16,}|(?:api[_-]?key|access[_-]?token|client[_-]?secret|bot[_-]?token)["']?\s*[:=]\s*["']?[\w.-]{8,})/i,
}
export function redact(message) {
  for (const re of Object.values(patterns))
    message = message.replace(new RegExp(re.source, re.flags + 'g'), '[скрыто]')
  return message
}
export function scan(root, site, add) {
  const dir = path.join(root, site.path)
  const targets = site.assets ? [...site.pages, ...site.assets] : ['.']
  const inputs = []
  function visit(file) {
    const name = path.relative(root, file)
    if (/^\.env(?:\.|$)/.test(path.basename(file))) add('Секреты', name + ' — файл окружения')
    const stat = fs.lstatSync(file)
    if (stat.isSymbolicLink()) return add('Секреты', name + ' — ссылка не проверена')
    if (stat.isDirectory()) {
      for (const entry of fs.readdirSync(file)) {
        if (['.git', 'node_modules', 'tests', '.github'].includes(entry) && file === root) continue
        visit(path.join(file, entry))
      }
      return
    }
    const text = fs.readFileSync(file, 'latin1')
    for (const [label, re] of Object.entries(patterns)) {
      const match = re.exec(text)
      if (match)
        add(
          'Секреты',
          name +
            ':' +
            text.slice(0, match.index).split('\n').length +
            ' — возможный секрет (' +
            label +
            '), значение скрыто',
        )
    }
    if (/\.(css|html?|m?js|svg)$/i.test(file)) {
      if (
        /(?:https?:)?\/\/(?:fonts\.(?:googleapis|gstatic)\.com|(?:[\w.-]*\.)?(?:jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com)|cdn\.[\w.-]+)\//i.test(
          text,
        )
      )
        add('Ресурсы', name + ' — Google Fonts или внешний CDN')
      if (/\.css$/i.test(file) && /(?:@import\s+|url\()\s*['"]?(?:https?:)?\/\//i.test(text))
        add('Ресурсы', name + ' — внешний ресурс CSS')
      if (!/\/vendor\/|\.min\.js$/.test(file)) inputs.push(name)
    }
  }
  for (const entry of targets) visit(path.join(dir, entry))
  // Root landing pages share their directory with unrelated sites.
  if (site.assets)
    for (const entry of fs.readdirSync(dir, { withFileTypes: true }))
      if (entry.isFile() && ![...targets, '.git', 'package.json', 'package-lock.json'].includes(entry.name))
        visit(path.join(dir, entry.name))
  const result = spawnSync(
    path.resolve('node_modules/.bin/impeccable'),
    ['detect', '--no-config', '--json', ...inputs],
    {
      cwd: root,
      encoding: 'utf8',
      timeout: 60000,
      maxBuffer: 8e6,
    },
  )
  if (![0, 2].includes(result.status) || !result.stdout.trim())
    throw Error('impeccable detect ' + (result.error || result.stderr))
  for (const hit of JSON.parse(result.stdout)) {
    const rule = hit.antipattern
    add(
      'Impeccable',
      `${path.relative(root, hit.file)}:${hit.line} — ${rules.fail[rule] || rule} · ${hit.snippet || ''}`,
      rules.fail[rule] ? 'fail' : rules.warn.includes(rule) ? 'warn' : rules.unknown,
    )
  }
}

export function links(doc = document) {
  const items = []
  for (const el of doc.querySelectorAll(
    'a[href],area[href],link[href],img,script[src],source[srcset],image[href],video[poster]',
  )) {
    const attr = ['href', 'src', 'poster'].find((a) => el.hasAttribute(a))
    if (attr) {
      const metadata =
        el.localName === 'link' && /^(canonical|alternate|author|license)$/i.test(el.getAttribute('rel'))
      items.push([metadata ? 'a' : el.localName, el.getAttribute(attr)])
    }
    const set = el.getAttribute('srcset')
    if (set && !set.includes('data:'))
      for (const part of set.split(',')) items.push(['srcset', part.trim().split(/\s+/)[0]])
    if (el.localName === 'img' && !attr && !set) items.push(['img', ''])
  }
  return items
}

export async function checkLinks(items, url, add, cache) {
  for (const [kind, value] of items) {
    try {
      if (!value?.trim() || /^(https?:)?\/\/(?:\/|\s|$)/i.test(value)) throw Error()
      const target = new URL(value, url)
      if (target.protocol === 'data:' || target.protocol === 'blob:') continue
      if (target.protocol === 'mailto:' && /^[^@\s]+@[^@\s]+$/.test(target.pathname)) continue
      if (target.protocol === 'tel:' && /^\+?[\d() -]+$/.test(target.pathname)) continue
      if (!['https:', 'http:'].includes(target.protocol)) throw Error()
      if (target.origin !== new URL(url).origin) {
        if (!['a', 'area'].includes(kind)) add('Ресурсы', kind + ' — внешний ресурс ' + target.hostname)
        continue
      }
      target.hash = ''
      if (!cache.has(target.href)) {
        const res = await fetch(target, { redirect: 'manual', signal: AbortSignal.timeout(5000) })
        await res.body?.cancel()
        cache.set(target.href, res.status)
      }
      const code = cache.get(target.href)
      if (code !== 200) add('Ссылки', kind + ' ' + value + ' — HTTP ' + code)
    } catch {
      add('Ссылки', kind + ' — неверный или недоступный адрес ' + value)
    }
  }
}

export async function inspect(url, site, add, cache) {
  const res = await fetch(url)
  if (res.status !== 200) throw Error(url + ' HTTP ' + res.status)
  const source = await res.text()
  const { document: d } = parseHTML(source)
  const meta = (name) =>
    [...d.querySelectorAll('meta')]
      .filter((el) => el.name?.toLowerCase() === name || el.getAttribute('name')?.toLowerCase() === name)
      .map((el) => el.getAttribute('content'))
      .join(' ')
      .trim()
  const noindex = /\b(noindex|none)\b/i.test(meta('robots'))
  if (site.type === 'demo') {
    if (!noindex) add('SEO', 'Нет noindex')
  } else {
    if (noindex) add('SEO', 'Запрет индексации noindex')
    const canonical = d.querySelector('link[rel=canonical]')?.getAttribute('href')
    if (!/^https:\/\/[^/\s]+/i.test(canonical) || !URL.canParse(canonical))
      add('SEO', 'Нужен абсолютный canonical https://')
    if (
      !/^[^|]*\S\s+[^|]*\S\s+\|\s+[^|]+$/.test(d.title.trim()) ||
      (site.city && !d.title.includes(site.city))
    )
      add('SEO', 'Нужен title «услуга город | название»')
    if (d.querySelectorAll('h1').length !== 1) add('SEO', 'Нужен один h1')
    if (d.documentElement.getAttribute('lang') !== 'ru') add('SEO', 'Нужен lang="ru"')
    if (!site.city) add('SEO', 'Укажите в sites.json поле city в форме из title')
    if (!meta('description')) add('SEO', 'Нет description')
  }
  let cursor = 0
  for (const script of d.querySelectorAll('script:not([src])')) {
    const offset = source.indexOf(script.textContent, cursor)
    cursor = offset + script.textContent.length
    if (
      !['', 'module', 'text/javascript', 'application/javascript'].includes(script.getAttribute('type') || '')
    )
      continue
    const ast = parse(script.textContent, {
      ecmaVersion: 'latest',
      sourceType: script.getAttribute('type') === 'module' ? 'module' : 'script',
      locations: true,
    })
    for (const node of ast.body)
      if (node.type === 'ThrowStatement')
        add(
          'JS',
          'Безусловный throw во встроенном скрипте, строка ' +
            (source.slice(0, offset).split('\n').length - 1 + node.loc.start.line),
        )
  }
  await checkLinks(links(d), url, add, cache)
  return [...d.querySelectorAll('body > div[style],body > section[style],body > main[style]')]
    .filter(
      (el) =>
        !el.hidden && !el.style.maxWidth && el.style.display !== 'none' && /^\d+px$/.test(el.style.width),
    )
    .map((el) => [el.localName + (el.id ? '#' + el.id : ''), parseInt(el.style.width)])
}
