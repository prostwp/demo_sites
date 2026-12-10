// 3D-комната для примерки натяжного потолка: three.js r186.
// Глянец — настоящее зеркальное отражение (Reflector), световые линии и парящий контур
// светят прямоугольными источниками (RectAreaLight) и подсвечиваются блумом.
import * as THREE from 'three';
import { Reflector } from './vendor/addons/objects/Reflector.js';
import { RoundedBoxGeometry } from './vendor/addons/geometries/RoundedBoxGeometry.js';
import { RectAreaLightUniformsLib } from './vendor/addons/lights/RectAreaLightUniformsLib.js';
import { RoomEnvironment } from './vendor/addons/environments/RoomEnvironment.js';
import { EffectComposer } from './vendor/addons/postprocessing/EffectComposer.js';
import { RenderPass } from './vendor/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from './vendor/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from './vendor/addons/postprocessing/OutputPass.js';

export const COLORS = {
  white:    { hex: 0xf3f1ec, name: 'Белый' },
  ivory:    { hex: 0xeee2c8, name: 'Сливочный' },
  grey:     { hex: 0xb9bcc1, name: 'Серый' },
  sage:     { hex: 0x9aa892, name: 'Шалфей' },
  graphite: { hex: 0x34373d, name: 'Графит' },
  black:    { hex: 0x111214, name: 'Чёрный' },
  navy:     { hex: 0x15203d, name: 'Ночной синий' },
};

const W = 6.2, D = 5.4, H = 2.7;           // комната, метры
const Z0 = -3.4, Z1 = Z0 + D;              // задняя и передняя граница
const WARM = new THREE.Color(0xffd7a8), COOL = new THREE.Color(0xf4f6ff);

function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function parquet() {
  return canvasTex(1024, 1024, (g, w, h) => {
    const rows = 10, cols = 3;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols + 1; c++) {
      const off = (r % 2) * (w / cols / 2);
      const x = c * (w / cols) - off, y = r * (h / rows);
      const l = 140 + Math.random() * 40;
      g.fillStyle = `rgb(${l + 30},${l - 2},${l - 42})`;
      g.fillRect(x, y, w / cols, h / rows);
      for (let i = 0; i < 26; i++) { // волокна
        g.strokeStyle = `rgba(80,50,25,${Math.random() * 0.08})`;
        g.beginPath(); const yy = y + Math.random() * (h / rows);
        g.moveTo(x, yy); g.bezierCurveTo(x + w / 9, yy + 3, x + w / 5, yy - 3, x + w / cols, yy + 1); g.stroke();
      }
      g.strokeStyle = 'rgba(40,25,10,.35)'; g.lineWidth = 2; g.strokeRect(x, y, w / cols, h / rows);
    }
  });
}

function skyTex() {
  return canvasTex(512, 384, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#7fb2e3'); gr.addColorStop(0.7, '#d9e9f5'); gr.addColorStop(1, '#f1ece2');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,.75)';
    for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(Math.random() * w, 40 + Math.random() * 120, 60 + Math.random() * 70, 14 + Math.random() * 10, 0, 0, 7); g.fill(); }
    g.fillStyle = '#9fb0bf';
    for (let i = 0; i < 12; i++) { const bw = 30 + Math.random() * 40, bh = 40 + Math.random() * 120; g.fillRect(i * 44, h - bh, bw, bh); }
  });
}

function nightTex() {
  return canvasTex(512, 384, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#04060f'); gr.addColorStop(1, '#1a2140');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 12; i++) {
      const bw = 30 + Math.random() * 40, bh = 40 + Math.random() * 140, x = i * 44;
      g.fillStyle = '#070912'; g.fillRect(x, h - bh, bw, bh);
      for (let k = 0; k < 18; k++) if (Math.random() > 0.5) { g.fillStyle = Math.random() > 0.3 ? '#ffcf7a' : '#bcd4ff'; g.fillRect(x + 4 + (k % 3) * 9, h - bh + 8 + Math.floor(k / 3) * 14, 4, 6); }
    }
  });
}

