// node tests/save.js : save between any two lines of any conversation, load, and nobody is interrupted
const { create, V } = require("../js/world.js"), S = require("../js/story.js"), assert = require("assert"), T = 1 / 20;
const Q = { bob98: 1, intro: 1, alice01: 1, alice01b: 1, herbert: 1, station: 1, bench05: 1, gotpaint: 1, paint05: 1, bob11: 1, bob11b: 1, dinner: 1, alice16: 1, camp: 1, bob19: 1, potato: 1, alice19: 1, home: 1, hill: 1 };
let n = 0;
for (const c of [0, 1, 2, 3, 4, 5, 6, "end"]) { const L = c === "end" ? S.AFTER : S.SKY[c]; L.forEach((x, k) => x.m.forEach((_, cut) => {
  if (!cut) return; let W = create(); Object.assign(W.me, { ch: c === "end" ? 8 : c, end: c === "end" ? 1 : 0, q: { ...Q }, friends: ["mouse"], sk: { [c]: k } }); W.P.n = c === "end" ? W.place(0.02, 0) : W.at(c, 0.5, 0); W.P.c = W.P.f = W.ahead(W.P.n); W.P.h = W.floor(W.P.n);
  const got = [], step = () => { W.step(T, {}); for (const e of W.ev.splice(0)) if (e.t === "news") got.push([e.w, e.text, e.l.join("/")]); }; for (let t = 0; got.length < cut && t < 40; t += T) step(); assert(got.length >= cut, `${c}.${k} begins`);
  const things = W.me.sky.length; W = create(W.save()); assert.equal(W.me.sky.length, things); for (let t = 0; got.length < x.m.length && t < 40; t += T) step(); assert.deepEqual(got.map((g) => g.slice(0, 2)), x.m.map((l) => l.slice(0, 2)), `${c}.${k} saved after line ${cut}`); n++;
})); }
console.log(`saved in the middle ${n} times, every conversation went on where it was`);
{ const W = create(); W.me.sk = {}; const old = JSON.parse(W.save()); delete old.t; assert(create(JSON.stringify(old))); console.log("a save with nobody speaking opens too"); }
