// Hi-Tech Территория: лестница под число ступеней покупателя и шесть видов перил с ценой за метр
import { scena, THREE, tex, grain, planks, EASE, REDUCE } from './dvizhok.js';
import { $, el, rub, pick, plural, D } from './app.js';
const st = { k: 0, n: 12 }, T = .3, R = .15, W = 1.35, len = () => Math.round(st.n * Math.hypot(T, R) * 10) / 10;

function build(canvas) {
  const phone = () => innerWidth < 900, S = scena(canvas, { fov: 26, aspect: 1.05, shadow: 5, polar: [.9, 1.52], az: [-1.1, 1.15], sunPos: [-3.5, 6.5, 5.5], sun: 2.1, env: .55, hemi: .3, exposure: .95, nb: .012 }); if (!S) return null;
  const { scene, box, cyl, std, tween } = S, stone = grain('#6f655c', .3, 16000);
  const M = { step: std(0xffffff, .55, 0, { map: stone }), side: std(0xe4ddd1, .9), wall: std(0xffffff, .95, 0, { map: grain('#99a09a', .05) }), floor: std(0xffffff, .5, 0, { map: grain('#a08f7c', .07) }), steel: std(0xdfe3e6, .2, 1, { envMapIntensity: 1.5 }), brass: std(0xd9a441, .22, 1, { envMapIntensity: 1.4 }), wood: std(0xffffff, .38, 0, { map: planks('#7d2f1a', 3) }), black: std(0x23262a, .45, .5), glass: new THREE.MeshPhysicalMaterial({ color: 0xbfe0dc, roughness: .05, transparent: true, opacity: .24, envMapIntensity: 1.5, depthWrite: false, side: THREE.DoubleSide }), edge: std(0x7fb8ae, .2, 0, { transparent: true, opacity: .8 }) };
  const stairs = new THREE.Group(), rail = new THREE.Group(); scene.add(stairs, rail);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(26, 14), M.floor); M.floor.map.repeat.set(7, 4); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; scene.add(fl); const bw = new THREE.Mesh(new THREE.PlaneGeometry(26, 9), M.wall); M.wall.map.repeat.set(6, 2); bw.position.set(0, 4.5, -W / 2); bw.receiveShadow = true; scene.add(bw);
  const X = i => (i - st.n / 2) * T, Zr = W / 2 - .09; // лицо лестницы смотрит на зрителя, подъём слева направо
  const bar = (pts, r, m, g = rail) => { const c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'catmullrom', .08), q = new THREE.Mesh(new THREE.TubeGeometry(c, pts.length * 14, r, 12), m); q.castShadow = q.receiveShadow = true; g.add(q); return q; };
  function steps() { S.clear(stairs); for (let i = 0; i < st.n; i++) { const h = (i + 1) * R; box(stairs, M.side, T, h - .035, W - .04, X(i) + T / 2, (h - .035) / 2, 0); box(stairs, M.step, T + .03, .035, W, X(i) + T / 2 - .015, h - .0175, 0); } const h = st.n * R; box(stairs, M.side, 1.5, h - .035, W - .04, X(st.n) + .75, (h - .035) / 2, 0); box(stairs, M.step, 1.53, .035, W, X(st.n) + .735, h - .0175, 0); }
  // высота перил над носиком ступени; y линии вдоль лестницы
  const Y = (x, h) => Math.min(st.n * R, Math.max(R, (x - X(0)) / T * R + R)) + h;
  function rails(anim) {
    S.clear(rail); const v = D.items[st.k].v, a = X(0) + .15, b = X(st.n) + 1.3, k = X(st.n - 1), m = v === 'brass' ? M.brass : M.steel, H = v === 'kids' ? 1.2 : .95, z = Zr, line = (h, x0 = a, x1 = b, zz = z) => [[x0, Y(x0, h), zz], [k - .12, Y(k - .12, h), zz], [k + .12, Y(k + .12, h), zz], [x1, Y(x1, h), zz]];
    if (v === 'wall') { const zz = -W / 2 + .09, p = line(.9, a - .1, b, zz); bar([[a - .16, p[0][1] - .1, zz - .03], [a - .1, p[0][1], zz], ...p.slice(1), [b + .04, p[3][1] - .02, zz - .05]], .025, M.steel); for (let x = a + .25; x < b; x += .9) { const y = Y(x, .9); cyl(rail, M.steel, .009, 0, [x, y - .02, zz], [x, y - .08, zz - .02]); cyl(rail, M.steel, .009, 0, [x, y - .08, zz - .02], [x, y - .08, -W / 2]); cyl(rail, M.steel, .035, 0, [x, y - .08, -W / 2 + .001], [x, y - .08, -W / 2 + .012], 20); } }
    else {
      const hand = v === 'wood' ? M.wood : m, loop = v === 'rigel' || v === 'kids', y0 = Y(a, H); // поручень с мягким загибом внизу, как на работах компании
      const low = v === 'kids' ? .6 : .55; if (loop) bar([[a + .1, Y(a + .1, low), z + .06], [a - .12, y0 - (H - low) - .02, z + .06], [a - .24, y0 - (H - low) / 2, z + .06], [a - .12, y0 - .06, z + .03], ...line(H)], .025, hand); else bar(line(H, a - .1), v === 'wood' ? .031 : .025, hand); if (loop && v === 'kids') bar(line(low, a + .05, b, z + .06), .02, m);
      const post = v === 'wood' ? M.wood : m, pr = v === 'wood' ? .026 : .021, px = []; for (let i = 0; X(i) + .15 < k - .4; i += v === 'glass' ? 3 : 4) px.push(X(i) + .15); px.push(k + .15, (k + .15 + b) / 2 - .02, b - .03);
      px.forEach(x => { const y = Y(x, 0) - (x < k ? .0 : 0), g = Math.floor((x - X(0)) / T) * R + R, gy = x > k ? st.n * R : g; cyl(rail, post, pr, 0, [x, gy, z], [x, Y(x, H) - .02, z], 18); cyl(rail, m, .045, 0, [x, gy, z], [x, gy + .014, z], 24); if (v === 'wood') { cyl(rail, M.steel, .028, 0, [x, gy + .02, z], [x, gy + .1, z], 18); cyl(rail, M.steel, .028, 0, [x, Y(x, H) - .1, z], [x, Y(x, H) - .02, z], 18); } });
      if (v === 'rigel' || v === 'wood') for (const h of v === 'wood' ? [.2, .36, .52, .68] : [.25, .45, .65]) bar(line(h, a, b, z + .03), .008, M.steel);
      if (v === 'brass' || v === 'kids') { const s = v === 'kids' ? .1 : .15; for (let x = a + s; x < b - .05; x += s) { if (px.some(q => Math.abs(q - x) < .03)) continue; const gy = x > k ? st.n * R : Math.floor((x - X(0)) / T) * R + R; cyl(rail, m, v === 'kids' ? .008 : .011, 0, [x, v === 'kids' ? Y(x, .06) : gy, z], [x, Y(x, H) - .02, z], 10); } if (v === 'kids') bar(line(.06, a, b), .01, m); }
      if (v === 'glass') for (let i = 0; i < px.length - 1; i++) { const x0 = px[i] + .045, x1 = px[i + 1] - .045; if (x1 - x0 < .15) continue; const s = new THREE.Shape(), xs = [x0, ...(x0 < k && x1 > k ? [k] : []), x1]; xs.forEach((x, j) => s[j ? 'lineTo' : 'moveTo'](x, Y(x, .1))); xs.slice().reverse().forEach(x => s.lineTo(x, Y(x, .84))); s.closePath(); const g = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: .01, bevelEnabled: false }), [M.glass, M.edge]); g.position.z = z - .005; g.renderOrder = 3; rail.add(g); for (const x of [x0, x1]) for (const h of [.25, .68]) box(rail, M.steel, .06, .05, .035, x + (x === x0 ? -.01 : .01), Y(x, h), z); }
    }
    if (anim) { rail.position.y = .5; tween(.55, q => { rail.position.y = .5 * (1 - q); }); }
  }
  function cam(d) { const s = 2.6 + st.n * .335 * .84, h = st.n * R; S.view([-s * .5, h * .5 + 1.5 + s * .13, s * 1.72], [.22, h * .5 + .42, 0], d); }
  steps(); rails(false); cam(0); S.start(); S.tick((dt, t) => { if (!S.moved && !REDUCE) S.camera.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), Math.sin(t * .35) * .0007); });
  return { kind() { rails(true); }, size() { steps(); rails(false); cam(.35); } };
}

