import { THREE, $, el, calm, choice, form, tex, mesh, box, std, clear, stage, flat } from './core.js'
const T = {
  sklad: { t: 'Склад', a: ['Пролёт, м', [12, 18, 24]], b: ['Длина, м', [24, 36, 48]], d: [18, 36], z: (a, b) => `${a}×${b} м, ${a * b} м²`, n: 'Площадь' },
  naves: { t: 'Навес', a: ['Пролёт, м', [12, 18, 24]], b: ['Длина, м', [24, 36, 48]], d: [12, 24], z: (a, b) => `${a}×${b} м, ${a * b} м²`, n: 'Площадь' },
  etag: { t: 'Этажерка', a: ['Ярусы', [2, 3, 4]], b: ['Длина, м', [12, 18, 24]], d: [3, 18], z: (a, b) => `${b} м, ${a} яруса`, n: 'Размер' },
  opora: { t: 'Опора связи', a: ['Высота, м', [20, 30, 40]], b: ['Площадки', [1, 2, 3]], d: [30, 1], z: a => `Н = ${a} м`, n: 'Высота' },
}, st = { t: 'sklad', a: 18, b: 36, s: 0 }
let build = null, A, B
const ct = choice('#type', Object.entries(T).map(([k, v]) => ({ k, t: v.t })), k => { st.t = k; [st.a, st.b] = T[k].d; dims(); go() }), cs = choice('#steps', [{ k: 0, t: 'Чертёж' }, { k: 1, t: 'Каркас' }, { k: 2, t: 'Готово' }], k => { st.s = k; go() })
function dims() { const t = T[st.t]; $('#a').replaceChildren(); $('#b').replaceChildren(); $('#an').textContent = t.a[0]; $('#bn').textContent = t.b[0]; A = choice('#a', t.a[1].map(k => ({ k, t: k })), k => { st.a = k; go() }); B = choice('#b', t.b[1].map(k => ({ k, t: k })), k => { st.b = k; go() }) }
function go() { ct.set(st.t); cs.set(st.s); A.set(st.a); B.set(st.b); $('#sn').textContent = T[st.t].n; $('#size').textContent = T[st.t].z(st.a, st.b); build?.() }
form(() => ({ etag: `Этажерка, ярусов ${st.a}, длина ${st.b} м`, opora: `Опора связи, высота ${st.a} м, площадок ${st.b}` })[st.t] || `${T[st.t].t}, пролёт ${st.a} м, длина ${st.b} м, ${st.a * st.b} м²`)
dims(); go()
const S = stage($('#model'), { fov: 24, target: [0, 4, 0], r: 60, start: [.72, 1.24], phi: [.7, 1.5], wide: 1.5, sway: .12, env: .55, sun: { p: [-22, 34, 26], k: 2.3, s: 34, soft: 3 }, hemi: [0xffffff, 0xc9ced2, 1] })
if (!S) flat(); else {
  const { scene, V, sun } = S, V3 = (x, y, z) => new THREE.Vector3(x, y, z), UP = V3(0, 1, 0); sun.shadow.camera.far = 140; sun.shadow.camera.updateProjectionMatrix()
  const paint = std(0xffffff, .6, .15), skin = std(0xf3f4f2, .55, .1), red = std(0xb23425, .55, .1), roofM = std(0xaab3ba, .45, .35), dark = std(0x2f4a66, .3, .2), grate = std(0x8e979e, .6, .5), rail = std(0xe0a21b, .55)
  const line = new THREE.LineBasicMaterial({ color: 0x1d4f86, transparent: true }), thin = new THREE.LineBasicMaterial({ color: 0x15263a, transparent: true, opacity: .55 })
  const floor = mesh(new THREE.PlaneGeometry(400, 400), new THREE.ShadowMaterial({ opacity: .17 }), 0, 0, 0, false); floor.rotation.x = -Math.PI / 2; scene.add(floor)
  const pads = new THREE.Group(), lines = new THREE.Group(), done = new THREE.Group(), dim = new THREE.Group(); scene.add(pads, lines, done, dim); let steel = null, E = [], prog = 0, cover = 0, sig = ''
  const PR = new THREE.Color(0x9c3b28), GR = new THREE.Color(0x8d979f), WH = new THREE.Color(0xb9c1c7), RD = new THREE.Color(0xc02a1e)
  // элемент: брус a-b, сечение w×d, порядок монтажа o (0..1); двутавр это три полосы одного порядка
  const el3 = (a, b, w, d, o, c) => E.push({ a, b, w, d, o, c, off: null })
  const beam = (a, b, h, f, o, side) => { const v = b.clone().sub(a).normalize(), n = side.clone().normalize(), t = .03; for (const s of [-1, 1]) E.push({ a: a.clone().addScaledVector(n, s * h / 2), b: b.clone().addScaledVector(n, s * h / 2), w: f, d: t, o, n }); E.push({ a, b, w: t, d: h, o, n, main: 1 }) }
  const tube = (a, b, w, o, c) => E.push({ a, b, w, d: w, o, c, main: 1 })
  const gen = {
    sklad(s, L) {
      const n = L / 6 + 1, H = 6, k = s / 3, x = i => -s / 2 + i * 3, top = X => H + .8 + (s / 2 - Math.abs(X)) * .12
      for (let f = 0; f < n; f++) { const z = -L / 2 + f * 6, o = f / n * .55
        for (const q of [-1, 1]) beam(V3(q * s / 2, 0, z), V3(q * s / 2, top(s / 2), z), .4, .3, o, V3(1, 0, 0))
        for (let i = 0; i < k; i++) { const a = x(i), b = x(i + 1), r = o + .16; tube(V3(a, H, z), V3(b, H, z), .16, r); tube(V3(a, top(a), z), V3(b, top(b), z), .18, r); if (i) tube(V3(a, H, z), V3(a, top(a), z), .1, r + .02); a < 0 ? tube(V3(a, top(a), z), V3(b, H, z), .11, r + .03) : tube(V3(a, H, z), V3(b, top(b), z), .11, r + .03) }
        if (f < n - 1) { const w = z + 6, r = .62 + f / n * .2; for (let i = 0; i <= k; i++) beam(V3(x(i), top(x(i)) + .2, z), V3(x(i), top(x(i)) + .2, w), .2, .1, r, UP); for (const q of [-1, 1]) for (const y of [2, 4, 6]) tube(V3(q * (s / 2 + .28), y, z), V3(q * (s / 2 + .28), y, w), .12, r + .06)
          if (!f || f === n - 2) for (const q of [-1, 1]) { tube(V3(q * s / 2, .2, z), V3(q * s / 2, H, w), .09, r + .05); tube(V3(q * s / 2, H, z), V3(q * s / 2, .2, w), .09, r + .05) } } }
      for (const z of [-L / 2, L / 2]) for (let X = -s / 2 + 6; X < s / 2; X += 6) beam(V3(X, 0, z), V3(X, H, z), .28, .2, .6, V3(0, 0, 1))
      return { h: top(0), w: s, l: L }
    },
    naves(s, L) {
      const n = L / 6 + 1, H = 4.6, k = s / 1.5, x = i => -s / 2 + i * 1.5, top = X => H + .55 + s * .13 * (1 - (2 * X / s) ** 2), low = X => top(X) - .75 + .2 * Math.abs(2 * X / s) ** 3
      for (let f = 0; f < n; f++) { const z = -L / 2 + f * 6, o = f / n * .55; for (const q of [-1, 1]) tube(V3(q * s / 2, 0, z), V3(q * s / 2, top(s / 2), z), .26, o, GR)
        for (let i = 0; i < k; i++) { const a = x(i), b = x(i + 1), r = o + .16; tube(V3(a, top(a), z), V3(b, top(b), z), .13, r, GR); tube(V3(a, low(a), z), V3(b, low(b), z), .12, r, GR); i % 2 ? tube(V3(a, low(a), z), V3(b, top(b), z), .08, r + .03, GR) : tube(V3(a, top(a), z), V3(b, low(b), z), .08, r + .03, GR) }
        if (f < n - 1) for (let i = 0; i <= k; i += 2) tube(V3(x(i), top(x(i)) + .12, z), V3(x(i), top(x(i)) + .12, z + 6), .12, .64 + f / n * .2, GR)
        if (!f || f === n - 2) for (const q of [-1, 1]) { tube(V3(q * s / 2, .2, z), V3(q * s / 2, H, z + 6), .07, .85, GR); tube(V3(q * s / 2, H, z), V3(q * s / 2, .2, z + 6), .07, .85, GR) } }
      return { h: top(0), w: s, l: L, top }
    },
    etag(t, L) {
      const n = L / 3 + 1, W = 3, h = 3
      for (let f = 0; f < n; f++) { const z = -L / 2 + f * 3; for (const q of [-1, 1]) beam(V3(q * W / 2, 0, z), V3(q * W / 2, t * h + 1.1, z), .22, .2, f / n * .3, V3(1, 0, 0)); for (let y = 1; y <= t; y++) { const o = .3 + y / t * .35; beam(V3(-W / 2, y * h - .12, z), V3(W / 2, y * h - .12, z), .22, .14, o, UP); if (f < n - 1) for (const q of [-1, 1]) { beam(V3(q * W / 2, y * h - .12, z), V3(q * W / 2, y * h - .12, z + 3), .22, .14, o + .05, UP); if (f % 2 === 0) tube(V3(q * W / 2, (y - 1) * h + .1, z), V3(q * W / 2, y * h - .3, z + 3), .08, o + .1) } } }
      return { h: t * h + 1, w: W + 2.6, l: L }
    },
    opora(H, P) {
      const m = H * .62, r = y => y < m ? 1.9 - 1.25 * y / m : .65, n = Math.round(H / 2), C = [[1, 1], [1, -1], [-1, -1], [-1, 1]], p = (i, y) => V3(C[i % 4][0] * r(y), y, C[i % 4][1] * r(y))
      for (let j = 0; j < n; j++) { const y = j * H / n, z = (j + 1) * H / n, o = j / n * .92; for (let i = 0; i < 4; i++) { const c = Math.floor(j / (n / 5)) % 2 ? 'w' : 'r'; tube(p(i, y), p(i, z), .15, o, c); tube(p(i, z), p(i + 1, z), .08, o + .02, c); j % 2 ? tube(p(i, y), p(i + 1, z), .07, o + .03, c) : tube(p(i + 1, y), p(i, z), .07, o + .03, c) } }
      return { h: H, w: 6, l: 6, r }
    },
  }
  const label = (s, x, z, ry, k) => { const t = tex(512, 128, (g, w, h) => { g.fillStyle = '#15263a'; g.font = '500 92px JB, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, w / 2, h / 2) }), o = new THREE.Mesh(new THREE.PlaneGeometry(4 * k, k), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false })); o.rotation.set(-Math.PI / 2, 0, ry); o.position.set(x, .03, z); dim.add(o) }
  const seg = (P, m) => new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(P), m)
  function cladding(G) {
    clear(done); const { w, l, h } = G, add = (o, k) => { o.userData.k = k; o.userData.y = o.position.y; done.add(o) }
    if (st.t === 'sklad') {
      const e = .42, H = 6.9, W = w / 2 + e, Lz = l / 2 + e, rise = h - H + .65, n = l / 6
      for (const q of [-1, 1]) for (let i = 0; i < n; i++) { const z = -l / 2 + 3 + i * 6, k = i / n * .5, d = 6 + (i === 0 || i === n - 1 ? e : 0), zz = z + (i === 0 ? -e / 2 : i === n - 1 ? e / 2 : 0); add(box(.12, 3.4, d, skin, q * W, 1.7, zz), k); add(box(.12, 1.1, d, red, q * W, 3.95, zz), k + .05); add(box(.12, H - 4.5 + .15, d, skin, q * W, 4.5 + (H - 4.35) / 2, zz), k + .08); add(box(.16, 1, 3.6, dark, q * W, 5.5, z), k + .12) }
      const g = new THREE.Shape([[-W, 0], [W, 0], [W, H + .15], [0, H + rise], [-W, H + .15]].map(p => new THREE.Vector2(...p))); if (true) { const d = new THREE.Path([[-2, .02], [2, .02], [2, 4.4], [-2, 4.4]].map(p => new THREE.Vector2(...p))); g.holes.push(d) }
      for (const q of [-1, 1]) { const o = mesh(new THREE.ExtrudeGeometry(g, { depth: .12, bevelEnabled: false }), skin, 0, 0, q > 0 ? Lz - .1 : -Lz); add(o, .55); for (let i = 0; i < 4; i++) add(box(4, 1.06, .08, i === 2 ? dark : roofM, 0, .56 + i * 1.1, q * (Lz - .06)), .62); const r = mesh(new THREE.ExtrudeGeometry(new THREE.Shape([[-W, 0], [-2.2, 0], [-2.2, 1.1], [-W, 1.1]].map(p => new THREE.Vector2(...p))), { depth: .05, bevelEnabled: false }), red, 0, 3.4, q > 0 ? Lz + .02 : -Lz - .05), r2 = r.clone(); r2.scale.x = -1; r2.material = red; add(r, .6); add(box(W - 2.2, 1.1, .05, red, (W + 2.2) / 2, 3.95, q * (Lz + .04)), .6); r2.geometry.dispose?.() }
      const a = Math.atan2(rise - .15, W), len = Math.hypot(W + .5, rise - .15 + .06); for (const q of [-1, 1]) { const o = box(len, .16, l + 2 * e + .5, roofM, q * (W + .5) / 2, H + rise - (rise - .15) * (W + .5) / W / 2 + .1, 0); o.rotation.z = -q * a; add(o, .8) }
    } else if (st.t === 'naves') { const s = w, P = []; for (let i = 0; i <= 48; i++) { const x = -s / 2 - .5 + i * (s + 1) / 48; P.push(new THREE.Vector2(x, G.top(Math.max(-s / 2, Math.min(s / 2, x))) + .22 - (Math.abs(x) > s / 2 ? .1 : 0))) } const sh = new THREE.Shape([...P, ...P.slice().reverse().map(p => new THREE.Vector2(p.x, p.y + .07))]); for (let i = 0; i < l / 6; i++) add(mesh(new THREE.ExtrudeGeometry(sh, { depth: 6 + (!i || i === l / 6 - 1 ? .3 : 0), bevelEnabled: false }), dark, 0, 0, -l / 2 + i * 6 - (i ? 0 : .3)), i / (l / 6) * .8) }
    else if (st.t === 'etag') { for (let y = 1; y <= st.a; y++) { const k = (y - 1) / st.a * .7; add(box(3.1, .06, l + .1, grate, 0, y * 3 + .02, 0), k); for (const q of [-1, 1]) for (const v of [.5, 1.05]) add(box(.05, .05, l, rail, q * 1.5, y * 3 + v, 0), k + .1) }
      for (let y = 0; y < st.a; y++) { const d = y % 2 ? -1 : 1, z = -l / 2 + 3; for (let i = 0; i < 12; i++) add(box(1, .05, .28, grate, 2.1, y * 3 + .25 * (i + 1), z + d * (i - 5.5) * .27), .3 + y * .15); for (const q of [1.6, 2.6]) { const o = box(.06, .22, 4.6, red, q, y * 3 + 1.55, z); o.rotation.x = -d * Math.atan2(3, 3.24); add(o, .28 + y * .15) } } }
    else { for (let i = 0; i < st.b; i++) { const y = h - 1.2 - i * 4.5, r = G.r(y) + .7; add(box(r * 2, .08, r * 2, grate, 0, y, 0), .2 + i * .1); for (const [a, b, c, d] of [[r * 2, .05, 0, r], [r * 2, .05, 0, -r], [.05, r * 2, r, 0], [.05, r * 2, -r, 0]]) add(box(a, .05, b, rail, c, y + 1, d), .25 + i * .1); for (let j = 0; j < 3; j++) { const q = j * 2.094 + .5; const o = box(.32, 2, .14, skin, Math.sin(q) * (r + .15), y + 1.4, Math.cos(q) * (r + .15)); o.rotation.y = q; add(o, .4 + i * .1) } } const dsh = mesh(new THREE.CylinderGeometry(.6, .6, .25, 28), skin, 0, h - 7 - st.b, G.r(h - 7) + .5); dsh.rotation.x = Math.PI / 2; add(dsh, .6) }
  }
  build = () => {
    const key = [st.t, st.a, st.b].join(); if (key !== sig) {
      sig = key; E = []; const G = gen[st.t](st.a, st.b); if (steel) { scene.remove(steel); steel.dispose() } clear(lines); clear(pads); clear(dim)
      steel = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), paint, E.length); steel.castShadow = steel.receiveShadow = true; steel.frustumCulled = false; scene.add(steel)
      const mx = Math.max(...E.map(e => e.o)); for (const [i, e] of E.entries()) { const v = e.b.clone().sub(e.a); e.len = v.length(); e.o = e.o / mx * .86; e.p = e.a.clone().add(e.b).multiplyScalar(.5); const y = v.normalize(), z = e.n ? e.n.clone() : Math.abs(y.x) > .9 ? UP.clone() : V3(1, 0, 0), x = new THREE.Vector3().crossVectors(y, z).normalize(); z.crossVectors(x, y); e.q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); steel.setColorAt(i, e.c === 'w' ? WH : e.c === 'r' ? RD : e.c || PR) }
      lines.add(seg(E.filter(e => e.main).flatMap(e => [e.a, e.b]), line))
      const { w, l, h } = G, X = st.t === 'opora' ? 1.9 : (st.t === 'etag' ? 1.5 : w / 2), Z = st.t === 'opora' ? 1.9 : l / 2, g = Math.max(1.4, h * .16), t = .4, k = Math.max(1.1, Math.max(w, l, h) * .058)
      if (st.t !== 'opora') { dim.add(seg([V3(-X, 0, Z + .3), V3(-X, 0, Z + g + .5), V3(X, 0, Z + .3), V3(X, 0, Z + g + .5), V3(-X - .4, 0, Z + g), V3(X + .4, 0, Z + g), V3(-X - t, 0, Z + g + t), V3(-X + t, 0, Z + g - t), V3(X - t, 0, Z + g + t), V3(X + t, 0, Z + g - t), V3(X + .3, 0, -Z), V3(X + g + 1.7, 0, -Z), V3(X + .3, 0, Z), V3(X + g + 1.7, 0, Z), V3(X + g + 1.2, 0, -Z - .4), V3(X + g + 1.2, 0, Z + .4), V3(X + g + 1.2 - t, 0, Z + t), V3(X + g + 1.2 + t, 0, Z - t), V3(X + g + 1.2 - t, 0, -Z + t), V3(X + g + 1.2 + t, 0, -Z - t)], thin)); label(st.t === 'etag' ? '3 м' : `${st.a} м`, 0, Z + g + k * .75, 0, k); label(`${st.b} м`, X + g + 1.2 + k * .75, 0, Math.PI / 2, k) }
      else { dim.add(seg([V3(4.2, 0, 0), V3(4.2, h, 0), V3(2, 0, 0), V3(4.6, 0, 0), V3(.7, h, 0), V3(4.6, h, 0), V3(3.8, -.4 + .4, 0), V3(4.6, .4, 0), V3(3.8, h - .4, 0), V3(4.6, h + .4, 0)], thin)) }
      const pm = std(0xc3c6c4, .95), seen = new Set(); for (const e of E) if (e.a.y < .01 && e.main) { const q = e.a.x.toFixed(1) + e.a.z.toFixed(1); if (!seen.has(q)) { seen.add(q); pads.add(box(.9, .12, .9, pm, e.a.x, .06, e.a.z)) } }
      cladding(G); V.t.set(st.t === 'opora' ? 1 : w * .08, h * (st.t === 'opora' ? .47 : .3), l * .02); V.r = st.t === 'opora' ? h * 2.2 + 7 : st.t === 'etag' ? l * 1.3 + h * 1.9 + 8 : (w * .75 + l) * 1.12 + h * 1.6; prog = st.s ? .0 : 0; cover = 0
      sun.shadow.camera.left = sun.shadow.camera.bottom = -(w + l) * .62 - h * .4; sun.shadow.camera.right = sun.shadow.camera.top = (w + l) * .62 + h * .4; sun.shadow.camera.updateProjectionMatrix()
    }
  }
  const M = new THREE.Matrix4(), sc = V3(1, 1, 1), ps = V3(), ez = x => 1 - (1 - x) ** 3, lim = x => Math.min(1, Math.max(0, x)); build(); let was = -1, wc = -1
  S.onFrame(dt => {
    const gp = st.s ? 1 : 0, gc = st.s === 2 && prog > .93 ? 1 : 0; const mv = (v, g, up, dn) => calm ? g : g > v ? Math.min(g, v + dt / up) : Math.max(g, v - dt / dn); if (st.s || !cover) prog = mv(prog, gp, 3.4, .9); cover = mv(cover, gc, 2, .6)
    if (prog !== was || steel.userData.f !== sig) { was = prog; steel.userData.f = sig; steel.visible = prog > .001; E.forEach((e, i) => { const k = ez(lim((prog - e.o) / .14)); ps.copy(e.p); ps.y += (1 - k) * 7; sc.set(e.w * (k > .01 ? 1 : 0), e.len, e.d * (k > .01 ? 1 : 0)).multiplyScalar(k > .01 ? .4 + .6 * k : .0001); steel.setMatrixAt(i, M.compose(ps, e.q, sc)) }); steel.instanceMatrix.needsUpdate = true }
    line.opacity = 1 - .93 * lim(prog * 1.4); lines.visible = line.opacity > .08; pads.visible = prog > .02
    if (cover !== wc || !done.userData.f) { wc = cover; done.userData.f = 1; done.visible = cover > .001; for (const o of done.children) { const k = ez(lim((cover * 1.12 - o.userData.k) / .28)); o.visible = k > .01; o.position.y = o.userData.y + (1 - k) * 5 } }
  })
  document.fonts?.load('500 40px JB', 'м1').then(() => { sig = ''; const p = prog; build(); prog = p })
  if (!calm) setTimeout(() => { if (!st.s) { st.s = 1; go() } }, 1700); else { st.s = 1; go() }
}
