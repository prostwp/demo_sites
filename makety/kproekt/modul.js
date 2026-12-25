// К Проект: здание собирается из блок-секций, крыша снимается, внутри видна обстановка
import { scena, THREE, tex, grain, planks, EASE, REDUCE } from './dvizhok.js';
import { $, el, pick, plural, D } from './app.js';
const st = { b: 0, open: false };

function build(canvas) {
  const S = scena(canvas, { fov: 24, aspect: 1.55, shadow: 34, polar: [.35, 1.45], sunPos: [-26, 44, 30], env: .5, hemi: .9, sun: 2.5, nb: .06 }); if (!S) return null;
  const { scene, box, std, tween } = S, C = { blue: 0x1d5cab, white: 0xf3f4f3 };
  const M = { wall: std(C.white, .55), blue: std(C.blue, .5), floor: std(0xffffff, .8, 0, { map: planks('#b98a5c', 10) }), lino: std(0xc9ced2, .7), tile: std(0xe8ecee, .4), glass: std(0x3c5870, .08, .4, { envMapIntensity: 1.4 }), door: std(0x6f4426, .6), bed: std(0xffffff, .9), cover: std(0x2f6db8, .85), pine: std(0xffffff, .75, 0, { map: planks('#d9a566', 6) }), steel: std(0xb9c0c6, .3, .8), dark: std(0x33383d, .7), stone: std(0x5a5a58, .95), snow: std(0xffffff, 1), table: std(0xe9e2d6, .5), chair: std(0x2f6db8, .6) };
  const ribs = tex(256, 16, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { const q = g.createLinearGradient(i * 32, 0, i * 32 + 32, 0); q.addColorStop(0, 'rgba(0,0,0,.3)'); q.addColorStop(.25, 'rgba(0,0,0,0)'); q.addColorStop(.7, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,.2)'); g.fillStyle = q; g.fillRect(i * 32, 0, 32, h); } });
  const root = new THREE.Group(); scene.add(root); S.floor(140, .2, 0); let roof = null, tops = [], run = 0, cur = null;
  // мебель по назначению блока; x вдоль блока, z поперёк
  const fill = { bed(g, w, l) { for (const e of [-1, 1]) { box(g, M.bed, .85, .42, 1.9, e * (w / 2 - .62), .27, l * .1); box(g, M.cover, .87, .1, 1.3, e * (w / 2 - .62), .5, l * .1 + .28); box(g, M.bed, .6, .12, .34, e * (w / 2 - .62), .53, l * .1 - .72); } box(g, M.table, .5, .55, .45, 0, .3, l * .1 - .7); box(g, M.pine, .9, 1.9, .5, w / 2 - .65, 1, -l * .25); },
    eat(g, w, l) { for (const e of l > 8 ? [-3, -1, 1, 3] : [-1, 1]) { const z = e * l / (l > 8 ? 9 : 5); box(g, M.table, 1.3, .06, .8, 0, .76, z); box(g, M.steel, .08, .74, .08, 0, .38, z); for (const x of [-.42, .42]) for (const s of [-1, 1]) { box(g, M.chair, .4, .06, .38, x, .45, z + s * .68); box(g, M.chair, .4, .42, .05, x, .68, z + s * .86); } } },
    cook(g, w, l) { for (let i = 0; i < 4; i++) { box(g, i % 2 ? M.steel : M.dark, .7, .85, .8, -w / 2 + .5, .43, -l * .36 + i * l * .2); box(g, M.steel, .6, .85, .9, w / 2 - .45, .43, -l * .36 + i * l * .2); } },
    lab(g, w, l) { box(g, M.table, .7, .85, l * .72, -w / 2 + .48, .43, 0); box(g, M.table, .7, .85, l * .72, w / 2 - .48, .43, 0); for (let i = 0; i < 4; i++) { box(g, i % 2 ? M.steel : M.dark, .32, .34, .36, (i % 2 ? 1 : -1) * (w / 2 - .48), 1.02, -l * .27 + i * l * .17); } },
    desk(g, w, l) { for (const e of [-1, 1]) { box(g, M.table, 1.4, .06, .7, 0, .75, e * l * .22); box(g, M.dark, .5, .34, .05, 0, .98, e * l * .22 - .14); box(g, M.chair, .45, .5, .45, 0, .4, e * l * .22 + .62); } } };
  function win(g, x, z, ry) { const a = new THREE.Group(); a.position.set(x, 1.55, z); a.rotation.y = ry; g.add(a); box(a, M.wall, 1.25, 1.35, .09); box(a, M.glass, 1.08, 1.18, .12); box(a, M.wall, .05, 1.18, .14); }
  // один блок: пол, стены, рама. face: какие стороны наружу
  function block(b, w, l, h, face, use, k) {
    const g = new THREE.Group(); box(g, M.dark, w - .02, .16, l - .02, 0, .08, 0); box(g, use === 'bed' || use === 'desk' ? M.floor : M.tile, w - .06, .03, l - .06, 0, .175, 0);
    const wall = (W, x, z, ry, out) => { const m = box(g, out ? M.wall : M.bed, W, h - .2, out ? .12 : .06, x, .16 + (h - .2) / 2, z); m.rotation.y = ry; if (out) { const r = box(g, M.blue, W, .2, .16, x, h - .1, z); r.rotation.y = ry; const q = box(g, M.blue, W, .16, .16, x, .1, z); q.rotation.y = ry; } };
    if (face.f) { wall(w, 0, l / 2 - .06, 0, 1); win(g, 0, l / 2 - .02, 0); for (const e of [-1, 1]) box(g, M.blue, .13, h, .16, e * (w / 2 - .07), h / 2, l / 2 - .06); } if (face.b) { wall(w, 0, -l / 2 + .06, 0, 1); win(g, 0, -l / 2 + .02, Math.PI); }
    if (face.r) { wall(l, w / 2 - .06, 0, Math.PI / 2, 1); for (const e of [-1, 1]) box(g, M.blue, .16, h, .13, w / 2 - .06, h / 2, e * (l / 2 - .07)); } if (face.l) wall(l, -w / 2 + .06, 0, Math.PI / 2, 1); if (!face.r && !face.open && k % 2) wall(l - .1, w / 2 - .02, 0, Math.PI / 2, 0); if (face.cor) { const z = face.cor * (l / 2 - .85), gap = .9, W = (w - gap) / 2; for (const e of [-1, 1]) { const m = box(g, M.bed, W, h - .2, .06, e * (gap + W) / 2, .16 + (h - .2) / 2, z); } box(g, M.door, gap, 2, .05, 0, 1.16, z); }
    fill[use]?.(g, w - .1, l - .2); return g;
  }
  function special(b, g, w, l, h) { // баня: парная с полками, душ, комната отдыха
    box(g, M.dark, l, .16, w, 0, .08, 0); box(g, M.pine, l * .3, .03, w - .2, -l * .34, .18, 0); box(g, M.tile, l * .22, .03, w - .2, -l * .08, .18, 0); box(g, M.floor, l * .47, .03, w - .2, l * .26, .18, 0);
    const wl = (W, D, x, z, m = M.wall) => box(g, m, W, h - .2, D, x, .16 + (h - .2) / 2, z); wl(l, .1, 0, -w / 2 + .05); wl(.1, w, -l / 2 + .05, 0); wl(.1, w, l / 2 - .05, 0); wl(l, .1, 0, w / 2 - .05); wl(.07, w - .2, -l * .19, 0, M.pine); wl(.07, w - .2, l * .03, 0, M.bed);
    for (const x of [l * .15, l * .34]) win(g, x, w / 2, 0); box(g, M.door, .9, 2.05, .13, l * .44, 1.2, w / 2 - .04); for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) box(g, M.blue, .14, h, .14, x * (l / 2 - .06), h / 2, z * (w / 2 - .06)); for (const z of [-1, 1]) { box(g, M.blue, l, .18, .14, 0, h - .09, z * (w / 2 - .05)); box(g, M.blue, l, .14, .14, 0, .1, z * (w / 2 - .05)); } for (const x of [-1, 1]) { box(g, M.blue, .14, .18, w, x * (l / 2 - .05), h - .09, 0); box(g, M.blue, .14, .14, w, x * (l / 2 - .05), .1, 0); }
    for (let i = 0; i < 3; i++) box(g, M.pine, l * .27, .42 + i * .42, .62, -l * .34, .2 + (.42 + i * .42) / 2, w / 2 - .5 - i * .62); box(g, M.dark, .6, .85, .55, -l * .24, .6, -w / 2 + .5); for (let i = 0; i < 6; i++) box(g, M.stone, .16, .12, .16, -l * .24 - .18 + (i % 3) * .18, 1.07, -w / 2 + .4 + (i > 2 ? .2 : 0)); for (const e of [-1, 1]) { box(g, M.steel, .8, .06, .8, -l * .08 + e * .55, .21, -w / 2 + .6); box(g, M.steel, .04, 1.9, .04, -l * .08 + e * .55, 1.15, -w / 2 + .25); }
    box(g, M.table, 2.2, .06, .8, l * .2, .76, -.1); box(g, M.pine, 2.2, .45, .4, l * .2, .4, -.85); box(g, M.pine, 2.2, .45, .4, l * .2, .4, .62);
  }
  function make(anim) {
    const b = D.items[st.b], my = ++run, old = cur; if (old) S.clear(old); root.clear(); tops = []; cur = new THREE.Group(); root.add(cur); const { nx, nz, w, l, fl } = b, h = b.h || 2.8, X = nx * w, Z = nz * l, up = .75; roof = new THREE.Group(); cur.add(roof);
    const base = box(cur, M.blue, b.one ? w - .2 : X - .1, up, b.one ? l - .1 : Z - .1, 0, up / 2, 0); let n = 0; const total = nx * nz * fl;
    for (let f = 0; f < fl; f++) for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      let g; if (b.one) { g = new THREE.Group(); special(b, g, l, w, h); } else { const two = nz > 1; g = block(b, w, l, h, { f: j === nz - 1, b: j === 0, r: i === nx - 1, l: i === 0, open: b.use[(i) % b.use.length] === 'eat', cor: two ? (j ? -1 : 1) : 0 }, b.use[Math.floor(i / nx * b.use.length)], i); }
      const y = up + f * h, x = b.one ? 0 : -X / 2 + w * (i + .5), z = b.one ? 0 : -Z / 2 + l * (j + .5) + (nz > 1 ? 0 : 0); g.position.set(x, y, z); cur.add(g); if (f === fl - 1) tops.push(g);
      if (anim) { g.visible = false; tween(.55, k => { if (my !== run) return; g.visible = true; g.position.y = y + (1 - k) * 9; }, .15 + n * Math.min(.09, 1.9 / total), EASE.out); } n++;
    }
    const bx = b.one ? l : X, bz = b.one ? w : Z, ry = up + fl * h; let rm = M.blue; // крыша: двускатная из профлиста или плоская у вагон-дома
    if (b.one) box(roof, M.blue, bx + .1, .14, bz + .1, 0, ry + .07, 0); else { const A = Math.atan(.3), s = (bz / 2 + .35) / Math.cos(A), R = bz / 2 * .3; const t = ribs.clone(); t.repeat.set(bx / 2, 1); t.needsUpdate = true; rm = std(b.roof || C.blue, .4, .15, { map: t }); for (const e of [-1, 1]) { const m = box(roof, rm, bx + .7, .08, s, 0, ry + R - s / 2 * Math.sin(A), e * s / 2 * Math.cos(A)); m.rotation.x = e * A; } const sh = new THREE.Shape(); sh.moveTo(-bz / 2, 0); sh.lineTo(bz / 2, 0); sh.lineTo(0, R); const gg = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: bx - .1, bevelEnabled: false }), M.blue); gg.rotation.y = Math.PI / 2; gg.position.set(-bx / 2 + .05, ry, 0); gg.castShadow = true; roof.add(gg); }
    const sx = bx / 2; for (let i = 0; i < 4; i++) box(cur, M.steel, .28, .06, 1.2, sx + .55 + i * .28, up - .1 - i * .17, 0); box(cur, M.steel, .9, .07, 1.3, sx + .35, up, 0); if (!b.one) { const d = box(cur, M.door, .08, 2.05, 1, sx + .02, up + 1.2, 0); }
    const end = anim && !REDUCE ? 2.5 : 0; if (st.open) roof.visible = false; else if (end) { roof.visible = false; tween(.7, k => { if (my !== run) return; roof.visible = !st.open; roof.position.y = (1 - k) * 8; }, end); }
    const d = Math.max(bx * 1.08, bz * 2.2, 11); S.view(...eye(d, fl, h), old && !REDUCE ? .9 : 0);
  }
  const eye = (d, fl, h) => { st.d = d; const q = canvas.clientWidth / canvas.clientHeight; d *= q > 2 ? (st.open ? .95 : .7) : .92; return st.open ? [[d * .62, d * 1.35, d * 1.1], [0, .3, 0]] : [[d * .95, d * .62, d * 1.5], [0, fl * h * .45, 0]]; };
  make(true); S.start(); S.tick((dt, t) => { if (!S.moved && !st.open && !REDUCE) S.camera.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), Math.sin(t * .3) * .0007); });
  return { make, open(v) { const r = roof, y0 = r.position.y; r.visible = true; tween(.8, k => { r.position.y = v ? y0 + (12 - y0) * k : 12 * (1 - k); if (v && k >= 1) r.visible = false; }, 0, EASE.io); const b = D.items[st.b]; S.view(...eye(st.d, b.fl, b.h || 2.8), 1); } };
}

