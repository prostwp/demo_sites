import { $, el, group, order } from './form.js';
const WORK = [['weld', 'Усиление парапета', 'сварочные работы'], ['glass', 'Остекление', 'рамы, отлив, нащельники'], ['roof', 'Козырёк', 'над балконом'], ['skin', 'Обшивка снаружи', 'фасадные материалы'], ['inner', 'Отделка внутри', 'пластиковые панели, подоконник']];
const st = { on: [], mech: 'slide', inside: false }; let model = null, auto = true;
const work = group('#work', WORK, (b, w) => b.append(el('i'), el('b', '', w[1]), el('span', '', w[2])), w => { auto = false; st.on = st.on.includes(w[0]) ? st.on.filter(x => x !== w[0]) : [...st.on, w[0]]; if (w[0] === 'inner' && st.on.includes('inner')) st.inside = true; else if (w[0] === 'skin' || w[0] === 'roof' || w[0] === 'weld') st.inside = false; draw(); });
const look = group('#look', ['Снаружи', 'Изнутри'], (b, t) => { b.textContent = t; }, (t, i) => { st.inside = !!i; if (auto || (i && !st.on.length)) st.on = WORK.map(w => w[0]); auto = false; draw(); });
const mech = group('#mech', [['slide', 'Раздвижные'], ['turn', 'Поворотные']], (b, m) => { b.textContent = m[1]; }, m => { if (auto) st.on = WORK.map(w => w[0]); auto = false; st.mech = m[0]; if (!st.on.includes('glass')) st.on = [...st.on, 'glass']; draw(); });
function draw() { work.B.forEach((b, i) => b.setAttribute('aria-pressed', st.on.includes(WORK[i][0]))); look.on(+st.inside); mech.on(st.mech === 'slide' ? 0 : 1); model?.set({ ...st }); }
order(() => { const a = WORK.filter(w => st.on.includes(w[0])).map(w => w[1].toLowerCase()); return `Балкон: ${a.length === 5 ? 'под ключ' : a.join(', ') || 'нужна консультация'}${st.on.includes('glass') ? ', створки ' + (st.mech === 'slide' ? 'раздвижные' : 'поворотно-откидные') : ''}`; });
draw();
const all = () => { st.on = WORK.map(w => w[0]); draw(); };
try { const { createBalcony } = await import('./balkon.js'); model = createBalcony($('#model')); if (!model) throw 0; draw();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) all(); else WORK.forEach((w, i) => setTimeout(() => { if (auto) { st.on = WORK.slice(0, i + 1).map(x => x[0]); draw(); } }, 900 + i * 950));
} catch (e) { console.warn('без 3D', e); document.body.classList.add('flat'); all(); }
