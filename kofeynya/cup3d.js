// Стакан в 3D и жидкость с отдельной физикой. Единица длины: 1000 px исходного фото, центр стакана в нуле.
import * as T from './vendor/three.min.js'
const Y = px => (800 - px) / 1000, TAU = Math.PI * 2
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t
const smooth = v => { v = clamp(v); return v * v * (3 - 2 * v) }
const col = h => new T.Color().setStyle(h, T.LinearSRGBColorSpace) // цвета берём как есть, без пересчёта

// Свет студии: высокое окно слева, узкая полоса справа, мягкий верх
const STUDIO = `
uniform vec3 glow;
vec3 studio(vec3 r){
  float a = smoothstep(.16, .0, abs(r.x + .62) - .10) * smoothstep(-.55, -.25, r.y) * smoothstep(.95, .6, r.y) * step(0., r.z + .35);
  float bar = smoothstep(.05, .0, abs(r.x - .74) - .03) * smoothstep(-.7, -.4, r.y) * smoothstep(.9, .6, r.y);
  float top = smoothstep(.62, .95, r.y);
  return vec3(1., .98, .94) * (a * 1.05 + bar * .8 + top * .75) + mix(vec3(.75), glow, .5) * (.05 + .13 * smoothstep(-.6, .5, r.y)); }`
const VERT = `varying vec3 n, p; varying vec2 u; void main(){ u = uv; n = normalize(normalMatrix * normal); vec4 q = modelViewMatrix * vec4(position, 1.); p = q.xyz; gl_Position = projectionMatrix * q; }`

function lathe(points, seg = 96) { return new T.LatheGeometry(points.map(([y, r]) => new T.Vector2(r / 1000, Y(y))), seg) }
// Тело вращения с развёрткой: u=0.5 смотрит на зрителя, сзади картинка зеркальна, поэтому шва нет
function wrap(radius, y0, y1, rows, seg = 144) {
  const pos = [], uv = [], idx = []
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= seg; i++) {
    const v = j / rows, f = i / seg * TAU - Math.PI, y = mix(y0, y1, v), r = radius(y, f) / 1000
    pos.push(Math.sin(f) * r, Y(y), Math.cos(f) * r); uv.push(f / Math.PI + .5, 1 - v)
    if (j < rows && i < seg) { const a = j * (seg + 1) + i, b = a + seg + 1; idx.push(a, b, a + 1, b, b + 1, a + 1) }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g
}
const CREAM = [[335, 3], [345, 12], [360, 27], [400, 82], [440, 133], [480, 171], [520, 197], [560, 214], [600, 222], [655, 222]]
const creamR = y => { for (let i = 1; i < CREAM.length; i++) if (y <= CREAM[i][0]) { const [a, b] = CREAM[i - 1], [c, d] = CREAM[i]; return mix(b, d, (y - a) / (c - a)) } return 222 }
const bodyR = y => 229 - (y - 655) * .0944

function sticker() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d')
  x.fillStyle = '#231628'; x.beginPath(); x.arc(256, 256, 254, 0, TAU); x.fill()
  x.translate(262, 254); x.scale(6.9, 6.9); x.rotate(-12 * Math.PI / 180); x.translate(-28, -26); x.fillStyle = '#FBF0DC'
  for (const d of ['M5 6h35v4c17-6 15 14-2 12Q34 29 22 29T5 6m35 8-1 5q13-3 1-5', 'M6 22q16 22 35 3c17-5 15 14-3 12C30 52 6 46 6 22m35 7-1 5q13-4 1-5']) x.fill(new Path2D(d), 'evenodd')
  const t = new T.CanvasTexture(c); t.anisotropy = 8; return t
}

