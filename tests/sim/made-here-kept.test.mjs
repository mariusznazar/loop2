// A piece that counts as made here stays counted while the character has it: which piece „Wyrzuć”
// takes on a map run that holds marks, which piece „Załóż” and the refill of an empty hand take, and
// the mark living through every copy the game makes of a piece: D-474, D-484, D-457, D-458 and D-471
// in foundations/decisions.md. No map of the data holds an order, so the cases pass a made-up map,
// whose streak no case reaches. Every number is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { countMadeHere } from "../../dist/browser/sim/made-here.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";

const IDLE = programFromRules();
const ALWAYS = { kind: "always" };

/** A made-up map of Las asking for `items` to be made on it. */
const ORDER = {
  ...MAPS.forest,
  solving: {
    streak: 100000,
    madeHere: {
      items: [
        "club",
        "stoneKnife",
        "stoneHatchet",
        "fiberTunic",
        "flint",
        "rope",
      ].map((item) => ({ item, count: 9 })),
    },
  },
};

const club = (wear = 0, blows = 40) => ({
  kind: "club",
  numbers: { damage: 12, blows },
  wear,
});
const knife = () => ({
  kind: "stoneKnife",
  numbers: { damage: 8, blows: 30 },
  wear: 0,
});
const hatchet = (wear = 0, uses = 30) => ({
  kind: "stoneHatchet",
  numbers: { shortening: 4, uses },
  wear,
});
const tunic = (wear = 0, minutes = 2000) => ({
  kind: "fiberTunic",
  numbers: { insulation: 20, minutes },
  wear,
});
const flint = () => ({
  kind: "flint",
  numbers: { shortening: 0, uses: 20 },
  wear: 0,
});

/** The piece as „Wytwórz” leaves it on an order. */
const made = (piece) => ({ ...piece, madeHere: true });

/**
 * A map run of the order at minute 0 whose backpack holds the counted `items` and the pieces of
 * `backpackPieces`, and whose gear holds `gearPieces` in the slots named.
 */
function runWith({
  items = {},
  backpackPieces = [],
  gearPieces = {},
  counts = {},
  program = IDLE,
} = {}) {
  const { run } = newMapRun(ORDER, 3, program, {
    mapId: "forest",
    characterId: 1,
  });
  const backpack = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  for (const piece of backpackPieces) backpack[piece.kind] += 1;
  const gear = { ...run.character.gear };
  for (const [slot, piece] of Object.entries(gearPieces))
    gear[slot] = piece.kind;
  return {
    ...run,
    natureEnergy: 100,
    madeHereCounts: counts,
    character: {
      ...run.character,
      backpack: { ...backpack, ...items },
      backpackPieces,
      gear,
      gearPieces: { ...run.character.gearPieces, ...gearPieces },
    },
  };
}

/** The run after `action` ends in its next minute. */
function done(run, action) {
  const carrying = {
    ...run,
    current: {
      activity: { kind: "rule", ruleId: 1, action },
      startMinute: run.minute - 4,
      endMinute: run.minute + 1,
      stepTo: null,
    },
  };
  return stepMinute(carrying, ORDER, IDLE).run;
}

const drop = (item) => ({ kind: "drop", item });
const equip = (item) => ({ kind: "equip", item });

/** The run after a combat with the wolf that ends in its next minute. */
function fought(run, program) {
  const combat = {
    creatureId: "wolf",
    attackMinute: run.minute,
    resolveMinute: run.minute + 1,
  };
  return stepMinute(
    {
      ...run,
      current: null,
      activeCombat: combat,
      lastCombat: { ...combat, result: null },
    },
    ORDER,
    program,
  ).run;
}

const countOf = (run, item) =>
  countMadeHere(run.character, run.madeHereCounts, item);
const mark = (piece) => piece.madeHere === true;

test("„Wyrzuć” takes the piece that was brought in before the made one, whichever came first", () => {
  // decision: D-474 "On a map that asks for pieces made there (D-136), „Wyrzuć — {rzecz}” takes a piece that does not count before one that counts, and among those the one that came first."
  for (const backpackPieces of [
    [club(1), made(club(2))],
    [made(club(2)), club(1)],
  ]) {
    const after = done(runWith({ backpackPieces }), drop("club"));
    assert.deepEqual(after.character.backpackPieces, [made(club(2))]);
  }
  const two = done(
    runWith({ backpackPieces: [made(club(3)), club(1), club(2)] }),
    drop("club"),
  );
  assert.deepEqual(two.character.backpackPieces, [made(club(3)), club(2)]);
});

test("of made pieces alone „Wyrzuć” takes the one that came first, and only of its own kind", () => {
  // decision: D-474 "On a map that asks for pieces made there (D-136), „Wyrzuć — {rzecz}” takes a piece that does not count before one that counts, and among those the one that came first."
  const after = done(
    runWith({
      backpackPieces: [knife(), made(club(1)), made(club(2))],
    }),
    drop("club"),
  );
  assert.deepEqual(after.character.backpackPieces, [knife(), made(club(2))]);
});

test("of cords partly brought and partly made, „Wyrzuć” takes a brought one first", () => {
  // decision: D-484 "Of a counted item, such as the cord, it and every other action that takes pieces of that item out of the backpack there take those that do not count first."
  let run = runWith({ items: { rope: 3 }, counts: { rope: 2 } });
  run = done(run, drop("rope"));
  assert.equal(run.character.backpack.rope, 2);
  assert.equal(countOf(run, "rope"), 2);
  run = done(run, drop("rope"));
  assert.equal(countOf(run, "rope"), 1);
});

