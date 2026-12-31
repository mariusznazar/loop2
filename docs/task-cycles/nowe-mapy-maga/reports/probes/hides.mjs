// Las — łowisko with and without the carrier, one number of the map changed at a time.
import { play, line, PRACTICE } from "./harness.mjs";
import { quantile } from "../../balance/engine.mjs";
import { SKILLS } from "../../dist/browser/sim/data/skills.js";
import { REFERENCE_PROGRAMS as P, REFERENCE_PROGRAM_NEEDS as N } from "../../tests/sim/reference-programs.mjs";
for (const [map, id] of [["forestHunt", "forestHuntSword"], ["forestThreeBears", "forestThreeBearsSword"], ["wastelandHush", "wastelandHushSword"]]) {
  const n = N[id], rs = play({ map, program: P[id], branches: n.branches, gear: n.gear, enchanted: n.enchanted, seeds: 500 });
  for (const s of Object.keys(SKILLS)) { const v = Math.round(quantile(rs.filter((r) => r.outcome === "solved").map((r) => r.practice[s] ?? 0).sort((a, b) => a - b), .5) ?? 0); if (v) PRACTICE[s] = (PRACTICE[s] ?? 0) + v; }
}
const n = N.forestHidesCarrier, hides = (count) => ({ solving: { streak: 600, backpackItem: { item: "wolfHide", count } } });
const w = (c, d) => ({ attackers: [{ id: "wolf", chancePerMinute: c, cooldownMinutes: d }] });
const V = { now: {}, h13: hides(13), h14: hides(14), h15: hides(15), h16: hides(16), h17: hides(17), h18: hides(18), h20: hides(20), carry5: { carryIn: 5 } };
export { play, line, P, N, n, hides, w };
if (process.argv[2] !== "lib") for (const [k, over] of Object.entries(V)) for (const c of [true, false])
  line(`${k} ${c ? "carrier" : "none"}`, play({ map: "forestHides", program: P.forestHidesCarrier, branches: n.branches, enchanted: n.enchanted, gear: n.gear.filter((i) => c || i !== "hideCarrier"), seeds: 100, over }));
