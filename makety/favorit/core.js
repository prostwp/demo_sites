// Общее для всех макетов ниши: сцена, вращение, кнопки, форма. Сама вещь на экране лежит в сцене компании.
import * as THREE from 'three'
import { OrbitControls } from './vendor/addons/controls/OrbitControls.js'
import { RoomEnvironment } from './vendor/addons/environments/RoomEnvironment.js'
export { THREE }
export const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)]
export const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e }
export const rub = n => n.toLocaleString('ru-RU').replace(/\s/g, '\u00a0') + '\u00a0₽'
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
export const data = async () => (await fetch('data.json')).json()

// ряд кнопок с одним выбранным: items = [{k, t, c?}] , set(k) отмечает
export function choice(box, items, on) {
  const b = items.map(i => { const e = el('button', i.c || '', i.t); e.type = 'button'; if (i.a) { e.setAttribute('aria-label', i.a); e.title = i.a } if (i.sw) e.style.setProperty('--c', i.sw); e.addEventListener('click', () => on(i.k)); $(box).append(e); return e })
  return { b, set: k => b.forEach((e, n) => e.setAttribute('aria-pressed', items[n].k === k)), off: f => b.forEach((e, n) => { e.disabled = f(items[n].k) }) }
}
export function form(text) {
  const msg = $('[name=msg]'); let auto = ''
  $('#go')?.addEventListener('click', () => { if (!msg.value.trim() || msg.value === auto) msg.value = auto = text() })
  $('#form').addEventListener('submit', e => { e.preventDefault(); const t = e.target.elements.tel, n = $('#fnote'), bad = t.value.replace(/\D/g, '').length < 11; n.classList.toggle('bad', bad); n.textContent = bad ? 'Проверьте телефон: нужно 11 цифр.' : 'Форма работает. Это макет, заявка никуда не отправлена.'; if (bad) t.focus() })
}
export function tex(w, h, draw, rx = 1, ry = 1, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h)
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t
}
export const mesh = (g, m, x = 0, y = 0, z = 0, sh = true) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = sh; o.receiveShadow = true; return o }
export const box = (w, h, d, m, x, y, z, sh) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, sh)
export const std = (color, roughness = .8, metalness = 0, o = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...o })
// брус между двумя точками
export function bar(a, b, w, d, m) { const v = new THREE.Vector3().subVectors(b, a), o = box(w, v.length(), d, m); o.position.copy(a).addScaledVector(v, .5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.clone().normalize()); return o }
export function clear(g) { g.traverse(o => o.geometry?.dispose()); g.clear() }

export function stage(canvas, o) {
  let renderer; try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, stencil: !!o.stencil, powerPreference: 'high-performance' }) } catch (e) { return null }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.toneMapping = o.tone ?? THREE.NeutralToneMapping; renderer.toneMappingExposure = o.exposure || 1
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap
  const scene = new THREE.Scene(), pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = o.env ?? .7
  const camera = new THREE.PerspectiveCamera(o.fov || 28, 1, .1, 200), controls = new OrbitControls(camera, canvas)
  controls.enableZoom = controls.enablePan = false; controls.enableDamping = !calm; controls.dampingFactor = .08; controls.rotateSpeed = .55
  controls.minPolarAngle = o.phi[0]; controls.maxPolarAngle = o.phi[1]; if (o.theta) { controls.minAzimuthAngle = o.theta[0]; controls.maxAzimuthAngle = o.theta[1] }
  canvas.style.touchAction = 'pan-y'
  const V = { r: o.r, t: new THREE.Vector3(...o.target), a: o.start[0], p: o.start[1] }, s = new THREE.Spherical(o.r, o.start[1], o.start[0]); let mine = false
  controls.target.copy(V.t); camera.position.copy(V.t).add(new THREE.Vector3().setFromSpherical(s)); controls.addEventListener('start', () => { mine = true })
  const sun = new THREE.DirectionalLight(o.sun?.c ?? 0xffffff, o.sun?.k ?? 2.2); sun.position.set(...(o.sun?.p || [-4, 6, 4])); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048)
  const q = o.sun?.s || 5; Object.assign(sun.shadow.camera, { left: -q, right: q, top: q, bottom: -q, near: .5, far: q * 6 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02; sun.shadow.radius = o.sun?.soft ?? 5; scene.add(sun, sun.target)
  scene.add(new THREE.HemisphereLight(o.hemi?.[0] ?? 0xffffff, o.hemi?.[1] ?? 0xd0ccc4, o.hemi?.[2] ?? .9))
  let w = 1, h = 1; const size = () => { const r = canvas.getBoundingClientRect(); w = Math.max(1, r.width); h = Math.max(1, r.height); renderer.setSize(w, h, false); camera.aspect = w / h; const x = o.shift?.(w, h) || 0; x ? camera.setViewOffset(w, h, x, 0, w, h) : camera.clearViewOffset(); camera.updateProjectionMatrix() }
  new ResizeObserver(size).observe(canvas); size()
  let vis = true; new IntersectionObserver(([e]) => { vis = e.isIntersecting }).observe(canvas)
  const F = []; let last = performance.now()
  const frame = now => {
    requestAnimationFrame(frame); if (!vis) return; const dt = Math.min(.05, (now - last) / 1000); last = now; const k = calm ? 1 : 1 - Math.pow(.004, dt)
    F.forEach(f => f(dt, now / 1000, k))
    controls.target.lerp(V.t, k); s.setFromVector3(camera.position.clone().sub(controls.target))
    const near = Math.max(1, (o.wide || 1.2) / (w / h)); s.radius += (V.r * near - s.radius) * k
    if (!mine) { const wob = calm ? 0 : (o.sway ?? .12) * Math.sin(now / 4200); s.theta += (V.a + wob - s.theta) * k; s.phi += (V.p - s.phi) * k }
    camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(s)); controls.update(); renderer.render(scene, camera)
  }
  requestAnimationFrame(frame)
  return { scene, camera, renderer, sun, V, onFrame: f => F.push(f), touched: () => mine }
}
// 3D не поднялось: показываем готовый кадр, расчёт и форма работают
export const flat = () => document.body.classList.add('flat')
