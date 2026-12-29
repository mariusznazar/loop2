// „Naostrz — {narzędzie}”, the first action that takes wear off a piece of the gear (D-561): its row,
// its place in the group and in the Understanding, the mark of sharpening of the hatchet and the
// pickaxe, the reasons that refuse it and their order, its price and its effect on the piece of the
// first pocket that holds the hatchet, on the pickaxe of the main hand and on the stone of the
// backpack. Every number below is written out by hand: a sharpening lasts 10 game minutes, uses up 1
// stone and gives back 10 uses of wear to a hatchet and 20 to a pickaxe, and of the data a hatchet
// withstands 30 uses with a shortening of 4 minutes and a pickaxe 30 uses (D-469, D-145).
import assert from "node:assert/strict";
import { test } from "node:test";
import { itemTargets } from "../../dist/browser/sim/action-targets.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import { sameHex } from "../../dist/browser/sim/hex.js";
import { actionPrice } from "../../dist/browser/sim/action-price.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import {
  ProgramCheckError,
  checkProgram,
} from "../../dist/browser/sim/program-check.js";
import {
  patched,
  patchRefusal,
  sharpened,
  sharpenRefusal,
} from "../../dist/browser/sim/mending.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";

const mapId = "forest";
const forest = MAPS[mapId];
const characterId = 1;
const HATCHET = "stoneHatchet";
const PICKAXE = "pickaxe";
const STONE = "stone";
const SHARPEN = { kind: "sharpen", item: HATCHET };
const ALWAYS = { kind: "always" };
const IDLE = programFromRules();

/** A piece of the hatchet, its numbers as the data give them, borne by `wear` uses. */
const hatchet = (wear = 0) => ({
  kind: HATCHET,
  numbers: { shortening: 4, uses: 30 },
  wear,
});

/**
 * A run at minute 0 at the entrance, its entrance revealed, with `stones` stones in the backpack, a
 * hatchet in each pocket of the belt in the order of `pockets` (their wear), and a hatchet in the
 * backpack when `backpackHatchet` is set.
 */
function at({ stones = 1, pockets = [], backpackHatchet = false } = {}) {
  const { run } = newMapRun(forest, 3, IDLE, { mapId, characterId });
  const backpack = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  const gear = { ...run.character.gear };
  const gearPieces = { ...run.character.gearPieces };
  pockets.forEach((wear, index) => {
    gear[`pocket${index + 1}`] = HATCHET;
    gearPieces[`pocket${index + 1}`] = hatchet(wear);
  });
  return {
    ...run,
    tiles: run.tiles.map((tile) =>
      sameHex(tile.at, run.character.at) ? { ...tile, revealed: true } : tile,
    ),
    character: {
      ...run.character,
      gear,
      gearPieces,
      backpack: {
        ...backpack,
        [STONE]: stones,
        [HATCHET]: backpackHatchet ? 1 : 0,
      },
      backpackPieces: backpackHatchet ? [hatchet(0)] : [],
    },
  };
}

/** A piece of the pickaxe, borne by `wear` uses. */
const pickaxe = (wear = 0) => ({ kind: PICKAXE, numbers: { uses: 30 }, wear });

/**
 * The run of `at` with `item` in the main hand, its piece borne by `wear` uses where it is the
 * pickaxe, and with a pickaxe worn by 25 uses in the backpack.
 */
function holding(item, { wear = 0, ...rest } = {}) {
  const run = at(rest);
  const piece = item === PICKAXE ? pickaxe(wear) : null;
  return {
    ...run,
    character: {
      ...run.character,
      gear: { ...run.character.gear, mainHand: item },
      gearPieces: { ...run.character.gearPieces, mainHand: piece },
      backpack: { ...run.character.backpack, [PICKAXE]: 1 },
      backpackPieces: [pickaxe(25)],
    },
  };
}

