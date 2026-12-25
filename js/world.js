/* The planet, and the rules of the tale. No pictures in here, so tests can walk it without a screen.
   A place is a direction from the middle of the planet (n). The road goes once around: s = 0..1 along it, lat = steps to the side. */
(function (root) {
"use strict";
const S = root.Story || require("./story.js"), { YEARS, FRIENDS } = S;
const R = 125, TAU = Math.PI * 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const rng = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const V = {
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], add: (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], neg: (a) => [-a[0], -a[1], -a[2]],
  flat: (t, n) => V.norm(V.add(t, n, -V.dot(t, n))), dist: (a, b) => Math.acos(clamp(V.dot(a, b), -1, 1)) * R,
  step: (n, t, d) => { const a = d / R, c = Math.cos(a), s = Math.sin(a); return V.norm([n[0] * c + t[0] * s, n[1] * c + t[1] * s, n[2] * c + t[2] * s]); },
  toward: (n, m) => { const t = V.add(m, n, -V.dot(m, n)); return Math.hypot(...t) < 1e-7 ? V.any(n) : V.norm(t); }, any: (n) => V.flat(Math.abs(n[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], n),
  turn: (t, n, a) => { const c = V.cross(n, t); return V.norm(V.add([t[0] * Math.cos(a), t[1] * Math.cos(a), t[2] * Math.cos(a)], c, Math.sin(a))); },
};
/* ---- the road of years */
const road = (s) => 0.32 * Math.sin(3 * TAU * s + 0.5), mod = (s) => s - Math.floor(s);
const place = (s, lat = 0) => { const a = TAU * s, p = road(s) + lat / R; return [Math.cos(p) * Math.cos(a), Math.sin(p), Math.cos(p) * Math.sin(a)]; };
const coords = (n) => { const s = mod(Math.atan2(n[2], n[0]) / TAU); return { s, lat: (Math.asin(clamp(n[1], -1, 1)) - road(s)) * R }; };
const END = YEARS.map((y, i) => (i < 8 ? YEARS[i + 1].s : 1)), chapterOf = (s) => { let c = 0; for (let i = 0; i < 9; i++) if (s >= YEARS[i].s) c = i; return c; };
const at = (c, t, lat) => place(YEARS[c].s + (END[c] - YEARS[c].s) * t, lat), ahead = (n) => { const { s, lat } = coords(n); return V.toward(n, place(s + 0.004, lat)); };

const HEART = { s: 0.944, n: place(0.944), a: 12.5, b: 18, door: 2.5 }; HEART.f = ahead(HEART.n); HEART.r = V.cross(HEART.f, HEART.n);
const inHeart = (n) => { if (V.dot(n, HEART.n) < 0.97) return { e: 99, x: 99, y: 99 }; const x = V.dot(n, HEART.f) * R, y = V.dot(n, HEART.r) * R; return { x, y, e: (x / HEART.a) ** 2 + (y / HEART.b) ** 2 }; };

const SPOT = {
  start: at(0, 0.24, 0), bob98: at(0, 0.42, 5), tree98: at(0, 0.66, -9),
  alice01: at(1, 0.17, 5), herbert: at(1, 0.8, -7), station: at(1, 0.935, 6),
  bench05: at(2, 0.2, 5), house05: at(2, 0.24, 14), paint: at(2, 0.53, -10),
  olsen05: at(2, 0.37, 13), olsen11: at(3, 0.63, 13), olsen22: at(6, 0.64, -27), table: at(3, 0.84, 0),
  bob11: at(3, 0.5, 5), house11: at(3, 0.52, 14), shop: at(3, 0.2, -14), apples: at(3, 0.76, 17), pizza: at(3, 0.84, -13),
  alice16: at(4, 0.2, 9), camp: at(4, 0.86, -4),
  bob19: at(5, 0.2, 6), alice19: at(5, 0.82, -7),
  bob22: at(6, 0.52, 24), alice22: at(6, 0.52, -24), red22: at(6, 0.52, 33), house22: at(6, 0.52, -33),
  bob26: at(7, 0.3, 6), alice: V.step(HEART.n, HEART.r, 7), door: V.step(HEART.n, V.neg(HEART.f), 15),
  olsenEnd: place(0.986, 7.5), homeHouse: place(0.9955, 15), home: place(0.995, 4), hill: place(0.012, -21), hometown: place(0.995, 0),
};
/* the big hearts of 2005: trampolines. top: how high */
const PADS = [[0.4, -9, 3.3, 1.2], [0.462, -13, 3.6, 3.9], [0.53, -10, 3.9, 6.8], [0.48, -22, 2.8, 2.2], [0.68, -20, 3.4, 3.4], [0.75, -8, 2.6, 1.8]].map(([t, l, r, top]) => ({ n: at(2, t, l), r, top }));
const ERRANDS = [["🥛", "shop"], ["🍎", "apples"], ["🍕", "pizza"]];

function noise(seed) {
  const h = (x, y, z) => { let a = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177) ^ seed; a = Math.imul(a ^ (a >>> 13), 1274126177); return ((a ^ (a >>> 16)) >>> 0) / 4294967296; }, f = (t) => t * t * (3 - 2 * t), m = (a, b, t) => a + (b - a) * t;
  const n = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), u = f(x - i), v = f(y - j), w = f(z - k); return m(m(m(h(i, j, k), h(i + 1, j, k), u), m(h(i, j + 1, k), h(i + 1, j + 1, k), u), v), m(m(h(i, j, k + 1), h(i + 1, j, k + 1), u), m(h(i, j + 1, k + 1), h(i + 1, j + 1, k + 1), u), v), w); };
  return (p, s, o) => { let a = 0, k = 0.5, t = 0; for (let i = 0; i < o; i++) { a += n(p[0] * s + 31.7 * i, p[1] * s + 11.3 * i, p[2] * s + 57.1 * i) * k; t += k; k *= 0.5; s *= 2.03; } return a / t; };
}
const nz = noise(23), AMP = [6, 9, 8, 5, 15, 3.5, 4, 2.5, 1.5], MID = YEARS.map((y, i) => (y.s + END[i]) / 2);
const amp = (s) => { for (let i = 0; i < 9; i++) { const a = MID[i], b = i < 8 ? MID[i + 1] : 1 + MID[0], q = s < MID[0] ? s + 1 : s; if (q >= a && q < b) return AMP[i] + (AMP[(i + 1) % 9] - AMP[i]) * ss(0.25, 0.75, (q - a) / (b - a)); } return 3; };
const flats = Object.keys(SPOT).map((k) => ({ n: SPOT[k], r: /house|red/.test(k) ? 5.5 : 3.5 }));
const height = (n) => {
  const { s, lat } = coords(n), L = Math.abs(lat), c = chapterOf(s); let h = 1.1 + Math.max(0, nz(n, 7, 4) - 0.36) * amp(s) * (0.35 + 0.65 * ss(3, 20, L));
  if (c === 6) { const w = ss(0.12, 0.35, (s - 0.7) / 0.1) * (1 - ss(0.7, 0.92, (s - 0.7) / 0.1)); h += w * 7 * ss(6, 21, L); }     // the valley between two houses
  { const d = V.dist(n, SPOT.alice16); if (d < 13) h += 3.6 * (1 - ss(2.5, 13, d)); } { const d = V.dist(n, SPOT.hill); if (d < 12) h += 4.2 * (1 - ss(2, 12, d)); }
  { const d = V.dist(n, SPOT.camp); if (d < 21) h += (1.5 - h) * (1 - ss(13, 21, d)); }                       // a hollow, out of the wind
  { const e = inHeart(n).e; if (e < 6) h += (1.1 - h) * (1 - ss(1.6, 6, e)); }
  const shore = 43 + (nz(n, 4, 2) - 0.5) * 14; return h + (-3 - h) * ss(shore, shore + 13, L);
};
const floorH = (n) => { let h = height(n); return Math.max(h, 0.1); };

