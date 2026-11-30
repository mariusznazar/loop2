// Own-work check of finding 1: a counted weapon that carries the mark of binding gets one limit from
// the strike, the words of the wear and the load, whatever ranks a character bought.
// Run from the worktree root: node .runs/task-cycles/przedmioty-jako-egzemplarze/reports/fix-whole-agree-probe.mjs
import { ITEMS } from "../../../../dist/browser/sim/data/items.js";
import { blowLimit, struck } from "../../../../dist/browser/sim/wear.js";
import { wearWords } from "../../../../dist/browser/view/gear-lines.js";

ITEMS.bat = { ...ITEMS.stick, name: "kij", binding: true, weapon: { damage: 3, blows: 5 } };
try {
  console.log("blowLimit", blowLimit("bat"));
  console.log("words", wearWords("bat", { stick: 0, bat: 2 }));
  const character = {
    gear: { mainHand: "bat" },
    wear: { stick: 0, bat: 4 },
  };
  const after = struck(character, "bat", "mainHand");
  console.log("struck at 4 lost of 5 breaks:", after.broke, JSON.stringify(after.character.wear));
  const before = struck({ ...character, wear: { stick: 0, bat: 3 } }, "bat", "mainHand");
  console.log("struck at 3 lost of 5 holds:", !before.broke, JSON.stringify(before.character.wear));
} finally {
  delete ITEMS.bat;
}
