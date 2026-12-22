// Меню целиком, заказ и текст сообщения. Всё, что ввёл посетитель, выводится через textContent.
const MAX = 20
let lines = []
const cost = l => l.each * l.qty
const all = () => lines.reduce((s, l) => s + cost(l), 0)
// Открытое окно заказа глушит всё вокруг, поэтому объявления идут и внутрь, и наружу
const say = t => { const s = $($('#order').open ? '#said' : '#said2'); s.textContent = ''; setTimeout(() => { s.textContent = t }, 30) }
const text = (tag, cls, parent, t) => { const e = el(tag, cls, parent); e.textContent = t; return e }
const top0 = () => scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' })

// ---------- Добавить ----------
function put(line) {
  const same = lines.find(l => l.key === line.key)
  if (same) { const full = same.qty + line.qty > MAX; same.qty = Math.min(MAX, same.qty + line.qty); draws(); return full }
  lines.push(line); draws(); return false
}
function take(i) {
  const m = MENU[i], p = picks[i], keys = Object.keys(OPTIONS).filter(k => k !== 'milk' || m.milk)
  const opts = keys.map(k => p[k])
  const what = [OPTIONS.size.items[p.size][0]]
  if (m.milk && p.milk) what.push('овсяное молоко')
  if (p.syrup) what.push('сироп ' + OPTIONS.syrup.items[p.syrup][0].toLowerCase())
  const line = { key: m.id + opts, id: m.id, i, name: m.name, what: what.join(', '), each: total(i) / p.qty, qty: p.qty, pick: { ...p } }
  const saved = edit?.i === i
  let full = false
  if (saved) { // правка остаётся на своём месте; совпала с другой строкой — складываем
    const at = lines.indexOf(edit), twin = lines.some(l => l !== edit && l.key === line.key); edit = null
    if (twin) { lines.splice(at, 1); full = put(line) } else { lines[at] = line; draws() }
  } else full = put(line)
  picks[i] = { size: 0, milk: 0, syrup: 0, qty: 1 }; options()
  if (phone) sheet(false)
  $('#demo').textContent = full ? `Одинаковых не больше ${MAX}` : saved ? 'Сохранено' : 'Добавлено в заказ'
  toss(thumbs[i].firstChild)
}
// Миниатюра летит в кнопку заказа
function toss(img) {
  const cart = $('#cart'); if (calm.matches || !img.animate) return
  const a = img.getBoundingClientRect(), b = cart.getBoundingClientRect(), c = img.cloneNode()
  c.className = 'toss'; c.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`; document.body.append(c)
  const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2
  c.animate([{ transform: 'none' }, { transform: `translate(${dx * .35}px,${dy * .75}px) scale(1.9) rotate(-14deg)`, offset: .5 }, { transform: `translate(${dx}px,${dy}px) scale(.3)`, opacity: .4 }], { duration: 620, easing: 'cubic-bezier(.4,0,.3,1)' }).onfinish = () => {
    c.remove(); cart.animate([{ scale: 1 }, { scale: 1.14 }, { scale: 1 }], { duration: 320, easing: 'ease-out' })
  }
}

// ---------- Заказ ----------
function step(parent, l) {
  const q = el('div', 'qty', parent)
  const minus = text('button', '', q, '−'), n = text('output', '', q, l.qty), plus = text('button', '', q, '+')
  minus.type = plus.type = 'button'; minus.setAttribute('aria-label', `${l.name}: меньше`); plus.setAttribute('aria-label', `${l.name}: больше`)
  minus.disabled = l.qty === 1; plus.disabled = l.qty === MAX
  const set = (d, cls) => { l.qty = clamp(l.qty + d, 1, MAX); draws(); const b = $(`[data-key="${l.key}"] .qty`).children[cls]; (b.disabled ? $(`[data-key="${l.key}"] .qty`).children[2 - cls] : b).focus(); say(`${l.name}: ${l.qty}, итого ${rub(all())}`) }
  minus.onclick = () => set(-1, 0); plus.onclick = () => set(1, 2)
}
function draws() {
  const ul = $('#lines'), some = lines.length > 0; ul.textContent = ''
  for (const l of lines) {
    const li = el('li', '', ul); li.dataset.key = l.key
    const im = el('img', '', li); im.alt = ''; im.src = `img/${l.id}${l.i == null ? '' : '_cup'}.webp${V}`
    const t = el('div', 'what', li); text('b', '', t, l.name); if (l.what) text('span', '', t, l.what)
    const acts = el('div', 'acts', t)
    if (l.i != null) { const b = text('button', '', acts, 'Изменить'); b.type = 'button'; b.setAttribute('aria-label', `Изменить: ${l.name}`); b.onclick = () => change(l) }
    const x = text('button', '', acts, 'Убрать'); x.type = 'button'; x.setAttribute('aria-label', `Убрать: ${l.name}`)
    x.onclick = () => { lines = lines.filter(k => k !== l); if (edit === l) { edit = null; sum() } draws(); say(`${l.name}: убрано`); const n = $('#lines .acts button'); n ? n.focus() : $('#shut').focus() }
    step(li, l); text('span', 'cost', li, rub(cost(l)))
  }
  $('#empty').hidden = some; $('#grand').hidden = $('#who').hidden = !some
  $('#grand b').textContent = $('#sumtop').textContent = rub(all())
  $('#sumtop').hidden = !some; $('#count').textContent = some ? 'Заказ' : 'Заказ пуст'; $('#cart').hidden = false
  message()
}
function change(l) {
  $('#order').close()
  const i = l.i, d = mod(i - mod(goal)); if (d) go(goal + (d > N / 2 ? d - N : d))
  picks[i] = { ...l.pick, qty: l.qty }; setText(i); edit = l; options(); top0(); if (phone) setTimeout(() => sheet(true), 500)
}

// ---------- Сообщение ----------
const who = $('#who')
function message() {
  const f = new FormData(who), v = k => (f.get(k) || '').trim()
  $('#msg').textContent = ['Заказ на самовывоз', '', ...lines.map(l => `${l.name}${l.what ? ', ' + l.what : ''} × ${l.qty}: ${rub(cost(l))}`), '', `Итого: ${rub(all())}`,
    v('time') ? `Заберу к ${v('time')}` : '', v('name') ? `Имя: ${v('name')}` : '', v('note') ? `Комментарий: ${v('note')}` : ''].filter((s, i) => s || i < lines.length + 3).join('\n')
  who.lastElementChild.previousElementSibling.textContent = 'Скопировать заказ'
}
who.addEventListener('input', message)
who.addEventListener('submit', async e => {
  e.preventDefault(); const b = who.querySelector('[type=submit]')
  try { await navigator.clipboard.writeText($('#msg').textContent); b.textContent = 'Скопировано' }
  catch { getSelection().selectAllChildren($('#msg')); b.textContent = 'Выделено, скопируйте вручную' }
  say(b.textContent)
})

// ---------- Выезжающий заказ ----------
const box = $('#order')
$('#cart').onclick = () => box.showModal(); $('#shut').onclick = () => box.close()
box.addEventListener('click', e => { if (e.target === box) box.close() })

// ---------- Карточки меню ----------
const show1 = i => { const d = mod(i - mod(goal)); if (d) go(goal + (d > N / 2 ? d - N : d)); top0() }
const img = (name, cls, parent, alt = '') => { const e = el('img', cls, parent); e.alt = alt; e.loading = 'lazy'; e.src = `img/${name}.webp${V}`; return e }
const added = (b, full, name, key) => { const q = lines.find(l => l.key === key).qty; b.textContent = full ? `Не больше ${MAX}` : `В заказе: ${q}`; say(`${name}: в заказе ${q}`) }
MENU.forEach((m, i) => {
  const c = el('article', 'card', $('#cards')); c.dataset.kind = m.id === 'matcha' ? 'tea' : 'coffee'
  c.style.cssText = `--bg:${m.bg};--ink:${m.ink};--soft:${m.soft};--glow:${m.glow};--n:${m.word.length}`
  const p = el('div', 'pic', c); text('span', 'big', p, m.word)
  const [k1, k2] = { raf: 'ac', mokko: 'ac' }[m.id] || 'ba'
  img(m.id + '_' + k1, 'i1', p); img(m.id + '_cup', 'glass', p, m.name); img(m.id === 'matcha' ? 'ice' : m.id + '_' + k2, 'i2', p)
  const t = el('div', 'line', c); text('h3', '', t, m.name); text('b', '', t, rub(m.price)); text('p', '', c, m.text)
  const a = el('div', 'do', c), look = text('button', 'look', a, 'Собрать свой'), add = text('button', 'plus', a, 'В заказ')
  look.type = add.type = 'button'; look.setAttribute('aria-label', `Собрать свой: ${m.name}`); add.setAttribute('aria-label', `В заказ: ${m.name}`)
  look.onclick = () => { show1(i); if (phone) setTimeout(() => sheet(true), 650) }
  add.onclick = () => {
    const key = m.id + (m.milk ? [0, 0, 0] : [0, 0])
    const full = put({ key, id: m.id, i, name: m.name, what: OPTIONS.size.items[0][0], each: m.price, qty: 1, pick: { size: 0, milk: 0, syrup: 0, qty: 1 } })
    added(add, full, m.name, key)
  }
})
const pair = el('div', 'pair', $('#cards')); pair.dataset.kind = 'sweet'
DESSERTS.forEach(d => {
  const a = el('article', 'sweet ' + d.id, pair); img(d.id, '', a, d.name)
  const t = el('div', 'line', a); text('h3', '', t, d.name); text('b', '', t, rub(d.price))
  const b = text('button', 'plus', a, 'В заказ'); b.type = 'button'; b.setAttribute('aria-label', `В заказ: ${d.name}`)
  b.onclick = () => added(b, put({ key: d.id, id: d.id, name: d.name, what: '', each: d.price, qty: 1 }), d.name, d.id)
})
const kinds = [['Всё', ''], ['Кофе', 'coffee'], ['Матча', 'tea'], ['Десерты', 'sweet']].map(([t, k]) => {
  const b = text('button', '', $('#filter'), t); b.type = 'button'; b.setAttribute('aria-pressed', !k)
  b.onclick = () => { kinds.forEach(x => x.setAttribute('aria-pressed', x === b)); for (const c of $('#cards').children) { c.hidden = !!k && c.dataset.kind !== k; c.classList.add('in') } }
  return b
})

// ---------- Из чего, бегущая строка, финал ----------
STUFF.forEach(([name, note, bg, num, a, b, c], i) => {
  const s = el('article', 'stuff', $('#stuff')); s.style.cssText = `--bg:${bg};--num:${num}`
  text('span', 'num', s, String(i + 1).padStart(2, '0')).setAttribute('aria-hidden', true)
  img(b, 'b', s); img(a, 'a', s); img(c, 'c', s); text('h3', '', s, name); text('p', '', s, note)
})
const tape = el('div', 'tape', $('#run'))
for (let r = 0; r < 2; r++) MENU.forEach((m, i) => { const w = text('span', i % 2 ? 'hollow' : '', tape, m.word); w.style.setProperty('--c', i % 2 ? m.soft : m.glow); el('i', '', tape).style.background = m.soft })
MENU.forEach(m => img(m.id + '_cup', '', $('#row')))

// ---------- Появление при прокрутке ----------
document.querySelectorAll('.rise').forEach(h => {
  const t = h.textContent; h.setAttribute('aria-label', t); h.textContent = ''; let n = 0
  t.split(' ').forEach((w, k) => { if (k) h.append(' '); const s = el('span', 'w', h); s.setAttribute('aria-hidden', true); for (const ch of w) { const b = el('span', '', s), i = text('i', '', b, ch); i.style.transitionDelay = n++ * 22 + 'ms' } })
})
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target) } }), { rootMargin: '0px 0px -12% 0px' })
document.querySelectorAll('.rise,.card,.pair,.stuff,#row').forEach(e => seen.observe(e))
new IntersectionObserver(([e]) => tape.classList.toggle('on', e.isIntersecting)).observe($('#run'))
const story = $('#story p'), told = story.textContent.split(' ').map((w, i, a) => { if (!i) story.textContent = ''; const s = text('span', '', story, w); if (i < a.length - 1) story.append(' '); return s })
function onscroll1() {
  $('header').classList.toggle('bar', scrollY > 40)
  const r = story.getBoundingClientRect(), k = calm.matches ? 1 : clamp((innerHeight * .88 - r.top) / (innerHeight * .5 + r.height * .5))
  told.forEach((s, i) => { s.style.opacity = mix(.16, 1, clamp(k * (told.length + 4) - i, 0, 4) / 4).toFixed(2) })
}
addEventListener('scroll', onscroll1, { passive: true }); onscroll1()
draws()
