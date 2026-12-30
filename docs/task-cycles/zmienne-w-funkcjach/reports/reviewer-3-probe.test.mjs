import { test } from "node:test";
import { editFunction, editFunctionInCopy, unfoldUse, unfoldUseInCopy } from "../../dist/browser/sim/function-acts.js";
import { advanceMinutes, end, send, setPaused, withSaveTime } from "../../dist/browser/sim/game.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { saveCopyAsNewProgram, saveCopyIntoProgram, discardCopyChanges } from "../../dist/browser/sim/programs.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { ALWAYS, EXPLORE, functionOf, gameWith, programOf, rule, saved, below } from "./function-fixture.mjs";
import { completedByAll } from "./understanding-fixture.mjs";

const T = 1_760_000_000_000;
const F = {
  ...functionOf(4, "Zbiory", [
    rule(1, { kind: "itemBelow", item: "berry", value: 1, numberVariable: 2 }, { kind: "gather", resource: "stick", thingVariable: 1 }),
    rule(2, ALWAYS, { kind: "eat", item: "berry", thingVariable: 1 }),
  ]),
  variables: [
    { id: 1, name: "rzecz", kind: "thing", initial: "berry" },
    { id: 2, name: "liczba", kind: "number", condition: "itemBelow", initial: 3 },
  ],
  nextVariableId: 3,
};
const U = (thing, number) => ({ use: 4, values: { 1: thing, 2: number } });
function game(uses) {
  const rules = uses.map((u, i) => rule(i + 1, ALWAYS, u));
  rules.push(rule(uses.length + 1, ALWAYS, EXPLORE));
  return completedByAll({ ...gameWith([saved(1, "Las", programOf(rules))], [F]), solvedMaps: ["forestEdge", "forest"] });
}
const run = (g, m = 40) => advanceMinutes(send(g, { mapId: "forest", characterId: 1, programId: 1 }, 1000).state, m).state;
function back(name, make) {
  let state;
  try { state = make(); } catch (e) { console.log(name, "ACT THREW", e.message); return; }
  if (state.run && !state.run.death && !state.run.completion) state = setPaused(state, true).state;
  const s = withSaveTime(state, T);
  const loaded = loadSavedGame(JSON.parse(JSON.stringify(savedGame(s))));
  const same = loaded.ok && JSON.stringify(sort(loaded.state)) === JSON.stringify(sort(JSON.parse(JSON.stringify(s))));
  console.log(name, loaded.ok ? (same ? "ok" : "DIFFERS") : "REFUSED " + loaded.reason);
}
const sort = (v) => Array.isArray(v) ? v.map(sort) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sort(v[k])])) : v;

test("probe", () => {
  const uses = [U("stick", 5), U({ gone: "Tluk" }, 2), U("rope", 100000), U("berry", 1)];
  for (const m of [0, 1, 5, 40, 400]) back(`run ${m}`, () => run(game(uses), m));
  back("ended", () => end(run(game(uses))).state);
  back("unfold list", () => unfoldUse(game([U("stick", 5)]), 1, 1).state);
  back("unfold copy", () => unfoldUseInCopy(run(game([U("stick", 5), U("berry", 2)]), 3), 1).state);
  back("loop", () => advanceMinutes(startLoop(game(uses), { mapId: "forest", characterId: 1, programId: 1 }, T).state, 30).state);
  back("saveAsNew", () => saveCopyAsNewProgram(unfoldUseInCopy(run(game([U("stick", 5), U("berry", 2)]), 3), 1).state, "Nowy").state);
  back("saveInto", () => saveCopyIntoProgram(unfoldUseInCopy(run(game([U("stick", 5), U("berry", 2)]), 3), 1).state, 1).state);
  const third = { id: 3, name: "trzecia", kind: "thing", initial: "stick" };
  const added = { ...F, variables: [...F.variables, third], nextVariableId: 4 };
  back("editFunction adds a variable", () => editFunction(game([U("stick", 5)]), 4, added).state);
  back("editFunctionInCopy adds a variable", () => editFunctionInCopy(run(game([U("stick", 5)]), 3), 4, added).state);
  back("list and copy differ, discard", () => discardCopyChanges(run(game([U("stick", 5)]), 3)).state);
});
