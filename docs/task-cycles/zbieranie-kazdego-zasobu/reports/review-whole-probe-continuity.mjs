// Random runs of readings: at each reading the character stands where it stood an instant before,
// the same instant asked twice is equal, and between readings it moves no faster than the longest walk.
import { doing, sceneOf, waiting } from "./head/tests/view/scene-timeline-fixture.mjs";
let seed = 7;
const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const RES = ["stick", "berry", "moss", "fiber", "stone", "mushroom", "herb"];
const acts = [
  ...RES.flatMap((resource) => [{ kind: "gather", resource }, { kind: "patrol", resource }, { kind: "patrol", resource }]),
  { kind: "explore" }, { kind: "eat", item: "berry" }, { kind: "craftCampfire" }];
let reads = 0, jumps = 0, fast = 0, unequal = 0, poses = 0;
const pose = (c) => JSON.stringify("layers" in c ? c.layers.map((l) => [l.cell, l.y, l.turns]) : [c.picture.href, c.frame]);
for (let run = 0; run < 400; run++) {
  let ms = 0, action = acts[Math.floor(rnd() * acts.length)];
  const scene = sceneOf(doing(action));
  for (let k = 0; k < 25; k++) {
    const next = ms + Math.floor(rnd() * 3000);
    let last = scene.character(ms).x;
    for (let t = ms; t <= next; t += 40) {
      const x = scene.character(t).x;
      if (Math.abs(x - last) > (300 * 40) / 640) { fast++; console.log("fast", run, t, last, x, JSON.stringify(action)); }
      last = x;
    }
    const before = scene.character(next);
    const was = action;
    if (rnd() < 0.5) action = acts[Math.floor(rnd() * acts.length)];
    else if (rnd() < 0.4 && action.resource) action = { kind: rnd() < 0.5 ? "gather" : "patrol", resource: action.resource };
    scene.read(next, doing(action));
    const after = scene.character(next);
    reads++;
    if (Math.abs(before.x - after.x) > 1e-9) { jumps++; if (jumps < 5) console.log("jump", run, next, JSON.stringify(was), JSON.stringify(action), before.x, after.x); }
    if (was.kind === action.kind && was.resource === action.resource && was.resource && pose(before) !== pose(after)) { poses++; if (poses < 5) console.log("pose", run, next, JSON.stringify(was), JSON.stringify(action), before.x, pose(before), pose(after)); }
    if (JSON.stringify(scene.at(next)) !== JSON.stringify(scene.at(next))) unequal++;
    ms = next;
  }
}
console.log({ reads, jumps, fast, unequal, poses });
