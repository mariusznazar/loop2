// What a finished „Wytwórz” marks or counts on an order (a map whose condition asks for pieces made
// on it), and how the count of a counted item falls when pieces go: D-136, D-469 and D-484 in
// foundations/decisions.md. No map of the data holds an order, so the cases pass made-up maps, whose
// streak no case reaches, so that no map run is solved. Every number is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { finishUse } from "../../dist/browser/sim/landing.js";
import {
  askedItems,
  countMadeHere,
  countsAfterPiecesWent,
} from "../../dist/browser/sim/made-here.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";

const IDLE = programFromRules();

/** A made-up map of Las asking for `items` to be made on it. */
const order = (...items) => ({
  ...MAPS.forest,
  solving: {
    streak: 100000,
    madeHere: { items: items.map((item) => ({ item, count: 3 })) },
  },
});
const HATCHETS_AND_CORDS = order("stoneHatchet", "rope");

/** A map run of `map` at minute 0 whose character carries `pieces` and the given fields. */
function runWith(map, pieces, character = {}) {
  const { run } = newMapRun(map, 3, IDLE, { mapId: "forest", characterId: 1 });
  const empty = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  return {
    ...run,
    character: {
      ...run.character,
      backpack: { ...empty, ...pieces },
      ...character,
    },
  };
}

/** The run after `action` ends in its next minute. */
function done(run, map, action) {
  const carrying = {
    ...run,
    current: {
      activity: { kind: "rule", ruleId: 1, action },
      startMinute: run.minute - 4,
      endMinute: run.minute + 1,
      stepTo: null,
    },
  };
  return stepMinute(carrying, map, IDLE).run;
}

const craft = (item) => ({ kind: "craft", item });
const drop = (item) => ({ kind: "drop", item });
const marked = (run) =>
  run.character.backpackPieces.map((piece) => piece.madeHere === true);
const countOf = (run, item) =>
  countMadeHere(run.character, run.madeHereCounts, item);
const given = (run, pieces) => ({
  ...run,
  character: {
    ...run.character,
    backpack: { ...run.character.backpack, ...pieces },
  },
});

test("the items a map asks for are those of its condition, none for a map that is no order", () => {
  assert.deepEqual(askedItems(HATCHETS_AND_CORDS), ["stoneHatchet", "rope"]);
  assert.deepEqual(askedItems(MAPS.forest), []);
});

test("a made hatchet carries the mark and a made cord is counted, and neither a brought piece nor an item not asked for is", () => {
  // decision: D-136 "Work that a condition asks for counts only where the character did it on that map in that map run, so that a thing brought ready into the map run counts nothing toward it."
  const brought = pieceOfKind("stoneHatchet");
  let run = runWith(
    HATCHETS_AND_CORDS,
    { stone: 3, stick: 3, rope: 2, fiber: 3, stoneHatchet: 1 },
    { backpackPieces: [brought] },
  );
  run = done(run, HATCHETS_AND_CORDS, craft("stoneHatchet"));
  assert.deepEqual(marked(run), [false, true]);
  assert.equal(countOf(run, "stoneHatchet"), 1);
  run = done(run, HATCHETS_AND_CORDS, craft("club"));
  assert.deepEqual(marked(run), [false, true, false]);
  run = done(run, HATCHETS_AND_CORDS, craft("rope"));
  // decision: D-469 "A piece of a kind kept piece by piece carries numbers of its own, so that two swords are two different swords; a counted item, such as a stick or a berry, is a count of pieces alike, beside which a map run on a map that asks for pieces of that item made there keeps how many of them were made there (D-136)."
  assert.deepEqual(run.madeHereCounts, { rope: 1 });
  assert.equal(countOf(run, "rope"), 1);
});

test("a made piece counts in the gear as in the backpack", () => {
  let run = runWith(HATCHETS_AND_CORDS, { stone: 1, stick: 1, rope: 1 });
  run = done(run, HATCHETS_AND_CORDS, craft("stoneHatchet"));
  run = done(run, HATCHETS_AND_CORDS, {
    kind: "equip",
    item: "stoneHatchet",
  });
  assert.equal(
    run.character.backpack.stoneHatchet,
    0,
    "precondition: the hatchet left the backpack",
  );
  assert.equal(countOf(run, "stoneHatchet"), 1);
});

