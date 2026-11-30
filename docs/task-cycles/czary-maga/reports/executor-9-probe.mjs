// Own-work probe: a program "Zawsze -> Wyczuj — Mech" and "Zawsze -> Odnów — Tłuk" picked by the
// program itself from minute 0, landing after the minutes of the data, paying at the landing.
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { newMapRun, stepMinute, pickActivity } from "../../dist/browser/sim/run.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
const forest = MAPS.forest;
const tile = (q, r, revealed, stock = {}) => ({ col: q + Math.floor(r / 2), row: r, at: { q, r }, revealed, stepMinutes: 10, stock });
const out = [];
const sense = programFromRules({ condition: { kind: "always" }, action: { kind: "sense", resource: "moss" } });
let { run } = newMapRun(forest, 1, sense, { mapId: "forest", characterId: 1 });
run = { ...run, tiles: [tile(0, 0, true), tile(1, 0, false, { moss: 2 }), tile(0, 1, false)], character: { ...run.character, at: { q: 0, r: 0 } }, natureEnergy: 50 };
run = pickActivity(run, sense).run;
out.push(`sense picked: ${JSON.stringify(run.current.activity.action)} ends ${run.current.endMinute}`);
for (let m = 1; m <= 10; m += 1) {
  const s = stepMinute(run, forest, sense);
  run = s.run;
  out.push(`m${run.minute} energy=${run.natureEnergy} revealed=${run.tiles.map((t) => t.revealed ? 1 : 0).join("")} practice=${run.practice.senseSpell ?? 0} current=${run.current?.activity.kind}:${run.current?.activity.action?.kind ?? ""} events=${s.events.map((e) => e.kind).join(",")}`);
}
const club = (w) => ({ kind: "club", numbers: { damage: 12, blows: 20 }, wear: w });
const renew = programFromRules({ condition: { kind: "always" }, action: { kind: "renew", item: "club" } });
const gear = { mainHand: "club", secondHand: null, head: null, torso: null, legs: null, pocket1: null, pocket2: null, pocket3: null };
const pieces = Object.fromEntries(Object.keys(gear).map((k) => [k, null]));
let r2 = newMapRun(forest, 1, renew, { mapId: "forest", characterId: 1 }, undefined, {}, undefined, gear, { stick: 0 }, [], { ...pieces, mainHand: club(9) }).run;
out.push(`renew picked: ${JSON.stringify(r2.current.activity.action)} ends ${r2.current.endMinute}`);
for (let m = 1; m <= 32; m += 1) {
  const s = stepMinute(r2, forest, renew);
  r2 = s.run;
  if ([9, 10, 11, 20, 30, 31, 32].includes(r2.minute)) out.push(`m${r2.minute} energy=${r2.natureEnergy} wear=${r2.character.gearPieces.mainHand.wear} practice=${r2.practice.renewSpell ?? 0} current=${r2.current?.activity.kind}:${r2.current?.activity.action?.kind ?? ""}`);
}
console.log(out.join("\n"));
