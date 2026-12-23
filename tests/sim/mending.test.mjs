// „Naostrz — {narzędzie}”, the first action that takes wear off a piece of the gear (D-561): its row,
// its place in the group and in the Understanding, the mark of sharpening of the hatchet, the reasons
// that refuse it and their order, its price and its effect on the piece of the first pocket that holds
// the hatchet and on the stone of the backpack. Every number below is written out by hand: a
// sharpening lasts 10 game minutes, uses up 1 stone and gives back 10 uses of wear, and a hatchet of
// the data withstands 30 uses with a shortening of 4 minutes (D-469, D-145).
import assert from "node:assert/strict";
import { test } from "node:test";
import { itemTargets } from "../../dist/browser/sim/action-targets.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import { sameHex } from "../../dist/browser/sim/hex.js";
import { actionPrice, actionRefusal } from "../../dist/browser/sim/program.js";
import {
  ProgramCheckError,
  checkProgram,
} from "../../dist/browser/sim/program-check.js";
import { sharpened, sharpenRefusal } from "../../dist/browser/sim/mending.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";

const mapId = "forest";
const forest = MAPS[mapId];
const characterId = 1;
const HATCHET = "stoneHatchet";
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

test("„Naostrz — {narzędzie}” stands right after „Napraw” in the group Wytwarzanie, 10 minutes, with the icon of „Napraw”", () => {
  const ids = Object.keys(ACTIONS);
  assert.equal(ids[ids.indexOf("repair") + 1], "sharpen");
  const def = ACTIONS.sharpen;
  assert.equal(def.label, "Naostrz");
  assert.equal(def.group, ACTIONS.repair.group);
  assert.equal(def.minutes, 10);
  assert.equal(def.icon, ACTIONS.repair.icon);
  assert.equal(
    def.description,
    "Ostrzy toporek w kieszeni pasa, oddając mu część zużycia.",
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
  // decision: D-561 "The bought branch „Ostrzenie” of „Wytwarzanie narzędzi” opens „Naostrz — {narzędzie}”, whose targets are the items the game's data mark for sharpening, the hatchet."
  // decision: D-561 "„Naostrz” grows „Wytwarzanie narzędzi” and „Załataj” grows „Wytwarzanie ubrań”."
  const branch = BRANCHES.sharpening;
  assert.equal(branch.name, "Ostrzenie");
  assert.equal(branch.skill, "toolCrafting");
  assert.equal(branch.tier, 4);
  assert.deepEqual(branch.costs, [3]);
  assert.deepEqual(branch.effect, { kind: "action", action: "sharpen" });
  assert.equal(branch.description, "Kamień cofa 10 użyć zużycia toporka.");
  assert.deepEqual(
    SKILLS.toolCrafting.grownBy.filter((pair) => pair.action === "sharpen"),
    [{ action: "sharpen", item: HATCHET }],
  );
});

test("only the hatchet carries the mark of sharpening: 10 uses given back for 1 stone", () => {
  // decision: D-561 "The bought branch „Ostrzenie” of „Wytwarzanie narzędzi” opens „Naostrz — {narzędzie}”, whose targets are the items the game's data mark for sharpening, the hatchet."
  // decision: D-469 "They mark for sharpening only a tool kept piece by piece, the hatchet and not the flint, and for patching only clothing, each piece of it and not the shield (D-561)."
  assert.deepEqual(ITEMS[HATCHET].sharpen, {
    uses: { item: STONE, count: 1 },
    wear: 10,
  });
  assert.equal(ITEMS.flint.sharpen, undefined);
  assert.deepEqual(
    Object.keys(ITEMS).filter((id) => ITEMS[id].sharpen !== undefined),
    [HATCHET],
  );
  assert.deepEqual(itemTargets("sharpen"), [HATCHET]);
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
  // decision: D-561 "it is not carried out until that hatchet has lost at least 10 uses, nor with no hatchet in a pocket."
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
  // decision: D-561 "Outside combat it sharpens the hatchet of the pockets of the belt that „Zbierz — Patyk” takes (D-145), uses up one stone from the backpack, lasts 10 game minutes and gives back 10 uses of wear, and it is not carried out until that hatchet has lost at least 10 uses, nor with no hatchet in a pocket."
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
