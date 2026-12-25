// Копия ../общее/zuby.js с экспортом деталей для sceny.js
// Зубной ряд: 14 зубов без зубов мудрости. Нажатый зуб уходит, на его месте встаёт имплантат с коронкой.
import * as THREE from './vendor/three.min.js'
const { sin, cos, abs, pow, PI, max, min, hypot, sign } = Math
const mix = (a, b, t) => a + (b - a) * t, sm = (a, b, x) => { x = min(1, max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x) }
// от середины к краю: ширина, глубина, высота, тип
export const SIZES = {
  top: [[8.8, 6.4, 9.6, 'i'], [7.3, 6, 8.8, 'i'], [7.8, 7.8, 9.8, 'c'], [7.4, 9, 8.2, 'p'], [7.2, 9, 7.8, 'p'], [10.2, 10.8, 7.4, 'm'], [9.6, 10.6, 7, 'm']],
  low: [[6.6, 5.8, 8.6, 'i'], [6.9, 6, 8.6, 'i'], [7.4, 7.6, 9.8, 'c'], [7.4, 8.2, 8.4, 'p'], [7.5, 8.6, 8, 'p'], [11, 10.2, 7.4, 'm'], [10.6, 10, 7, 'm']]
}
export function toothGeo([w, d, h, t]) {
  const R = 26, N = 40, m = { i: 4, c: 2.6, p: 2.9, m: 3.4 }[t], n = { i: 2.7, c: 2.2, p: 2.4, m: 3.1 }[t], pos = [], idx = []
  const cusps = t === 'm' ? [[-.42, -.42], [.42, -.42], [-.42, .42], [.42, .42]] : t === 'p' ? [[0, -.45], [0, .5]] : []
  for (let r = 0; r <= R; r++) {
    const f = r / R * PI / 2, rad = r === R ? 0 : pow(cos(f), 2 / m), y = pow(sin(f), 2 / m), neck = mix(.8, 1, sm(0, .5, y))
    for (let k = 0; k < N; k++) {
      const a = k / N * 2 * PI, u = sign(cos(a)) * pow(abs(cos(a)), 2 / n) * rad, v = sign(sin(a)) * pow(abs(sin(a)), 2 / n) * rad
      let x = u * neck, z = v * neck, Y = y * h
      if (t === 'i') { z = z * mix(1, .34, pow(y, 1.2)) + mix(0, .22, y) * .5; x *= mix(.92, 1.04, y) }
      if (t === 'c') { z *= mix(1, .5, pow(y, 1.4)); x *= mix(1, .72, pow(y, 3)); Y += h * .1 * max(0, 1 - hypot(u, v) * 1.6) }
      if (cusps.length) { const T = sm(.72, 1, y); let c = 0; for (const [cx, cz] of cusps) c += Math.exp(-((u - cx) ** 2 + (v - cz) ** 2) / (t === 'm' ? .075 : .1)); const groove = Math.exp(-(v * v) / .012) * .5 + (t === 'm' ? Math.exp(-(u * u) / .012) * .5 : 0); Y += T * h * (.17 * c - .13 * groove * (1 - hypot(u, v) * .7) - .05) }
      pos.push(x * w / 2, Y, z * d / 2)
    }
  }
  for (let r = 0; r < R; r++) for (let k = 0; k < N; k++) { const a = r * N + k, b = r * N + (k + 1) % N, c = a + N, e = b + N; idx.push(a, c, b, b, c, e) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g
}
// дуга: x вбок, z к зрителю; зубы ставим по длине
const AX = 25.5, AZ = 40, curve = t => [AX * sin(t) * (1 + .1 * sin(t) ** 2), AZ * cos(t) - 20]
const LUT = (() => { const L = [[0, 0]]; let s = 0, p = curve(0); for (let i = 1; i <= 900; i++) { const t = i / 900 * 2.1, q = curve(t); s += hypot(q[0] - p[0], q[1] - p[1]); L.push([s, t]); p = q } return L })()
const atLen = s => { const a = abs(s); let i = LUT.findIndex(l => l[0] >= a); if (i < 1) i = 1; const [s0, t0] = LUT[i - 1], [s1, t1] = LUT[i]; return sign(s || 1) * mix(t0, t1, (a - s0) / (s1 - s0)) }
export const frame = s => { const t = atLen(s), p = curve(t), q = curve(t + .001), dx = q[0] - p[0], dz = q[1] - p[1]; return { x: p[0], z: p[1], a: Math.atan2(-dz, dx) } }
export function places(jaw) { const S = SIZES[jaw], P = []; let s = 0; S.forEach(z => { P.push(s + z[0] / 2); s += z[0] * .985 }); return { end: s, list: [...P.map((c, i) => ({ s: -c, i })).reverse(), ...P.map((c, i) => ({ s: c, i }))] } }
export function gumGeo(jaw, deep = 26) {
  const { end, list } = places(jaw), A = 260, K = 36, pos = [], idx = [], E = end + 3.2
  for (let j = 0; j <= A; j++) {
    const s = mix(-E, E, j / A), f = frame(s), e = min(1, (E - abs(s)) / 4.5), cap = Math.sqrt(max(0, 1 - (1 - e) ** 2)); let near = list[0]; for (const p of list) if (abs(p.s - s) < abs(near.s - s)) near = p
    const z = SIZES[jaw][near.i], off = min(1, abs(s - near.s) / (z[0] / 2)), out = abs(s) / end, half = mix(5.6, 7.6, sm(.15, .7, out)), papilla = 2.1 * pow(off, 3) - .2
    for (let k = 0; k <= K; k++) {
      const a = mix(-.12, 1.12, k / K) * PI, c = cos(a), q = sin(a), bulge = 1 + .05 * (1 - off) * max(0, q)
      const u = sign(c) * pow(abs(c), .72) * half * bulge * cap, y = q > 0 ? pow(q, .62) * (3.1 + papilla) * mix(.35, 1, cap) - .6 : q * deep * cap - .6
      pos.push(f.x + u * sin(f.a), y, f.z + u * cos(f.a))
    }
  }
  for (let j = 0; j < A; j++) for (let k = 0; k < K; k++) { const a = j * (K + 1) + k, b = a + 1, c = a + K + 1, d = c + 1; idx.push(a, b, c, b, d, c) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g
}
export function screwGeo() { const p = [[0, -9], [1, -8.8]]; for (let i = 0; i <= 44; i++) { const y = mix(-8.4, 2.4, i / 44), r = mix(1.35, 2.25, sm(0, .6, i / 44)); p.push([r + (i % 4 < 2 ? .42 : 0), y]) } p.push([2.5, 2.8], [2.5, 3.6], [1.9, 3.8], [1.65, 6.6], [1.35, 7], [0, 7]); return new THREE.LatheGeometry(p.map(q => new THREE.Vector2(...q)), 32) }
export const ease = x => 1 - pow(1 - x, 3), back = x => 1 + 2.2 * pow(x - 1, 3) + 1.2 * pow(x - 1, 2)

export function makeArch(box, { calm = false, env = '#ecd9d6', shade = '#7a1f2e', mark = '#ffcf5c' } = {}) {
  const cv = document.createElement('canvas'), R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'low-power' })
  cv.setAttribute('aria-hidden', 'true'); box.prepend(cv); R.toneMapping = THREE.NeutralToneMapping || THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, 10, 600), root = new THREE.Group(); sc.add(root)
  { // мягкий студийный свет для бликов
    const e = new THREE.Scene(), add = (c, i, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); e.add(m) }
    e.background = new THREE.Color(env).multiplyScalar(.8); add('#ffffff', 5, 60, 34, -10, 60, 20); add('#fff1e6', 3, 20, 60, -70, 25, 25); add('#ffffff', 2.2, 24, 50, 70, 20, 30); add('#ffe3dc', .8, 200, 200, 0, -60, 0)
    const g = new THREE.PMREMGenerator(R); sc.environment = g.fromScene(e, .03).texture; g.dispose()
  }
  const sun = new THREE.DirectionalLight('#fff4ea', 1.5); sun.position.set(-38, 80, 46); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -48, right: 48, top: 48, bottom: -48, near: 10, far: 200 }); sun.shadow.radius = 7; sun.shadow.normalBias = .5; sc.add(sun)
  const enamel = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: .3, clearcoat: .7, clearcoatRoughness: .16, envMapIntensity: 1.02 })
  const gumM = new THREE.MeshPhysicalMaterial({ color: '#ec6a72', roughness: .42, clearcoat: .55, clearcoatRoughness: .28, envMapIntensity: .75, side: THREE.DoubleSide })
  const titan = new THREE.MeshStandardMaterial({ color: '#d6d2e2', metalness: .92, roughness: .28, envMapIntensity: 1.5 })
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.ShadowMaterial({ color: shade, opacity: .2 })); floor.rotation.x = -PI / 2; floor.position.y = -9; floor.receiveShadow = true; root.add(floor)
  const sg = screwGeo(), jaws = {}
  for (const j of ['top', 'low']) {
    const G = new THREE.Group(), geos = SIZES[j].map(toothGeo), { list } = places(j), T = []; const gum = new THREE.Mesh(gumGeo(j), gumM); gum.castShadow = gum.receiveShadow = true; G.add(gum)
    list.forEach((p, n) => { const f = frame(p.s), g = new THREE.Group(); g.position.set(f.x, 1.2, f.z); g.rotation.y = f.a; const c = new THREE.Mesh(geos[p.i], enamel.clone()), s = new THREE.Mesh(sg, titan); c.castShadow = c.receiveShadow = s.castShadow = true; s.visible = false; if (p.s < 0) c.scale.x = 1; g.add(c, s); G.add(g); T.push({ g, c, s, h: SIZES[j][p.i][2], k: 0, to: 0, sk: 0, sto: 0 }) })
    G.visible = false; root.add(G); jaws[j] = { G, T }
  }
  const WHITE = new THREE.Color('#ffffff'), MARK = new THREE.Color(mark)
  let jaw = 'top', yaw = 0, need = true, anim = [], W = 0, H = 0, raf = 0, mode = 'one', onFrame = () => {}
  const draw = () => { root.rotation.y = yaw; R.render(sc, cam); onFrame() }
  const tick = now => { raf = 0; anim = anim.filter(a => { const x = min(1, max(0, (now - a.t0) / a.ms)); a.f(x); return x < 1 }); draw(); if (anim.length) kick() }
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick) }
  const run = (f, ms, delay = 0) => { if (calm) { f(1); kick(); return } anim.push({ f, ms, t0: performance.now() + delay }); kick() }
  // k: 0 свой зуб, 1 коронка поднята над имплантатом; sk: винт на месте
  const pose = t => { t.c.position.y = t.k * 9.2; const s = t.sk; t.s.visible = s > .001; t.s.position.y = mix(22, 1.4, s); t.s.rotation.y = (1 - s) * 9; t.s.scale.setScalar(min(1, s * 4)) }
  const go = (t, k, s, delay = 0) => { if (t.to !== k) { const a = t.k; t.to = k; run(x => { if (t.to === k) { t.k = mix(a, k, k ? back(x) : ease(x)); pose(t) } }, 520, delay) } if (t.sto !== s) { const b = t.sk; t.sto = s; run(x => { if (t.sto === s) { t.sk = mix(b, s, ease(x)); pose(t) } }, s ? 680 : 320, delay + (s ? 90 : 0)) } }
  const v = new THREE.Vector3()
  const api = {
    // один выбранный зуб: k подъём, s имплантат, paint красить ли в цвет отметки
    show(name, i, k, s, paint, post) {
      if (name !== jaw) { jaws[jaw].G.visible = false; jaw = name } jaws[jaw].G.visible = true
      jaws[jaw].T.forEach((t, n) => { const on = n === i && !post; if (post) go(t, 1.15, post.includes(n) ? 1 : 0, abs(n - 6.5) * 16); else go(t, on ? k : 0, on ? s : 0); const a = t.c.material.color.clone(), z = on && paint ? MARK : WHITE; if (!a.equals(z)) run(x => t.c.material.color.lerpColors(a, z, ease(x)), 320) }); kick()
    },
    size() { W = box.clientWidth; H = box.clientHeight; if (!W || !H) return; R.setPixelRatio(min(2, devicePixelRatio || 1)); R.setSize(W, H, false); const a = W / H; cam.aspect = a; const D = max(141, 182 / a); cam.position.set(0, D * .74, D * .68 + 1); cam.lookAt(0, 1.2, 1.2); cam.updateProjectionMatrix(); draw() },
    spots() { return jaws[jaw].T.map(t => { v.set(0, t.h * .55 + t.k * 9.2, 0); t.g.localToWorld(v); v.project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H] }) },
    turn(d) { yaw = max(-.6, min(.6, yaw + d)); kick() }, get yaw() { return yaw },
    intro() { if (calm) return; run(x => { yaw = -.42 * (1 - ease(x)) }, 1100) },
    onFrame(f) { onFrame = f }, kick
  }
  root.updateMatrixWorld(); return api
}