// ---------- Жидкость: частицы с давлением, сцеплением и вязкостью ----------
const PATH = 220, LIFE = 30
function makeFluid(max, HK) {
  const GAP = .44 * HK, LA = .074, LB = .0135, NX = Math.ceil(3.6 / HK), NY = Math.ceil(2.9 / HK), NZ = Math.ceil(1.8 / HK), grid = new Int32Array(NX * NY * NZ)
  const P = new Float32Array(max * 3), V = new Float32Array(max * 3), O = new Float32Array(max * 3), S = new Float32Array(max), R = new Float32Array(max), tone = new Float32Array(max), slot = new Uint8Array(max), side = new Int8Array(max), ua = new Float32Array(max), ub = new Float32Array(max), rnd = new Float32Array(max), age = new Float32Array(max)
  let n = 0, debt = 0
  // Траектория: из-за стакана понизу, перед стаканом под наклейкой, вверх за крышку и наружу
  const curve = new T.CatmullRomCurve3([[.02, -.56, -.27], [-.30, -.56, -.16], [-.33, -.53, .12], [-.05, -.48, .33], [.31, -.34, .22], [.40, -.12, -.05], [.20, .10, -.36], [-.18, .22, -.36], [-.38, .28, -.13], [-.50, .33, .01], [-.585, .41, .06], [-.60, .495, .05]].map(a => new T.Vector3(...a)))
  const pts = curve.getSpacedPoints(PATH), len = curve.getLength(), step = len / PATH, tan = [], na = [], nb = []
  for (let i = 0; i <= PATH; i++) {
    const t = pts[Math.min(PATH, i + 1)].clone().sub(pts[Math.max(0, i - 1)]).normalize(), out = new T.Vector3(pts[i].x, 0, pts[i].z).normalize(), up = new T.Vector3().crossVectors(t, out).normalize(), o2 = new T.Vector3().crossVectors(up, t)
    const w = i / PATH * 4.2 + .4, a = up.clone().multiplyScalar(Math.cos(w)).addScaledVector(o2, Math.sin(w)); tan.push(t); na.push(a); nb.push(new T.Vector3().crossVectors(t, a)) // лента медленно перекручивается
  }
  const next = new Int32Array(max), rho = new Float32Array(max), rho2 = new Float32Array(max)
  const cell = (v, o, m) => { v = (v + o) / HK | 0; return v < 1 ? 1 : v > m - 2 ? m - 2 : v }
  const wide = (s, t) => .95 + .24 * Math.sin(s * 3.1 - t * .9) + .16 * Math.sin(s * 6.3 - t * 1.4 + 1.3)
  const kill = i => { n--; if (i !== n) { for (let k = 0; k < 3; k++) { P[i * 3 + k] = P[n * 3 + k]; V[i * 3 + k] = V[n * 3 + k] } S[i] = S[n]; R[i] = R[n]; tone[i] = tone[n]; slot[i] = slot[n]; side[i] = side[n]; rnd[i] = rnd[n]; age[i] = age[n]; ua[i] = ua[n]; ub[i] = ub[n] } }
  const loose = (i, life) => { S[i] = 1; age[i] = Math.max(age[i], LIFE - life) } // оторвалась: живёт ещё life секунд и тает
  function spawn(s, st, t) {
    if (n >= max) return
    const i = n++, f = Math.random() * TAU, q = Math.sqrt(Math.random()), w = wide(0, t), a = (ua[i] = Math.cos(f) * q) * LA * w, b = (ub[i] = Math.sin(f) * q) * LB
    P[i * 3] = s.sd * (pts[0].x + na[0].x * a + nb[0].x * b) + st.x; P[i * 3 + 1] = pts[0].y + na[0].y * a + nb[0].y * b + st.y; P[i * 3 + 2] = pts[0].z + na[0].z * a + nb[0].z * b
    for (let c = 0; c < 3; c++) V[i * 3 + c] = tan[0].getComponent(c) * s.speed * (c ? 1 : s.sd)
    S[i] = 0; R[i] = .92 + Math.random() ** 4 * .7; tone[i] = clamp((Math.cos(f) * q - .62 + st.share + .16 * Math.sin(t * .7)) * 2.4 + .5); slot[i] = s.slot; side[i] = s.sd; rnd[i] = Math.random(); age[i] = 0
  }
  return { P, V, R, ua, tone,  slot, age, count: () => n, carry(sl, dx, dy) { for (let i = 0; i < n; i++) if (slot[i] === sl) { const k = S[i] < 1 ? 1 : .8; P[i * 3] += dx * k; P[i * 3 + 1] += dy * k } }, clear(sl) { for (let i = n - 1; i >= 0; i--) if (slot[i] === sl) kill(i) },
    step(dt, st, t) {
      st.run = (st.run || 0) + st.speed * dt
      if (st.flow > 0) { debt += st.speed * dt * Math.PI * LA * LB / GAP ** 3 * st.flow * wide(0, t); while (debt >= 1) { debt--; spawn(st, st, t) } }
      const r2 = HK * HK
      for (let i = 0; i < n; i++) {
        const a = i * 3, sd = side[i], mine = slot[i] === st.slot, x = (P[a] - st.x) * sd, y = P[a + 1] - st.y, z = P[a + 2]; age[i] += dt
        let j = S[i] * PATH | 0, best = 9, bj = j; if (S[i] < 1) for (let k = Math.max(0, j - 3); k <= Math.min(PATH, j + 9); k++) { const q = pts[k], d = (q.x - x) ** 2 + (q.y - y) ** 2 + (q.z - z) ** 2; if (d < best) { best = d; bj = k } }
        if (S[i] < 1) { S[i] = bj / PATH; if (bj >= PATH - 1 || best > .07) loose(i, .5); else if (S[i] > .74 + .26 * Math.sqrt(rnd[i])) loose(i, rnd[i] * 97 % 1 < .06 ? 1.6 : .35) } // к концу струя редеет и сходит на нет
        const hold = mine && S[i] < 1 ? st.flow : 0
        if (hold > 0) {
          const c = pts[bj], u = tan[bj], A = na[bj], B = nb[bj], ox = x - c.x, oy = y - c.y, oz = z - c.z, L = bj / PATH * len, sp = st.speed * (.94 + .12 * rnd[i]), up = Math.max(0, S[i] - .6) / .4
          // Плёнка: гребни и пальцы едут вместе с потоком, наверху она раскрывается и рвётся
          const m = L - st.run, one = ua[i] > 0, w = wide(L, t) * (1 + up * .75) * (1 - .82 * smooth((S[i] - .74) / .26)), tooth = Math.max(0, Math.sin(m * (one ? 13 : 9.5) + (one ? 0 : 2) + 1.2 * Math.sin(m * 4.1))) ** 3
          const ta = ua[i] * LA * w * (1 + tooth * (1. + up * .7) * Math.abs(ua[i])), tb = ub[i] * LB * (1.2 - up * .5) + (ua[i] * ua[i] * .055 - .02) * Math.sin(m * 7 + t * .5)
          const pa = ta - (ox * A.x + oy * A.y + oz * A.z), pb = tb - (ox * B.x + oy * B.y + oz * B.z), k = 1 - Math.exp(-dt * (9 + st.speed * 22) * hold), g = 3.4 + st.speed * 5
          if (S[i] > .12 && tooth > .55 && Math.abs(ua[i]) > .82 && Math.random() < dt * (.35 + up * 2.5)) { const f = Math.sign(ua[i]) * (.12 + rnd[i] * .34); loose(i, .9 + rnd[i]); V[a] += A.x * f * sd; V[a + 1] += A.y * f + .12; V[a + 2] += A.z * f }
          else { V[a] += ((u.x * sp + (A.x * pa + B.x * pb) * g) * sd - V[a]) * k; V[a + 1] += (u.y * sp + (A.y * pa + B.y * pb) * g - V[a + 1]) * k; V[a + 2] += (u.z * sp + (A.z * pa + B.z * pb) * g - V[a + 2]) * k }
        }
        // Живое волнение и тяжесть. Гравитация ослаблена: съёмка «замедленная»
        const e = .10 * dt; V[a] += Math.sin(y * 9 + t * .8 + z * 5) * e; V[a + 1] += Math.sin(x * 8 - t * .7) * e - .10 * (1 - hold) * dt; V[a + 2] += Math.sin(x * 7 + y * 6 + t * .6) * e
        if (hold === 0) { const drag = Math.exp(-dt * 1.1); V[a] *= drag; V[a + 2] *= drag }
        if (st.push) { const dx = P[a] - st.mx, dy = P[a + 1] - st.my, d = dx * dx + dy * dy; if (d < .05) { const g = (1 - d / .05) * dt * 7; V[a] += st.mvx * g; V[a + 1] += st.mvy * g } }
        for (let c = 0; c < 3; c++) { O[a + c] = P[a + c]; P[a + c] += V[a + c] * dt }
      }
      // Соседи по сетке
      grid.fill(-1)
      for (let i = 0; i < n; i++) { const a = i * 3, k = (cell(P[a + 2], .9, NZ) * NY + cell(P[a + 1], 1.4, NY)) * NX + cell(P[a], 1.8, NX); next[i] = grid[k]; grid[k] = i; rho[i] = rho2[i] = 0 }
      const pairs = this.pairs ||= new Int32Array(max * 90), dist = this.dist ||= new Float32Array(max * 45), cap = max * 45; let m = 0
      for (let i = 0; i < n; i++) {
        const a = i * 3, px = P[a], py = P[a + 1], pz = P[a + 2], cx = cell(px, 1.8, NX), cy = cell(py, 1.4, NY), cz = cell(pz, .9, NZ)
        for (let gz = -1; gz <= 1; gz++) for (let gy = -1; gy <= 1; gy++) for (let gx = -1; gx <= 1; gx++)
          for (let j = grid[((cz + gz) * NY + cy + gy) * NX + cx + gx]; j >= 0; j = next[j]) if (j < i && m < cap) {
            const b = j * 3, dx = P[b] - px, dy = P[b + 1] - py, dz = P[b + 2] - pz, d2 = dx * dx + dy * dy + dz * dz; if (d2 >= r2) continue
            const d = Math.sqrt(d2) || 1e-5, q = 1 - d / HK; pairs[m * 2] = i; pairs[m * 2 + 1] = j; dist[m++] = d; rho[i] += q * q; rho[j] += q * q; rho2[i] += q * q * q; rho2[j] += q * q * q
          }
      }
      const visc = 1 - Math.exp(-dt * 4)
      for (let k = 0; k < m; k++) {
        const i = pairs[k * 2], j = pairs[k * 2 + 1], a = i * 3, b = j * 3, d = dist[k], q = 1 - d / HK
        const f = clamp(((rho[i] + rho[j]) * .5 - 1.9) * .007 * q + (rho2[i] + rho2[j]) * .5 * .030 * q * q, -.02, .05) * HK / d
        for (let c = 0; c < 3; c++) { const e = (P[b + c] - P[a + c]) * f; P[a + c] -= e; P[b + c] += e; const v = (V[b + c] - V[a + c]) * q * visc * .5; P[a + c] += v * dt; P[b + c] -= v * dt }
      }
      for (let i = n - 1; i >= 0; i--) {
        const a = i * 3, x = P[a] - st.x, y = P[a + 1] - st.y, z = P[a + 2], r = Math.hypot(x, z)
        if (y < .16 && y > -.74 && slot[i] === st.slot) { const w = bodyR(800 - y * 1000) / 1000 + .028; if (r < w) { P[a] += x / r * (w - r); P[a + 2] += z / r * (w - r) } } // о стенку стакана
        for (let c = 0; c < 3; c++) V[a + c] = clamp((P[a + c] - O[a + c]) / dt, -4, 4)
        if (P[a + 1] < -1.35 || age[i] > LIFE || Math.abs(P[a]) > 1.75) kill(i)
      }
    } }
}

