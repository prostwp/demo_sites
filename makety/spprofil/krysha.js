// СП Профиль: дом под размер покупателя, крыша перекладывается листами шириной 1,1 м
import { scena, THREE, tex, grain, planks, EASE, REDUCE } from './dvizhok.js';
import { $, el, rub, pick, D } from './app.js';

const RAL = { 8017: ['шоколад', '#44322d'], 3005: ['вишня', '#5e2028'], 6005: ['зелёный мох', '#0f4336'], 7024: ['графит', '#474a50'], 7004: ['серый', '#9b9b9b'], 9003: ['белый', '#ecece7'], 1014: ['слоновая кость', '#dfcea1'], 5005: ['синий', '#154889'] };
const st = { p: 0, t: 1, c: 8017, L: 9, W: 8 }, ANG = 34 * Math.PI / 180, OV = .5, SHEET = 1.1;
const slope = () => (st.W / 2 + OV) / Math.cos(ANG), area = () => Math.round(2 * slope() * (st.L + 2 * OV));

// высота листа над плоскостью ската: u поперёк волны, v вдоль ската, метры
const wave = { mont: (u, v) => { const q = u / .1833; return .013 * (1 + Math.cos(q * 2 * Math.PI)) + .016 * (1 - (v / .35 % 1)); }, s20: u => { const q = (u / .1375) % 1; return .02 * Math.max(0, Math.min(1, q < .5 ? (q - .1) / .1 : (.9 - q) / .1 - .5)); }, s8: u => { const q = (u / .115) % 1; return .01 * Math.max(0, Math.min(1, q < .5 ? (q - .05) / .1 : (.8 - q) / .1)); } };
function sheetGeo(kind, len) {
  const f = wave[kind], nu = kind === 'mont' ? 48 : 80, K = 1.9, vs = [];
  if (kind === 'mont') { for (let v = 0; v < len; v += .35) { vs.push(v + .0005, Math.min(len, v + .12), Math.min(len, v + .24), Math.min(len, v + .3495)); } } else for (let i = 0; i <= 8; i++) vs.push(len * i / 8);
  const P = [], I = [], n = nu + 1; vs.forEach(v => { for (let i = 0; i <= nu; i++) { const u = SHEET * i / nu; P.push(u, f(u, v) * K, v); } });
  for (let j = 0; j < vs.length - 1; j++) for (let i = 0; i < nu; i++) { const a = j * n + i; I.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}

function build(canvas) {
  const phone = () => innerWidth < 900;
  const S = scena(canvas, { fov: 27, aspect: 1.25, shadow: 13, polar: [.75, 1.5], sunPos: [-13, 13, 9], env: .42, hemi: .8, sun: 2.7, shift: () => phone() ? null : [.17, -.085] }); if (!S) return null;
  const { scene, box, std, tween } = S, wallT = grain('#f4efe6', .022), M = { wall: std(0xffffff, .95, 0, { map: wallT }), base: std(0x8d8880, .95, 0, { map: grain('#b9b2a8', .16) }), wood: std(0xffffff, .7, 0, { map: planks('#8a5a34', 7) }), frame: std(0xfaf8f4, .45), glass: std(0x5f7b8c, .06, .35, { envMapIntensity: 1.5 }), brick: std(0x9c5a43, .9, 0, { map: grain('#e2b09a', .2) }), trim: std(0x44322d, .5, .1) };
  const ground = new THREE.Mesh(new THREE.CircleGeometry(26, 72), std(0xffffff, 1, 0, { map: grain('#eef2f5', .03), transparent: true, alphaMap: tex(256, 256, (g, w) => { const q = g.createRadialGradient(w / 2, w / 2, w * .2, w / 2, w / 2, w * .5); q.addColorStop(0, '#fff'); q.addColorStop(1, '#000'); g.fillStyle = q; g.fillRect(0, 0, w, w); }) })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const body = new THREE.Group(), roof = new THREE.Group(); scene.add(body, roof); let sheets = [], H = 2.9;
  const win = (x, y, z, ry, w = 1.15, h = 1.35) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; body.add(g); box(g, M.frame, w + .16, h + .16, .1); box(g, M.glass, w, h, .13); box(g, M.frame, .06, h, .15); box(g, M.frame, w, .05, .15, 0, h * .2, 0); box(g, M.frame, w + .34, .06, .24, 0, -h / 2 - .1, .06); };
  function house() {
    S.clear(body); const { L, W } = st, x = L / 2, z = W / 2, rise = W / 2 * Math.tan(ANG);
    box(body, M.base, L + .14, .5, W + .14, 0, .25, 0); box(body, M.wall, L, H - .5, W, 0, .5 + (H - .5) / 2, 0);
    const sh = new THREE.Shape(); sh.moveTo(-z, 0); sh.lineTo(z, 0); sh.lineTo(0, rise); sh.closePath(); const g = new THREE.ExtrudeGeometry(sh, { depth: L - .1, bevelEnabled: false }); const gab = new THREE.Mesh(g, M.wood); g.attributes.uv.array.forEach((v, i, a) => { a[i] = v * .55; }); gab.rotation.y = Math.PI / 2; gab.position.set(-x + .05, H, 0); gab.castShadow = gab.receiveShadow = true; body.add(gab);
    const n = Math.max(2, Math.floor((L - 2.4) / 2.1)); for (let i = 0; i < n; i++) win(-x + 1.5 + i * ((L - 4.2) / Math.max(1, n - 1)), 1.75, z, 0);
    const dx = x - 1.15; box(body, M.wood, 1.05, 2.1, .12, dx, 1.55, z + .02); box(body, M.frame, 1.22, .09, .16, dx, 2.65, z + .02); box(body, M.base, 1.7, .5, 1.1, dx, .25, z + .55); box(body, M.base, 1.7, .25, .4, dx, .125, z + 1.3);
    win(x, 1.75, -z / 2.2, Math.PI / 2); win(x, 1.75, z / 2.2, Math.PI / 2); win(x, H + rise * .36, 0, Math.PI / 2, 1, 1.15); win(-x, 1.75, 0, -Math.PI / 2);
    box(body, M.brick, .62, rise + 1.1, .62, -x * .42, H + (rise + 1.1) / 2 - .1, -W * .1);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(.62, .3, 4), M.trim); cap.rotation.y = Math.PI / 4; cap.position.set(-x * .42, H + rise + 1.28, -W * .1); cap.castShadow = true; body.add(cap);
    // водосток по нижнему краю передней стороны
    const gx = x + OV, gz = z + OV + .07, gy = H - OV * Math.tan(ANG) - .06; const gut = new THREE.Mesh(new THREE.CylinderGeometry(.065, .065, 2 * gx, 14, 1, true, 0, Math.PI), M.trim); M.trim.side = THREE.DoubleSide; gut.rotation.z = -Math.PI / 2; gut.position.set(0, gy, gz); gut.castShadow = true; body.add(gut);
    S.cyl(body, M.trim, .05, 0, [-x + .12, gy, gz], [-x + .12, gy - .35, z + .1]); S.cyl(body, M.trim, .05, 0, [-x + .12, gy - .35, z + .1], [-x + .12, .35, z + .1]);
  }
  function lay(anim) {
    S.clear(roof); sheets = []; const { L, W } = st, kind = D.kinds[st.p].k, s = slope(), rise = W / 2 * Math.tan(ANG), full = L + 2 * OV, geo = sheetGeo(kind, s), n = Math.ceil(full / SHEET - .02), x0 = -full / 2;
    const deck = std(0x9a7348, .9); for (const side of [1, -1]) { const a = new THREE.Group(); a.position.set(0, H + rise, 0); a.rotation.y = side > 0 ? 0 : Math.PI; const b = new THREE.Group(); b.rotation.x = ANG; a.add(b); roof.add(a); box(b, deck, full - .06, .09, s - .06, 0, -.02, s / 2 - .02);
      for (let i = 0; i < n; i++) { const m = new THREE.Mesh(geo, S.std(RAL[st.c][1], D.kinds[st.p].rows[st.t].mat ? .62 : .3, .12, { side: THREE.DoubleSide, envMapIntensity: D.kinds[st.p].rows[st.t].mat ? .5 : 1.1 })); m.scale.x = i === n - 1 ? (full - SHEET * (n - 1)) / SHEET : 1; m.position.set(x0 + i * SHEET, .05, 0); m.castShadow = m.receiveShadow = true; b.add(m); sheets.push([m, i]); }
      for (const e of [-1, 1]) box(b, M.trim, .05, .19, s + .02, e * full / 2, .0, s / 2); }
    const rid = new THREE.Group(); rid.position.y = H + rise + .07; for (const side of [1, -1]) { const b = box(rid, M.trim, full + .06, .014, .2, 0, 0, 0); b.position.z = side * .083; b.position.y = -.045; b.rotation.x = side * ANG; } roof.add(rid);
    if (anim) { rid.visible = false; sheets.forEach(([m, i]) => { m.visible = false; const d = i * .055; tween(.5, k => { m.visible = true; m.position.y = .05 + (1 - k) * 1.5; }, d + .01); }); tween(.3, k => { rid.visible = true; rid.position.y = H + rise + .07 + (1 - k) * .7; }, n * .055 + .35); }
  }
  // цвет бежит по листам волной, а не щёлкает разом
  function paint() { const c = new THREE.Color(RAL[st.c][1]), mat = D.kinds[st.p].rows[st.t].mat; M.trim.color.copy(c); sheets.forEach(([m, i]) => { const a = m.material.color.clone(); tween(.35, k => { m.material.color.lerpColors(a, c, k); }, i * .04); m.material.roughness = mat ? .62 : .3; m.material.envMapIntensity = mat ? .5 : 1.1; }); }
  let near = false; const far = () => { const k = Math.max(1, (st.L + st.W) / 17) * (phone() ? .93 : 1.36); return [[14.5 * k, 8.2 * k, 19.5 * k], [0, 2.9, 0]]; }, close = () => { const x = st.L / 2, z = st.W / 2; return [[x * .5 + 2.6, H + 1.75, z + 3.7], [x * .5, H + .25, z * .82]]; };
  const cam = d => S.view(...(near ? close() : far()), d);
  M.trim.color.set(RAL[st.c][1]); house(); lay(!REDUCE); cam(0); S.start();
  S.tick((dt, t) => { if (!S.moved && !near && !REDUCE) { S.camera.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), Math.sin(t * .35) * .0006); } });
  return { size() { house(); lay(false); if (!near) cam(.3); }, kind() { lay(true); }, paint, zoom(v) { near = v; document.body.classList.toggle('near', v); cam(1.1); } };
}

