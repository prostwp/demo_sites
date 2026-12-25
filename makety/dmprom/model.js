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
const WIDTH = { 1: 0.9, 2: 1.45, 3: 2.05 };
const WIN_H = 1.42, SILL = 0.34, WALL_T = 0.42, WALL_H = 2.02, WIN_Z = -0.16;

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

// виды за окном: небо, дальний и ближний ряд домов, снег. Рисуются только внутри проёма
const VIEW = {
  day:    { sky: ['#8fb7dd', '#dfeaf3'], far: '#b3c4d6', near: '#7f93aa', lit: null, ground: '#f3f7fb', snow: '#ffffff', sun: 0xfff4e6, amb: 0xffffff, k: 1 },
  sunset: { sky: ['#4f7fae', '#ffc58a'], far: '#a38f9b', near: '#3f4a4d', lit: '#ffd98a', ground: '#e9d9d3', snow: '#ffffff', sun: 0xffe2bd, amb: 0xfff4e6, trees: true, k: .95 },
  taiga:  { sky: ['#6d9cc8', '#f3dccb'], far: '#8fa3b5', near: '#33504a', lit: '#ffd98a', ground: '#eef3f9', snow: '#ffffff', sun: 0xfff0dc, amb: 0xffffff, trees: true, low: .56, k: 1 },
  dusk:   { sky: ['#0f2338', '#d98f6c'], far: '#31455c', near: '#132733', lit: '#ffd27a', ground: '#8fa6bf', snow: '#ffffff', sun: 0xffe3bd, amb: 0xffe9d0, trees: true, low: .56, k: .85 },
  night:  { sky: ['#050b1d', '#1d3a63'], far: '#142444', near: '#0a1429', lit: '#ffcf73', ground: '#31496f', snow: '#e8f1ff', sun: 0xffe3bd, amb: 0xffe9d0, k: .72 },
};
function street(v) {
  const G = new THREE.Group(), mat = (map, transparent) => new THREE.MeshBasicMaterial({ map, transparent, toneMapped: false, depthWrite: !transparent, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.EqualStencilFunc });
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const sky = tex(8, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(.25, v.sky[0]); q.addColorStop(.75, v.sky[1]); g.fillStyle = q; g.fillRect(0, 0, w, h); });
  const add = (map, w, h, y, z, tr, o) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat(map, tr)); m.position.set(0, y, z); m.renderOrder = o; G.add(m); };
  add(sky, 44, 20, 1.5, -13, false, 2);
  const row = (color, n, lo, hi, trees, ground) => tex(2048, 512, (g, w, h) => {
    if (trees) { g.fillStyle = color; for (let i = 0; i < 46; i++) { const x = rnd() * w, H = h * (.42 + rnd() * .34), W = H * .3; for (let k = 0; k < 4; k++) { const y = h - H + k * H * .22, q = W * (.35 + k * .22); g.beginPath(); g.moveTo(x, y); g.lineTo(x + q, y + H * .34); g.lineTo(x - q, y + H * .34); g.fill(); } g.fillRect(x - 4, h - H * .2, 8, H * .2); } }
    for (let i = 0; i < n; i++) {
      const W = w / n * (.62 + rnd() * .3), H = h * (lo + rnd() * (hi - lo)) * (trees ? .8 * (v.low || 1) : 1), x = i * w / n + rnd() * 30, y = h - H;
      g.fillStyle = color; g.fillRect(x, y, W, H);
      if (trees) { g.beginPath(); g.moveTo(x - 14, y); g.lineTo(x + W / 2, y - H * .55); g.lineTo(x + W + 14, y); g.fill(); g.fillStyle = 'rgba(255,255,255,.75)'; g.lineWidth = v.low ? 6 : 9; g.strokeStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.moveTo(x - 14, y); g.lineTo(x + W / 2, y - H * .55); g.lineTo(x + W + 14, y); g.stroke(); }
      const s = trees ? 46 : 21; for (let a = x + 12; a < x + W - 14; a += s) for (let b = y + 14; b < h - 14; b += s * 1.15) { const on = v.lit && rnd() < .42; g.fillStyle = on ? v.lit : 'rgba(255,255,255,.13)'; g.fillRect(a, b, s * .5, s * .56); }
    }
    if (ground) { g.fillStyle = ground; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 32) g.lineTo(x, h * .69 + Math.sin(x * .011) * 9 + Math.sin(x * .03) * 5); g.lineTo(w, h); g.fill(); }
  });
  add(row(v.far, 11, .45, .84), 30, 8.5, .4, -9.5, true, 3);
  add(row(v.near, v.low ? 8 : 6, .38, .66, v.trees, v.ground), 22, 6.5, .5, -6, true, 4);
  const N = 420, P = new Float32Array(N * 3), S = new Float32Array(N); for (let i = 0; i < N; i++) { P[i * 3] = (rnd() - .5) * 7; P[i * 3 + 1] = rnd() * 4 - .4; P[i * 3 + 2] = -.55 - rnd() * 4.2; S[i] = .16 + rnd() * .3; }
  const flake = tex(32, 32, (g, w) => { const q = g.createRadialGradient(16, 16, 0, 16, 16, 15); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.5, 'rgba(255,255,255,.8)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, w, w); });
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(P, 3));
  const snow = new THREE.Points(geo, new THREE.PointsMaterial({ map: flake, color: v.snow, size: .062, transparent: true, depthWrite: false, toneMapped: false, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.EqualStencilFunc })); snow.renderOrder = 5; snow.frustumCulled = false; G.add(snow);
  return { G, fall(dt, t) { for (let i = 0; i < N; i++) { P[i * 3 + 1] -= S[i] * dt; P[i * 3] += Math.sin(t * .7 + i) * .035 * dt; if (P[i * 3 + 1] < -.4) P[i * 3 + 1] = 3.6; } geo.attributes.position.needsUpdate = true; } };
}