export async function make(canvas, menu, version) {
  const r = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
  r.outputColorSpace = T.LinearSRGBColorSpace; r.setClearColor(0, 0); r.autoClear = false
  if (!r.extensions.get('EXT_color_buffer_float') && !r.extensions.get('EXT_color_buffer_half_float')) throw Error('нет полуточных буферов')
  const small = Math.min(innerWidth, innerHeight) < 600, MAX = small ? 3200 : 9000, HK = small ? .040 : .029
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(20, 1, .1, 40), DIST = 5.2; cam.position.z = DIST
  const mat = (o, frag, u = {}) => new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: STUDIO + frag, uniforms: { glow: { value: new T.Vector3(1, 1, 1) }, ...u }, ...o })
  const G = {
    body: wrap(y => bodyR(y) - 6, 655, 1492, 12), foot: lathe([[1492, 0], [1492, 144]], 64),
    cream: wrap((y, f) => creamR(y) * (1 + .055 * Math.sin(f * 5 + y * .052) * clamp((y - 345) / 60) * clamp((640 - y) / 60)), 335, 655, 90, 180),
    dome: lathe(Array.from({ length: 33 }, (_, i) => { const a = i / 32 * Math.PI / 2; return [575 - Math.sin(a) * 257, Math.max(.01, Math.cos(a) * 241)] })),
    ring: lathe(new T.SplineCurve([[656, 229], [646, 233], [632, 246], [612, 251], [598, 255], [588, 261], [579, 260], [572, 252], [571, 242], [578, 236]].map(a => new T.Vector2(...a))).getPoints(48).map(p => [p.x, p.y])),
    wall: lathe([[1532, 146], [1526, 151], [1500, 150], [1200, 177.6], [900, 206], [655, 229]]), base: lathe([[1500, .01], [1501, 130], [1512, 144], [1530, 146], [1532, 120], [1526, .01]], 64),
    straw: new T.CylinderGeometry(.0205, .0205, .43, 32, 1, true), hole: new T.CylinderGeometry(.0165, .0165, .43, 24, 1, true), lip: new T.TorusGeometry(.0185, .0022, 10, 32), gasket: new T.TorusGeometry(.03, .006, 12, 40),
    label: wrap(() => 0, 0, 1, 1, 1),
  }
  { // наклейка лежит на стенке, а не висит перед ней
    const pos = [], uv = [], idx = [], K = 28
    for (let j = 0; j <= K; j++) for (let i = 0; i <= K; i++) { const u = i / K * 2 - 1, v = j / K * 2 - 1, y = 954 + v * 118, rr = bodyR(y) + 1.6, f = u * 118 / bodyR(954); pos.push(Math.sin(f) * rr / 1000, Y(y), Math.cos(f) * rr / 1000); uv.push(i / K, 1 - j / K); if (i < K && j < K) { const a = j * (K + 1) + i, b = a + K + 1; idx.push(a, b, a + 1, b, b + 1, a + 1) } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); G.label = g
  }
  const mark = sticker(), loader = new T.TextureLoader(), aniso = Math.min(8, r.capabilities.getMaxAnisotropy())
  const glassFrag = `varying vec3 n, p; varying vec2 u; uniform float body, wet;
    float hash(vec2 q){ q = fract(q * vec2(123.34, 456.21)); q += dot(q, q + 45.32); return fract(q.x * q.y); }
    void main(){ vec3 v = normalize(-p), m = normalize(n); if (dot(m, v) < 0.) m = -m; float drop = 0.;
      if (wet > .5) { vec2 g = vec2(u.x * 46., p.y * 0. + u.y * 26.), c = floor(g); float h = hash(c); vec2 o = fract(g) - .5 - (vec2(hash(c + 3.), hash(c + 7.)) - .5) * .5; o.y *= .8; float s = .07 + .17 * h * h, d = length(o) / s; if (h > .45 && d < 1.) { m = normalize(m + vec3(o.x, -o.y, 0.) / s * .75); drop = 1. - d * d * d; } }
      float f = pow(1. - max(dot(m, v), 0.), 3.); vec3 s = studio(reflect(-v, m)); float l = dot(s, vec3(.33));
      vec3 c = s * (body + f * .8) + mix(vec3(1.), glow, .45) * f * .42 + drop * vec3(.05); float a = clamp(l * (body + f * .8) + f * .30 + drop * .05, 0., .95);
      gl_FragColor = vec4(min(c, vec3(1.)), a); }`
  const glass = (g, body, o = {}, wet = 0) => mat({ transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, premultipliedAlpha: true, ...o }, glassFrag, { glow: { value: g }, body: { value: body }, wet: { value: wet } })
  const cups = menu.map(m => {
    const root = new T.Group(), glow = new T.Vector3(...col(m.glow).toArray()), solid = new T.Group(), clear = new T.Group(); root.add(solid, clear); root.rotation.order = 'ZXY'; root.visible = false; scene.add(root)
    const tex = k => { const t = new T.Texture(); t.wrapS = T.MirroredRepeatWrapping; t.anisotropy = aniso; return { value: t, name: k } }
    const skin = tex('skin'), cream = tex('cream'), g = { value: glow }
    const add = (geo, mt, to = solid) => { const e = new T.Mesh(geo, mt); to.add(e); return e }
    const drink = mat({}, `varying vec3 n, p; varying vec2 u; uniform sampler2D map; void main(){ vec3 v = normalize(-p), m = normalize(n), c = texture2D(map, u).rgb; float e = max(dot(m, v), 0.);
      c *= mix(.42, 1.06, smoothstep(.0, .72, e)); c += c * glow * pow(1. - e, 2.) * .9; gl_FragColor = vec4(c, 1.); }`, { glow: g, map: skin })
    add(G.body, drink); add(G.foot, drink)
    add(G.cream, mat({}, `varying vec3 n, p; varying vec2 u; uniform sampler2D map; void main(){ vec3 v = normalize(-p), c = texture2D(map, u).rgb; float hi = max(c.r, max(c.g, c.b)), sat = (hi - min(c.r, min(c.g, c.b))) / max(hi, .01);
      vec3 m = normalize(n); float e = max(dot(m, v), 0.), key = dot(m, normalize(vec3(-.45, .7, .55))) * .5 + .5; c *= mix(.66, 1.10, key) * mix(.72, 1., smoothstep(0., .5, e));
      vec3 s = studio(reflect(-v, m)); c += s * smoothstep(.35, .7, sat) * .22; c += glow * pow(1. - e, 3.) * .25; gl_FragColor = vec4(c, 1.); }`, { glow: g, map: cream }))
    const tube = o => mat(o, `varying vec3 n, p; varying vec2 u; uniform vec3 tint; uniform float dim; void main(){ vec3 v = normalize(-p), m = normalize(n); if (dim < 1.) m = -m; float f = pow(1. - max(dot(m, v), 0.), 3.), k = m.y * .15 + m.x * -.3 + m.z * .55 + .35; gl_FragColor = vec4((tint * k + vec3(1.) * (pow(max(dot(m, normalize(vec3(-.55, .25, .8))), 0.), 22.) * .45 + f * .12)) * dim, 1.); }`, { glow: g, tint: { value: new T.Vector3(...col(m.straw).toArray()) }, dim: { value: o.side === T.BackSide ? .45 : 1 } })
    const straw = new T.Group(); straw.position.set(.099, Y(247), .02); straw.rotation.set(-.10, 0, -.272); solid.add(straw)
    add(G.straw, tube({}), straw); add(G.hole, tube({ side: T.BackSide }), straw); const lip = add(G.lip, tube({}), straw); lip.position.y = .215; lip.rotation.x = Math.PI / 2
    const lab = mat({ transparent: true, polygonOffset: true, polygonOffsetFactor: -1 }, `varying vec3 n, p; varying vec2 u; uniform sampler2D map; void main(){ vec4 c = texture2D(map, u); float d = length(u - .5) * 2.; c.a = 1. - smoothstep(.985, 1., d); if (c.a < .02) discard; vec3 v = normalize(-p), m = normalize(n); c.rgb = c.rgb * mix(.55, 1.03, max(dot(m, v), 0.)) + studio(reflect(-v, m)) * .07; gl_FragColor = c; }`, { glow: g, map: { value: mark } })
    add(G.label, lab); add(G.label, lab).rotation.y = Math.PI
    // Стекло рисуется последним: сначала дальние стенки, потом ближние
    const pair = (geo, b, wet) => { add(geo, glass(glow, b * .5, { side: T.BackSide }), clear).renderOrder = 5; add(geo, glass(glow, b, {}, wet), clear).renderOrder = 6 }
    pair(G.dome, .5, 0); pair(G.ring, .62, 0); pair(G.base, .5, 0); add(G.wall, glass(glow, .30, {}, 1), clear).renderOrder = 6
    const gas = add(G.gasket, glass(glow, .8), clear); gas.position.set(.066, Y(334), .035); gas.rotation.set(Math.PI / 2 - .1, .28, 0); gas.renderOrder = 7
    return { m, root, solid, clear, load: () => Promise.all([skin, cream].map(t => loader.loadAsync(`img/${m.id}_${t.name}.webp${version}`).then(x => { t.value.image = x.image; t.value.needsUpdate = true; r.initTexture(t.value) }))) }
  })

  // ---------- Рисуем частицы как одну гладкую жидкость ----------
  const fluid = makeFluid(MAX, HK), quad = new T.InstancedBufferGeometry(); quad.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); quad.setIndex([0, 1, 2, 0, 2, 3])
  const A = new T.InstancedBufferAttribute(new Float32Array(MAX * 4), 4), B = new T.InstancedBufferAttribute(new Float32Array(MAX * 4), 4); A.setUsage(T.DynamicDrawUsage); B.setUsage(T.DynamicDrawUsage); quad.setAttribute('a', A); quad.setAttribute('b', B)
  const blobs = new T.Mesh(quad, new T.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneFactor,
    vertexShader: `attribute vec4 a, b; varying vec2 q; varying vec3 k; void main(){ vec4 c = modelViewMatrix * vec4(a.xyz, 1.); vec2 d = b.xy; float s = length(d); d = s > .001 ? d / s : vec2(1., 0.); float l = 1. + min(s * .55, .6); q = position.xy;
      c.xy += (d * q.x * l + vec2(-d.y, d.x) * q.y / sqrt(l)) * a.w; k = vec3(-c.z, b.z, b.w); gl_Position = projectionMatrix * c; }`,
    fragmentShader: `varying vec2 q; varying vec3 k; void main(){ float d = dot(q, q); if (d > 1.) discard; float g = 1. - d; g *= g; gl_FragColor = vec4(g, g * k.x, g * k.y, g * k.z); }` }))
  blobs.frustumCulled = false; const field = new T.Scene(); field.add(blobs)
  const rt = new T.WebGLRenderTarget(2, 2, { type: T.HalfFloatType, format: T.RGBAFormat, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false })
  const rt2 = rt.clone(), soft = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { map: { value: null }, d: { value: new T.Vector2() } },
    vertexShader: `varying vec2 u; void main(){ u = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,
    fragmentShader: `varying vec2 u; uniform sampler2D map; uniform vec2 d; void main(){ vec4 c = texture2D(map, u) * .1964; c += (texture2D(map, u + d * 1.41) + texture2D(map, u - d * 1.41)) * .2969; c += (texture2D(map, u + d * 3.29) + texture2D(map, u - d * 3.29)) * .0945; c += (texture2D(map, u + d * 5.18) + texture2D(map, u - d * 5.18)) * .0104; gl_FragColor = c; }` }))
  soft.frustumCulled = false; const melt = new T.Scene(); melt.add(soft)
  const pal = [0, 1].map(() => [0, 1, 2, 3].map(() => new T.Vector3()))
  const liquid = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ glslVersion: T.GLSL3, transparent: true, depthWrite: true, depthTest: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, premultipliedAlpha: true,
    uniforms: { map: { value: rt.texture }, px: { value: new T.Vector2() }, near: { value: .1 }, far: { value: 40 }, p0: { value: pal[0] }, p1: { value: pal[1] }, glow: { value: new T.Vector3() }, veil: { value: new T.Vector2(1, 1) } },
    vertexShader: `out vec2 u; void main(){ u = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`,
    fragmentShader: STUDIO + `in vec2 u; out vec4 o; uniform sampler2D map; uniform vec2 px; uniform float near, far; uniform vec3 p0[4], p1[4]; uniform vec2 veil;
      float h(vec2 q){ return sqrt(min(texture(map, q).r, 120.)); }
      void main(){ vec4 f = texture(map, u); if (f.r < .2) discard; vec3 k = f.yzw / f.r; float T = .34, al = smoothstep(T - .07, T + .07, f.r); if (al < .02) discard;
        vec2 e = px * 2.; vec2 g = vec2(h(u + vec2(e.x, 0.)) - h(u - vec2(e.x, 0.)), h(u + vec2(0., e.y)) - h(u - vec2(0., e.y)));
        vec2 e2 = px * 5.; g = g * .6 + vec2(h(u + vec2(e2.x, 0.)) - h(u - vec2(e2.x, 0.)), h(u + vec2(0., e2.y)) - h(u - vec2(0., e2.y))) * .15;
        float pick = smoothstep(.4, .6, k.z), body = smoothstep(.35, 6., f.r); vec3 n = normalize(vec3(-g * 3.1, 1.)), v = vec3(0., 0., 1.);
        vec3 deep = mix(p0[0], p1[0], pick), mid = mix(p0[1], p1[1], pick), lite = mix(p0[2], p1[2], pick), milk = mix(p0[3], p1[3], pick);
        float key = dot(n, normalize(vec3(-.5, .68, .54))) * .5 + .5, back = smoothstep(.05, .75, dot(n.xy, vec2(.45, -.72))), m = smoothstep(.30, .72, k.y), fr = pow(1. - n.z, 2.);
        // Сок на просвет: в толще насыщенный, в тонком месте светлый, со стороны от лампы свет собирается внутри
        vec3 juice = mix(lite, mid, .35 + .65 * body); juice = mix(juice, deep, (1. - smoothstep(.15, .62, key)) * .38 * (1. - back)); juice += (lite - juice) * (back * .62 + smoothstep(.72, 1., key) * .28);
        vec3 cream = mix(mix(milk, lite, .45) * .80, milk * .97, smoothstep(.18, .86, key)); vec3 c = mix(juice, cream, m);
        vec3 s = studio(reflect(-v, n)); float dot1 = pow(max(dot(reflect(-v, n), normalize(vec3(-.42, .62, .66))), 0.), 60.); c += s * (.30 + fr * .35) * mix(1., .22, m) + dot1 * mix(.75, .35, m);
        al *= mix(mix(.80, .95, body), 1., m) * mix(veil.x, veil.y, pick); if (al < .01) discard;
        float z = -k.x; float ndc = ((far + near) * -z - 2. * far * near) / ((far - near) * -z); gl_FragDepth = ndc * .5 + .5; o = vec4(min(c, vec3(1.)) * al, al); }` }))
  liquid.frustumCulled = false; const over = new T.Scene(); over.add(liquid)

  let W = 1, H = 1, unit = 500, dpr = 1, quality = 1, now = -1, slot = 0, born = 0, acc = 0, clock = 0, slow = 0
  const st = { x: 0, y: 0, sd: 1, share: 0, slot: 0, speed: .4, flow: 0, push: false, mx: 0, my: 0, mvx: 0, mvy: 0 }
  function resize() { r.setPixelRatio(dpr * quality); r.setSize(W, H, false); const w = Math.round(W * dpr * quality * .8), h = Math.round(H * dpr * quality * .8); rt.setSize(w, h); rt2.setSize(w, h); liquid.material.uniforms.px.value.set(1 / w, 1 / h) }
  function launch(i) { fluid.clear(slot); slot ^= 1; fluid.clear(slot); const m = menu[i]; m.juice.concat(m.milky).forEach((h, k) => pal[slot][k].set(...col(h).toArray())); liquid.material.uniforms.glow.value.copy(cups[i].root.userData.glow || new T.Vector3(1, 1, 1)); st.slot = slot; st.sd = m.flip ? -1 : 1; st.share = m.share; born = 0; now = i }
  cups.forEach(c => { c.root.userData.glow = new T.Vector3(...col(c.m.glow).toArray()) })
  return { cups, fluid, st,
    size(w, h, u) { W = w; H = h; unit = u; dpr = Math.min(small ? 2 : 1.75, devicePixelRatio || 1); cam.aspect = W / H; cam.fov = 2 * Math.atan(H / unit / 2 / DIST) * 180 / Math.PI; cam.updateProjectionMatrix(); resize() },
    pointer(x, y, vx, vy) { st.mx = x / unit; st.my = -y / unit; st.mvx = clamp(vx / unit, -3, 3); st.mvy = clamp(-vy / unit, -3, 3); st.push = true },
    // poses: [{i, x, y (px от центра), roll, yaw, pitch, scale}], calmness: 1 если напиток стоит, 0 если летит
    render(poses, { dt, time, rest, still }) {
      if (dt > .024) { if (++slow > 50 && quality > .6) { quality -= .15; slow = 0; resize() } } else slow = Math.max(0, slow - .4)
      cups.forEach(c => { c.root.visible = false })
      for (const p of poses) { const c = cups[p.i].root; c.visible = true; c.position.set(p.x / unit, -p.y / unit, 0); c.rotation.set(p.pitch, p.yaw, -p.roll); c.scale.setScalar(p.scale) }
      const main = poses.find(p => p.main) || poses[0]
      if (rest > .8 && main.i !== now) launch(main.i)
      // Струя принадлежит своему стакану: уезжает вместе с ним, а не висит над следующим
      const fresh = born === 0, own = poses.find(p => p.i === now); st.flow = own ? clamp((own === main ? rest - .3 : 0) * 3) : 0; born += dt
      if (own) { const x = own.x / unit, y = -own.y / unit; if (!fresh) fluid.carry(slot, x - st.x, y - st.y); st.x = x; st.y = y } else fluid.clear(slot)
      liquid.material.uniforms.veil.value.setComponent(slot, own ? 1 - smooth((Math.abs(own.o) - .22) / .42) : 0)
      if (!still) { st.speed = .30 + 1.9 * Math.exp(-born * .95); acc = Math.min(acc + dt, .05); const h = 1 / 60; while (acc >= h * .98) { acc -= h; clock += h; fluid.step(h, st, clock) } }
      else if (fresh) { fluid.clear(slot ^ 1); st.flow = 1; for (let k = 0; k < 330; k++) { st.speed = .30 + 1.9 * Math.exp(-k / 60 * .95); clock += 1 / 60; fluid.step(1 / 60, st, clock) } }
      st.push = false
      const n = fluid.count(), { P, V, R, ua, tone, slot: sl, age } = fluid, a = A.array, b = B.array
      for (let i = 0; i < n; i++) {
        const j = i * 3, k = i * 4, dx = P[j] - st.x, y = P[j + 1] - st.y, hid = P[j + 2] < 0 && y < .2 && y > -.74 && Math.abs(dx) < bodyR(800 - y * 1000) / 1000 * .86
        a[k] = P[j]; a[k + 1] = P[j + 1]; a[k + 2] = P[j + 2]; a[k + 3] = hid ? 0 : HK * .92 * R[i] * clamp(age[i] * 5) * clamp((LIFE - age[i]) * 2.4)
        b[k] = V[j]; b[k + 1] = V[j + 1]; b[k + 2] = tone[i]; b[k + 3] = sl[i]
      }
      A.needsUpdate = B.needsUpdate = true; quad.instanceCount = n
      r.setRenderTarget(rt); r.clear(); if (n) {
        r.render(field, cam); const e = unit * dpr * quality * .8 * .0036, u = soft.material.uniforms // размытие в долях стакана, на любом экране одинаковое
        u.map.value = rt.texture; u.d.value.set(e / rt.width, 0); r.setRenderTarget(rt2); r.render(melt, cam); u.map.value = rt2.texture; u.d.value.set(0, e / rt.height); r.setRenderTarget(rt); r.render(melt, cam)
      }
      r.setRenderTarget(null); r.clear()
      cups.forEach(c => { c.solid.visible = true; c.clear.visible = false }); r.render(scene, cam)
      if (n) r.render(over, cam)
      cups.forEach(c => { c.solid.visible = false; c.clear.visible = true }); r.render(scene, cam)
    } }
}