export function init() {
  let M = null; $('#tool').innerHTML = '<div class="kinds" id="kinds" role="group" aria-label="Назначение здания"></div><div class="facts" id="facts" aria-live="polite"></div><a class="btn" href="#zayavka" id="go">Рассчитать такое здание</a>';
  const o = el('button', 'lid', 'Снять крышу'); o.type = 'button'; $('.stage').append(o);
  const bs = D.items.map((b, i) => { const x = pick('#kinds', () => { st.b = i; st.open = false; draw(); M?.make(true); }); x.append(el('b', '', b.n), el('span', '', b.s)); return x; });
  function draw() { document.querySelector('h1').textContent = D.items[st.b].h1; bs.forEach((x, i) => x.setAttribute('aria-pressed', i === st.b)); o.textContent = st.open ? 'Вернуть крышу' : 'Снять крышу'; o.setAttribute('aria-pressed', st.open); $('#facts').replaceChildren(...D.items[st.b].facts.map(([a, b]) => { const d = el('p'); d.append(el('strong', '', a), el('span', '', b)); return d; })); }
  o.addEventListener('click', () => { st.open = !st.open; draw(); M?.open(st.open); });
  draw(); M = build($('#model')); if (!M) o.remove();
  return { ok: !!M, note: () => { const b = D.items[st.b]; return `${b.n}, как ${b.ref}: ` + b.facts.slice(0, 3).map(f => f.join(' ')).join(', '); } };
}
