// The catalog's clothing and shield: the fibre cap, the fibre tunic, the fibre leggings, the leather
// tunic, the fur tunic and the hide shield. Each gives a gain over what the game gave in its role without
// it (D-478), and its making draws the numbers of its piece (D-469, D-471, D-472). The gains compare the
// rows of the data with each other and with a body or a hand with none, and no number beyond the
// comparisons is a requirement of the game (D-478).
import assert from "node:assert/strict";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  newMapRun,
  pickActivity,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";

const ids = { mapId: "forest", characterId: 1 };
const forest = MAPS.forest;
const CLOTHING = [
  "fiberCap",
  "fiberTunic",
  "fiberLeggings",
  "leatherTunic",
  "furTunic",
];
const WEARABLES = [...CLOTHING, "hideShield"];

/** The insulation of a piece of clothing as the row of its kind gives it; none for a body with none. */
const insulation = (item) => ITEMS[item]?.clothing?.insulation ?? 0;

// Catches a row of clothing that takes nothing off the cooling of a body, a leather tunic no warmer than
// the fibre one, or a fur tunic no warmer than the leather one.
test("each piece of clothing insulates more than a body with none, the leather tunic more than the fibre one, and the fur tunic more than the leather one", () => {
  // decision: D-478 "Each piece of clothing makes the body cool more slowly than it does without it, the leather tunic more slowly than the fibre tunic too and the fur tunic more slowly than the leather one, and the hide shield makes the damage of a blow lower than with a second hand without it."
  for (const item of CLOTHING)
    assert.ok(insulation(item) > 0, `${item} insulates ${insulation(item)}`);
  assert.ok(insulation("leatherTunic") > insulation("fiberTunic"));
  assert.ok(insulation("furTunic") > insulation("leatherTunic"));
});

// Catches a row of the shield that takes nothing off a blow.
test("the hide shield lowers a blow by more than a second hand with none, which lowers it by nothing", () => {
  // decision: D-478 "Each piece of clothing makes the body cool more slowly than it does without it, the leather tunic more slowly than the fibre tunic too and the fur tunic more slowly than the leather one, and the hide shield makes the damage of a blow lower than with a second hand without it."
  const reduction = ITEMS.hideShield?.shield?.reduction ?? 0;
  assert.ok(reduction > 0, `the shield takes ${reduction} off a blow`);
});

/**
 * The map run of Las in the game minute in which a making of `item` ends, begun from the generator state
 * of pieces `pieceRandom` by a character whose tree of clothing holds `practice` and `ranks`, its
 * backpack holding the pieces the recipe of the item uses and nothing else.
 */
function made(item, { pieceRandom = 1, practice = 0, ranks = {} } = {}) {
  const { run } = newMapRun(forest, 3, programFromRules(), ids);
  const empty = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  const used = Object.fromEntries(
    ITEMS[item].recipe.uses.map((use) => [use.item, use.count]),
  );
  const before = {
    ...run,
    pieceRandom,
    character: {
      ...run.character,
      skills: {
        ...run.character.skills,
        clothingCrafting: { practice, ranks },
      },
      backpack: { ...empty, ...used },
    },
    current: {
      activity: ruleActivity({ kind: "craft", item }),
      startMinute: run.minute - 4,
      endMinute: run.minute + 1,
      stepTo: null,
    },
  };
  return stepMinute(before, forest, programFromRules()).run;
}

/** The names of the numbers a piece of each wearable carries (D-469). */
const NUMBERS = {
  fiberCap: ["insulation", "minutes"],
  fiberTunic: ["insulation", "minutes"],
  fiberLeggings: ["insulation", "minutes"],
  leatherTunic: ["insulation", "minutes"],
  furTunic: ["insulation", "minutes"],
  hideShield: ["reduction", "blows"],
};

/** The numbers the row of `item` gives its kind, the centres of its draw. */
const centres = (item) => ITEMS[item].clothing ?? ITEMS[item].shield;

