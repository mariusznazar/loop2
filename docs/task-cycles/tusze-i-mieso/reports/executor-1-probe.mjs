// Old and new readings of what a camp action takes, and of the room of the chest, on the built game.
import { actionPrice, campfireSticks } from "../../dist/browser/sim/action-price.js";
import { chestRefusal, lackOf } from "../../dist/browser/sim/camp-pick.js";
import { CAMP_ACTIONS } from "../../dist/browser/sim/data/camp-programs.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { BALANCE } from "../../dist/browser/sim/data/balance.js";
import { CAMPFIRE } from "../../dist/browser/sim/data/campfire.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { itemTargets } from "../../dist/browser/sim/action-targets.js";
import { cookingPieces } from "../../dist/browser/sim/cooking.js";
import { backpackToolKind } from "../../dist/browser/sim/tools.js";
import { pieceCount } from "../../dist/browser/sim/trip.js";

const skillSets = [
  {},
  { flameSpell: { practice: 0, ranks: { cleanFlame: 1 } } },
  { campfireMaking: { practice: 0, ranks: { cleanFlint: 1 } } },
  Object.fromEntries(
    ["cooking", "flameSpell", "campfireMaking"].map((s) => [s, { practice: 0, ranks: { cleanFlame: 1, cleanFlint: 1, bigPot: 1 } }]),
  ),
];
function old(kind, item, skills) {
  if (kind === "eat" || kind === "feedCampfire") return [item];
  if (kind === "craft") return ITEMS[item].recipe.uses.map((u) => u.item);
  if (kind === "cookDish" || kind === "cookPot") return cookingPieces(kind, item).map((u) => u.item);
  const tool = backpackToolKind(kind) ?? ACTIONS[kind].needsInBackpack;
  return [...(campfireSticks(kind, skills) > 0 ? [CAMPFIRE.light.item] : []), ...(tool === undefined ? [] : [tool])];
}
function now(kind, item, skills) {
  const price = actionPrice(kind, skills, item);
  const asked = ACTIONS[kind].needsInBackpack;
  return [...price.pieces.map((p) => p.item), ...(price.toolUse ? [price.toolUse.item] : []), ...(asked ? [asked] : [])];
}
let compared = 0;
const differences = [];
for (const kind of Object.keys(CAMP_ACTIONS)) {
  const targets = ACTIONS[kind].itemTargets ? itemTargets(kind).filter((i) => kind !== "craft" || ITEMS[i].recipe) : [undefined];
  for (const item of targets)
    for (const skills of skillSets) {
      compared += 1;
      const a = [...new Set(old(kind, item, skills))].sort().join();
      const b = [...new Set(now(kind, item, skills))].sort().join();
      if (a !== b) differences.push([kind, item, a, b]);
    }
}
console.log("takes:", compared, "compared,", differences.length, "differ", differences.slice(0, 5));

function oldRefusal(store, pieces, made) {
  const lacks = pieces.map(({ item, count }) => lackOf(store, item, count));
  const left = lacks.find((l) => l?.kind === "leave");
  if (left) return left;
  const used = pieces.reduce((s, p) => s + p.count, 0);
  if (pieceCount(store.chest.pieces) - used + made > BALANCE.chestCapacity) return { kind: "full" };
  return lacks.find((l) => l !== null) ?? null;
}
let rooms = 0;
let wrong = 0;
const cap = BALANCE.chestCapacity;
for (let filler = cap - 10; filler <= cap + 8; filler++)
  for (let held = 0; held <= 4; held++)
    for (let count = 1; count <= 4; count++)
      for (let made = 1; made <= 4; made++)
        for (const keep of [0, 1]) {
          const store = { chest: { pieces: { stick: filler, ...(held ? { moss: held } : {}) } }, leaveAtLeast: { moss: keep } };
          const pieces = [{ item: "moss", count }, { item: "berry", count: 1 }];
          rooms += 1;
          if (JSON.stringify(oldRefusal(store, pieces, made)) !== JSON.stringify(chestRefusal(store, pieces, made))) wrong += 1;
        }
console.log("room:", rooms, "compared,", wrong, "differ");