/* what grows where. t: 0..1 inside the year. late: only when they have found each other again */
const DECO = [
  [["🌳", 1.1, 16], ["🌷", 0.4, 26], ["🌱", 0.4, 16], ["🌼", 0.35, 14], [":-)", 0.6, 4], ["@}-,-", 0.5, 9]],
  [["🌳", 1.3, 34], ["🌸", 0.6, 34], ["🌻", 0.75, 30], ["🍓", 0.55, 22], ["🌲", 1.2, 20], ["🍄", 0.6, 20], ["🧁", 0.7, 10], ["🌈", 1.9, 3], ["🌷", 0.45, 34], ["🍦", 0.7, 10], ["🎸", 0.7, 4], ["🍩", 0.6, 10]],
  [["🌳", 1.3, 24], ["🌹", 0.5, 44], ["💐", 0.55, 14], ["💕", 0.6, 22], ["🌷", 0.45, 30], ["🍓", 0.45, 14], ["🪴", 0.6, 10], ["📦", 0.6, 9]],
  [["🌳", 1.25, 28], ["🏠", 1.7, 6], ["🏡", 1.6, 5], ["🚲", 0.7, 6], ["🌻", 0.6, 20], ["🗑️", 0.5, 6], ["🚗", 0.9, 5], ["🌿", 0.45, 24], ["🧺", 0.5, 6], ["📮", 0.7, 3], ["🪑", 0.5, 6]],
  [["🎄", 1.4, 44], ["🌲", 1.3, 24], ["⛄", 0.9, 10], ["❄️", 0.35, 18], ["🏔️", 3.2, 6], ["🛷", 0.6, 5]],
  [["🌳", 1.1, 7], ["🍂", 0.4, 16], ["🪑", 0.5, 3], ["🥀", 0.4, 6]],
  [["🌳", 1.1, 12], ["🍂", 0.4, 12], ["🌾", 0.5, 26], ["📦", 0.6, 6]],
  [["🌳", 1.0, 4], ["🪑", 0.5, 1], ["🌱", 0.35, 5]],
  [],
];
const LATE = [[8, "🌳", 1.2, 16], [8, "🌷", 0.45, 50], [8, "🌻", 0.7, 30], [8, "🌸", 0.6, 24], [8, "🏮", 0.6, 14], [7, "🌷", 0.45, 40], [7, "🌳", 1.2, 14], [7, "🌼", 0.4, 30], [6, "🌻", 0.7, 24], [6, "🌹", 0.5, 20], [5, "🌸", 0.6, 30], [5, "🌷", 0.45, 40], [5, "🌳", 1.2, 14], [0, "🌻", 0.7, 14], [0, "🏮", 0.6, 6]];
const SOLID = { "🌳": 0.45, "🌲": 0.45, "🎄": 0.45, "🏠": 1.1, "🏡": 1.1, "🏔️": 1.0, "⛄": 0.6, "🚗": 0.9 };

