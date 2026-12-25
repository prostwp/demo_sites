// Общая часть страниц: выбор инструмента, форма, запасной вид без 3D
export const $ = s => document.querySelector(s), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
export const rub = n => n.toLocaleString('ru-RU', { maximumFractionDigits: 2 }).replace(/\s/g, '\u00a0') + '\u00a0₽';
export const pick = (box, on, text) => { const b = el('button', '', text); b.type = 'button'; b.addEventListener('click', on); (typeof box === 'string' ? $(box) : box).append(b); return b; };
export const plural = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? b : c;
export let D = {};
export async function run() {
  D = await (await fetch('data.json')).json(); let T = null;
  try { T = await (await import(`./${D.tool}.js`)).init(); } catch (e) { console.error(e); }
  if (!T?.ok) { document.body.classList.add('flat'); if (D.flat) $('.viz').textContent = 'Визуализация: ' + D.flat; } document.body.classList.add('ready');
  const msg = $('[name=msg]'); let auto = '';
  $('#go')?.addEventListener('click', () => { if (T && (!msg.value.trim() || msg.value === auto)) msg.value = auto = T.note(); });
  $('#form').addEventListener('submit', e => { e.preventDefault(); const t = e.target.elements.tel, n = $('#fnote'), bad = t.value.replace(/\D/g, '').length < 11; n.classList.toggle('bad', bad); n.textContent = bad ? 'Проверьте телефон: нужно 11 цифр.' : 'Форма работает. Это макет, заявка никуда не отправлена.'; if (bad) t.focus(); });
}
