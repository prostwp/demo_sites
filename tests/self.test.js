import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { PNG } from 'pngjs'
import { compare } from './browser.js'
import { serve, inspect, scan } from './static.js'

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
