// Все цены из прайса https://sen-clinic.ru/tseny/ на 25.12.2026, в скобках номер пункта.
const $ = s => document.querySelector(s), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e }
const rub = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0₽'
const plural = (n, a, b, c) => { const d = n % 10, h = n % 100; return d === 1 && h !== 11 ? a : d > 1 && d < 5 && (h < 12 || h > 14) ? b : c }
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- расчёт ---------- */
const ONE = [
  { id: 'd', name: 'Dentium', by: 'США, Корея', imp: 42000, crown: 47000 }, // 8.34 + 7.17
  { id: 'dg', name: 'Dentium', by: 'у главного врача', imp: 47000, crown: 47000 },   // 8.34.1 + 7.17
  { id: 'a', name: 'Astra Tech EV', by: 'у главного врача', imp: 79000, crown: 55000 }  // 8.35 + 7.18
]
const ROW = [
  { id: '4t', n: 4, name: 'На 4 имплантатах', by: 'титан и композит', imp: 170000, crown: 199000 },    // 8.33 + 7.27
  { id: '4z', n: 4, name: 'На 4 имплантатах', by: 'диоксид циркония', imp: 170000, crown: 299000 },    // 8.33 + 7.29
  { id: '6t', n: 6, name: 'На 6 имплантатах', by: 'титан и композит', imp: 250000, crown: 250000 },    // 8.33.1 + 7.28
  { id: '6z', n: 6, name: 'На 6 имплантатах', by: 'диоксид циркония', imp: 250000, crown: 369000 }     // 8.33.1 + 7.29.1
]
// номера зубов слева направо, без зубов мудрости
const NUM = { top: [17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27], low: [47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37] }
const st = { jaw: 'top', picked: { top: new Set([4]), low: new Set() }, all: { top: false, low: false }, one: 'd', row: '4t' }
let arch = null
const spots = NUM.top.map((_, i) => { const b = el('button', 'spot'); b.type = 'button'; b.append(el('span')); b.addEventListener('click', e => { e.stopPropagation(); toggle(i) }); $('#spots').append(b); return b })
function toggle(i) { if (st.all[st.jaw]) { st.all[st.jaw] = false; st.picked[st.jaw] = new Set() } const p = st.picked[st.jaw]; p.has(i) ? p.delete(i) : p.add(i); render() }
const JAW = { top: 'верхний ряд', low: 'нижний ряд' }
function total() {
  const o = ONE.find(x => x.id === st.one), r = ROW.find(x => x.id === st.row), n = ['top', 'low'].reduce((s, j) => s + (st.all[j] ? 0 : st.picked[j].size), 0), rows = ['top', 'low'].filter(j => st.all[j]).length
  return { o, r, n, rows, sum: n * (o.imp + o.crown) + rows * (r.imp + r.crown) }
}
function render() {
  const { o, r, n, rows, sum } = total(), j = st.jaw, all = st.all[j]
  document.querySelectorAll('[data-jaw]').forEach(b => b.setAttribute('aria-pressed', b.dataset.jaw === j)); $('#all').setAttribute('aria-pressed', all)
  spots.forEach((b, i) => { const on = all || st.picked[j].has(i); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', `Зуб ${NUM[j][i]}`); b.firstChild.textContent = NUM[j][i] })
  arch?.set(j, all ? r.n : 'one', st.picked[j])
  const parts = []; if (rows) parts.push(rows === 2 ? 'Оба ряда целиком' : `Весь ${JAW[st.all.top ? 'top' : 'low']}`); if (n) parts.push(`${n} ${plural(n, 'имплантат', 'имплантата', 'имплантатов')} с ${n === 1 ? 'коронкой' : 'коронками'}`)
  $('#sumWhat').textContent = parts.join(' и ') || 'Все зубы на месте'; $('#sum').textContent = sum ? rub(sum) : 'Отметьте зуб'; $('#pre').hidden = !sum; $('#sum').className = !sum ? 'empty' : sum > 999999 ? 'long' : ''
  const opts = $('#opts'), list = all ? ROW : ONE, cur = all ? st.row : st.one; opts.replaceChildren(...list.map(x => { const b = el('button', 'opt'); b.type = 'button'; b.setAttribute('aria-pressed', x.id === cur); b.append(el('b', '', x.name), el('span', '', x.by)); b.addEventListener('click', () => { all ? st.row = x.id : st.one = x.id; render(); opts.children[list.indexOf(x)].focus({ preventScroll: true }) }); return b })); opts.dataset.n = list.length
  const R = []; if (n) R.push([`Установка имплантата ${o.name}`, n, o.imp], ['Коронка из диоксида циркония с абатментом', n, o.crown]); if (rows) R.push([`Операция, ${r.n} ${plural(r.n, 'имплантат', 'имплантата', 'имплантатов')} Dentium`, rows, r.imp], [`Протез на винтах, ${r.by}`, rows, r.crown])
  $('#rows').replaceChildren(...R.map(([t, k, p]) => { const d = el('div'); d.append(el('dt', '', t), el('dd', '', (k > 1 ? k + ' × ' : '') + rub(p))); return d }))
  const extra = []; if (n) extra.push(`установка формирователя десны ${rub(4500)}, костная пластика ${rub(10000)}`); if (rows) extra.push(`установка мультиюнитов, ${rub(12000)} за каждый, шаблон для операции ${rub(r.n === 4 ? 30000 : 45000)} на челюсть`)
  const many = !all && st.picked[j].size > 7, note = $('#note'); note.replaceChildren()
  if (many) { const b = el('button', 'link', 'Посчитать весь ряд на 4 имплантатах'); b.type = 'button'; b.addEventListener('click', () => { st.all[j] = true; st.row = '4t'; render() }); note.append('Нет большинства зубов? ', b, '. ') }
  note.append(sum ? `${n ? 'Считаем по одному имплантату на зуб. ' : ''}В сумму не входят: ${extra.join('; ')}. Точную стоимость врач рассчитает после консультации и диагностики.` : 'Верхний и нижний ряд считаются вместе.')
  $('#toForm').textContent = sum ? 'Записаться с этим расчётом' : 'Записаться на консультацию'
}
document.querySelectorAll('[data-jaw]').forEach(b => b.addEventListener('click', () => { st.jaw = b.dataset.jaw; render() }))
$('#all').addEventListener('click', () => { st.all[st.jaw] = !st.all[st.jaw]; if (!st.all[st.jaw]) st.picked[st.jaw] = new Set(); render() })
const msg = $('[name=msg]'); let auto = ''
const fill = t => { if (!msg.value.trim() || msg.value === auto) msg.value = auto = t }
$('#toForm').addEventListener('click', () => { const { o, r, n, sum } = total(); if (!sum) { fill('Консультация по имплантации.'); return } const p = []; for (const j of ['top', 'low']) { if (st.all[j]) p.push(`${JAW[j]} целиком на ${r.n} имплантатах, ${r.by}`); else if (st.picked[j].size) p.push(`${st.picked[j].size === 1 ? 'зуб' : 'зубы'} ${[...st.picked[j]].sort((a, b) => a - b).map(i => NUM[j][i]).join(', ')}`) } fill(`Имплантация: ${p.join('; ')}${n ? `. Система ${o.name}` : ''}. По прайсу ${rub(sum)}.`) })

/* ---------- 3D: только если есть WebGL ---------- */
const box = $('#arch'); let dragged = false
// палец попадает в тот зуб, чей центр ближе; кнопки зубов ловят только клавиатуру и экранный диктор
box.addEventListener('click', e => { if (dragged) return; const r = box.getBoundingClientRect(); let best = -1, d = 46; spots.forEach((b, i) => { const q = Math.hypot(b.offsetLeft + b.offsetWidth / 2 - e.clientX + r.left, (b.offsetTop + b.offsetHeight / 2 - e.clientY + r.top) * .8); if (q < d) { d = q; best = i } }); if (best >= 0) toggle(best) })
const flat = () => { box.classList.add('flat'); spots.forEach((b, i) => { const a = (i - 6.5) / 6.5 * 1.62; b.style.left = 50 + 43 * Math.sin(a) + '%'; b.style.top = 12 + 74 * (Math.cos(a) + .05) + '%' }) }
render()
try {
  const { makeArch } = await import('./zuby.js'); arch = makeArch(box, { calm })
  arch.onFrame(() => arch.spots().forEach(([x, y], i) => { spots[i].style.left = x + 'px'; spots[i].style.top = y + 'px' }))
  render(); new ResizeObserver(() => arch.size()).observe(box); arch.size(); arch.intro(); box.classList.add('live')
  let x0 = null, moved = 0
  box.addEventListener('pointerdown', e => { x0 = e.clientX; moved = 0; dragged = false })
  addEventListener('pointermove', e => { if (x0 === null) return; const d = e.clientX - x0; moved += Math.abs(d); x0 = e.clientX; if (moved > 7) { dragged = true; arch.turn(d / box.clientWidth * 2.2) } })
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { x0 = null; setTimeout(() => { dragged = false }, 0) })
} catch (e) { arch = null; flat() }

/* ---------- врачи по задаче ---------- */
const V = (f, name, role) => ({ f, name, role })
const TASKS = [
  { id: 'bol', tab: 'Болит зуб', color: 'y', text: 'Кариес, пульпит, периодонтит. Каналы лечат и под микроскопом, он считается отдельно.', price: [['Снять острую боль при пульпите, периодонтите', 6000], ['Кариес', 6000, 8500], ['Пульпит', 12100, 17100], ['Периодонтит', 13600, 21000], ['Микроскоп при лечении каналов', 13500]],
    who: [V('grishina', 'Екатерина Игоревна Гришина', 'заведующая терапией'), V('zotova', 'Нина Дмитриевна Евдокимова (Зотова)', 'терапевт'), V('safaryan', 'Лаура Кахебиковна Сафарян', 'терапевт'), V('akopyan', 'Стелла Владимировна Акопян', 'терапевт'), V('shishkin', 'Григорий Денисович Шишкин', 'стоматолог'), V('krasilnikova', 'Анна Юрьевна Красильникова', 'стоматолог'), V('korenevskaya', 'Валерия Сергеевна Кореневская', 'стоматолог')] },
  { id: 'ud', tab: 'Удалить зуб', color: 'c', text: 'В том числе зубы мудрости и непрорезавшиеся. Вторая цена у челюстно-лицевого хирурга.', price: [['Простое удаление', 4000, 8000], ['Сложное удаление', 6500, 8000], ['Зуб мудрости', 8000, 10000], ['Непрорезавшийся зуб', 16000, 18000]],
    who: [V('shatrov', 'Николай Владимирович Шатров', 'стоматолог-хирург'), V('kurbanov', 'Сиёвуш Абдухакимович Курбанов', 'челюстно-лицевой хирург'), V('ispiryan', 'Давит Хачикович Испирян', 'челюстно-лицевой и пластический хирург')] },
  { id: 'pr', tab: 'Кривые зубы', color: 'm', text: 'Элайнеры или брекеты. У элайнеров есть цена «всё включено»: активаторы, смены и ревизия.', price: [['Консультация ортодонта', 2000], ['Элайнеры без последующих приёмов', 75000], ['Элайнеры, всё включено', 239000], ['До 14 лет, всё включено', 180000], ['Установка металлических брекетов, 1 челюсть', 40000]],
    who: [V('zhidkova', 'Мария Викторовна Жидкова', 'ортодонт'), V('koryakina', 'Алина Сергеевна Корякина', 'ортодонт')] },
  { id: 'de', tab: 'Ребёнку', color: 'y', text: 'В кабинетах и зале ожидания показывают мультфильмы. Ребёнку могут предложить самому выбрать цвет пломбы.', price: [['Первый приём, знакомство', 3500], ['Кариес молочного зуба', 6900], ['Пульпит молочного зуба', 8500, 13500], ['Чистка при молочном прикусе', 4500]],
    who: [V('kharkhardina', 'Лейла Бабаевна Хархардина', 'детский стоматолог')], pics: [['rebenok', 1024, 683, 'Врач и мальчик в кресле показывают большой палец'], ['deti-kabinet', 900, 1200, 'Детский кабинет с рисунком на стене']] },
  { id: 'ko', tab: 'Коронка, протез', color: 'c', text: 'Одна коронка, винир или съёмный протез на всю челюсть.', price: [['Металлокерамика', 20000], ['Керамика без металла', 29900], ['Диоксид циркония', 39000], ['Керамический винир', 35000], ['Съёмный протез, 1 челюсть', 50000]],
    who: [V('asaturyan', 'Анна Давидовна Асатурян', 'ортопед-хирург, заместитель главного врача по лечебной работе'), V('amyan', 'Фрунз Григорьевич Амян', 'ортопед'), V('mironov', 'Роман Викторович Миронов', 'ортопед')] },
  { id: 'so', tab: 'Лечиться во сне', color: 'm', text: 'Под наркозом лечат взрослых и детей. Рядом стоматолог, анестезиолог и медсёстры, после лечения пациент остаётся под наблюдением врача.', price: [['Первая консультация анестезиолога', 3000], ['Наркоз, 1 час', 14000], ['Палата после лечения, 1 час', 2500]],
    who: [V('zabolotovskiy', 'Сергей Викторович Заболотовский', 'анестезиолог-реаниматолог'), V('mishukova', 'Полина Сергеевна Мишукова', 'анестезиолог-реаниматолог')] }
]
const tabs = $('#tabs'), pane = $('#pane')
function show(i, focus) {
  const t = TASKS[i]; [...tabs.children].forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1 }); if (focus) tabs.children[i].focus(); pane.setAttribute('aria-labelledby', 'tab-' + t.id); $('#zadachi').dataset.c = t.color
  const info = el('div', 'info'), dl = el('dl', 'rows'); t.price.forEach(([n, a, b]) => { const d = el('div'); d.append(el('dt', '', n), el('dd', '', b ? `${rub(a).slice(0, -2)} – ${rub(b)}` : rub(a))); dl.append(d) })
  const go = el('a', 'btn', 'Записаться'); go.href = '#zapis'; go.addEventListener('click', () => fill(t.tab + '.')); info.append(el('p', 'say', t.text), dl, go)
  const who = el('div', 'who'); who.dataset.n = t.who.length + (t.pics?.length || 0); t.who.forEach(v => { const f = el('figure', 'vr'), im = el('img'); Object.assign(im, { src: `img/vr/${v.f}.webp`, width: 556, height: 695, alt: v.name }); const c = el('figcaption'); c.append(el('b', '', v.name), el('span', '', v.role)); f.append(im, c); who.append(f) }); t.pics?.forEach(([f, w, h, a]) => { const g = el('figure', 'pic'), im = el('img'); Object.assign(im, { src: `img/k/${f}.webp`, width: w, height: h, alt: a }); g.append(im); who.append(g) })
  pane.replaceChildren(info, who); who.scrollLeft = 0
}
TASKS.forEach((t, i) => { const b = el('button', '', t.tab); b.type = 'button'; b.id = 'tab-' + t.id; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'pane'); b.addEventListener('click', () => show(i)); b.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); show((i + d + TASKS.length) % TASKS.length, true) } }); tabs.append(b) })
show(0)

/* ---------- акции сами уходят с сайта после последнего дня ---------- */
const now = new URLSearchParams(location.search).get('den'); $('#promo').hidden = (now ? new Date(now + 'T12:00') : new Date()) >= new Date('2026-12-31T00:00:00+03:00')

/* ---------- шапка и форма ---------- */
new IntersectionObserver(([e]) => document.body.classList.toggle('past', !e.isIntersecting), { rootMargin: '-80px 0px 0px' }).observe($('.hero'))
$('#form').addEventListener('submit', e => { e.preventDefault(); const f = e.target, n = $('#fnote'), bad = !f.elements.name.value.trim() ? f.elements.name : f.elements.tel.value.replace(/\D/g, '').length < 11 ? f.elements.tel : null; n.classList.toggle('bad', !!bad); if (bad) { n.textContent = bad.name === 'tel' ? 'Проверьте телефон: нужно 11 цифр.' : 'Напишите, как к вам обращаться.'; bad.focus(); return } n.textContent = 'Форма работает. Это макет, заявка никуда не отправлена.' })
