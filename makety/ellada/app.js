const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e }
const btn = (c, x) => { const b = el('button', c, x); b.type = 'button'; return b }
const NB = '\u00a0', rub = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, NB) + NB + '₽'
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, D = await (await fetch('data.json')).json(), box = $('#arch')
const msg = $('[name=msg]'); let auto = ''; const fill = t => { if (!msg.value.trim() || msg.value === auto) msg.value = auto = t }
const q = new URLSearchParams(location.search).get('den'), today = q ? new Date(q + (q.includes('T') ? '' : 'T12:00')) : new Date(new Date().toLocaleString('en-US', { timeZone: D.tz || 'Europe/Moscow' }))
const W = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'], days = [...Array(7)].map((_, i) => { const d = new Date(today); d.setDate(d.getDate() + i); return d }), hm = x => `${x / 60 | 0}:${String(x % 60).padStart(2, '0')}`
const FULL = ['в воскресенье', 'в понедельник', 'во вторник', 'в среду', 'в четверг', 'в пятницу', 'в субботу']

/* ---------- цена ---------- */
if (D.problems || D.branches) {
  const NUM = { top: [17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27], low: [47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37] }
  const roots = n => { const up = n < 30, k = n % 10; return k > 5 ? (up ? [3, 3] : [2, 3]) : up && k === 4 ? [2, 2] : [1, 1] }, NAME = n => ['', 'центральный резец', 'боковой резец', 'клык', 'малый коренной', 'малый коренной', 'большой коренной', 'большой коренной'][n % 10], ROOT = { 1: 'обычно один корень', 2: 'обычно два корня', 3: 'обычно три корня' }, CH = { 1: 'один канал', 2: 'два канала', 3: 'три канала' }
  const st = { jaw: 'low', i: 2, r: 1, br: 0, card: false, on: { impl: true, kor: true }, ...D.start }, K = D.kind, toothed = K === 'arch' || K === 'front'
  let scene = null; const list = () => D.branches ? D.branches[st.br].problems : D.problems, P = () => list().find(x => x.id === st.p) || list()[0]
  const cut = p => st.card && p.cut ? 1 - p.cut / 100 : 1
  // [от, до, точная ли]
  const val = p => { if (p.parts) { const L = p.parts.filter(x => st.on[x[2]] !== false); return [L.reduce((s, x) => s + x[1], 0), 0, p.exact ? 0 : 1] } const n = NUM[st.jaw][st.i], r = toothed ? roots(n) : [st.r, st.r], fr = n % 10 < 4; const a = p.r ? [[].concat(p.r[r[0]])[0], [].concat(p.r[r[1]]).pop()] : p.fb ? [p.fb[fr ? 0 : 1], p.fb[fr ? 0 : 1]] : p.from ? [p.from, null] : [].concat(p.p); return [a[0], a[1] === undefined ? a[0] : a[1], p.plus ? 1 : 0] }
  const show = ([a, b, more], k = 1) => a === 0 ? 'Не выбрано' : b === null || more ? 'от ' + rub(a * k) : b && b !== a ? `${rub(a * k).slice(0, -2)} – ${rub(b * k)}` : rub(a * k), price = p => show(val(p), cut(p))
  const spots = [], S = $('#spots'), press = (b, v) => b.setAttribute('aria-pressed', !!v)
  const mk = (c, x, f, label) => { const b = btn('spot ' + c); b.append(el('span', '', x)); if (label) b.setAttribute('aria-label', label); b.addEventListener('click', e => { e.stopPropagation(); f() }); S.append(b); spots.push(b); return b }
  if (K === 'arch') NUM.top.forEach((_, i) => mk('', '', () => { st.i = i; render() }))
  if (K === 'front') for (const j of ['top', 'low']) NUM[j].forEach((n, i) => mk('dot', n, () => { st.jaw = j; st.i = i; render() }, `Зуб ${n}, ${NAME(n)}`))
  if (K === 'root') (D.points || []).forEach(([k, t, to]) => mk('pin', t, () => { st.p = to; render() }))
  if (K === 'implant') [['impl', 'Имплантат'], ['kor', 'Коронка']].forEach(([k, t]) => mk('pin', t, () => { flip(k) }))
  const flip = k => { const p = P(); if (p.parts) { const i = st.on[k] === false; st.on = { ...st.on, [k]: i }; if (!p.parts.some(x => st.on[x[2]] !== false)) st.on = { ...st.on, [k]: false }; render() } else { const n = list().find(x => x.key === k); if (n) { st.p = n.id; render() } } }
  let chips = []; const drawChips = () => { $('#chips').replaceChildren(); chips = list().map(p => { const b = btn('', p.n); b.addEventListener('click', () => { st.p = p.id; render() }); $('#chips').append(b); return b }) }; drawChips()
  const what = p => { const n = NUM[st.jaw][st.i]; if (p.all) return p.all; if (toothed) { const r = roots(n); return `Зуб ${n}, ` + (p.r ? (r[0] === r[1] ? ROOT[r[0]] : 'два или три корня') : p.lab || NAME(n)) } return p.lab + (p.r ? `, ${CH[st.r]}` : '') }
  function render() {
    const p = P(); st.p = p.id; const v = val(p), k = cut(p)
    $$('[data-jaw]').forEach(b => press(b, b.dataset.jaw === st.jaw)); $$('[data-r]').forEach(b => { press(b, +b.dataset.r === st.r) }); $$('[data-br]').forEach(b => press(b, +b.dataset.br === st.br)); chips.forEach((b, i) => press(b, list()[i].id === p.id)); if ($('#card')) press($('#card'), st.card)
    if (K === 'arch') spots.forEach((b, i) => { press(b, i === st.i); b.setAttribute('aria-label', `Зуб ${NUM[st.jaw][i]}, ${NAME(NUM[st.jaw][i])}`); b.firstChild.textContent = NUM[st.jaw][i] })
    if (K === 'front') spots.forEach((b, i) => press(b, (i < 14 ? 'top' : 'low') === st.jaw && i % 14 === st.i))
    if (K === 'root') spots.forEach((b, i) => press(b, D.points[i][2] === p.id)); if (K === 'implant') spots.forEach((b, i) => { const key = i ? 'kor' : 'impl'; press(b, p.parts ? st.on[key] !== false : p.key === key) })
    if (scene) K === 'arch' ? scene.show(st.jaw, st.i, ...ARCH[p.look || p.id]) : scene.show(st, p)
    $('#what').textContent = what(p); $('#sum').textContent = price(p); const old = $('#old'); if (old) { old.hidden = !(k < 1 || p.was); old.textContent = k < 1 ? show(v) : p.was ? rub(p.was) : '' }
    $('#inc').replaceChildren(...(p.inc || []).map(t => el('li', '', t))); $('#inc').hidden = !p.inc?.length
    const R = $('#rows'), rows = p.rows || []; R.hidden = !rows.length && !p.parts; R.replaceChildren(...rows.map(([t, a, b]) => { const d = el('div'); d.append(el('dt', '', t), el('dd', '', typeof a === 'string' ? a : show([a, b === undefined ? a : b, 0], k))); return d }), ...(p.parts || []).map(([t, a, key]) => { const d = el('div', 'tog'), b = btn('', t); press(b, st.on[key] !== false); b.addEventListener('click', () => flip(key)); const dt = el('dt'); dt.append(b); d.append(dt, el('dd', '', rub(a))); return d }))
    $('#note').textContent = p.note + (p.r && toothed ? ' Точное число корней врач видит на снимке.' : p.r ? ' Число каналов врач видит на снимке.' : '')
    const c = $('#cardline'); if (c) c.textContent = st.card ? (p.cut ? `Скидка ${p.cut}% по карте. Экономия на этом лечении: ${rub(v[0] * p.cut / 100)}.` : p.cn || 'Скидку на эту услугу уточните в клинике.') : c.dataset.off
    if ($('#need')) $('#need').hidden = !p.r
  }
  const ARCH = { karies: [.12, 0, 1], pulpit: [.12, 0, 1], periodontit: [.12, 0, 1], udal: [1.3, 0, 0], net: [1, 1, 0], koronka: [.8, 0, 0], all: [0, 0, 0, [2, 5, 8, 11]] }
  $$('[data-jaw]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); st.jaw = b.dataset.jaw; render() })); $$('[data-r]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); st.r = +b.dataset.r; if (!P().r) { const n = list().find(x => x.r); if (n) st.p = n.id } render() })); $$('[data-br]').forEach(b => b.addEventListener('click', () => { st.br = +b.dataset.br; drawChips(); render() })); $('#card')?.addEventListener('click', () => { st.card = !st.card; render() })
  $('#go').addEventListener('click', () => { const p = P(); fill(`${p.all || (toothed ? 'Зуб ' + NUM[st.jaw][st.i] + ', ' + p.n.toLowerCase() : what(p))}. ${val(p)[0] ? 'На сайте: ' + price(p) : 'Нужна консультация'}${D.branches ? ', ' + D.branches[st.br].n : ''}${st.card && p.cut ? ' с годовой картой' : ''}`) })
  let dragged = false
  if (toothed) box.addEventListener('click', e => { if (dragged) return; const r = box.getBoundingClientRect(); let best = -1, d = 50; spots.forEach((b, i) => { if (b.hidden) return; const z = Math.hypot(b.offsetLeft + b.offsetWidth / 2 - e.clientX + r.left, (b.offsetTop + b.offsetHeight / 2 - e.clientY + r.top) * .8); if (z < d) { d = z; best = i } }); if (best >= 0) { if (K === 'front') st.jaw = best < 14 ? 'top' : 'low'; st.i = best % 14; render() } })
  render()
  try {
    const o = { calm, ...D.look3d, points: D.points }
    if (K === 'arch') { const { makeArch } = await import('./zuby.js'); scene = makeArch(box, o) } else { const m = await import('./sceny.js'); scene = m[{ front: 'makeFront', root: 'makeRoot', implant: 'makeImplant' }[K]](box, o) }
    scene.onFrame(() => scene.spots().forEach(([x, y, , , vis, lx, side], i) => { const s = spots[i]; if (!s) return; if (K === 'front' || K === 'root') s.hidden = !vis; if (lx !== undefined) { const w = s.offsetWidth, l = side ? Math.max(w + 4, lx) : Math.min(box.clientWidth - w - 4, lx); s.classList.toggle('lt', !!side); s.style.setProperty('--ln', Math.max(0, Math.abs(l - x)) + 'px'); x = l } s.style.left = x + 'px'; s.style.top = y + 'px' }))
    render(); new ResizeObserver(() => scene.size()).observe(box); scene.size(); scene.intro(); box.classList.add('live')
    let x0 = null, moved = 0; box.addEventListener('pointerdown', e => { x0 = e.clientX; moved = 0; dragged = false }); addEventListener('pointermove', e => { if (x0 === null) return; const d = e.clientX - x0; moved += Math.abs(d); x0 = e.clientX; if (moved > 7) { dragged = true; scene.turn(d / box.clientWidth * 2.2) } }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { x0 = null; setTimeout(() => { dragged = false }, 0) })
  } catch (e) { scene = null; box.dataset.err = e.message; box.classList.add('flat'); box.querySelector('canvas')?.remove(); if (K === 'arch') spots.forEach((b, i) => { const a = (i - 6.5) / 6.5 * 1.62; b.style.left = 50 + 43 * Math.sin(a) + '%'; b.style.top = 12 + 74 * (Math.cos(a) + .05) + '%' }); if (K === 'front') spots.forEach((b, i) => { const k = i % 14; b.style.left = 4 + 92 * (k + .5) / 14 + '%'; b.style.top = (i < 14 ? 36 : 62) + '%' }); if (K === 'root' || K === 'implant') spots.forEach((b, i) => { b.style.left = '50%'; b.style.top = 24 + i * 17 + '%' }) }
}