test("„Naostrz — Kilof” names the hand first, then the wear, then the stone", () => {
  // decision: D-380 "„Naostrz — Kilof” names the hand as they do, in place of the pocket, then the wear, „za małe zużycie: {n} z {m} użyć”, then the lack of the stone, and never the lack of a whetstone."
  const refusal = (item, state) =>
    sharpenRefusal(holding(item, state).character, PICKAXE);
  assert.equal(refusal(null, { stones: 0 }), "w ręku: nic");
  assert.equal(refusal("club", { stones: 0 }), "w ręku: tłuk");
  assert.equal(
    refusal(PICKAXE, { stones: 0, wear: 19 }),
    "za małe zużycie: 19 z 20 użyć",
  );
  assert.equal(refusal(PICKAXE, { stones: 0, wear: 20 }), "brakuje 1 × kamień");
  assert.equal(refusal(PICKAXE, { stones: 1, wear: 20 }), null);
});

test("„Naostrz — Kilof” gives 20 uses back to the pickaxe of the main hand, not to one in the backpack", () => {
  // decision: D-561 "Outside combat it sharpens the hatchet of the pockets of the belt that „Zbierz — Patyk” takes (D-145), or the pickaxe of the main hand, uses up one stone from the backpack, lasts 10 game minutes and gives back the uses of wear the data of that tool name, 10 to a hatchet and 20 to a pickaxe, and it is not carried out until that tool has lost at least as many uses, nor where no such tool stands in its place."
  // decision: D-451 "„Naostrz” sharpens the tool the gear holds, a hatchet in a pocket or a pickaxe in the main hand, and where it uses up no stone it takes the use of a whetstone from the backpack (D-955)."
  const run = holding(PICKAXE, { stones: 1, wear: 27, pockets: [12] });
  const after = sharpened(run.character, PICKAXE);
  assert.deepEqual(after.gearPieces.mainHand, pickaxe(7));
  assert.deepEqual(after.gearPieces.pocket1, hatchet(12));
  assert.deepEqual(after.backpackPieces, [pickaxe(25)]);
  assert.equal(after.backpack[STONE], 0);
  assert.equal(
    sharpened(holding(null, { stones: 1 }).character, PICKAXE),
    null,
  );
});

test("a sharpening of the pickaxe that ends takes the stone, and its price is the stone", () => {
  const run = holding(PICKAXE, { stones: 1, wear: 24 });
  const { run: next } = step(
    endingNext(run, { kind: "sharpen", item: PICKAXE }),
  );
  assert.equal(next.character.gearPieces.mainHand.wear, 4);
  assert.equal(next.character.backpack[STONE], 0);
  assert.deepEqual(
    actionPrice("sharpen", run.character.skills, PICKAXE).pieces,
    [{ item: STONE, count: 1 }],
  );
});

/** The run with `action` as its current activity, ending in the next minute. */
const endingNext = (run, action) => ({
  ...run,
  current: {
    activity: ruleActivity(action),
    startMinute: run.minute - 4,
    endMinute: run.minute + 1,
    stepTo: null,
  },
});

const step = (run) => stepMinute(run, forest, IDLE);

test("„Naostrz — {narzędzie}” stands right after „Napraw” in the group Wytwarzanie, 10 minutes, with the icon stone-wheel", () => {
  const ids = Object.keys(ACTIONS);
  assert.equal(ids[ids.indexOf("repair") + 1], "sharpen");
  const def = ACTIONS.sharpen;
  assert.equal(def.label, "Naostrz");
  assert.equal(def.group, ACTIONS.repair.group);
  assert.equal(def.minutes, 10);
  assert.equal(def.icon, "stone-wheel");
  assert.equal(
    def.description,
    "Ostrzy toporek w kieszeni pasa albo kilof w ręce, kamieniem lub osełką, oddając część zużycia.",
  );
  assert.equal(def.natureEnergy, undefined);
});

