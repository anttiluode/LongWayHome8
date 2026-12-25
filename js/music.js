/* Seven tunes by Antti (made with Suno), one at a time, with long silences in between. */
(function (root) {
"use strict";
const NAMES = ["friend", "expedition", "cake", "bottle", "snow", "higher", "development"], LOUD = 0.34, el = {}; let on = true, now = null, want = null, since = 0, rest = 0, ok = false, low = 0, soft = 1;
const get = (k) => { if (!el[k]) { const a = new Audio(`music/${k}.mp3`); a.preload = "auto"; a.volume = 0; a.vol = 0; a.addEventListener("ended", () => { a.vol = 0; if (now === k) { now = null; rest = k === "cake" ? 1 : 35 + Math.random() * 25; } }); a.addEventListener("error", () => { if (now === k) { now = null; rest = 60; } }); el[k] = a; } return el[k]; };
const Music = root.Music = {
  NAMES, start() { ok = true; }, get on() { return on; }, get now() { return now; }, get rest() { return rest; },
  toggle() { on = !on; if (on) rest = 0; return on; },
  /* k: the tune that suits the moment, or null for silence. fast: change without waiting */
  step(dt, k, fast) {
    if (!ok) return; if (k !== want) { want = k; since = 0; } since += dt; rest = Math.max(0, rest - dt); low = Math.max(0, low - dt); soft += Math.max(-dt * 1.6, Math.min(dt * 0.5, (low ? 0.45 : 1) - soft));
    if (now && now !== want && (fast || since > 5)) { now = null; rest = Math.min(rest, 2); }
    if (on && !now && want && rest <= 0 && (fast || since > 1.5) && !document.hidden) { now = want; const a = get(now); if (a.ended || a.currentTime > a.duration - 3) a.currentTime = 0; const p = a.play(); p && p.catch(() => { now = null; rest = 3; }); }
    for (const j in el) { const a = el[j], to = on && j === now && !document.hidden ? LOUD : 0; if (a.vol === to && to === 0 && a.paused) continue; const v = a.vol + Math.max(-dt * LOUD / 2.5, Math.min(dt * LOUD / 2.5, to - a.vol)); a.vol = v; a.volume = Math.max(0, Math.min(1, v * soft)); if (v <= 0 && to === 0 && !a.paused) a.pause(); else if (to && a.paused && !a.ended) { const p = a.play(); p && p.catch(() => {}); } }
  },
  /* make room for somebody who is speaking */
  duck(sec) { low = Math.max(low, sec); },
  quiet(sec) { now = null; rest = Math.max(rest, sec); },
};
})(window);