/* ---------- кто принимает ---------- */
const slot = (s, d) => { const x = s?.find(x => x.days.includes(d.getDay())); return x && { t: x.t || (d.getDate() % 2 ? x.odd : x.even), n: x.n } }
const mins = t => t.split('–').map(x => { const [h, m] = x.split(':'); return +h * 60 + +(m || 0) })
if (D.sched) {
  const li = $$('#docs > li'), T = $('#time'), out = $('#who'); let day = 0
  const rend = () => { const d = days[day], n = []; $$('#days button').forEach((b, k) => b.setAttribute('aria-pressed', k === day))
    li.forEach((x, k) => { const s = D.sched[k], h = slot(s, d), t = x.querySelector('.t'); let here = !!h; if (h && T) { const [a, b] = mins(h.t); here = +T.value >= a && +T.value < b } x.classList.toggle('off', !here); x.classList.toggle('free', !s); t.textContent = !s ? (D.nosched || 'по записи') : h ? h.t + (h.n ? ', ' + h.n : '') : 'не принимает'; if (here && s) n.push(x.dataset.n); const bar = x.querySelector('.bar i'); if (bar) { bar.hidden = !h; if (h) { const [a, b] = mins(h.t), [lo, hi] = D.span; bar.style.left = (a - lo) / (hi - lo) * 100 + '%'; bar.style.width = (b - a) / (hi - lo) * 100 + '%'; t.style.marginLeft = bar.style.left; t.style.width = bar.style.width } else t.style.cssText = '' } })
    if (T) { const [lo, hi] = D.span; $('#clockv').textContent = hm(+T.value); $('#docs').style.setProperty('--x', (T.value - lo) / (hi - lo)); out.textContent = n.length ? 'На приёме: ' + n.join(', ') : 'В это время приёма нет' } else if (out) out.textContent = n.length ? (day ? cap(FULL[d.getDay()]) : 'Сегодня') + ` ${n.length === 1 ? 'принимает один врач' : 'принимают ' + ['', '', 'двое', 'трое', 'четверо', 'пятеро', 'шестеро', 'семеро'][n.length]}` : 'В этот день приёма нет' }
  days.forEach((d, i) => { const b = btn(''); b.append(el('b', '', i ? W[d.getDay()] : 'сегодня'), el('span', '', d.toLocaleDateString('ru', { day: 'numeric', month: 'short' }).replace('.', ''))); b.addEventListener('click', () => { day = i; rend() }); $('#days').append(b) })
  const now = today.getHours() * 60 + today.getMinutes(), ends = d => D.sched.map(s => slot(s, d)).filter(Boolean).map(h => mins(h.t)).map(x => x[1] || 1440)
  T?.addEventListener('input', rend); day = Math.max(0, days.findIndex((d, i) => ends(d).some(e => i || e > now))) // день, когда ещё есть приём
  if (T) { const L = D.sched.map(s => slot(s, days[day])).filter(Boolean).map(h => mins(h.t)); if (!L.some(([a, b]) => +T.value >= a && +T.value < b)) T.value = L[0][0] + 60 } rend()
  if (!D.problems && !D.branches) $('#go')?.addEventListener('click', () => fill(`${day ? cap(FULL[days[day].getDay()]) : 'Сегодня'}, ${days[day].toLocaleDateString('ru', { day: 'numeric', month: 'long' })}${T ? ', ' + hm(+T.value) : ''}`))
  li.forEach((x, k) => x.querySelector('.pick')?.addEventListener('click', () => { fill(`К врачу: ${x.dataset.n}`); $('#zapis').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }) }))
}
function cap(s) { return s[0].toUpperCase() + s.slice(1) }
if (D.open && $('#now')) { const o = D.open[today.getDay()]; $('#now').textContent = o ? `Сегодня клиника работает с ${hm(o[0])} до ${hm(o[1])}` : 'Сегодня выходной' }

