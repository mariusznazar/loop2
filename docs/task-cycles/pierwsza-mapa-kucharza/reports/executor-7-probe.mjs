import { withLaidMap } from "../../../../tests/sim/laid-map.mjs";
import * as game from "../../../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../../../dist/browser/sim/saved-game.js";
import { newKnowingGame, withEdgeSolved } from "../../../../tests/sim/understanding-fixture.mjs";
import { programFromRules } from "../../../../tests/sim/program-fixture.mjs";

const fed = { at: { col: 1, row: 1 }, people: ["oldMan", "girl"] };
function document() {
  let s = game.createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  s = game.setProgram(s, programFromRules({ condition: { kind: "always" }, action: { kind: "explore" } })).state;
  s = game.send(s, { mapId: "forest", characterId: 1, programId: 1 }, 1760000000000).state;
  s = game.advanceMinutes(s, 3).state;
  return JSON.parse(JSON.stringify(savedGame(game.withSaveTime(s, 1760000000000))));
}
const load = (doc) => { const r = loadSavedGame(doc); return r.ok ? "ok" : r.reason; };
const changed = (doc, change) => { const copy = structuredClone(doc); change(copy.game.run); return copy; };

console.log("no fed map:", load(document()));
withLaidMap("forest", { fed }, () => {
  const doc = document();
  console.log("fed map:", load(doc), JSON.stringify(doc.game.run.fed), doc.game.run.fedStreak, doc.game.run.longestFedStreak);
  const cases = {
    "fed null": (r) => (r.fed = null),
    "fed a number": (r) => (r.fed = 5),
    "one person": (r) => r.fed.pop(),
    "satiety 101": (r) => (r.fed[0].satiety = 101),
    "satiety -1": (r) => (r.fed[0].satiety = -1),
    "satiety text": (r) => (r.fed[0].satiety = "1"),
    "extra key": (r) => (r.fed[0].x = 1),
    "person null": (r) => (r.fed[0] = null),
    "dish of no dish": (r) => (r.fed[0].dish = { item: "stick", minutesLeft: 1 }),
    "fedStreak 4": (r) => (r.fedStreak = 4),
    "fedStreak -1": (r) => (r.fedStreak = -1),
    "longest 2": (r) => (r.longestFedStreak = 2),
    "longest 4": (r) => (r.longestFedStreak = 4),
    "longest 1.5": (r) => (r.longestFedStreak = 1.5),
    "no fedStreak": (r) => delete r.fedStreak,
  };
  for (const [name, change] of Object.entries(cases)) console.log(name, load(changed(doc, change)));
});
console.log("fed on a map without them:", load(changed(document(), (r) => (r.fed = []))));