test("„Naostrz” enters the Understanding with the tree „Wytwarzanie narzędzi”", () => {
  assert.deepEqual(ACTIONS.sharpen.revealedBy, {
    kind: "treeDiscovered",
    skill: "toolCrafting",
  });
});

test("the bought branch „Ostrzenie” of „Wytwarzanie narzędzi” is tier 4, costs 3 and opens „Naostrz”, and the sharpening grows the tree", () => {
  // decision: D-561 "The bought branch „Ostrzenie” of „Wytwarzanie narzędzi” opens „Naostrz — {narzędzie}”, whose targets are the items the game's data mark for sharpening, the hatchet and the pickaxe."
  // decision: D-561 "„Naostrz” grows „Wytwarzanie narzędzi” and „Załataj” grows „Wytwarzanie ubrań”."
  const branch = BRANCHES.sharpening;
  assert.equal(branch.name, "Ostrzenie");
  assert.equal(branch.skill, "toolCrafting");
  assert.equal(branch.tier, 4);
  assert.deepEqual(branch.costs, [3]);
  assert.deepEqual(branch.effect, { kind: "action", action: "sharpen" });
  assert.equal(
    branch.description,
    "Kamień lub użycie osełki cofa 10 użyć zużycia toporka, 20 kilofa i żelaznego kilofa.",
  );
  assert.deepEqual(
    SKILLS.toolCrafting.grownBy.filter((pair) => pair.action === "sharpen"),
    [
      { action: "sharpen", item: HATCHET },
      { action: "sharpen", item: PICKAXE },
      { action: "sharpen", item: "ironPickaxe" },
    ],
  );
});

test("the hatchet and the two pickaxes carry the mark of sharpening: 10, 20 and 20 uses given back for 1 stone", () => {
  // decision: D-561 "The bought branch „Ostrzenie” of „Wytwarzanie narzędzi” opens „Naostrz — {narzędzie}”, whose targets are the items the game's data mark for sharpening, the hatchet and the pickaxe."
  // decision: D-469 "They mark for sharpening only a tool kept piece by piece, the hatchet and the pickaxe and neither the flint nor the whetstone, each with the uses one sharpening gives it back, and for patching only clothing, each piece of it and not the shield (D-561)."
  assert.deepEqual(ITEMS[HATCHET].sharpen, {
    uses: { item: STONE, count: 1 },
    wear: 10,
  });
  assert.deepEqual(ITEMS[PICKAXE].sharpen, {
    uses: { item: STONE, count: 1 },
    wear: 20,
  });
  // decision: D-953 "The iron pickaxe, „żelazny kilof”, takes ore and is sharpened (D-561) as the pickaxe does"
  assert.deepEqual(ITEMS.ironPickaxe.sharpen, {
    uses: { item: STONE, count: 1 },
    wear: 20,
  });
  assert.equal(ITEMS.flint.sharpen, undefined);
  assert.equal(ITEMS.whetstone.sharpen, undefined);
  assert.deepEqual(
    Object.keys(ITEMS).filter((id) => ITEMS[id].sharpen !== undefined),
    [HATCHET, PICKAXE, "ironPickaxe"],
  );
  assert.deepEqual(itemTargets("sharpen"), [HATCHET, PICKAXE, "ironPickaxe"]);
});

test("the program takes the hatchet as the target of „Naostrz” and refuses the flint", () => {
  const program = programFromRules({ condition: ALWAYS, action: SHARPEN });
  assert.deepEqual(checkProgram(program, null), program);
  assert.throws(
    () =>
      checkProgram(
        programFromRules({
          condition: ALWAYS,
          action: { kind: "sharpen", item: "flint" },
        }),
        null,
      ),
    ProgramCheckError,
  );
});

