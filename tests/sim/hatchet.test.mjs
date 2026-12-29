// The toporek (the hatchet), the first tool kept piece by piece: its row in the items' data, its recipe
// and its place, the numbers a maker at each level draws for it, and the skill its making grows. The
// expectations come from D-456 (its place), D-469 and D-470 to D-472 (the numbers of a tool and their
// draw), D-562 and D-145 (binding and repair) and D-479 (the skill its making grows), all in
// foundations/decisions.md; every number is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { itemTargets } from "../../dist/browser/sim/action-targets.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { SKILLS } from "../../dist/browser/sim/data/skills.js";
import {
  drawPiece,
  pieceOfKind,
  wearLimit,
} from "../../dist/browser/sim/pieces.js";
import { keptPieceByPiece } from "../../dist/browser/sim/piece-keeping.js";
import { streamState } from "../../dist/browser/sim/random.js";
import {
  bindingBlowsOf,
  skillProgress,
  skillsGrowing,
} from "../../dist/browser/sim/skills.js";

/** The generator states of 600 map runs of seeds 1 to 600, each at the start of its stream of pieces. */
const STATES = Array.from({ length: 600 }, (_, index) =>
  streamState(index + 1, "piece"),
);

/** The craftsman's three trees of making, each at the given level, with the ranks given in each. */
function maker(level, ranks = {}) {
  const skills = {};
  for (const id of ["weaponCrafting", "toolCrafting", "clothingCrafting"]) {
    const thresholds = SKILLS[id].thresholds;
    skills[id] = { practice: level === 1 ? 0 : thresholds[level - 2], ranks };
    assert.equal(
      skillProgress(skills, id).level,
      level,
      "precondition: the maker's level",
    );
  }
  return skills;
}

/** The values of one number of the toporek over every state, drawn by a maker. */
function drawn(name, skills) {
  return STATES.map(
    (state) => drawPiece("stoneHatchet", skills, state).piece.numbers[name],
  );
}

// Catches a toporek laid with the mark of binding, the mark of repair, or the numbers of a weapon.
test("the toporek is a tool kept piece by piece with the numbers of a tool, and no weapon, clothing or shield", () => {
  // decision: D-469 "Clothing, shields and the tools — the hatchet, the flint, the pickaxe and the whetstone — are kept piece by piece, as the club is, and loot, food, fuel, poultices and ore are counted."
  // decision: D-469 "The numbers the data give a kind kept piece by piece are those of a weapon, of a piece of clothing, of a shield or of a tool, those of a tool being the minutes by which it shortens the action it serves and the uses it withstands before it breaks, and the lantern has one number, the minutes it starts with (D-1016)."
  // decision: D-456 "The hatchet fits a pocket of the belt too and is no weapon: it is no target of „Uderz — {rzecz}”, and it leaves the strike, the weapon of the main hand and the shield of the second hand as they are without it."
  assert.equal(ITEMS.stoneHatchet.keeping, "piece-by-piece");
  assert.equal(keptPieceByPiece("stoneHatchet"), true);
  assert.deepEqual(ITEMS.stoneHatchet.tool, { shortening: 4, uses: 30 });
  assert.equal(ITEMS.stoneHatchet.weapon, undefined);
  assert.equal(ITEMS.stoneHatchet.clothing, undefined);
  assert.equal(ITEMS.stoneHatchet.shield, undefined);
});

// Catches a toporek that gets a mark of binding, so that „Mocne wiązanie” adds blows to it (D-562).
test("the toporek has no mark of binding, so „Mocne wiązanie” adds it no blows, and the club keeps its", () => {
  // decision: D-562 "„Mocne wiązanie” adds its blows to a piece at its making (D-473)"
  // decision: D-469 "The data mark for binding (D-562) only a weapon kept piece by piece."
  assert.equal(ITEMS.stoneHatchet.binding, undefined);
  const bound = maker(3, { strongBinding: 2 });
  assert.equal(bindingBlowsOf(bound, "stoneHatchet"), 0);
  assert.equal(bindingBlowsOf(bound, "club"), 10, "control: the club's blows");
  for (const state of STATES.slice(0, 40)) {
    assert.deepEqual(
      drawPiece("stoneHatchet", bound, state),
      drawPiece("stoneHatchet", maker(3), state),
    );
  }
});

// Catches a toporek that gets a mark of repair, so that „Napraw” or „Odnów” takes it as a target.
test("the toporek has no mark of repair, so neither „Napraw” nor „Odnów” takes it as a target", () => {
  // The repair rows of the data name the item a repair uses up and the blows it gives back (D-145); the
  // toporek has none, so a broken one is replaced by a new one from its recipe.
  assert.equal(ITEMS.stoneHatchet.repair, undefined);
  assert.ok(itemTargets("repair").includes("club"), "control: the club");
  assert.ok(!itemTargets("repair").includes("stoneHatchet"));
  assert.ok(itemTargets("renew").includes("club"), "control: the club");
  assert.ok(!itemTargets("renew").includes("stoneHatchet"));
});