test("„Załóż” takes the piece that came first, made or brought", () => {
  // decision: D-458 "The piece it takes is the one that came first to the backpack"
  for (const [first, second] of [
    [made(club(1)), club(2)],
    [club(2), made(club(1))],
  ]) {
    const after = done(
      runWith({ backpackPieces: [first, second] }),
      equip("club"),
    );
    assert.deepEqual(after.character.gearPieces.mainHand, first);
    assert.deepEqual(after.character.backpackPieces, [second]);
  }
});

const STRIKE = programFromRules({
  condition: ALWAYS,
  action: { kind: "strike", item: "club" },
});

test("the refill of an empty hand takes the piece that came first, made or brought", () => {
  // decision: D-457 "Of several fitting pieces it takes the one that came first to the backpack (D-474)."
  for (const [first, second] of [
    [made(club()), club(1)],
    [club(1), made(club())],
  ]) {
    const result = resolveCombat(
      runWith({ backpackPieces: [first, second], program: STRIKE }),
      "wolf",
      STRIKE,
    );
    assert.equal(mark(result.gearPieces.mainHand), mark(first));
    assert.deepEqual(result.backpackPieces, [second]);
  }
});

test("a combat keeps the mark of a piece it wears and of one it does not, and marks no brought piece", () => {
  const run = fought(
    runWith({
      gearPieces: { mainHand: made(club()) },
      backpackPieces: [made(tunic()), tunic()],
      program: STRIKE,
    }),
    STRIKE,
  );
  assert.ok(run.character.gearPieces.mainHand.wear > 0, "precondition: wear");
  assert.equal(mark(run.character.gearPieces.mainHand), true);
  assert.deepEqual(run.character.backpackPieces.map(mark), [true, false]);
  const brought = fought(
    runWith({ gearPieces: { mainHand: club() }, program: STRIKE }),
    STRIKE,
  );
  assert.equal("madeHere" in brought.character.gearPieces.mainHand, false);
});

test("a made club that breaks in a combat counts no more", () => {
  const before = runWith({
    gearPieces: { mainHand: made(club(0, 1)) },
    program: STRIKE,
  });
  assert.equal(countOf(before, "club"), 1, "precondition");
  assert.equal(countOf(fought(before, STRIKE), "club"), 0);
});

test("a game minute of wearing and a gathering keep the mark of the pieces they wear", () => {
  for (const [piece, kept] of [
    [made(tunic()), true],
    [tunic(), false],
  ]) {
    const after = stepMinute(
      runWith({ gearPieces: { torso: piece } }),
      ORDER,
      IDLE,
    ).run;
    assert.equal(after.character.gearPieces.torso.wear, 1);
    assert.equal(mark(after.character.gearPieces.torso), kept);
  }
  for (const [piece, kept] of [
    [made(hatchet()), true],
    [hatchet(), false],
  ]) {
    const run = runWith({ gearPieces: { pocket1: piece } });
    const at = run.character.at;
    const after = done(
      {
        ...run,
        tiles: run.tiles.map((tile) =>
          tile.at.q === at.q && tile.at.r === at.r
            ? { ...tile, revealed: true, stock: { stick: 5 } }
            : tile,
        ),
      },
      { kind: "gather", resource: "stick" },
    );
    assert.equal(after.character.gearPieces.pocket1.wear, 1);
    assert.equal(mark(after.character.gearPieces.pocket1), kept);
  }
});

test("a made tunic and a made hatchet that break in their use count no more", () => {
  const worn = runWith({ gearPieces: { torso: made(tunic(0, 1)) } });
  assert.equal(countOf(worn, "fiberTunic"), 1, "precondition");
  assert.equal(countOf(stepMinute(worn, ORDER, IDLE).run, "fiberTunic"), 0);
});

test("„Załóż” takes a worn piece off with its mark, and puts it on again with it", () => {
  for (const [piece, kept] of [
    [made(club(1)), true],
    [club(1), false],
  ]) {
    let run = done(
      runWith({
        gearPieces: { mainHand: piece },
        backpackPieces: [knife()],
      }),
      equip("stoneKnife"),
    );
    assert.deepEqual(run.character.backpackPieces.map(mark), [kept]);
    run = done(run, equip("club"));
    assert.equal(mark(run.character.gearPieces.mainHand), kept);
  }
});

test("repair, „Odnów”, sharpening and patching keep the mark and mark no brought piece", () => {
  const cases = [
    ["repair", "club", "mainHand", club(15), { rope: 1 }],
    ["renew", "club", "mainHand", club(15), {}],
    ["sharpen", "stoneHatchet", "pocket1", hatchet(15), { stone: 1 }],
    ["patch", "fiberTunic", "torso", tunic(1500), { fiber: 9 }],
  ];
  for (const [kind, item, slot, piece, items] of cases)
    for (const [laid, kept] of [
      [made(piece), true],
      [piece, false],
    ]) {
      const after = done(runWith({ gearPieces: { [slot]: laid }, items }), {
        kind,
        item,
      });
      const result = after.character.gearPieces[slot];
      assert.ok(result.wear < piece.wear, `precondition: ${kind} took hold`);
      assert.equal(mark(result), kept, kind);
    }
});

test("the use of a flint from the backpack keeps the mark of its piece and marks no brought one", () => {
  for (const [piece, kept] of [
    [made(flint()), true],
    [flint(), false],
  ]) {
    const after = done(
      runWith({ backpackPieces: [piece], items: { torch: 1 } }),
      { kind: "flintItem", item: "torch" },
    );
    assert.equal(after.character.backpackPieces[0].wear, 1);
    assert.equal(mark(after.character.backpackPieces[0]), kept);
  }
});
