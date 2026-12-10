import { createRoom, COLORS } from './scene.js?v=26';

const mobile = matchMedia('(max-width: 820px)').matches;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = s => document.querySelector(s);

// Реальные объекты «Альянса» с их сайта: площадь, итоговая цена, дата
const WORKS = [
  { img: 'w-lines-15',   t: 'Световые линии и люстра', a: 15, p: 41000, light: 'lines', d: '04.2025' },
  { img: 'w-track-24',   t: 'Треки и световые линии', a: 24, p: 54000, light: 'lines', d: '04.2025' },
  { img: 'w-light-26',   t: 'Гостиная и коридор, подсветка гардины', a: 26, p: 51000, light: 'float', d: '08.2025' },
  { img: 'w-2level-18',  t: 'Двухуровневый с подсветкой, спальня', a: 18, p: 24000, light: 'float', d: '05.2023' },
  { img: 'w-pendant-29', t: 'Кухня-гостиная, подвесы', a: 29, p: 47000, light: 'spots', d: '07.2025' },
  { img: 'w-kitchen-31', t: 'Кухня-гостиная, люстра и треки', a: 31, p: 42000, light: 'spots', d: '03.2025' },
  { img: 'w-matte-22',   t: 'Матовый с люстрами, комната', a: 22, p: 45000, light: 'spots', d: '06.2025' },
  { img: 'w-kitchen-12', t: 'Матовый на кухне, точечный свет', a: 12, p: 34000, light: 'spots', d: '02.2025' },
  { img: 'w-hall-21',    t: 'Коридор и гостиная', a: 21, p: 42000, light: 'spots', d: '05.2025' },
];

// Ориентир под ключ: линейная модель по 18 работам «Альянса» 2025 г. (≈ 14 000 ₽ + 1 360 ₽/м²) + опции
function estimate({ area, finish, color, light }) {
  let p = 14000 + 1360 * area;
  if (finish === 'fabric') p += 650 * area;
  if (color !== 'white') p += 120 * area;
  const side = Math.sqrt(area);
  if (light === 'float') p += 399 * side * 4;
  if (light === 'lines') p += 1790 * side;
  const r = v => Math.round(v / 500) * 500;
  return { mid: r(p), lo: r(p * 0.86), hi: r(p * 1.15) };
}
const rub = n => n.toLocaleString('ru-RU').replace(/[  ,]/g, ' ') + ' ₽';

// --- 3D ---
const state = { finish: 'matte', color: 'white', light: 'lines', night: true, area: 18 };
const room = createRoom($('#room'), { mobile, state: { ...state, power: 0 } });
if (!room) { $('#room').hidden = true; $('.stage-fallback').hidden = false; }

// «выключатель»: свет зажигается через мгновение после загрузки
if (room) {
  const t0 = performance.now() + 700, dur = reduce ? 1 : 1600;
  const on = now => { const p = Math.min(1, Math.max(0, (now - t0) / dur)); room.set({ power: p }); if (p < 1) requestAnimationFrame(on); };
  requestAnimationFrame(on);
}

// --- примерка ---
const sw = $('.swatches');
for (const [k, v] of Object.entries(COLORS)) {
  const b = document.createElement('button');
  b.type = 'button'; b.dataset.v = k; b.title = v.name; b.setAttribute('aria-label', v.name);
  b.setAttribute('aria-pressed', k === state.color);
  b.style.setProperty('--c', '#' + v.hex.toString(16).padStart(6, '0'));
  sw.append(b);
}
let shown = 0;
function countTo(el, to) {
  if (reduce || !shown) { el.textContent = '≈ ' + rub(to); shown = to; return; }
  const from = shown, t0 = performance.now();
  const step = now => { const t = Math.min(1, (now - t0) / 450); const e = 1 - Math.pow(1 - t, 3); el.textContent = '≈ ' + rub(Math.round((from + (to - from) * e) / 100) * 100); if (t < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step); shown = to;
}
function render() {
  room?.set({ finish: state.finish, color: state.color, light: state.light, night: state.night });
  const e = estimate(state);
  countTo($('#price'), e.mid);
  $('#price-label').textContent = state.light === 'stars' ? 'ориентир без звёзд — их считаем на замере' : 'ориентир под ключ';
  $('#range').textContent = `обычно ${rub(e.lo)} – ${rub(e.hi)} со светом и монтажом`;
  $('#area-out').textContent = state.area;
  $('#color-name').textContent = COLORS[state.color].name;
  const like = WORKS.filter(w => w.light === state.light).sort((a, b) => Math.abs(a.a - state.area) - Math.abs(b.a - state.area))[0];
  $('#like').innerHTML = like ? `Похожий объект: <b>${like.t.toLowerCase()}, ${like.a} м²</b> — вышло ${rub(like.p)}` : 'Звёздное небо считаем индивидуально: зависит от числа и яркости звёзд.';
  const what = $('#what');
  if (!what.dataset.touched) {
    const L = { spots: 'светильники', float: 'парящий', lines: 'световые линии', stars: 'звёздное небо' };
    const F = { matte: 'матовый', satin: 'сатин', gloss: 'глянец', fabric: 'ткань' };
    what.value = `из примерки: ${state.area} м², ${F[state.finish]}, ${COLORS[state.color].name.toLowerCase()}, ${L[state.light]}`;
  }
}
document.querySelectorAll('[data-key]').forEach(g => g.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  state[g.dataset.key] = b.dataset.v;
  g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
  render();
}));
document.querySelectorAll('.toggle button').forEach(b => b.addEventListener('click', () => {
  state.night = b.dataset.night === '1';
  document.querySelectorAll('.toggle button').forEach(x => x.setAttribute('aria-pressed', x === b));
  render();
}));
$('#area').addEventListener('input', e => { state.area = +e.target.value; render(); });
$('#what').addEventListener('input', e => { e.target.dataset.touched = '1'; });
render();