function create(saved) {
  const rnd = rng(1998), W = { R, V, YEARS, END, SPOT, PADS, HEART, road, place, coords, chapterOf, height, floor: floorH, inHeart, ahead, at, time: 0, ev: [] }, say = (t, o) => W.ev.push({ t, ...o });
  const m = W.me = { v: 1, ch: 0, q: {}, friends: [], treats: 1, read: [], path: [], walk: 0, mem: 0, end: 0, sky: [], sk: {}, duo: [] }, q = () => W.me.q;
  /* ---- things that stand still */
  W.deco = []; const taken = [...flats.map((f) => ({ n: f.n, r: f.r + 1.5 })), ...PADS.map((p) => ({ n: p.n, r: p.r + 0.5 }))]; for (const k in FRIENDS) taken.push({ n: at(FRIENDS[k].ch, FRIENDS[k].t, FRIENDS[k].lat), r: 2 });
  const free = (n, r) => height(n) > 0.55 && inHeart(n).e > 1.7 && taken.every((o) => V.dist(o.n, n) > o.r + r);
  const plant = (c, e, sz, count, late) => { for (let i = 0; i < count; i++) for (let k = 0; k < 60; k++) { const t = rnd(), l = (rnd() < 0.5 ? -1 : 1) * (2.6 + sz + rnd() * (e === "🏔️" ? 0 : 40) + (e === "🏔️" ? 33 : 0)), n = at(c, t, l), r = sz * 0.9; if (!free(n, r) || W.deco.some((d) => d.solid && V.dist(d.n, n) < (d.solid + 0.7) * d.s + r)) continue; W.deco.push({ e, n, s: sz * (0.82 + rnd() * 0.45), a: rnd() * 6.28, h: height(n), c, t, late: !!late, solid: SOLID[e] || 0 }); break; } };
  DECO.forEach((L, c) => L.forEach(([e, s, k]) => plant(c, e, s, k))); LATE.forEach(([c, e, s, k]) => plant(c, e, s, k, 1));
  const rock = (n, r, c, late) => W.deco.push({ e: "", n, s: 1, a: 0, h: height(n) + 9, c, t: 0, late: !!late, solid: r }); rock(SPOT.house05, 3, 2); rock(SPOT.house11, 3, 3); rock(SPOT.shop, 2.4, 3); rock(SPOT.red22, 3, 6); rock(SPOT.house22, 3, 6); rock(SPOT.homeHouse, 3.2, 8, 1); rock(SPOT.camp, 0.7, 4);
  const solid = W.deco.filter((d) => d.solid);
  /* ---- things to pick up */
  W.snacks = []; for (let c = 0; c < 8; c++) for (let i = 0; i < (c < 5 ? 6 : 2); i++) for (let k = 0; k < 40; k++) { const n = at(c, 0.05 + rnd() * 0.87, (rnd() - 0.5) * 44); if (free(n, 1)) { W.snacks.push({ e: c === 4 ? "🐟" : ["🍎", "🍓", "🍪"][i % 3], n, c, h: height(n) + 0.8, back: 0 }); break; } }
  W.letters = []; S.LETTERS.forEach((L, c) => L.forEach((x, i) => { for (let k = 0; k < 60; k++) { const n = at(c, (i + 0.25 + rnd() * 0.5) / L.length, (i % 2 ? 1 : -1) * (3.5 + rnd() * 11)); if (c > 7 || free(n, 0.6)) { const a = c > 7 ? [[6, -5], [-6, -8], [-7, 5], [7, 11], [1, -12.5]][i] : 0, p = a ? V.step(V.step(HEART.n, HEART.f, a[0]), HEART.r, a[1]) : n; W.letters.push({ id: c + "." + i, n: p, c, x, h: height(p) + 1.1 }); break; } } }));
  /* ---- creatures */
  W.beasts = Object.keys(FRIENDS).map((key) => { const f = FRIENDS[key], n = at(f.ch, f.t, f.lat); return { key, f, home: n, n: n.slice(), d: V.neg(ahead(n)), h: floorH(n), y: 0, vy: 0, trust: 0, hops: 0, v: 0, t: 1 }; }); const beast = (k) => W.beasts.find((b) => b.key === k);
  W.beast = beast; const has = W.has = (k) => W.me.friends.includes(k);
  const join = W.join = (k) => { if (has(k)) return; W.me.friends.push(k); beast(k).trust = 1; say("friend", { k }); if (k === "mouse") open(1); };
  W.present = (b) => { if (has(b.key) || W.me.end || b.f.ch > W.me.ch) return false; if (b.key === "mouse") return !!q().bob98; if (b.key === "heart") return !!q().heart1; if (b.key === "balloon") return !!q().alice01b; if (b.key === "potato") return !!q().bob19; return true; };

  /* ---- people. each: where, who, and which scene comes now */
  const person = (id, who, c, when, scene) => ({ id, who, c, n: SPOT[id], when, scene });
  W.people = [
    person("bob98", "bob", 0, () => 1, () => (!q().bob98 ? "bob98" : null)),
    person("alice01", "alice", 1, () => 1, () => (!q().alice01 ? "alice01" : !q().alice01b && W.three() >= 3 ? "alice01b" : null)),
    person("station", "both", 1, () => q().alice01b, () => (q().herbert && !q().station ? "station" : null)),
    person("bench05", "both", 2, () => 1, () => (!q().bench05 ? "bench05" : q().gotpaint && !q().paint05 ? "paint05" : null)),
    person("olsen05", "olsen", 2, () => q().paint05, () => (!q().olsen05 ? "olsen05" : null)), person("olsen11", "olsen", 3, () => 1, () => (!q().olsen11 ? "olsen11" : null)), person("olsen22", "olsen", 6, () => 1, () => (!q().olsen22 ? "olsen22" : null)), person("olsenEnd", "olsen", 8, () => W.me.end, () => (!q().olsenEnd ? "olsenEnd" : null)),
    person("table", "both", 3, () => q().bob11b, () => (!q().dinner ? "dinner" : null)),
    person("bob11", "bob", 3, () => !q().bob11b, () => (!q().bob11 ? "bob11" : !q().bob11b && W.shopping() >= 3 ? "bob11b" : null)),
    person("alice16", "alice", 4, () => 1, () => (!q().alice16 ? "alice16" : null)),
    person("bob19", "bob", 5, () => 1, () => (!q().bob19 ? "bob19" : null)), person("alice19", "alice", 5, () => 1, () => (!q().alice19 && q().potato ? "alice19" : null)),
    person("bob22", "bob", 6, () => 1, () => (!q().bob22 ? "bob22" : null)), person("alice22", "alice", 6, () => 1, () => (!q().alice22 ? "alice22" : null)),
    person("bob26", "bob", 7, () => 1, () => (!q().bob26 ? "bob26" : null)), person("alice", "alice", 8, () => 1, () => (!q().heart1 ? "heart1" : W.me.walk && !q().heart2 ? "heart2" : null)),
    person("home", "both", 8, () => W.me.end, () => (!q().home ? "home" : null)),
  ];
  W.there = (p) => p.when() && p.c <= W.me.ch && (p.id === "home" || p.id === "olsenEnd") === !!W.me.end;
  W.again = (p) => { const l = [...S.YEARS.keys()], g = W.me.q, last = { alice01: g.alice01b ? "alice01b" : "alice01", bench05: g.paint05 ? "paint05" : "bench05", bob11: g.bob11b ? "bob11b" : "bob11", alice: "heart1", table: "dinner", station: g.station ? "station" : "station0" }[p.id] || p.id; return S.AGAIN[last] || S.AGAIN.bob26; };
  W.three = () => W.me.friends.filter((k) => FRIENDS[k].ch === 1 && k !== "balloon").length; W.shopping = () => ERRANDS.filter(([, id]) => q()["got_" + id]).length; W.ERRANDS = ERRANDS;
  W.grump = () => { if (W.me.end) return { n: V.step(SPOT.home, ahead(SPOT.home), -9), c: "end" }; let c = 0; const here = chapterOf(coords(W.P.n).s); for (const k in S.GRUMP.at) if (+k <= W.me.ch && +k <= Math.max(3, here)) c = +k; return c ? { n: at(c, ...S.GRUMP.at[c]), c } : null; };

  /* a scene is over: what changes in the world */
  const open = (c) => { if (W.me.ch < c) { W.me.ch = c; say("year", { c }); } };
  W.done = (id) => {
    const g = q(); if (g[id]) return; g[id] = 1; say("done", { id });
    if (id === "alice01b") { /* the balloon can be found now */ } if (id === "herbert") join("balloon"); if (id === "station") open(2); if (id === "paint05") open(3); if (id === "dinner") open(4); if (id === "camp") { seals(); open(5); } if (id === "potato") join("potato");
    if (g.bob22 && g.alice22 && !g.glimpse) { g.glimpse = 1; open(7); say("glimpse"); } if (id === "bob26") open(8);
    if (id === "drafted") { join("heart"); W.me.walk = 1; say("walk"); } if (id === "heart2") { W.me.walk = 0; W.me.end = 1; W.memories(true); say("reunion"); }
  };
  W.goHome = () => { const P = W.P; P.n = V.step(SPOT.hometown, ahead(SPOT.hometown), -3); P.c = P.f = V.toward(P.n, SPOT.home); P.h = floorH(P.n); P.y = P.vy = 0; P.ground = true; };

  /* ---- where to next */
  W.goal = () => {
    const g = q(), m = W.me, b = (k) => beast(k).n, S_ = SPOT; if (m.end) return !g.home ? { n: S_.home, text: "Somebody is waving" } : !g.hill ? { n: S_.hill, text: "Crumb wants to show you something" } : null;
    if (!g.bob98) return { n: S_.bob98, text: "Somebody is sitting there" }; if (!has("mouse")) return { n: b("mouse"), text: "Something moved behind that tree" };
    if (m.ch < 1) return null; if (!g.alice01) return { n: S_.alice01, text: "Somebody is laughing" }; if (!g.alice01b) return W.three() < 3 ? { n: nearest(), text: `Find any three of them: ${W.three()} of 3` } : { n: S_.alice01, text: "Show Alice" }; if (!g.herbert) return { n: S_.herbert, text: "A balloon, not very far away" }; if (!g.station) return { n: S_.station, text: "Bob, on a platform, with flowers" };
    if (!g.bench05) return { n: S_.bench05, text: "A bench. Two people" }; if (!g.gotpaint) return { n: S_.paint, text: "The paint, on top of the hearts" }; if (!g.paint05) return { n: S_.bench05, text: "Bring them the paint" };
    if (!g.bob11) return { n: S_.bob11, text: "Bob, outside the house" }; if (!g.bob11b) { const e = ERRANDS.find(([, id]) => !g["got_" + id]); return e ? { n: S_[e[1]], text: `Shopping: ${W.shopping()} of 3. Next, ${e[0]}` } : { n: S_.bob11, text: "Bring Bob the shopping" }; } if (!g.dinner) return { n: S_.table, text: "All the lights have gone out. Except one" };
    if (!g.alice16) return { n: S_.alice16, text: "Alice, on a hill" }; if (!has("seal")) return { n: b("seal"), text: m.treats ? "A hungry seal" : "A hungry seal. Find a snack first" }; if (!g.camp) return { n: S_.camp, text: "A fire. Everybody's cold" };
    if (!g.bob19) return { n: S_.bob19, text: "Bob" }; if (!g.potato) return { n: b("potato"), text: "Something, in the middle of nothing" }; if (!g.alice19) return { n: S_.alice19, text: "Alice. It's quite a way" }; if (m.ch < 6) return { n: at(5, 0.98, 0), text: "• • •" };
    if (!g.bob22) return { n: S_.bob22, text: "A red house" }; if (!g.alice22) return { n: S_.alice22, text: "A yellow house" }; if (!g.bob26) return { n: S_.bob26, text: "Somebody on a bench" };
    if (!g.heart1) return inHeart(W.P.n).e < 1 ? { n: S_.alice, text: "" } : { n: S_.door, text: "Further on" }; if (!g.drafted) return { n: b("heart"), text: "Back to Bob. Something isn't right" };
    const s = coords(W.P.n).s; return s > 0.97 ? { n: V.step(HEART.n, HEART.f, 13), text: "Alice" } : s > 0.9 ? { n: S_.alice, text: "Alice" } : { n: place(mod(s - 0.03)), text: "The long way home" };
  };
  const nearest = () => W.beasts.filter((b) => b.f.ch === 1 && W.present(b) && b.key !== "balloon").sort((a, b) => V.dist(a.n, W.P.n) - V.dist(b.n, W.P.n))[0]?.n || SPOT.alice01;

  /* ---- you */
  const P = W.P = { n: SPOT.start.slice(), c: null, f: null, y: 0, vy: 0, ground: true, speed: 0, h: 0 }; P.c = P.f = ahead(P.n); P.h = floorH(P.n);
  /* how far time goes. the rest hasn't happened yet */
  W.limit = () => (W.me.end ? 9 : W.me.ch >= 8 ? HEART.s + 0.0135 : END[W.me.ch] - 0.003);
  const may = W.may = (s, from) => { const m = W.me; if (m.end) return true; if (m.walk) return !((s > 0.866 && s < 0.9) || (from <= 0.866 && s >= 0.9 && from > 0.5)); return s <= W.limit(); };
  W.lift = () => (!has("balloon") ? 0 : W.me.end ? 26 : W.me.walk ? 14 : W.me.ch < 3 ? 2.2 : W.me.ch < 4 ? 4.5 : W.me.ch < 7 ? 8 : 11);

  W.puff = () => (W.me.end ? 1e9 : W.me.walk ? 6 : W.me.ch < 3 ? 0.6 : W.me.ch < 5 ? 1.6 : 3);   // how long Herbert can pull before he has to breathe

  /* ---- what is within reach */
  W.near = () => {
    const d = (n) => V.dist(P.n, n), g = q(), m = W.me; if (P.y > 3) return null;
    if (beast("balloon").f && W.present(beast("balloon")) && d(SPOT.herbert) < 5) return { k: "scene", id: "herbert", name: "A balloon, in a tree", say: "to talk" };
    if (W.present(beast("potato")) && d(beast("potato").n) < 3.4) return { k: "scene", id: "potato", name: "Something round", say: "to look at it" };
    if (W.present(beast("heart")) && !g.drafted && d(beast("heart").n) < 3.4) return { k: "scene", id: "drafted", name: "Somebody is hiding behind the bench", say: "to look" };
    if (m.ch >= 4 && !g.camp && has("seal") && d(SPOT.camp) < 5) return { k: "scene", id: "camp", name: "A fire", say: "to sit down" };
    if (m.end && g.home && d(SPOT.hill) < 4) return { k: "scene", id: "hill", name: "The top of the hill", say: "to sit with Crumb" };
    let best = null, bd = 5; for (const p of W.people) if (W.there(p)) { const x = d(p.n); if (x < bd) { bd = x; best = { k: "person", p, name: p.who === "olsen" ? "Mr Olsen, from next door" : p.who === "both" && (p.id !== "station" || g.station) ? "Alice and Bob" : p.who === "bob" || p.id === "station" ? "Bob" : "Alice", say: "to talk" }; } }
    const u = W.grump(); if (u && d(u.n) < Math.min(3.6, bd)) return { k: "grump", c: u.c, name: "Somebody angry", say: "to talk" }; if (best) return best;
    let b = null; bd = 6.5; for (const x of W.beasts) if (W.present(x) && x.f.way !== "story" && d(x.n) < bd) { bd = d(x.n); b = x; } return b ? { k: "beast", b, name: b.f.n } : null;
  };
  W.feed = (b) => { if (W.me.treats < 1) return false; W.me.treats--; say("munch", { b }); b.trust += 0.51; if (b.trust >= 1) join(b.key); else say("more", { b }); return true; };

  /* ---- stuck? time only counts while you are really at it. somebody who manages is never told */
  const stuck = { climb: 0, chase: 0, back: 0 }, told = {}; W.stuck = stuck;
  const help = (dt) => {
    const m = W.me, g = m.q, run = W.beasts.find((b) => b.f.way === "chase" && W.present(b) && V.dist(b.n, P.n) < 9), on = { climb: g.bench05 && !g.gotpaint && V.dist(P.n, SPOT.paint) < 26, chase: !!run, back: m.walk && !m.mem && coords(P.n).s > 0.815 && coords(P.n).s < 0.9 };
    if (run && run.key !== stuck.who) { stuck.who = run.key; stuck.chase = 0; told.chase = 0; }
    for (const k in on) if (on[k]) { stuck[k] += dt; const i = told[k] || 0, x = S.HELP[k][i]; if (x && stuck[k] > x[0] && has("mouse")) { told[k] = i + 1; say("help", { k, i, text: x[1] }); } }
  };

  /* ---- the sky. what they send each other comes down where you are, and stays there.
     m.sky: [what, n (3 numbers), who sent it, year, size]. m.sk: how far each year's list has come */
  let talk = null, quiet = 0; const sizeOf = (e) => (e === "🦭" ? 0.85 : e === "⛄" ? (m0.sky.filter((x) => x[0] === e).length ? 2.1 : 1.3) : e === "⛺" ? 2.2 : e === "🦒" ? 2.4 : e === "🚌" ? 1.9 : e === "🐋" ? 3.2 : e === "🧱" || e === "🌙" ? 1.1 : 0.95), m0 = W.me;
  const spots = Object.keys(SPOT).filter((k) => k !== "camp").map((k) => SPOT[k]);
  const land = (e, w, c, from, near = 6, far = 14, words = "") => { const m = W.me, s = c === 5 ? 1.5 : sizeOf(e); for (let k = 0; k < 50; k++) { /* where you are looking, so that you see it come */ const wide = k < 25 ? (c === 5 ? 0.12 : 0.5) : 3.1, n = V.step(from, V.turn(V.flat(P.c, from), from, (rnd() - 0.5) * 2 * wide + (c === 5 && k < 25 ? 0.36 : 0)), near + rnd() * (far - near)), q = coords(n); if (height(n) < 0.6 || inHeart(n).e < 1.7 || !(m.end || (q.s <= END[c] - 0.002 && q.s >= YEARS[c].s + 0.002)) || spots.some((o) => V.dist(o, n) < 3) || solid.some((d) => V.dot(d.n, n) > 0.999 && V.dist(d.n, n) < d.solid * d.s + s * 0.6) || m.sky.some((o) => V.dist([o[1], o[2], o[3]], n) < (o[5] + s) * 0.5)) continue; const x = [e, ...n.map((v) => +v.toFixed(5)), w, c, s, words]; m.sky.push(x); return x; } return null; };
  const seals = () => { let have = W.me.sky.filter((x) => x[0] === "🦭").length; for (let k = 0; have < S.SEALS && k < 400; k++) { const x = land("🦭", "B", 4, at(4, 0.1 + rnd() * 0.8, (rnd() - 0.5) * 16), 1, 7); if (x) { have++; say("drop", { x, still: 1 }); } } };
  W.rate = [9, 9, 8, 7, 4, 2, 5]; W.talking = () => talk; W.weather = (dt) => weather(dt);
  const weather = (dt) => {
    const m = W.me; if (talk) {
      if (m.walk) return (talk = null); talk.t -= dt; while (talk && talk.t <= 0) { const [w, text, , e, k = 1] = talk.x.m[talk.i]; if (text === "...") talk.l.push(w + " ..."); else { if (talk.l.length && talk.l[talk.l.length - 1].endsWith(" ...")) talk.l.pop(); if (text && text !== "ha") talk.l.push(w + " " + text); }
        talk.i++; const nx = talk.x.m[talk.i]; say("news", { w, text, l: talk.l.slice(), hold: nx ? nx[2] : 0, c: talk.c }); if (e && m.sky.length < 260) for (let j = 0; j < k; j++) { if (e === "🦭" && !m.end && m.sky.filter((x) => x[0] === e).length >= S.SEALS) break; const by = talk.at, x = (by && by[4] !== w && land(e, w, talk.c, [by[1], by[2], by[3]], 1.5, 3.2, j ? "" : text)) || land(e, w, talk.c, P.n, talk.c === 5 ? 5 : 6, talk.c === 5 ? 8 : 14, j ? "" : text); if (x) { if (!j) talk.at = x; say("drop", { x, wait: 0.2 + j * (k > 9 ? 0.22 : 0.3) }); } }
        if (nx) talk.t += nx[2]; else { if (talk.x.q) say("quip", { q: talk.x.q }); talk = null; quiet = 0; } } return; }
    quiet += dt; const c = m.end ? "end" : m.ch === 7 && W.here === 6 && !m.sk[6] ? 6 : m.ch; if (m.walk || (c === "end" ? !m.q.home : W.here !== c || !m.q.bob98 || !S.SKY[c])) return; const L = c === "end" ? S.AFTER : S.SKY[c], i = m.sk[c] || 0;
    if (c === "end") { if (quiet < 15 + (i % 3) * 5) return; m.sk.end = i + 1 < L.length ? i + 1 : 4; } else { const t = (coords(P.n).s - YEARS[c].s) / (END[c] - YEARS[c].s);
      /* 2019: all of it is heard before the year lets you go */
      if (c === 5) { if (i >= L.length) { if (m.q.alice19) open(6); return; } if (quiet < 0.9 || (i === L.length - 1 && !m.q.alice19) || !(m.q.alice19 || quiet > 6 || t >= [0.01, 0.1, 0.2, 0][i])) return; m.sk[c] = i + 1; return void (talk = { x: L[i], k: i, i: 0, t: 0, l: [], c }); }
      if (i >= L.length) return; if (quiet < 2 || (quiet < W.rate[c] && t < (i + 0.5) / (L.length + 0.4))) return; m.sk[c] = i + 1; }
    talk = { x: L[i], k: i, i: 0, t: 0, l: [], c: c === "end" ? 8 : c };
  };

  /* ---- the last walk: every message opens, newest first */
  W.order = Object.keys(FRIENDS).filter((k) => k !== "heart").sort((a, b) => FRIENDS[b].ch + FRIENDS[b].t - FRIENDS[a].ch - FRIENDS[a].t);
  W.memAt = (i) => 0.79 - (0.79 - 0.045) * (i / (W.order.length - 1)); W.memories = (all) => { const s = coords(P.n).s, m = W.me; if (all) { for (const k of W.order) join(k); m.mem = W.order.length + 1; return; } if (s > 0.9) return; while (m.mem < W.order.length && s <= W.memAt(m.mem)) { const k = W.order[m.mem++]; const late = !has(k); if (late) { const b = beast(k); b.n = V.step(P.n, V.turn(P.f, P.n, 2.4), 6); join(k); } say("memory", { k, late }); } if (m.mem === W.order.length && s < 0.018) { m.mem++; say("memory", { k: "you" }); } };

  let edgeT = -9; const edge = (why) => { if (W.time - edgeT > 9) { edgeT = W.time; say("edge", { why }); } };
  /* one step of time. input: x right, y forward (-1..1), jump held, look: turn of the camera */
  W.step = (dt, i) => {
    W.time += dt; const m = W.me; if (i.look) P.c = V.turn(P.c, P.n, i.look); P.c = V.flat(P.c, P.n); const r = V.cross(P.c, P.n), ix = i.x || 0, iy = i.y || 0, L = Math.min(1, Math.hypot(ix, iy)); let sp = 0;
    if (L > 0.05) {
      const t = V.flat(V.add([r[0] * ix, r[1] * ix, r[2] * ix], P.c, iy), P.n); P.f = t; sp = (m.walk && m.mem <= W.order.length ? 6.4 : W.here === 5 && !m.walk && !m.end ? 6 : 8.2) * L; let to = V.step(P.n, t, sp * dt);
      for (const d of solid) { if (d.c > m.ch || (d.late && !m.end) || V.dot(d.n, to) < 0.9992 || P.h + P.y > d.h + d.s * 2.6) continue; const k = d.solid * d.s + 0.45, x = V.dist(to, d.n); if (x < k && x > 1e-4) to = V.step(d.n, V.toward(d.n, to), k); }
      for (const p of W.people) if (W.there(p)) { const k = p.who === "both" ? 1.9 : 1.2, x = V.dist(to, p.n); if (x < k && x > 1e-4) to = V.step(p.n, V.toward(p.n, to), k); }
      if (m.q.bench05 && m.ch >= 2) for (const p of PADS) { const k = p.r * 0.62, x = V.dist(to, p.n); if (P.ground && p.top < 4 && x < k && x > 1e-4) to = V.step(p.n, V.toward(p.n, to), k); }
      if (m.ch >= 8 || m.end) { const a = inHeart(P.n), b = inHeart(to); if ((a.e < 1) !== (b.e < 1) && !(Math.abs(b.y) < HEART.door && P.y < 3)) to = P.n; }
      const a = coords(P.n), b = coords(to); if (!may(b.s, a.s)) { to = place(a.s, b.lat); edge(m.walk ? "quiet" : m.ch >= 8 ? "heart" : "future"); }
      if (height(to) < 0.15 && height(to) < height(P.n)) { const back = place(coords(to).s, a.lat); to = height(back) >= 0.15 && may(coords(back).s, a.s) ? back : P.n; edge("sea"); }
      P.n = to; P.c = V.flat(P.c, to); P.f = V.flat(P.f, to);
    }
    P.speed = sp; const gh = floorH(P.n), dh = gh - P.h; if (P.ground) P.h += dh * Math.min(1, dt * 14); else { P.y -= dh; P.h = gh; }
    if (i.jump && P.ground && !P.was) { P.vy = 8.2; P.ground = false; P.puff = W.puff(); say("jump"); for (const b of W.beasts) if (b.f.way === "hop" && W.present(b) && V.dist(b.n, P.n) < 6.5) { b.hops++; b.last = W.time; b.trust = b.hops / 3; b.vy = 5.5; b.y = 0.01; if (b.hops >= 3) join(b.key); } }
    const cap = W.lift(); P.fly = false; if (!P.ground) { const was = P.y; P.vy -= 20 * dt; if (i.jump && cap && P.vy < 2.5 && P.y < cap && P.puff > 0) { P.puff -= dt; P.vy = Math.min(3.4, P.vy + 36 * dt); P.fly = true; } else if (i.jump && cap && P.vy < -1.5) { P.vy = -1.5; P.fly = true; } P.y += P.vy * dt;
      if (m.q.bench05 && m.ch >= 2 && P.vy < 0) for (const p of PADS) { const top = floorH(p.n) + p.top - P.h; if (V.dist(P.n, p.n) < p.r * 1.08 && was >= top - 0.05 && P.y <= top) { P.y = top; P.puff = 0.25; P.vy = i.jump ? 14.2 : 12.6; say("boing"); } }
      if (P.y <= 0) { P.y = 0; P.vy = 0; P.ground = true; say("land"); } } P.was = !!i.jump;
    if (m.q.bench05 && !m.q.gotpaint && V.dist(P.n, SPOT.paint) < 3.2 && P.y > 6.2) { m.q.gotpaint = 1; say("paint"); }
    if (m.q.bob11 && !m.q.bob11b) for (const [e, id] of ERRANDS) if (!m.q["got_" + id] && V.dist(P.n, SPOT[id]) < (id === "shop" ? 4.4 : 2.2)) { m.q["got_" + id] = 1; say("errand", { e, id }); }
    for (const x of W.snacks) { if (x.back > W.time || x.c > m.ch) continue; if (V.dot(x.n, P.n) > 0.999 && V.dist(x.n, P.n) < 1.5 && P.y < 2.5) { x.back = W.time + 80; m.treats++; say("snack", { e: x.e, n: x.n, h: x.h }); } }
    if (!m.walk) for (const x of W.letters) if (x.c <= m.ch && (x.c < 8 || m.q.heart1) && !m.read.includes(x.id) && V.dot(x.n, P.n) > 0.999 && V.dist(x.n, P.n) < 1.7 && P.y < 2.5) { m.read.push(x.id); say("letter", { x }); }
    weather(dt); help(dt); if (m.walk) W.memories(); const pt = m.path[m.path.length - 1], c = coords(P.n); if (!pt || Math.hypot(((c.s - pt[0] + 1.5) % 1 - 0.5) * TAU * R, c.lat - pt[1]) > 4) { m.path.push([+c.s.toFixed(4), +c.lat.toFixed(1)]); if (m.path.length > 1600) m.path = m.path.filter((_, k) => k % 2 === 0); }
    const c2 = chapterOf(c.s); if (W.here !== c2) { W.here = c2; say("enter", { c: c2 }); } const inside = inHeart(P.n).e < 1 && m.ch >= 8; if (inside !== !!W.inside) { W.inside = inside; say("heart", { inside }); }
    for (const b of W.beasts) if (W.present(b)) creature(b, dt);
  };
  function creature(b, dt) {
    const f = b.f, d = V.dist(b.n, P.n); b.seen = d; if (d > 60) return; let sp = 0; const face = () => (b.d = V.toward(b.n, P.n));
    if (f.way === "still" && d < 6) { face(); if (P.speed < 0.3 && P.ground) b.trust += dt / 2.4; else b.trust = Math.max(0, b.trust - dt * 0.4); if (b.trust >= 1) join(b.key); }
    else if (f.way === "chase" && d < 7.5) { b.run = 1; if (d < 4.4 && P.speed > 1) b.trust += dt / 3; if (b.trust >= 1) return join(b.key); const c = coords(b.n), away = V.neg(V.toward(b.n, P.n)); let go = away; if (V.dist(b.n, b.home) > 15) b.side = b.side || (V.dot(V.cross(b.n, away), V.toward(b.n, b.home)) > 0 ? 1 : -1); else if (V.dist(b.n, b.home) < 8) b.side = 0; if (b.side) go = V.turn(away, b.n, b.side * 1.5); b.d = go; sp = f.e === "🐌" || f.e === "🐢" ? 4.4 : 6.6; }
    else if (d < 6.5) { face(); if (f.way === "hop" && b.hops && W.time - b.last > 7) { b.hops = 0; b.trust = 0; } }
    else { if (f.way === "still" || f.way === "chase") b.trust = Math.max(0, b.trust - dt * 0.15); b.t -= dt; if (b.t < 0 && f.way !== "story") { b.t = 2 + rnd() * 4; b.go = rnd() < 0.55 ? V.step(b.home, V.turn(V.any(b.home), b.home, rnd() * 6.28), rnd() * 3.5) : null; } if (b.go && V.dist(b.n, b.go) > 0.3) { b.d = V.toward(b.n, b.go); sp = 1.3; } }
    if (sp) { const to = V.step(b.n, b.d, sp * dt); if (height(to) > 0.5 && may(coords(to).s, coords(b.n).s)) b.n = to; else b.side = b.side ? -b.side : 1; b.d = V.flat(b.d, b.n); } b.v = sp;
    if (b.y > 0 || b.vy > 0) { b.vy -= 20 * dt; b.y = Math.max(0, b.y + b.vy * dt); if (!b.y) b.vy = 0; } b.h = floorH(b.n);
  }
  /* somebody may be in the middle of a sentence. t: which list, which one, how far, how long until the next line */
  W.save = () => JSON.stringify({ me: W.me, p: P.n, t: talk ? { c: talk.c, k: talk.k, i: talk.i, t: +talk.t.toFixed(2), l: talk.l, at: talk.at } : undefined });
  if (saved) { const d = JSON.parse(saved); if (d.me.v !== 1) throw 0; Object.assign(W.me, d.me); P.n = V.norm(d.p); P.c = P.f = W.me.walk ? V.neg(ahead(P.n)) : ahead(P.n); P.h = floorH(P.n); for (const k of W.me.friends) beast(k).trust = 1; if (W.me.q.heart2 && !W.me.end) W.me.end = 1;
    const o = d.t, x = o && (o.c === 8 ? S.AFTER : S.SKY[o.c] || [])[o.k]; if (x && x.m[o.i]) talk = { ...o, x, t: Math.max(1.5, o.t) }; }
  return W;
}
root.World = { create, R, V, rng, YEARS, END, AMP }; if (typeof module !== "undefined") module.exports = root.World;
})(typeof window !== "undefined" ? window : globalThis);
