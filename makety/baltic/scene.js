// Общая сцена для макетов со своим первым экраном: рендер, свет, камера с плавным перелётом, пауза вне экрана
import * as THREE from 'three';
import { RoomEnvironment } from './vendor/addons/environments/RoomEnvironment.js';
import { OrbitControls } from './vendor/addons/controls/OrbitControls.js';
export { THREE };
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export function tex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; if (repeat) t.repeat.set(...repeat); return t;
}
export function rnd(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }
// волокно дерева: длинные плавные линии вдоль доски
export const grain = (hex, o = {}) => tex(o.w || 512, o.h || 1024, (g, w, h) => {
  const r = rnd(o.seed || 11), c = new THREE.Color(hex); g.fillStyle = '#' + c.getHexString(); g.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(${r() < .5 ? '255,235,205' : '40,20,8'},${r() * .07})`; g.fillRect(r() * w, 0, 10 + r() * 60, h); }
  for (let i = 0; i < (o.n || 210); i++) { const x = r() * w, a = 4 + r() * 12; g.strokeStyle = `rgba(${o.dark || '45,24,10'},${.05 + r() * (o.k || .2)})`; g.lineWidth = .6 + r() * 1.8; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + a, h * .3, x - a, h * .65, x + (r() - .5) * 8, h); g.stroke(); }
});
export function stage(canvas, o) {
  let renderer; try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = o.exposure || 1;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(); scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = o.env ?? .7;
  const camera = new THREE.PerspectiveCamera(o.fov || 28, 1, o.near || .1, o.far || 200), controls = new OrbitControls(camera, canvas);
  controls.enableZoom = controls.enablePan = false; controls.enableDamping = !calm; controls.dampingFactor = .08; controls.rotateSpeed = .6;
  [controls.minAzimuthAngle, controls.maxAzimuthAngle] = o.az || [-1, 1]; [controls.minPolarAngle, controls.maxPolarAngle] = o.pol || [1, 1.6];
  canvas.style.touchAction = 'pan-y';
  const goal = { t: new THREE.Vector3(...o.target), theta: o.theta || 0, phi: o.phi || 1.4, r: o.r }, sph = new THREE.Spherical(goal.r, goal.phi, goal.theta), ticks = [];
  controls.target.copy(goal.t); let own = false, w = 1, h = 1, seen = true, last = performance.now();
  controls.addEventListener('start', () => { own = true; });
  const key = new THREE.DirectionalLight(o.sun || 0xfff1df, o.sunK ?? 2.2); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0004; key.shadow.normalBias = o.nb || .02; key.shadow.radius = 5;
  key.position.set(...(o.sunAt || [-4, 6, 4])); const b = o.box || 4; Object.assign(key.shadow.camera, { left: -b, right: b, top: b, bottom: -b, near: .5, far: b * 8 }); scene.add(key, key.target, new THREE.HemisphereLight(o.sky || 0xffffff, o.ground || 0xd8d2c8, o.hemi ?? .9));
  const size = () => { const q = canvas.getBoundingClientRect(); w = Math.max(1, q.width); h = Math.max(1, q.height); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  new ResizeObserver(size).observe(canvas); size(); new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(canvas);
  camera.position.copy(goal.t).add(new THREE.Vector3().setFromSpherical(sph));
  function frame(now) {
    requestAnimationFrame(frame); if (!seen) { last = now; return; }
    const dt = Math.min(.05, (now - last) / 1000), k = calm ? 1 : 1 - Math.pow(o.slow || .02, dt); last = now;
    controls.target.lerp(goal.t, k); const off = camera.position.clone().sub(controls.target); sph.setFromVector3(off);
    // на узком экране отъезжаем так, чтобы предмет поместился по ширине
    const want = goal.r * Math.max(1, (o.fit || 1) / (w / h)); sph.radius += (want - sph.radius) * k;
    if (!own) { const sway = calm ? 0 : (o.sway ?? .16) * Math.sin(now / 4200); let d = goal.theta + sway - sph.theta; d = ((d + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; sph.theta += d * k; sph.phi += (goal.phi - sph.phi) * k; }
    camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(sph)); controls.update();
    for (const f of ticks) f(dt, now / 1000, k); renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);
  return { THREE, scene, camera, controls, renderer, key, tick: f => ticks.push(f), aspect: () => w / h,
    look(p) { if (p.target) goal.t.set(...p.target); if (p.theta != null) goal.theta = p.theta; if (p.phi != null) goal.phi = p.phi; if (p.r) goal.r = p.r; if (p.reset !== false) own = false; if (p.jump) { controls.target.copy(goal.t); sph.set(goal.r * Math.max(1, (o.fit || 1) / (w / h)), goal.phi, goal.theta); camera.position.copy(goal.t).add(new THREE.Vector3().setFromSpherical(sph)); } } };
}
export const box = (w, h, d, m, x, y, z, p, sh = true) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = sh; p?.add(q); return q; };
export const wipe = g => { g.traverse(o => { o.geometry?.dispose(); }); g.clear(); };