// «Примерить» — прокрутить до момента, когда панель уже выехала
const stageWrap = $('.stage-wrap');
const goTry = e => {
  e.preventDefault();
  scrollTo({ top: stageWrap.offsetTop + (stageWrap.offsetHeight - innerHeight) * 0.5, behavior: reduce ? 'auto' : 'smooth' });
};
$('#to-try').addEventListener('click', goTry);
$('.bar-nav a[href="#try"]').addEventListener('click', goTry);

// --- объекты ---
const track = $('#works-track');
track.innerHTML = WORKS.map((w, i) => `
  <figure class="work">
    <div class="ph"><img src="img/${w.img}.webp" alt="${w.t}, ${w.a} м²" loading="lazy" width="1200" height="900"></div>
    <figcaption>
      <span class="mono">№ ${String(i + 1).padStart(2, '0')} · ${w.a},0 м² · 1 день · ${w.d}</span>
      <b>${w.t}</b><em>${rub(w.p)}</em>
    </figcaption>
  </figure>`).join('');
const prog = document.createElement('div'); prog.className = 'works-progress'; prog.innerHTML = '<i></i>';
$('.works-sticky').append(prog);

// --- манифест: слова проявляются по прокрутке ---
const man = $('#manifest');
man.innerHTML = man.innerHTML.split(/(\s+)/).map(s => /\s+/.test(s) ? s : `<span class="w">${s}</span>`).join('');
const words = [...man.querySelectorAll('.w')];

// --- скролл-сцены ---
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const stage = $('.stage'), intro = $('#intro');
const worksWrap = $('.works-wrap');
const marquee = $('#marquee');
marquee.innerHTML += marquee.innerHTML; // бесшовная петля
const imgs = [...track.querySelectorAll('img')];
let mx = 0, lastY = scrollY, vel = 0;

function onFrame() {
  const y = scrollY;
  vel = vel * 0.9 + (y - lastY) * 0.1; lastY = y;

  // 1) сцена: 0–0.28 заголовок уходит, камера поднимает взгляд; 0.26–0.42 выезжает панель
  const span = stageWrap.offsetHeight - innerHeight;
  const p = clamp((y - stageWrap.offsetTop) / span);
  const a = clamp(p / 0.28), b = clamp((p - 0.26) / 0.16);
  intro.style.transform = `translateY(${-a * 120}px)`;
  intro.style.opacity = 1 - a;
  intro.style.visibility = a > 0.98 ? 'hidden' : '';
  stage.style.setProperty('--panel', b.toFixed(3));
  stage.style.setProperty('--panel-pe', b > 0.5 ? 'auto' : 'none');
  stage.style.setProperty('--shade', (1 - b * 0.85).toFixed(3));
  stage.style.setProperty('--marks', (1 - a).toFixed(3));
  stage.style.setProperty('--cue', (1 - clamp(p / 0.08)).toFixed(3));
  if (room) { room.setIntro(a); room.setShift(mobile ? 0 : b); }
  document.body.classList.toggle('past-hero', p >= 0.999);

  // 2) бегущая строка: едет сама и ускоряется от прокрутки
  if (!reduce) {
    mx -= 0.6 + Math.min(12, Math.abs(vel) * 0.35);
    const half = marquee.scrollWidth / 2;
    if (-mx > half) mx += half;
    marquee.style.transform = `translateX(${mx}px)`;
  }

  // 3) манифест
  const r = man.getBoundingClientRect();
  if (r.top < innerHeight && r.bottom > 0) {
    const mp = clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3));
    const n = Math.round(mp * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < n));
  }

  // 4) объекты: вертикальная прокрутка двигает ленту вбок
  if (!mobile) {
    const wr = worksWrap.getBoundingClientRect();
    if (wr.top < innerHeight && wr.bottom > 0) {
      const wp = clamp(-wr.top / (worksWrap.offsetHeight - innerHeight));
      const max = track.scrollWidth - innerWidth;
      track.style.transform = `translateX(${-wp * max}px)`;
      prog.style.setProperty('--wp', wp.toFixed(3));
      for (const img of imgs) {
        const rr = img.getBoundingClientRect();
        img.style.objectPosition = `${50 + ((rr.left + rr.width / 2) / innerWidth - 0.5) * 40}% 50%`;
      }
    }
  }
  requestAnimationFrame(onFrame);
}
requestAnimationFrame(onFrame);

// --- заявка (демо: при запуске подключается отправка в Telegram или на почту) ---
$('#lead-form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, note = $('#form-note');
  if (f.phone.value.replace(/\D/g, '').length < 10) { note.textContent = 'Укажите телефон — перезвоним.'; f.phone.focus(); return; }
  note.innerHTML = 'Это демо-версия сайта, заявки пока не отправляются. Позвоните: <a href="tel:+74872580540">+7 (4872) 580-540</a>';
});
