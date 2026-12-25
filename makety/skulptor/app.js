import { THREE, $, el, rub, data, choice, form, tex, mesh, box, std, clear, stage, flat } from './core.js'
const D = await data(), st = { i: 1, k: 'g' }; let draw = null
// контуры стел сняты с карточек прайса: x от -0,5 до 0,5 ширины, y от 0 до 1 высоты
const F = {
  rect: c => { c.moveTo(-.5, 0); c.lineTo(.5, 0); c.lineTo(.5, 1); c.lineTo(-.5, 1) },
  arch: c => { c.moveTo(-.5, 0); c.lineTo(.5, 0); c.lineTo(.5, .77); c.bezierCurveTo(.46, .91, .3, 1, 0, 1); c.bezierCurveTo(-.3, 1, -.46, .91, -.5, .77) },
  round: c => { c.moveTo(-.5, 0); c.lineTo(.5, 0); c.lineTo(.5, .75); c.bezierCurveTo(.5, .888, .276, 1, 0, 1); c.bezierCurveTo(-.276, 1, -.5, .888, -.5, .75) },
  bevel: c => { c.moveTo(-.36, 0); c.lineTo(.4, 0); c.lineTo(.5, .94); c.lineTo(.34, 1); c.lineTo(-.42, 1); c.lineTo(-.5, .97) },
  wave: c => { c.moveTo(-.46, 0); c.lineTo(.5, 0); c.lineTo(.5, .93); c.bezierCurveTo(.4, .985, .3, 1, .2, 1); c.bezierCurveTo(-.02, 1, -.1, .925, -.28, .925); c.bezierCurveTo(-.38, .925, -.45, .94, -.5, .95) },
  dome: c => { c.moveTo(-.5, 0); c.lineTo(.5, 0); c.lineTo(.5, .76); c.bezierCurveTo(.5, .8, .46, .815, .38, .82); c.bezierCurveTo(.4, .87, .32, .895, .24, .89); c.bezierCurveTo(.23, .935, .08, .93, 0, 1); c.bezierCurveTo(-.08, .93, -.23, .935, -.24, .89); c.bezierCurveTo(-.32, .895, -.4, .87, -.38, .82); c.bezierCurveTo(-.46, .815, -.5, .8, -.5, .76) },
  broad: c => { c.moveTo(-.46, 0); c.lineTo(.46, 0); c.lineTo(.5, .8); c.bezierCurveTo(.3, .84, .2, 1, 0, 1); c.bezierCurveTo(-.2, 1, -.3, .84, -.5, .8) },
}
const svg = s => { const [h, w] = s.st, p = []; F[s.f]({ moveTo: (x, y) => p.push(`M${x * w},${-y * h}`), lineTo: (x, y) => p.push(`L${x * w},${-y * h}`), bezierCurveTo: (...a) => p.push('C' + a.map((v, i) => i % 2 ? -v * h : v * w).join(' ')) }); const e = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); e.setAttribute('viewBox', `${-w / 2 - 2} ${-h} ${w + 4} ${h}`); e.setAttribute('aria-hidden', 'true'); const q = document.createElementNS('http://www.w3.org/2000/svg', 'path'); q.setAttribute('d', p.join('') + 'Z'); e.append(q); return e }
const list = D.sets.map((s, i) => { const b = el('button'), t = el('span'); b.type = 'button'; t.append(el('b', '', s.t), el('i', '', rub(s.g))); b.append(svg(s), t); b.addEventListener('click', () => { st.i = i; if (!s.k) st.k = 'g'; go() }); $('#forms').append(b); return b })
const tile = choice('#tile', [{ k: 'g', t: 'Плитка гранит' }, { k: 'k', t: 'Керамическая' }], k => { st.k = k; go() })
function go() {
  const s = D.sets[st.i], sum = st.k === 'g' ? s.g : s.k; list.forEach((b, i) => b.setAttribute('aria-pressed', i === st.i)); tile.set(st.k); tile.off(k => k === 'k' && !s.k)
  $('#nm').textContent = `${s.t}, комплект № ${s.n}`; $('#sum').textContent = rub(sum); $('#rows').replaceChildren(...s.r.map(([a, p]) => { const d = el('div'), t = a === 'tile'; d.append(el('dt', '', t ? st.k === 'g' ? 'Плитка гранитная' : 'Плитка керамическая' : a), el('dd', '', t && st.k === 'k' ? 'в сумме' : rub(p))); return d }))
  $('#vz').textContent = `Первый взнос 25 %: ${rub(Math.round(sum / 4))}`; draw?.()
}
form(() => { const s = D.sets[st.i]; return `${s.t}, комплект № ${s.n}, плитка ${st.k === 'g' ? 'гранитная' : 'керамическая'}, ${rub(st.k === 'g' ? s.g : s.k)}` })
go()
const S = stage($('#model'), { fov: 24, target: [0, .55, .1], r: 5.4, start: [.5, 1.25], phi: [.95, 1.5], theta: [-1.3, 1.3], wide: 1.12, sway: .1, env: .5, sun: { p: [-1.7, 5.4, 2.6], k: 1.9, c: 0xfff6ea, s: 2.4, soft: 7 }, hemi: [0xffffff, 0xb9b5ad, .75] })
if (!S) flat(); else {
  const { scene, V } = S, root = new THREE.Group(); scene.add(root); let seed = 9; const R = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const speck = (base, dots, n) => tex(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { g.fillStyle = dots[i % dots.length]; const r = .5 + R() * 1.3; g.fillRect(R() * w, R() * h, r, r) } })
  const gran = new THREE.MeshPhysicalMaterial({ map: speck('#1b1c1e', ['#2b2d30', '#3a3d41', '#101112', '#4a4e53'], 9000), roughness: .16, ior: 2.1, clearcoat: .6, clearcoatRoughness: .05, envMapIntensity: 1.9 }), edge = new THREE.MeshPhysicalMaterial({ map: gran.map, roughness: .3, ior: 1.9, clearcoat: .3, envMapIntensity: 1.7 })
  const tG = new THREE.MeshPhysicalMaterial({ map: speck('#2a2322', ['#3b2f2d', '#4b3c39', '#191514', '#59504d'], 9000), roughness: .2, ior: 1.8, clearcoat: .6, clearcoatRoughness: .08, envMapIntensity: 1.2 }), tK = std(0x9a9c9b, .5, 0, { map: speck('#b9bab8', ['#a5a6a4', '#c9cac8'], 5000) })
  const conc = new THREE.MeshStandardMaterial({ map: speck('#b8b4ab', ['#a29e95', '#cbc7be', '#8f8b83', '#d6d2c9'], 14000), roughness: .95 }), soil = std(0x4a3d32, 1), blade = std(0x5f7a45, .9, 0, { side: THREE.DoubleSide })
  const floor = mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: .2 }), 0, 0, 0, false); floor.rotation.x = -Math.PI / 2; scene.add(floor)
  const carve = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, opacity: .8 })
  const mark = two => tex(two ? 1024 : 512, two ? 576 : 640, (g, w, h) => { g.clearRect(0, 0, w, h); for (const x of two ? [w * .26, w * .74] : [w / 2]) { const rx = two ? 92 : 122, ry = two ? 122 : 162, y = h * (two ? .3 : .33); g.strokeStyle = 'rgba(222,222,218,.85)'; g.lineWidth = 2.6; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.stroke(); g.lineWidth = 5; for (const [k, l] of [[.72, 1], [.79, .74], [.88, .52]]) { const q = 150 * l; g.beginPath(); g.moveTo(x - q, h * k); g.lineTo(x + q, h * k); g.stroke() } } })
  const m1 = mark(false), m2 = mark(true); let sig = ''
  draw = () => {
    const s = D.sets[st.i], key = st.i + st.k; if (key === sig) return; sig = key; clear(root)
    const c = v => v / 100, [H, W, T] = s.st.map(c), [bl, bw] = s.base.map(c), t = st.k === 'g' ? tG : tK, top = .15 + .02, zb = -bl / 2
    root.add(box(bw, .15, bl, conc, 0, .075, 0)); const nx = Math.round(bw / .3), nz = Math.round(bl / .6); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) root.add(box(bw / nx - .003, .02, bl / nz - .003, t, -bw / 2 + (i + .5) * bw / nx, .16, zb + (j + .5) * bl / nz))
    const [pw, pd, ph] = s.po.map(c), pz = zb + .2; root.add(box(pw, ph, pd, gran, 0, top + ph / 2, pz))
    const sh = new THREE.Shape(); F[s.f]({ moveTo: (x, y) => sh.moveTo(x * W, y * H), lineTo: (x, y) => sh.lineTo(x * W, y * H), bezierCurveTo: (a, b, d, e, x, y) => sh.bezierCurveTo(a * W, b * H, d * W, e * H, x * W, y * H) }); sh.closePath()
    const g = new THREE.ExtrudeGeometry(sh, { depth: T - .012, bevelEnabled: true, bevelThickness: .006, bevelSize: .005, bevelSegments: 2, curveSegments: 28 }), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) * 2.2 + p.getZ(i), p.getY(i) * 2.2); root.add(mesh(g, [gran, edge], 0, top + ph + .003, pz - T / 2 + .006))
    const two = s.f === 'broad'; carve.map = two ? m2 : m1; const k = two ? .8 : .72, e = mesh(new THREE.PlaneGeometry(W * k, two ? H * .74 : W * k * 1.25), carve, two ? 0 : .01 * W, top + ph + H * (two ? .4 : .46), pz + T / 2 + .003, false); e.receiveShadow = false; root.add(e)
    const z0 = pz + pd / 2
    if (s.cv) { const [l, w] = s.cv.map(c), q = .08; root.add(box(q, q, l, gran, -w / 2 + q / 2, top + q / 2, z0 + l / 2), box(q, q, l, gran, w / 2 - q / 2, top + q / 2, z0 + l / 2), box(w - 2 * q, q, q, gran, 0, top + q / 2, z0 + l - q / 2)); const iw = w - 2 * q, il = l - q; root.add(box(iw, .05, il, soil, 0, top + .025, z0 + il / 2))
      const n = Math.round(iw * il * 9000), o = new THREE.InstancedMesh(new THREE.ConeGeometry(.0035, 1, 3), blade, n), d = new THREE.Object3D(), col = new THREE.Color(); for (let i = 0; i < n; i++) { const h = .035 + R() * .035; d.position.set((R() - .5) * (iw - .01), top + .05 + h / 2, z0 + .005 + R() * (il - .01)); d.rotation.set((R() - .5) * .7, R() * 3, (R() - .5) * .7); d.scale.set(1, h, 1); d.updateMatrix(); o.setMatrixAt(i, d.matrix); o.setColorAt(i, col.setHSL(.25 + R() * .05, .34 + R() * .12, .17 + R() * .12)) } blade.color.set(0xffffff); o.receiveShadow = true; root.add(o) }
    if (s.pl) { const [l, w] = s.pl.map(c); root.add(box(w + .1, .012, l + .02, gran, 0, top + .006, z0 + l / 2), box(w, .05, l, gran, 0, top + .037, z0 + l / 2)) }
    V.t.set(0, (top + ph + H) * .43, .05); V.r = 3.2 + H * 1.05 + (bw - .9) * 1.3 + (bl - 1.5) * 2.4
  }
  draw()
}
