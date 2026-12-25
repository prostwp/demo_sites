// Сцены первого экрана: front (улыбка спереди), root (зуб в разрезе), implant (сборка имплантата). Дуга сверху живёт в zuby.js
import * as THREE from './vendor/three.min.js'
import { toothGeo, places, gumGeo, screwGeo, SIZES, frame, ease, back } from './zuby.js'
const { sin, cos, PI, max, min, abs, hypot } = Math, mix = (a, b, t) => a + (b - a) * t
const V2 = (x, y) => new THREE.Vector2(x, y), col = c => new THREE.Color(c)

function stage(box, { calm, env = '#e6e6ec', fov = 24 }) {
  const cv = document.createElement('canvas'), R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'low-power' })
  cv.setAttribute('aria-hidden', 'true'); box.prepend(cv); R.toneMapping = THREE.NeutralToneMapping || THREE.ACESFilmicToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.localClippingEnabled = true
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(fov, 1, 10, 900), root = new THREE.Group(); sc.add(root)
  { const e = new THREE.Scene(), add = (c, i, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: col(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m) }
    e.background = col(env).multiplyScalar(.8); add('#ffffff', 5, 60, 34, -14, 60, 26); add('#fff1e6', 3, 20, 60, -70, 22, 30); add('#ffffff', 2.4, 24, 50, 70, 18, 36); add('#ffffff', 1.5, 90, 12, 0, 26, 80); add('#ffe9e4', .7, 200, 200, 0, -60, 0)
    const g = new THREE.PMREMGenerator(R); sc.environment = g.fromScene(e, .03).texture; g.dispose() }
  const sun = new THREE.DirectionalLight('#fff4ea', 1.5); sun.position.set(-34, 62, 70); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -50, right: 50, top: 50, bottom: -50, near: 10, far: 240 }); sun.shadow.radius = 7; sun.shadow.normalBias = .9; sun.shadow.bias = -.002; sc.add(sun)
  let anim = [], raf = 0, yaw = 0, pitch = 0, W = 0, H = 0, onFrame = () => {}, before = () => {}; const S = { R, sc, cam, root, sun, cv, fit: () => {}, lim: .6, get W() { return W }, get H() { return H }, get yaw() { return yaw } }
  const draw = () => { root.rotation.y = yaw; root.rotation.x = pitch; root.updateMatrixWorld(); before(); R.render(sc, cam); onFrame() }
  const tick = now => { raf = 0; anim = anim.filter(a => { const x = min(1, max(0, (now - a.t0) / a.ms)); a.f(x); return x < 1 }); draw(); if (anim.length) kick() }
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }
  const run = (f, ms, delay = 0) => { if (calm) { f(1); kick(); return } anim.push({ f, ms, t0: performance.now() + delay }); kick() }
  const v = new THREE.Vector3()
  return Object.assign(S, { kick, run, before: f => { before = f }, at: (o, x, y, z) => { v.set(x, y, z); o.localToWorld(v); const d = v.z; v.project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, d] },
    api: { size() { W = box.clientWidth; H = box.clientHeight; if (!W || !H) return; R.setPixelRatio(min(2, devicePixelRatio || 1)); R.setSize(W, H, false); cam.aspect = W / H; S.fit(W / H); cam.updateProjectionMatrix(); draw() }, turn(d) { yaw = max(-S.lim, min(S.lim, yaw + d)); kick() }, intro() { if (!calm) run(x => { yaw = -.5 * (1 - ease(x)) }, 1200) }, onFrame(f) { onFrame = f }, kick } })
}
const enamelM = () => new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: .28, clearcoat: .75, clearcoatRoughness: .15, envMapIntensity: 1.02 })
const gumM = () => new THREE.MeshPhysicalMaterial({ color: '#ec6a72', roughness: .42, clearcoat: .55, clearcoatRoughness: .28, envMapIntensity: .75, side: THREE.DoubleSide })
const titanM = () => new THREE.MeshStandardMaterial({ color: '#cfd2dc', metalness: .92, roughness: .28, envMapIntensity: 1.5 })
const to = (S, o, k, v, ms = 520, f = ease, delay = 0) => { o['_' + k] = v; const a = o[k]; if (a === v) return; S.run(x => { if (o['_' + k] === v) { o[k] = mix(a, v, f(x)); o.pose?.() } }, ms, delay) }
const paint = (S, m, c) => { const a = m.color.clone(), z = col(c); if (!a.equals(z)) S.run(x => m.color.lerpColors(a, z, ease(x)), 340) }

