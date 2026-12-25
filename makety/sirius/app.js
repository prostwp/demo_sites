const $ = s => document.querySelector(s), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e }
const rub = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0₽', span = (a, b) => b === null ? 'от ' + rub(a) : b && b !== a ? `${rub(a).slice(0, -2)} – ${rub(b)}` : rub(a)
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const D = await (await fetch('data.json')).json()

/* ---------- зуб и цена ---------- */
const NUM = { top: [17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27], low: [47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37] }
// обычное число корней (каналов): у нижних больших коренных бывает по-разному, поэтому показываем границы
const roots = n => { const j = n / 10 | 0, k = n % 10, up = j < 3; return k > 5 ? (up ? [3, 3] : [2, 3]) : up && k === 4 ? [2, 2] : [1, 1] }
const NAME = n => ['', 'центральный резец', 'боковой резец', 'клык', 'малый коренной', 'малый коренной', 'большой коренной', 'большой коренной'][n % 10]
const ROOT = { 1: 'обычно один корень', 2: 'обычно два корня', 3: 'обычно три корня' }
const st = { jaw: D.start[0], i: D.start[1], p: D.start[2] }
let arch = null
const spots = NUM.top.map((_, i) => { const b = el('button', 'spot'); b.type = 'button'; b.append(el('span')); b.addEventListener('click', e => { e.stopPropagation(); st.i = i; render() }); $('#spots').append(b); return b })
const chips = D.problems.map(p => { const b = el('button', '', p.n); b.type = 'button'; b.addEventListener('click', () => { st.p = p.id; render() }); $('#chips').append(b); return b })
const LOOK = { karies: [.12, 0, 1], pulpit: [.12, 0, 1], periodontit: [.12, 0, 1], udal: [1.3, 0, 0], net: [1, 1, 0], koronka: [.8, 0, 0], all: [0, 0, 0, [2, 5, 8, 11]] }
const price = p => { const r = roots(NUM[st.jaw][st.i]); return p.r ? span(p.r[r[0]], p.r[r[1]]) : p.from ? span(p.from, null) : span(...p.p) }
function render() {
  const n = NUM[st.jaw][st.i], p = D.problems.find(x => x.id === st.p), r = roots(n)
  document.querySelectorAll('[data-jaw]').forEach(b => b.setAttribute('aria-pressed', b.dataset.jaw === st.jaw)); chips.forEach((b, i) => b.setAttribute('aria-pressed', D.problems[i] === p))
  spots.forEach((b, i) => { b.setAttribute('aria-pressed', i === st.i); b.setAttribute('aria-label', `Зуб ${NUM[st.jaw][i]}, ${NAME(NUM[st.jaw][i])}`); b.firstChild.textContent = NUM[st.jaw][i] })
  arch?.show(st.jaw, st.i, ...LOOK[p.id])
  $('#what').textContent = p.id === 'all' ? `Вся ${st.jaw === 'top' ? 'верхняя' : 'нижняя'} челюсть` : `Зуб ${n}, ${p.lab || NAME(n)}` + (p.r ? `, ${r[0] === r[1] ? ROOT[r[0]] : 'два или три корня'}` : ''); $('#sum').textContent = price(p)
  $('#inc').replaceChildren(...(p.inc || []).map(t => el('li', '', t))); $('#inc').hidden = !p.inc?.length
  $('#rows').replaceChildren(...(p.rows || []).map(([t, a, b]) => { const d = el('div'); d.append(el('dt', '', t), el('dd', '', span(a, b))); return d })); $('#rows').hidden = !p.rows
  $('#note').textContent = p.note + (p.r ? ' Точное число корней врач видит на снимке.' : ''); $('#go').textContent = p.id === 'all' ? 'Записаться на консультацию' : 'Записаться с\u00a0этим зубом'
}
document.querySelectorAll('[data-jaw]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); st.jaw = b.dataset.jaw; render() }))
const msg = $('[name=msg]'); let auto = ''
$('#go').addEventListener('click', () => { const p = D.problems.find(x => x.id === st.p); if (!msg.value.trim() || msg.value === auto) msg.value = auto = `${p.id === 'all' ? $('#what').textContent + ', нет всех зубов' : 'Зуб ' + NUM[st.jaw][st.i] + ', ' + p.n.toLowerCase()}. На сайте: ${price(p)}` })

const box = $('#arch'); let dragged = false
box.addEventListener('click', e => { if (dragged) return; const r = box.getBoundingClientRect(); let best = -1, d = 50; spots.forEach((b, i) => { const q = Math.hypot(b.offsetLeft + b.offsetWidth / 2 - e.clientX + r.left, (b.offsetTop + b.offsetHeight / 2 - e.clientY + r.top) * .8); if (q < d) { d = q; best = i } }); if (best >= 0) { st.i = best; render() } })
render()
try {
  const { makeArch } = await import('./zuby.js'); arch = makeArch(box, { calm, env: D.env, shade: D.shade, mark: D.mark })
  arch.onFrame(() => arch.spots().forEach(([x, y], i) => { spots[i].style.left = x + 'px'; spots[i].style.top = y + 'px' }))
  render(); new ResizeObserver(() => arch.size()).observe(box); arch.size(); arch.intro(); box.classList.add('live')
  let x0 = null, moved = 0
  box.addEventListener('pointerdown', e => { x0 = e.clientX; moved = 0; dragged = false })
  addEventListener('pointermove', e => { if (x0 === null) return; const d = e.clientX - x0; moved += Math.abs(d); x0 = e.clientX; if (moved > 7) { dragged = true; arch.turn(d / box.clientWidth * 2.2) } })
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { x0 = null; setTimeout(() => { dragged = false }, 0) })
} catch (e) { arch = null; box.classList.add('flat'); spots.forEach((b, i) => { const a = (i - 6.5) / 6.5 * 1.62; b.style.left = 50 + 43 * Math.sin(a) + '%'; b.style.top = 12 + 74 * (Math.cos(a) + .05) + '%' }) }

