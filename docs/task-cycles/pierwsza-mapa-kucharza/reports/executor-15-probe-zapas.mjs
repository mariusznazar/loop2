import { ITEMS } from "../../../dist/browser/sim/data/items.js";
import { createCharacter } from "../../../dist/browser/sim/game.js";
import { suggestedBy } from "../../../dist/browser/view/action-suggestion.js";
import { newKnowingGame, withEdgeSolved } from "../../../tests/sim/understanding-fixture.mjs";
const state = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
const read = {};
for (const item of Object.keys(ITEMS)) {
  const given = suggestedBy(state, { kind: "itemBelow", opposite: true, item, value: 8 });
  const word = given === null ? "nothing" : "open" in given ? given.open : given.write.kind;
  (read[word] ??= []).push(item);
}
console.log(JSON.stringify(read, null, 1));