export function init() {
  let M = null; $('#tool').innerHTML = '<div class="opts" id="opts" role="group" aria-label="Вид перил"></div><div class="rng"><label>Сколько у вас ступеней <b id="nv"></b><input type="range" id="N" min="4" max="18" step="1"></label></div><div class="sum"><p><span id="ln"></span><strong id="total"></strong></p><a class="btn" href="#zayavka" id="go">Вызвать замерщика</a></div>';
  const bs = D.items.map((o, i) => { const b = pick('#opts', () => { st.k = i; draw(); M?.kind(); }), im = el('img'); im.src = 'img/' + o.f; im.alt = ''; b.append(im, el('span', '', o.n), el('strong', '', 'от ' + rub(o.p))); return b; });
  function draw() { const o = D.items[st.k]; bs.forEach((b, i) => b.setAttribute('aria-pressed', i === st.k)); $('#N').value = st.n; $('#nv').textContent = st.n; $('#ln').textContent = `${String(len()).replace('.', ',')} м по ${rub(o.p)}`; $('#total').textContent = 'от ' + rub(Math.round(len() * o.p / 100) * 100); }
  $('#N').addEventListener('input', e => { st.n = +e.target.value; draw(); M?.size(); });
  draw(); M = build($('#model'));
  return { ok: !!M, note: () => `${D.items[st.k].n}, ${st.n} ${plural(st.n, 'ступень', 'ступени', 'ступеней')}, около ${String(len()).replace('.', ',')} м` };
}