export function createModel(canvas, opts = {}) {
  const view = VIEW[opts.view || 'day'];
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, stencil: true, powerPreference: 'high-performance' }); }
  catch (e) { return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.75 * view.k;

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);
  camera.position.set(-1.9, 1.6, 5);
  const controls = new OrbitControls(camera, canvas);
  controls.target.set(0, opts.ty || 0.98, -0.2);
  controls.enableZoom = false; controls.enablePan = false; controls.enableDamping = !matchMedia('(prefers-reduced-motion: reduce)').matches; controls.dampingFactor = 0.08;
  controls.minPolarAngle = 1.05; controls.maxPolarAngle = 1.62;
  controls.minAzimuthAngle = -1.0; controls.maxAzimuthAngle = 1.0;
  controls.rotateSpeed = 0.6;
  canvas.style.touchAction = 'pan-y'; // вертикальный жест листает страницу
  let userMoved = false;
  controls.addEventListener('start', () => { userMoved = true; });

  // свет: мягкая студия + солнце для теней
  scene.add(new THREE.HemisphereLight(view.amb, 0xd8d2c8, 0.9 * view.k));
  const sun = new THREE.DirectionalLight(view.sun, 2.2 * view.k);
  sun.position.set(-3.8, 5.5, 3.2); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -2, near: 1, far: 20 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02; sun.shadow.radius = 5;
  scene.add(sun);

  const clay = new THREE.MeshStandardMaterial({ color: opts.wall || 0xf1eee8, roughness: 0.92 });
  const cut = new THREE.MeshStandardMaterial({ map: hatch(), roughness: 1 });
  const sillMat = new THREE.MeshStandardMaterial({ color: 0xfbfbf9, roughness: 0.25 });
  const dripMat = new THREE.MeshStandardMaterial({ color: 0xc9ced3, metalness: 0.6, roughness: 0.35 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xb9d3ea, roughness: 0.02, metalness: 0, transparent: true, opacity: 0.07, envMapIntensity: 0.9, depthWrite: false });
  const spacerMat = new THREE.MeshStandardMaterial({ color: 0x8b9096, metalness: 0.7, roughness: 0.35 });
  const handleMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f2, roughness: 0.3 });
  const sealMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.8 });

  const logMat = new THREE.MeshStandardMaterial({ map: wood(0xb0824f), roughness: 0.8 }); logMat.map.rotation = Math.PI / 2;
  const out = street(view); scene.add(out.G);
  const root = new THREE.Group(); scene.add(root);
  let sash = null, frameMat = null, parts = null;

  function build(st) {
    root.traverse(o => o.geometry?.dispose());
    frameMat?.map?.dispose(); frameMat?.dispose();
    root.clear(); sash = null; if (st.wallColor) clay.color.set(st.wallColor);
    const w = WIDTH[st.sashes], d = st.profile / 1000, F = 0.062, S = 0.07;
    const ww = w + 0.6; // ширина фрагмента стены
    // стена: грани разреза заштрихованы, лицевые — гладкая штукатурка
    const mats = [cut, cut, cut, cut, clay, clay];
    const wall = (bw, bh, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, WALL_T), mats); m.position.set(x, y, -WALL_T / 2); m.castShadow = m.receiveShadow = true; root.add(m); };
    const side = (ww - w) / 2;
    wall(side, WALL_H, -w / 2 - side / 2, WALL_H / 2);
    wall(side, WALL_H, w / 2 + side / 2, WALL_H / 2);
    wall(w, SILL, 0, SILL / 2);
    wall(w, WALL_H - SILL - WIN_H, 0, SILL + WIN_H + (WALL_H - SILL - WIN_H) / 2);
    // бревенчатая стена: полукруглые брёвна поверх ровной
    if (st.wallKind === 'logs') { const R = 0.125, log = (bw, bh, x, y) => { const n = Math.max(1, Math.round(bh / 0.225)), q = bh / n; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(R, R, bw, 20, 1), logMat); m.rotation.z = Math.PI / 2; m.scale.x = q / (2 * R) * 1.01; m.position.set(x, y - bh / 2 + q * (i + .5), -0.045); m.castShadow = m.receiveShadow = true; root.add(m); } };
      log(side, SILL, -w / 2 - side / 2, SILL / 2); log(side, SILL, w / 2 + side / 2, SILL / 2); log(w, SILL, 0, SILL / 2); const up = WALL_H - SILL - WIN_H; for (const X of [-1, 1]) { log(side, WIN_H, X * (w / 2 + side / 2), SILL + WIN_H / 2); log(side, up, X * (w / 2 + side / 2), SILL + WIN_H + up / 2); } log(w, up, 0, SILL + WIN_H + up / 2);
      for (const X of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.1, WIN_H + 0.12, 0.05), logMat); m.position.set(X * (w / 2 + 0.045), SILL + WIN_H / 2 + 0.03, 0.095); m.castShadow = true; root.add(m); } const m = new THREE.Mesh(new THREE.BoxGeometry(w + 0.28, 0.11, 0.055), logMat); m.position.set(0, SILL + WIN_H + 0.05, 0.1); m.castShadow = true; root.add(m); }
    // откосы внутри проёма
    const rev = (bw, bh, bd, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), clay); m.position.set(x, y, z); m.receiveShadow = true; root.add(m); };
    const inD = -WIN_Z, outD = WALL_T + WIN_Z - d;
    for (const [z0, dd] of [[-inD / 2, inD], [-(WALL_T - outD / 2), outD]]) {
      rev(0.01, WIN_H, dd, -w / 2 + 0.005, SILL + WIN_H / 2, z0); rev(0.01, WIN_H, dd, w / 2 - 0.005, SILL + WIN_H / 2, z0);
      rev(w, 0.01, dd, 0, SILL + WIN_H - 0.005, z0);
    }
    // маска проёма: всё за окном видно только сквозь неё
    const hole = new THREE.Mesh(new THREE.PlaneGeometry(w, WIN_H), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, stencilWrite: true, stencilRef: 1, stencilZPass: THREE.ReplaceStencilOp }));
    hole.position.set(0, SILL + WIN_H / 2, -WALL_T - 0.002); hole.renderOrder = 1; root.add(hole);
    // подоконник и отлив
    const sill = new THREE.Mesh(new RoundedBoxGeometry(w + 0.16, 0.035, inD + 0.12, 3, 0.01), sillMat);
    sill.position.set(0, SILL + 0.017, -inD / 2 + 0.06); sill.castShadow = sill.receiveShadow = true; root.add(sill);
    const drip = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, 0.008, outD + 0.08), dripMat);
    drip.position.set(0, SILL - 0.005, -WALL_T + outD / 2 - 0.04); drip.rotation.x = 0.12; drip.castShadow = true; root.add(drip);

    // окно
    const fin = FINISH[st.finish];
    frameMat = new THREE.MeshStandardMaterial({ color: fin.wood ? 0xffffff : fin.hex, map: fin.wood ? wood(fin.hex) : null, roughness: fin.rough });
    const win = new THREE.Group(); win.position.z = WIN_Z - d / 2; root.add(win);
    const bx = (bw, bh, bd, mat, x, y, z, parent) => { const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
    bx(w, F, d, frameMat, 0, SILL + F / 2, 0, win); bx(w, F, d, frameMat, 0, SILL + WIN_H - F / 2, 0, win);
    bx(F, WIN_H, d, frameMat, -w / 2 + F / 2, SILL + WIN_H / 2, 0, win); bx(F, WIN_H, d, frameMat, w / 2 - F / 2, SILL + WIN_H / 2, 0, win);
    parts = { win, sill, drip, dims: new THREE.Group(), z: win.position.z };
    if (st.step != null) { const red = new THREE.MeshBasicMaterial({ color: 0xe3182d }), line = (a, b2, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(a, b2, 0.008), red); m.position.set(x, y, 0.05); parts.dims.add(m); }, H = WIN_H; for (const [a, b2, x, y] of [[w, 0.012, 0, SILL + H + 0.13], [0.012, 0.11, -w / 2, SILL + H + 0.13], [0.012, 0.11, w / 2, SILL + H + 0.13], [0.012, H, w / 2 + 0.13, SILL + H / 2], [0.11, 0.012, w / 2 + 0.13, SILL], [0.11, 0.012, w / 2 + 0.13, SILL + H]]) line(a, b2, x, y); root.add(parts.dims); }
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
        const p = new THREE.Mesh(new THREE.BoxGeometry(gw, gh, 0.004), glassMat); p.position.set(0, 0, z); p.renderOrder = 8; g.add(p);
      }
      bx(gw, 0.012, sd - 0.02, spacerMat, 0, -gh / 2 + 0.006, sz, g); bx(gw, 0.012, sd - 0.02, spacerMat, 0, gh / 2 - 0.006, sz, g);
      bx(0.012, gh, sd - 0.02, spacerMat, -gw / 2 + 0.006, 0, sz, g); bx(0.012, gh, sd - 0.02, spacerMat, gw / 2 - 0.006, 0, sz, g);
    }
    // ширина фрагмента меняется — подстраиваем кадр
    fit = 5.35 + (w - 1.45) * 2.1;
  }

  const state = { sashes: 2, profile: 70, glass: 'two', finish: 'white', mode: 'closed', ...opts.state };
  const cur = { tilt: 0, turn: 0 };
  let fit = 5.35, w = 1, h = 1;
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
    const k = reduce ? 1 : 1 - Math.pow(0.004, dt);
    const T = { tilt: state.mode === 'tilt' ? 0.13 : 0, turn: state.mode === 'open' ? -0.95 : 0 };
    cur.tilt += (T.tilt - cur.tilt) * k; cur.turn += (T.turn - cur.turn) * k;
    if (sash) { sash.tilt.rotation.x = cur.tilt; sash.turn.rotation.y = cur.turn; sash.lever.rotation.z = state.mode === 'closed' ? 0 : state.mode === 'open' ? Math.PI / 2 : Math.PI; }
    // этапы: замер (пустой проём), завод (окно перед стеной), монтаж (окно встало на место)
    if (state.step != null && parts) { const s = state.step, z = s === 1 ? 0.62 : parts.z; parts.win.visible = s > 0; parts.win.position.z += (z - parts.win.position.z) * k; parts.win.rotation.y += ((s === 1 ? 0.34 : 0) - parts.win.rotation.y) * k; parts.sill.visible = parts.drip.visible = s === 2 && Math.abs(parts.win.position.z - parts.z) < 0.06; parts.dims.visible = s === 0; }
    // дистанция под ширину окна и экран; лёгкое «покачивание», пока человек сам не крутил
    const off = camera.position.clone().sub(controls.target); spherical.setFromVector3(off);
    const want = (fit + (state.step === 1 ? 0.7 : 0)) * (opts.zoom || 1) * Math.max(1, 1.12 / (w / h));
    spherical.radius += (want - spherical.radius) * k;
    if (!userMoved && !reduce) { spherical.theta = 0.3 * Math.sin(now / 4200) - 0.36; spherical.phi = 1.44; }
    camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(spherical));
    controls.update(); if (!reduce) out.fall(dt, now / 1000);
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);

  return {
    set(patch) {
      const rebuild = ['sashes', 'profile', 'glass', 'finish', 'wallKind', 'wallColor'].some(key => patch[key] !== undefined && patch[key] !== state[key]);
      Object.assign(state, patch); if (rebuild) build(state);
    },
    state,
  };
}
