import { $, el, rub, group, order } from './form.js';
// модели, полотна и цены ровно как в карточках на сайте салонов; где цены нет, так и пишем
const M = [
  { n: 'Арт декор 1', k: 'ad1', g: ['Глухая', 'Со стеклом'], p: ['Медь', 'Бронза'], c: { '00': 24394, '10': 24833 } },
  { n: 'Арт декор 2', k: 'ad2', g: ['Глухая', 'Со стеклом'], p: ['Серебро'], c: { '00': 24394, '10': 24833 } },
  { n: 'Арт декор 3', k: 'ad3', g: ['Глухая', 'Стекло сверху', 'Стекло в середине'], p: [], c: {} },
  { n: 'Арт 3', k: 'art3', g: ['Глухая', 'Стекло сверху', 'Стекло в середине'], p: [], c: {} }];
const st = { m: 0, g: 0, p: 0, open: false }; let model = null, auto = true;
const mod = group('#mod', M, (b, m, i) => { const im = el('img'); im.src = `img/m${i + 1}.jpg`; im.alt = ''; b.append(im, el('span', '', m.n)); }, (m, i) => { auto = false; st.m = i; st.g = Math.min(st.g, m.g.length - 1); st.p = 0; st.open = false; opts(); draw(); }); // дверь закрываем: модель видно целиком
const op = group('#open', ['Закрыть', 'Открыть'], (b, t) => { b.textContent = t; }, (t, i) => { auto = false; st.open = !!i; draw(); });
let gl, pat; function opts() { const m = M[st.m]; $('#gl').replaceChildren(); $('#pat').replaceChildren(); $('#gl').dataset.n = m.g.length; gl = group('#gl', m.g, (b, t) => { b.textContent = t; }, (t, i) => { auto = false; st.g = i; st.open = false; draw(); }); const two = m.p.length > 1; $('#pat').hidden = !two; pat = two ? group('#pat', m.p, (b, t) => { b.textContent = 'Патина ' + t.toLowerCase(); }, (t, i) => { auto = false; st.p = i; st.open = false; draw(); }) : null; }
function draw() { const m = M[st.m], c = m.c[`${st.g}${st.p}`]; mod.on(st.m); gl.on(st.g); pat?.on(st.p); op.on(+st.open);
  $('#sum').innerHTML = c ? rub(c).replace('₽', '<i>₽</i>') : 'Цену скажем в\u00a0салоне'; $('#about').textContent = c ? 'за полотно, массив дуба, 2000\u00a0×\u00a0600–900\u00a0×\u00a040\u00a0мм' : 'или по\u00a0телефону, под ваш размер проёма'; model?.set({ kind: m.k, glass: st.g, patina: st.p, open: st.open }); }
order(() => { const m = M[st.m]; return `${m.n}, ${m.g[st.g].toLowerCase()}${m.p.length ? ', патина ' + m.p[st.p].toLowerCase() : ''}`; }); opts(); draw();
try { const { createRoom } = await import('./komnata.js'); model = createRoom($('#model'), innerWidth > 900); if (!model) throw 0; draw(); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(() => { if (auto) { st.open = true; draw(); } }, 1700); } catch (e) { console.warn('без 3D', e); document.body.classList.add('flat'); }