// Catches a row whose draw is missing or names another number, a draw that leaves the interval of the
// row around the number of the kind or never reaches one of its ends, and a making that puts into the
// backpack a count with no piece.
for (const item of WEARABLES) {
  test(`a ${item} made puts into the backpack a piece with the numbers of its kind, drawn across the whole interval of its row`, () => {
    // decision: D-469 "Clothing, shields and the tools — the hatchet, the flint, the pickaxe, the whetstone and the lantern — are kept piece by piece, as the club is"
    // decision: D-472 "The number the game's data give a kind kept piece by piece is the centre of an interval, and chance draws the number of the piece within it, the width of the interval standing in the game's data."
    const seen = Object.fromEntries(NUMBERS[item].map((name) => [name, []]));
    for (let pieceRandom = 1; pieceRandom <= 2000; pieceRandom += 1) {
      const { character } = made(item, { pieceRandom });
      assert.equal(character.backpack[item], 1);
      assert.equal(character.backpackPieces.length, 1);
      const [piece] = character.backpackPieces;
      assert.equal(piece.kind, item);
      assert.equal(piece.wear, 0);
      assert.deepEqual(Object.keys(piece.numbers), NUMBERS[item]);
      for (const name of NUMBERS[item]) seen[name].push(piece.numbers[name]);
    }
    for (const name of NUMBERS[item]) {
      const half = ITEMS[item].drawn[name].width / 2;
      const centre = centres(item)[name];
      assert.deepEqual(
        [Math.min(...seen[name]), Math.max(...seen[name])],
        [centre - half, centre + half],
        `${item} ${name}`,
      );
      assert.ok(seen[name].every(Number.isInteger), `${item} ${name} whole`);
    }
  });
}

// Catches a draw of a wearable that takes no level from the tree of clothing, whose making grows it,
// or moves by another step than the bonus of its row.
test("a maker above the fourth level of clothing draws each number of a wearable three bonuses above a maker at the first, from the same chance", () => {
  // decision: D-472 "Each level above the first, up to the fourth, of the character skill that the making of the item grows moves the interval up by a bonus that stands in the game's data, and no higher level moves it, so that a maker at the first level draws around the number of the kind."
  // The fourth level of the tree starts at 15 practice (D-495), and the bonus of the level stops there
  // (D-472), so 35 practice, a level above it, gives three bonuses and no more.
  for (const item of WEARABLES) {
    const first = made(item, { pieceRandom: 7 }).character.backpackPieces[0];
    const fourth = made(item, { pieceRandom: 7, practice: 35 }).character
      .backpackPieces[0];
    for (const name of NUMBERS[item]) {
      const { bonus } = ITEMS[item].drawn[name];
      assert.ok(bonus > 0, `${item} ${name} has a bonus`);
      assert.equal(
        fourth.numbers[name] - first.numbers[name],
        3 * bonus,
        `${item} ${name}`,
      );
    }
  }
});

// Catches a wearable whose making stands in no pair of the tree of clothing, so that „Sprawne ręce”
// shortens it by nothing.
test("„Sprawne ręce” shortens the making of each wearable by its 2 minutes a rank", () => {
  // decision: D-562 "„Sprawne ręce” stands in each of the trees of weapons, of tools and of clothing and takes 2 minutes off the making of an item whose making the game's data count to that tree, prices 1, 2."
  // decision: D-479 "The making and the use of an item grow the character skill of its kind"
  for (const item of WEARABLES) {
    const { run } = newMapRun(forest, 1, programFromRules(), ids);
    const holding = {
      ...run,
      character: {
        ...run.character,
        skills: {
          ...run.character.skills,
          clothingCrafting: { practice: 15, ranks: { clothingNimbleHands: 1 } },
        },
        backpack: {
          ...run.character.backpack,
          ...Object.fromEntries(
            ITEMS[item].recipe.uses.map((use) => [use.item, use.count]),
          ),
        },
      },
    };
    const { run: started } = pickActivity(
      holding,
      programFromRules({
        condition: { kind: "always" },
        action: { kind: "craft", item },
      }),
    );
    assert.equal(
      started.current.endMinute - started.current.startMinute,
      ITEMS[item].recipe.minutes - 2,
      item,
    );
  }
});