/* ---------- улыбка спереди: обе челюсти ---------- */
export function makeFront(box, o) {
  const S = stage(box, { ...o, fov: 21 }), { root } = S, J = {}, sg = screwGeo(), ti = titanM(), stump = enamelM(); stump.color.set('#ecdcc0'); S.lim = .75; S.sun.position.set(-30, 26, 96); S.cv.style.cssText = '-webkit-mask-image:linear-gradient(#0000 2%,#000 26%,#000 74%,#0000 98%);mask-image:linear-gradient(#0000 2%,#000 26%,#000 74%,#0000 98%)'
  for (const j of ['top', 'low']) {
    const G = new THREE.Group(), up = j === 'top', T = [], g = new THREE.Mesh(gumGeo(j, 24), gumM()); g.receiveShadow = true; G.add(g)
    const geos = SIZES[j].map(toothGeo)
    places(j).list.forEach(p => { const f = frame(p.s), q = new THREE.Group(); q.position.set(f.x, 1.2, f.z); q.rotation.y = f.a; const c = new THREE.Mesh(geos[p.i], enamelM()), s = new THREE.Mesh(sg, ti), h = SIZES[j][p.i][2]; c.castShadow = c.receiveShadow = true; const b = new THREE.Mesh(geos[p.i], stump); s.visible = b.visible = false; b.scale.set(.7, .74, .7); s.scale.setScalar(.95); q.add(c, s, b); G.add(q)
      T.push({ q, c, s, b, h, near: max(.3, cos(f.a)), out: 0, up: 0, scr: 0, pose() { c.position.set(0, this.up, this.out); s.visible = this.scr > .02; s.position.set(0, this.up - 6.5 * this.scr + 1, this.out); s.scale.setScalar(max(.01, .95 * this.scr)) } }) })
    if (up) { G.scale.set(1.06, -1, 1.06); G.position.y = 22.2 } else G.position.z = -1.2
    root.add(G); J[j] = { G, T }
  }
  root.position.y = -11.2
  S.fit = a => { const D = max(112, 178 / a); S.cam.position.set(0, D * .05, D); S.cam.lookAt(0, 0, 4) }
  const mark = o.mark || '#ffcf5c'
  const LOOK = { karies: [2.2, 0, 0, 1], pulpit: [3.2, 0, 0, 1], periodontit: [3.2, 0, 0, 1], udal: [10, 2, 0, 0], net: [11, 1.5, 1, 0], koronka: [7, 0, 0, 0, 1], vinir: [5, 0, 0, 0, 1], vse: [4, 0, 0, 0] }
  let last = ''
  return { ...S.api,
    show(st, p) { const key = st.jaw + st.i + p.id; if (key === last) return; last = key; const L = LOOK[p.look || p.id] || [2, 0, 0, 1], group = p.group
      for (const j in J) J[j].T.forEach((t, n) => { const on = j === st.jaw && n === st.i, all = group && j === 'top' && group.includes(n); t.b.visible = !!(on && L[4]); to(S, t, 'out', on ? L[0] * t.near : all ? L[0] * .5 : 0, 560, on ? back : ease); to(S, t, 'up', on ? L[1] : 0); to(S, t, 'scr', on ? L[2] : 0, 620); paint(S, t.c.material, on && L[3] ? mark : on || all ? '#ffffff' : o.tint || '#fbf6ea') }); S.kick() },
    spots() { const R = []; for (const j of ['top', 'low']) J[j].T.forEach((t, i) => { const [x, y, z] = S.at(t.q, 0, t.up + t.h * .5, t.out + 3); R.push([x, y, j, i, z > -4]) }); return R } }
}

