(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var tap = matchMedia('(pointer:coarse)').matches; if (tap) document.documentElement.classList.add('tap'); /* на телефоне первый экран не держит прокрутку */
  var RUB = '\u00a0<b class="r">₽</b>';
  function money(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0'); }

  /* ================= каталог: серия С8, цены kovka-deshevo.ru на 24.12.2026 =================
     ключ: верх + полотно. [название, цена ворот, размер, цена калитки, размер калитки, (цена при ширине 3370)] */
  var MODELS = {
    sad: { n: 'Садовые', from: 10290, w: 2910, v: {
      '00': ['Садовые С8', 10290, '2910 × 2100', 4800], '10': ['Садовые арочные С8', 15050, '2910 × 2350', 7950],
      '01': ['СМП С8', 19690, '2910 × 2100', 10050], '11': ['СМПА С8', 28700, '2910 × 2350', 14000] } },
    dach: { n: 'Дачные', from: 12990, w: 2910, v: {
      '00': ['Дачные С8', 12990, '2910 × 2100', 7180, 16250], '10': ['Дачные арочные С8', 16800, '2910 × 2350', 7990, 18290],
      '01': ['МП С8', 25490, '2910 × 2100', 13390, 29150], '11': ['МПА С8', 31650, '2910 × 2350', 14500, 33150] } },
    olimp: { n: 'Олимпия', from: 19000, w: 3370, v: {
      '00': ['Олимпия С8', 19000, '3370 × 2100', 10190], '10': ['Олимпия арочные С8', 23250, '3370 × 2350', 12490],
      '01': ['Олимпия МП С8', 32350, '3370 × 2100', 16400], '11': ['Олимпия МПА С8', 38750, '3370 × 2350', 19250] } },
    skand: { n: 'Скандинавия', from: 19150, w: 3370, v: {
      '10': ['Скандинавия С8', 19150, '3370 × 2200', 12490], '11': ['Скандинавия МПА С8', 35990, '3370 × 2200', 18790] } },
    sparta: { n: 'Спарта', from: 24050, w: 3370, v: {
      '00': ['Спарта С8', 24050, '3370 × 2100', 12080], '10': ['Спарта арочные С8', 27300, '3370 × 2350', 13450],
      '01': ['Спарта МП С8', 38400, '3370 × 2100', 18450], '11': ['Спарта МПА С8', 42390, '3370 × 2350', 19850] } },
    dvor: { n: 'Дворцовые', from: 32790, w: 3370, v: {
      '10': ['Дворцовые С8', 32790, '3370 × 2350', 15500], '11': ['Дворцовые МПА С8', 50290, '3370 × 2350', 22750] } }
  };
  var FENCE = 7390;
  var PAINT = { // основной, тень, блик
    'чёрный': ['#24282d', '#0b0d0f', '#7d8790'], 'шоколад': ['#4a2d22', '#1f110c', '#a57b67'], 'зелёный': ['#1f5140', '#0b231b', '#6fa892'],
    'серый': ['#6d747b', '#33383d', '#c3cad0'], 'синий': ['#234a80', '#0d2140', '#7fa3d3'], 'вишня': ['#6a1a2b', '#2c0911', '#c0788a']
  };
  var SHEET = { 'шоколад, RAL 8017': ['#5b3a30', '#3a231c', '#7a5347'], 'зелёный мох, RAL 6005': ['#1c5a45', '#0f3a2c', '#33775f'], 'красное вино, RAL 3005': ['#7a2030', '#4c111d', '#9b3a4b'], 'ультрамарин, RAL 5002': ['#1f4391', '#122a61', '#3f64b3'] };

  /* ================= двор за воротами ================= */
  function trees(seed, n, base, h, col) {
    var r = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, d = '', i, x, y;
    for (i = 0; i < n; i++) {
      x = -40 + i * (1980 / n) + r() * 40; y = base - h * (.55 + r() * .45);
      if (r() > .45) d += 'M' + (x - 34).toFixed(0) + ' ' + base + 'L' + x.toFixed(0) + ' ' + (y - 26).toFixed(0) + 'L' + (x + 34).toFixed(0) + ' ' + base + 'z';
      else d += 'M' + (x - 52).toFixed(0) + ' ' + base + 'C' + (x - 70).toFixed(0) + ' ' + y.toFixed(0) + ' ' + (x + 70).toFixed(0) + ' ' + y.toFixed(0) + ' ' + (x + 52).toFixed(0) + ' ' + base + 'z';
    }
    return '<path d="' + d + '" fill="var(' + col + ')"/>';
  }
  function fir(x, y, h) {
    var w = h * .27, s = '<path fill="var(--fir)" d="M' + x + ' ' + (y - h);
    for (var i = 1; i <= 4; i++) s += 'L' + (x + w * i / 4) + ' ' + (y - h + h * i / 4.4) + 'L' + (x + w * i / 4 * .55) + ' ' + (y - h + h * i / 4.4 - 4);
    for (i = 4; i >= 1; i--) s += 'L' + (x - w * i / 4 * .55) + ' ' + (y - h + h * i / 4.4 - 4) + 'L' + (x - w * i / 4) + ' ' + (y - h + h * i / 4.4);
    return s + 'z"/><path d="M' + (x - 5) + ' ' + (y - h * .1) + 'h10v' + (h * .1 + 6) + 'h-10z" fill="var(--trunk)"/>';
  }
  function win(x, y, w, h, c) {
    var s = '<rect x="' + (x - 4) + '" y="' + (y - 4) + '" width="' + (w + 8) + '" height="' + (h + 8) + '" fill="var(--winf)"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="var(--win)"/>';
    for (var i = 1; i < c; i++) s += '<path d="M' + (x + w * i / c) + ' ' + y + 'v' + h + '" stroke="var(--winf)" stroke-width="3.500"/>';
    return s + '<path d="M' + x + ' ' + (y + h * .36) + 'h' + w + '" stroke="var(--winf)" stroke-width="3"/><path d="M' + (x - 8) + ' ' + (y + h + 6) + 'h' + (w + 16) + '" stroke="var(--roof2)" stroke-width="4"/>';
  }
  function bush(x, y, r) { return '<circle cx="' + x + '" cy="' + (y - r * .7) + '" r="' + r + '" fill="var(--hedge)"/><circle cx="' + (x + r * .8) + '" cy="' + (y - r * .5) + '" r="' + r * .75 + '" fill="var(--hedge2)"/><circle cx="' + (x - r * .8) + '" cy="' + (y - r * .5) + '" r="' + r * .72 + '" fill="var(--hedge2)"/>'; }
  function yard() {
    return '<svg class="yard" viewBox="0 0 1900 660" preserveAspectRatio="none">' +
      '<defs><radialGradient id="halo"><stop offset="0" stop-color="#ffd58a" stop-opacity=".9"/><stop offset=".25" stop-color="#ffb84d" stop-opacity=".35"/><stop offset="1" stop-color="#ffb84d" stop-opacity="0"/></radialGradient></defs>' +
      trees(77, 34, 470, 210, '--far') + trees(4242, 26, 478, 150, '--far2') +
      '<path d="M0 462Q480 446 950 456T1900 460V660H0z" fill="var(--grass)"/><path d="M0 520Q500 500 950 512T1900 516V660H0z" fill="var(--grass2)"/>' +
      fir(500, 486, 300) + fir(588, 478, 215) + fir(1352, 480, 250) + fir(1446, 490, 320) +
      '<path d="M900 466h92c6 30 84 66 176 114H732c92-44 162-84 168-114z" fill="var(--path)"/>' +
      '<path d="M790 210v-68h38v68z" fill="var(--wall2)"/><path d="M784 142h50v-10h-50z" fill="var(--roof2)"/>' +
      '<path d="M690 300h530v168H690z" fill="var(--wall)"/><path d="M690 300h530v16H690z" fill="var(--wall2)"/>' +
      '<path d="M652 304L752 182h400l100 122z" fill="var(--roof)"/><path d="M652 304h600v9H652z" fill="var(--roof2)"/>' +
      '<path d="M1012 468V268L1100 158l88 110v200z" fill="var(--wall)"/><path d="M984 284L1100 138l116 146h-26L1100 172l-90 112z" fill="var(--roof2)"/>' +
      win(1050, 330, 100, 84, 3) + '<path d="M1076 268v-20a24 24 0 0 1 48 0v20z" fill="var(--win)" stroke="var(--winf)" stroke-width="5"/>' +
      win(728, 346, 72, 72, 2) + win(828, 346, 44, 72, 1) +
      '<path d="M914 352h64v116h-64z" fill="var(--door)" stroke="var(--winf)" stroke-width="5"/><path d="M930 366h32v34h-32z" fill="var(--win)"/>' +
      '<path d="M884 344L946 306l62 38z" fill="var(--roof2)"/><path d="M892 344v124M1000 344v124" stroke="var(--winf)" stroke-width="6"/><path d="M886 468h120v8H886z" fill="var(--wall2)"/>' +
      bush(704, 478, 22) + bush(850, 480, 17) + bush(1050, 482, 19) + bush(1206, 480, 25) + bush(640, 500, 26) + bush(1290, 504, 28) + '</svg>';
  }
  function hedge() {
    var s = '<svg class="hedge" viewBox="0 0 1200 120" preserveAspectRatio="none">', i;
    for (i = 0; i < 34; i++) s += '<circle cx="' + (i * 37) + '" cy="' + (40 + (i * 7 % 5) * 3) + '" r="34" fill="var(--hedge' + (i % 3 ? '' : '2') + ')"/>';
    return s + '<path d="M0 44h1200v76H0z" fill="var(--hedge)"/></svg>';
  }
  var LAMP = '<svg class="lamp" viewBox="0 0 30 56"><circle class="halo" cx="15" cy="26" r="120"/><path class="gl" d="M6 16h18l-3 26H9z"/><path class="m" d="M6 16h18l-3 26H9zM15 16v26M3 16h24M15 16V8M9 42v6h12v-6M4 54h22M15 48v6M8 16c0-6 3-8 7-8s7 2 7 8"/></svg>';
  function at(x, html, cls) { return '<div class="' + (cls || '') + '" style="left:calc(' + x + '*var(--u))">' + html + '</div>'; }
  function front(m, o) {
    var L = o.lamp ? LAMP : '', h = '';
    var x = 293.2, right = '';
    right += at(x, L, 'post'); x += 40;
    if (o.kal) { right += at(x, Vorota.wicket(m), 'g-wk'); x += 171; right += at(x, '', 'post'); x += 40; }
    var n = Math.min(o.fence || 0, 4), left = '', lx = -333.2, i;
    for (i = 0; i < Math.ceil(n / 2); i++) right += at(x + i * 513, Vorota.fence(), 'g-fc');
    for (i = 0; i < Math.floor(n / 2); i++) left += at(lx - (i + 1) * 513, Vorota.fence(), 'g-fc');
    if (o.hedge) { if (!Math.floor(n / 2)) left += at(lx - 1200, hedge(), 'g-h'); if (!n) right += at(x, hedge(), 'g-h'); }
    h = left + at(-333.2, L, 'post') + right + '<div class="g-gate">' + Vorota.gate(m) + '</div>';
    return '<div class="row">' + h + '</div>';
  }

  /* ================= первый экран ================= */
  var hero = $('.hero'), pin = $('.pin'), PAL = { u: 'dvor', w: 3370, arch: 1, sheet: 0 }, heroClick = 0, demo = 0;
  $('#heroYard').innerHTML = yard();
  $('#heroGate').innerHTML = front(PAL, { fence: 4, lamp: 1 });
  $('#nightStage').innerHTML = yard() + front(PAL, { fence: 4, lamp: 1 });

  function sizeHero() {
    var w = innerWidth, h = pin.clientHeight, one = w <= 1000, u, cx;
    if (one) { u = Math.min(w * .9 / 672, h * .52 / 460); cx = '50%'; }
    else { u = Math.min(w * .00077, h * .00122); cx = (w - Math.max(40, w * .05) - 338 * u - (w > 1200 ? w * .03 : 0)) + 'px'; }
    pin.style.setProperty('--cx', cx);
    [$('#heroYard'), $('#heroGate')].forEach(function (e) { e.style.setProperty('--u', u.toFixed(4) + 'px'); });
    var nv = $('.night-v'); $('#nightStage').style.setProperty('--u', Math.min(nv.clientHeight / 500, w / (w < 700 ? 720 : 1150)).toFixed(4) + 'px');
  }
  var heroGate = $('#heroGate'), top = $('#top'), night = $('#kontakty'), order = $('#zakaz'), tick = 0;
  function ease(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  function onScroll() {
    tick = 0;
    var y = scrollY, max = hero.offsetHeight - innerHeight, p = calm || tap ? 0 : Math.max(0, Math.min(1, y / Math.max(1, max)));
    if (y < hero.offsetHeight + 50) {
      pin.style.setProperty('--p', p.toFixed(4));
      var a = Math.max(ease(p / .55) * 86, (heroClick || demo) * 86);
      heroGate.style.setProperty('--a', a.toFixed(2));
      var z = ease((p - .22) / .78);
      pin.style.setProperty('--sn', (1 + z * 2.300).toFixed(4)); pin.style.setProperty('--sf', (1 + z * (innerWidth > 1000 ? .24 : .62)).toFixed(4));
      heroGate.classList.toggle('scrub', p > 0 && p < 1);
    }
    top.classList.toggle('on', y > innerHeight * .25);
    top.classList.toggle('dark', order.getBoundingClientRect().top + 190 < 60);
  }
  addEventListener('scroll', function () { if (!tick) tick = requestAnimationFrame(onScroll); }, { passive: true });
  addEventListener('resize', function () { sizeHero(); onScroll(); fit(); });
  function heroToggle() {
    clearTimeout(t1); clearTimeout(t2); demo = 0;
    heroClick = heroClick ? 0 : 1; var b = $('#heroOpen'); b.setAttribute('aria-pressed', !!heroClick); b.textContent = heroClick ? 'Закрыть' : 'Открыть'; b.setAttribute('aria-label', b.textContent + ' ворота'); onScroll();
  }
  /* на телефоне ворота один раз сами открываются и закрываются */
  var t1, t2;
  if (tap && !calm) { t1 = setTimeout(function () { demo = 1; onScroll(); }, 900); t2 = setTimeout(function () { demo = 0; onScroll(); }, 3600); }
  $('#heroOpen').addEventListener('click', heroToggle); $('.g-gate', heroGate).addEventListener('click', heroToggle);

  /* ================= примерка ================= */
  var S = { u: 'olimp', arch: 1, sheet: 0, w: 2910, paint: 'чёрный', pl: 'шоколад, RAL 8017', kal: true, z: 0, open: false };
  var view = $('#view'), stage = $('#fitStage'), plane = $('#plane'), photoOn = false;

  $('#uz').innerHTML = Object.keys(MODELS).map(function (k) {
    var m = MODELS[k];
    return '<label><input type="radio" name="uz" value="' + k + '"' + (k === S.u ? ' checked' : '') + '><span><i class="mini">' + Vorota.gate({ u: k, w: m.w, arch: m.v['00'] ? 0 : 1, sheet: 0 }) + '</i>' + m.n + '<small>от ' + money(m.from) + RUB + '</small></span></label>';
  }).join('');
  function swatches(el, set, name, cur) {
    el.innerHTML = Object.keys(set).map(function (k) { return '<label title="' + k + '"><input type="radio" name="' + name + '" value="' + k + '" aria-label="' + k + '"' + (k === cur ? ' checked' : '') + '><span style="--c:' + set[k][0] + '"></span></label>'; }).join('');
  }
  swatches($('#sw'), PAINT, 'paint', S.paint); swatches($('#swp'), SHEET, 'pl', S.pl);

  function model() { return MODELS[S.u].v['' + S.arch + S.sheet]; }
  function wide() { return model()[4] && S.w === 3370; }
  function chert() { return { u: S.u, w: model()[4] ? S.w : MODELS[S.u].w, arch: S.arch, sheet: S.sheet }; }
  function calc() {
    var m = model(), w = wide(), rows = [];
    rows.push(['Ворота «' + m[0] + '»', (w ? m[2].replace('2910', '3370') : m[2]) + ' мм, ' + S.paint + (S.sheet ? ', профлист ' + S.pl.split(',')[0] : ''), w ? m[4] : m[1]]);
    if (S.kal) rows.push(['Калитка к ним', '985 мм шириной', m[3]]);
    if (S.z) rows.push(['Забор «Базовый №1», ' + S.z + ' ' + pl(S.z, 'секция', 'секции', 'секций'), '2950 × 1600 мм' + (S.paint !== 'чёрный' && S.paint !== 'шоколад' ? ', бывает чёрный и шоколад' : ''), S.z * FENCE]);
    return rows;
  }
  function pl(n, a, b, c) { var d = n % 10, h = n % 100; return d === 1 && h !== 11 ? a : d > 1 && d < 5 && (h < 12 || h > 14) ? b : c; }
  function colors(el) {
    var p = PAINT[S.paint], s = SHEET[S.pl];
    [['--fe', p[0]], ['--fed', p[1]], ['--feh', p[2]], ['--pl', s[0]], ['--pld', s[1]], ['--plh', s[2]]].forEach(function (q) { el.style.setProperty(q[0], q[1]); });
  }
  var was = '';
  function draw(forge) {
    var m = MODELS[S.u], c = chert();
    if (!m.v['0' + S.sheet]) S.arch = 1;
    c = chert();
    $$('input[name=arch]').forEach(function (i) { i.checked = +i.value === S.arch; if (i.value === '0') i.disabled = !m.v['00']; });
    $('#fArch').title = m.v['00'] ? '' : 'Эту модель делают только арочной';
    $('#fW').hidden = !model()[4]; $('#fPl').hidden = !S.sheet;
    $('#cN').textContent = S.paint; $('#pN').textContent = S.pl;
    var key = JSON.stringify([c, S.kal, S.z]);
    if (key !== was) {
      var fresh = forge && !calm;
      stage.innerHTML = yard() + front(c, { kal: S.kal, fence: S.z, hedge: 1 });
      plane.innerHTML = Vorota.gate(c);
      if (fresh) { [stage, plane].forEach(function (e) { e.classList.remove('forge'); void e.offsetWidth; e.classList.add('forge'); }); setTimeout(function () { stage.classList.remove('forge'); plane.classList.remove('forge'); }, 1900); }
      was = key; $('.g-gate', stage).addEventListener('click', toggleOpen); fit();
    }
    colors(stage); colors(plane); setOpen();
    // забор красят только в чёрный и шоколад
    if (S.paint !== 'чёрный' && S.paint !== 'шоколад') $$('.g-fc', stage).forEach(function (e) { var p = PAINT['чёрный']; e.style.setProperty('--fe', p[0]); e.style.setProperty('--fed', p[1]); e.style.setProperty('--feh', p[2]); });
    var rows = calc(), sum = rows.reduce(function (a, r) { return a + r[2]; }, 0);
    $('#sum').innerHTML = rows.map(function (r) { return '<div><dt>' + r[0] + '<small>' + r[1] + '</small></dt><dd>' + money(r[2]) + RUB + '</dd></div>'; }).join('');
    $('#tot').innerHTML = money(sum) + RUB; $('#kalP').innerHTML = money(model()[3]) + RUB;
    $('#tagN').innerHTML = '«' + model()[0] + '»' + (photoOn ? '' : '<em>' + (S.kal ? ' и калитка' : '') + (S.z ? ', забор' : '') + '</em>');
    $('#tagP').innerHTML = money(photoOn ? rows[0][2] : sum) + RUB;
    $('#zN').textContent = S.z; $('#zM').disabled = S.z === 0; $('#zP').disabled = S.z === 20;
    $('#fSet').innerHTML = 'Ваш набор: ' + rows.map(function (r) { return r[0].charAt(0).toLowerCase() + r[0].slice(1) + ', ' + r[1]; }).join('; ') + '. По каталогу ' + money(sum) + RUB + '.';
  }
  function fit() {
    if (photoOn) { place(); return; }
    var b = $('#scene'), w = b.clientWidth, h = b.clientHeight, half = S.kal ? [345, 560] : [350, 350], total = half[0] + half[1];
    var u = Math.min(w / (total + (w > 700 ? 60 : 8)), h / (w > 700 ? 560 : 470));
    stage.style.setProperty('--u', u.toFixed(4) + 'px');
    stage.style.left = (w / 2 - (half[1] - half[0]) / 2 * u) + 'px';
  }
  function setOpen() {
    var a = S.open ? 78 : 0; stage.style.setProperty('--a', a); plane.style.setProperty('--a', S.open ? 62 : 0);
    var b = $('#fitOpen'); b.textContent = S.open ? 'Закрыть ворота' : 'Открыть ворота'; b.setAttribute('aria-pressed', S.open);
  }
  function toggleOpen() { S.open = !S.open; setOpen(); }
  $('#fitOpen').addEventListener('click', toggleOpen);
  $('#ctl').addEventListener('change', function (e) {
    var t = e.target, forge = false;
    if (t.name === 'uz') { S.u = t.value; S.open = false; forge = true; if (MODELS[S.u].v['00'] === undefined) S.arch = 1; }
    else if (t.name === 'arch') { S.arch = +t.value; forge = true; }
    else if (t.name === 'sheet') { S.sheet = +t.value; S.open = false; }
    else if (t.name === 'w') S.w = +t.value;
    else if (t.name === 'paint') S.paint = t.value;
    else if (t.name === 'pl') S.pl = t.value;
    else if (t.id === 'kal') S.kal = t.checked;
    draw(forge);
  });
  $('#zP').addEventListener('click', function () { S.z = Math.min(20, S.z + 1); draw(); });
  $('#zM').addEventListener('click', function () { S.z = Math.max(0, S.z - 1); draw(); });

  /* ================= ворота на фото: 4 точки, плоскость по ним ================= */
  var photo = $('#photo'), img = $('#phImg'), pts = [], url = '', hint = $('#phHint'), HINT = hint.innerHTML;
  function solve(A, b) { // Гаусс, 8 на 8
    var n = 8, i, j, k, t; for (i = 0; i < n; i++) A[i].push(b[i]);
    for (i = 0; i < n; i++) {
      var p = i; for (j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j;
      t = A[i]; A[i] = A[p]; A[p] = t; if (Math.abs(A[i][i]) < 1e-9) return null;
      for (j = 0; j < n; j++) if (j !== i) { t = A[j][i] / A[i][i]; for (k = i; k <= n; k++) A[j][k] -= t * A[i][k]; }
    }
    return A.map(function (r, q) { return r[n] / r[q]; });
  }
  function place() {
    var W = img.clientWidth, H = img.clientHeight; if (!W || !pts.length) return;
    var top0 = S.u === 'dvor' ? 126 : 79.5, src = [[0, top0], [586.4, top0], [586.4, 453], [0, 453]], A = [], b = [];
    pts.forEach(function (p, i) {
      var x = p[0] * W, y = p[1] * H, s = src[i], e = $$('.pt', photo)[i];
      A.push([s[0], s[1], 1, 0, 0, 0, -s[0] * x, -s[1] * x]); b.push(x);
      A.push([0, 0, 0, s[0], s[1], 1, -s[0] * y, -s[1] * y]); b.push(y);
      e.style.left = x + 'px'; e.style.top = y + 'px';
    });
    $('polygon', photo).setAttribute('points', pts.map(function (p) { return (p[0] * W).toFixed(1) + ',' + (p[1] * H).toFixed(1); }).join(' '));
    var h = solve(A, b); if (!h) return;
    plane.style.transform = 'matrix3d(' + [h[0], h[3], 0, h[6], h[1], h[4], 0, h[7], 0, 0, 1, 0, h[2], h[5], 0, 1].map(function (v) { return +v.toFixed(9); }).join(',') + ')';
  }
  function photoMode(src, p, note) {
    img.onload = function () {
      photoOn = true; S.open = false; pts = p.map(function (q) { return q.slice(); });
      $('#scene').hidden = true; photo.hidden = false; view.classList.add('ph'); photo.classList.remove('done');
      $('#phBack').hidden = $('#phDone').hidden = false; $('#phDemo').hidden = true; $('#phDone').textContent = 'Убрать точки'; $('#phLabel').textContent = 'Выбрать другое фото';
      hint.textContent = note; draw(); place();
    };
    img.onerror = function () { hint.textContent = 'Не получилось открыть этот файл. Попробуйте снимок в JPG или PNG.'; };
    img.src = src;
  }
  $('#phFile').addEventListener('change', function () {
    var f = this.files && this.files[0]; if (!f) return;
    if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(f);
    photoMode(url, [[.22, .36], [.78, .36], [.78, .8], [.22, .8]], 'Потяните четыре жёлтые точки к углам проёма. Фото остаётся у вас, на сайт оно не загружается.');
    this.value = '';
  });
  $('#phDemo').addEventListener('click', function () {
    photoMode('img/primer.webp', [[.2187, .3577], [.784, .3577], [.7867, .8385], [.2187, .8558]], 'Это снимок с сайта «Металл Дизайн». Потяните жёлтые точки, если хотите подвинуть ворота.');
  });
  $('#phBack').addEventListener('click', function () {
    photoOn = false; photo.hidden = true; $('#scene').hidden = false; view.classList.remove('ph'); this.hidden = $('#phDone').hidden = true; $('#phDemo').hidden = false;
    $('#phLabel').textContent = 'Поставить на фото моего дома'; hint.innerHTML = HINT; draw(); fit();
  });
  $('#phDone').addEventListener('click', function () { var d = photo.classList.toggle('done'); this.textContent = d ? 'Показать точки' : 'Убрать точки'; });
  $$('.pt', photo).forEach(function (el) {
    var i = +el.dataset.i, drag = false;
    var mv = function (x, y) { pts[i] = [Math.max(0, Math.min(1, x)), Math.max(0, Math.min(1, y))]; place(); };
    el.addEventListener('pointerdown', function (e) { drag = true; el.setPointerCapture(e.pointerId); e.preventDefault(); });
    el.addEventListener('pointermove', function (e) { if (!drag) return; var r = img.getBoundingClientRect(); mv((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); });
    ['pointerup', 'pointercancel'].forEach(function (n) { el.addEventListener(n, function () { drag = false; }); });
    el.addEventListener('keydown', function (e) {
      var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return;
      e.preventDefault(); mv(pts[i][0] + d[0] * .005, pts[i][1] + d[1] * .005);
    });
  });

  /* ================= работы ================= */
  var W = [
    [['dinastiya', 'Ворота «Династия»', 'b'], ['briz', 'Ворота «Бриз МПА»', 'w'], ['loza', 'Ворота и калитка «Дворянские Лоза»', 'w'], ['praga', 'Ворота «Прага»', ''], ['kupecheskie', 'Ворота и калитка «Купеческие»', ''], ['olimpiya', 'Ворота «Олимпия МПА»', ''], ['sloveniya', 'Ворота «Словения №4»', 'w'], ['sonata', 'Ворота и калитка «Соната»', 'w l']],
    [['ost1502', 'Забор «ОСТ 15-02»', 'b'], ['boyarskaya', 'Калитка «Боярская» ПШ', 'w'], ['n13', 'Забор «Базовый №13»', 'w'], ['orden', 'Забор «Кованый орден»', 'b x']],
    [['kozyrek', 'Козырёк «№010»', 'b'], ['perila', 'Перила «№3»', 'w'], ['letnyaya', 'Скамейка «Летняя»', 'w'], ['most', 'Мостик с корзинками', ''], ['stol', 'Стол и скамейка «Летние»', ''], ['tablichka', 'Литая адресная табличка', 'l']]
  ], grid = $('#grid'), cur = 0, li = 0, lb = $('#lb');
  function gridDraw(t) {
    cur = t; grid.setAttribute('aria-labelledby', 't' + t);
    grid.innerHTML = W[t].map(function (w, i) { return '<button type="button" class="' + w[2] + '" data-i="' + i + '"><img src="img/r-' + w[0] + '.webp" alt="' + w[1] + '" loading="lazy" decoding="async"><span>' + w[1] + '</span></button>'; }).join('');
    $$('#tabs button').forEach(function (b, i) { b.setAttribute('aria-selected', i === t); b.tabIndex = i === t ? 0 : -1; });
  }
  gridDraw(0);
  $('#tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) gridDraw(+b.id.slice(1)); });
  $('#tabs').addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? 2 : 0; if (d) { gridDraw((cur + d) % 3); $('#t' + cur).focus(); } });
  function lbShow(i) { li = (i + W[cur].length) % W[cur].length; var w = W[cur][li]; $('#lbImg').src = 'img/r-' + w[0] + '.webp'; $('#lbImg').alt = w[1]; $('#lbT').textContent = w[1]; }
  grid.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; lbShow(+b.dataset.i); lb.showModal(); });
  $('#lbX').addEventListener('click', function () { lb.close(); });
  $('#lbP').addEventListener('click', function () { lbShow(li - 1); }); $('#lbN').addEventListener('click', function () { lbShow(li + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') lbShow(li + 1); if (e.key === 'ArrowLeft') lbShow(li - 1); });
  var tx = 0; lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { var d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 45) lbShow(li + (d < 0 ? 1 : -1)); });

  /* ================= двор ================= */
  $('#goods').innerHTML = [['alyans', 'Беседка «Альянс»', 55390, ''], ['kacheli', 'Качели кованые №2', 46490, ''], ['florenciya', 'Беседка «Флоренция лайт»', 88700, ''], ['kozyrek', 'Козырёк «Узорный»', 19850, ''], ['skameyka', 'Скамейка «Французская Лоза»', 9490, 'cut'], ['nestor', 'Мангал «Нестор»', 35590, 'cut']].map(function (g) {
    return '<li><figure><div class="pic ' + g[3] + '"><img src="img/d-' + g[0] + '.webp" alt="' + g[1] + '" loading="lazy" decoding="async"></div><figcaption><span>' + g[1] + '</span><span>' + money(g[2]) + RUB + '</span></figcaption></figure></li>';
  }).join('');

  /* ================= заявка, меню, часы ================= */
  var form = $('#zayavka'), err = $('#fErr'), ok = $('#fOk');
  form.addEventListener('submit', function (e) {
    e.preventDefault(); var t = form.elements.tel, d = t.value.replace(/\D/g, '');
    if (d.length < 10) { err.textContent = 'Проверьте номер: в нём должно быть не меньше 10 цифр.'; t.setAttribute('aria-invalid', 'true'); t.focus(); return; }
    err.textContent = ''; t.removeAttribute('aria-invalid');
    ok.textContent = 'Форма работает. Это макет, поэтому заявка никуда не ушла. На готовом сайте она вместе с набором придёт менеджеру.';
  });
  form.elements.tel.addEventListener('input', function () { err.textContent = ''; this.removeAttribute('aria-invalid'); });
  var bur = $('#burger'), nav = $('#nav');
  function menu(o) { nav.classList.toggle('open', o); top.classList.toggle('menu', o); bur.setAttribute('aria-expanded', o); }
  bur.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); bur.focus(); } });
  document.addEventListener('click', function (e) { if (nav.classList.contains('open') && !e.target.closest('#top')) menu(false); });
  (function () { // время в Туле, UTC+3
    var d = new Date(Date.now() + 3 * 36e5), day = d.getUTCDay(), h = d.getUTCHours();
    $('#now').textContent = day > 0 && day < 6 && h >= 9 && h < 18 ? 'Сейчас открыто.' : 'Сейчас закрыто.';
  })();

  sizeHero(); draw(); fit(); onScroll();
  if (window.ResizeObserver) new ResizeObserver(function () { fit(); }).observe(view);
})();
