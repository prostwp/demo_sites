import { $, el, rub, group, order } from './form.js';
const { series } = await (await fetch('data.json')).json(), st = { s: 0, r: '1' };
const ser = group('#ser', series, (b, s) => { const i = el('img'); i.src = `img/s_${s.id}.jpg`; i.alt = ''; i.width = 194; i.height = 230; b.append(i, el('span', '', s.n)); }, (s, i) => { st.s = i; if (st.r !== 'l' && !s.rooms[st.r]) st.r = '1'; draw(); });
const R = ['1', '2', '3', '4', 'l'], rooms = group('#rooms', R, (b, r) => { b.append(el('b', '', r === 'l' ? 'Лоджия' : r)); if (r !== 'l') b.setAttribute('aria-label', r + '-комнатная квартира'); }, r => { st.r = r; draw(); });
let model = null;
function draw() {
  const s = series[st.s], l = st.r === 'l'; ser.on(st.s); rooms.on(R.indexOf(st.r)); rooms.B.forEach((b, i) => { b.disabled = R[i] !== 'l' && !s.rooms[R[i]]; });
  $('#ask').textContent = `Дом ${s.n}. Сколько комнат?`; $('#price').textContent = 'от ' + rub(l ? s.lr : s.rooms[st.r]);
  $('#what').textContent = l ? `Лоджия в профиле Rehau: доставка, монтаж, подоконник и отлив. Раздвижные алюминиевые рамы от ${rub(s.lp)}.` : 'Все окна квартиры: доставка, монтаж, откосы, подоконники и отливы.';
  model?.set({ series: s.id, floors: s.floors, colors: s.colors, rooms: l ? 1 : +st.r, loggia: l });
}
order(() => `Дом ${series[st.s].n}, ${st.r === 'l' ? 'остекление лоджии' : st.r + '-комнатная квартира'}`);
draw();
try { const { createHouse } = await import('./dom.js'); model = createHouse($('#model')); if (!model) throw 0; draw(); } catch (e) { console.warn('без 3D', e); document.body.classList.add('flat'); }