export function init() {
  const K = D.kinds, P = $('#tool'); let M = null;
  P.innerHTML = '<div class="seg" id="kind" role="group" aria-label="Профиль"></div><div class="cols" id="cols" role="group" aria-label="Цвет кровли"></div><p class="cname" id="cname" aria-live="polite"></p><div class="rows" id="thick" role="group" aria-label="Толщина и покрытие"></div><div class="rng"><label>Длина дома <b id="lv"></b><input type="range" id="L" min="6" max="14" step=".5"></label><label>Ширина дома <b id="wv"></b><input type="range" id="W" min="6" max="10" step=".5"></label></div><div class="sum"><p><span id="ar"></span><strong id="total"></strong></p><a class="btn" href="#zayavka" id="go">Посчитать точно</a></div><p class="small">Лист на все скаты без подрезки, доборов и доставки. Наклон крыши принят 34°.</p>';
  const kinds = K.map((k, i) => pick('#kind', () => { st.p = i; if (!k.rows[st.t]) st.t = 0; fix(); draw(); M?.kind(); }, k.n));
  const cols = Object.entries(RAL).map(([n, [nm, c]]) => { const b = pick('#cols', () => { st.c = +n; if (!K[st.p].rows[st.t].c.includes(st.c)) st.t = K[st.p].rows.findIndex(r => r.c.includes(st.c)); draw(); M?.paint(); }); b.style.setProperty('--c', c); b.setAttribute('aria-label', `RAL ${n}, ${nm}`); b.title = `RAL ${n}`; b.dataset.n = n; return b; });
  let rows = []; const fix = () => { if (!K[st.p].rows[st.t].c.includes(st.c)) st.c = K[st.p].rows[st.t].c[0]; };
  function draw() {
    const k = K[st.p]; if (rows.kind !== st.p) { $('#thick').replaceChildren(); rows = k.rows.map((r, i) => { const b = pick('#thick', () => { st.t = i; fix(); draw(); M?.paint(); }); b.append(el('span', '', r.n), el('strong', '', rub(r.p) + '/м²')); return b; }); rows.kind = st.p; }
    kinds.forEach((b, i) => b.setAttribute('aria-pressed', i === st.p)); rows.forEach((b, i) => b.setAttribute('aria-pressed', i === st.t)); cols.forEach(b => b.setAttribute('aria-pressed', +b.dataset.n === st.c));
    $('#cname').textContent = `RAL ${st.c}, ${RAL[st.c][0]}`; $('#L').value = st.L; $('#W').value = st.W; $('#lv').textContent = String(st.L).replace('.', ',') + ' м'; $('#wv').textContent = String(st.W).replace('.', ',') + ' м';
    $('#ar').textContent = `Крыша ${area()} м²`; $('#total').textContent = '≈ ' + rub(Math.round(area() * k.rows[st.t].p / 100) * 100);
  }
  for (const k of ['L', 'W']) $('#' + k).addEventListener('input', e => { st[k] = +e.target.value; draw(); M?.size(); });
  const z = el('button', 'zoom', 'Рассмотреть лист'); z.type = 'button'; let near = false; z.addEventListener('click', () => { near = !near; z.textContent = near ? 'Показать дом' : 'Рассмотреть лист'; M?.zoom(near); }); $('.stage').append(z);
  draw(); M = build($('#model')); if (!M) z.remove();
  return { ok: !!M, note: () => `${K[st.p].n}, RAL ${st.c}, ${K[st.p].rows[st.t].n}. Дом ${st.L} × ${st.W} м, крыша около ${area()} м²`.replace(/\.(\d)/g, ',$1') };
}