test("cords made and used count no more when others come", () => {
  let run = runWith(HATCHETS_AND_CORDS, { fiber: 6, stone: 1, stick: 1 });
  run = done(run, HATCHETS_AND_CORDS, craft("rope"));
  run = done(run, HATCHETS_AND_CORDS, craft("rope"));
  assert.deepEqual(run.madeHereCounts, { rope: 2 });
  run = done(run, HATCHETS_AND_CORDS, drop("rope"));
  assert.deepEqual(run.madeHereCounts, { rope: 1 });
  run = done(run, HATCHETS_AND_CORDS, craft("club"));
  run = given(run, { rope: 2 });
  assert.deepEqual(run.madeHereCounts, {});
  assert.equal(countOf(run, "rope"), 0);
});

test("brought cords go first under the recipe of the club", () => {
  // decision: D-484 "Of a counted item, such as the cord, it and every other action that takes pieces of that item out of the backpack there take those that do not count first."
  let run = runWith(HATCHETS_AND_CORDS, {
    rope: 2,
    fiber: 3,
    stone: 3,
    stick: 3,
  });
  run = done(run, HATCHETS_AND_CORDS, craft("rope"));
  const counts = [];
  for (let i = 0; i < 3; i += 1) {
    run = done(run, HATCHETS_AND_CORDS, craft("club"));
    counts.push(run.madeHereCounts);
  }
  assert.deepEqual(counts, [{ rope: 1 }, { rope: 1 }, {}]);
});

test("the counts after pieces went are the smaller of each number and the pieces left, a number at 0 gone", () => {
  const counts = { rope: 2 };
  assert.deepEqual(countsAfterPiecesWent(counts, { rope: 5 }), { rope: 2 });
  assert.deepEqual(countsAfterPiecesWent(counts, { rope: 1 }), { rope: 1 });
  assert.deepEqual(countsAfterPiecesWent(counts, { rope: 0 }), {});
  assert.deepEqual(counts, { rope: 2 });
});

test("repairing, sharpening and patching a brought piece mark nothing", () => {
  const map = order("club", "stoneHatchet", "fiberCap");
  const worn = (item, wear) => ({ ...pieceOfKind(item), wear });
  const bare = runWith(map, { rope: 1, stone: 1, fiber: 2 });
  let run = {
    ...bare,
    character: {
      ...bare.character,
      gear: {
        ...bare.character.gear,
        mainHand: "club",
        pocket1: "stoneHatchet",
        head: "fiberCap",
      },
      gearPieces: {
        ...bare.character.gearPieces,
        mainHand: worn("club", 10),
        pocket1: worn("stoneHatchet", 10),
        head: worn("fiberCap", 120),
      },
    },
  };
  run = done(run, map, { kind: "repair", item: "club" });
  run = done(run, map, { kind: "sharpen", item: "stoneHatchet" });
  run = done(run, map, { kind: "patch", item: "fiberCap" });
  const { rope, stone, fiber } = run.character.backpack;
  assert.deepEqual(
    [rope, stone, fiber],
    [0, 0, 0],
    "precondition: all three actions took hold",
  );
  for (const slot of ["mainHand", "pocket1", "head"])
    assert.ok(!("madeHere" in run.character.gearPieces[slot]), slot);
});

test("on a map that is no order a making marks and counts nothing", () => {
  let run = runWith(MAPS.forest, {
    stone: 1,
    stick: 1,
    rope: 1,
    fiber: 3,
  });
  run = done(run, MAPS.forest, craft("stoneHatchet"));
  run = done(run, MAPS.forest, craft("rope"));
  assert.ok(!("madeHere" in run.character.backpackPieces[0]));
  assert.deepEqual(run.madeHereCounts, {});
});

test("a failed making changes nothing and gives back the very run it got", () => {
  const run = runWith(HATCHETS_AND_CORDS, { fiber: 2, stone: 1 });
  for (const item of ["rope", "stoneHatchet"])
    assert.equal(
      finishUse(run, craft(item), {}, askedItems(HATCHETS_AND_CORDS)),
      run,
      item,
    );
  const after = done(run, HATCHETS_AND_CORDS, craft("rope"));
  assert.deepEqual(after.madeHereCounts, {});
  assert.equal(after.character.backpack.rope, 0);
});