/* ---------- часы: тянем стрелку ---------- */
if (D.kind === 'clock') {
  const dial = $('#dial'), T = $('#time'), R = 100, pt = m => { const a = m / 1440 * 2 * Math.PI - Math.PI / 2; return [R * Math.cos(a), R * Math.sin(a)] }, arc = (a, b) => { const [x, y] = pt(a), [u, v] = pt(b); return `M${x} ${y}A${R} ${R} 0 ${b - a > 720 ? 1 : 0} 1 ${u} ${v}` }
  let day = 0, why = 0; const o = () => D.open[days[day].getDay()]
  const rend = () => { const m = +T.value, h = o(), ok = h && m >= h[0] && m < h[1]; $('#arcv').setAttribute('d', arc(...h)); $('#hand').setAttribute('transform', `rotate(${m / 4})`); dial.classList.toggle('shut', !ok); $('#clockv').textContent = hm(m); $$('#days button').forEach((b, k) => b.setAttribute('aria-pressed', k === day)); $$('#why button').forEach((b, k) => b.setAttribute('aria-pressed', k === why))
    const nx = m < h[0] ? [day, h[0]] : [day + 1, D.open[(days[day].getDay() + 1) % 7][0]], nd = new Date(days[day]); nd.setDate(nd.getDate() + (nx[0] - day))
    $('#sum').textContent = ok ? 'Открыто' : 'Закрыто'; $('#what').textContent = `${day ? cap(FULL[days[day].getDay()]) : 'Сегодня'}, ${days[day].toLocaleDateString('ru', { day: 'numeric', month: 'long' })}, ${hm(m)}`; $('#note').textContent = ok ? `Клиника работает до ${hm(h[1])}.` : `Ближайшее время: ${nx[0] === day ? 'в тот же день' : FULL[nd.getDay()]}, ${hm(nx[1])}.`; $('#rows').replaceChildren(...D.why[why].d.map(i => { const d = el('div'); d.append(el('dt', '', D.team[i][0]), el('dd', '', D.team[i][1])); return d })) }
  days.forEach((d, i) => { const b = btn(''); b.append(el('b', '', i ? W[d.getDay()] : 'сегодня'), el('span', '', d.toLocaleDateString('ru', { day: 'numeric', month: 'short' }).replace('.', ''))); b.addEventListener('click', () => { day = i; rend() }); $('#days').append(b) })
  D.why.forEach((w, i) => { const b = btn('', w.n); b.addEventListener('click', () => { why = i; rend() }); $('#why').append(b) })
  const drag = e => { const r = dial.getBoundingClientRect(), a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) + Math.PI / 2; T.value = Math.round(((a / 2 / Math.PI + 1) % 1) * 48) * 30 % 1440; rend() }
  let on = false; dial.addEventListener('pointerdown', e => { on = true; dial.setPointerCapture(e.pointerId); drag(e) }); dial.addEventListener('pointermove', e => on && drag(e)); for (const n of ['pointerup', 'pointercancel']) dial.addEventListener(n, () => { on = false }); T.addEventListener('input', rend); T.value = q?.includes('T') ? today.getHours() * 60 : Math.min(1410, Math.round((today.getHours() * 60 + today.getMinutes()) / 30) * 30); rend()
  $('#go').addEventListener('click', () => fill(`${D.why[why].n}. ${$('#what').textContent}`))
}
$$('[data-fill]').forEach(b => b.addEventListener('click', () => fill(b.dataset.fill)))
$('#form').addEventListener('submit', e => { e.preventDefault(); const f = e.target.elements, n = $('#fnote'), bad = !f.name.value.trim() ? f.name : f.tel.value.replace(/\D/g, '').length < 11 ? f.tel : null; n.classList.toggle('bad', !!bad); n.textContent = bad ? (bad.name === 'tel' ? 'Проверьте телефон: нужно 11 цифр.' : 'Напишите, как к вам обращаться.') : 'Форма работает. Это макет, заявка никуда не отправлена.'; bad?.focus() })
