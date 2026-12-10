// 3D-окно в зимней ночи: three.js r186.
// Створка открывается на проветривание (откид) и настежь (поворот), снег залетает в комнату,
// профиль, стеклопакет, число створок и ламинация меняют само окно.
import * as THREE from 'three';
import { RoundedBoxGeometry } from './vendor/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from './vendor/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from './vendor/addons/lights/RectAreaLightUniformsLib.js';
import { EffectComposer } from './vendor/addons/postprocessing/EffectComposer.js';
import { RenderPass } from './vendor/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from './vendor/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from './vendor/addons/postprocessing/OutputPass.js';

export const FINISH = {
  white:  { name: 'Белый', hex: 0xf4f4f1, rough: 0.35 },
  oak:    { name: 'Золотой дуб', hex: 0xa8692f, rough: 0.6, wood: true },
  walnut: { name: 'Орех', hex: 0x5a3a26, rough: 0.6, wood: true },
  anthr:  { name: 'Антрацит', hex: 0x383e42, rough: 0.55 },
};
export const PROFILE = { 58: { cham: 3 }, 70: { cham: 5 }, 82: { cham: 6 } };
export const SASHES = { 1: { w: 0.9 }, 2: { w: 1.45 }, 3: { w: 2.05 } };

const WIN_H = 1.42, SILL_Y = 0.86, WALL_T = 0.46, WIN_Z = -0.2;

