// Общий движок сцен ниши «дома»: свет, камера, плавные переходы. Сцена компании лежит в своём файле
import * as THREE from 'three';
import { RoomEnvironment } from './vendor/addons/environments/RoomEnvironment.js';
import { OrbitControls } from './vendor/addons/controls/OrbitControls.js';
export { THREE };
export const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const EASE = { out: t => 1 - Math.pow(1 - t, 3), io: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, lin: t => t, back: t => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2) };

export function tex(w, h, draw, rep) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(...rep); return t;
}
let seed = 11; export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
// лёгкая неровность штукатурки, бетона, земли
export const grain = (hex, k = .06, n = 5000, s = 256) => tex(s, s, (g, w, h) => { g.fillStyle = hex; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '0,0,0' : '255,255,255'},${rnd() * k})`; const r = 1 + rnd() * 3; g.fillRect(rnd() * w, rnd() * h, r, r); } });
export const planks = (hex, n = 8, s = 256) => tex(s, s, (g, w, h) => { const c = new THREE.Color(hex); for (let i = 0; i < n; i++) { const d = c.clone().multiplyScalar(.86 + rnd() * .24); g.fillStyle = '#' + d.getHexString(); g.fillRect(0, i * h / n, w, h / n); for (let k = 0; k < 9; k++) { g.strokeStyle = `rgba(40,20,5,${rnd() * .16})`; g.beginPath(); const y = (i + rnd()) * h / n; g.moveTo(0, y); g.bezierCurveTo(w * .3, y + 3, w * .6, y - 3, w, y); g.stroke(); } g.fillStyle = 'rgba(20,10,0,.35)'; g.fillRect(0, (i + 1) * h / n - 2, w, 2); } });

export function scena(canvas, o) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, stencil: !!o.stencil, powerPreference: 'high-performance', preserveDrawingBuffer: /snap/.test(location.hash) }); } catch (e) { return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 800 ? 1.75 : 2)); renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = o.exposure || 1;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.localClippingEnabled = !!o.clip;
  const scene = new THREE.Scene(), pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = o.env ?? .55;
  const camera = new THREE.PerspectiveCamera(o.fov || 30, 1, .1, 400), controls = new OrbitControls(camera, canvas);
  controls.enableZoom = controls.enablePan = false; controls.enableDamping = !REDUCE; controls.dampingFactor = .07; controls.rotateSpeed = .55;
  controls.minPolarAngle = o.polar?.[0] ?? .7; controls.maxPolarAngle = o.polar?.[1] ?? 1.5; if (o.az) { controls.minAzimuthAngle = o.az[0]; controls.maxAzimuthAngle = o.az[1]; }
  canvas.style.touchAction = 'pan-y'; let moved = false; controls.addEventListener('start', () => { moved = true; canvas.dispatchEvent(new Event('moved')); });
  const hemi = new THREE.HemisphereLight(o.sky || 0xffffff, o.ground || 0xcfc8bc, o.hemi ?? .9), sun = new THREE.DirectionalLight(o.sunColor || 0xfff1dd, o.sun ?? 2.4), R = o.shadow || 12;
  sun.position.set(...(o.sunPos || [-8, 14, 9])); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: 1, far: R * 6 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = o.nb ?? .03; sun.shadow.radius = 5; scene.add(hemi, sun, sun.target);

  const tw = new Set(), ticks = [];
  // плавное изменение: fn получает 0..1
  function tween(dur, fn, delay = 0, ease = EASE.out, done) { if (REDUCE) { fn(1); done?.(); return { stop() {} }; } const t = { t: -delay, dur, fn, ease, done }; tw.add(t); return { stop() { tw.delete(t); } }; }
  const target = new THREE.Vector3(), pos = new THREE.Vector3(); let camT = null;
  function view(p, t, dur = 0, wideFov) {
    const p0 = camera.position.clone(), t0 = controls.target.clone(), p1 = new THREE.Vector3(...p), t1 = new THREE.Vector3(...t); camT?.stop();
    if (!dur) { camera.position.copy(p1); controls.target.copy(t1); controls.update(); return; }
    controls.enabled = false; camT = tween(dur, k => { camera.position.lerpVectors(p0, p1, k); controls.target.lerpVectors(t0, t1, k); }, 0, EASE.io, () => { controls.enabled = true; });
  }
  let w = 1, h = 1; const A = o.aspect || 1.5;
  function resize() {
    const r = canvas.getBoundingClientRect(); if (!r.width) return; w = r.width; h = r.height; renderer.setSize(w, h, false); camera.aspect = w / h;
    const f = THREE.MathUtils.degToRad(o.fov || 30); camera.fov = THREE.MathUtils.radToDeg(camera.aspect < A ? 2 * Math.atan(Math.tan(f / 2) * A / camera.aspect) : f); // по ширине предмет не режется
    const s = o.shift?.(w, h); if (s) camera.setViewOffset(w, h, s[0] * w, s[1] * h, w, h); else camera.clearViewOffset(); camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(canvas);
  let vis = true; new IntersectionObserver(([e]) => { vis = e.isIntersecting; }).observe(canvas);
  let last = performance.now(), time = 0;
  function frame(now) {
    requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000); last = now; if (!vis) return; time += dt;
    for (const t of [...tw]) { t.t += dt; if (t.t < 0) continue; const k = Math.min(1, t.t / t.dur); t.fn(t.ease(k)); if (k >= 1) { tw.delete(t); t.done?.(); } }
    for (const f of ticks) f(dt, time); controls.update(); renderer.render(scene, camera);
  }
  const S = { THREE, scene, camera, controls, renderer, sun, hemi, tween, view, resize, start() { resize(); requestAnimationFrame(frame); }, tick: f => ticks.push(f), get moved() { return moved; } };
  S.std = (color, rough = .8, metal = 0, more) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...more });
  S.box = (p, mat, w, h, d, x = 0, y = 0, z = 0, sh = true) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = sh; p.add(m); return m; };
  S.cyl = (p, mat, r, len, a, b, seg = 14) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, seg), mat); m.castShadow = m.receiveShadow = true; p.add(m); if (a) S.rod(m, a, b); else m.scale.y = len; return m; };
  S.rod = (m, a, b) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A); m.position.copy(A).addScaledVector(d, .5); m.scale.y = d.length() || .001; m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); };
  S.floor = (size, op = .25, y = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.ShadowMaterial({ opacity: op })); m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true; scene.add(m); return m; };
  S.clear = g => { g.traverse(o => o.geometry?.dispose()); g.clear(); };
  // куда на экране попадает точка сцены (для подписей поверх холста)
  S.project = v => { const p = v.clone().project(camera); return [(p.x + 1) / 2 * w, (1 - p.y) / 2 * h, p.z]; };
  return S;
}