function artTex() {
  return canvasTex(512, 640, (g, w, h) => {
    g.fillStyle = '#e9e2d4'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#c4532e'; g.beginPath(); g.arc(w * 0.62, h * 0.36, w * 0.24, 0, 7); g.fill();
    g.fillStyle = '#1f2a26'; g.fillRect(w * 0.14, h * 0.58, w * 0.72, h * 0.08);
    g.fillStyle = '#d9a441'; g.fillRect(w * 0.14, h * 0.7, w * 0.36, h * 0.16);
    g.strokeStyle = '#1f2a26'; g.lineWidth = 6; g.beginPath(); g.moveTo(w * 0.14, h * 0.2); g.lineTo(w * 0.5, h * 0.5); g.stroke();
  });
}

function fabricNormal() {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = 'rgb(128,128,255)'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 2) { g.fillStyle = `rgba(${120 + Math.random() * 16},128,255,.6)`; g.fillRect(0, y, w, 1); }
    for (let x = 0; x < w; x += 2) { g.fillStyle = `rgba(128,${120 + Math.random() * 16},255,.5)`; g.fillRect(x, 0, 1, h); }
  }, false);
}

const starVert = `
  attribute float aSize; attribute float aPhase; uniform float uTime; uniform float uPx;
  varying float vTw;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vTw = 0.45 + 0.55 * sin(uTime * (0.8 + aPhase * 0.6) + aPhase * 6.28);
    gl_PointSize = aSize * uPx * (3.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }`;
const starFrag = `
  uniform float uPower; varying float vTw;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vec3(1.0, 0.96, 0.88) * 3.0, a * vTw * uPower);
  }`;

