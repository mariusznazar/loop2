// The whetstone in place of a stone at „Naostrz” (D-955, D-561): the stone goes first, then one use of
// the whetstone that came first to the backpack, which breaks at its last use. Every number below is
// written out by hand: the whetstones are made here with 4 uses, and a sharpening gives 10 uses back
// to a hatchet and 20 to a pickaxe, in 10 game minutes.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { sharpened, sharpenRefusal } from "../../dist/browser/sim/mending.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";

const mapId = "forest";
const forest = MAPS[mapId];
const HATCHET = "stoneHatchet";
const PICKAXE = "pickaxe";
const STONE = "stone";
const WHETSTONE = "whetstone";
const IDLE = programFromRules();

const hatchet = (wear) => ({
  kind: HATCHET,
  numbers: { shortening: 4, uses: 30 },
  wear,
});
const pickaxe = (wear) => ({ kind: PICKAXE, numbers: { uses: 30 }, wear });
const whetstone = (wear) => ({ kind: WHETSTONE, numbers: { uses: 4 }, wear });

/**
 * A run with `stones` stones and whetstones of the wear of `whetstones`, in their order, in the
 * backpack, a pickaxe borne by `wear` uses in the main hand and a hatchet borne by 12 in a pocket.
 */
function at({ stones = 0, whetstones = [], wear = 20 } = {}) {
  const { run } = newMapRun(forest, 3, IDLE, { mapId, characterId: 1 });
  const backpack = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  return {
    ...run,
    character: {
      ...run.character,
      gear: { ...run.character.gear, mainHand: PICKAXE, pocket1: HATCHET },
      gearPieces: {
        ...run.character.gearPieces,
        mainHand: pickaxe(wear),
        pocket1: hatchet(12),
      },
      backpack: {
        ...backpack,
        [STONE]: stones,
        [WHETSTONE]: whetstones.length,
      },
      backpackPieces: whetstones.map(whetstone),
    },
  };
}

/** The end, in the next minute, of the sharpening of `item` in `run`. */
const finished = (run, item) =>
  stepMinute(
    {
      ...run,
      current: {
        activity: ruleActivity({ kind: "sharpen", item }),
        startMinute: run.minute - 9,
        endMinute: run.minute + 1,
        stepTo: null,
      },
    },
    forest,
    IDLE,
  );

test("with a stone and a whetstone in the backpack the stone goes and the whetstone keeps its uses", () => {
  // decision: D-955 "„Naostrz” uses up a stone from the backpack where the backpack holds one, and only where it holds none does it take one use from the whetstone, of several from the one that came first to the backpack."
  const after = sharpened(
    at({ stones: 1, whetstones: [1] }).character,
    PICKAXE,
  );
  assert.equal(after.backpack[STONE], 0);
  assert.equal(after.backpack[WHETSTONE], 1);
  assert.deepEqual(after.backpackPieces, [whetstone(1)]);
  assert.deepEqual(after.gearPieces.mainHand, pickaxe(0));
});

test("with no stone one use of the whetstone that came first gives the same uses back", () => {
  // decision: D-561 "Where the backpack holds no stone, one use of a whetstone takes the place of the stone (D-955)."
  // decision: D-955 "It stands in for the stone that „Naostrz” uses up, for the hatchet and for the pickaxe alike, and gives back as many uses in the same time."
  const { character } = at({ whetstones: [1, 0], wear: 25 });
  const sharp = sharpened(character, PICKAXE);
  assert.deepEqual(sharp.gearPieces.mainHand, pickaxe(5));
  assert.deepEqual(sharp.backpackPieces, [whetstone(2), whetstone(0)]);
  assert.equal(sharp.backpack[WHETSTONE], 2);
  assert.equal(sharp.backpack[STONE], 0);
  assert.deepEqual(
    sharpened(character, HATCHET).gearPieces.pocket1,
    hatchet(2),
  );
  assert.deepEqual(character.backpackPieces, [whetstone(1), whetstone(0)]);
});

test("a whetstone at its last use leaves the backpack", () => {
  // decision: D-955 "A whetstone at its last use breaks and leaves the backpack."
  const sharp = sharpened(at({ whetstones: [3, 1] }).character, PICKAXE);
  assert.deepEqual(sharp.backpackPieces, [whetstone(1)]);
  assert.equal(sharp.backpack[WHETSTONE], 1);
});

test("a whetstone lets „Naostrz” be carried out, and the refusal names the stone alone", () => {
  // decision: D-380 "„Naostrz — Kilof” names the hand as they do, in place of the pocket, then the wear, „za małe zużycie: {n} z {m} użyć”, then the lack of the stone, and never the lack of a whetstone."
  assert.equal(sharpenRefusal(at().character, PICKAXE), "brakuje 1 × kamień");
  assert.equal(
    sharpenRefusal(at({ whetstones: [0] }).character, PICKAXE),
    null,
  );
});

test("the sharpening that takes a whetstone's last use writes the break of the whetstone", () => {
  const { run, events } = finished(at({ whetstones: [3] }), PICKAXE);
  assert.equal(run.character.gearPieces.mainHand.wear, 0);
  assert.equal(run.character.backpack[WHETSTONE], 0);
  assert.deepEqual(
    events.filter((event) => event.kind === "pieceBroke"),
    [{ kind: "pieceBroke", minute: run.minute, item: WHETSTONE }],
  );
});

test("a sharpening that leaves uses on the whetstone, or takes a stone, breaks nothing", () => {
  for (const state of [{ whetstones: [2] }, { stones: 1, whetstones: [3] }]) {
    const { events } = finished(at(state), PICKAXE);
    assert.deepEqual(
      events.filter((event) => event.kind === "pieceBroke"),
      [],
    );
  }
});
