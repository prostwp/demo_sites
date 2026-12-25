// Панельный дом: серия задаёт этажность и цвета, число комнат зажигает окна квартиры
import { THREE, stage, box, wipe, calm, rnd } from './scene.js';
const CW = 3.3, FH = 2.8, COLS = 'WBWWWBWW', N = COLS.length, X0 = -(N - 1) / 2 * CW;
const FLAT = { 1: [1, 2], 2: [0, 1, 2], 3: [0, 1, 2, 3], 4: [0, 1, 2, 3, 4] };
export function createHouse(canvas) {
  const S = stage(canvas, { fov: 26, target: [0, 20, 0], r: 122, theta: -.55, phi: 1.5, az: [-1.25, 1.1], pol: [1.05, 1.62], far: 500, near: 1, fit: .82, sunAt: [-34, 62, 46], box: 46, nb: .12, env: .42, hemi: .75, sunK: 3, slow: .05, sway: .1 }); if (!S) return null;
  const { scene } = S, M = (color, o) => new THREE.MeshStandardMaterial({ color, roughness: .9, ...o });
  const glass = M(0xffffff, { roughness: .12, metalness: .35 }), frame = M(0xf4f4f2, { roughness: .5 }), lit = M(0xffd27a, { emissive: 0xffb347, emissiveIntensity: .75 }), hot = M(0xe5202b, { roughness: .5 }), white = M(0xffffff, { roughness: .4 }), clear = new THREE.MeshPhysicalMaterial({ color: 0xcfe2f2, transparent: true, opacity: .34, roughness: .05, depthWrite: false });
  // площадка макета: снег, дорожка, ёлки
  const land = new THREE.Group(); scene.add(land); const base = new THREE.Mesh(new THREE.CylinderGeometry(25, 25.6, 1.2, 72), M(0xf4f7fb)); base.position.set(0, -.6, 3); base.receiveShadow = true; land.add(base);
  box(N * CW + 6, .12, 3, M(0xd9dee6), 0, .06, 10, land); const r = rnd(5), fir = M(0x47685a), top = M(0xffffff);
  for (const [x, z, s] of [[-19, 8, 1.1], [-16.5, 15, .8], [17, 13, 1], [20, 6, 1.25], [10, 19, .75], [-8, 20, .9]]) for (let k = 0; k < 3; k++) for (const [m, d] of [[fir, 0], [top, .32]]) { const c = new THREE.Mesh(new THREE.ConeGeometry((1.9 - k * .5) * s * (d ? .86 : 1), 2.3 * s, 14), m); c.position.set(x, (1.6 + k * 1.35 + d) * s, z); c.castShadow = true; land.add(c); }
  const root = new THREE.Group(), flat = new THREE.Group(); scene.add(root, flat);
  let st = {}, grow = 1, rows = 9, leaves = [], open = 0;
  const inst = (g, m, list, sh = true) => { const q = new THREE.InstancedMesh(g, m, list.length), o = new THREE.Object3D(), c = new THREE.Color(); list.forEach((v, i) => { o.position.set(v[0], v[1], v[2]); o.scale.set(v[3], v[4], v[5]); o.updateMatrix(); q.setMatrixAt(i, o.matrix); if (v[6] != null) q.setColorAt(i, c.set(v[6])); }); q.castShadow = q.receiveShadow = sh; q.frustumCulled = false; root.add(q); return q; };
  const isFlat = (f, c) => f === st.floor && FLAT[st.rooms].includes(c);
  function build() {
    const r2 = rnd(77);
    wipe(root); wipe(flat); leaves = []; rows = st.floors; const P = [], F = [], G = [], D = [], L = [], C = st.colors, H = rows * FH, unit = new THREE.BoxGeometry(1, 1, 1);
    for (let f = 0; f < rows; f++) for (let c = 0; c < N; c++) {
      const x = X0 + c * CW, y = 1.2 + f * FH, bal = COLS[c] === 'B', w = bal ? 1.84 : 1.46, wall = bal ? C.b : c % 4 === 3 ? C.c : C.a, sill = .85, wh = 1.42, s = (CW - .07 - w) / 2, hh = FH - .06;
      // панель из четырёх кусков вокруг проёма, между панелями шов
      P.push([x - w / 2 - s / 2, y + hh / 2, 0, s, hh, .34, wall], [x + w / 2 + s / 2, y + hh / 2, 0, s, hh, .34, wall], [x, y + sill / 2, 0, w, sill, .34, wall], [x, y + sill + wh + (hh - sill - wh) / 2, 0, w, hh - sill - wh, .34, wall]);
      if (!isFlat(f, c)) { const cy = y + sill + wh / 2, z = -.02; G.push([x, cy, z, w, wh, .04, [0x86a9c8, 0x5d7f9d, 0x9dbbd3, 0x4d6b86, 0x7496b3][Math.floor(r2() * 5)]]); F.push([x, y + sill + .04, z + .05, w, .08, .07], [x, y + sill + wh - .04, z + .05, w, .08, .07], [x - w / 2 + .04, cy, z + .05, .08, wh, .07], [x + w / 2 - .04, cy, z + .05, .08, wh, .07], [x + (bal ? .24 : -.24), cy, z + .05, .07, wh, .07]); }
      if (bal && f) { const lw = CW - .3; D.push([x, y - .02, .95, lw, .16, 1.6, 0xe4e2dc]); if (!(st.loggia && f === st.floor && c === 1)) L.push([x, y + .56, 1.7, lw, 1, .09, C.l], [x - lw / 2 + .05, y + .56, .95, .09, 1, 1.5, C.l], [x + lw / 2 - .05, y + .56, .95, .09, 1, 1.5, C.l]); }
    }
    inst(unit, M(0xffffff), P); inst(unit, glass, G, false); inst(unit, frame, F, false); inst(unit, M(0xffffff), D); inst(unit, M(0xffffff), L);
    const W = N * CW; box(W + .5, 1.2, 9.6, M(0xa9a49b), 0, .6, -4.5, root); box(W + .3, 1.1, 9.7, M(C.r), 0, 1.75 + H, -4.5, root); box(W, .14, 9.3, M(0xffffff), 0, 2.36 + H, -4.5, root); for (const x of [-7, 5]) box(3.4, 2.4, 3.4, M(C.a), x, 3.4 + H, -4.5, root);
    box(W - .06, H, 9, M(C.a), 0, 1.2 + H / 2, -4.75, root);
    // квартира: настоящие рамы со створками
    const fy = 1.2 + st.floor * FH, mat = st.loggia ? frame : white;
    for (const c of FLAT[st.rooms]) {
      const x = X0 + c * CW, bal = COLS[c] === 'B', w = bal ? 1.84 : 1.46, sill = .85, wh = 1.42, cy = fy + sill + wh / 2, g = new THREE.Group(); g.position.set(x, 0, .06); flat.add(g);
      box(w, wh, .05, lit, 0, cy, -.16, g, false); for (const [a, b2, u, v] of [[w, .1, 0, cy - wh / 2 + .05], [w, .1, 0, cy + wh / 2 - .05], [.1, wh, -w / 2 + .05, cy], [.1, wh, w / 2 - .05, cy], [.09, wh, bal ? .24 : -.24, cy]]) box(a, b2, .16, mat, u, v, .06, g);
      if (!st.loggia) for (const [a, b2, u, v] of [[w + .5, .13, 0, cy - wh / 2 - .18], [w + .5, .13, 0, cy + wh / 2 + .18], [.13, wh + .5, -w / 2 - .18, cy], [.13, wh + .5, w / 2 + .18, cy]]) box(a, b2, .12, hot, u, v, .17, g, false);
      const lw = bal ? w / 2 - .24 : w / 2 - .24, hx = bal ? w / 2 : -w / 2, dir = bal ? -1 : 1, leaf = new THREE.Group(); leaf.position.set(hx - dir * -.06, cy, .12); g.add(leaf); const q = lw - .06, hh = wh - .16;
      for (const [a, b2, u, v] of [[q, .09, q / 2, hh / 2 - .04], [q, .09, q / 2, -hh / 2 + .04], [.09, hh, .045, 0], [.09, hh, q - .045, 0]]) box(a, b2, .09, mat, u * dir, v, 0, leaf); const gl = box(q, hh, .03, clear, q / 2 * dir, 0, 0, leaf, false); gl.renderOrder = 3; leaves.push([leaf, bal ? 1 : -1]);
    }
    if (st.loggia) { const x = X0 + CW, lw = CW - .3, y = fy; for (const [a, h, d, u, v, z] of [[lw, 1, .09, 0, .56, 1.7], [.09, 1, 1.5, -lw / 2 + .05, .56, .95], [.09, 1, 1.5, lw / 2 - .05, .56, .95]]) box(a, h, d, hot, x + u, y + v, z, flat);
      for (const v of [1.12, 2.6]) { box(lw, .1, .1, white, x, y + v, 1.7, flat); for (const s of [-1, 1]) box(.1, .1, 1.5, white, x + s * (lw / 2 - .05), y + v, .95, flat); } for (let k = 0; k < 5; k++) box(.09, 1.5, .1, white, x - lw / 2 + .05 + k * (lw - .1) / 4, y + 1.86, 1.7, flat); const q = box(lw, 1.45, .02, clear, x, y + 1.86, 1.7, flat, false); q.renderOrder = 4; }
  }
  const mid = () => { const a = FLAT[st.rooms]; return X0 + (a[0] + a[a.length - 1]) / 2 * CW; };
  function whole() { const H = st.floors * FH; S.look({ target: [0, H * .5 + 1.4, 0], r: Math.max(64, H * 2.62), theta: -.55, phi: 1.5 }); }
  function near() { S.look(st.loggia ? { target: [X0 + CW, 1.2 + st.floor * FH + 1.5, .6], r: 23, theta: -.5, phi: 1.42 } : { target: [mid(), 1.2 + st.floor * FH + 1.45, 0], r: 14.5 + st.rooms * 6.6, theta: -.36, phi: 1.44 }); }
  S.tick((dt, t, k) => { grow += (1 - grow) * (calm ? 1 : Math.min(1, k * 1.5)); root.scale.y = flat.scale.y = Math.max(.02, grow); const o = open; for (const [l, d] of leaves) l.rotation.y += (d * o - l.rotation.y) * k; });
  let timer; return { set(p) { const series = p.series !== st.series; st = { ...st, ...p, floor: Math.max(2, Math.round(p.floors * .55) - 1) }; build(); clearTimeout(timer); if (series) { grow = calm ? 1 : .35; open = 0; whole(); timer = setTimeout(() => { near(); open = 1.05; }, calm ? 0 : 1500); } else { near(); open = 1.05; for (const [l, d] of leaves) l.rotation.y = d * open; } }, whole };
}