/* ---------- зуб в разрезе ---------- */
// точки контура справа от оси снизу вверх; левая сторона зеркальная
const CR = { 1: { w: 5.2, h: 12.5, top: [[5.0, 8.5], [4.6, 12], [2.2, 13], [0, 12.9]], neck: 3.7 }, 2: { w: 6.2, h: 10.5, top: [[6.3, 6.5], [5.2, 10], [3.3, 11.1], [1.2, 9.7], [0, 9.2]], neck: 4.6 }, 3: { w: 8.4, h: 9.8, top: [[8.6, 5.6], [7.6, 9], [5.4, 10.2], [2.6, 9.1], [0, 8.2]], neck: 6.8 } }
const ROOTS = { 1: [[0, -19, 3.2]], 2: [[-3.1, -18, 2.3], [3.1, -18, 2.3]], 3: [[-5.6, -17, 2.3], [.2, -15.2, 2], [5.6, -17, 2.3]] }
function outline(r, g = 0) { // весь зуб; g раздувает контур
  const { top, neck } = CR[r], RT = ROOTS[r], P = [[neck + g, 0]]
  top.forEach(([x, y]) => P.push([x + (x ? g : 0), y + g * .6])); [...top].reverse().slice(1).forEach(([x, y]) => P.push([-x - g, y + g * .6])); P.push([-neck - g, 0])
  RT.forEach(([x, y, w], i) => { const e = w * .36, l = i ? x - w * .98 - g : -neck * .97 - g, a = i === RT.length - 1 ? neck * .97 + g : x + w * .98 + g; P.push([mix(l, x, .22), y * .36], [mix(l, x - e, .75) - g * .4, y * .74], [x - e * .7 - g * .6, y * .95 - g * .6], [x, y - g], [x + e * .7 + g * .6, y * .95 - g * .6], [mix(a, x + e, .75) + g * .4, y * .74], [mix(a, x, .22), y * .36]); if (i < RT.length - 1) P.push([(x + w + RT[i + 1][0] - RT[i + 1][2]) / 2, -4.6 + g * .5]) })
  return new THREE.CatmullRomCurve3(P.map(p => new THREE.Vector3(p[0], p[1], 0)), true, 'catmullrom', .42).getPoints(190).map(p => V2(p.x, p.y))
}
const crownIn = (r, k, y0 = 1) => { const { top, neck } = CR[r], P = [[neck * (k + .06), y0 - 1.6], [neck * k, y0], ...top.map(([x, y]) => [x * k, y * (k + .02) - .2])], Q = [...P, ...[...P].reverse().filter(p => p[0] > .01).map(([x, y]) => [-x, y])]; return new THREE.CatmullRomCurve3(Q.map(p => new THREE.Vector3(p[0], p[1], 0)), true, 'catmullrom', .4).getPoints(120).map(p => V2(p.x, p.y)) }
function crownOut(r) { return outline(r).filter(p => p.y > -.6) }
function pulp(r) { const { neck, h } = CR[r], w = neck * .36, P = [[w, 0], [w * 1.12, h * .3], [w * .9, h * .52], [w * .35, h * .43], [-w * .35, h * .43], [-w * .9, h * .52], [-w * 1.12, h * .3], [-w, 0]]
  ROOTS[r].forEach(([x, y], i, A) => { P.push([mix(x, 0, .3) - .62, -3.4], [x - .5, y * .6], [x - .22, y * .97], [x + .22, y * .97], [x + .5, y * .6], [mix(x, 0, .3) + .62, -3.4]); if (i < A.length - 1) P.push([(x + A[i + 1][0]) / 2 * .8, -2.1]) })
  return new THREE.CatmullRomCurve3(P.map(p => new THREE.Vector3(p[0], p[1], 0)), true, 'catmullrom', .35).getPoints(170).map(p => V2(p.x, p.y)) }
