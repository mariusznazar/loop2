// Each new map's own program: with its things, without them (only without the carrier on forestHides),
// and with „żar” in the weapon in place of „płomyk”, on the same seeds. Practice: PRACTICE, then what each
// new map before the measured one pays, as the instrument takes it (the median of the solved runs of 1-500).
import { play, line, PRACTICE } from "./harness.mjs";
import { quantile } from "../../balance/engine.mjs";
import { SKILLS } from "../../dist/browser/sim/data/skills.js";
import { REFERENCE_PROGRAMS as P, REFERENCE_PROGRAM_NEEDS as N, REFERENCE_PROGRAM_MAPS as M } from "../../tests/sim/reference-programs.mjs";
const [n = 100, from = 1] = process.argv.slice(2).map(Number);
const pocket = (g) => g.filter((i) => i !== "bandage");
for (const id of ["forestHuntSword", "forestThreeBearsSword", "wastelandHushSword", "forestHidesCarrier", "slopeBlizzardCamp"]) {
  const map = M[id], program = P[id], need = N[id];
  const base = { map, program, branches: need.branches, seeds: n, from };
  line(map + " with", play({ ...base, gear: need.gear, enchanted: need.enchanted }));
  if (map === "forestHides") line(map + " without the carrier", play({ ...base, gear: need.gear.filter((i) => i !== "hideCarrier"), enchanted: need.enchanted }));
  else line(map + " without any thing", play({ ...base, gear: need.gear.filter((i) => i === "bandage"), enchanted: {} }));
  if (need.enchanted.sword) {
    line(map + " ember", play({ ...base, gear: need.gear, enchanted: { sword: "ember" } }));
    line(map + " unenchanted", play({ ...base, gear: need.gear, enchanted: {} }));
  }
  const solved = play({ ...base, gear: need.gear, enchanted: need.enchanted, seeds: 500, from: 1 }).filter((r) => r.outcome === "solved");
  for (const s of Object.keys(SKILLS)) {
    const v = Math.round(quantile(solved.map((r) => r.practice[s] ?? 0).sort((a, b) => a - b), 0.5) ?? 0);
    if (v > 0) PRACTICE[s] = (PRACTICE[s] ?? 0) + v;
  }
}