export function createRoom(canvas, opts = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: devicePixelRatio < 1.5, powerPreference: 'high-performance' });
  } catch (e) { return null; }
  const dpr = Math.min(devicePixelRatio, opts.mobile ? 1.5 : 1.75);
  renderer.setPixelRatio(dpr);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  RectAreaLightUniformsLib.init();

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b0b0c);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.3;

  const camera = new THREE.PerspectiveCamera(60, 1, 0.05, 40);
  camera.position.set(0.35, 1.25, 1.55);

  // --- стены, пол ---
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xe9e4da, roughness: 0.93 });
  const box = (w, h, d, mat, x, y, z, cast = false) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); m.receiveShadow = true; m.castShadow = cast; scene.add(m); return m;
  };
  const T = 0.12;
  // задняя стена с проёмом окна (x -1.05..1.05, y 0.75..2.35)
  const wx = 1.05, wy0 = 0.75, wy1 = 2.35;
  box(W / 2 - wx, H, T, wallMat, -(wx + (W / 2 - wx) / 2), H / 2, Z0, true);
  box(W / 2 - wx, H, T, wallMat, (wx + (W / 2 - wx) / 2), H / 2, Z0, true);
  box(wx * 2, wy0, T, wallMat, 0, wy0 / 2, Z0, true);
  box(wx * 2, H - wy1, T, wallMat, 0, wy1 + (H - wy1) / 2, Z0, true);
  box(T, H, D, wallMat, -W / 2, H / 2, (Z0 + Z1) / 2);
  box(T, H, D, wallMat, W / 2, H / 2, (Z0 + Z1) / 2);
  box(W, H, T, wallMat, 0, H / 2, Z1 + 0.6);
  const ptex = parquet(); ptex.wrapS = ptex.wrapT = THREE.RepeatWrapping; ptex.repeat.set(2.2, 2.2);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, D + 1), new THREE.MeshStandardMaterial({ map: ptex, roughness: 0.42, metalness: 0.0 }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, (Z0 + Z1) / 2 + 0.3); floor.receiveShadow = true; scene.add(floor);
  const trim = new THREE.MeshStandardMaterial({ color: 0xf7f6f2, roughness: 0.5 });
  box(W, 0.08, 0.02, trim, 0, 0.04, Z0 + T / 2 + 0.01); box(0.02, 0.08, D, trim, -W / 2 + T / 2 + 0.01, 0.04, (Z0 + Z1) / 2); box(0.02, 0.08, D, trim, W / 2 - T / 2 - 0.01, 0.04, (Z0 + Z1) / 2);

  // окно: вид наружу + рама
  const dayView = skyTex(), nightView = nightTex();
  const viewMat = new THREE.MeshBasicMaterial({ map: dayView, toneMapped: false });
  const view = new THREE.Mesh(new THREE.PlaneGeometry(wx * 2.6, (wy1 - wy0) * 1.4), viewMat);
  view.position.set(0, (wy0 + wy1) / 2, Z0 - 0.5); scene.add(view);
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xf8f8f6, roughness: 0.35 });
  box(wx * 2, 0.06, 0.1, frameMat, 0, wy0, Z0); box(wx * 2, 0.06, 0.1, frameMat, 0, wy1, Z0);
  box(0.06, wy1 - wy0, 0.1, frameMat, -wx, (wy0 + wy1) / 2, Z0); box(0.06, wy1 - wy0, 0.1, frameMat, wx, (wy0 + wy1) / 2, Z0);
  box(0.05, wy1 - wy0, 0.08, frameMat, 0, (wy0 + wy1) / 2, Z0);
  box(wx * 2 + 0.2, 0.04, 0.26, frameMat, 0, wy0 - 0.01, Z0 + 0.12);

  // шторы: волнистая ткань по бокам окна
  const curtainMat = new THREE.MeshStandardMaterial({ color: 0xd8d0c2, roughness: 0.95, side: THREE.DoubleSide });
  for (const sx of [-1, 1]) {
    const g = new THREE.PlaneGeometry(0.75, H - 0.08, 48, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 26) * 0.045);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, curtainMat); m.castShadow = true; m.receiveShadow = true;
    m.position.set(sx * (wx + 0.3), (H - 0.08) / 2, Z0 + 0.22); scene.add(m);
  }

  // --- мебель ---
  const sofaMat = new THREE.MeshStandardMaterial({ color: 0x2f4a3f, roughness: 0.88 });
  const rb = (w, h, d, r, mat, x, y, z) => { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; scene.add(m); return m; };
  const sx = -W / 2 + 0.6, sz = -1.0;
  rb(0.95, 0.42, 2.3, 0.08, sofaMat, sx, 0.25, sz);           // база
  rb(0.25, 0.55, 2.3, 0.1, sofaMat, sx - 0.36, 0.62, sz);      // спинка
  rb(0.95, 0.3, 0.2, 0.08, sofaMat, sx, 0.52, sz - 1.05);      // подлокотники
  rb(0.95, 0.3, 0.2, 0.08, sofaMat, sx, 0.52, sz + 1.05);
  const pil = [[0xc4532e, -0.55], [0xe8e1d3, 0.15], [0xd9a441, 0.62]];
  for (const [c, dz] of pil) { const m = rb(0.16, 0.42, 0.46, 0.08, new THREE.MeshStandardMaterial({ color: c, roughness: 0.9 }), sx - 0.2, 0.68, sz + dz); m.rotation.z = -0.18; }
  for (const [x, z] of [[sx + 0.38, sz - 1.0], [sx + 0.38, sz + 1.0], [sx - 0.38, sz - 1.0], [sx - 0.38, sz + 1.0]]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.02, 0.06), new THREE.MeshStandardMaterial({ color: 0x2a1d14 })); leg.position.set(x, 0.03, z); scene.add(leg);
  }
  // ковёр
  const rug = new THREE.Mesh(new RoundedBoxGeometry(2.6, 0.015, 3.0, 2, 0.006), new THREE.MeshStandardMaterial({ color: 0xd9d1c3, roughness: 1 }));
  rug.position.set(-0.6, 0.008, -0.9); rug.receiveShadow = true; scene.add(rug);
  // журнальный столик
  const wood = new THREE.MeshStandardMaterial({ color: 0x5a3a24, roughness: 0.45 });
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.045, 64), wood); top.position.set(-0.55, 0.42, -0.9); top.castShadow = top.receiveShadow = true; scene.add(top);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 0.4, 32), wood); base.position.set(-0.55, 0.2, -0.9); base.castShadow = true; scene.add(base);
  const vase = new THREE.Mesh(new THREE.SphereGeometry(0.09, 32, 16), new THREE.MeshStandardMaterial({ color: 0xc4532e, roughness: 0.3 })); vase.scale.y = 1.3; vase.position.set(-0.45, 0.55, -0.95); vase.castShadow = true; scene.add(vase);
  // кресло справа
  const chairMat = new THREE.MeshStandardMaterial({ color: 0xb8794f, roughness: 0.8 });
  const ch = new THREE.Group(); ch.position.set(1.75, 0, -1.6); ch.rotation.y = -0.7; scene.add(ch);
  for (const [w, h, d, x, y, z] of [[0.8, 0.36, 0.78, 0, 0.26, 0], [0.8, 0.55, 0.16, 0, 0.62, -0.32], [0.14, 0.26, 0.74, -0.38, 0.5, 0], [0.14, 0.26, 0.74, 0.38, 0.5, 0]]) {
    const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, 0.06), chairMat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; ch.add(m);
  }
  // торшер (дуга) — ночью греет комнату
  const metal = new THREE.MeshStandardMaterial({ color: 0x1b1b1d, roughness: 0.3, metalness: 0.8 });
  const arc = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(2.5, 0, -2.4), new THREE.Vector3(2.4, 2.3, -2.2), new THREE.Vector3(1.6, 1.85, -1.9)), 40, 0.012, 8), metal);
  arc.castShadow = true; scene.add(arc);
  const shadeMat = new THREE.MeshStandardMaterial({ color: 0x1b1b1d, roughness: 0.4, metalness: 0.6, side: THREE.DoubleSide });
  const shade = new THREE.Mesh(new THREE.SphereGeometry(0.17, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), shadeMat); shade.position.set(1.6, 1.84, -1.9); scene.add(shade);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: WARM, emissiveIntensity: 0 })); bulb.position.set(1.6, 1.78, -1.9); scene.add(bulb);
  const lampLight = new THREE.PointLight(WARM, 0, 6, 2); lampLight.position.set(1.6, 1.7, -1.9); scene.add(lampLight);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.03, 32), metal); disc.position.set(2.5, 0.015, -2.4); scene.add(disc);
  // растение
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.4, 32), new THREE.MeshStandardMaterial({ color: 0xe7dfd2, roughness: 0.7 })); pot.position.set(2.55, 0.2, -3.0); pot.castShadow = true; scene.add(pot);
  const leaf = new THREE.MeshStandardMaterial({ color: 0x3d6b45, roughness: 0.6, side: THREE.DoubleSide });
  for (let i = 0; i < 14; i++) {
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 8), leaf);
    const a = i * 2.4, r = 0.12 + (i % 4) * 0.05;
    l.scale.set(0.35, 1.2, 0.9); l.position.set(2.55 + Math.cos(a) * r, 0.75 + (i % 5) * 0.14, -3.0 + Math.sin(a) * r);
    l.rotation.set(Math.sin(a) * 0.6, a, Math.cos(a) * 0.6); l.castShadow = true; scene.add(l);
  }
  // картина на правой стене
  const art = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.0), new THREE.MeshStandardMaterial({ map: artTex(), roughness: 0.8 }));
  art.position.set(W / 2 - T / 2 - 0.02, 1.45, -0.6); art.rotation.y = -Math.PI / 2; scene.add(art);
  box(0.03, 1.06, 0.86, new THREE.MeshStandardMaterial({ color: 0x1b1b1d }), W / 2 - T / 2 - 0.005, 1.45, -0.6).rotation.y = 0;

  // --- потолок ---
  const ceilGeo = new THREE.PlaneGeometry(W, D + 1);
  const fabricN = fabricNormal(); fabricN.wrapS = fabricN.wrapT = THREE.RepeatWrapping; fabricN.repeat.set(30, 30);
  const ceilMat = new THREE.MeshPhysicalMaterial({ color: COLORS.white.hex, roughness: 0.95, transparent: true, opacity: 1 });
  const ceil = new THREE.Mesh(ceilGeo, ceilMat);
  ceil.rotation.x = Math.PI / 2; ceil.position.set(0, H - 0.002, (Z0 + Z1) / 2 + 0.3); ceil.receiveShadow = true; scene.add(ceil);
  const mirror = new Reflector(ceilGeo, { textureWidth: 1024, textureHeight: 1024, color: 0x777777, clipBias: 0.003 });
  mirror.rotation.x = Math.PI / 2; mirror.position.set(0, H, (Z0 + Z1) / 2 + 0.3); mirror.visible = false; scene.add(mirror);

  // источники света
  const hemi = new THREE.HemisphereLight(0xdfe9ff, 0x8a7560, 0.8); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff1dc, 0);
  sun.position.set(1.6, 4.2, Z0 - 4.5); sun.target.position.set(-0.4, 0, -0.4); scene.add(sun, sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.5, far: 14 });
  const windowFill = new THREE.RectAreaLight(0xcfe2ff, 0, wx * 2, wy1 - wy0);
  windowFill.position.set(0, (wy0 + wy1) / 2, Z0 + 0.08); windowFill.lookAt(0, (wy0 + wy1) / 2, 0); scene.add(windowFill);

  const glowMat = () => new THREE.MeshStandardMaterial({ color: 0x000000, emissive: WARM.clone(), emissiveIntensity: 0, toneMapped: false });
  // световые линии: две вдоль, одна поперёк
  const lineDefs = [
    { x: -0.9, z: -1.0, len: 4.6, rot: 0 }, { x: 0.9, z: -1.0, len: 4.6, rot: 0 }, { x: 0, z: -2.2, len: 1.8, rot: Math.PI / 2 },
  ];
  const lines = lineDefs.map(d => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.012, d.len), glowMat());
    m.position.set(d.x, H - 0.008, d.z); m.rotation.y = d.rot; scene.add(m);
    const l = new THREE.RectAreaLight(WARM, 0, 0.08, d.len);
    l.position.set(d.x, H - 0.02, d.z); l.rotation.set(-Math.PI / 2, 0, d.rot); scene.add(l);
    return { m, l };
  });
  // парящий контур: свет из щели по периметру, светит на стены
  const e = 0.06, zc = (Z0 + Z1) / 2;
  const floatDefs = [
    { x: -W / 2 + e, z: zc, len: D, ry: Math.PI / 2, look: [-W / 2, 0.6, zc] },
    { x: W / 2 - e, z: zc, len: D, ry: Math.PI / 2, look: [W / 2, 0.6, zc] },
    { x: 0, z: Z0 + e, len: W, ry: 0, look: [0, 0.6, Z0] },
  ];
  const floats = floatDefs.map(d => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(d.len, 0.02, 0.03), glowMat());
    m.position.set(d.x, H - 0.03, d.z); m.rotation.y = d.ry; scene.add(m);
    const l = new THREE.RectAreaLight(WARM, 0, d.len, 0.12);
    l.position.set(d.x, H - 0.06, d.z); l.lookAt(...d.look); scene.add(l);
    return { m, l };
  });
  // точечные светильники: кольцо + световое пятно
  const spotDefs = [];
  for (const x of [-1.5, 0, 1.5]) for (const z of [-2.4, -0.9]) spotDefs.push([x, z]);
  const spots = spotDefs.map(([x, z]) => {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.012, 32), new THREE.MeshStandardMaterial({ color: 0xdedcd8, metalness: 0.7, roughness: 0.3 }));
    ring.position.set(x, H - 0.006, z); scene.add(ring);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.042, 32), glowMat()); lens.rotation.x = Math.PI / 2; lens.position.set(x, H - 0.014, z); scene.add(lens);
    const s = new THREE.SpotLight(WARM, 0, 7, 0.75, 0.75, 1.6); s.position.set(x, H - 0.03, z); s.target.position.set(x, 0, z); scene.add(s, s.target);
    return { m: lens, l: s, ring };
  });
  // звёзды
  const N = 520, sp = new Float32Array(N * 3), ss = new Float32Array(N), sph = new Float32Array(N);
  for (let i = 0; i < N; i++) { sp[i * 3] = (Math.random() - 0.5) * (W - 0.2); sp[i * 3 + 1] = H - 0.01; sp[i * 3 + 2] = Z0 + 0.1 + Math.random() * (D - 0.2); ss[i] = Math.random() < 0.08 ? 9 : 2 + Math.random() * 3.5; sph[i] = Math.random(); }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sg.setAttribute('aSize', new THREE.BufferAttribute(ss, 1)); sg.setAttribute('aPhase', new THREE.BufferAttribute(sph, 1));
  const starMat = new THREE.ShaderMaterial({ uniforms: { uTime: { value: 0 }, uPower: { value: 0 }, uPx: { value: dpr } }, vertexShader: starVert, fragmentShader: starFrag, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const stars = new THREE.Points(sg, starMat); stars.renderOrder = 10; stars.frustumCulled = false; scene.add(stars);

  // постобработка
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), 0.35, 0.32, 0.96);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // --- состояние и плавные переходы ---
  const state = { finish: 'matte', color: 'white', light: 'lines', night: true, power: 0, ...opts.state };
  const cur = { day: state.night ? 0 : 1, lines: 0, float: 0, spots: 0, stars: 0, gloss: 0, rough: 0.95 };
  const curColor = new THREE.Color(COLORS[state.color].hex);
  const look = new THREE.Vector3(-0.15, 1.8, -2.6);
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  let intro = 0, shift = 0, w = 1, h = 1, dirty = true;

  function apply() {
    mirror.visible = state.finish === 'gloss';
    ceilMat.normalMap = state.finish === 'fabric' ? fabricN : null;
    ceilMat.sheen = state.finish === 'satin' ? 0.6 : 0;
    ceilMat.needsUpdate = true;
    viewMat.map = state.night ? nightView : dayView; viewMat.needsUpdate = true;
    dirty = true;
  }
  apply();

  function resize() {
    const r = canvas.getBoundingClientRect();
    w = Math.max(1, r.width); h = Math.max(1, r.height);
    renderer.setSize(w, h, false); composer.setSize(w, h);
    camera.aspect = w / h;
    camera.fov = w / h < 0.8 ? 78 : w / h < 1.2 ? 68 : 58;
    camera.updateProjectionMatrix();
    mirror.getRenderTarget().setSize(Math.round(w * dpr * 0.6), Math.round(h * dpr * 0.6));
    dirty = true;
  }
  new ResizeObserver(resize).observe(canvas); resize();

  const k = (a, b, t) => a + (b - a) * t;
  let visible = true, last = performance.now();
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { threshold: 0 }).observe(canvas);
  if (!opts.mobile) addEventListener('pointermove', ev => { mouse.tx = ev.clientX / innerWidth - 0.5; mouse.ty = ev.clientY / innerHeight - 0.5; }, { passive: true });

  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const t = 1 - Math.pow(0.0025, dt); // мягкое приближение к цели
    const target = {
      day: state.night ? 0 : 1,
      lines: state.light === 'lines' ? 1 : 0, float: state.light === 'float' ? 1 : 0,
      spots: state.light === 'spots' ? 1 : 0, stars: state.light === 'stars' ? 1 : 0,
      gloss: state.finish === 'gloss' ? 1 : 0,
      rough: { matte: 0.95, satin: 0.42, gloss: 0.15, fabric: 1 }[state.finish],
    };
    let moving = false;
    for (const key in target) { const nv = k(cur[key], target[key], t); if (Math.abs(nv - target[key]) > 0.002) moving = true; cur[key] = nv; }
    const tc = new THREE.Color(COLORS[state.color].hex); if (!curColor.equals(tc)) { curColor.lerp(tc, t); moving = true; }
    mouse.x = k(mouse.x, mouse.tx, t * 0.6); mouse.y = k(mouse.y, mouse.ty, t * 0.6);
    if (Math.abs(mouse.x - mouse.tx) > 0.001) moving = true;
    if (cur.stars > 0.01) moving = true;

    const P = Math.min(1, state.power);           // «выключатель» на входе
    const day = cur.day, night = 1 - day;
    // день: солнце в окне; вечер: только потолочный свет и торшер
    hemi.intensity = 0.12 + day * 0.85; hemi.color.setHex(day > 0.5 ? 0xdfe9ff : 0x8090b0);
    sun.intensity = day * 2.6; windowFill.intensity = day * 4.5 + night * 0.25;
    scene.environmentIntensity = 0.06 + day * 0.32;
    lampLight.intensity = night * 1.6; bulb.material.emissiveIntensity = night * 6;
    const lit = (0.35 + night * 0.65) * P;
    const pulse = (i, n) => Math.min(1, Math.max(0, P * n - i)); // линии зажигаются по очереди
    lines.forEach((o, i) => { o.m.visible = cur.lines > 0.02; const v = cur.lines * pulse(i, lines.length); o.m.material.emissiveIntensity = v * 5; o.l.intensity = v * lit * 11; });
    floats.forEach(o => { o.m.visible = cur.float > 0.02; o.m.material.emissiveIntensity = cur.float * P * 7; o.l.intensity = cur.float * lit * 10; });
    spots.forEach((o, i) => { o.m.visible = o.ring.visible = cur.spots > 0.02; const v = cur.spots * pulse(i, spots.length); o.m.material.emissiveIntensity = v * 8; o.l.intensity = v * lit * 9; });
    stars.visible = cur.stars > 0.01;
    starMat.uniforms.uPower.value = cur.stars * P * (0.35 + night * 0.65);
    starMat.uniforms.uTime.value = now / 1000;
    // потолок
    const dark = curColor.getHSL({}).l < 0.3;
    ceilMat.color.copy(curColor);
    if (cur.stars > 0.01 && !dark) ceilMat.color.lerp(new THREE.Color(0x0e1426), cur.stars * night * 0.85);
    ceilMat.roughness = cur.rough;
    ceilMat.opacity = 1 - cur.gloss * (dark ? 0.55 : 0.62);
    ceilMat.depthWrite = cur.gloss < 0.5;
    mirror.material.uniforms.color.value.copy(curColor).multiplyScalar(dark ? 1.6 : 0.6);
    bloom.strength = 0.12 + night * 0.38;

    // камера: вход — взгляд поднимается к потолку; сдвиг под панель примерки
    const cx = 0.35 + mouse.x * 0.35, cy = 1.25 - mouse.y * 0.12 + intro * 0.1;
    camera.position.set(cx, cy, k(1.9, 1.45, intro));
    look.set(-0.15 + mouse.x * 0.25, k(1.45, 1.9, intro), -2.6);
    camera.lookAt(look);
    if (shift > 0.001) camera.setViewOffset(w, h, opts.mobile ? 0 : w * 0.18 * shift, 0, w, h); else camera.clearViewOffset();

    if (moving || dirty || state.power < 1 || opts.always) { composer.render(); dirty = false; }
  }
  requestAnimationFrame(frame);

  return {
    set(patch) { const before = { finish: state.finish, night: state.night }; Object.assign(state, patch); if (patch.finish !== undefined || patch.night !== undefined || before.finish !== state.finish) apply(); dirty = true; },
    setIntro(p) { if (p !== intro) { intro = p; dirty = true; } },
    setShift(s) { if (s !== shift) { shift = s; dirty = true; } },
    state,
  };
}