/* ---------- кто принимает ---------- */
const q = new URLSearchParams(location.search).get('den'), today = q ? new Date(q + 'T12:00') : new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Moscow' }))
if (D.sched) {
  const W = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'], days = [...Array(7)].map((_, i) => { const d = new Date(today); d.setDate(d.getDate() + i); return d }), li = [...$('#docs').children]
  const hours = (k, d) => { const s = D.sched.find(x => x.d === k && x.days.includes(d.getDay())); return s && (s.t || (d.getDate() % 2 ? s.odd : s.even)) }
  const pick = i => { [...$('#days').children].forEach((b, k) => b.setAttribute('aria-pressed', k === i)); li.forEach((x, k) => { const t = hours(k, days[i]); x.classList.toggle('off', !t); x.lastChild.textContent = t || (D.weekend || 'не принимает') }) }
  days.forEach((d, i) => { const b = el('button', '', ''); b.type = 'button'; b.append(el('b', '', i ? W[d.getDay()] : 'сегодня'), el('span', '', d.toLocaleDateString('ru', { day: 'numeric', month: 'short' }).replace('.', ''))); b.addEventListener('click', () => pick(i)); $('#days').append(b) })
  const first = days.findIndex(d => D.docs !== 0 && li.some((_, k) => hours(k, d))); pick(Math.max(0, first))
} else if (D.open) {
  const o = D.open[today.getDay()], m = today.getHours() * 60 + today.getMinutes(), f = x => `${x / 60 | 0}:${String(x % 60).padStart(2, '0')}`
  $('#now').textContent = o ? `Сегодня клиника работает с ${f(o[0])} до ${f(o[1])}` : 'Сегодня выходной, звонки с понедельника'
}
$('#form').addEventListener('submit', e => { e.preventDefault(); const f = e.target.elements, n = $('#fnote'), bad = !f.name.value.trim() ? f.name : f.tel.value.replace(/\D/g, '').length < 11 ? f.tel : null; n.classList.toggle('bad', !!bad); n.textContent = bad ? (bad.name === 'tel' ? 'Проверьте телефон: нужно 11 цифр.' : 'Напишите, как к вам обращаться.') : 'Форма работает. Это макет, заявка никуда не отправлена.'; bad?.focus() })
