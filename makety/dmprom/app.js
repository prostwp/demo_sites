const $ = s => document.querySelector(s), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e }
const D = await (await fetch('data.json')).json()
const SASH = { 1: 'одна створка', 2: 'две створки', 3: 'три створки' }, COL = { white: ['белый', '#f6f6f3'], oak: ['золотой дуб', '#a8692f'], walnut: ['орех', '#5a3a26'], anthr: ['антрацит', '#3a4045'] }
const st = { p: D.start || 0, sashes: 2, finish: D.profiles[D.start || 0].f || 'white', mode: 'closed' }
let model = null
const btn = (box, c, on) => { const b = el('button', c); b.type = 'button'; b.addEventListener('click', () => { on(); render() }); $(box).append(b); return b }
const max = Math.max(...D.profiles.map(p => p.k || 0)), profs = D.profiles.map((p, i) => { const b = btn('#profs', '', () => { const wood = !!D.profiles[st.p].f; st.p = i; if (p.f) st.finish = p.f; else if (wood) st.finish = 'white' }); b.append(el('b', '', p.n), el('span', '', p.d), el('strong', '', p.v)); if (p.k) { const m = el('i'); m.style.width = p.k / max * 100 + '%'; b.append(m) } return b })
const sash = [1, 2, 3].map(n => { const b = btn('#sash', '', () => { st.sashes = n }); b.setAttribute('aria-label', SASH[n]); for (let i = 0; i < n; i++) b.append(el('i')); return b })
const cols = Object.entries(COL).map(([k, [n, c]]) => { const b = btn('#cols', '', () => { st.finish = k }); b.style.setProperty('--c', c); b.setAttribute('aria-label', n); b.title = n; b.dataset.k = k; return b })
const modes = [...document.querySelectorAll('[data-mode]')]; modes.forEach(b => b.addEventListener('click', () => { st.mode = b.dataset.mode; render() }))
function render() {
  const p = D.profiles[st.p]
  profs.forEach((b, i) => b.setAttribute('aria-pressed', i === st.p)); sash.forEach((b, i) => b.setAttribute('aria-pressed', i + 1 === st.sashes))
  // дерево красят в цвет дерева, поэтому белый и антрацит для него гасим
  cols.forEach(b => { b.setAttribute('aria-pressed', b.dataset.k === st.finish); b.disabled = !!p.f && b.dataset.k === 'anthr' })
  modes.forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === st.mode))
  model?.set({ sashes: st.sashes, profile: p.w, finish: st.finish, mode: st.mode, glass: 'two' })
}
const msg = $('[name=msg]'); let auto = ''
$('#go').addEventListener('click', () => { if (!msg.value.trim() || msg.value === auto) msg.value = auto = `${D.profiles[st.p].n}, ${SASH[st.sashes]}, ${COL[st.finish][0]}` })
render()
try {
  const { createModel } = await import('./model.js'); model = createModel($('#model'), { view: D.view, wall: D.wall, state: { sashes: st.sashes, profile: D.profiles[st.p].w, finish: st.finish } })
  if (!model) throw 0; render()
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(() => { if (st.mode === 'closed') { st.mode = 'open'; render() } }, 1300)
} catch (e) { document.body.classList.add('flat'); modes.forEach(b => { b.disabled = true }) }
$('#form').addEventListener('submit', e => { e.preventDefault(); const t = e.target.elements.tel, n = $('#fnote'), bad = t.value.replace(/\D/g, '').length < 11; n.classList.toggle('bad', bad); n.textContent = bad ? 'Проверьте телефон: нужно 11 цифр.' : 'Форма работает. Это макет, заявка никуда не отправлена.'; if (bad) t.focus() })
