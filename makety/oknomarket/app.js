import { $, el, group, order } from './form.js';
const D = await (await fetch('data.json')).json(), st = { step: 0, sashes: 2, mode: 'closed' };
const STEP = [['1–2 дня', 'Замер', 'Специалист приедет бесплатно'], ['1 рабочий день', 'Завод', 'Собираем раму, створки и стеклопакет'], ['1–3 дня', 'Монтаж', 'Привозим и ставим на место']], SN = ['одна створка', 'две створки', 'три створки'];
let model = null, auto = true, timer = [];
const stop = () => { auto = false; timer.forEach(clearTimeout); };
const steps = group('#steps', STEP, (b, s) => b.append(el('strong', '', s[0]), el('b', '', s[1]), el('span', '', s[2])), (s, i) => { stop(); st.step = i; st.mode = 'closed'; draw(); });
const sash = group('#sash', [1, 2, 3], (b, n) => { b.setAttribute('aria-label', SN[n - 1]); for (let i = 0; i < n; i++) b.append(el('i')); }, n => { stop(); st.sashes = n; if (!st.step) st.step = 1; draw(); });
const M = [['closed', 'Закрыть'], ['tilt', 'Проветрить'], ['open', 'Открыть']], modes = group('#modes', M, (b, m) => { b.textContent = m[1]; }, m => { stop(); st.step = 2; st.mode = m[0]; draw(); });
function draw() { steps.on(st.step); sash.on(st.sashes - 1); modes.on(st.step === 2 ? M.findIndex(m => m[0] === st.mode) : -1); model?.set({ sashes: st.sashes, mode: st.mode, step: st.step, profile: 70, finish: 'white' }); }
order(() => `Замер, ${SN[st.sashes - 1]}`); draw();
try {
  const { createModel } = await import('./model.js'); model = createModel($('#model'), { view: D.view, wall: '#e9e4da', zoom: innerWidth > 900 ? .84 : 1, state: { step: 0, sashes: 2, profile: 70, finish: 'white' } }); if (!model) throw 0; draw();
  // один раз показываем путь целиком, дальше решает человек
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = [[1, 'closed', 1700], [2, 'closed', 4300], [2, 'open', 5900]].map(([s, m, t]) => setTimeout(() => { if (auto) { st.step = s; st.mode = m; draw(); } }, t)); else { st.step = 2; draw(); }
} catch (e) { console.warn('без 3D', e); document.body.classList.add('flat'); }
