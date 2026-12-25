// Детали дверного полотна: филёнки, багет, стёжка кожи, ковка, ручка. Начало координат: левый нижний угол полотна, лицо смотрит в +z
import { THREE, box } from './scene.js';
// контур филёнки: прямой, со срезанными углами или с арочным верхом
export function outline(x, y, w, h, kind, k = 0, C = THREE.Shape) {
  const s = new C(); x += k; y += k; w -= 2 * k; h -= 2 * k;
  if (kind === 'cut') { const c = Math.min(w, h) * .14; s.moveTo(x + c, y); s.lineTo(x + w - c, y); s.lineTo(x + w - c, y + c * .45); s.lineTo(x + w - c * .45, y + c); s.lineTo(x + w, y + c); s.lineTo(x + w, y + h - c); s.lineTo(x + w - c * .45, y + h - c); s.lineTo(x + w - c, y + h - c * .45); s.lineTo(x + w - c, y + h); s.lineTo(x + c, y + h); s.lineTo(x + c, y + h - c * .45); s.lineTo(x + c * .45, y + h - c); s.lineTo(x, y + h - c); s.lineTo(x, y + c); s.lineTo(x + c * .45, y + c); s.lineTo(x + c, y + c * .45); }
  else if (kind === 'arch') { const a = Math.min(w * .3, h * .4); s.moveTo(x, y); s.lineTo(x + w, y); s.lineTo(x + w, y + h - a); s.quadraticCurveTo(x + w, y + h, x + w / 2, y + h); s.quadraticCurveTo(x, y + h, x, y + h - a); }
  else { s.moveTo(x, y); s.lineTo(x + w, y); s.lineTo(x + w, y + h); s.lineTo(x, y + h); }
  s.closePath(); return s;
}
const solid = (shape, depth, bevel, mat, z, p) => { const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 18 }); const m = new THREE.Mesh(g, mat.userData.side ? [mat, mat.userData.side] : mat); m.position.z = z; m.castShadow = m.receiveShadow = true; p.add(m); return m; };
// у дерева скосы багета красим ровным тоном: рисунок волокна на них рвётся
export const edge = (mat, color) => { mat.userData.side = new THREE.MeshStandardMaterial({ color, roughness: mat.roughness }); return mat; };
export const ring = (x, y, w, h, kind, t, depth, bevel, mat, z, p) => { const s = outline(x, y, w, h, kind); s.holes.push(outline(x, y, w, h, kind, t, THREE.Path)); return solid(s, depth, bevel, mat, z, p); };
// филёнка: багетная рамка, тонкая патина по внутреннему краю, приподнятое поле
export function panel(p, x, y, w, h, o) {
  ring(x, y, w, h, o.kind, .026, .01, .007, o.mat, o.z, p); if (o.line) ring(x + .03, y + .03, w - .06, h - .06, o.kind, .006, .004, .001, o.line, o.z, p);
  if (o.glass) { const m = new THREE.Mesh(new THREE.ShapeGeometry(outline(x + .02, y + .02, w - .04, h - .04, o.kind)), o.glass); m.position.z = o.z + .004; m.renderOrder = 3; p.add(m); }
  else solid(outline(x + .055, y + .055, w - .11, h - .11, o.kind), .006, .012, o.mat, o.z - .006, p);
}
// кожа: мягкая стёжка ромбами, в узлах пуговицы
export function leather(p, x, y, w, h, mat, btn, z, a = .115, b = .15) {
  const nx = 110, ny = 230, g = new THREE.PlaneGeometry(w, h, nx, ny), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const X = q.getX(i), Y = q.getY(i), u = X / a + Y / b, v = X / a - Y / b, e = Math.min(1, Math.min(w / 2 - Math.abs(X), h / 2 - Math.abs(Y)) / .03); q.setZ(i, .026 * Math.pow(Math.abs(Math.sin(Math.PI * u / 2) * Math.sin(Math.PI * v / 2)), .42) * e); }
  g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); m.position.set(x + w / 2, y + h / 2, z); m.castShadow = m.receiveShadow = true; p.add(m);
  const L = []; for (let i = -9; i <= 9; i++) for (let j = -20; j <= 20; j++) { const X = (i + j) * a, Y = (i - j) * b; if (Math.abs(X) < w / 2 - .04 && Math.abs(Y) < h / 2 - .04) L.push([X, Y]); }
  const s = new THREE.InstancedMesh(new THREE.SphereGeometry(.0085, 14, 10), btn, L.length), o = new THREE.Object3D(); L.forEach((c, i) => { o.position.set(x + w / 2 + c[0], y + h / 2 + c[1], z + .005); o.scale.set(1, 1, .7); o.updateMatrix(); s.setMatrixAt(i, o.matrix); }); s.castShadow = true; p.add(s);
}
// ковка: стержни и волюты
export function forged(p, x, y, w, h, mat, z) {
  const g = new THREE.Group(); g.position.set(x + w / 2, y + h / 2, z); p.add(g); const tube = (pts, r = .0062) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, r, 8), mat); m.castShadow = true; g.add(m); }, V = (a, b) => new THREE.Vector3(a, b, 0);
  const scroll = (cx, cy, r, from, dir, turns = 1.55) => { const P = []; for (let i = 0; i <= 40; i++) { const t = i / 40, a = from + dir * t * Math.PI * 2 * turns, R = r * (1 - t * .84); P.push(V(cx + Math.cos(a) * R, cy + Math.sin(a) * R)); } return P; };
  tube([V(0, -h / 2), V(0, h / 2)], .007); const R = Math.min(w * .24, h * .12);
  for (const s of [-1, 1]) { tube([V(s * w * .43, -h / 2), V(s * w * .43, h / 2)], .006); for (const c of [-1, 1]) { tube(scroll(s * w * .215, c * h * .13, R, s > 0 ? Math.PI : 0, s * c)); tube(scroll(s * w * .215, c * h * .35, R * .95, s > 0 ? Math.PI : 0, -s * c)); } }
  const k = new THREE.Mesh(new THREE.TorusGeometry(w * .1, .0065, 10, 40), mat); g.add(k); const b = new THREE.Mesh(new THREE.SphereGeometry(.017, 18, 14), mat); g.add(b); for (const c of [-1, 1]) { const d = new THREE.Mesh(new THREE.SphereGeometry(.012, 14, 10), mat); d.position.y = c * h * .245; g.add(d); }
}
export function handle(p, x, y, z, mat, side, plate = true) {
  const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); if (plate) { const s = box(.042, .235, .008, mat, 0, -.045, .004, g); s.castShadow = true; } else { const r = new THREE.Mesh(new THREE.CylinderGeometry(.026, .026, .009, 28), mat); r.rotation.x = Math.PI / 2; r.position.z = .005; g.add(r); }
  const n = new THREE.Mesh(new THREE.CylinderGeometry(.0095, .0095, .05, 16), mat); n.rotation.x = Math.PI / 2; n.position.z = .03; g.add(n);
  const lv = new THREE.Group(); lv.position.z = .054; g.add(lv); const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(side * .045, .004, 0), new THREE.Vector3(side * .1, -.002, -.003), new THREE.Vector3(side * .132, -.007, -.01)]), t = new THREE.Mesh(new THREE.TubeGeometry(c, 30, .0088, 12), mat); t.castShadow = true; lv.add(t); const e = new THREE.Mesh(new THREE.SphereGeometry(.0092, 14, 10), mat); e.position.set(side * .132, -.007, -.01); lv.add(e);
  if (plate) { const k = new THREE.Mesh(new THREE.CylinderGeometry(.0085, .0085, .006, 18), new THREE.MeshStandardMaterial({ color: 0x2b2b2b, metalness: .6, roughness: .4 })); k.rotation.x = Math.PI / 2; k.position.set(0, -.105, .01); g.add(k); } return lv;
}
