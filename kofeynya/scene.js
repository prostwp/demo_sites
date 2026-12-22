// Вся сцена — функция одного числа pos: 2.3 значит «на 30% между третьим и четвёртым напитком».
// Палец, пружина и миниатюры меняют только pos, поэтому переход можно подхватить в любой момент.
const $ = s => document.querySelector(s)
const stage = $('#stage'), scenes = $('#scenes'), info = $('#info'), panel = $('#panel'), dots = $('#dots'), intro = $('#intro')
const N = MENU.length, mod = i => ((i % N) + N) % N
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const span = (v, a, b) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v) }
const back = v => { v = clamp(v) - 1; return 1 + 2.4 * v * v * v + 1.4 * v * v }
const mix = (a, b, t) => a + (b - a) * t
const rub = n => n.toLocaleString('ru-RU') + ' ₽'
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const el = (tag, cls, parent) => { const e = document.createElement(tag); e.className = cls; parent.append(e); return e }
const pic = (name, cls, parent) => { const e = el('img', cls, parent); e.alt = ''; e.draggable = false; e.decoding = 'async'; e.dataset.src = 'img/' + name + '.webp' + V; return e }

// ---------- Слои ----------
const bgs = el('div', 'layer', scenes), words = el('div', 'layer', scenes), far = el('div', 'layer', scenes),
      cups = el('div', 'layer', scenes), near = el('div', 'layer', scenes)
// 3D: стаканы и жидкость в одном полотне. Если видеокарта не тянет, остаются картинки
const glass = el('canvas', 'glass3d', cups); let fx = null, poses = [], beat = 0
const ready3d = (/[?&]2d/.test(location.search) ? Promise.reject() : import('./cup3d.js' + V)).then(m => m.make(glass, MENU, V)).then(f => { fx = f; stage.classList.add('three'); glass.addEventListener('webglcontextlost', () => { fx = null; stage.classList.remove('three'); views.forEach(v => { v.ready = null; load(v) }) }) }).catch(e => { glass.remove(); if (e) console.info('3D выключено:', e.message) })
const views = MENU.map((m, n) => {
  const bg = el('div', 'bg', bgs)
  bg.style.background = `${m.light}, ${m.bg}`
  const word = el('div', 'word', words); word.style.color = m.ink; word.style.setProperty('--n', m.word.length)
  const letters = [...m.word].map(ch => { const box = el('span', '', word), i = el('i', '', box); i.textContent = ch; return i })
  const splash = pic(m.id + '_splash', 'splash', cups)
  const cup = pic(m.id + '_cup', 'cup', cups)
  const fly = FLY.map(([k, x, y, s, r, d], j) => {
    const e = pic((k === 'ice' ? 'ice' : m.id + '_' + k), 'fly', d < .8 ? far : near)
    return { e, x: m.flip ? (j === 6 ? -26 : -x) : j === 3 ? -14.5 : x, y: m.flip ? (j === 6 ? 33 : y) : j === 3 ? -38 : y, s, r, d, j, ph: n * 1.7 + j * 2.4 }
  })
  return { m, bg, word, letters, splash, cup, fly, all: [bg, word, splash, cup, ...fly.map(f => f.e)], on: null }
})
function load(v) {
  if (v.ready) return v.ready
  const flat = fx ? [v.cup, v.splash] : []
  return v.ready = Promise.all([fx?.cups[views.indexOf(v)].load(), ...v.all.filter(e => e.dataset?.src && !flat.includes(e)).map(e => { e.src = e.dataset.src; return e.decode().catch(() => {}) })])
}
function show(v, on) { if (v.on !== on) { v.on = on; for (const e of v.all) e.style.visibility = on ? 'visible' : 'hidden' } }

// ---------- Размеры ----------
let W = 0, H = 0, phone = false, seat = 0
function size() {
  W = stage.clientWidth; H = stage.clientHeight; phone = W < 760 || W < H
  stage.classList.toggle('phone', phone)
  const c = views[0].cup; seat = c.offsetTop + c.offsetHeight / 2 - H / 2; fx?.size(W, H, c.offsetHeight * (phone ? .632 : .662))
  const unit = phone ? H * .78 : H
  views.forEach(v => v.fly.forEach(f => {
    f.hide = phone && (W < 560 ? [2, 4, 5, 6] : [2, 5]).includes(f.j)
    f.px = f.x / 100 * W * (phone ? (f.j === 3 ? 1.95 : f.j === 7 ? 1.22 : 1.05) : 1); f.py = f.y / 100 * H * (phone ? .56 : 1) - (phone && f.j === 7 ? H * .04 : 0) - (phone ? H * (H < 700 ? .155 : .13) : 0)
    f.e.style.width = f.e.style.height = f.s * unit * (phone ? .8 : 1) + 'px'
  }))
}
addEventListener('resize', size)

