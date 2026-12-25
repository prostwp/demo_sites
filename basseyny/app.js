(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const num = n => String(n).replace('.', ',');
  const rub = n => n.toLocaleString('ru-RU').replace(/\s/g, '\u00a0') + '\u00a0₽';
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- меню на узких экранах ---------- */
  const nav = $('#nav'), menu = $('#menu');
  const openMenu = on => { nav.classList.toggle('is-open', on); menu.setAttribute('aria-expanded', on); };
  menu.addEventListener('click', () => openMenu(!nav.classList.contains('is-open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) openMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { openMenu(false); menu.focus(); } });
  document.addEventListener('pointerdown', e => { if (!e.target.closest('.top')) openMenu(false); });

  /* ---------- виды бассейнов ---------- */
  $$('.lane-hit').forEach(b => b.addEventListener('click', () => {
    $$('.lane').forEach(l => {
      const on = l === b.parentElement;
      l.classList.toggle('is-open', on); l.querySelector('.lane-hit').setAttribute('aria-expanded', on);
    });
  }));

  /* на телефоне карточки раскрыты всегда, нажимать нечего */
  const phone = matchMedia('(max-width:760px)'), lanesMode = () => $$('.lane-hit').forEach(b => { b.disabled = phone.matches; });
  phone.addEventListener('change', lanesMode); lanesMode();

  /* ---------- примерка чаши: размеры и цены с basseyntula.ru, 24.12.2026 ---------- */
  const BOWLS = [
    { id: 'SAONA XL', l: 10, w: 4, d: 1.6, p: 1500602, k: 'rect', step: 'tr' },
    { id: 'SAONA', l: 8, w: 3.5, d: 1.6, p: 1250524, k: 'rect', step: 'tr' },
    { id: 'RIU', l: 6.4, w: 3.3, d: 1.6, p: 850000, k: 'rect', step: 'br' },
    { id: 'ORTA', l: 6, w: 3, d: 1.6, p: 820000, k: 'rect', step: 'tr' },
    { id: 'LAGUNA', l: 5.7, w: 2.6, d: 1.55, p: 600000, k: 'laguna' },
    { id: 'LARGO', l: 4.6, w: 2.4, d: 1.55, p: 500000, k: 'rect', step: 'tl' },
    { id: 'MONA', l: 4, w: 2.5, d: 1.55, p: 450000, k: 'mona' },
  ];
  const f = n => n.toFixed(2);
  /* контур чаши; x,y: левый верхний угол, s: пикселей в метре, i: отступ внутрь в метрах */
  function outline(b, x, y, s, i = 0) {
    const L = (b.l - 2 * i) * s, W = (b.w - 2 * i) * s, X = x + i * s, Y = y + i * s;
    const P = (u, v) => `${f(X + u * L)} ${f(Y + v * W)}`;
    if (b.k === 'laguna') return `M${P(0, .5)}C${P(0, .16)} ${P(.12, 0)} ${P(.27, 0)}C${P(.42, 0)} ${P(.5, .15)} ${P(.575, .25)}C${P(.6, .285)} ${P(.62, .27)} ${P(.645, .2)}C${P(.68, .06)} ${P(.74, 0)} ${P(.81, 0)}C${P(.93, 0)} ${P(1, .16)} ${P(1, .36)}C${P(1, .72)} ${P(.86, 1)} ${P(.55, 1)}C${P(.4, 1)} ${P(.3, .99)} ${P(.2, .96)}C${P(.07, .9)} ${P(0, .74)} ${P(0, .5)}Z`;
    if (b.k === 'mona') return `M${P(0, .5)}C${P(0, .17)} ${P(.2, 0)} ${P(.5, 0)}C${P(.8, 0)} ${P(1, .17)} ${P(1, .5)}C${P(1, .83)} ${P(.86, 1)} ${P(.68, 1)}C${P(.58, 1)} ${P(.55, .89)} ${P(.5, .89)}C${P(.45, .89)} ${P(.42, 1)} ${P(.32, 1)}C${P(.14, 1)} ${P(0, .83)} ${P(0, .5)}Z`;
    const r = Math.max(.1, .28 - i * .25) * s;
    return `M${f(X + r)} ${f(Y)}H${f(X + L - r)}Q${f(X + L)} ${f(Y)} ${f(X + L)} ${f(Y + r)}V${f(Y + W - r)}Q${f(X + L)} ${f(Y + W)} ${f(X + L - r)} ${f(Y + W)}H${f(X + r)}Q${f(X)} ${f(Y + W)} ${f(X)} ${f(Y + W - r)}V${f(Y + r)}Q${f(X)} ${f(Y)} ${f(X + r)} ${f(Y)}Z`;
  }
  /* ступени: дуги из угла */
  function stairs(b, x, y, s) {
    const L = b.l * s, W = b.w * s; let cx, cy, sx, sy, n = 3, st = .42;
    if (b.k === 'laguna') { cx = x + L * .985; cy = y + W * .04; sx = -1; sy = 1; st = .36; }
    else if (b.k === 'mona') { cx = x + L * .1; cy = y + W * .97; sx = 1; sy = -1; st = .34; }
    else { cx = x + (/r$/.test(b.step) ? L - .16 * s : .16 * s); cy = y + (/^t/.test(b.step) ? .16 * s : W - .16 * s); sx = /r$/.test(b.step) ? -1 : 1; sy = /^t/.test(b.step) ? 1 : -1; }
    let d = '';
    for (let i = 1; i <= n; i++) { const r = (.32 + st * i) * s; d += `M${f(cx + sx * r)} ${f(cy)}A${f(r)} ${f(r)} 0 0 ${sx * sy > 0 ? 1 : 0} ${f(cx)} ${f(cy + sy * r)}`; }
    return d;
  }

  const plan = $('#plan'), svg = $('#planSvg'), wat = $('#planWater'), inA = $('#inA'), inB = $('#inB'), handle = $('#handle');
  const S = { a: 9, b: 5, cur: BOWLS[1], manual: false, l: 8, w: 3.5, s: 40, ox: 0, oy: 0 };
  const turned = () => S.b > S.a;                                  /* место вытянуто вниз: чашу ставим поперёк */
  const long = () => Math.max(S.a, S.b), short = () => Math.min(S.a, S.b);
  const fits = b => b.l <= long() && b.w <= short();

  /* газон 12 x 7 м должен влезать целиком вместе с размерной линией */
  function scale() {
    const r = plan.getBoundingClientRect(); if (!r.width) return;
    const m = r.width < 520 ? 30 : 46;
    S.s = Math.min((r.width - m - 26) / 12, (r.height - m - 26) / 7); S.ox = m; S.oy = m; S.W = r.width; S.H = r.height;
  }
  function drawPlan() {
    const { s, ox, oy, a, b, cur } = S, A = a * s, B = b * s, ok = fits(cur), t = turned();
    const shape = { ...cur, l: S.l, w: S.w }, bw = (t ? S.w : S.l) * s, bh = (t ? S.l : S.w) * s;
    const bx = ox + (A - bw) / 2, by = oy + (B - bh) / 2;
    let grid = ''; for (let i = 1; i < a; i++) grid += `M${f(ox + i * s)} ${f(oy)}v${f(B)}`; for (let i = 1; i < b; i++) grid += `M${f(ox)} ${f(oy + i * s)}h${f(A)}`;
    /* поворот через координаты: рисуем горизонтально вокруг центра и крутим группу */
    const cx = ox + A / 2, cy = oy + B / 2, x = cx - S.l * s / 2, y = cy - S.w * s / 2, rot = t ? ` transform="rotate(90 ${f(cx)} ${f(cy)})"` : '';
    const fs = S.W < 520 ? 15 : 17;
    svg.setAttribute('viewBox', `0 0 ${f(S.W)} ${f(S.H)}`);
    svg.innerHTML = `
      <defs><mask id="hole"><path d="M0 0H${f(S.W)}V${f(S.H)}H0z" fill="#fff"/><path d="${outline(shape, x, y, s, .15)}"${rot} fill="#000"/></mask><clipPath id="inner"><path d="${outline(shape, x, y, s, .15)}"/></clipPath></defs>
      <g mask="url(#hole)">
        <path d="M0 0H${f(S.W)}V${f(S.H)}H0z" fill="#a5e0f7"/>
        <rect x="${f(ox)}" y="${f(oy)}" width="${f(A)}" height="${f(B)}" rx="10" fill="#b5d99a"/>
        <path d="${grid}" stroke="#8fbf70" stroke-width="1.500"/>
        <rect x="${f(ox)}" y="${f(oy)}" width="${f(A)}" height="${f(B)}" rx="10" fill="none" stroke="#05304a" stroke-width="3"/>
        <path d="${outline(shape, x - .14 * s, y - .14 * s, s, 0)}" transform="translate(${f(.2 * s)} ${f(.24 * s)})${rot ? ' ' + rot.slice(12, -1) : ''}" fill="#05304a" opacity=".16"/>
        <path d="${outline(shape, x, y, s, 0)}"${rot} fill="#fff" stroke="${ok ? '#05304a' : '#e2452c'}" stroke-width="${ok ? 2.5 : 4}"/>
      </g>
      <g${rot} fill="none"><path d="${outline(shape, x, y, s, .15)}" stroke="#0a6aa3" stroke-width="2"/><path d="${outline(shape, x, y, s, .52)}" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><path clip-path="url(#inner)" d="${stairs(shape, x, y, s)}" stroke="#fff" stroke-opacity=".85" stroke-width="2.500"/></g>
      <g font-family="Golos,sans-serif" font-size="${fs}" font-weight="700" fill="#05304a" text-anchor="middle">
        <path d="M${f(ox)} ${f(oy - 15)}h${f(A)}M${f(ox)} ${f(oy - 21)}v12M${f(ox + A)} ${f(oy - 21)}v12M${f(ox - 15)} ${f(oy)}v${f(B)}M${f(ox - 21)} ${f(oy)}h12M${f(ox - 21)} ${f(oy + B)}h12" stroke="#05304a" stroke-width="2" fill="none"/>
        <text x="${f(ox + A / 2)}" y="${f(oy - 15 + fs * .35)}" stroke="#a5e0f7" stroke-width="7" paint-order="stroke">${num(a)} м</text>
        <text transform="translate(${f(ox - 15 + fs * .35)} ${f(oy + B / 2)}) rotate(-90)" stroke="#a5e0f7" stroke-width="7" paint-order="stroke">${num(b)} м</text>
      </g>`;
    /* вода видна через вырез в SVG, холст лишь обрезаем по габаритам чаши */
    const e = .12 * s; wat.style.clipPath = `inset(${f(Math.max(0, by + e))}px ${f(Math.max(0, S.W - bx - bw + e))}px ${f(Math.max(0, S.H - by - bh + e))}px ${f(Math.max(0, bx + e))}px)`;
    handle.style.left = f(ox + A) + 'px'; handle.style.top = f(oy + B) + 'px';
  }

  function person(x, base, h, s) {
    const H = h * s, r = H * .068, w = H * .125;
    return `<g fill="#05304a"><circle cx="${f(x)}" cy="${f(base - H + r)}" r="${f(r)}"/><path d="M${f(x - w)} ${f(base - H * .8)}q0-${f(H * .045)} ${f(w * .55)}-${f(H * .045)}h${f(w * .9)}q${f(w * .55)} 0 ${f(w * .55)} ${f(H * .045)}v${f(H * .32)}h-${f(w * .42)}V${f(base)}h-${f(w * .52)}v-${f(H * .42)}h-${f(w * .12)}V${f(base)}h-${f(w * .52)}V${f(base - H * .48)}h-${f(w * .42)}z"/></g>`;
  }
  function drawCut() {
    const c = S.cur, w = 640, s = 52, g = 26, L = c.l * s, x = 16, D = c.d * s, wv = (L - 8) / 8;
    $('#cutSvg').setAttribute('viewBox', `0 0 ${w} ${f(g + 1.6 * s + 22)}`);
    $('#cutSvg').innerHTML = `
      <path d="M0 ${g}H${x}V${f(g + D + 10)}H${f(x + L)}V${g}H${w}V${f(g + 1.6 * s + 22)}H0z" fill="#e9f7fd"/>
      <path d="M${x + 5} ${g + 9}H${f(x + L - 5)}V${f(g + D)}H${x + 5}z" fill="#0b84c6"/>
      <path d="M${x + 4} ${g + 9}q${f(wv / 2)}-7 ${f(wv)} 0t${Array(7).fill(f(wv) + ' 0').join(' ')}" fill="none" stroke="#fff" stroke-width="3"/>
      <path d="M0 ${g}H${x}V${f(g + D + 5)}H${f(x + L)}V${g}H${w}" fill="none" stroke="#05304a" stroke-width="5" stroke-linejoin="round"/>
      ${person(x + L * .3, g + D, 1.75, s)}${person(x + L * .3 + 52, g + D, 1.2, s)}`;
    $('#cutText').textContent = `Глубина чаши ${num(c.d)} м. Для сравнения рядом взрослый 175 см и ребёнок 120 см.`;
  }

  const list = $('#bowls');
  list.innerHTML = BOWLS.map((b, i) => `<li><button type="button" data-i="${i}" aria-pressed="false">
    <svg viewBox="0 0 84 40" aria-hidden="true"><path d="${outline(b, 1.5, 20 - b.w * 4.05, 8.1)}" fill="#0b84c6" stroke="#05304a" stroke-width="2"/></svg>
    <span><b>${b.id}</b><small>${num(b.l)} × ${num(b.w)} × ${num(b.d)}\u00a0м</small></span><i></i></button></li>`).join('');

  const lack = b => {
    const dl = Math.round((b.l - long()) * 10) / 10, dw = Math.round((b.w - short()) * 10) / 10, r = [];
    const [lo, sh] = turned() ? ['ширину', 'длину'] : ['длину', 'ширину'];  /* чаша поперёк: стороны места меняются местами */
    if (dl > 0) r.push(`${num(dl)} м в ${lo}`); if (dw > 0) r.push(`${num(dw)} м в ${sh}`); return r.join(' и ');
  };
  function text() {
    const b = S.cur, ok = fits(b);
    $('#outA').textContent = num(S.a) + ' м'; $('#outB').textContent = num(S.b) + ' м'; inA.value = S.a; inB.value = S.b;
    $$('#bowls button').forEach((el, i) => {
      const y = fits(BOWLS[i]); el.setAttribute('aria-pressed', BOWLS[i] === b); el.classList.toggle('no', !y);
      el.querySelector('i').textContent = y ? rub(BOWLS[i].p) : 'не встанет';
    });
    $('#pickName').textContent = b.id; $('#pickPrice').textContent = rub(b.p);
    $('#pickFit').textContent = ok ? `Встанет на место ${num(S.a)} × ${num(S.b)} м.` : `Не хватает ${lack(b)}.`;
    handle.setAttribute('aria-valuetext', `${num(S.a)} на ${num(S.b)} метров`);
  }
  let raf = 0;
  function morph() {
    cancelAnimationFrame(raf); const l0 = S.l, w0 = S.w, t0 = performance.now(), T = calm ? 1 : 340;
    const go = now => {
      const k = Math.min(1, Math.max(0, (now - t0) / T)), e = 1 - (1 - k) ** 3;
      S.l = l0 + (S.cur.l - l0) * e; S.w = w0 + (S.cur.w - w0) * e; drawPlan(); if (k < 1) raf = requestAnimationFrame(go);
    }; raf = requestAnimationFrame(go);
  }
  function pick(b, manual) { S.manual = manual; if (b !== S.cur) { S.cur = b; drawCut(); morph(); } text(); }
  function place(a, b) {
    S.a = Math.min(12, Math.max(4, Math.round(a * 2) / 2)); S.b = Math.min(7, Math.max(2.5, Math.round(b * 2) / 2));
    const best = BOWLS.find(fits);
    if (best && (!S.manual || !fits(S.cur))) pick(best, false); else text();
    drawPlan();
  }
  list.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(BOWLS[+b.dataset.i], true); drawPlan(); });
  inA.addEventListener('input', () => place(+inA.value, S.b)); inB.addEventListener('input', () => place(S.a, +inB.value));
  handle.addEventListener('pointerdown', e => {
    handle.setPointerCapture(e.pointerId); const r = plan.getBoundingClientRect();
    const mv = v => place((v.clientX - r.left - S.ox) / S.s, (v.clientY - r.top - S.oy) / S.s);
    const up = () => { handle.removeEventListener('pointermove', mv); };
    handle.addEventListener('pointermove', mv); handle.addEventListener('pointerup', up, { once: true }); handle.addEventListener('pointercancel', up, { once: true });
  });
  handle.addEventListener('keydown', e => {
    const d = { ArrowRight: [.5, 0], ArrowLeft: [-.5, 0], ArrowDown: [0, .5], ArrowUp: [0, -.5] }[e.key]; if (!d) return;
    e.preventDefault(); place(S.a + d[0], S.b + d[1]);
  });
  new ResizeObserver(() => { scale(); drawPlan(); }).observe(plan);
  scale(); text(); drawPlan(); drawCut(); window.planWater?.(() => S.s);

  /* ---------- работы ---------- */
  const SHOTS = [
    ['r_dom_noch', 1600, 1067, 'dom', 'Чаша со ступенями и подсветкой'],
    ['r_dvor_stupeni', 1600, 899, 'dvor', 'Бассейн со ступенями в отдельной нише'],
    ['r_pav_noch', 1600, 1200, 'pav', 'Сборный бассейн под круглым павильоном'],
    ['r_dvor_cvety', 1600, 899, 'dvor', 'Сборный бассейн с настилом вокруг'],
    ['r_dom_freska', 1600, 1200, 'dom', 'Бассейн в доме, на стене морской пейзаж'],
    ['r_dvor_naves', 1600, 899, 'dvor', 'Бассейн под навесом'],
    ['r_dom_krasny', 1600, 1200, 'dom', 'Мозаика и красная подсветка ступеней'],
    ['r_dvor_tui', 1600, 899, 'dvor', 'Сборный бассейн с отделкой под дерево'],
    ['r_dom_mozaika', 1600, 899, 'dom', 'Бассейн с водопадом и мозаичным бортом'],
    ['r_pav_vnutri', 1600, 1200, 'pav', 'Под павильоном, вид от двери'],
    ['r_dom_banya', 1600, 899, 'dom', 'Бассейн с подсветкой и плиткой'],
    ['r_dvor_shezlongi', 1024, 768, 'dvor', 'Овальный бассейн с каменной стенкой'],
    ['r_dom_kupel', 1600, 899, 'dom', 'Бассейн и небольшая чаша рядом'],
    ['r_pav_plitka', 1600, 899, 'pav', 'Павильон с открытым входом'],
    ['r_dom_rybki', 1600, 900, 'dom', 'Бассейн с зелёной мозаикой'],
    ['r_dvor_plush', 800, 600, 'dvor', 'Бассейн у живой изгороди'],
    ['r_dvor_dom', 800, 600, 'dvor', 'Овальный бассейн с римской лестницей'],
    ['r_dom_vodopad', 800, 600, 'dom', 'Водопад у борта голубой чаши'],
    ['r_prud', 800, 600, 'dvor', 'Пруд с каменным берегом'],
  ];
  const wall = $('#wall'), more = $('#more'); let shown = SHOTS, kind = 'all', full = false, narrow = null;
  const ratio = s => s[1] / s[2];
  /* ряды заполняются до края: подбираем разбивку с высотой, ближайшей к нужной */
  function rows(items, width) {
    if (width < 700) { const r = []; for (let i = 0; i < items.length;) { const n = r.length % 2 ? 2 : 1; r.push(items.slice(i, i + n)); i += n; } return r; }
    const want = width < 1000 ? 210 : 285, cost = [0], from = [0];
    for (let i = 1; i <= items.length; i++) {
      cost[i] = Infinity;
      for (let j = Math.max(0, i - 5), sum = 0, k = i - 1; k >= j; k--) {
        sum += ratio(items[k]); const c = cost[k] + (width / sum - want) ** 2; if (c < cost[i]) { cost[i] = c; from[i] = k; }
      }
    }
    const r = []; for (let i = items.length; i > 0; i = from[i]) r.unshift(items.slice(from[i], i)); return r;
  }
  function hang() {
    shown = SHOTS.filter(s => kind === 'all' || s[3] === kind);
    const w = wall.clientWidth, cut = w < 700 && !full && shown.length > 9, list = cut ? shown.slice(0, 9) : shown;
    wall.innerHTML = rows(list, w).map(r => `<div class="row">${r.map(s => `<button class="shot" type="button" data-i="${shown.indexOf(s)}" style="--ar:${ratio(s).toFixed(4)}"><img src="img/${s[0]}.webp" width="${s[1]}" height="${s[2]}" alt="${s[4]}" loading="lazy"></button>`).join('')}</div>`).join('');
    more.hidden = !cut; more.textContent = `Показать все ${shown.length}`;
  }
  more.addEventListener('click', () => { full = true; hang(); wall.querySelectorAll('.shot')[9]?.focus({ preventScroll: true }); });
  new ResizeObserver(() => { const n = Math.round(wall.clientWidth / 60); if (n !== narrow) { narrow = n; hang(); } }).observe(wall);
  $('#tabs').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#tabs button').forEach(x => x.setAttribute('aria-pressed', x === b)); kind = b.dataset.f; hang();
  });

  const dlg = $('#viewer'); let at = 0;
  function show(i) { at = (i + shown.length) % shown.length; const s = shown[at]; $('#vImg').src = `img/${s[0]}.webp`; $('#vImg').alt = s[4]; $('#vCap').textContent = `${s[4]}. ${at + 1} из ${shown.length}`; }
  wall.addEventListener('click', e => { const b = e.target.closest('.shot'); if (!b) return; show(+b.dataset.i); dlg.showModal(); });
  $('#vClose').onclick = () => dlg.close(); $('#vPrev').onclick = () => show(at - 1); $('#vNext').onclick = () => show(at + 1);
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.id === 'vImg') { const r = $('#vImg').getBoundingClientRect(); if (e.clientY < r.top + 60) dlg.close(); } });
  let sx = null; dlg.addEventListener('pointerdown', e => sx = e.clientX); dlg.addEventListener('pointerup', e => { if (sx !== null && Math.abs(e.clientX - sx) > 50) show(at + (e.clientX < sx ? 1 : -1)); sx = null; });

  /* ---------- как строим: схема идёт за прокруткой ---------- */
  const TXT = ['', 'Разметили место и глубину.', 'Котлован и бетонная чаша.', 'Отделка чаши готова.', 'Рядом фильтр и насос, трубы идут к чаше.', 'Вода налита, можно плавать.'];
  const scheme = $('#scheme'), steps = $$('#steps li');
  const step = n => { if (scheme.dataset.now === n) return; scheme.dataset.now = scheme.dataset.step = n; $('#schemeText').textContent = TXT[n]; };
  function follow() { const sb = scheme.getBoundingClientRect().bottom, y = innerWidth <= 760 ? sb + (innerHeight - sb) * .42 : innerHeight * .46; let n = '1'; for (const l of steps) if (l.getBoundingClientRect().top < y) n = l.dataset.s; step(n); }
  let q = 0; addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(() => { q = 0; follow(); }); }, { passive: true }); addEventListener('resize', follow); follow();

  /* ---------- форма ---------- */
  const form = $('#form'), note = $('#formNote');
  $('#pickBtn').addEventListener('click', () => { form.msg.value = `Чаша ${S.cur.id}, ${num(S.cur.l)} × ${num(S.cur.w)} м. Место ${num(S.a)} × ${num(S.b)} м.`; });
  form.addEventListener('submit', e => {
    e.preventDefault(); const bad = [];
    const okT = form.tel.value.replace(/\D/g, '').length >= 10;
    form.elements.name.setAttribute('aria-invalid', !form.elements.name.value.trim()); form.tel.setAttribute('aria-invalid', !okT);
    if (!form.elements.name.value.trim()) bad.push('имя'); if (!okT) bad.push('телефон целиком');
    note.classList.toggle('bad', !!bad.length);
    note.textContent = bad.length ? `Напишите ${bad.join(' и ')}.` : 'Форма заполнена верно. Это макет, поэтому заявка никуда не ушла.';
    if (bad.length) form.querySelector('[aria-invalid=true]').focus();
  });
})();
