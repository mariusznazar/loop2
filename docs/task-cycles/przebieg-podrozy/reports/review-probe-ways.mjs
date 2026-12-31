// Probe of the reviewer: the way round the camp against every shortest way, by brute force.
// Run from the root of a built copy: node <this file>
import { pathToFileURL } from "node:url";
import path from "node:path";
const { wayToCampfire } = await import(
  pathToFileURL(path.resolve("dist/browser/sim/journey-paths.js")).href
);
const steps = [[0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1]];
const far = (a, b) =>
  (Math.abs(a.q - b.q) + Math.abs(a.r - b.r) + Math.abs(a.q + a.r - b.q - b.r)) / 2;
const camp = (at) => at.q === 0 && at.r === 0;
const avoids = (from, goal) =>
  far(from, goal) === 0 ||
  steps.some(([q, r]) => {
    const at = { q: from.q + q, r: from.r + r };
    return far(at, goal) === far(from, goal) - 1 && !camp(at) && avoids(at, goal);
  });
const disc = [];
for (let q = -4; q <= 4; q += 1)
  for (let r = -4; r <= 4; r += 1)
    if (Math.abs(q + r) <= 4) disc.push({ q, r });
let pairs = 0, wrong = 0, forced = 0;
for (const from of disc)
  for (const goal of disc) {
    pairs += 1;
    let at = from, length = 0, entered = false;
    while (far(at, goal) > 0 && length < 20) {
      at = wayToCampfire(at, [{ at: goal }]).next;
      length += 1;
      if (camp(at)) entered = true;
    }
    const must = !avoids(from, goal);
    if (must) forced += 1;
    if (length !== far(from, goal) || entered !== must) wrong += 1;
  }
let ties = 0, wrongTies = 0;
for (const from of disc)
  for (const a of disc)
    for (const b of disc) {
      if (far(from, a) !== far(from, b) || far(a, b) === 0) continue;
      ties += 1;
      const rank = (x) => [avoids(from, x) ? 0 : 1, x.r, x.q];
      const [ra, rb] = [rank(a), rank(b)];
      const i = ra.findIndex((v, k) => v !== rb[k]);
      const want = ra[i] < rb[i] ? a : b;
      const { tile } = wayToCampfire(from, [{ at: a }, { at: b }]);
      if (far(tile, want) !== 0) wrongTies += 1;
    }
console.log({ pairs, forced, wrong, ties, wrongTies });
