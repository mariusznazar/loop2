import { withLaidMap } from "../../tests/sim/laid-map.mjs";
import { BALANCE } from "../../dist/browser/sim/data/balance.js";
import * as game from "../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { newKnowingGame, withEdgeSolved } from "../../tests/sim/understanding-fixture.mjs";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";

const fed = { at: { col: 1, row: 1 }, people: ["oldMan", "girl"] };
function document() {
  let s = game.createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  s = game.setProgram(s, programFromRules({ condition: { kind: "always" }, action: { kind: "explore" } })).state;
  s = game.send(s, { mapId: "forest", characterId: 1, programId: 1 }, 1760000000000).state;
  s = game.advanceMinutes(s, 3).state;
  return JSON.parse(JSON.stringify(savedGame(game.withSaveTime(s, 1760000000000))));
}
const load = (doc) => {
  try {
    const r = loadSavedGame(doc);
    return r.ok ? "ok" : r.reason;
  } catch (e) {
    return "THREW " + e.name + " " + e.message;
  }
};
const changed = (doc, change) => {
  const copy = structuredClone(doc);
  change(copy.game.run);
  return copy;
};

withLaidMap("forest", { fed }, () => {
  const doc = document();
  console.log("own document", load(doc));
  const cases = {
    "hole": (r) => delete r.fed[0],
    "list extra key": (r) => (r.fed.x = 1),
    "NaN": (r) => (r.fed[0].satiety = NaN),
    "Infinity": (r) => (r.fed[0].satiety = Infinity),
    "own __proto__": (r) => Object.defineProperty(r.fed[0], "__proto__", { value: 1, enumerable: true }),
    "dish __proto__ item": (r) => (r.fed[0].dish = { item: "__proto__", minutesLeft: 1 }),
    "dish 0 minutes": (r) => (r.fed[0].dish = { item: "berrySoup", minutesLeft: 0 }),
    "huge fedStreak": (r) => (r.fedStreak = 1e300),
    "character satiety 150 (control)": (r) => (r.body.satiety = 150),
    "fed satiety 150": (r) => (r.fed[0].satiety = 150),
  };
  for (const [name, change] of Object.entries(cases)) console.log(name, load(changed(doc, change)));
  const start = BALANCE.body.startSatiety;
  BALANCE.body.startSatiety = 90;
  console.log("own document after startSatiety 100 -> 90:", load(doc), JSON.stringify(doc.game.run.fed));
  BALANCE.body.startSatiety = start;
});
