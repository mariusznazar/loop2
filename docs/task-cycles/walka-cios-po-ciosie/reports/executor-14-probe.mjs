// Random fights whose pace and program change; run from a directory directly under .runs/, after a build.
import { fightAt, flashesShown, planFight, planFightAnew } from "../../dist/browser/view/scene-fight-plan.js";
let seed = 7;
const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const pick = (list) => list[Math.floor(rnd() * list.length)];
const bite = { side: "creature", action: "strike", answer: "hitTaken" };
const lost = { side: "creature", action: "lost", answer: "readiness" };
const spell = (answer = "hurt") => ({ side: "character", action: "spark", answer });
const kinds = [ [bite, spell()], [lost, spell()], [spell("stands"), lost], [spell()], [bite] ];
const turn = (last) => {
  const steps = pick(kinds);
  return { look: { steps, outcome: last ? "end" : null }, stepsMs: steps.map((s) => (s === bite ? 350 : 400)),
    flashesAtMs: steps.map((s) => (s.side === "character" ? pick([100, 150, 300]) : null)) };
};
const fight = (n) => Array.from({ length: n }, (_, i) => turn(i === n - 1));
const wrong = {}; const seen = {};
const bad = (what, info) => { (wrong[what] ??= []).push(info); };
const count = (what) => (seen[what] = (seen[what] ?? 0) + 1);
for (let run = 0; run < 6000; run++) {
  let now = rnd() * 1000, flashed = []; const begunFlashes = [];
  for (let f = 0; f < 2; f++) {
    let turns = fight(1 + Math.floor(rnd() * 15)), pace = pick([1, 2, 4, 8, 16]);
    let game = 5000, solved = false;
    let plan = planFight({ turns, leftMs: game / pace, minutes: 5, pace }, now, pick(["attack", "attackStop"]), flashed);
    let at = [-1, -1, -1];
    const watch = (time, p) => {
      const x = fightAt(p, time, false); count(x.kind);
      for (const v of [x.ms, x.losingMs, x.share]) if (v !== undefined && v !== null && !(v >= -1e-6)) bad("number", [run, x]);
      if (x.kind !== "step") return x;
      if (!(x.ms <= p.turns[x.turn].steps[x.step].lengthMs + 1e-6)) bad("over length", x);
      const next = [x.turn, x.step, x.ms];
      const d = next.map((v, i) => v - at[i]);
      if (d[0] < 0 || (d[0] === 0 && (d[1] < 0 || (d[1] === 0 && d[2] < -1e-6)))) bad("back", [run, at, next]);
      at = next; return x;
    };
    while (game > 0) {
      const mode = rnd(); const oldPace = pace; let replaced = false;
      if (mode < 0.15) pace = pick([1, 2, 4, 8, 16]);
      if (mode > 0.93) { turns = [...turns.slice(0, Math.floor(rnd() * turns.length)), ...fight(1 + Math.floor(rnd() * 6))]; replaced = true; }
      if (mode > 0.12 && mode < 0.17) solved = !solved;
      const next = planFightAnew(plan, { turns: solved ? [] : turns, leftMs: game / pace, pace }, now);
      if (next !== plan) {
        count("replanned");
        const looks = (p) => JSON.stringify(p.turns.map((t) => t.look));
        if (looks(next) !== looks(plan)) at = [-1, -1, -1];
        else {
          const a = fightAt(plan, now - 1e-7, false), b = fightAt(next, now + 1e-7, false);
          if (a.kind === "step" && b.kind === "step" && a.turn === b.turn && a.step === b.step && Math.abs(a.ms - b.ms) > 0.01) bad("jump", [run, a, b]);
          if (a.kind === "threat" && b.kind === "threat" && Math.abs(a.ms - b.ms) > 0.01 && b.ms > 0.01) bad("threat jump", [run, a, b]);
          if (a.kind === "step" && b.kind !== "step") {
            const t = plan.turns[a.turn]; if (a.step < t.steps.length - 1 || a.ms < t.steps[a.step].lengthMs - 0.01) bad("cut", [run, a, b]);
          }
          if (a.kind === "threat" && b.kind === "step" && b.ms > 0.01) bad("late start", [run, a, b]);
          const u = next.turns.findIndex((t) => now < t.ends);
          if (u >= 0 && Math.abs(next.turns.at(-1).ends - now - game / pace) > 1e-6) bad("end", [run]);
        }
        plan = next;
      }
      const real = Math.min(200, game / pace) * (rnd() < 0.3 ? rnd() : 1);
      for (let i = 0; i < 8; i++) watch(now + (real * i) / 8, plan);
      for (const t of plan.turns) for (const s of t.steps) {
        if (s.flashFrom !== null && !t.shown) bad("flash in a passed turn", run);
        if (s.flashFrom !== null && s.flashFrom >= now && s.flashFrom < now + real) begunFlashes.push(s.flashFrom);
        if (s.ends - s.begins > s.lengthMs + 1e-6) bad("slow", [run, s]);
      }
      now += real; game -= real * pace; if (game < 1e-9) game = 0;
    }
    flashed = flashesShown(plan, now);
    const real = [...new Set(begunFlashes)].filter((t) => t >= now - 1000);
    if (real.length !== flashed.length) bad("told flashes", [run, real, flashed]);
  }
  const all = begunFlashes.sort((a, b) => a - b); seen.flashes = (seen.flashes ?? 0) + all.length;
  for (let i = 3; i < all.length; i++) if (all[i] - all[i - 3] <= 1000) bad("four flashes", [run, all.slice(i - 3, i + 1)]);
}
console.log(JSON.stringify(seen));
for (const [k, v] of Object.entries(wrong)) console.log(k, v.length, JSON.stringify(v[0]));
console.log("wrong", Object.keys(wrong).length);
