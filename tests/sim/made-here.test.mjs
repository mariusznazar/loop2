// What a finished „Wytwórz” marks or counts on an order (a map whose condition asks for pieces made
// on it), and how the count of a counted item falls when pieces go: D-136, D-469 and D-484 in
// foundations/decisions.md. The cases pass made-up maps, each with the order its case needs and a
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
import { sameHex } from "../../dist/browser/sim/hex.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { laidRun } from "./order-fixture.mjs";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";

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

/** A map run of `map` whose backpack holds the counted `items` and what `held` names. */
const runWith = (map, items, held = {}) => laidRun({ map, items, ...held });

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
  // decision: D-469 "A piece of a kind kept piece by piece carries numbers of its own, so that two swords are two different swords; a counted item, such as a stick or a berry, is a count of pieces alike, beside which a map run on a map that asks for pieces of that item made there, or of that material extracted there, keeps how many of them were made or extracted there (D-136)."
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
  // decision: D-484 "Of a counted item, such as the cord or the ore, it and every other action that takes pieces of that item out of the backpack there take those that do not count first."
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

const made = (kind) => ({ ...pieceOfKind(kind), madeHere: true });
const THROWER = {
  oneHandedCombat: { practice: 550, ranks: { weaponThrow: 1 } },
};
const throwOf = (item) =>
  programFromRules({
    condition: { kind: "always" },
    action: { kind: "throwWeapon", item },
  });
const THROW_CLUB = throwOf("club");
const BOUGHT_DISMANTLING = {
  campfireCrafting: { practice: 110, ranks: { dismantling: 1 } },
};
const BOUGHT_SUMMONING = {
  senseSpell: { practice: 70, ranks: { summoning: 1 } },
};

/**
 * A run of `map` at its start in a fight with a wolf that its next minute resolves, throwing `item`.
 * A piece of it is in the main hand when `hand` is given, and the backpack holds the pieces `pack`
 * lists, the first one first. The wolf has 24 health, a club thrown deals 36 and a fang knife thrown
 * 30, so one throw beats it in its first turn.
 */
function throwingAtWolf(map, { item = "club", hand = null, pack = [] } = {}) {
  const { run } = newMapRun(
    map,
    3,
    throwOf(item),
    { mapId: "forest", characterId: 1 },
    { skills: THROWER },
  );
  const { gear, gearPieces, backpack } = run.character;
  return {
    ...run,
    body: { ...run.body, health: 500 },
    activeCombat: {
      creatureId: "wolf",
      attackMinute: run.minute,
      resolveMinute: run.minute + 1,
    },
    character: {
      ...run.character,
      gear: { ...gear, mainHand: hand && item },
      gearPieces: { ...gearPieces, mainHand: hand },
      backpack: { ...backpack, [item]: pack.length },
      backpackPieces: pack,
    },
  };
}

test("a club made on the map and thrown from the main hand is gone from the count of the clubs made there", () => {
  // decision: D-774 "The piece is lost, whatever comes of the encounter: it goes to no backpack, to no chest and onto no tile."
  // decision: D-136 "Of the pieces of an item made there, and of a material extracted there, it counts those the character still has at the completion, in the backpack or in the gear, so that a piece used up, broken or thrown away counts no more; and every change or switch of the program that sets the streak to zero sets the count of these pieces to zero too, the pieces made or extracted before it staying with the character and counting nothing."
  const map = order("club");
  const before = throwingAtWolf(map, { hand: made("club") });
  assert.equal(
    countOf(before, "club"),
    1,
    "precondition: the club in the hand counts",
  );
  const thrown = stepMinute(before, map, THROW_CLUB).run;
  assert.equal(thrown.character.gear.mainHand, null, "precondition: thrown");
  assert.equal(countOf(thrown, "club"), 0);
});

test("a throw from the backpack takes the club that came first, a made one before an unmade one", () => {
  // decision: D-774 "The piece is lost, whatever comes of the encounter: it goes to no backpack, to no chest and onto no tile."
  // decision: D-136 "Of the pieces of an item made there, and of a material extracted there, it counts those the character still has at the completion, in the backpack or in the gear, so that a piece used up, broken or thrown away counts no more; and every change or switch of the program that sets the streak to zero sets the count of these pieces to zero too, the pieces made or extracted before it staying with the character and counting nothing."
  const map = order("club");
  const before = throwingAtWolf(map, {
    pack: [made("club"), pieceOfKind("club")],
  });
  assert.equal(
    countOf(before, "club"),
    1,
    "precondition: the first club counts",
  );
  const thrown = stepMinute(before, map, THROW_CLUB).run;
  assert.equal(thrown.character.gear.mainHand, null, "precondition: thrown");
  assert.deepEqual(marked(thrown), [false], "the unmade club is left");
  assert.equal(countOf(thrown, "club"), 0);
});