const inside = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i].y > y !== P[j].y > y && x < (P[j].x - P[i].x) * (y - P[i].y) / (P[j].y - P[i].y) + P[i].x) c = !c; return c }
export function makeRoot(box, o) {
  const S = stage(box, { ...o, fov: 22 }), { root } = S; S.lim = .62
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0), P = new THREE.Plane(); S.before(() => { P.copy(plane).applyMatrix4(root.matrixWorld) })
  const cap = (pts, c, z, rough = .5) => { const m = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(pts)), new THREE.MeshPhysicalMaterial({ color: c, roughness: rough, clearcoat: .35, clearcoatRoughness: .3, envMapIntensity: .55 })); m.position.z = z; m.receiveShadow = true; return m }
  const body = (pts, c, t, z) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: .02, bevelEnabled: true, bevelThickness: t, bevelSize: t * .42, bevelOffset: -t * .42, bevelSegments: 9, curveSegments: 6 }), m = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ color: c, roughness: .3, clearcoat: .7, clearcoatRoughness: .18, side: THREE.DoubleSide, clippingPlanes: [P] })); m.position.z = z; m.castShadow = true; return m }
  // кость и десна: пластина за зубом
  const slab = (x, y0, y1, d, c, z) => { const s = new THREE.Shape(), k = 2.6; s.moveTo(-x + k, y0); s.lineTo(x - k, y0); s.quadraticCurveTo(x, y0, x, y0 + k); s.lineTo(x, y1 - 1); s.quadraticCurveTo(x, y1, x - 1, y1); s.bezierCurveTo(x * .62, y1, x * .5, y1 + 1.6, 0, y1 + 1.6); s.bezierCurveTo(-x * .5, y1 + 1.6, -x * .62, y1, -x + 1, y1); s.quadraticCurveTo(-x, y1, -x, y1 - 1); s.lineTo(-x, y0 + k); s.quadraticCurveTo(-x, y0, -x + k, y0); const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: .5, bevelSize: .5, bevelSegments: 3, curveSegments: 20 }), new THREE.MeshPhysicalMaterial({ color: c, roughness: .55, clearcoat: .3 })); m.position.z = z - d; m.receiveShadow = m.castShadow = true; return m }
  const bone = slab(13.6, -22.4, -3.4, 9, o.bone || '#f1dcc0', -.8), gum = slab(13.6, -5.4, -1.4, 9.8, '#ea6f77', -.72); root.add(bone, gum)
  { const pr = []; let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647; const im = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 12), new THREE.MeshStandardMaterial({ color: o.pore || '#dcbf98', roughness: .8 }), 150), M = new THREE.Matrix4(); for (let i = 0; i < 150; i++) { const q = .14 + rnd() * .42; M.makeScale(q * (1 + rnd()), q, 1); M.setPosition(-12.8 + rnd() * 25.6, -22 + rnd() * 15.2, -.26); im.setMatrixAt(i, M) } root.add(im) }
  const K = {}, dark = new THREE.MeshPhysicalMaterial({ color: '#4a2f1d', roughness: .7, clearcoat: .2 })
  for (const r of [1, 2, 3]) {
    const G = new THREE.Group(), out = outline(r), lig = cap(outline(r, .55).filter(p => p.y < .4), '#c9535c', -.12), tooth = new THREE.Group(), crown = new THREE.Group()
    const den = cap(out, '#f3dfb0', 0), back1 = body(out, '#f0dfb8', 5, 0), enC = cap(crownOut(r), o.enamel || '#dbe8f2', .05, .22), enB = body(crownOut(r), '#f3f8fc', 5.5, .03), denC = cap(crownIn(r, .74), '#f3dfb0', .1), pu = cap(pulp(r), '#df4b52', .16)
    const cav = new THREE.Mesh(new THREE.BufferGeometry(), dark), rim = new THREE.Mesh(cav.geometry, new THREE.MeshPhysicalMaterial({ color: '#a4713f', roughness: .7 })); cav.position.z = .24; rim.position.z = .2
    crown.add(enC, enB); tooth.add(back1, den, denC, pu, rim, cav, crown); G.add(lig, tooth)
    const apex = ROOTS[r].map(([x, y]) => { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshPhysicalMaterial({ color: '#b3242e', roughness: .4, clearcoat: .6 })); m.position.set(x, y - .9, -.05); m.scale.setScalar(.001); G.add(m); return m })
    G.visible = false; root.add(G); const edge = crownOut(r), { top, neck, h } = CR[r]
    // полость растёт от боковой ямки к нерву
    const sx = r === 1 ? 4.1 : r === 2 ? 2.2 : 2.9, sy = r === 1 ? 7.6 : r === 2 ? 9.6 : 8.7, ex = neck * .18, ey = h * .46
    K[r] = { G, tooth, crown, lig, pu, apex, d: 0, up: 0, lift: 0, fade: 0, ap: 0, h, pose() {
      const d = this.d; tooth.position.y = this.up; crown.position.y = this.lift; crown.position.z = this.lift * .25; tooth.visible = lig.visible = this.fade < .5
      cav.visible = rim.visible = d > .02; if (d > .02) { const cx = mix(sx, ex, min(1, d) * .62), cy = mix(sy, ey, min(1, d) * .62), A = []; const L = hypot(sx - ex, sy - ey) * d, ang = Math.atan2(sy - ey, sx - ex); for (let i = 0; i < 64; i++) { const a = i / 64 * 2 * PI, wob = 1 + .07 * sin(a * 3 + 1) + .03 * sin(a * 5), ra = (.5 + L * .56) * wob, rb = (.6 + 1.35 * min(1.6, d)) * wob; let x = cx + ra * cos(a) * cos(ang) - rb * sin(a) * sin(ang), y = cy + ra * cos(a) * sin(ang) + rb * sin(a) * cos(ang); if (!inside(edge, x, y)) { let lo = 0, hi = 1; const mx = mix(cx, 0, .1), my = min(cy, h * .7); for (let k = 0; k < 14; k++) { const m = (lo + hi) / 2; inside(edge, mix(mx, x, m), mix(my, y, m)) ? lo = m : hi = m } x = mix(mx, x, lo * .995); y = mix(my, y, lo * .995) } A.push(V2(x, y)) } cav.geometry.dispose(); cav.geometry = new THREE.ShapeGeometry(new THREE.Shape(A)); rim.geometry.dispose(); const mx = A.reduce((s, p) => s + p.x, 0) / 64, my = A.reduce((s, p) => s + p.y, 0) / 64; rim.geometry = new THREE.ShapeGeometry(new THREE.Shape(A.map(p => { const l = hypot(p.x - mx, p.y - my) || 1, x = p.x + (p.x - mx) / l * .42, y = p.y + (p.y - my) / l * .42; return inside(edge, x, y) ? V2(x, y) : p }))) }
      apex.forEach(m => m.scale.setScalar(max(.001, 2.3 * this.ap))) } }
    K[r].pose()
  }
  const scr = new THREE.Mesh(screwGeo(), titanM()), cr = new THREE.Mesh(toothGeo([13, 11, 10, 'm']), enamelM()), IG = new THREE.Group(); scr.scale.setScalar(1.35); cr.castShadow = scr.castShadow = true; IG.add(scr, cr); root.add(IG)
  const im = { s: 0, pose() { IG.visible = this.s > .02; scr.position.set(0, mix(20, -3.4, this.s), 1.6); scr.rotation.y = (1 - this.s) * 10; cr.position.set(0, mix(34, 3.2, this.s), 1.6) } }; im.pose()
  root.position.y = 2
  S.fit = a => { const D = max(106, 88 / a); S.cam.position.set(D * .1, D * .07, D); S.cam.lookAt(0, 0, 0) }
  // глубина, воспаление нерва, очаг у корня, подъём зуба, снятая коронка, зуба нет
  const LOOK = { chisto: [0, 0, 0, 0, 0, 0], pyatno: [.13, 0, 0, 0, 0, 0], poverh: [.26, 0, 0, 0, 0, 0], karies: [.45, 0, 0, 0, 0, 0], sredn: [.48, 0, 0, 0, 0, 0], glub: [.8, 0, 0, 0, 0, 0], razr: [1.45, 0, 0, 0, 0, 0], pulpit: [1.12, 1, 0, 0, 0, 0], periodontit: [1.2, 1, 1, 0, 0, 0], udal: [.9, 0, 0, 7, 0, 0], koronka: [0, 0, 0, 0, 3.6, 0], net: [0, 0, 0, 24, 0, 1] }
  let cur = 0, tags = true
  return { ...S.api,
    show(st, p) { const L = LOOK[p.look || p.id] || LOOK.chisto; tags = !(L[3] || L[4] || L[5]); if (cur !== st.r) { if (cur) K[cur].G.visible = false; const k = K[st.r], q = cur && K[cur]; if (q) { for (const n of ['d', 'up', 'lift', 'ap', 'fade']) k[n] = q[n]; k.pose() } cur = st.r } const k = K[cur]; k.G.visible = true
      to(S, k, 'd', L[0], 620); to(S, k, 'ap', L[2], 620, back); to(S, k, 'up', L[3], 640, L[5] ? ease : back); to(S, k, 'lift', L[4], 560, back); to(S, k, 'fade', L[5], 420); to(S, im, 's', L[5], 900, ease, L[5] ? 160 : 0); paint(S, k.pu.material, L[1] ? '#c40f1f' : '#e0787c'); S.kick() },
    spots() { const k = K[cur || 1], f = (x, y) => { const a = S.at(k.G, x, y, 1); return [a[0], a[1], 0, 0, tags, S.at(k.G, 10.6, y, 1)[0]] }; return (o.points || []).map(([n]) => n === 'em' ? f(CR[cur || 1].w * .86, k.h * .8) : n === 'de' ? f(CR[cur || 1].neck * .72, k.h * .44) : n === 'ne' ? f(0, k.h * .1) : f(ROOTS[cur || 1][ROOTS[cur || 1].length - 1][0], ROOTS[cur || 1][ROOTS[cur || 1].length - 1][1] - .9)) } }
}

