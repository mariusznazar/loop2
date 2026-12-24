import assert from "node:assert/strict";
import { stocksFor as before } from "./old-stock.mjs";
import { stocksFor as after } from "../../balance/stock.mjs";
import { programStocksInput } from "../../balance/progression.mjs";
import { withThreads } from "../../balance/threads.mjs";
import { standingThings } from "../../balance/character.mjs";
import { needsOf } from "../../balance/program-needs.mjs";
import * as R from "../../tests/sim/reference-programs.mjs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
const ids = Object.keys(R.REFERENCE_PROGRAMS);
const order = Object.keys(MAPS);
const of = (m) => ids.filter((p) => R.REFERENCE_PROGRAM_MAPS[p] === m).at(-1);
for (const at of [6, 14, order.length - 1]) {
  const mapId = order[at];
  const candidates = order.slice(0, at).filter(of).map((m) => {
    const { gear, enchanted, branches } = needsOf(of(m));
    const c = { mapId: m, program: R.REFERENCE_PROGRAMS[of(m)], branches, gear, enchanted };
    const f = "forest";
    const feed = m === f || m === "forestEdge" ? null : { mapId: f, program: R.REFERENCE_PROGRAMS[of(f)], branches: [], target: [{ item: "stick", count: 2 }] };
    return { ...c, standing: standingThings(c), feed };
  });
  const measurement = { programIds: ids, mapId, practiceIn: { smallItemGathering: 400 }, candidates, gear: {} };
  const input = programStocksInput(measurement);
  let t = performance.now();
  const old = before(input);
  const told = performance.now() - t;
  t = performance.now();
  assert.deepEqual(after(input), old);
  const tnew = performance.now() - t;
  assert.deepEqual(await withThreads({ threads: 2 }, (m) => m.programStocks(measurement)), old);
  console.log(mapId, candidates.length, "candidates", old.length, "lists", old.filter((s) => s.complete && s.runs > 0).length, "complete", old.filter((s) => s.feederMapId).length, "fed; ms", Math.round(told), "->", Math.round(tnew));
}
