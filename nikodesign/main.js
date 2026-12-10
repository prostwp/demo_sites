import { createModel, FINISH, PROFILE } from './model.js?v=30';

const $ = s => document.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const state = { sashes: 2, profile: 70, glass: 'two', finish: 'white', mode: 'closed' };
const model = createModel($('#model'), { state });
if (!model) $('.drag').textContent = '3D не запустился в этом браузере';

const GLASS = { one: { panes: 2, name: '2 стекла' }, two: { panes: 3, name: '3 стекла' }, energy: { panes: 3, name: '3 стекла, энергосберегающий' } };
const SASH = { 1: 'Одностворчатое', 2: 'Двустворчатое', 3: 'Трёхстворчатое' };
const chamWord = n => (n === 3 ? 'камеры' : 'камер');
// качественная шкала 1–5, не паспортные цифры
const warm = s => Math.round(1 + Math.min(4, (s.profile - 58) / 24 * 2 + (s.glass === 'one' ? 0 : s.glass === 'two' ? 1.2 : 2)));
const quiet = s => Math.round(1 + Math.min(4, (s.glass === 'one' ? 0.5 : s.glass === 'two' ? 1.8 : 2.2) + (s.profile - 58) / 24 * 1.5));
const dots = (el, n) => { el.innerHTML = Array.from({ length: 5 }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join(''); el.setAttribute('aria-label', `${n} из 5`); };

// ламинация
const sw = $('.swatches');
for (const [k, v] of Object.entries(FINISH)) {
  const b = document.createElement('button');
  const hex = '#' + v.hex.toString(16).padStart(6, '0');
  b.type = 'button'; b.dataset.v = k; b.title = v.name; b.setAttribute('aria-label', v.name); b.setAttribute('aria-pressed', k === state.finish);
  b.style.setProperty('--c', v.wood ? `repeating-linear-gradient(100deg, ${hex} 0 5px, rgba(0,0,0,.18) 5px 6px, ${hex} 6px 11px)` : hex);
  sw.append(b);
}

function render() {
  model?.set(state);
  const cham = PROFILE[state.profile].cham, g = GLASS[state.glass];
  $('#spec-line').textContent = `${SASH[state.sashes]} · профиль ${state.profile} мм · ${cham} ${chamWord(cham)} · ${g.name}`;
  $('#fin-name').textContent = FINISH[state.finish].name.toLowerCase();
  dots($('#d-warm'), warm(state)); dots($('#d-quiet'), quiet(state));
  $('#cfg').textContent = `${SASH[state.sashes].toLowerCase()}, ${state.profile} мм, ${g.name}, ${FINISH[state.finish].name.toLowerCase()}`;
  document.querySelectorAll('.col').forEach(c => c.classList.toggle('on', +c.dataset.profile === state.profile));
  document.querySelectorAll('[data-key=profile] button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === state.profile));
}
document.querySelectorAll('[data-key]').forEach(grp => grp.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const v = b.dataset.v; state[grp.dataset.key] = isNaN(+v) ? v : +v;
  grp.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
  render();
}));
document.querySelectorAll('.handle button').forEach(b => b.addEventListener('click', () => {
  state.mode = b.dataset.mode;
  document.querySelectorAll('.handle button').forEach(x => x.setAttribute('aria-pressed', x === b));
  render();
}));
// колонка сравнения примеряет профиль на модели
document.querySelectorAll('.col').forEach(c => c.addEventListener('click', () => {
  state.profile = +c.dataset.profile; render();
  $('#top').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
}));

