import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { createCharacter } from "../../dist/browser/sim/game.js";
import { suggestedBy } from "../../dist/browser/view/action-suggestion.js";
import { newKnowingGame, withEdgeSolved } from "../../tests/sim/understanding-fixture.mjs";

const knowing = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
const dishes = Object.keys(ITEMS).filter((k) => ITEMS[k].dish);
const out = { dishes };
out.dishBelow = suggestedBy(knowing, { kind: "dishBelow", value: 1 });
out.dishAtLeast = suggestedBy(knowing, { kind: "dishBelow", opposite: true, value: 1 });
out.items = {};
for (const d of dishes) {
  out.items[d] = {
    below: suggestedBy(knowing, { kind: "itemBelow", item: d, value: 8 }),
    atLeast: suggestedBy(knowing, { kind: "itemBelow", opposite: true, item: d, value: 8 }),
  };
}
console.log(JSON.stringify(out, null, 1));