function tex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const facade = () => tex(512, 512, (g, w, h) => {
  g.fillStyle = '#20242c'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 10; x++) {
    const on = Math.random() > 0.55, warm = Math.random() > 0.25;
    g.fillStyle = on ? (warm ? `hsl(${32 + Math.random() * 10},90%,${55 + Math.random() * 15}%)` : '#9fc2ff') : '#0d1016';
    g.fillRect(x * 51 + 10, y * 32 + 8, 30, 18);
  }
});
const woodGrain = (hex) => tex(256, 256, (g, w, h) => {
  const c = new THREE.Color(hex); g.fillStyle = `#${c.getHexString()}`; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(30,15,5,${Math.random() * 0.22})`; g.lineWidth = 1 + Math.random() * 2; g.beginPath(); const y = Math.random() * h; g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + 6, w * 0.6, y - 6, w, y + 2); g.stroke(); }
});
const frostTex = () => tex(512, 512, (g, w, h) => {
  const gr = g.createRadialGradient(w / 2, h / 2, w * 0.34, w / 2, h / 2, w * 0.74);
  gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.55, 'rgba(235,245,255,.35)'); gr.addColorStop(1, 'rgba(235,245,255,.9)');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < 2600; i++) { // кристаллы инея
    const x = Math.random() * w, y = Math.random() * h, d = Math.hypot(x - w / 2, y - h / 2) / (w / 2);
    if (Math.random() > d * d) continue;
    g.strokeStyle = `rgba(255,255,255,${0.2 + Math.random() * 0.5})`; g.lineWidth = 0.6;
    g.beginPath(); g.moveTo(x, y); const a = Math.random() * 6.28, l = 4 + Math.random() * 14; g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
});
const plaster = () => tex(512, 512, (g, w, h) => {
  g.fillStyle = '#d9cfc2'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${Math.random() > .5 ? 255 : 0},${Math.random() > .5 ? 255 : 0},0,${Math.random() * 0.025})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
});

const snowVert = `
  attribute float aSize; attribute float aAlpha; uniform float uPx; varying float vA;
  void main(){ vec4 mv = modelViewMatrix * vec4(position,1.); vA = aAlpha; gl_PointSize = clamp(aSize * uPx * (7.0 / -mv.z), 1.0, 40.0); gl_Position = projectionMatrix * mv; }`;
const snowFrag = `
  varying float vA;
  void main(){ float d = length(gl_PointCoord-.5); float a = smoothstep(.5,.1,d); gl_FragColor = vec4(vec3(1.), a*vA); }`;

export function createWindow(canvas, opts = {}) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: devicePixelRatio < 1.5, powerPreference: 'high-performance' }); }
  catch (e) { return null; }
  const dpr = Math.min(devicePixelRatio, opts.mobile ? 1.5 : 1.75);
  renderer.setPixelRatio(dpr);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  RectAreaLightUniformsLib.init();

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x070c18);
  scene.fog = new THREE.FogExp2(0x0a1222, 0.009);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.25;
  const camera = new THREE.PerspectiveCamera(48, 1, 0.05, 120);

  // --- улица: снег, дома напротив, фонари ---
  const street = new THREE.Group(); scene.add(street);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ color: 0xdfe7f2, roughness: 0.9 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -9; street.add(ground);
  const fac = facade(); fac.wrapS = fac.wrapT = THREE.RepeatWrapping;
  const bmat = (rx, ry) => { const t = fac.clone(); t.repeat.set(rx, ry); t.needsUpdate = true; return new THREE.MeshStandardMaterial({ color: 0x1a1d24, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.9, map: t, roughness: 0.9 }); };
  [[-14, -40, 14, 6.5, 2.4, 1.3], [5, -48, 18, 7.5, 3, 1.5], [-32, -60, 16, 8.5, 2.6, 1.7], [24, -56, 14, 6, 2.2, 1.2], [-4, -78, 34, 9, 5, 1.8], [42, -72, 18, 8, 3, 1.6]].forEach(([x, z, w, h, rx, ry]) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 8), bmat(rx, ry)); b.position.set(x, -9 + h / 2, z); street.add(b);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.2, 0.3, 8.2), new THREE.MeshStandardMaterial({ color: 0xf2f6fb, roughness: 1 })); roof.position.set(x, -9 + h + 0.15, z); street.add(roof);
  });
  const lampMat = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffc77a, emissiveIntensity: 6, toneMapped: false });
  for (let i = -3; i <= 3; i++) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 6), new THREE.MeshStandardMaterial({ color: 0x15181d })); p.position.set(i * 7, -6, -14); street.add(p);
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 8), lampMat); l.position.set(i * 7, -2.9, -14); street.add(l);
    const pl = new THREE.PointLight(0xffc77a, 8, 14, 2); pl.position.set(i * 7, -3.1, -14); street.add(pl);
  }
  const moon = new THREE.Mesh(new THREE.SphereGeometry(1.6, 32, 16), new THREE.MeshBasicMaterial({ color: 0xdfe9ff, toneMapped: false }));
  moon.position.set(7, 8, -70); scene.add(moon);
  const moonLight = new THREE.DirectionalLight(0x9db8ff, 0.5); moonLight.position.set(-6, 8, -10); scene.add(moonLight);

  // --- комната: стена с проёмом, откосы, подоконник, батарея ---
  const plasterTex = plaster(); plasterTex.wrapS = plasterTex.wrapT = THREE.RepeatWrapping; plasterTex.repeat.set(3, 2);
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: plasterTex, roughness: 0.95 });
  const revealMat = new THREE.MeshStandardMaterial({ color: 0xf1f1ee, roughness: 0.5 });
  const room = new THREE.Group(); scene.add(room);
  const winGroup = new THREE.Group(); scene.add(winGroup);

  const inLight = new THREE.PointLight(0xffb36b, 5, 8, 1.8); inLight.position.set(-2.2, 2.3, 1.2); inLight.castShadow = true; inLight.shadow.mapSize.set(1024, 1024); scene.add(inLight);
  const fill = new THREE.HemisphereLight(0xffe2c4, 0x3b2a20, 0.12); scene.add(fill);
  const coldIn = new THREE.RectAreaLight(0x8fb6ff, 1.2, 1, 1); scene.add(coldIn);

  let opening = { w: 1.45, h: WIN_H };
  function buildRoom(w) {
    room.clear();
    const H = 3, W = 7, x0 = -w / 2, x1 = w / 2, y0 = SILL_Y, y1 = SILL_Y + WIN_H;
    const add = (geo, mat, x, y, z, shadow = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.receiveShadow = shadow; m.castShadow = shadow; room.add(m); return m; };
    const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
    const zc = -WALL_T / 2;
    add(B((W - w) / 2, H, WALL_T), wallMat, x0 - (W - w) / 4, H / 2, zc);
    add(B((W - w) / 2, H, WALL_T), wallMat, x1 + (W - w) / 4, H / 2, zc);
    add(B(w, y0, WALL_T), wallMat, 0, y0 / 2, zc);
    add(B(w, H - y1, WALL_T), wallMat, 0, y1 + (H - y1) / 2, zc);
    // откосы (внутренняя часть проёма)
    const rd = -WIN_Z;
    add(B(0.02, WIN_H, rd), revealMat, x0 + 0.01, (y0 + y1) / 2, -rd / 2);
    add(B(0.02, WIN_H, rd), revealMat, x1 - 0.01, (y0 + y1) / 2, -rd / 2);
    add(B(w, 0.02, rd), revealMat, 0, y1 - 0.01, -rd / 2);
    // подоконник
    const sill = new THREE.Mesh(new RoundedBoxGeometry(w + 0.34, 0.04, rd + 0.2, 3, 0.012), new THREE.MeshStandardMaterial({ color: 0xf6f6f3, roughness: 0.25 }));
    sill.position.set(0, y0 + 0.0, -rd / 2 + 0.1); sill.castShadow = sill.receiveShadow = true; room.add(sill);
    // батарея
    const rad = new THREE.Group(); rad.position.set(0, 0.22, 0.12); room.add(rad);
    const rmat = new THREE.MeshStandardMaterial({ color: 0xf3f2ee, roughness: 0.4 });
    const nfin = Math.max(6, Math.round(w / 0.09));
    for (let i = 0; i < nfin; i++) { const f = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.5, 0.08, 2, 0.02), rmat); f.position.set(-((nfin - 1) * 0.085) / 2 + i * 0.085, 0.25, 0); f.castShadow = f.receiveShadow = true; rad.add(f); }
    // горшок с растением на подоконнике
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.14, 24), new THREE.MeshStandardMaterial({ color: 0xc8643a, roughness: 0.7 }));
    pot.position.set(x1 - 0.22, y0 + 0.09, 0.02); pot.castShadow = true; room.add(pot);
    const leaf = new THREE.MeshStandardMaterial({ color: 0x3f7a4a, roughness: 0.55, side: THREE.DoubleSide });
    for (let i = 0; i < 9; i++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), leaf); const a = i * 2.3; l.scale.set(0.5, 1.6, 1); l.position.set(x1 - 0.22 + Math.cos(a) * 0.05, y0 + 0.24 + (i % 3) * 0.05, 0.02 + Math.sin(a) * 0.05); l.rotation.set(Math.sin(a) * 0.7, a, Math.cos(a) * 0.7); l.castShadow = true; room.add(l); }
    // кружка
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.09, 24), new THREE.MeshStandardMaterial({ color: 0x23344a, roughness: 0.3 })); mug.position.set(x0 + 0.25, y0 + 0.065, 0.05); mug.castShadow = true; room.add(mug);
    // пол
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshStandardMaterial({ color: 0x6e5440, roughness: 0.7 })); floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, 3); floor.receiveShadow = true; room.add(floor);
    coldIn.width = w; coldIn.height = WIN_H; coldIn.position.set(0, (y0 + y1) / 2, WIN_Z - 0.05); coldIn.lookAt(0, (y0 + y1) / 2, 2);
  }

  // --- окно ---
  let frameMat = new THREE.MeshStandardMaterial({ color: FINISH.white.hex, roughness: 0.35 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x9fc0dc, metalness: 0, roughness: 0.03, transparent: true, opacity: 0.05, envMapIntensity: 0.9, depthWrite: false });
  const sealMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.8 });
  const handleMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f2, roughness: 0.3 });
  const frostMat = new THREE.MeshBasicMaterial({ map: frostTex(), transparent: true, opacity: 0, depthWrite: false });
  let sash = null; // { tilt, turn }

  function buildWindow(st) {
    winGroup.clear();
    const w = SASHES[st.sashes].w, h = WIN_H, d = st.profile / 1000, F = 0.062, S = 0.072;
    opening = { w, h };
    buildRoom(w);
    const fin = FINISH[st.finish];
    frameMat = new THREE.MeshStandardMaterial({ color: fin.wood ? 0xffffff : fin.hex, map: fin.wood ? woodGrain(fin.hex) : null, roughness: fin.rough });
    const bx = (ww, hh, dd, mat, x, y, z, parent) => { const m = new THREE.Mesh(new THREE.BoxGeometry(ww, hh, dd), mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
    const y0 = SILL_Y, cx = 0;
    winGroup.position.set(0, 0, WIN_Z);
    // рама
    bx(w, F, d, frameMat, cx, y0 + F / 2, 0, winGroup); bx(w, F, d, frameMat, cx, y0 + h - F / 2, 0, winGroup);
    bx(F, h, d, frameMat, cx - w / 2 + F / 2, y0 + h / 2, 0, winGroup); bx(F, h, d, frameMat, cx + w / 2 - F / 2, y0 + h / 2, 0, winGroup);
    // импосты и створки
    const n = st.sashes, inner = w - 2 * F, IMP = 0.07;
    const cell = (inner - IMP * (n - 1)) / n;
    const operable = n === 1 ? 0 : n === 2 ? 1 : 1;
    const panes = st.glass === 'one' ? 2 : 3;
    for (let i = 0; i < n; i++) {
      const xL = -w / 2 + F + i * (cell + IMP), xC = xL + cell / 2, yC = y0 + h / 2, ch = h - 2 * F;
      if (i < n - 1) bx(IMP, ch, d, frameMat, xL + cell + IMP / 2, yC, 0, winGroup);
      // створка или глухое заполнение
      const isOp = i === operable;
      const grp = new THREE.Group();
      const sw = cell + 0.016, sh = ch + 0.016; // створка чуть перекрывает раму
      // шарниры: снизу слева — откид вокруг X, поворот вокруг Y
      const tilt = new THREE.Group(); tilt.position.set(xL - 0.008, y0 + F - 0.008, d / 2 - 0.004); winGroup.add(tilt);
      const turn = new THREE.Group(); tilt.add(turn); turn.add(grp);
      grp.position.set(sw / 2, sh / 2, 0);
      const sd = isOp ? d * 0.9 : d * 0.5, sz = isOp ? 0.012 : -d * 0.2;
      if (isOp) {
        bx(sw, S, sd, frameMat, 0, -sh / 2 + S / 2, sz, grp); bx(sw, S, sd, frameMat, 0, sh / 2 - S / 2, sz, grp);
        bx(S, sh, sd, frameMat, -sw / 2 + S / 2, 0, sz, grp); bx(S, sh, sd, frameMat, sw / 2 - S / 2, 0, sz, grp);
        // ручка
        const hb = bx(0.03, 0.07, 0.018, handleMat, sw / 2 - S / 2, 0, sz + sd / 2 + 0.01, grp);
        const lever = bx(0.022, 0.14, 0.016, handleMat, sw / 2 - S / 2, -0.07, sz + sd / 2 + 0.028, grp);
        sash = { tilt, turn, lever };
      } else {
        bx(sw - 0.02, 0.02, 0.02, sealMat, 0, -sh / 2 + 0.06, 0.004, grp);
      }
      // стеклопакет: 2 или 3 стекла по глубине
      const gw = sw - (isOp ? 2 * S : 0.02) + 0.02, gh = sh - (isOp ? 2 * S : 0.02) + 0.02;
      for (let k = 0; k < panes; k++) {
        const z = sz - sd / 2 + 0.01 + (k / (panes - 1)) * (sd - 0.02);
        const g = new THREE.Mesh(new THREE.BoxGeometry(gw, gh, 0.004), glassMat); g.position.set(0, 0, z); g.renderOrder = 2; grp.add(g);
      }
      // дистанционная рамка стеклопакета
      const spacer = new THREE.MeshStandardMaterial({ color: 0x8b9096, metalness: 0.7, roughness: 0.35 });
      bx(gw, 0.012, sd - 0.02, spacer, 0, -gh / 2 + 0.006, sz, grp); bx(gw, 0.012, sd - 0.02, spacer, 0, gh / 2 - 0.006, sz, grp);
      bx(0.012, gh, sd - 0.02, spacer, -gw / 2 + 0.006, 0, sz, grp); bx(0.012, gh, sd - 0.02, spacer, gw / 2 - 0.006, 0, sz, grp);
      // иней на внутреннем стекле
      const fr = new THREE.Mesh(new THREE.PlaneGeometry(gw, gh), frostMat); fr.position.set(0, 0, sz + sd / 2 - 0.006); fr.renderOrder = 3; grp.add(fr);
      if (!isOp) { tilt.userData.fixed = true; }
    }
    dirty = true;
  }

  // --- снег снаружи и сквозняк в комнату ---
  const NS = opts.mobile ? 1400 : 2600;
  const sp = new Float32Array(NS * 3), ssz = new Float32Array(NS), sal = new Float32Array(NS), svel = new Float32Array(NS);
  for (let i = 0; i < NS; i++) { sp[i * 3] = (Math.random() - 0.5) * 30; sp[i * 3 + 1] = -8 + Math.random() * 20; sp[i * 3 + 2] = -0.8 - Math.pow(Math.random(), 1.6) * 24; ssz[i] = 1.5 + Math.random() * 3.5; sal[i] = 0.5 + Math.random() * 0.5; svel[i] = 0.4 + Math.random() * 0.8; }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sg.setAttribute('aSize', new THREE.BufferAttribute(ssz, 1)); sg.setAttribute('aAlpha', new THREE.BufferAttribute(sal, 1));
  const snowMat = new THREE.ShaderMaterial({ uniforms: { uPx: { value: dpr } }, vertexShader: snowVert, fragmentShader: snowFrag, transparent: true, depthWrite: false });
  const snow = new THREE.Points(sg, snowMat); snow.frustumCulled = false; scene.add(snow);
  const ND = 260;
  const dp = new Float32Array(ND * 3), dsz = new Float32Array(ND), dal = new Float32Array(ND), dv = new Float32Array(ND * 3), dlife = new Float32Array(ND);
  const dg = new THREE.BufferGeometry();
  dg.setAttribute('position', new THREE.BufferAttribute(dp, 3)); dg.setAttribute('aSize', new THREE.BufferAttribute(dsz, 1)); dg.setAttribute('aAlpha', new THREE.BufferAttribute(dal, 1));
  const draft = new THREE.Points(dg, snowMat); draft.frustumCulled = false; scene.add(draft);
  const respawn = (i, flow) => {
    const { w, h } = opening;
    dp[i * 3] = (Math.random() - 0.5) * w * 0.8; dp[i * 3 + 1] = SILL_Y + h * (0.15 + Math.random() * 0.8); dp[i * 3 + 2] = WIN_Z - 0.05;
    dv[i * 3] = (Math.random() - 0.5) * 0.25; dv[i * 3 + 1] = -0.05 - Math.random() * 0.15; dv[i * 3 + 2] = 0.35 + Math.random() * 0.7 * flow;
    dlife[i] = 1.4 + Math.random() * 2.2; dsz[i] = 1.2 + Math.random() * 2;
  };
  for (let i = 0; i < ND; i++) { respawn(i, 1); dlife[i] = Math.random() * 3; }

  // --- постобработка ---
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), 0.32, 0.35, 0.92); composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // --- состояние ---
  const state = { sashes: 2, profile: 70, glass: 'two', finish: 'white', mode: 'closed', ...opts.state };
  const cur = { tilt: 0, turn: 0, open: 0, frost: 0 };
  let dirty = true, w = 1, h = 1;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  buildWindow(state);

  // «теплота» комплекта 0..1 — для инея и подсказок (качественно, не паспортные цифры)
  const warmth = s => Math.min(1, (s.profile - 50) / 40 * 0.5 + (s.glass === 'one' ? 0 : s.glass === 'two' ? 0.35 : 0.5));
  const quiet = s => Math.min(1, (s.glass === 'one' ? 0.25 : s.glass === 'two' ? 0.55 : 0.7) + (s.profile - 58) / 24 * 0.3);

  function resize() {
    const r = canvas.getBoundingClientRect(); w = Math.max(1, r.width); h = Math.max(1, r.height);
    renderer.setSize(w, h, false); composer.setSize(w, h);
    camera.aspect = w / h; camera.fov = w / h < 0.8 ? 66 : w / h < 1.3 ? 54 : 44; camera.updateProjectionMatrix(); dirty = true;
  }
  new ResizeObserver(resize).observe(canvas); resize();
  let visible = true; new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
  if (!opts.mobile) addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth - 0.5; mouse.ty = e.clientY / innerHeight - 0.5; }, { passive: true });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const k = 1 - Math.pow(0.004, dt);
    const T = { tilt: state.mode === 'tilt' ? 0.13 : 0, turn: state.mode === 'open' ? -1.05 : 0, open: state.mode === 'open' ? 1 : state.mode === 'tilt' ? 0.35 : 0, frost: state.mode === 'closed' ? Math.min(0.6, Math.max(0, 0.75 - warmth(state) * 1.1)) : 0 };
    for (const key in T) cur[key] += (T[key] - cur[key]) * k;
    if (sash) {
      sash.tilt.rotation.x = cur.tilt; sash.turn.rotation.y = cur.turn;
      sash.lever.rotation.z = state.mode === 'closed' ? 0 : state.mode === 'open' ? Math.PI / 2 : Math.PI;
    }
    frostMat.opacity = cur.frost;
    // снег снаружи
    if (!reduce) {
      const t = now / 1000;
      for (let i = 0; i < NS; i++) {
        sp[i * 3 + 1] -= svel[i] * dt; sp[i * 3] += Math.sin(t * 0.7 + i) * 0.15 * dt;
        if (sp[i * 3 + 1] < -9) sp[i * 3 + 1] = 12;
      }
      sg.attributes.position.needsUpdate = true;
      // сквозняк
      const flow = cur.open;
      for (let i = 0; i < ND; i++) {
        dlife[i] -= dt;
        if (dlife[i] <= 0) { respawn(i, flow); }
        dp[i * 3] += dv[i * 3] * dt; dp[i * 3 + 1] += dv[i * 3 + 1] * dt; dp[i * 3 + 2] += dv[i * 3 + 2] * dt;
        dal[i] = flow * Math.min(1, dlife[i]) * 0.9;
      }
      dg.attributes.position.needsUpdate = true; dg.attributes.aAlpha.needsUpdate = true; dg.attributes.aSize.needsUpdate = true;
    }
    coldIn.intensity = 0.8 + cur.open * 0.9;
    inLight.intensity = 5 - cur.open * 1.5;
    // камера
    mouse.x += (mouse.tx - mouse.x) * k * 0.5; mouse.y += (mouse.ty - mouse.y) * k * 0.5;
    const wide = w / h > 1.2, back = w / h < 0.8 ? 3.6 : 3.1;
    camera.position.set((wide ? -0.35 : 0.3) + mouse.x * 0.7, 1.38 - mouse.y * 0.25, back);
    camera.lookAt(wide ? -0.85 : 0, SILL_Y + WIN_H * 0.52, WIN_Z);
    if (shift) camera.setViewOffset(w, h, 0, -h * 0.14 * shift, w, h); else camera.clearViewOffset();
    composer.render();
  }
  let shift = 0;
  requestAnimationFrame(frame);

  return {
    set(patch) {
      const rebuild = ['sashes', 'profile', 'glass', 'finish'].some(k => patch[k] !== undefined && patch[k] !== state[k]);
      Object.assign(state, patch); if (rebuild) buildWindow(state);
    },
    setShift(s) { shift = s; },
    warmth: () => warmth(state), quiet: () => quiet(state), open: () => cur.open,
    state,
  };
}