test("„Naostrz” refuses for the hatchet in the pockets first, then the wear, then the stone", () => {
  // decision: D-380 "Among the reasons of the world and the backpack that refuse the action of a program rule, one about the state of things stands before one about a lack in the backpack."
  // decision: D-561 "Outside combat it sharpens the hatchet of the pockets of the belt that „Zbierz — Patyk” takes (D-145), or the pickaxe of the main hand, uses up one stone from the backpack, lasts 10 game minutes and gives back the uses of wear the data of that tool name, 10 to a hatchet and 20 to a pickaxe, and it is not carried out until that tool has lost at least as many uses, nor where no such tool stands in its place. Where the backpack holds no stone, one use of a whetstone takes the place of the stone (D-955)."
  assert.equal(
    sharpenRefusal(at({ stones: 0, backpackHatchet: true }).character, HATCHET),
    "w kieszeni: nic",
  );
  assert.equal(
    sharpenRefusal(at({ stones: 0 }).character, HATCHET),
    "w kieszeni: nic",
  );
  assert.equal(
    sharpenRefusal(at({ stones: 0, pockets: [9] }).character, HATCHET),
    "za małe zużycie: 9 z 10 użyć",
  );
  assert.equal(
    sharpenRefusal(at({ stones: 0, pockets: [10] }).character, HATCHET),
    "brakuje 1 × kamień",
  );
  assert.equal(
    sharpenRefusal(at({ stones: 1, pockets: [10] }).character, HATCHET),
    null,
  );
});

test("„Naostrz” sharpens the hatchet of the first pocket that holds one, not one in the backpack", () => {
  // decision: D-561 "Outside combat it sharpens the hatchet of the pockets of the belt that „Zbierz — Patyk” takes (D-145), or the pickaxe of the main hand, uses up one stone from the backpack, lasts 10 game minutes and gives back the uses of wear the data of that tool name, 10 to a hatchet and 20 to a pickaxe, and it is not carried out until that tool has lost at least as many uses, nor where no such tool stands in its place. Where the backpack holds no stone, one use of a whetstone takes the place of the stone (D-955)."
  const run = at({ stones: 2, pockets: [25, 3] });
  const after = sharpened(run.character, HATCHET);
  assert.deepEqual(after.gearPieces.pocket1, hatchet(15));
  assert.deepEqual(after.gearPieces.pocket2, hatchet(3));
  assert.equal(after.backpack[STONE], 1);
  assert.equal(
    sharpened(at({ stones: 2, backpackHatchet: true }).character, HATCHET),
    null,
  );
});

test("a sharpening takes the hatchet's wear down to 0 at the lowest, and the stone is spent with it", () => {
  const run = at({ stones: 1, pockets: [10] });
  const after = sharpened(run.character, HATCHET);
  assert.deepEqual(after.gearPieces.pocket1, hatchet(0));
  assert.equal(after.backpack[STONE], 0);
  assert.deepEqual(run.character.gearPieces.pocket1, hatchet(10));
  assert.equal(run.character.backpack[STONE], 1);
});

test("its price is the stone, and it lasts 10 game minutes", () => {
  const run = at({ stones: 1, pockets: [10] });
  const price = actionPrice("sharpen", run.character.skills, HATCHET);
  assert.deepEqual(price.pieces, [{ item: STONE, count: 1 }]);
  assert.equal(price.natureEnergy, 0);
  assert.equal(ACTIONS.sharpen.minutes, 10);
});

test("a sharpening that ends on a hatchet that has borne 12 uses gives 10 back and takes the stone", () => {
  // decision: D-561 "Outside combat it sharpens the hatchet of the pockets of the belt that „Zbierz — Patyk” takes (D-145), or the pickaxe of the main hand, uses up one stone from the backpack, lasts 10 game minutes and gives back the uses of wear the data of that tool name, 10 to a hatchet and 20 to a pickaxe"
  const run = at({ stones: 1, pockets: [12] });
  const { run: next } = step(endingNext(run, SHARPEN));
  assert.equal(next.character.backpack[STONE], 0);
  assert.equal(next.character.gearPieces.pocket1.wear, 2);
});

