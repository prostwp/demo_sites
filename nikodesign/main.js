import { createWindow, FINISH, PROFILE } from './window.js?v=5';

const $ = s => document.querySelector(s);
const mobile = matchMedia('(max-width: 760px)').matches;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const state = { sashes: 2, profile: 70, glass: 'two', finish: 'white', mode: 'closed' };
const win = createWindow($('#win'), { mobile, state });

const GLASS = { one: { name: '1-камерный', panes: 2 }, two: { name: '2-камерный', panes: 3 }, energy: { name: 'энергосберегающий', panes: 3 } };
const warmth = s => Math.min(1, (s.profile - 50) / 40 * 0.5 + (s.glass === 'one' ? 0 : s.glass === 'two' ? 0.35 : 0.5));
const quiet = s => Math.min(1, (s.glass === 'one' ? 0.25 : s.glass === 'two' ? 0.55 : 0.7) + (s.profile - 58) / 24 * 0.3);

// --- цвета ламинации ---
const sw = $('.swatches');
for (const [k, v] of Object.entries(FINISH)) {
  const b = document.createElement('button');
  b.type = 'button'; b.dataset.v = k; b.title = v.name; b.setAttribute('aria-label', v.name); b.setAttribute('aria-pressed', k === state.finish);
  b.style.setProperty('--c', v.wood ? `linear-gradient(100deg, #${v.hex.toString(16)} 0 40%, #${(v.hex - 0x181008).toString(16)} 40% 55%, #${v.hex.toString(16)} 55%)` : '#' + v.hex.toString(16).padStart(6, '0'));
  sw.append(b);
}

// --- синхронизация интерфейса ---
function render() {
  win?.set({ sashes: state.sashes, profile: state.profile, glass: state.glass, finish: state.finish, mode: state.mode });
  const cham = PROFILE[state.profile].cham, panes = GLASS[state.glass].panes;
  $('#h-mm').textContent = state.profile;
  $('#cham-n').textContent = cham;
  $('#cham-w').textContent = cham === 3 ? 'камеры' : 'камер';
  $('#f-depth').textContent = state.profile + ' мм';
  $('#f-cham').textContent = cham;
  $('#f-glass').textContent = panes;
  $('#cut-cap').textContent = `${state.profile} мм · ${cham} камер${cham === 3 ? 'ы' : ''} · ${panes} стекла`;
  $('#fin-name').textContent = FINISH[state.finish].name;
  $('#m-warm').style.width = Math.round(20 + warmth(state) * 80) + '%';
  $('#m-quiet').style.width = Math.round(20 + quiet(state) * 80) + '%';
  $('#frost-note').classList.toggle('on', state.mode === 'closed' && warmth(state) < 0.45);
  const sashWord = { 1: 'одностворчатое', 2: 'двустворчатое', 3: 'трёхстворчатое' }[state.sashes];
  $('#cfg-summary').textContent = `Окно ${sashWord}, профиль ${state.profile} мм (${cham} камер${cham === 3 ? 'ы' : ''}), стеклопакет ${GLASS[state.glass].name}, цвет — ${FINISH[state.finish].name.toLowerCase()}`;
  drawCut(state.profile, cham, panes);
}
document.querySelectorAll('[data-key]').forEach(g => g.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const v = b.dataset.v; state[g.dataset.key] = isNaN(+v) ? v : +v;
  g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
  render();
}));
document.querySelectorAll('.handle button').forEach(b => b.addEventListener('click', () => {
  state.mode = b.dataset.mode;
  document.querySelectorAll('.handle button').forEach(x => x.setAttribute('aria-pressed', x === b));
  render();
}));

// --- термометр в комнате: остывает, пока окно открыто, и греется обратно ---
let tIn = 22;
const tEl = $('#t-in'), tBox = $('.temp-in');
setInterval(() => {
  const target = state.mode === 'open' ? 14 : state.mode === 'tilt' ? 19 : 22;
  const step = state.mode === 'open' ? 0.5 : 0.25;
  if (Math.abs(target - tIn) > 0.01) tIn += Math.sign(target - tIn) * Math.min(step, Math.abs(target - tIn));
  tEl.textContent = (tIn >= 0 ? '+' : '−') + Math.round(Math.abs(tIn)) + '°';
  tBox.classList.toggle('cold', tIn < 20);
}, reduce ? 50 : 420);

