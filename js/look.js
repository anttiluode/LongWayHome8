/* Shapes that are not emojis: the planet, houses, the big heart, mist, the northern lights. */
(function (root) {
"use strict";
const { V, R } = root.World, T = root.THREE, col = (c) => new T.Color(c).convertSRGBToLinear();
const lam = (c, glow = 0, o) => new T.MeshLambertMaterial(Object.assign({ color: col(c), emissive: col(c).multiplyScalar(glow) }, o));
const box = (w, h, d, c, x = 0, y = 0, z = 0) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), typeof c === "number" ? lam(c) : c); o.position.set(x, y, z); return o; };
const BLANK = 0xf1eff7, NOW = [0x9ddc7a, 0x7fce63, 0xbfe09a, 0x8ecb6c, 0xe6eefa, 0xc9c8b2, 0xd8c48c, 0xbfc3c4, 0xd4d6de], LATE = [0x9ddc7a, 0x7fce63, 0xbfe09a, 0x8ecb6c, 0xe6eefa, 0xa9da8a, 0xc4db84, 0x9ed980, 0xa4de8a], PATH = [0.5, 0.6, 0.6, 0.7, 0.45, 0.25, 0.3, 0.08, 0];

/* The planet. Every year has its own patch of ground, which can be blank (it hasn't happened yet), itself, or itself again later on. */
function planet(W, N = 150) {
  const P = [], I = [], c0 = [], c1 = [], c2 = [], ch = [], wave = [], soft = [], list = Array.from({ length: 9 }, () => []), a = new T.Color(), b = new T.Color(), sand = new T.Color(0xf1e2b6), ice = new T.Color(0xdbeaf8), way = new T.Color(0xf6e9c6);
  for (const [A, B, C] of [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[-1, 0, 0], [0, 1, 0], [0, 0, -1]], [[0, 0, -1], [0, 1, 0], [1, 0, 0]], [[0, 0, 1], [0, 1, 0], [-1, 0, 0]], [[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[1, 0, 0], [0, 0, 1], [0, -1, 0]]]) {
    const o = P.length / 3; for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
      const u = Math.tan((i / N - 0.5) * Math.PI / 2), v = Math.tan((j / N - 0.5) * Math.PI / 2), n = V.norm([A[0] * u + B[0] * v + C[0], A[1] * u + B[1] * v + C[1], A[2] * u + B[2] * v + C[2]]), h = W.height(n), q = W.coords(n), jit = (Math.sin(n[0] * 91 + n[2] * 57) * Math.sin(n[1] * 77)), s = Math.max(0, Math.min(0.9999, q.s + Math.sin(n[1] * 19 + 1) * Math.sin(n[1] * 7.3) * 0.0035)), c = W.chapterOf(s), k = P.length / 3;
      P.push(n[0] * (R + h), n[1] * (R + h), n[2] * (R + h)); ch.push(c); wave.push((q.s - W.YEARS[c].s) / (W.END[c] - W.YEARS[c].s)); soft.push(c ? 1 : Math.max(0, Math.min(1, s / 0.012))); list[c].push(k); a.setHex(NOW[c]); b.setHex(LATE[c]);
      const onWay = Math.max(0, 1 - Math.abs(q.lat + Math.sin(q.s * 190) * 1.2) / 2.3); if (onWay) { a.lerp(way, onWay * PATH[c]); b.lerp(way, onWay * 0.65); } if (h < 0.6) { a.lerp(c === 4 ? ice : sand, 0.85); b.lerp(c === 4 ? ice : sand, 0.85); } else if (h > 5 && c !== 4) { a.lerp(new T.Color(0xffffff), 0.12); }
      a.offsetHSL(0, 0, jit * 0.022); b.offsetHSL(0, 0, jit * 0.022); a.convertSRGBToLinear(); b.convertSRGBToLinear(); const z = col(BLANK).offsetHSL(0, 0, jit * 0.006); c0.push(z.r, z.g, z.b); c1.push(a.r, a.g, a.b); c2.push(b.r, b.g, b.b); }
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = o + j * (N + 1) + i; I.push(k, k + 1, k + N + 1, k + 1, k + N + 2, k + N + 1); } }
  const g = new T.BufferGeometry(), C = new Float32Array(c0); g.setAttribute("position", new T.Float32BufferAttribute(P, 3)); g.setAttribute("color", new T.BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals();
  const m = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
  /* now: 0..1 how far this year has arrived. late: 0..1 how far it has come back to life */
  m.paint = (c, now, late) => { for (const k of list[c]) { const w = wave[k], x = Math.max(0, Math.min(1, now * 1.6 - w * 0.6)) * soft[k], y = Math.max(0, Math.min(1, late * 1.6 - w * 0.6)); for (let e = k * 3; e < k * 3 + 3; e++) { const v = c0[e] + (c1[e] - c0[e]) * x; C[e] = v + (c2[e] - v) * y; } } g.attributes.color.needsUpdate = true; };
  return m;
}
function house(wall, door = 0x8a5a3a) {
  const g = new T.Group(), w = lam(wall), win = lam(0xfff0b8, 0.35), trim = lam(0xfffaf0); g.wall = w; g.win = win; g.add(box(6, 4, 5, w, 0, 1.6, 0)); const roof = new T.Mesh(new T.ConeGeometry(5.1, 2.8, 4), lam(0x9a5b4c)); roof.rotation.y = Math.PI / 4; roof.position.y = 5; roof.scale.z = 0.88; g.add(roof);
  g.add(box(0.8, 1.8, 0.8, 0xb98a78, 1.7, 5.3, -0.8), box(1.5, 2.5, 0.2, trim, 0, 1.05, 2.5), box(1.2, 2.3, 0.24, door, 0, 1.0, 2.54)); const knob = new T.Mesh(new T.SphereGeometry(0.09, 10, 8), lam(0xffd35c)); knob.position.set(0.42, 1, 2.7); g.add(knob);
  for (const x of [-2, 2]) g.add(box(1.4, 1.3, 0.2, trim, x, 2.1, 2.48), box(1.15, 1.05, 0.24, win, x, 2.1, 2.5)); for (const x of [-3.02, 3.02]) g.add(box(0.1, 1.2, 1.4, win, x, 2.1, 0)); return g;
}
const bench = (c = 0xa9794f) => { const g = new T.Group(); g.add(box(3.6, 0.2, 1, c, 0, 0.75, 0), box(3.6, 0.8, 0.16, c, 0, 1.4, -0.5)); for (const x of [-1.5, 1.5]) g.add(box(0.2, 0.8, 0.8, 0x7d5a3a, x, 0.35, 0)); return g; };

