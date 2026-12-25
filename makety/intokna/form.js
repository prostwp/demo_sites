// Форма-демо и помощники для первого экрана
export const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
export const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
export const rub = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0₽';
// группа кнопок: выбранная отмечена aria-pressed
export function group(box, items, make, pick) { const B = items.map((it, i) => { const b = el('button'); b.type = 'button'; make(b, it, i); b.addEventListener('click', () => pick(it, i)); $(box).append(b); return b; }); return { B, on: i => B.forEach((b, k) => b.setAttribute('aria-pressed', k === i)) }; }
// подставляет выбор человека в заявку, но не затирает то, что он написал сам
export function order(text) { let auto = ''; const m = $('[name=msg]'); $$('[data-go]').forEach(b => b.addEventListener('click', () => { if (!m.value.trim() || m.value === auto) m.value = auto = text(); })); }
$('#form').addEventListener('submit', e => { e.preventDefault(); const t = e.target.elements.tel, n = $('#fnote'), bad = t.value.replace(/\D/g, '').length < 11; n.classList.toggle('bad', bad); n.textContent = bad ? 'Проверьте телефон: нужно 11 цифр.' : 'Форма работает. Это макет, заявка никуда не отправлена.'; if (bad) t.focus(); });
