// Probe of Slice 8. Run from the root of a built checkout of 291379f0:
//   node <this file> <absolute path of that root>
import { pathToFileURL } from "node:url";
import path from "node:path";

const root = process.argv[2];
const load = (file) => import(pathToFileURL(path.join(root, file)).href);

const { resolveCombat } = await load("dist/browser/sim/combat.js");
const { MAPS } = await load("dist/browser/sim/data/maps.js");
const game = await load("dist/browser/sim/game.js");
const { newMapRun } = await load("dist/browser/sim/run.js");
const saved = await load("dist/browser/sim/saved-game.js");
const { checkAction } = await load("dist/browser/sim/program-check.js");
const { programFromRules } = await load("tests/sim/program-fixture.mjs");
const { newKnowingGame } = await load("tests/sim/understanding-fixture.mjs");
const view = await load("dist/browser/view/combat-line.js");

const program = programFromRules({
  condition: { kind: "always" },
  action: { kind: "throwWeapon", item: "stoneKnife" },
});
const { run } = newMapRun(
  MAPS.forest,
  1,
  program,
  { mapId: "forest", characterId: 1 },
  { skills: { oneHandedCombat: { practice: 550, ranks: { weaponThrow: 1 } } } },
);
const knife = { kind: "stoneKnife", numbers: { damage: 8, blows: 20 }, wear: 0 };
const fighting = {
  ...run,
  body: { ...run.body, health: 500 },
  character: {
    ...run.character,
    backpack: { ...run.character.backpack, stoneKnife: 1 },
    backpackPieces: [knife],
  },
};
const lastCombat = {
  creatureId: "bear",
  attackMinute: 0,
  resolveMinute: 0,
  result: resolveCombat(fighting, "bear", program),
};

// 1. The paragraph of the encounter.
const words = { lower: "mag", capital: "Mag" };

console.log(view.combatText(lastCombat, words));

// 2. Crafted records and actions.
const state = game.setProgram(
  game.createCharacter({ ...newKnowingGame(), solvedMaps: ["forest"] }, "Ala")
    .state,
  program,
).state;
const sent = game.send(state, { mapId: "forestDeep", characterId: 1 }, 1000)
  .state;
const document = JSON.parse(
  JSON.stringify(
    saved.savedGame(
      game.withSaveTime({ ...sent, run: { ...sent.run, lastCombat } }, 1000),
    ),
  ),
);

const findAction = (node) => {
  if (node === null || typeof node !== "object") return null;
  if ("ruleId" in node && "broke" in node) return node;
  for (const value of Object.values(node)) {
    const found = findAction(value);
    if (found) return found;
  }
  return null;
};
const tried = (label, change) => {
  const copy = structuredClone(document);
  change(findAction(copy));
  const loaded = saved.loadSavedGame(copy);
  console.log(label, "->", loaded.state ? "LOADED" : "refused");
};
tried("control, unchanged", () => {});
tried("throw with broke true", (a) => (a.broke = true));
tried("throw of a stick", (a) => (a.action.item = "stick"));
tried("throw of __proto__", (a) => (a.action.item = "__proto__"));
tried("throw of constructor", (a) => (a.action.item = "constructor"));
tried("throw with no item", (a) => delete a.action.item);
tried("throw with an extra key", (a) => (a.action.extra = 1));

for (const item of ["stick", "toString", undefined, 7]) {
  try {
    checkAction({ kind: "throwWeapon", item }, null);
    console.log("checkAction", String(item), "-> ACCEPTED");
  } catch (error) {
    console.log("checkAction", String(item), "->", error.constructor.name);
  }
}
