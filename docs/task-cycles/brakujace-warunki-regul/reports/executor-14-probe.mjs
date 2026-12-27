// Probe: each reference program that holds the rewritten helper ends map runs exactly as with the old kind.
import assert from "node:assert/strict";
import { runOnce } from "../../balance/engine.mjs";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_ARCHETYPES,
  REFERENCE_PROGRAM_MAPS,
} from "../../tests/sim/reference-programs.mjs";

let changed = 0;
const asBefore = (value) => {
  if (Array.isArray(value)) return value.map(asBefore);
  if (typeof value !== "object" || value === null) return value;
  if (value.kind === "itemBelow" && value.opposite === true) {
    changed += 1;
    return { kind: "itemAtLeast", item: value.item, value: value.value };
  }
  return Object.fromEntries(
    Object.entries(value).map(([key, each]) => [key, asBefore(each)]),
  );
};

let programs = 0;
let runs = 0;
for (const [id, program] of Object.entries(REFERENCE_PROGRAMS)) {
  const before = changed;
  const old = asBefore(program);
  if (changed === before) continue;
  programs += 1;
  for (const seed of [1, 2, 3]) {
    const options = {
      mapId: REFERENCE_PROGRAM_MAPS[id],
      archetype: REFERENCE_PROGRAM_ARCHETYPES[id],
      seed,
    };
    assert.deepEqual(
      runOnce({ ...options, program }),
      runOnce({ ...options, program: old }),
      `${id} seed ${seed}`,
    );
    runs += 1;
  }
}
console.log({ programs, conditions: changed, runs });
