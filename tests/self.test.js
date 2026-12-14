import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { PNG } from 'pngjs'
import { compare } from './browser.js'
import { serve, inspect, scan } from './static.js'
import vm from 'node:vm'
import { parseHTML } from 'linkedom'
import { layout, revealContent } from './browser.js'
import { report } from './report.js'

const temp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-test-'))

test('Эталон создаётся, совпадает, ловит разницу и обновляется', () => {
  const dir = temp()
  const image = new PNG({ width: 20, height: 20 })
  const check = (update = false) => {
    const notes = []
    compare(PNG.sync.write(image), 'example', dir, dir, update, (_, message, status = 'fail') =>
      notes.push(status),
    )
    return notes
  }
  image.data.fill(255)
  assert.deepEqual(check(), ['warn'])
  assert.deepEqual(check(), [])
  image.data.fill(0, 0, 800)
  for (let i = 3; i < 800; i += 4) image.data[i] = 255
  assert.deepEqual(check(), ['fail'])
  assert.ok(fs.existsSync(path.join(dir, 'example-diff.png')))
  assert.deepEqual(check(true), ['warn'])
  assert.deepEqual(check(), [])
})

test('Продакшен, запрет индексации, локальный HTTP и недоступность служебных путей', async (t) => {
  const dir = temp()
  fs.writeFileSync(path.join(dir, '.env'), 'test')
  const { server, origin } = await serve(dir)
  t.after(() => server.close())
  assert.equal((await fetch(origin + '/.env')).status, 404)
  const check = async (html) => {
    const errors = []
    fs.writeFileSync(path.join(dir, 'index.html'), html)
    await inspect(origin + '/', { type: 'prod', city: 'Туле' }, (c, m) => errors.push(c), new Map())
    return errors
  }
  assert.deepEqual(
    await check(`<html lang="ru"><head>
    <title>Окна в Туле | Компания</title><link rel="canonical" href="https://example.org/">
    <meta name="description" content="Описание"></head><body><h1>Окна</h1>
    <a href="https://example.invalid/">Внешняя ссылка</a></body></html>`),
    [],
  )
  const bad = await check(
    '<html><head><meta name="robots" content="noindex"></head><body><img src="absent.png"></body></html>',
  )
  assert.equal(bad.filter((c) => c === 'SEO').length, 6)
  assert.ok(bad.includes('Ссылки'))
})

test('Секреты в файлах без расширения и .env, значения не попадают в сообщения', () => {
  const dir = temp()
  fs.writeFileSync(path.join(dir, 'index.html'), '<html><body>Демо</body></html>')
  fs.writeFileSync(path.join(dir, '.env'), '')
  fs.writeFileSync(path.join(dir, 'data'), 'api_key="test_0123456789"')
  fs.writeFileSync(path.join(dir, 'key'), '-----BEGIN ' + 'PRIVATE KEY-----')
  const hits = []
  scan(dir, { path: '.' }, (c, m) => {
    if (c === 'Секреты') hits.push(m)
  })
  assert.equal(hits.length, 3)
  assert.ok(!hits.join('').includes('0123456789'))
})

test('Прокрутка учитывает рост страницы, доходит до низа и возвращается наверх', async () => {
  const moves = [],
    delays = []
  const document = { documentElement: { scrollHeight: 1250 }, fonts: { ready: Promise.resolve() } }
  const window = {
    innerHeight: 600,
    scrollTo({ top }) {
      moves.push(top)
      this.scrollY = top
      if (top === 600) document.documentElement.scrollHeight = 2010
    },
  }
  await vm.runInNewContext('(' + revealContent + ')()', {
    window,
    document,
    setTimeout(fn, ms) {
      delays.push(ms)
      fn()
    },
  })
  assert.deepEqual(moves, [0, 600, 1200, 1410, 0])
  assert.deepEqual(delays, [150, 150, 150, 150, 800])
})

function measure(html, width = 375) {
  const { document } = parseHTML('<html><body>' + html + '</body></html>')
  document.documentElement.scrollWidth = width
  for (const el of document.querySelectorAll('*')) {
    el.getBoundingClientRect = () => ({
      width: Number(el.getAttribute('w') ?? 44),
      height: Number(el.getAttribute('h') ?? 44),
    })
  }
  const getComputedStyle = (el) => ({
    visibility: 'visible',
    opacity: el.getAttribute('opacity') ?? '1',
    fontSize: '16px',
    fontFamily: 'sans-serif',
  })
  return Array.from(
    vm.runInNewContext('(' + layout + ')(innerWidth)', { document, innerWidth: width, getComputedStyle }),
  )
}

test('Прозрачный родитель скрывает два текста, но даёт одну ошибку даже на ПК', () => {
  const issues = measure(
    `<section id="hidden" opacity="0"><h2>Окна</h2><p>Описание</p></section>
  <div opacity="0.099">Скрыт</div><div opacity="0.1">Виден</div>
  <div opacity="0" w="0">Нет размера</div><div hidden opacity="0">Скрыт явно</div><div opacity="0"></div>`,
    1440,
  )
  assert.equal(issues.length, 2)
  assert.equal(issues[0][3], '#hidden')
  assert.ok(
    issues.every(
      ([check, msg, status]) =>
        check === 'Контент' && status === 'fail' && msg.includes('контент не появился после прокрутки'),
    ),
  )
})

test('Обе стороны касания, границы 32 и 44, ссылки в абзаце и кнопки', () => {
  const html = `<button w="31.9">Мало</button><a href="#" h="30">Отдельно</a>
  <button h="32">Порог</button><a href="#" w="43.9">Ссылка</a><button w="44">Норма</button>
  <p>Текст <a href="#" h="12">внутри</a><button h="15">Кнопка</button></p>`
  assert.deepEqual(
    measure(html).map((i) => i[2]),
    ['fail', 'fail', 'warn', 'warn', 'fail'],
  )
  assert.equal(measure(html, 768).length, 0)
})

test('HTML группирует устройства по элементу и уровню, JSON сохраняет размеры', () => {
  const dir = temp()
  const results = [30, 30, 31, 36].map((h, i) => ({
    name: 'Телефон ' + i,
    key: 'device' + i,
    width: 375,
    height: 667,
    engine: 'webkit',
    image: 'test.png',
    issues: measure(`<button id="a" h="${h}">Да</button><button id="b" h="30">Да</button>`).map(
      ([check, message, status, element]) => ({ check, message, status, element }),
    ),
  }))
  report(dir, {
    rows: [{ page: { label: 'Проба', issues: [] }, shared: { issues: [] }, results }],
    versions: {},
    seconds: 1,
  })
  const { document } = parseHTML(fs.readFileSync(path.join(dir, 'index.html'), 'utf8'))
  assert.equal(document.querySelectorAll('p.fail').length, 2)
  assert.equal(document.querySelectorAll('p.warn').length, 1)
  assert.match(document.querySelector('p.fail').textContent, /Телефон 0, Телефон 1/)
  assert.match(document.querySelector('p.fail').textContent, /31\.0/)
  for (const a of document.querySelectorAll('a[href^="#"]'))
    assert.ok(document.getElementById(a.getAttribute('href').slice(1)))
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(dir, 'results.json'))).rows[0].results, results)
})