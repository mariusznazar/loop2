// Suppression follows the column of the tile (dist patched). No spell may start on a suppressing tile, and
// one long span must equal the same minutes passed one by one.
import { isDeepStrictEqual } from "node:util";
import { advanceMinutes, createCharacter, newGame, send, setProgram } from "../../dist/browser/sim/game.js";
import { programFromRules } from "./program-fixture.mjs";
import { fullUnderstanding, completedByAll } from "./understanding-fixture.mjs";
import { mapRunEnded } from "../../dist/browser/sim/run-end.js";
const A = { kind: "always" };
const program = programFromRules(
  { condition: { kind: "satietyBelow", value: 60 }, action: { kind: "eat", item: "berry" } },
  { condition: { kind: "natureEnergyBelow", value: 100, opposite: true }, action: { kind: "wrap" } },
  { condition: A, action: { kind: "wander" } },
  { condition: A, action: { kind: "wrap" } },
);
let wraps = 0, bad = 0, differ = 0, runs = 0, blockedMinutes = 0;
for (let seed = 1; seed <= 40; seed++) {
  let s = { ...newGame(), understanding: fullUnderstanding(), solvedMaps: ["forestEdge", "forest", "forestDeep"] };
  s = completedByAll(createCharacter(setProgram(s, program).state, "Ala").state);
  s = send(s, { mapId: "forest", characterId: 1 }, 1000 + seed * 7919).state;
  s = { ...s, paused: false, run: { ...s.run, seed } };
  let one = s;
  for (let i = 0; i < 240 && !mapRunEnded(one.run); i++) {
    const n = advanceMinutes({ ...one, paused: false }, 1);
    one = n.state;
    for (const e of n.events) if (e.kind === "activityStarted" && [2, 4].includes(one.run.current?.activity?.ruleId)) {
      wraps++; if (one.run.character.at.q % 2 !== 0) bad++;
    }
    if (one.run.character.at.q % 2 !== 0) blockedMinutes++;
  }
  const many = advanceMinutes(s, one.run.minute).state;
  runs++;
  if (!isDeepStrictEqual({ ...many, paused: 0 }, { ...one, paused: 0 })) {
    differ++;
    if (differ < 3) for (const k of Object.keys(one)) if (!isDeepStrictEqual(one[k], many[k])) console.log(seed, k, JSON.stringify(one[k]).slice(0, 200), "|", JSON.stringify(many[k]).slice(0, 200));
  }
}
console.log({ runs, wraps, bad, differ, blockedMinutes });
