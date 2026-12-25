import { THREE, $, el, rub, calm, data, choice, form, tex, mesh, box, std, bar, clear, stage, flat } from './core.js'
const D = await data(), W = [...new Set(D.series.flatMap(s => s.w))].sort((a, b) => a - b), HT = [1500, 2000, 2400, 3000], M = n => (n / 1000).toLocaleString('ru-RU')
const RAL = [['8017', '#442f29', 'коричневый 8017'], ['6005', '#0f4336', 'зелёный 6005'], ['7024', '#474a51', 'графитовый 7024'], ['3005', '#5e2028', 'вишнёвый 3005'], ['9003', '#f1f2f0', 'белый 9003']]
const FILL = { one: 'Профлист', two: 'С двух сторон', grid: 'Решётка' }, st = { w: 4000, h: 2000, f: 'one', c: '8017', s: 0, open: false }
let gate = null
const price = s => { const i = s.w.indexOf(st.w), j = s.h.indexOf(st.h); return i < 0 || j < 0 ? 0 : s[st.f === 'one' ? 'one' : 'two'][j][i] }
const cw = choice('#wd', W.map(k => ({ k, t: M(k) })), k => { st.w = k; go() }), ch = choice('#hd', HT.map(k => ({ k, t: M(k) })), k => { st.h = k; go() })
const cf = choice('#fill', Object.entries(FILL).map(([k, t]) => ({ k, t })), k => { st.f = k; go() }), cc = choice('#ral', RAL.map(([k, sw, a]) => ({ k, sw, a, t: '' })), k => { st.c = k; go() })
const cards = D.series.map((s, i) => { const b = el('button'); b.type = 'button'; b.append(el('b', '', s.n), el('strong'), el('span', '', s.s)); b.addEventListener('click', () => { st.s = i; go() }); $('#ser').append(b); return b })
function go() {
  // высота 3 м бывает только у проезда от 4 м, 1,5 м только до 4,5 м: недоступное гасим, а не прячем
  const ok = (w, h) => D.series.some(s => s.w.includes(w) && s.h.includes(h)); if (!ok(st.w, st.h)) st.h = HT.find(h => ok(st.w, h) && h >= 2000)
  ch.off(h => !ok(st.w, h)); cw.set(st.w); ch.set(st.h); cf.set(st.f); cc.set(st.c)
  if (!price(D.series[st.s])) st.s = D.series.findIndex(price)
  cards.forEach((b, i) => { const p = price(D.series[i]); b.disabled = !p; b.children[1].textContent = p ? rub(p) : 'нет такого размера'; b.setAttribute('aria-pressed', i === st.s) })
  $('#open').textContent = st.open ? 'Закрыть' : 'Открыть'; gate?.()
}
$('#open').addEventListener('click', () => { st.open = !st.open; go() })
form(() => { const s = D.series[st.s]; return `Откатные ворота, проезд до ${M(st.w)} м, высота до ${M(st.h)} м, ${{ one: 'профлист с одной стороны', two: 'профлист с двух сторон', grid: 'сварная решётка' }[st.f]}, RAL ${st.c}. Серия ${s.n}, комплект ${rub(price(s))}` })
go()
const S = stage($('#model'), { fov: 26, target: [.4, 1.25, 0], r: 11.5, start: [-.42, 1.44], phi: [1.2, 1.53], theta: [-1.0, .75], wide: 1.75, sway: .08, env: .55, sun: { p: [-6, 8, 7], k: 2.5, c: 0xfff0dc, s: 11, soft: 4 }, hemi: [0xdfeefc, 0xb9b2a4, 1] })
if (!S) flat(); else {
  const { scene, V } = S; scene.fog = new THREE.Fog(0xdde7ec, 24, 60)
  let seed = 5; const R = () => (seed = seed * 16807 % 2147483647) / 2147483647
  // двор: брусчатка, асфальт, трава
  const pave = tex(512, 512, (g, w, h) => { g.fillStyle = '#8f8b85'; g.fillRect(0, 0, w, h); for (let y = 0; y < 16; y++) for (let x = -1; x < 9; x++) { const v = 150 + R() * 34; g.fillStyle = `rgb(${v},${v - 5},${v - 13})`; g.fillRect(x * 64 + (y % 2) * 32 + 1.5, y * 32 + 1.5, 61, 29) } }, 5, 7)
  const asph = tex(256, 256, (g, w, h) => { g.fillStyle = '#74787a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { const v = 90 + R() * 60; g.fillStyle = `rgba(${v},${v},${v},.5)`; g.fillRect(R() * w, R() * h, 1.5, 1.5) } }, 24, 6)
  const lawn = tex(256, 256, (g, w, h) => { g.fillStyle = '#7f9560'; g.fillRect(0, 0, w, h); for (let i = 0; i < 6000; i++) { g.fillStyle = `rgba(${70 + R() * 70},${95 + R() * 70},${45 + R() * 40},.5)`; g.fillRect(R() * w, R() * h, 1, 4) } }, 26, 12)
  const flatM = (map, w, d, x, y, z) => { const o = mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map, roughness: 1 }), x, y, z, false); o.rotation.x = -Math.PI / 2; scene.add(o) }
  flatM(asph, 90, 12, 0, 0, 6.35); flatM(lawn, 90, 44, 0, -.012, -21.6); const drive = mesh(new THREE.PlaneGeometry(1, 14), new THREE.MeshStandardMaterial({ map: pave, roughness: .95 }), 0, .006, -6.6, false); drive.rotation.x = -Math.PI / 2; scene.add(drive)
  const brickT = b => tex(256, 256, (g, w, h) => { g.fillStyle = b ? '#777' : '#b9ae9a'; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = -1; x < 3; x++) { const v = R() * 26; g.fillStyle = b ? '#ddd' : `rgb(${214 - v},${188 - v},${142 - v})`; g.fillRect(x * 128 + (y % 2) * 64 + 3, y * 32 + 3, 122, 26) } }, 1, 1, !b)
  const bA = brickT(0), bB = brickT(1), brick = (rx, ry) => { const a = bA.clone(), b = bB.clone(); a.repeat.set(rx, ry); b.repeat.set(rx, ry); return new THREE.MeshStandardMaterial({ map: a, bumpMap: b, bumpScale: 1.2, roughness: .95 }) }
  // дом в глубине участка
  const house = new THREE.Group(); scene.add(house); const wall = std(0xefe6d6, .95), dark = std(0x3b3f43, .55), glass = std(0x2f4354, .08, .1, { envMapIntensity: 1.6 }), trim = std(0xfbfaf6, .6), wood = std(0x7c5334, .7)
  house.add(box(9, 3, 7, wall, 0, 1.5, 0)); const g1 = new THREE.Shape([[-4.5, 0], [4.5, 0], [0, 3.6]].map(p => new THREE.Vector2(...p))), gab = mesh(new THREE.ExtrudeGeometry(g1, { depth: 7, bevelEnabled: false }), wall, 0, 3, -3.5); house.add(gab)
  for (const s of [-1, 1]) { const r = box(6.5, .16, 8.2, dark, s * 2.5, 4.62 + .13, 0); r.rotation.z = -s * Math.atan2(3.6, 4.5); house.add(r) }
  const win = (x, y, w, h) => { house.add(box(w + .22, h + .22, .1, trim, x, y, 3.52), box(w, h, .12, glass, x, y, 3.54), box(.07, h, .14, trim, x, y, 3.55)) }; win(-2.6, 1.6, 1.7, 1.5); win(2.8, 1.6, 1.7, 1.5); win(0, 4.4, 1.5, 1.7); house.add(box(1.1, 2.2, .12, wood, .2, 1.1, 3.54), box(2.2, .1, 1.3, dark, .2, 2.5, 4.1), box(.8, 1.7, .8, brick(1, 2), 2.4, 6.3, -1)); house.position.set(-2.4, 0, -13)
  // сосны
  const pineT = [0, 1, 2].map(k => tex(512, 1024, (g, w, h) => {
    g.clearRect(0, 0, w, h); const x0 = w / 2; g.lineCap = 'round'
    const q = g.createLinearGradient(x0 - 16, 0, x0 + 16, 0); q.addColorStop(0, '#b27a50'); q.addColorStop(1, '#6d4a34'); g.fillStyle = q; g.beginPath(); g.moveTo(x0 - 17, h); g.lineTo(x0 - 5, h * .1); g.lineTo(x0 + 5, h * .1); g.lineTo(x0 + 17, h); g.fill()
    for (let i = 0; i < 26; i++) { const y = h * (.1 + i * .0165), side = i % 2 ? 1 : -1, len = (60 + R() * 120) * Math.min(1, .35 + i * .055), cx = x0 + side * len * .55; g.strokeStyle = '#6b4a35'; g.lineWidth = 4; g.beginPath(); g.moveTo(x0, y + 16); g.lineTo(cx, y); g.stroke()
      for (let j = 0; j < 210; j++) { const a = R() * 6.28, r = Math.sqrt(R()), px = cx + Math.cos(a) * r * len * .62, py = y + Math.sin(a) * r * 34, up = py < y; g.strokeStyle = `rgba(${(up ? 92 : 46) + R() * 26},${(up ? 122 : 78) + R() * 26},${(up ? 78 : 56) + R() * 18},.75)`; g.lineWidth = 1.6; g.beginPath(); g.moveTo(px, py); g.lineTo(px + (R() - .5) * 18, py - 6 - R() * 10); g.stroke() } }
  }))
  for (const [x, z, h, k] of [[-10, -9, 9, 0], [-13.5, -15, 11, 1], [5.6, -15, 11, 2], [8.6, -9, 9.4, 0], [11.8, -17, 12, 1], [-17, -9, 9.5, 2], [15.5, -11, 10, 2], [-21, -16, 11, 0], [19.5, -17, 11.5, 0], [3.8, -23, 12, 1], [-7.7, -24, 13, 2], [24, -12, 10, 1], [-26, -13, 10, 1]]) { const o = mesh(new THREE.PlaneGeometry(h * .5, h), new THREE.MeshStandardMaterial({ map: pineT[k], transparent: true, alphaTest: .25, roughness: 1, side: THREE.DoubleSide }), x, h / 2, z); o.receiveShadow = false; o.rotation.y = -.25; scene.add(o) }
  // ворота и забор
  const paint = std(0x442f29, .42, .25), frame = std(0x2f2220, .45, .3), steel = std(0x9da3a7, .4, .8), cap = std(0x3f4347, .5, .3), conc = std(0xb7b5ae, .95), lampM = std(0xffa23a, .3, 0, { emissive: 0xff7a00, emissiveIntensity: 0 })
  const G = new THREE.Group(), leaf = new THREE.Group(); scene.add(G, leaf)
  // профлист С8: шаг волны 115 мм, глубина 8 мм (на экране глубже, чтобы рёбра читались)
  const sheet = (w, h) => { const p = [], s = .115, d = .014; for (let x = 0; x < w - .001; x += s) p.push([x, 0], [x + .052, 0], [x + .066, d], [x + .1, d]); p.push([w, 0]); const q = p.map(([x, y]) => new THREE.Vector2(Math.min(x, w), y)), a = new THREE.Shape([...q, ...q.slice().reverse().map(v => new THREE.Vector2(v.x, v.y - .003))]), g = new THREE.ExtrudeGeometry(a, { depth: h, bevelEnabled: false }); g.rotateX(-Math.PI / 2); g.translate(-w / 2, 0, 0); return g }
  const run = (w, h, x, m, z, y = .1) => { const o = mesh(sheet(w, h), m, x, y, z); o.scale.z = -1; o.material.side = THREE.DoubleSide; return o }
  let sig = '', cur = 0, W0 = 4
  gate = () => {
    paint.color.set(RAL.find(r => r[0] === st.c)[1]); frame.color.set(RAL.find(r => r[0] === st.c)[1]).multiplyScalar(st.c === '9003' ? .9 : .74)
    const s = [st.w, st.h, st.f].join(); if (s === sig) return; sig = s; clear(G); clear(leaf)
    const w = W0 = st.w / 1000, h = st.h / 1000, L = w + .3, py = h + .32, tail = Math.min(w * .42, 2.3), v = (x, y, z = 0) => new THREE.Vector3(x, y, z); drive.scale.x = w + .5; drive.material.map.repeat.x = (w + .5) * 1.0
    const post = x => { const b = brick(1, py / .62); G.add(box(.42, py, .42, b, x, py / 2, .02), box(.54, .07, .54, conc, x, py + .035, .02)); const c = mesh(new THREE.ConeGeometry(.36, .2, 4), cap, x, py + .17, .02); c.rotation.y = Math.PI / 4; G.add(c) }
    const px = w / 2 + .21; post(-px); post(px)
    // забор той же зашивки по обе стороны
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const sw = 2.6, x = s * (px + .21 + sw / 2 + i * (sw + .42)); G.add(box(sw, .3, .24, conc, x, .15, .02)); if (st.f === 'grid') bars(G, sw, h - .28, x, .34, .02, .06); else G.add(run(sw, h - .3, x, paint, .05, .32)); G.add(box(sw, .05, .05, frame, x, h + .03, .0)); const e = s * (px + .42 + sw + i * (sw + .42)), b = brick(1, py / .62); G.add(box(.42, py, .42, b, e, py / 2, .02), box(.54, .07, .54, conc, e, py + .035, .02)) }
    // полотно с противовесом, едет за забор
    const z = -.36, y0 = .1, F = .06; leaf.add(box(L + tail, .075, .07, steel, tail / 2, y0 + .02, z)); const e = (a, b) => leaf.add(bar(a, b, F, F, frame))
    e(v(-L / 2, y0, z), v(-L / 2, h, z)); e(v(L / 2, y0, z), v(L / 2, h, z)); e(v(-L / 2, h, z), v(L / 2, h, z)); e(v(-L / 2, y0 + .1, z), v(L / 2, y0 + .1, z)); e(v(L / 2, h, z), v(L / 2 + tail, y0 + .05, z)); e(v(-L / 2, h / 2, z - .02), v(L / 2, h / 2, z - .02)); e(v(0, y0, z - .02), v(0, h, z - .02))
    // выше 2 м каркас усиливают диагоналями
    if (h > 2) for (const [a, b] of [[-L / 2, 0], [0, L / 2]]) { leaf.add(bar(v(a, y0 + .1, z - .03), v(b, h, z - .03), .035, .035, frame), bar(v(a, h, z - .03), v(b, y0 + .1, z - .03), .035, .035, frame)) }
    if (st.f === 'grid') bars(leaf, L - .06, h - y0 - .16, 0, y0 + .13, z + .02, 0); else { leaf.add(run(L - .02, h - y0 - .05, 0, paint, z + .05, y0 + .06)); if (st.f === 'two') leaf.add(run(L - .02, h - y0 - .05, 0, paint, z - .06, y0 + .06)) }
    // роликовые опоры, привод, лампа
    G.add(box(.34, .1, .24, steel, px + .45, .05, z), box(.34, .1, .24, steel, px + .45 + Math.min(1.5, tail), .05, z), box(.26, .34, .2, std(0xe9ebec, .5), px + .45, .3, z - .28), box(.1, h + .1, .1, frame, -px + .28, h / 2, z - .1)); const l = mesh(new THREE.CylinderGeometry(.06, .06, .12, 16), lampM, px, py + .33, .02); G.add(l)
    V.r = 10.6 + (w - 4) * 1.3 + (h - 2) * 1.6; V.t.set(.7, h * .5 + .42, 0)
  }
  function bars(g, w, h, x, y, z, dep) { const n = Math.round(w / .12), o = new THREE.InstancedMesh(new THREE.BoxGeometry(.018, h, .018), frame, n), m = new THREE.Matrix4(); for (let i = 0; i < n; i++) o.setMatrixAt(i, m.makeTranslation(x - w / 2 + (i + .5) * w / n, y + h / 2, z)); o.castShadow = true; g.add(o, box(w, .03, .03, frame, x, y + h * .86, z), box(w, .03, .03, frame, x, y + .12, z)) }
  let pos = 0, sp = 0; go()
  S.onFrame((dt, t) => {
    const goal = st.open ? W0 + .1 : 0, d = goal - pos; if (calm) pos = goal; else { const want = Math.sign(d) * Math.min(1.7, Math.abs(d) * 1.9); sp += (want - sp) * Math.min(1, dt * 3.2); pos += sp * dt } // разгон и мягкая остановка
    leaf.position.x = pos; const run = Math.abs(d) > .04; lampM.emissiveIntensity = run && Math.sin(t * 9) > 0 ? 2.4 : 0
  })
  if (!calm) setTimeout(() => { if (!st.open) { st.open = true; go() } }, 1500)
}
