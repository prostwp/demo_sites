import fs from 'node:fs'
import path from 'node:path'
import { parseArgs } from 'node:util'
import sites from './sites.json' with { type: 'json' }
import { scan, inspect, serve, redact } from './static.js'
import { devices, launch, testPage, audit } from './browser.js'
import { report } from './report.js'

const {
  values: { site: only, update, reference },
} = parseArgs({
  options: {
    site: { type: 'string' },
    update: { type: 'boolean' },
    reference: { type: 'string' },
  },
})
if (only && !Object.hasOwn(sites, only)) throw Error('Нет сайта ' + only)
const start = Date.now()
const out = path.resolve(process.env.REPORT_DIR || 'tests/results')
const base = path.resolve(
  process.env.BASELINE_DIR || 'tests/baselines',
  process.platform + '-' + process.arch,
)
fs.mkdirSync(out, { recursive: true })
const rows = [],
  versions = {},
  engines = {}
function row(label) {
  const issues = []
  const add = (check, message, status = 'fail', element) => {
    message = redact(message)
    if (
      issues.some(
        (i) => i.check === check && i.message === message && i.status === status && i.element === element,
      )
    )
      return
    issues.push({ check, message, status, element })
    if (status === 'fail') console.error('FAIL', label, check, message)
  }
  return { label, issues, add }
}

for (const engine of new Set(devices.map((d) => d[3]))) {
  try {
    engines[engine] = await launch(engine)
    versions[engine] = engines[engine].browser.version()
    console.log(engine, versions[engine])
  } catch (e) {
    versions[engine] = 'UNKNOWN · запуск прерван'
    console.error('FAIL', engine, e.message.slice(0, 2000))
    process.exitCode = 1
  }
}

async function run(id, site) {
  const root = fs.realpathSync(process.env['SITE_ROOT_' + id.toUpperCase()] || '.')
  if (!['demo', 'prod'].includes(site.type) || !site.pages.length) throw Error('Проверьте sites.json · ' + id)
  const shared = row(id)
  const { server, origin } = await serve(root)
  let previous
  try {
    for (const file of site.pages) {
      const rel = path.join(site.path, file)
      const slug = id + '-' + rel.replace(/[^a-z0-9_-]+/gi, '-')
      const url = new URL('/' + rel, origin)
      const page = row(id + ' / ' + file)
      const group = { id, file, shared, page, results: [] }
      rows.push(group)
      const old = reference && fs.existsSync(path.join(reference, rel))
      if (
        site.pending &&
        !only &&
        !old &&
        !fs.existsSync(path.join(root, rel)) &&
        !site.assets.some((a) => fs.existsSync(path.join(root, a)))
      ) {
        page.add('Запуск', 'Страница ещё не добавлена в эту ветку', 'warn')
        continue
      }
      if (file === site.pages[0]) {
        try {
          scan(root, site, shared.add)
        } catch (e) {
          shared.add('Запуск', 'Сбой проверки файлов · ' + e.message)
        }
      }
      const cache = new Map()
      let fixed = []
      try {
        fixed = await inspect(url, site, page.add, cache)
      } catch (e) {
        page.add('Запуск', 'Ошибка разбора страницы · ' + e.message)
      }
      if (old) previous ??= await serve(fs.realpathSync(reference))
      for (const device of devices) {
        const [name, width, height, engine] = device
        const key = slug + '-' + engine + '-' + width
        const result = row(page.label + ' / ' + name)
        Object.assign(result, { name, width, height, engine, key })
        group.results.push(result)
        const runtime = engines[engine]
        if (!runtime) {
          result.add('Запуск', engine + ' не запустился, измерения недоступны')
          for (const [element, px] of fixed)
            if (px > width)
              result.add(
                'Ширина',
                `${element} · задано ${px} px при окне ${width} px (исходный HTML, прокрутка не измерена)`,
              )
          continue
        }
        try {
          const opts = {
            browser: runtime.browser,
            device,
            url,
            site: { ...site, smoke: site.smokeByPage?.[file] ?? site.smoke },
            add: result.add,
            key,
            out,
            base,
            update,
            cache,
          }
          if (old && !fs.existsSync(path.join(base, key + '.png')))
            await testPage({
              ...opts,
              url: new URL('/' + rel, previous.origin),
              update: true,
              add: () => {},
              out: base,
              referenceOnly: true,
            })
          await testPage(opts)
          result.image = key + '.png'
        } catch (e) {
          result.add('Запуск', 'Сбой проверки страницы · ' + e.message.slice(0, 500))
        }
      }
      if (!engines.chromium) page.add('Lighthouse', 'UNKNOWN · Chromium недоступен', 'warn')
      else
        try {
          await audit(url.href, engines.chromium.port, site.type, page.add)
        } catch (e) {
          page.add('Lighthouse', 'Ошибка аудита · ' + e.message.slice(0, 400))
        }
    }
  } finally {
    server.close()
    previous?.server.close()
  }
}

try {
  for (const [id, site] of Object.entries(sites)) if (!only || id === only) await run(id, site)
} finally {
  await Promise.allSettled(Object.values(engines).map((e) => e.browser.close()))
  const seconds = (Date.now() - start) / 1000
  if (
    !rows.length ||
    rows.some((g) => [g.page, g.shared, ...g.results].some((r) => r.issues.some((i) => i.status === 'fail')))
  )
    process.exitCode = 1
  report(out, { rows, versions, seconds })
  console.log(`${process.exitCode ? 'FAIL' : 'PASS'} · ${seconds} с · ${out}/index.html`)
}