// --- разрез профиля (SVG) ---
const NS = 'http://www.w3.org/2000/svg';
function el(tag, attrs, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.append(e); return e; }
function drawCut(depth, cham, panes) {
  const svg = $('#cut'); svg.innerHTML = '';
  const W = depth * 3.6, x0 = 260 - W / 2, y0 = 300, H = 150;
  const ice = '#8ec5ff', frost = '#eef2f6', mute = '#93a3b6', warm = '#ff8a3d';
  // стороны
  el('text', { x: 18, y: 36, fill: ice, 'font-family': 'Oswald', 'font-size': 18, 'letter-spacing': 2 }, svg).textContent = 'УЛИЦА  −18°';
  el('text', { x: 502, y: 36, fill: warm, 'font-family': 'Oswald', 'font-size': 18, 'letter-spacing': 2, 'text-anchor': 'end' }, svg).textContent = 'КОМНАТА  +22°';
  // стеклопакет над профилем
  const gx0 = x0 + W * 0.22, gx1 = x0 + W * 0.78;
  for (let i = 0; i < panes; i++) {
    const x = gx0 + (i / (panes - 1)) * (gx1 - gx0);
    el('line', { x1: x, y1: 60, x2: x, y2: y0 + 12, stroke: frost, 'stroke-width': 4, class: 'draw', style: `--len:${y0 - 48}` }, svg);
  }
  el('rect', { x: gx0 + 3, y: y0 - 30, width: gx1 - gx0 - 6, height: 26, fill: 'none', stroke: mute, 'stroke-width': 2, class: 'draw', style: `--len:${2 * (gx1 - gx0) + 40}` }, svg);
  // корпус профиля
  const body = `M${x0},${y0} h${W * 0.2} v-10 h${W * 0.6} v10 h${W * 0.2} v${H} h-${W} Z`;
  el('path', { d: body, fill: 'rgba(238,242,246,.06)', stroke: frost, 'stroke-width': 3, 'stroke-linejoin': 'round', class: 'draw', style: `--len:${2 * W + 2 * H + 40}` }, svg);
  // камеры
  const cw = W / cham;
  for (let i = 1; i < cham; i++) el('line', { x1: x0 + i * cw, y1: y0 + (i % 2 ? 0 : 14), x2: x0 + i * cw, y2: y0 + H, stroke: ice, 'stroke-width': 2, class: 'draw', style: `--len:${H}` }, svg);
  el('line', { x1: x0 + cw, y1: y0 + H * 0.55, x2: x0 + W - cw, y2: y0 + H * 0.55, stroke: ice, 'stroke-width': 2, class: 'draw', style: `--len:${W}` }, svg);
  // армирование
  const mc = Math.floor(cham / 2), ax = x0 + mc * cw + 8, aw = cw - 16;
  el('path', { d: `M${ax},${y0 + H * 0.55 + 10} v${H * 0.45 - 22} h${aw} v-${H * 0.45 - 22}`, fill: 'none', stroke: warm, 'stroke-width': 5, 'stroke-linecap': 'round', class: 'draw', style: `--len:${H + aw}` }, svg);
  // уплотнители
  for (const x of [gx0 - 9, gx1 + 3]) el('rect', { x, y: y0 - 16, width: 6, height: 14, rx: 2, fill: '#000', stroke: frost, 'stroke-width': 1 }, svg);
  // подписи
  const lab = (x1, y1, x2, y2, t, anchor = 'start') => {
    el('line', { x1, y1, x2, y2, stroke: mute, 'stroke-width': 1 }, svg);
    el('circle', { cx: x1, cy: y1, r: 3, fill: frost }, svg);
    el('text', { x: x2 + (anchor === 'start' ? 6 : -6), y: y2 + 5, fill: frost, 'font-family': 'Golos Text', 'font-size': 15, 'text-anchor': anchor }, svg).textContent = t;
  };
  lab(gx1, 120, 470, 120, 'стекло', 'end');
  lab(gx0 + 1, y0 - 18, 40, 232, 'уплотнитель');
  lab(x0 + cw / 2, y0 + H * 0.3, 40, 480, `${cham} камер${cham === 3 ? 'ы' : ''}`);
  lab(ax + aw / 2, y0 + H - 14, 480, 480, 'армирование', 'end');
  // размер по глубине
  el('line', { x1: x0, y1: y0 + H + 22, x2: x0 + W, y2: y0 + H + 22, stroke: ice, 'stroke-width': 1.5 }, svg);
  for (const x of [x0, x0 + W]) el('line', { x1: x, y1: y0 + H + 14, x2: x, y2: y0 + H + 30, stroke: ice, 'stroke-width': 1.5 }, svg);
  el('text', { x: 260, y: y0 + H + 46, fill: ice, 'font-family': 'Oswald', 'font-size': 20, 'text-anchor': 'middle' }, svg).textContent = `${depth} мм`;
  cutProgress();
}
function cutProgress() {
  const r = $('#cut').getBoundingClientRect();
  const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height + innerHeight * 0.3)));
  $('#cut').style.setProperty('--p', reduce ? 1 : Math.min(1, p * 1.4).toFixed(3));
}
render();

// --- прокрутка: шапка, бренды, линия монтажа, появление блоков ---
const top = $('.top'), rows = [...document.querySelectorAll('.brands-row')], steps = $('.steps');
rows.forEach(r => r.innerHTML += r.innerHTML);
let bx = 0;
function onScroll() {
  top.classList.toggle('solid', scrollY > innerHeight * 0.6);
  cutProgress();
  const sr = steps.getBoundingClientRect();
  steps.style.setProperty('--sp', Math.min(1, Math.max(0, (innerHeight * 0.8 - sr.top) / (sr.height + innerHeight * 0.2))).toFixed(3));
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();
(function tick() {
  if (!reduce) {
    bx += 0.5 + Math.abs(scrollY - (tick.y ?? scrollY)) * 0.4; tick.y = scrollY;
    rows.forEach(r => { const half = r.scrollWidth / 2; const x = (bx % half); r.style.transform = `translateX(${r.dataset.dir === '1' ? -x : x - half}px)`; });
  }
  requestAnimationFrame(tick);
})();
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
document.querySelectorAll('.inside-text, .cut, .bal, .steps li, .clients, .quotes blockquote, .contacts-grid > *').forEach((n, i) => { n.classList.add('rv'); n.style.transitionDelay = (i % 3) * 0.08 + 's'; io.observe(n); });

// --- заявка (демо: на запуске подключается отправка в Telegram или на почту) ---
$('#calc-btn').addEventListener('click', () => setTimeout(() => $('#lead-form input[name=phone]').focus({ preventScroll: true }), 700));
$('#lead-form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, note = $('#form-note');
  if (f.phone.value.replace(/\D/g, '').length < 10) { note.textContent = 'Укажите телефон — перезвоним.'; f.phone.focus(); return; }
  note.innerHTML = 'Это демо-версия сайта, заявки пока не отправляются. Позвоните: <a href="tel:+79606144040">+7 (960) 614-40-40</a>';
});