// чертежи разреза: только графика, подписи — в легенде под таблицей
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, a, p) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); p.append(e); return e; };
document.querySelectorAll('svg.cut').forEach(svg => {
  const d = +svg.dataset.d, c = +svg.dataset.c, panes = d === 58 ? 2 : 3;
  const W = d * 2.2, x0 = (220 - W) / 2, y0 = 84, H = 74;
  const ink = '#1b1d20';
  // стеклопакет
  const gx0 = x0 + W * 0.28, gx1 = x0 + W * 0.72;
  for (let i = 0; i < panes; i++) { const x = gx0 + (i / (panes - 1)) * (gx1 - gx0); el('rect', { x: x - 2.5, y: 8, width: 5, height: y0 - 14, fill: '#9fc3e6' }, svg); }
  el('rect', { x: gx0 + 3, y: y0 - 18, width: gx1 - gx0 - 6, height: 10, fill: '#8a8f96' }, svg);
  // уплотнители
  el('rect', { x: gx0 - 9, y: y0 - 12, width: 5, height: 12, rx: 1.5, fill: ink }, svg);
  el('rect', { x: gx1 + 4, y: y0 - 12, width: 5, height: 12, rx: 1.5, fill: ink }, svg);
  // корпус профиля и камеры
  el('path', { d: `M${x0},${y0} h${W * 0.22} v-6 h${W * 0.56} v6 h${W * 0.22} v${H} h-${W} Z`, fill: '#fff', stroke: ink, 'stroke-width': 2, 'stroke-linejoin': 'round' }, svg);
  const cw = W / c;
  for (let i = 1; i < c; i++) el('line', { x1: x0 + i * cw, y1: y0 + (i % 2 ? 0 : 10), x2: x0 + i * cw, y2: y0 + H, stroke: ink, 'stroke-width': 1.5 }, svg);
  el('line', { x1: x0 + cw, y1: y0 + H * 0.5, x2: x0 + W - cw, y2: y0 + H * 0.5, stroke: ink, 'stroke-width': 1.5 }, svg);
  // армирование
  const mc = Math.floor(c / 2), ax = x0 + mc * cw + 5, aw = cw - 10;
  el('path', { d: `M${ax},${y0 + H * 0.5 + 6} v${H * 0.5 - 12} h${aw} v-${H * 0.5 - 12}`, fill: 'none', stroke: '#8a8f96', 'stroke-width': 4, 'stroke-linecap': 'round' }, svg);
});

// отзывы с сайта компании
const REVIEWS = [
  ['Делали капитальный ремонт квартиры и заказали окна REHAU. Всё сделали быстро и качественно, даже немного раньше срока. Мастера аккуратные, а главное — довольны ценой.', 'Ольга Алексеевна, Тула'],
  ['Менеджеры помогли выбрать окно под мои запросы и уложились в запланированную сумму. Мастера — профессионалы, да ещё и вежливые. Буду менять другое окно — обращусь снова.', 'Иван Леонидович, Ленинский район'],
  ['Прекрасное качество и отличная установка. Зимой было очень тепло, никаких сквозняков. Была небольшая задержка с доставкой, но летом все меняют окна.', 'Сергей, Щёкино'],
];
let ri = 0;
function showReview(i) {
  ri = (i + REVIEWS.length) % REVIEWS.length;
  const q = $('#rv-text'); q.classList.add('fade');
  setTimeout(() => { q.textContent = '«' + REVIEWS[ri][0] + '»'; $('#rv-who').textContent = REVIEWS[ri][1]; $('#rv-n').textContent = `${ri + 1} / ${REVIEWS.length}`; q.classList.remove('fade'); }, reduce ? 0 : 250);
}
$('#rv-prev').addEventListener('click', () => showReview(ri - 1));
$('#rv-next').addEventListener('click', () => showReview(ri + 1));
showReview(0);

// мягкое появление блоков
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll('.strip > div, .col, .bal, .steps li, .tiles li, .review, .card-addr, .form').forEach((n, i) => { n.classList.add('rv'); n.style.transitionDelay = (i % 4) * 0.06 + 's'; io.observe(n); });

render();

// заявка (демо: на запуске подключается отправка в Telegram или на почту)
$('#lead-form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, note = $('#form-note');
  if (f.phone.value.replace(/\D/g, '').length < 10) { note.textContent = 'Укажите телефон — перезвоним.'; f.phone.focus(); return; }
  note.innerHTML = 'Это демо-версия сайта, заявки пока не отправляются. Позвоните: <a href="tel:+79606144040">+7 (960) 614-40-40</a>';
});

// шапка: тень и сворачивание служебной строки, подсветка текущего раздела, меню на телефоне
const bar = $('#top-bar'), nav = $('#nav'), burger = $('.burger');
addEventListener('scroll', () => bar.classList.toggle('scrolled', scrollY > 40), { passive: true });
burger.addEventListener('click', () => { const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }));
const links = [...nav.querySelectorAll('a')];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
links.forEach(a => { const t = document.querySelector(a.getAttribute('href')); if (t) spy.observe(t); });
