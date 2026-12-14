import fs from 'node:fs'
import path from 'node:path'

const esc = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const checks = [
  'Запуск',
  'Ширина',
  'Контент',
  'JS',
  'Сеть',
  'Ресурсы',
  'Ссылки',
  'Касания',
  'Текст',
  'Интерактив',
  'Вид',
]
function details(issues) {
  return issues
    .map((i) => `<p class="${i.status}"><strong>${esc(i.check)}</strong> · ${esc(i.message)}</p>`)
    .join('')
}
function deviceDetails(results) {
  const groups = new Map()
  for (const r of results) {
    for (const issue of r.issues) {
      const key = JSON.stringify([issue.check, issue.status, issue.element || issue.message])
      if (!groups.has(key)) groups.set(key, { ...issue, variants: new Map(), anchors: [] })
      const group = groups.get(key)
      if (!group.variants.has(issue.message)) group.variants.set(issue.message, [])
      group.variants.get(issue.message).push(r.name)
      group.anchors.push(r.key + '-' + issue.check + '-' + issue.status)
    }
  }
  const seen = new Set()
  return [...groups.values()]
    .sort((a, b) => Number(b.status === 'fail') - Number(a.status === 'fail'))
    .map((group) => {
      const anchors = group.anchors
        .filter((key) => !seen.has(key) && seen.add(key))
        .map((key) => `<span id="${esc(key)}"></span>`)
        .join('')
      const lines = [...group.variants].map(
        ([message, names]) => `${esc(message)} — ${esc(names.join(', '))}`,
      )
      return `<p class="${group.status}" title="${esc(group.element || '')}">${anchors}<strong>${esc(group.check)}</strong> · ${lines.join(' / ')}</p>`
    })
    .join('')
}

export function report(out, data) {
  const { rows, versions, seconds } = data
  let html = `<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
  <title>Проверка портфолио</title><style>
  body{font:16px/1.5 system-ui;color:#162739;margin:4vw auto;padding:0 3vw;max-width:1320px}
  table{width:100%;border-spacing:4px}td,th{padding:.45em;text-align:center}th:first-child{text-align:left}
  .pass{background:#d6f5e1;color:#03522a}.fail{background:#ffe0de;color:#8f1212}.warn{background:#fff0bd;color:#704600}
  p{padding:6px 12px;overflow-wrap:anywhere;margin:4px 0}section{margin:3em 0;overflow:auto}
  a{color:inherit}img{width:100%;max-height:300px;object-fit:cover;object-position:top}
  .shots{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px}small{display:block;font-weight:400}
  </style><body><h1>Проверка портфолио</h1>${seconds} с · ${esc(new Date().toISOString())}
  <p>${Object.entries(versions)
    .map(([k, v]) => esc(k + ' ' + v))
    .join(' · ')}</p>
  <p>PASS — пройдено · FAIL — ошибка · WARN — замечание · ? — нет измерения · — не применяется</p>`
  for (const { page, shared, results } of rows) {
    html += `<section><h2>${esc(page.label)}</h2><h3>Общие проверки страницы</h3>`
    const issues = [...shared.issues, ...page.issues]
    if (results.length && !issues.some((i) => i.check === 'Запуск')) {
      for (const check of ['SEO', 'Секреты', 'Ресурсы', 'Impeccable', 'Ссылки', 'JS'])
        if (!issues.some((i) => i.check === check))
          issues.push({ check, status: 'pass', message: 'Исходники · замечаний нет' })
    }
    html += details(issues.filter((i) => i.status !== 'warn'))
    const warnings = issues.filter((i) => i.status === 'warn')
    if (warnings.length)
      html += `<details open><summary>Предупреждения (${warnings.length})</summary>${details(warnings)}</details>`
    if (results.length) {
      html += '<table><tr><th>Устройство</th>' + checks.map((c) => '<th>' + c + '</th>').join('') + '</tr>'
      for (const r of results) {
        html += `<tr><th>${esc(r.name)}<small>${r.engine} ${r.width}×${r.height}</small></th>`
        for (const c of checks) {
          const hits = r.issues.filter((i) => i.check === c)
          const status = hits.some((i) => i.status === 'fail')
            ? 'fail'
            : hits.length
              ? 'warn'
              : !r.image
                ? 'unknown'
                : 'pass'
          const skip = r.width >= 500 && ['Касания', 'Текст'].includes(c)
          html += skip
            ? '<td>—</td>'
            : hits.length
              ? `<td class="${status}"><a href="#${esc(r.key + '-' + c + '-' + status)}">${status.toUpperCase()}</a></td>`
              : `<td class="${status}">${status === 'unknown' ? '?' : status.toUpperCase()}</td>`
        }
        html += '</tr>'
      }
      html +=
        '</table><div class="shots">' +
        results
          .filter((r) => r.image)
          .map((r) => `<a href="${r.image}">${esc(r.name)}<img src="${r.image}" alt="${esc(r.name)}"></a>`)
          .join('') +
        '</div>'
      html += deviceDetails(results)
    }
    html += '</section>'
  }
  fs.writeFileSync(path.join(out, 'index.html'), html + '</body></html>')
  fs.writeFileSync(path.join(out, 'results.json'), JSON.stringify(data, null, 2))
}
