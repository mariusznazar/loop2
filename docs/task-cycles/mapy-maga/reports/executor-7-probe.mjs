// Own-work probe: item targets and a verb grown by two trees, on a map whose suppressed list the probe
// changes in memory alone, and a held suppressed action. Writes its result as UTF-8 to probe.txt.
import { writeFileSync } from "node:fs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import {
  actionPick,
  actionTargetPick,
  actionTime,
} from "../../dist/browser/view/program-editor.js";
import { itemTargetTime } from "../../dist/browser/view/item-target-pick.js";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";

const base = { ...newKnowingGame(), solvedMaps: ["forestPack", "forestRavine"] };
function running(ranks) {
  const state = send(createCharacter(base, "Ala").state, { mapId: "deadZone", characterId: 1 }, 1760000000000).state;
  const skills = Object.fromEntries(Object.entries(ranks).map(([s, r]) => [s, { practice: 0, ranks: r }]));
  return { ...state, run: { ...state.run, character: { ...state.run.character, skills } } };
}
const cell = (state, held, kind) => {
  const c = actionPick(state, held).flatMap((s) => s.cells).find((each) => each.value === kind);
  return [kind, c.chosen, c.greyed, c.reason];
};
const out = [];
out.push("data of the game, held gust on deadZone", cell(running({}), { kind: "gust" }, "gust"));
const ranks = { toolmaking: { nimbleHands: 2 }, tending: { pressure: 1, deftHand: 2 } };
out.push("data, craft rope minutes with nimbleHands II, tend minutes with deftHand II", itemTargetTime(running(ranks), "craft", "rope"), itemTargetTime(running({}), "craft", "rope"));
const original = MAPS.deadZone.suppresses;
MAPS.deadZone.suppresses = ["tending"];
out.push("tending alone suppressed", cell(running(ranks), { kind: "explore" }, "craft"), cell(running(ranks), { kind: "explore" }, "tend"), cell(running(ranks), { kind: "explore" }, "pressure"), cell(running({}), { kind: "explore" }, "pressure"));
out.push("tend time", actionTime(running(ranks), "tend", "bandage"), "targets of craft", actionTargetPick(running(ranks), { kind: "craft", item: "bandage" }).map((c) => [c.value, c.greyed, c.reason]));
MAPS.deadZone.suppresses = ["toolmaking"];
out.push("toolmaking suppressed, craft rope minutes with nimbleHands II", itemTargetTime(running(ranks), "craft", "rope"));
MAPS.deadZone.suppresses = original;
writeFileSync(new URL("probe.txt", import.meta.url), out.map((o) => JSON.stringify(o)).join("\n") + "\n", "utf8");
