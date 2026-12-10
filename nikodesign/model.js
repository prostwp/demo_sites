// Окно как архитектурный макет: фрагмент стены в разрезе, окно, подоконник и отлив.
// Светлая «студийная» подача, модель можно поворачивать. three.js r186.
import * as THREE from 'three';
import { RoundedBoxGeometry } from './vendor/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from './vendor/addons/environments/RoomEnvironment.js';
import { OrbitControls } from './vendor/addons/controls/OrbitControls.js';

export const FINISH = {
  white:  { name: 'Белый', hex: 0xf6f6f3, rough: 0.32 },
  oak:    { name: 'Золотой дуб', hex: 0xa8692f, rough: 0.6, wood: true },
  walnut: { name: 'Орех', hex: 0x5a3a26, rough: 0.6, wood: true },
  anthr:  { name: 'Антрацит', hex: 0x3a4045, rough: 0.5 },
};
export const PROFILE = { 58: { cham: 3 }, 70: { cham: 5 }, 82: { cham: 6 } };
const WIDTH = { 1: 0.9, 2: 1.45, 3: 2.05 };
const WIN_H = 1.42, SILL = 0.82, WALL_T = 0.42, WALL_H = 2.5, WIN_Z = -0.16;

function tex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
// штриховка разреза стены, как на архитектурном чертеже
const hatch = () => tex(256, 256, (g, w, h) => {
  g.fillStyle = '#d9d4cb'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(60,55,48,.35)'; g.lineWidth = 2;
  for (let i = -h; i < w; i += 18) { g.beginPath(); g.moveTo(i, h); g.lineTo(i + h, 0); g.stroke(); }
});
const wood = hex => tex(256, 256, (g, w, h) => {
  const c = new THREE.Color(hex); g.fillStyle = '#' + c.getHexString(); g.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(30,15,5,${Math.random() * 0.22})`; g.lineWidth = 1 + Math.random() * 2; g.beginPath(); const y = Math.random() * h; g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + 6, w * 0.6, y - 6, w, y + 2); g.stroke(); }
});

export function createModel(canvas, opts = {}) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.75;

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);
  camera.position.set(2.6, 2.1, 5.6);
  const controls = new OrbitControls(camera, canvas);
  controls.target.set(0, 1.22, -0.2);
  controls.enableZoom = false; controls.enablePan = false; controls.enableDamping = true; controls.dampingFactor = 0.08;
  controls.minPolarAngle = 1.05; controls.maxPolarAngle = 1.62;
  controls.minAzimuthAngle = -1.0; controls.maxAzimuthAngle = 1.0;
  controls.rotateSpeed = 0.6;
  let userMoved = false;
  controls.addEventListener('start', () => { userMoved = true; });

  // свет: мягкая студия + солнце для теней
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d2c8, 0.9));
  const sun = new THREE.DirectionalLight(0xfff4e6, 2.2);
  sun.position.set(-3.8, 5.5, 3.2); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -2, near: 1, far: 20 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02; sun.shadow.radius = 5;
  scene.add(sun);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.2 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  const clay = new THREE.MeshStandardMaterial({ color: 0xf1eee8, roughness: 0.92 });
  const cut = new THREE.MeshStandardMaterial({ map: hatch(), roughness: 1 });
  const sillMat = new THREE.MeshStandardMaterial({ color: 0xfbfbf9, roughness: 0.25 });
  const dripMat = new THREE.MeshStandardMaterial({ color: 0xc9ced3, metalness: 0.6, roughness: 0.35 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xb9d3ea, roughness: 0.02, metalness: 0, transparent: true, opacity: 0.22, envMapIntensity: 1.6, depthWrite: false });
  const spacerMat = new THREE.MeshStandardMaterial({ color: 0x8b9096, metalness: 0.7, roughness: 0.35 });
  const handleMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f2, roughness: 0.3 });
  const sealMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.8 });

  const root = new THREE.Group(); scene.add(root);
  let sash = null;

  function build(st) {
    root.clear(); sash = null;
    const w = WIDTH[st.sashes], d = st.profile / 1000, F = 0.062, S = 0.07;
    const ww = w + 1.1; // ширина фрагмента стены
    // стена: грани разреза заштрихованы, лицевые — гладкая штукатурка
    const mats = [cut, cut, cut, cut, clay, clay];
    const wall = (bw, bh, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, WALL_T), mats); m.position.set(x, y, -WALL_T / 2); m.castShadow = m.receiveShadow = true; root.add(m); };
    const side = (ww - w) / 2;
    wall(side, WALL_H, -w / 2 - side / 2, WALL_H / 2);
    wall(side, WALL_H, w / 2 + side / 2, WALL_H / 2);
    wall(w, SILL, 0, SILL / 2);
    wall(w, WALL_H - SILL - WIN_H, 0, SILL + WIN_H + (WALL_H - SILL - WIN_H) / 2);
    // откосы внутри проёма
    const rev = (bw, bh, bd, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), clay); m.position.set(x, y, z); m.receiveShadow = true; root.add(m); };
    const inD = -WIN_Z, outD = WALL_T + WIN_Z - d;
    for (const [z0, dd] of [[-inD / 2, inD], [-(WALL_T - outD / 2), outD]]) {
      rev(0.01, WIN_H, dd, -w / 2 + 0.005, SILL + WIN_H / 2, z0); rev(0.01, WIN_H, dd, w / 2 - 0.005, SILL + WIN_H / 2, z0);
      rev(w, 0.01, dd, 0, SILL + WIN_H - 0.005, z0);
    }
    // подоконник и отлив
    const sill = new THREE.Mesh(new RoundedBoxGeometry(w + 0.16, 0.035, inD + 0.12, 3, 0.01), sillMat);
    sill.position.set(0, SILL + 0.017, -inD / 2 + 0.06); sill.castShadow = sill.receiveShadow = true; root.add(sill);
    const drip = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, 0.008, outD + 0.08), dripMat);
    drip.position.set(0, SILL - 0.005, -WALL_T + outD / 2 - 0.04); drip.rotation.x = 0.12; drip.castShadow = true; root.add(drip);

    // окно
    const fin = FINISH[st.finish];
    const frameMat = new THREE.MeshStandardMaterial({ color: fin.wood ? 0xffffff : fin.hex, map: fin.wood ? wood(fin.hex) : null, roughness: fin.rough });
    const win = new THREE.Group(); win.position.z = WIN_Z - d / 2; root.add(win);
    const bx = (bw, bh, bd, mat, x, y, z, parent) => { const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
    bx(w, F, d, frameMat, 0, SILL + F / 2, 0, win); bx(w, F, d, frameMat, 0, SILL + WIN_H - F / 2, 0, win);
    bx(F, WIN_H, d, frameMat, -w / 2 + F / 2, SILL + WIN_H / 2, 0, win); bx(F, WIN_H, d, frameMat, w / 2 - F / 2, SILL + WIN_H / 2, 0, win);
    const n = st.sashes, IMP = 0.07, inner = w - 2 * F, cell = (inner - IMP * (n - 1)) / n, ch = WIN_H - 2 * F;
    const operable = n === 1 ? 0 : 1, panes = st.glass === 'one' ? 2 : 3;
    for (let i = 0; i < n; i++) {
      const xL = -w / 2 + F + i * (cell + IMP);
      if (i < n - 1) bx(IMP, ch, d, frameMat, xL + cell + IMP / 2, SILL + WIN_H / 2, 0, win);
      const isOp = i === operable, sw = cell + 0.016, sh = ch + 0.016;
      const tilt = new THREE.Group(); tilt.position.set(xL - 0.008, SILL + F - 0.008, d / 2 - 0.004); win.add(tilt);
      const turn = new THREE.Group(); tilt.add(turn);
      const g = new THREE.Group(); g.position.set(sw / 2, sh / 2, 0); turn.add(g);
      const sd = isOp ? d * 0.9 : d * 0.5, sz = isOp ? 0.012 : -d * 0.2;
      if (isOp) {
        bx(sw, S, sd, frameMat, 0, -sh / 2 + S / 2, sz, g); bx(sw, S, sd, frameMat, 0, sh / 2 - S / 2, sz, g);
        bx(S, sh, sd, frameMat, -sw / 2 + S / 2, 0, sz, g); bx(S, sh, sd, frameMat, sw / 2 - S / 2, 0, sz, g);
        bx(0.03, 0.07, 0.018, handleMat, sw / 2 - S / 2, 0, sz + sd / 2 + 0.01, g);
        const lever = bx(0.022, 0.14, 0.016, handleMat, sw / 2 - S / 2, -0.07, sz + sd / 2 + 0.028, g);
        sash = { tilt, turn, lever };
      } else bx(sw - 0.02, 0.016, 0.016, sealMat, 0, -sh / 2 + 0.05, 0.004, g);
      const gw = sw - (isOp ? 2 * S : 0.02) + 0.02, gh = sh - (isOp ? 2 * S : 0.02) + 0.02;
      for (let k = 0; k < panes; k++) {
        const z = sz - sd / 2 + 0.01 + (k / (panes - 1)) * (sd - 0.02);
        const p = new THREE.Mesh(new THREE.BoxGeometry(gw, gh, 0.004), glassMat); p.position.set(0, 0, z); p.renderOrder = 2; g.add(p);
      }
      bx(gw, 0.012, sd - 0.02, spacerMat, 0, -gh / 2 + 0.006, sz, g); bx(gw, 0.012, sd - 0.02, spacerMat, 0, gh / 2 - 0.006, sz, g);
      bx(0.012, gh, sd - 0.02, spacerMat, -gw / 2 + 0.006, 0, sz, g); bx(0.012, gh, sd - 0.02, spacerMat, gw / 2 - 0.006, 0, sz, g);
    }
    // ширина фрагмента меняется — подстраиваем кадр
    fit = 7.1 + (w - 1.45) * 1.9;
  }

  const state = { sashes: 2, profile: 70, glass: 'two', finish: 'white', mode: 'closed', ...opts.state };
  const cur = { tilt: 0, turn: 0 };
  let fit = 7.1, w = 1, h = 1;
  build(state);

  function resize() {
    const r = canvas.getBoundingClientRect(); w = Math.max(1, r.width); h = Math.max(1, r.height);
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(canvas); resize();
  let visible = true; new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const spherical = new THREE.Spherical();
  let last = performance.now();

  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const k = 1 - Math.pow(0.004, dt);
    const T = { tilt: state.mode === 'tilt' ? 0.13 : 0, turn: state.mode === 'open' ? -1.15 : 0 };
    cur.tilt += (T.tilt - cur.tilt) * k; cur.turn += (T.turn - cur.turn) * k;
    if (sash) { sash.tilt.rotation.x = cur.tilt; sash.turn.rotation.y = cur.turn; sash.lever.rotation.z = state.mode === 'closed' ? 0 : state.mode === 'open' ? Math.PI / 2 : Math.PI; }
    // дистанция под ширину окна и экран; лёгкое «покачивание», пока человек сам не крутил
    const off = camera.position.clone().sub(controls.target); spherical.setFromVector3(off);
    const want = fit * (w / h < 1 ? 1.45 : 1) * (w / h < 1.3 && w / h >= 1 ? 1.12 : 1);
    spherical.radius += (want - spherical.radius) * k;
    if (!userMoved && !reduce) { spherical.theta = 0.38 * Math.sin(now / 4200) + 0.34; spherical.phi = 1.33; }
    camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(spherical));
    controls.update();
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);

  return {
    set(patch) {
      const rebuild = ['sashes', 'profile', 'glass', 'finish'].some(key => patch[key] !== undefined && patch[key] !== state[key]);
      Object.assign(state, patch); if (rebuild) build(state);
    },
    state,
  };
}