test("a fang knife made on the map and thrown is gone from the count of the fang knives made there", () => {
  // decision: D-774 "The piece is lost, whatever comes of the encounter: it goes to no backpack, to no chest and onto no tile."
  // decision: D-136 "Of the pieces of an item made there, and of a material extracted there, it counts those the character still has at the completion, in the backpack or in the gear, so that a piece used up, broken or thrown away counts no more; and every change or switch of the program that sets the streak to zero sets the count of these pieces to zero too, the pieces made or extracted before it staying with the character and counting nothing."
  const map = order("fangKnife");
  const made = done(runWith(map, { wolfFang: 1 }), map, craft("fangKnife"));
  const before = throwingAtWolf(map, {
    item: "fangKnife",
    pack: made.character.backpackPieces,
  });
  assert.equal(
    countOf(before, "fangKnife"),
    1,
    "precondition: the knife made there counts",
  );
  const thrown = stepMinute(before, map, throwOf("fangKnife")).run;
  assert.equal(
    thrown.character.backpack.fangKnife,
    0,
    "precondition: thrown from the backpack",
  );
  assert.equal(countOf(thrown, "fangKnife"), 0);
});

test("a finished „Rozbierz — ognisko” puts sticks in the backpack and leaves the count of the sticks made there as it was", () => {
  // decision: D-68 "It stays so until the character takes it apart: „Rozbierz — ognisko”, which the bought branch „Rozbiórka” opens, takes from the tile of the character a campfire that does not burn, burnt out or not yet lit, in 10 game minutes and using nothing up."
  const map = order("stick");
  const { run } = newMapRun(map, 3, IDLE, { mapId: "forest", characterId: 1 });
  const standing = {
    ...run,
    campfires: [{ at: run.character.at, minutesLeft: 0 }],
    madeHereCounts: { stick: 2 },
    character: {
      ...run.character,
      traits: { ...run.character.traits, carryingCapacity: 10 },
      skills: { ...run.character.skills, ...BOUGHT_DISMANTLING },
      backpack: { ...run.character.backpack, stick: 2 },
    },
  };
  assert.equal(
    countOf(standing, "stick"),
    2,
    "precondition: two sticks made there",
  );
  const finished = stepMinute(
    {
      ...standing,
      current: {
        activity: ruleActivity({ kind: "dismantleCampfire" }),
        startMinute: standing.minute - 9,
        endMinute: standing.minute + 1,
        stepTo: null,
      },
    },
    map,
    IDLE,
  ).run;
  assert.equal(
    finished.campfires.length,
    0,
    "precondition: the campfire taken apart",
  );
  assert.equal(finished.character.backpack.stick, 5);
  assert.equal(countOf(finished, "stick"), 2);
});

test("a berry brought by „Przywołaj” leaves the count of the berries made there as it was", () => {
  // decision: D-775 "It lasts 5 game minutes and costs 35 nature energy, which leaves when the piece comes"
  const map = order("berry");
  const { run } = newMapRun(map, 3, IDLE, { mapId: "forest", characterId: 1 });
  const standing = {
    ...run,
    natureEnergy: 50,
    madeHereCounts: { berry: 2 },
    tiles: run.tiles.map((tile) =>
      sameHex(tile.at, run.character.at)
        ? { ...tile, revealed: true, stock: { berry: 3 } }
        : tile,
    ),
    character: {
      ...run.character,
      traits: { ...run.character.traits, carryingCapacity: 10 },
      skills: { ...run.character.skills, ...BOUGHT_SUMMONING },
      backpack: { ...run.character.backpack, berry: 2 },
    },
  };
  assert.equal(
    countOf(standing, "berry"),
    2,
    "precondition: two berries made there",
  );
  const finished = stepMinute(
    {
      ...standing,
      current: {
        activity: ruleActivity({ kind: "summon", resource: "berry" }),
        startMinute: standing.minute - 4,
        endMinute: standing.minute + 1,
        stepTo: null,
      },
    },
    map,
    IDLE,
  ).run;
  assert.equal(
    finished.character.backpack.berry,
    3,
    "precondition: one berry brought",
  );
  assert.equal(countOf(finished, "berry"), 2);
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
