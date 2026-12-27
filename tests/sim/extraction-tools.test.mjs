// The two things of extraction kept piece by piece, the pickaxe and the whetstone: the numbers their
// makers give them, the place each takes and the skill their making grows. Expectations: D-953, D-955
// and D-472 in foundations/decisions.md.
import assert from "node:assert/strict";
import { test } from "node:test";
import { itemTargets } from "../../dist/browser/sim/action-targets.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { SKILLS } from "../../dist/browser/sim/data/skills.js";
import { drawPiece, pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { streamState } from "../../dist/browser/sim/random.js";
import { skillProgress, skillsGrowing } from "../../dist/browser/sim/skills.js";

/** The generator states of 600 map runs of seeds 1 to 600, each at the start of its stream of pieces. */
const STATES = Array.from({ length: 600 }, (_, index) =>
  streamState(index + 1, "piece"),
);

/** A maker's „Wytwarzanie narzędzi” at the given level, with the ranks given. */
function toolMaker(level, ranks = {}) {
  const practice = level === 1 ? 0 : SKILLS.toolCrafting.thresholds[level - 2];
  const skills = { toolCrafting: { practice, ranks } };
  assert.equal(
    skillProgress(skills, "toolCrafting").level,
    level,
    "precondition: the maker's level",
  );
  return skills;
}

/** The smallest and the largest uses of a piece of the kind over every state, drawn by a maker. */
function usesRange(kind, maker) {
  const uses = STATES.map(
    (state) => drawPiece(kind, maker, state).piece.numbers.uses,
  );
  return [Math.min(...uses), Math.max(...uses)];
}

/** Every branch of the tools that raises a number of a piece, at its full ranks. */
const FULL = { sturdyTools: 3, sharperTools: 2 };

// Catches a pickaxe drawn around another number than 30, in another width or bonus than the hatchet's
// uses, and a pickaxe given a shortening, which „Ostrzejsze narzędzia” would then raise.
test("a pickaxe has uses alone: 27 to 33 from a maker of level 1, 33 to 39 from level 4 and 48 to 54 with the branches in full", () => {
  // decision: D-469 "The pickaxe and the whetstone shorten no action, so their data give the uses alone (D-953, D-955)."
  // decision: D-562 "„Ostrzejsze narzędzia” does nothing to a pickaxe, which shortens no action, and none of these branches changes the sharpenings of a whetstone (D-955)."
  // decision: D-953 "It shortens no action, so its data give no such number."
  assert.deepEqual(pieceOfKind("pickaxe"), {
    kind: "pickaxe",
    numbers: { uses: 30 },
    wear: 0,
  });
  assert.deepEqual(usesRange("pickaxe", toolMaker(1)), [27, 33]);
  assert.deepEqual(usesRange("pickaxe", toolMaker(4)), [33, 39]);
  assert.deepEqual(usesRange("pickaxe", toolMaker(4, FULL)), [48, 54]);
  assert.deepEqual(
    Object.keys(drawPiece("pickaxe", toolMaker(4, FULL), 1).piece.numbers),
    ["uses"],
  );
});

// Catches a whetstone whose sharpenings chance draws, or which the maker's level or a branch moves.
test("a whetstone holds 6 uses from a maker of level 1, of level 4 and with the branches in full", () => {
  // decision: D-469 "The pickaxe and the whetstone shorten no action, so their data give the uses alone (D-953, D-955)."
  // decision: D-562 "„Ostrzejsze narzędzia” does nothing to a pickaxe, which shortens no action, and none of these branches changes the sharpenings of a whetstone (D-955)."
  // decision: D-955 "The whetstone holds 6 sharpenings, a number its data mark as fixed (D-472): neither chance, nor the level of its maker, nor „Wytrzymałe narzędzia” or „Ostrzejsze narzędzia” changes it, while „Sprawne ręce” shortens its making."
  for (const maker of [toolMaker(1), toolMaker(4), toolMaker(4, FULL)])
    assert.deepEqual(usesRange("whetstone", maker), [6, 6]);
  assert.deepEqual(pieceOfKind("whetstone").numbers, { uses: 6 });
});

// Catches a pickaxe that a strike or a throw takes, or that no slot takes, and a whetstone given a place.
test("the pickaxe fits the main hand and is no target of a strike or a throw, and the whetstone fits no place", () => {
  // decision: D-953 "It is held in the main hand and is no weapon (D-456), and neither extraction takes one from the backpack (D-457)."
  // decision: D-456 "The pickaxe fits the main hand, though it is no weapon: it is no target of „Uderz — {rzecz}” or of „Rzuć — {broń}”, and a character that holds it has „Kopnij” and „Odskocz” in a fight."
  assert.equal(ITEMS.pickaxe.fits, "mainHand");
  assert.ok(itemTargets("equip").includes("pickaxe"));
  for (const verb of ["strike", "throwWeapon"]) {
    assert.ok(itemTargets(verb).includes("spear"), "control: the spear");
    assert.ok(!itemTargets(verb).includes("pickaxe"), verb);
  }
  assert.equal(ITEMS.whetstone.fits, undefined);
  assert.ok(!itemTargets("equip").includes("whetstone"));
});

// Catches a making of either that grows no skill, so that „Sprawne ręce” does not shorten it.
test("the making of a pickaxe and of a whetstone grows „Wytwarzanie narzędzi”", () => {
  // decision: D-479 "The making of the pickaxe and of the whetstone and the sharpening of the pickaxe grow „Wytwarzanie narzędzi”, and „Odłup” and „Rozłup” grow „Wydobycie”, a skill among the predispositions of the craftsman and not of the mage (D-953)."
  // decision: D-495 "The making of the rope, of the hide carrier, of the pickaxe and of the whetstone grows „Wytwarzanie narzędzi”, the repair of a weapon „Wytwarzanie broni” and the making of the hide shield „Wytwarzanie ubrań”."
  assert.deepEqual(skillsGrowing("craft", "pickaxe"), ["toolCrafting"]);
  assert.deepEqual(skillsGrowing("craft", "whetstone"), ["toolCrafting"]);
});