test("a sharpening that ends before the hatchet has borne 10 uses leaves the piece and the stone as they were", () => {
  const run = at({ stones: 1, pockets: [9] });
  const { run: next } = step(endingNext(run, SHARPEN));
  assert.equal(next.character.backpack[STONE], 1);
  assert.deepEqual(next.character.gearPieces.pocket1, hatchet(9));
});

test("the reasons of the hatchet and the stone stand before the branch that is not bought", () => {
  assert.equal(
    actionRefusal(at({ stones: 0, pockets: [9] }), SHARPEN),
    "za małe zużycie: 9 z 10 użyć",
  );
  assert.equal(
    actionRefusal(at({ stones: 1, pockets: [10] }), SHARPEN),
    "gałąź niewykupiona",
  );
});

// „Załataj — {ubranie}”, the second action that takes wear off a piece of the gear (D-561): its row, its
// place in the group and in the Understanding, the mark of patching of the clothing, the reasons that
// refuse it and their order, its price and its effect on the piece the character wears in the place of
// the clothing, and the end of the minutes of patching when that piece breaks meanwhile. Every number
// below is written out by hand: a patching lasts 10 game minutes, uses up 2 fibre and gives back 120
// minutes of wear, and a tunic of the data withstands 600 minutes of wearing (D-561, D-481, D-145).
const TUNIC_KIND = "fiberTunic";
const PATCH = { kind: "patch", item: TUNIC_KIND };
const FIBRE = "fiber";
const CLOTHING_NUMBERS = {
  fiberTunic: { insulation: 16, minutes: 600 },
  leatherTunic: { insulation: 26, minutes: 900 },
};

/**
 * A run at minute 3 at the entrance, with `kind` of clothing worn on the torso after `minutes` minutes
 * of wearing, or nothing there when `on` is unset, and `fibre` pieces of fibre in the backpack.
 */
function wearing({
  kind = TUNIC_KIND,
  minutes = 0,
  fibre = 2,
  on = true,
} = {}) {
  const { run } = newMapRun(forest, 3, IDLE, { mapId, characterId });
  const backpack = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  const gear = { ...run.character.gear };
  const gearPieces = { ...run.character.gearPieces };
  if (on) {
    gear.torso = kind;
    gearPieces.torso = { kind, numbers: CLOTHING_NUMBERS[kind], wear: minutes };
  }
  return {
    ...run,
    tiles: run.tiles.map((tile) =>
      sameHex(tile.at, run.character.at) ? { ...tile, revealed: true } : tile,
    ),
    character: {
      ...run.character,
      gear,
      gearPieces,
      backpack: { ...backpack, [FIBRE]: fibre },
    },
  };
}

test("„Załataj — {ubranie}” stands right after „Naostrz” in the group Wytwarzanie, 10 minutes, with the icon sewing-needle", () => {
  const ids = Object.keys(ACTIONS);
  assert.equal(ids[ids.indexOf("sharpen") + 1], "patch");
  const def = ACTIONS.patch;
  assert.equal(def.label, "Załataj");
  assert.equal(def.group, ACTIONS.repair.group);
  assert.equal(def.minutes, 10);
  assert.equal(def.icon, "sewing-needle");
  assert.equal(
    def.description,
    "Łata noszone ubranie, oddając mu część zużycia.",
  );
  assert.equal(def.natureEnergy, undefined);
});

test("„Załataj” enters the Understanding with the tree „Wytwarzanie ubrań”", () => {
  assert.deepEqual(ACTIONS.patch.revealedBy, {
    kind: "treeDiscovered",
    skill: "clothingCrafting",
  });
});