// ---------- Кадр ----------
let pos = 0, vel = 0, goal = 0, dir = 1, base = 0, drag = null, enter = 0, shown = -1
let mx = 0, my = 0, tx = 0, ty = 0, last = 0, time = 0

// o: место напитка относительно центра. 0 в центре, 1 ждёт справа, -1 ушёл влево
function draw(v, o, top) {
  show(v, true)
  const a = Math.abs(o), side = Math.sign(o), into = 1 - a
  // Фон: верхний слой раскрывается кругом
  v.bg.style.zIndex = top ? 2 : 1
  v.bg.style.clipPath = top ? `circle(${(Math.min(1, into / .78) ** 1.2 * 142).toFixed(2)}% at ${dir > 0 ? 108 : -8}% 56%)` : 'none'
  // Слово: буквы встают по одной
  const L = v.letters.length
  v.letters.forEach((l, i) => {
    const k = dir > 0 ? i : L - 1 - i
    const p = top ? span(into, .2 + k / L * .35, .62 + k / L * .35) : 1 - span(a, .02 + k / L * .2, .4 + k / L * .2)
    const s = enter < 1 ? back(clamp((enter - .22 - i * .035) / .3)) : 1
    l.style.transform = `translate3d(0,${((1 - p) * (top ? 112 : -112) + (1 - s) * 112).toFixed(2)}%,0)`
  })
  v.word.style.transform = `translate3d(${(-mx * 10 + o * W * .06).toFixed(1)}px,${(-my * 6).toFixed(1)}px,0)`
  // Стакан
  const grow = enter < 1 ? back(clamp((enter - .3) / .38)) : 1
  const x = side * (a ** 1.15) * W * (phone ? .95 : fx ? .68 : .56) + mx * 16
  const y = Math.sin(time * .9) * H * .006 + my * 10 + (1 - grow) * H * .35 + a * a * H * .03
  const scale = (o < 0 ? 1 + a * .3 : 1 - a * .16) * mix(.55, 1, grow)
  const rot = 7 + Math.sin(time * .7) * .9 + mx * 1.6 + clamp(vel, -5, 5) * -2.2 + o * 9
  const t = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`
  const seen = 1 - span(a, .5, .95)
  v.cup.style.transform = t
  v.cup.style.opacity = (seen * clamp(grow * 2)).toFixed(3)
  if (fx) poses.push({ i: views.indexOf(v), x, y: y + seat, scale, roll: rot * Math.PI / 180, main: a < .5, o,
    yaw: Math.sin(time * .42) * .34 + mx * -.55 + o * 2.5 + (1 - grow) * -2.4, pitch: .10 + Math.sin(time * .31) * .035 + my * .10 })
  // Брызги расходятся, когда стакан почти встал
  const burst = (enter < 1 ? back(clamp((enter - .5) / .3)) : 1) * mix(.35, 1, 1 - span(a, 0, .5))
  const [sx, sy, sr] = v.m.flow, late = 1 - burst
  v.splash.style.transform = `translate3d(${(x + late * sx / 100 * H).toFixed(1)}px,${(y + late * sy / 100 * H).toFixed(1)}px,0) rotate(${(rot + late * sr).toFixed(2)}deg) scale(${Math.max(.01, burst * (1 + Math.sin(time * 1.1) * .012)).toFixed(4)})`
  const wash = (1 - span(a, .12, .5)) * clamp(burst * 1.4)
  v.splash.style.opacity = wash.toFixed(3)
  // Ингредиенты: чем ближе, тем быстрее
  for (const f of v.fly) {
    if (f.hide) { f.e.style.opacity = 0; continue }
    const g = enter < 1 ? back(clamp((enter - .42 - f.j * .018) / .34)) : 1
    const fx = f.px * mix(.25, 1, g) + o * W * (.42 + f.d * .5) + mx * (8 + f.d * 26) + Math.sin(time * .45 + f.ph) * (5 + f.d * 7)
    const fy = f.py * mix(.25, 1, g) + my * (5 + f.d * 18) + Math.cos(time * .6 + f.ph * 1.3) * (7 + f.d * 8) + Math.sin(a * Math.PI) * (f.j % 2 ? -1 : 1) * H * .06
    const fr = f.r + Math.sin(time * .35 + f.ph) * 9 + o * (f.j % 2 ? 120 : -95)
    f.e.style.transform = `translate3d(${fx.toFixed(1)}px,${fy.toFixed(1)}px,0) rotate(${fr.toFixed(1)}deg) scale(${(mix(.3, 1, g) * (1 - a * .15)).toFixed(3)})`
    f.e.style.opacity = ((1 - span(a, .55, 1)) * clamp(g * 1.6) * (f.d < .8 ? .8 : 1)).toFixed(3)
  }
}

function render() {
  poses = []
  const i = Math.floor(pos + 1e-6), f = clamp(pos - i)
  const A = views[mod(i)], B = views[mod(i + 1)], moving = f > .0008 && f < .9992
  if (!moving) { const only = f > .5 ? B : A; views.forEach(v => v !== only && show(v, false)); draw(only, 0, false) }
  else { views.forEach(v => v !== A && v !== B && show(v, false)); draw(A, -f, dir < 0); draw(B, 1 - f, dir > 0) }
  if (fx) fx.render(poses, { dt: beat, time, still: calm.matches, rest: enter < 1 ? clamp((enter - .4) / .4) : 1 - Math.abs(pos - Math.round(pos)) * 2 })
  // Текст уходит первым, приходит последним; меняется, пока его не видно
  const near0 = Math.abs(pos - Math.round(pos)), now = mod(Math.round(pos))
  if (now !== shown) setText(now)
  const say = 1 - span(near0, .03, .24)
  ;[...info.children].forEach((e, k) => {
    const p = enter < 1 ? span(enter, .68 + k * .06, .86 + k * .06) : say
    e.style.opacity = p.toFixed(3); e.style.transform = `translate3d(${((1 - p) * -(18 + k * 12)).toFixed(1)}px,0,0)`
  })
  const q = enter < 1 ? span(enter, .78, 1) : 1
  if (!phone) { panel.style.opacity = q; $('#options').style.opacity = say } else panel.style.opacity = 1
  $('.note').style.opacity = phone ? q : Math.min(q, say) * .9
  dots.style.opacity = $('#open').style.opacity = q
  intro.style.opacity = enter < 1 ? 1 - span(enter, .16, .27) : 0
  intro.style.transform = `scale(${1 + enter * .5})`
}

let awake = true
new IntersectionObserver(([e]) => { const was = awake; awake = e.isIntersecting; if (awake && !was) requestAnimationFrame(frame) }).observe(stage)
function frame(ms) {
  if (!awake) return
  requestAnimationFrame(frame)
  const dt = Math.min(.034, (ms - last) / 1000 || .016); last = ms; beat = dt
  time += calm.matches ? 0 : dt
  if (enter < 1) enter = Math.min(1, enter + dt / 1.75)
  tx = calm.matches ? 0 : tx; mx += (tx - mx) * (1 - Math.exp(-dt * 5)); my += (ty - my) * (1 - Math.exp(-dt * 5))
  if (!drag) {
    const steps = 4
    for (let s = 0; s < steps; s++) { vel += ((goal - pos) * 62 - vel * 13.6) * dt / steps; const p = pos; pos += vel * dt / steps; cross(p) }
    if (Math.abs(goal - pos) < .0004 && Math.abs(vel) < .004) { pos = goal; vel = 0 }
  }
  render()
}
// Сторона раскрытия круга меняется только там, где на экране один напиток
function cross(p) {
  if (Math.floor(p + 1e-6) !== Math.floor(pos + 1e-6) || Math.abs(p - Math.round(p)) < .05) if (pos !== p) dir = pos > p ? 1 : -1
}
function go(to) {
  if (enter < 1) enter = 1
  goal = to; if (edit && edit.i !== mod(goal)) { edit = null; sum() }
  for (const s of [0, 1, -1]) load(views[mod(goal + s)])
  if (calm.matches) { stage.classList.add('fade'); setTimeout(() => { pos = goal; vel = 0; stage.classList.remove('fade') }, 180) }
}

// ---------- Управление ----------
stage.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { tx = -(e.clientX / W - .5) * 2; ty = -(e.clientY / H - .5) * 2 } if (fx && !calm.matches) fx.pointer(e.clientX - W / 2, e.clientY - H / 2, e.movementX * 60, e.movementY * 60) })
scenes.addEventListener('pointerdown', e => {
  if (!e.isPrimary || e.button) return
  if (enter < 1) enter = 1
  drag = { x: e.clientX, from: pos, t: e.timeStamp, lx: e.clientX, v: 0 }; vel = 0
  scenes.setPointerCapture(e.pointerId); [1, -1].forEach(s => load(views[mod(Math.round(pos) + s)]))
})
scenes.addEventListener('pointermove', e => {
  if (!drag || calm.matches) return
  const k = 1 / (W * (phone ? .8 : .55)), dt = Math.max(1, e.timeStamp - drag.t) / 1000, p = pos
  pos = drag.from + clamp((drag.x - e.clientX) * k, -.98, .98); cross(p)
  drag.v = mix(drag.v, (drag.lx - e.clientX) * k / dt, .5); vel = drag.v; drag.lx = e.clientX; drag.t = e.timeStamp
})
function drop(e) {
  if (!drag) return
  const d = drag; drag = null
  if (calm.matches) { const dx = d.x - e.clientX; return Math.abs(dx) > 40 ? go(Math.round(pos) + Math.sign(dx)) : 0 }
  const v = e.timeStamp - d.t > 90 ? 0 : clamp(d.v, -6, 6); vel = v
  const home = Math.round(d.from)
  go(clamp(Math.round(pos + v * .16), home - 1, home + 1))
}
scenes.addEventListener('pointerup', drop); scenes.addEventListener('pointercancel', drop)
let wheel = 0
stage.addEventListener('wheel', e => {
  if (Math.abs(e.deltaX) < Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) return
  e.preventDefault(); if (Date.now() - wheel > 650) { wheel = Date.now(); go(goal + Math.sign(e.deltaX)) }
}, { passive: false })
addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey || document.activeElement.matches('input,textarea') || scrollY > H * .6 || $('#order').open) return
  if (e.key === 'ArrowRight') go(goal + 1); if (e.key === 'ArrowLeft') go(goal - 1)
})

// ---------- Миниатюры, текст, сборка ----------
const arrow = (d, name) => { const b = el('button', 'arrow', dots); b.setAttribute('aria-label', name); b.innerHTML = `<svg viewBox="0 0 32 32"><path d="${d}"/></svg>`; return b }
arrow('M27 16H5l9-9M5 16l9 9', 'Предыдущий напиток').onclick = () => go(goal - 1)
const thumbs = MENU.map((m, i) => {
  const b = el('button', 'thumb', dots); b.setAttribute('aria-label', m.name); b.style.background = m.ink
  const p = el('img', '', b); p.alt = ''; p.src = 'img/' + m.id + '_thumb.webp' + V
  b.onclick = () => { let s = mod(i - mod(goal)); if (s > N / 2) s -= N; if (s) go(goal + s) }
  return b
})
arrow('M5 16h22l-9-9m9 9-9 9', 'Следующий напиток').onclick = () => go(goal + 1)

let edit = null // строка заказа, которую меняют в сборке
const picks = MENU.map(m => ({ size: 0, milk: 0, syrup: 0, qty: 1 }))
const total = i => { const m = MENU[i], p = picks[i]; return Object.keys(OPTIONS).reduce((s, k) => s + (k === 'milk' && !m.milk ? 0 : OPTIONS[k].items[p[k]][1]), m.price) * p.qty }
function setText(i) {
  shown = i; const m = MENU[i]
  const put = (c, t) => { info.querySelector(c).textContent = t }
  put('h1', m.name); put('.mix', m.mix); put('.price', rub(m.price))
  thumbs.forEach((t, j) => t.setAttribute('aria-current', j === i)); stage.dataset.current = m.id; stage.classList.toggle('flip', m.flip)
  stage.style.setProperty('--bg', m.bg); $('meta[name=theme-color]').content = m.bg
  $('#demo').textContent = ''; options()
}
function options() {
  const m = MENU[shown], box = $('#options'); box.textContent = ''
  for (const [k, o] of Object.entries(OPTIONS)) {
    if (k === 'milk' && !m.milk) continue
    const f = el('fieldset', '', box); el('legend', '', f).textContent = o.label
    o.items.forEach(([t, add], j) => {
      const l = el('label', '', f), r = el('input', '', l); r.type = 'radio'; r.name = k; r.checked = picks[shown][k] === j
      r.onchange = () => { picks[shown][k] = j; sum() }
      el('span', '', l).textContent = add ? `${t} +${add}` : t
    })
  }
  sum()
}
function sum() { $('#qty').textContent = picks[shown].qty; $('#total').textContent = rub(total(shown)); $('#add').firstChild.data = edit?.i === shown ? 'Сохранить, ' : 'В заказ, ' }
panel.addEventListener('click', e => { const q = e.target.dataset.q; if (q) { const p = picks[shown]; p.qty = clamp(p.qty + +q, 1, 20); sum() } })
panel.addEventListener('submit', e => { e.preventDefault(); take(shown) })
const sheet = on => { panel.classList.toggle('up', on); on ? $('#close').focus() : $('#open').focus() }
$('#open').onclick = () => sheet(true); $('#close').onclick = () => sheet(false)

// ---------- Старт ----------
stage.classList.add('live'); panel.hidden = dots.hidden = $('#open').hidden = false
size(); setText(0); views.forEach(v => show(v, false)); if (calm.matches) enter = 1
Promise.all([document.fonts.ready, ready3d]).then(() => { size(); return load(views[0]) }).then(() => { requestAnimationFrame(frame); load(views[1]); load(views[N - 1]); setTimeout(() => views.forEach(load), 2200) })
