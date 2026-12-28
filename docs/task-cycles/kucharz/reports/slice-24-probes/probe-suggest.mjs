import { writeFileSync } from "node:fs";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { createCharacter } from "../../dist/browser/sim/game.js";
import { suggestedBy } from "../../dist/browser/view/action-suggestion.js";
import { newKnowingGame, withEdgeSolved } from "../../tests/sim/understanding-fixture.mjs";
const knowing = () => createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
const read = {};
for (const item of Object.keys(ITEMS)) {
  const given = suggestedBy(knowing(), { kind: "itemBelow", opposite: true, item, value: 8 });
  const word = given === null ? "nothing" : "open" in given ? JSON.stringify(given.open) : given.write.kind;
  (read[word] ??= []).push(item);
}
writeFileSync(new URL("./probe-suggest.out.json", import.meta.url), JSON.stringify(read, null, 1), "utf8");