/* ---------- имплантат по частям ---------- */
export function makeImplant(box, o) {
  const S = stage(box, { ...o, fov: 22 }), { root } = S; S.lim = 1.1; const g = new THREE.Group(); root.add(g)
  const half = (R0, y0, y1, c, rough) => { const m = new THREE.MeshPhysicalMaterial({ color: c, roughness: rough, clearcoat: .35, side: THREE.DoubleSide }), q = new THREE.Group(), h = y1 - y0, a = new THREE.Mesh(new THREE.CylinderGeometry(R0, R0, h, 64, 1, false, PI / 2, PI), m); a.position.y = (y0 + y1) / 2; const f = new THREE.Mesh(new THREE.PlaneGeometry(R0 * 2, h), m); f.position.set(0, (y0 + y1) / 2, 0); a.castShadow = a.receiveShadow = f.receiveShadow = true; q.add(a, f); return q }
  g.add(half(13.5, -22, -3, o.bone || '#f2dfc6', .6), half(13.8, -3, .6, '#ea6f77', .4))
  { let s = 11; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647, im = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 12), new THREE.MeshStandardMaterial({ color: o.pore || '#dcc09c', roughness: .8 }), 130), M = new THREE.Matrix4(); for (let i = 0; i < 130; i++) { const q = .14 + rnd() * .44; M.makeScale(q * (1 + rnd()), q, 1); M.setPosition(-12.9 + rnd() * 25.8, -21.5 + rnd() * 17.6, .06); im.setMatrixAt(i, M) } g.add(im) }
  const lathe = p => new THREE.LatheGeometry(p.map(q => V2(...q)), 64), th = [[0, -17], [1.5, -16.8], [2.1, -16]]; for (let i = 0; i <= 90; i++) { const y = mix(-15.8, -1.6, i / 90), r = mix(2.25, 3.5, min(1, i / 55)); th.push([r + [0, .62, .62, 0, 0][i % 5], y]) } th.push([3.7, -1.2], [3.8, .2], [2.6, .3], [2.4, -2], [0, -2])
  const scr = new THREE.Mesh(lathe(th), titanM()), ab = new THREE.Mesh(lathe([[0, -2], [1.7, -2], [1.9, .3], [3.3, .5], [4.1, 2.1], [4, 2.6], [3.1, 3], [2.4, 7.4], [2, 7.9], [0, 7.9]]), new THREE.MeshStandardMaterial({ color: o.gold || '#d9b45a', metalness: .9, roughness: .26, envMapIntensity: 1.4 })), cr = new THREE.Mesh(toothGeo([13.6, 12.6, 10.6, 'm']), enamelM())
  cr.position.y = 2.6; const parts = { impl: { m: scr, y: 23, b: 0, k: 1 }, abut: { m: ab, y: 7.5, b: 0, k: 1 }, kor: { m: cr, y: 7.5, b: 2.6, k: 1 } }
  for (const k in parts) { const p = parts[k], w = new THREE.Group(); p.m.castShadow = true; p.m.receiveShadow = true; w.add(p.m); g.add(w); p.w = w; p.pose = () => { p.m.position.y = p.b + p.y * (1 - p.k) * (k === 'impl' ? 1 : 1); p.m.rotation.y = k === 'impl' ? (1 - p.k) * 9 : 0 } }
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.ShadowMaterial({ color: o.shade || '#223', opacity: .16 })); floor.rotation.x = -PI / 2; floor.position.y = -22; floor.receiveShadow = true; root.add(floor)
  root.position.y = 0
  S.fit = a => { const D = max(118, 104 / a); S.cam.position.set(D * .3, D * .3, D * .93); S.cam.lookAt(0, -.5, 0) }
  return { ...S.api,
    // on: какие части стоят на месте; tone: оттенок коронки
    show(st, p) { const on = p.on || st.on; const W = { impl: 1, abut: 1, kor: 1 }; for (const k in parts) W[k] = on[k] === undefined ? (k === 'abut' ? (on.kor ? 1 : 0) : 0) : on[k] ? 1 : 0; const liftA = !W.impl ? 0 : 0; for (const k in parts) to(S, parts[k], 'k', W[k], 760, W[k] ? ease : back, k === 'kor' && W.kor ? 220 : 0); paint(S, cr.material, p.tone || '#ffffff'); S.kick() },
    spots() { return ['impl', 'kor'].map(k => { const p = parts[k], a = S.at(p.m, k === 'impl' ? -3.4 : -5.6, k === 'impl' ? -9 : 5, 2); return [a[0], a[1], k, 0, true, S.at(g, -15.5, 0, 0)[0], -1] }) } }
}