test("the bought branch „Łatanie” of „Wytwarzanie ubrań” is tier 5, costs 3 and opens „Załataj”, and the patching grows the tree", () => {
  // decision: D-561 "The bought branch „Łatanie” of „Wytwarzanie ubrań” opens „Załataj — {ubranie}”, whose targets are the items the game's data mark for patching, each piece of clothing and not the shield."
  // decision: D-561 "„Naostrz” grows „Wytwarzanie narzędzi” and „Załataj” grows „Wytwarzanie ubrań”."
  const branch = BRANCHES.patching;
  assert.equal(branch.name, "Łatanie");
  assert.equal(branch.skill, "clothingCrafting");
  assert.equal(branch.tier, 5);
  assert.deepEqual(branch.costs, [3]);
  assert.deepEqual(branch.effect, { kind: "action", action: "patch" });
  assert.equal(
    branch.description,
    "Włókno cofa 120 minut zużycia noszonego ubrania.",
  );
  assert.deepEqual(
    SKILLS.clothingCrafting.grownBy.filter((pair) => pair.action === "patch"),
    [
      { action: "patch", item: "fiberCap" },
      { action: "patch", item: "fiberTunic" },
      { action: "patch", item: "fiberLeggings" },
      { action: "patch", item: "leatherTunic" },
      { action: "patch", item: "furTunic" },
    ],
  );
});

test("the five pieces of clothing carry the mark of patching: 2 fibre for 120 minutes, and the shield carries none", () => {
  // decision: D-469 "They mark for sharpening only a tool kept piece by piece, the hatchet and the pickaxe and neither the flint nor the whetstone, each with the uses one sharpening gives it back, and for patching only clothing, each piece of it and not the shield (D-561)."
  assert.deepEqual(ITEMS[TUNIC_KIND].patch, {
    uses: { item: FIBRE, count: 2 },
    minutes: 120,
  });
  assert.equal(ITEMS.hideShield.patch, undefined);
  assert.deepEqual(itemTargets("patch"), [
    "fiberCap",
    "fiberTunic",
    "fiberLeggings",
    "leatherTunic",
    "furTunic",
  ]);
});

test("the program takes clothing as the target of „Załataj” and refuses the shield", () => {
  const program = programFromRules({ condition: ALWAYS, action: PATCH });
  assert.deepEqual(checkProgram(program, null), program);
  assert.throws(
    () =>
      checkProgram(
        programFromRules({
          condition: ALWAYS,
          action: { kind: "patch", item: "hideShield" },
        }),
        null,
      ),
    ProgramCheckError,
  );
});

test("„Załataj” refuses for the clothing in its place first, then the minutes, then the fibre", () => {
  // decision: D-380 "„Naostrz” and „Załataj” name the place of the gear first, then the wear, then the lack in the backpack."
  // decision: D-561 "Outside combat it patches the piece the character wears in the place of that clothing, uses up two fibres from the backpack, lasts 10 game minutes and gives back 120 minutes of wear, and it is not carried out until that piece has lost at least 120 minutes, nor where the character does not wear it."
  // decision: D-380 "Among the reasons of the world and the backpack that refuse the action of a program rule, one about the state of things stands before one about a lack in the backpack."
  assert.equal(
    patchRefusal(wearing({ on: false, fibre: 0 }).character, TUNIC_KIND),
    "na sobie: nic",
  );
  assert.equal(
    patchRefusal(wearing({ kind: "leatherTunic" }).character, TUNIC_KIND),
    "na sobie: kaftan ze skóry",
  );
  assert.equal(
    patchRefusal(wearing({ minutes: 119 }).character, TUNIC_KIND),
    "za małe zużycie: 119 z 120 min",
  );
  assert.equal(
    patchRefusal(wearing({ minutes: 0, fibre: 0 }).character, TUNIC_KIND),
    "za małe zużycie: 0 z 120 min",
  );
  assert.equal(
    patchRefusal(wearing({ minutes: 120, fibre: 1 }).character, TUNIC_KIND),
    "brakuje 1 × włókno",
  );
  assert.equal(
    patchRefusal(wearing({ minutes: 120, fibre: 2 }).character, TUNIC_KIND),
    null,
  );
});