/* A heart you can walk into. k: size. sunk: how deep the point sits in the ground */
const heartAt = (u, v, k) => [(15 * Math.sin(u) - 4 * Math.sin(3 * u)) * Math.sin(v) * k, (15 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u)) * Math.sin(v) * k, 8.4 * Math.cos(v) * k];
/* the doorway is cut by the material, so that its edge is smooth */
function doorway(m) { m.onBeforeCompile = (s) => { s.vertexShader = "varying vec3 vAt;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvAt = position;"); s.fragmentShader = "varying vec3 vAt;\n" + s.fragmentShader.replace("void main() {", "void main() {\nif (abs(vAt.x) < 2.8 && vAt.y < 1.5 + 1.2 * sqrt(max(0.0, 7.84 - vAt.x * vAt.x))) discard;"); }; return m; }
function heart(k, sunk) {
  const P = [], I = [], A = 150, B = 90; for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const p = heartAt(i / A * Math.PI * 2, j / B * Math.PI, k); P.push(p[0], p[1] + sunk, p[2]); }
  for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const a = j * (A + 1) + i, q = [a, a + 1, a + A + 1, a + A + 2], y = q.reduce((s, z) => s + P[z * 3 + 1], 0) / 4; if (y < -5) continue; I.push(a, a + A + 1, a + 1, a + 1, a + A + 1, a + A + 2); }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
/* curtains of light, very slow */
function aurora() {
  const g = new T.Group(); g.sheets = []; for (let q = 0; q < 3; q++) { const w = 70, P = [], C = [], I = [], top = col([0x6a4cf0, 0x3c9ce8, 0xa04ce0][q]), low = col([0x2ee08a, 0x58e070, 0x28c8b0][q]); for (let i = 0; i <= w; i++) for (let j = 0; j < 3; j++) { P.push((i / w - 0.5) * 170, j * 15, 0); const c = j === 1 ? 0.75 + 0.25 * Math.sin(i * 0.9 + q) : 0, z = low.clone().lerp(top, j / 2).multiplyScalar(c); C.push(z.r, z.g, z.b); } for (let i = 0; i < w; i++) for (let j = 0; j < 2; j++) { const a = i * 3 + j; I.push(a, a + 3, a + 1, a + 1, a + 3, a + 4); }
    const b = new T.BufferGeometry(); b.setAttribute("position", new T.Float32BufferAttribute(P, 3)); b.setAttribute("color", new T.Float32BufferAttribute(C, 3)); b.setIndex(I); const m = new T.Mesh(b, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, blending: T.AdditiveBlending, side: T.DoubleSide, depthWrite: false, fog: false })); m.frustumCulled = false; m.position.set(0, 20 + q * 9, -60 - q * 16); g.add(m); g.sheets.push(m); }
  g.sway = (t, k) => { g.visible = k > 0.01; if (!g.visible) return; g.sheets.forEach((m, q) => { m.material.opacity = k * (0.3 + 0.07 * Math.sin(t * 0.21 + q)); const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const c = Math.floor(i / 3), j = i % 3; p.setZ(i, Math.sin(c * 0.13 + t * 0.16 + q * 2) * 11 + Math.sin(c * 0.31 - t * 0.1) * 3); p.setY(i, j * (17 + 6 * Math.sin(c * 0.19 + t * 0.12 + q * 3)) + Math.sin(c * 0.11 + t * 0.09 + q) * 4); } p.needsUpdate = true; }); }; return g;
}
root.Look = { col, lam, box, planet, house, bench, heart, doorway, aurora };
})(window);
