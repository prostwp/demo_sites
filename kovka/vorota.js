/* Ворота, калитки и забор рисуются кодом по чертежу моделей серии С8.
   Координаты сняты с картинок каталога: левая створка от x=122 до x=415.2, правая зеркальная. */
(function () {
  'use strict';
  var AX = 415.2, LOW = 518, R = Math.round;
  function f(n) { return R(n * 10) / 10; }

  // плавная линия через точки
  function crv(p) {
    var d = 'M' + f(p[0][0]) + ' ' + f(p[0][1]);
    for (var i = 0; i < p.length - 1; i++) {
      var a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      d += 'C' + f(b[0] + (c[0] - a[0]) / 6) + ' ' + f(b[1] + (c[1] - a[1]) / 6) + ' ' +
        f(c[0] - (e[0] - b[0]) / 6) + ' ' + f(c[1] - (e[1] - b[1]) / 6) + ' ' + f(c[0]) + ' ' + f(c[1]);
    }
    return d;
  }
  function P(s) { return s.slice(1, -1).split(')(').map(function (t) { return t.split(',').map(Number); }); }
  function line(a) { return 'M' + a.map(function (q) { return f(q[0]) + ' ' + f(q[1]); }).join('L'); }
  function mx(p, c) { return p.map(function (q) { return [2 * c - q[0], q[1]]; }); }
  function my(p, c) { return p.map(function (q) { return [q[0], 2 * c - q[1]]; }); }
  function mv(p, dx, dy) { return p.map(function (q) { return [q[0] + dx, q[1] + dy]; }); }

  var VOL = P('(162.6,149.6)(150,153.5)(143.8,161)(144.5,169)(150,174.2)(156,173.2)(158.6,168.5)(156,164.2)(152,164)(150.3,167)(152,169)');

  var DACH = {
    s: P('(148,321.5)(151,320)(152.5,316.5)(149,312.5)(143,312)(139,315)(136.5,323)(142,332)(154,335.5)(167,331)(178,321)(186,314)(198,307)(210,305.3)(222,309)(229,318)(231,329)(227,339)(218,343.5)(208,341)(202,333)(204,324)(212,319.5)(219,323)(221,330)(216,335.5)(211,333)(213,329)'),
    c: [
      P('(242,311)(246,310)(247.5,305)(243,301)(236,302)(232,309)(233,317)(240,323)(250,323.5)(262,318)(270,310)(274,300)'),
      P('(274.5,294)(270,285)(262,281.5)(254,284)(250.5,292)(253,297)(258,298)(261,294)(258,291)'),
      P('(274,345)(272,341)(264,331)(254,327)(242,328)(234,334)(232,342)(236,349)(243,349.5)(248,344)(246,338)(241,338)(240,342)'),
      P('(274,345)(273,356)(268,365)(260,368.5)(253,366)(250,359)(254,353)(260,353.5)(262,358)(258,360.5)')
    ]
  };
  var OL = {
    corner: [
      P('(168,196)(171,190)(167,186)(161,188)(158.5,195)(163,205)(172,215)(184,224)(198,228.5)(212,227)(223,219)(230,207)(231.5,195)(227,185)(218,181)(208,183)(201,191)(201,201)(207,208)(215,208)(221,201)(219,193)(213,190)(208,194)(211,200)'),
      P('(231,203)(236,192)(242,184)(250,181)(257,185)(259.5,193)(256,199)(250,197.5)(249,192)(253,190)'),
      P('(149,211)(153,210)(152,215)(146,215)(143,209)(146,203)(153,202)(160,206)(169,219)(176,235)(178,251)(175,266)(167,278)(156,283.5)(145,281)(138,273)(137,262)(142,252)(150,249.5)(158,254)(160,264)(155,271)(147,270)(145,262)(150,259)'),
      P('(158,283)(148,287)(141,293)(138,302)(141,311)(147,313)(151,307)(148,301)(143,303)(145,308)')
    ],
    mid: [
      P('(403,322)(407,306)(404,290)(395,279)(383,277)(371,282)(364,293)(366,305)(375,313)(385,311)(391,302)(388,292)(381,290)(376,297)(380,302)'),
      P('(383,277)(396,274)(404,267)(407,257)(402,250)(395,251)(392,258)(396,263)(400,259)'),
      P('(385,342)(372,348)(361,347)(352,340)(350,332)(355,325)(363,324)(368,331)(366,338)(361,338)(361,333)'),
      P('(328,337)(329,341)(334,340)(334,334)(328,331)(323,334)(322,341)(325,347)(332,349)(340,347)(346,338)(349,331)')
    ],
    arm: [
      P('(215,341)(213,335)(208,339)(210,346)(218,349)(232,348)(248,343)(264,334)(280,328)(293,327)(308,331)(322,337)'),
      P('(296,349)(285,347)(279,342)(279,336)(284,334)(287,338)(283,341)')
    ]
  };
  var SP = {
    left: [
      P('(143,486)(152,481)(165,470)(178,462)(188,461)(197,467)(200,477)(196,485)(188,486)(185,480)(189,475)(193,479)'),
      P('(216,485)(207,483.5)(201,477)(202,469)(208,467)(213,472)(210,477)(206,474)')
    ],
    main: [
      P('(217,486)(228,475)(243,461)(257,450)(270,445)(283,448)(293,458)(295,470)(291,481)(282,485.5)(273,481)(271,471)(277,464)(285,466)(287,474)(282,479)(277,475)(280,471)'),
      P('(349,476)(340,465)(330,454)(318,449)(306,453)(298,464)(299,476)(307,484)(318,484)(325,476)(324,465)(316,461)(309,466)(309,474)(315,475)(317,470)'),
      P('(347,446)(344,459)(349,473)(360,483)(375,486)(390,481)(402,469)(409,452)(409,435)(403,420)(393,411)(383,409)(373,415)(371,427)(375,440)(385,441)(392,434)(392,425)(384,420)(378,426)(380,433)(385,431)'),
      P('(347,446)(358,439)(368,443)(373,453)(370,462)(362,465)(355,459)(356,451)(363,448)(365,455)')
    ],
    up: [
      P('(402,409)(390,398)(381,387)(378,374)(384,362)(396,358)(407,364)(411,376)(406,386)(397,389)(389,383)(390,373)(397,371)(401,377)(397,381)'),
      P('(414,266)(403,277)(388,296)(377,314)(374,330)(379,346)(390,355)(402,354)(410,345)(409,333)(402,328)(394,330)(391,339)(397,345)(403,341)(400,335)')
    ]
  };
  var DV = {
    crest: [
      P('(152,168)(154,163)(149,160)(145,166)(149,174)(157,172)(160,163)(156,155)(148,153)(140,158)(137,169)(142,182)(153,189)(166,190)(178,186)(189,173)(200,160)(206,148)(214,139)(227,136)(240,139)(252,147)(266,153)(284,156)(300,153)(315,142)(327,129)(333,120)'),
      P('(262,151)(255,140)(250,127)(250,112)(257,102)(268,99)(279,103)(285,114)(283,126)(274,133)(264,130)(261,121)(265,113)(272,114)(273,121)(269,122)'),
      P('(200,160)(202,169)(209,177)(217,177)(224,171)(224,162)(217,156)(210,161)(211,169)(217,169)(217,165)'),
      P('(257,152)(250,149)(244,152)(244,159)(250,160)(250,156)'),
      P('(331,120)(322,125)(312,120)(310,112)(315,106)(321,107)(322,113)(317,114)'),
      P('(343,112)(351,102)(364,96.5)(379,96.5)(393,102)(404,112)(409,121)(406,129)(401,128)(401,122)(404,122)'),
      P('(343,112)(340,124)(343,137)(353,145)(364,143)(371,133)(369,122)(360,117.5)(351,122)(350,132)(356,137)(362,133)(360,127)')
    ],
    low: [
      P('(216,478)(220,483)(230,483)(244,475)(258,465)(275,452)(293,448)(312,452)(332,460)(350,473)'),
      P('(340,463)(328,463)(319,468)(318,478)(324,484)(330,480)(328,474)(324,477)')
    ],
    cen: [
      P('(393,401)(381,386)(376,369)(379,352)(391,341)'),
      P('(398,340)(409,347)(411,357)(404,365)(395,363)(393,355)(399,350)(404,356)(400,359)'),
      P('(391,400)(390,388)(395,378)(404,374)(411,378)(408,390)(402,389)(400,384)(404,382)'),
      P('(409,311)(402,302)(394,304)(391,312)(396,319)(401,316)(399,311)'),
      P('(409,311)(404,299)(400,290)(404,283)(409,284)'),
      P('(410,322)(407,330)(399,335)')
    ],
    side: [
      P('(137,400)(143,396)(148,402)(145,410)(138,418)'),
      P('(138,415)(146,414)(153,420)(153,427)(147,428)(146,422)'),
      P('(139,430)(145,440)(155,447)(159,457)(156,470)(152,479)'),
      P('(139,452)(146,454)(150,459)(145,463)(141,460)')
    ]
  };

  /* ---------- холст: собирает линии и слоями красит их под круглую трубу ---------- */
  function Ink() { this.fr = {}; this.or = []; this.br = []; this.back = ''; this.top = ''; }
  Ink.prototype.bar = function (d, w) { (this.fr[w] = this.fr[w] || []).push(d); };
  Ink.prototype.orn = function (p, w) { this.or.push([crv(p), w || 2.7]); };
  Ink.prototype.orns = function (a, fn) { var s = this; a.forEach(function (p) { s.orn(fn ? fn(p) : p); }); };
  Ink.prototype.pike = function (x, y) {
    this.br.push('M' + f(x) + ' ' + f(y - 27) + 'l3.3 9.5q.5 3-1.9 4.6l3.2 1.6-2.6 2.3-1.1 7.6h-1.8l-1.1-7.6-2.6-2.3 3.2-1.6q-2.4-1.6-1.9-4.6z');
  };
  Ink.prototype.rose = function (x, y, r) {
    var d = '';
    for (var i = 0; i < 6; i++) {
      var a = i * Math.PI / 3, a1 = a - .5, a2 = a + .5;
      d += 'M' + f(x) + ' ' + f(y) + 'Q' + f(x + Math.cos(a1) * r * 1.05) + ' ' + f(y + Math.sin(a1) * r * 1.05) + ' ' + f(x + Math.cos(a) * r) + ' ' + f(y + Math.sin(a) * r) +
        'Q' + f(x + Math.cos(a2) * r * 1.05) + ' ' + f(y + Math.sin(a2) * r * 1.05) + ' ' + f(x) + ' ' + f(y) + 'z';
    }
    this.br.push(d);
  };
  Ink.prototype.svg = function (vb, cls) {
    var o = '', k, w, fr = this.fr;
    var layer = function (c, add, mul, sh) {
      var s = '<g class="' + c + '">';
      for (k in fr) { w = +k; s += '<path d="' + fr[k].join('') + '" stroke-width="' + f(w * mul + add) + '"' + (sh ? ' transform="translate(' + f(-w * .2) + ' ' + f(-w * .2) + ')"' : '') + '/>'; }
      return s + '</g>';
    };
    var orn = this.or;
    var olayer = function (c, add, mul, sh) {
      return '<g class="' + c + ' uz">' + orn.map(function (q, i) {
        return '<path pathLength="1" style="--i:' + i + '" d="' + q[0] + '" stroke-width="' + f(q[1] * mul + add) + '"' + (sh ? ' transform="translate(-.5 -.5)"' : '') + '/>';
      }).join('') + '</g>';
    };
    o += layer('i1', 1, 1) + layer('i2', 0, 1) + layer('i3', 0, .26, 1);
    o += olayer('i1', 1, 1) + olayer('i2', 0, 1) + olayer('i3', 0, .3, 1);
    o += '<g class="ib">' + this.br.map(function (d) { return '<path d="' + d + '"/>'; }).join('') + '</g>';
    return '<svg class="' + (cls || '') + '" viewBox="' + vb.join(' ') + '" aria-hidden="true" focusable="false">' + this.back + o + this.top + '</svg>';
  };

  /* ---------- верх створки ---------- */
  function topFn(m) {
    if (!m.arch) return function () { return 145.5; };
    if (m.u === 'sparta') return function (x) { return 145.5 - 38 * (1 - Math.cos(Math.PI * Math.max(0, x - 138) / 276)) / 2; };
    if (m.u === 'dvor') return function (x) { return x < 178 ? 192 : 145.5 + 46.5 * Math.pow((414 - x) / 236, 2); };
    var k = m.w === 2910 ? 184.9 : 177.6;
    return function (x) { return x <= k ? 145.5 : 107.5 + 38 * Math.pow((414 - x) / (414 - k), 2); };
  }
  function rail(fn, dy, a, b) { var p = []; for (var x = a; x <= b + .01; x += (b - a) / 40) p.push([x, fn(x) + dy]); return line(p); }
  function sheet(d, a, b, step) {
    var s = '<path class="pl" d="' + d + '"/><g class="plr">';
    for (var x = a + step / 2; x < b; x += step) s += '<path d="M' + f(x) + ' 0V600"/>';
    return s + '</g>';
  }
  function bars(w) { return w === 2910 ? [140.4, 184.9, 229.8, 274.5, 319.5, 364.4, 408.8] : [139, 177.6, 216.5, 255.4, 294, 332.5, 371.4, 411]; }
  function volutes(I, bs, fn, base, flip) {
    for (var i = 0; i < bs.length - 1; i++) {
      var c = (bs[i] + bs[i + 1]) / 2, k = (bs[i + 1] - bs[i]) / 44.5;
      [VOL, mx(VOL, 162.6)].forEach(function (v) {
        I.orn(v.map(function (q) {
          var x = c + (q[0] - 162.6) * k, y = flip ? 2 * 162.2 - q[1] : q[1];
          return [x, y - 145.5 + (fn ? fn(x) : base)];
        }), 2.4);
      });
    }
  }
  var uid = 0;

  function leaf(m, nash) {
    var I = new Ink(), fn = topFn(m), B = bars(m.w), one = m.u === 'dvor', d2 = one ? 0 : 33;
    B.forEach(function (x) { I.bar('M' + x + ' ' + f(fn(x)) + 'V' + LOW, 2.9); });
    I.bar(rail(fn, 0, 122, 414), 3.6);
    if (!one) I.bar(rail(fn, 33, 122, 414), 3.2);
    I.bar('M122 ' + LOW + 'H414', 4.4);
    I.bar('M130 ' + f(fn(130) - 2) + 'V520', 9);
    if (m.u === 'sparta' || m.u === 'dvor') { I.bar('M134 487.5H414', 3.2); volutes(I, B, null, 487.5, true); }
    if (m.u !== 'skand' && m.u !== 'dvor') B.forEach(function (x) { I.pike(x, fn(x)); });
    if (m.u === 'dach' || m.u === 'olimp' || m.u === 'sparta') volutes(I, B, fn);

    if (m.u === 'dach') {
      var g = [DACH.s].concat(DACH.c); I.orns(g); I.orns(g, function (p) { return mx(p, 274.5); });
    }
    if (m.u === 'olimp') {
      I.orns(OL.corner); I.orns(OL.corner, function (p) { return my(p, 349); });
      I.orns(OL.mid); I.orns(OL.mid, function (p) { return my(p, 349); });
      I.orns(OL.arm); I.orns(OL.arm, function (p) { return my(p, 350.5); });
      I.orn([[262, 350.5], [297, 350.5], [332, 350.5]]);
    }
    if (m.u === 'sparta') {
      I.orns(SP.left); I.orns(SP.main); I.orns(SP.up);
      I.rose(357, 427, 8); I.rose(372, 442, 8);
      I.br.push('M340 408l9 5 32 38-3 3-35-35z');
    }
    if (m.u === 'skand') {
      I.bar(line([[134, 273], [297, 273], [414, 338]]), 6); I.bar(line([[134, 372], [295, 372], [414, 436]]), 6);
      var S = [138, 177.6, 255.4, 332.5, 410];
      for (var i = 0; i < 4; i++) {
        I.orn([[S[i], fn(S[i])], [S[i + 1], fn(S[i + 1]) + 33]], 1.3); I.orn([[S[i], fn(S[i]) + 33], [S[i + 1], fn(S[i + 1])]], 1.3);
      }
    }
    if (m.u === 'dvor') {
      I.orns(OL.corner, function (p) { return mv(p, 0, 8); });
      I.orns(DV.crest); I.orns(DV.low); I.orns(DV.cen); I.orns(DV.side); I.orn(SP.main[2]); I.orn(SP.main[3]);
      [[202, 152, 5], [261, 151, 5.5], [338, 116, 6.5], [374, 442, 8], [334, 460, 6.5], [355, 478, 6], [394, 405, 6], [394, 338, 5.5]].forEach(function (q) { I.rose(q[0], q[1], q[2]); });
      I.br.push('M340 418q10 4 13 18q-15-4-13-18zM356 408q8 9 5 24q-11-11-5-24zM334 434q13-1 19 9q-14 3-19-9z');
    }
    if (m.sheet) {
      var p = [], x;
      for (x = 134; x <= 414; x += 7) p.push([x, fn(x) + d2]);
      p.push([414, fn(414) + d2], [414, LOW], [134, LOW]);
      var id = 'c' + (++uid);
      I.back = '<clipPath id="' + id + '"><path d="' + line(p) + 'z"/></clipPath><g clip-path="url(#' + id + ')">' + sheet(line(p) + 'z', 134, 414, 14) + '</g>';
    }
    if (nash) {
      var t = '<rect class="ns" x="411" y="' + f(fn(414) - 3) + '" width="9" height="' + f(LOW - fn(414) + 5) + '"/><g class="ib">';
      for (var y = fn(414) + 14; y < LOW - 6; y += 23.5) t += '<circle cx="415.4" cy="' + f(y) + '" r="1.9"/>';
      I.top = t + '</g>';
      if (m.u === 'dvor') I.top += '<g class="ib"><path d="M415.4 76q5 8 0 17q-5-9 0-17zM414 94q-10-2-10-11q9 1 10 11zM417 94q10-2 10-11q-9 1-10 11zM412 97q-9 2-12-5q8-3 12 5zM419 97q9 2 12-5q-8-3-12 5z"/></g>';
    }
    if (m.u === 'olimp') I.top += plate(nash ? 0 : 0);
    return I.svg([112, 66, 322, 458], 'lf');
  }
  // литая пластина под ручку у «Олимпии»
  function plate() {
    var s = '<g class="ib"><path d="M407 320q-6-5-11 0q-5-2-9 2q2 6-3 9q3 5-1 9q3 5 0 10q4 4 1 9q6 3 4 9q5 3 9 0q5 4 10 1z"/></g><g class="hl">';
    for (var y = 0; y < 7; y++) for (var x = 0; x < 3; x++) s += '<circle cx="' + (391 + x * 5.4) + '" cy="' + (327 + y * 6.2) + '" r="1.5"/>';
    return s + '</g>';
  }

  /* ---------- калитка: 171 единица ширины, та же высота ---------- */
  function wicket(m) {
    var I = new Ink(), W = 171, B = [44, 85.5, 127], one = m.u === 'dvor', t0 = one ? 170 : 145.5;
    var fn;
    if (!m.arch) fn = function () { return t0; };
    else if (m.u === 'sparta') fn = function (x) { var k = (x - 85.5) / 82; return 145.5 - 34 * Math.sqrt(Math.max(0, 1 - k * k * .92)) + 9.6; };
    else fn = function (x) { if (x <= 42 || x >= 129) return t0; var k = (x - 85.5) / 43.5; return t0 - 36 * Math.sqrt(Math.max(0, 1 - k * k)); };
    var top = function (dy, a, b) {
      var p = [], x; for (x = a; x < b; x += 1.5) p.push([x, fn(x) + dy]); p.push([b, fn(b) + dy]); return line(p);
    };
    B.forEach(function (x) { I.bar('M' + x + ' ' + f(fn(x)) + 'V' + LOW, 2.9); });
    I.bar(top(0, 0, W), 3.6); if (!one) I.bar(top(33, 0, W), 3.2);
    I.bar('M0 ' + LOW + 'H' + W, 4.4);
    I.bar('M4.5 ' + f(fn(4) - 2) + 'V520M' + (W - 4.5) + ' ' + f(fn(W - 4) - 2) + 'V520', 9);
    if (m.u !== 'skand' && !one) [4.5].concat(B, [W - 4.5]).forEach(function (x) { I.pike(x, fn(x)); });
    var cells = [9, 44, 85.5, 127, 162];
    if (m.u === 'dach' || m.u === 'olimp' || m.u === 'sparta') {
      if (m.arch && m.u !== 'sparta') {
        volutes(I, [9, 42], function () { return t0; }); volutes(I, [129, 162], function () { return t0; });
        [-31, 31].forEach(function (a) { // волюты по дуге
          var r = a * Math.PI / 180, cx = 85.5 + Math.sin(r) * 41, cy = t0 - Math.cos(r) * 33;
          [VOL, mx(VOL, 162.6)].forEach(function (v) {
            I.orn(v.map(function (q) {
              var x = (q[0] - 162.6) * .86, y = (q[1] - 145.5) * .9; return [cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)];
            }), 2.2);
          });
        });
      } else volutes(I, cells, fn);
    }
    if (m.u === 'sparta' || one) { I.bar('M8 487.5H163', 3.2); volutes(I, cells, null, 487.5, true); }
    var to = function (dx) { return function (p) { return mv(p, dx, 0); }; };
    if (m.u === 'dach') {
      var g = [DACH.s.slice(12)].concat(DACH.c); 
      I.orns(g, to(85.5 - 274.5)); I.orns(g, function (p) { return mv(mx(p, 274.5), 85.5 - 274.5, 0); });
    }
    if (m.u === 'olimp') {
      var h = function (p) { return p.map(function (q) { return [418 - q[0], q[1]]; }); };
      I.orns(OL.mid, h); I.orns(OL.mid, function (p) { return h(my(p, 349)); });
      I.top = '<g transform="translate(418 0) scale(-1 1)">' + plate() + '</g>';
    }
    if (m.u === 'sparta') {
      var z = -250; I.orns(SP.main.slice(1), to(z)); I.orns(SP.up, to(z)); I.orn(SP.main[0].map(function (q) { return [9 + (q[0] - 217) * .52, 486 + (q[1] - 486) * .85]; }));
      I.rose(107, 427, 8); I.rose(122, 442, 8); I.br.push('M90 408l9 5 32 38-3 3-35-35z');
    }
    if (m.u === 'skand') {
      I.bar(line([[8, 273], [48, 273], [85.5, 302], [123, 273], [163, 273]]), 6); I.bar(line([[8, 372], [48, 372], [85.5, 401], [123, 372], [163, 372]]), 6);
      [[9, 42], [129, 162]].forEach(function (q) { I.orn([[q[0], t0], [q[1], t0 + 33]], 1.3); I.orn([[q[0], t0 + 33], [q[1], t0]], 1.3); });
    }
    if (one) {
      var e = -250; I.orns(DV.cen, to(e)); I.orn(mv(SP.main[2], e, 0)); I.orn(mv(SP.main[3], e, 0)); I.orn(DV.low[0].map(function (q) { return [9 + (q[0] - 216) * .68, q[1]]; })); I.orn(mv(DV.low[1], e, 0));
      [[124, 442, 8], [84, 460, 6], [105, 478, 6], [144, 405, 6]].forEach(function (q) { I.rose(q[0], q[1], q[2]); });
      I.br.push('M90 418q10 4 13 18q-15-4-13-18zM106 408q8 9 5 24q-11-11-5-24zM84 434q13-1 19 9q-14 3-19-9z');
      var cr = [DV.crest[1], DV.crest[0].slice(16)], sc = function (p) { return p.map(function (q) { return [(q[0] - 333) * .62 + 85.5, (q[1] - 120) * .62 + 118]; }); };
      [cr[0], cr[1]].forEach(function (p) { I.orn(sc(p)); I.orn(mx(sc(p), 85.5)); });
      var ed = P('(42,170)(30,158)(17,152)(7,157)(6,167)(14,170)(18,164)(13,161)'); I.orn(ed); I.orn(mx(ed, 85.5));
      I.rose(85.5, 118, 6.5); I.rose(38, 139, 5); I.rose(133, 139, 5);
    }
    if (m.sheet) {
      var d = one ? 0 : 33, p = [], x; for (x = 8; x <= 163; x += 1.5) p.push([x, fn(x) + d]); p.push([163, LOW], [8, LOW]);
      var id = 'c' + (++uid);
      I.back = '<clipPath id="' + id + '"><path d="' + line(p) + 'z"/></clipPath><g clip-path="url(#' + id + ')">' + sheet(line(p) + 'z', 8, 163, 14) + '</g>';
    }
    var t = '<g class="ib">'; for (var y = fn(4) + 14; y < LOW - 6; y += 23.5) t += '<circle cx="4.5" cy="' + f(y) + '" r="1.9"/>';
    I.top += t + '</g>';
    return I.svg([-6, 66, 183, 458], 'wk');
  }

  /* ---------- секция забора «Базовый №1»: 2950 × 1600 мм ---------- */
  function fence() {
    var I = new Ink(), W = 513, H = 278, t = LOW - H;
    I.bar('M0 ' + t + 'H' + W + 'M0 ' + (LOW - 14) + 'H' + W, 5.4);
    for (var i = 0; i < 19; i++) I.bar('M' + f(14 + i * (W - 28) / 18) + ' ' + t + 'V' + (LOW - 14), 2.9);
    I.bar('M-4 ' + (t - 10) + 'V524', 11);
    return I.svg([-10, 66, W + 10, 458], 'fc');
  }

  function gate(m) {
    var l = leaf(m, true), r = leaf(m, false);
    return '<div class="vr"><div class="st st-l"><div class="stn">' + l + '</div></div><div class="st st-r"><div class="stn">' + r + '</div></div></div>';
  }
  window.Vorota = { gate: gate, leaf: leaf, wicket: wicket, fence: fence };
})();