// Catches a toporek placed where no slot takes it, or one that a strike takes as its target.
test("the toporek fits the pocket of the belt, and no strike takes it as a target", () => {
  // decision: D-456 "The hatchet fits a pocket of the belt too and is no weapon: it is no target of „Uderz — {rzecz}”, and it leaves the strike, the weapon of the main hand and the shield of the second hand as they are without it."
  assert.equal(ITEMS.stoneHatchet.fits, "pocket");
  assert.ok(itemTargets("equip").includes("stoneHatchet"));
  assert.ok(!itemTargets("strike").includes("stoneHatchet"));
  assert.ok(itemTargets("strike").includes("club"), "control: the club");
});

// Catches a recipe with the wrong pieces or minutes, and a making that grows no skill of the tools.
test("the toporek is made with „Wytwórz” from a stone, a stick and a rope in 15 game minutes, and its making grows „Wytwarzanie narzędzi”", () => {
  // decision: D-479 "The making and the use of an item grow the character skill of its kind — food „Jedzenie”, healing „Opatrywanie małych ran”, fuel „Wytwarzanie ogniska” and the use of a weapon „Walka bronią jednoręczną” — and the making of weapons, of tools and of clothing grows three character skills, one for each of these kinds"
  assert.deepEqual(ITEMS.stoneHatchet.recipe, {
    uses: [
      { item: "stone", count: 1 },
      { item: "stick", count: 1 },
      { item: "rope", count: 1 },
    ],
    minutes: 15,
  });
  assert.deepEqual(skillsGrowing("craft", "stoneHatchet"), ["toolCrafting"]);
  assert.equal(SKILLS.toolCrafting.name, "Wytwarzanie narzędzi");
});

// Catches a toporek drawn around other numbers than its row's centres (4 minutes, 30 uses), or in the
// wrong width (D-472: 4 minutes wide and 6 uses wide, so 2 minutes each way and 3 uses each way).
test("a maker at the first level draws a toporek around 4 minutes of shortening and 30 uses, 2 minutes and 3 uses each way", () => {
  // decision: D-472 "The number the game's data give a kind kept piece by piece is the centre of an interval, and chance draws the number of the piece within it, the width of the interval standing in the game's data."
  // decision: D-472 "Each level above the first, up to the fourth, of the character skill that the making of the item grows moves the interval up by a bonus that stands in the game's data, and no higher level moves it, so that a maker at the first level draws around the number of the kind."
  // decision: D-470 "The numbers of a piece come from its maker — the character skills and the branches the character holds at the moment the piece is made — and from chance at the moment it is made or won."
  assert.deepEqual(pieceOfKind("stoneHatchet"), {
    kind: "stoneHatchet",
    numbers: { shortening: 4, uses: 30 },
    wear: 0,
  });
  assert.equal(wearLimit(pieceOfKind("stoneHatchet")), 30);
  const shortening = drawn("shortening", maker(1));
  const uses = drawn("uses", maker(1));
  assert.equal(Math.min(...shortening), 2);
  assert.equal(Math.max(...shortening), 6);
  assert.equal(Math.min(...uses), 27);
  assert.equal(Math.max(...uses), 33);
  for (let value = 2; value <= 6; value += 1)
    assert.ok(shortening.includes(value), `shortening ${value} drawn`);
  for (let value = 27; value <= 33; value += 1)
    assert.ok(uses.includes(value), `uses ${value} drawn`);
  for (const value of [...shortening, ...uses])
    assert.ok(Number.isInteger(value), `${value} is whole`);
});

// Catches a bonus that is not the data's (1 minute and 2 uses per level above the first).
test("each level above the first of „Wytwarzanie narzędzi” moves the toporek's interval up by 1 minute and 2 uses", () => {
  // decision: D-472 "Each level above the first, up to the fourth, of the character skill that the making of the item grows moves the interval up by a bonus that stands in the game's data, and no higher level moves it, so that a maker at the first level draws around the number of the kind."
  // decision: D-470 "The numbers of a piece come from its maker — the character skills and the branches the character holds at the moment the piece is made — and from chance at the moment it is made or won."
  // decision: D-471 "Every number the game's data give a kind kept piece by piece is a number of the piece, drawn at its making or winning from its maker and chance (D-470), such as the damage of a blow and the blows a weapon withstands, save a number the data mark as fixed (D-472), such as the minutes of a lantern, which are the same for every new lantern whoever made it."
  const expected = {
    2: { shortening: [3, 7], uses: [29, 35] },
    3: { shortening: [4, 8], uses: [31, 37] },
    4: { shortening: [5, 9], uses: [33, 39] },
  };
  for (const [level, ends] of Object.entries(expected)) {
    const skills = maker(Number(level));
    const shortening = drawn("shortening", skills);
    const uses = drawn("uses", skills);
    assert.equal(Math.min(...shortening), ends.shortening[0], `level ${level}`);
    assert.equal(Math.max(...shortening), ends.shortening[1], `level ${level}`);
    assert.equal(Math.min(...uses), ends.uses[0], `level ${level}`);
    assert.equal(Math.max(...uses), ends.uses[1], `level ${level}`);
  }
});