test("a patching takes 2 fibre out of the backpack and gives 120 minutes back to the tunic in its place", () => {
  const run = wearing({ minutes: 300, fibre: 2 });
  const after = patched(run.character, TUNIC_KIND);
  assert.deepEqual(after.gearPieces.torso, {
    kind: "fiberTunic",
    numbers: { insulation: 16, minutes: 600 },
    wear: 180,
  });
  assert.equal(after.backpack[FIBRE], 0);
  assert.equal(run.character.gearPieces.torso.wear, 300);
  assert.equal(run.character.backpack[FIBRE], 2);
});

test("a patching of a tunic that has worn 120 minutes gives them all back, and no less than 0 is left", () => {
  const after = patched(
    wearing({ minutes: 120, fibre: 2 }).character,
    TUNIC_KIND,
  );
  assert.equal(after.gearPieces.torso.wear, 0);
  assert.equal(after.backpack[FIBRE], 0);
});

test("its price is 2 fibre, and it lasts 10 game minutes", () => {
  const run = wearing({ minutes: 120 });
  const price = actionPrice("patch", run.character.skills, TUNIC_KIND);
  assert.deepEqual(price.pieces, [{ item: FIBRE, count: 2 }]);
  assert.equal(price.natureEnergy, 0);
  assert.equal(ACTIONS.patch.minutes, 10);
});

test("a patching that ends on a tunic that has worn 598 minutes gives 120 back and takes the fibre", () => {
  const run = wearing({ minutes: 598, fibre: 2 });
  const { run: next } = step(endingNext(run, PATCH));
  assert.equal(next.character.backpack[FIBRE], 0);
  assert.equal(next.character.gearPieces.torso.wear, 479);
});

test("a patching whose tunic breaks in its last minute has no effect: the fibre stays and no practice comes", () => {
  // decision: D-561 "Where the piece breaks while it is patched, the action ends with no effect: the fibres stay in the backpack and the practice does not grow."
  // The tunic of 600 minutes breaks at its 600th minute of wearing, which the minute of the patching brings it to.
  const run = wearing({ minutes: 599, fibre: 2 });
  const { run: next } = step(endingNext(run, PATCH));
  assert.equal(next.character.gear.torso, null);
  assert.equal(next.character.gearPieces.torso, null);
  assert.equal(next.character.backpack[FIBRE], 2);
  assert.deepEqual(next.practice, run.practice);
});

// Catches a patching that looks for the cap or the leggings in another place than their own.
test("a patching gives the minutes back to the cap on the head and to the leggings on the legs", () => {
  // decision: D-561 "Outside combat it patches the piece the character wears in the place of that clothing"
  const cases = [
    ["head", "fiberCap", { insulation: 8, minutes: 480 }],
    ["legs", "fiberLeggings", { insulation: 12, minutes: 600 }],
  ];
  for (const [slot, kind, numbers] of cases) {
    const bare = wearing({ on: false, fibre: 2 });
    const character = {
      ...bare.character,
      gear: { ...bare.character.gear, [slot]: kind },
      gearPieces: {
        ...bare.character.gearPieces,
        [slot]: { kind, numbers, wear: 300 },
      },
    };
    assert.equal(patchRefusal(character, kind), null, kind);
    const after = patched(character, kind);
    assert.equal(after.gearPieces[slot].wear, 180, kind);
    assert.equal(after.backpack[FIBRE], 0, kind);
  }
});

test("the reasons of the clothing and the fibre stand before the branch that is not bought", () => {
  assert.equal(
    actionRefusal(wearing({ on: false, fibre: 0 }), PATCH),
    "na sobie: nic",
  );
  assert.equal(
    actionRefusal(wearing({ minutes: 120, fibre: 2 }), PATCH),
    "gałąź niewykupiona",
  );
});
