import { $, el, group, order } from './form.js';
const D = await (await fetch('data.json')).json(), st = { i: 0, mode: 'closed' }, M = [['closed', 'Закрыть'], ['tilt', 'Проветрить'], ['open', 'Открыть']];
let model = null;
const places = group('#places', D.places, (b, p) => { b.textContent = p.n; }, (p, i) => { st.i = i; draw(); }), modes = group('#modes', M, (b, m) => { b.textContent = m[1]; }, m => { st.mode = m[0]; draw(); });
const state = () => { const p = D.places[st.i]; return { sashes: p.sashes, profile: p.w, finish: p.finish, wallKind: p.wallKind, wallColor: p.wallColor, mode: st.mode }; };
function draw() {
  const p = D.places[st.i]; places.on(st.i); modes.on(M.findIndex(m => m[0] === st.mode)); $('#note').textContent = p.note;
  $('#fit').replaceChildren(...p.p.map(x => { const l = el('li'); l.append(el('b', '', x.n), el('span', 'k', x.k), el('span', 't', x.t)); return l; })); model?.set(state());
}
order(() => `${D.places[st.i].n}, профиль ${D.places[st.i].p[0].n} или ${D.places[st.i].p[1].n}`); draw();
try { const { createModel } = await import('./model.js'); model = createModel($('#model'), { view: D.view, wall: D.places[0].wallColor, ...(innerWidth > 900 ? {} : { ty: .86, zoom: 1.12 }), state: { ...state(), mode: 'closed' } }); if (!model) throw 0; draw(); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(() => { if (st.mode === 'closed') { st.mode = 'open'; draw(); } }, 1400); } catch (e) { console.warn('без 3D', e); document.body.classList.add('flat'); }
