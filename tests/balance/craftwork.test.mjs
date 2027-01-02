import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import {
  canEnchant,
  enchantWith,
  existsOnMap,
  givenTo,
  isWorkOfAnother,
  makeFromStock,
  rawListOf,
} from "../../balance/craftwork.mjs";
import {
  gearOnMap,
  namedList,
  rawNamedList,
  skillsFor,
  standingThings,
  wornFromStock,
} from "../../balance/character.mjs";
import { charactersOf } from "../../balance/counted-programs.mjs";
import { runOnce, seedRange } from "../../balance/engine.mjs";
import { stockAttempts } from "../../balance/stock.mjs";
import { trace } from "../../balance/trace.mjs";
import { needsOf } from "../../balance/program-needs.mjs";
import { programRow, renderProgression } from "../../balance/progression.mjs";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_NEEDS,
  always,
  craftFire,
  eatItem,
  explore,
  fireLeftBelow,
  gather,
  program,
  satietyBelow,
  walkTo,
  slopeGullyOre,
} from "../sim/reference-programs.mjs";

// The craftsman's things of the balance instrument (D-477, D-982): the work of another archetype than
// the mage, the maps where it exists for the measured character, its raw ingredients, its making from
// a stock, and what a craftsman is given. The expected values are written out from the data of the
// items (`src/browser/sim/data/items.ts`), the maps and the skills' pairs, by hand.

const MAGE = "elementalMage";
const CRAFTSMAN = "craftsman";
const COOK = "cook";
const fireBurns = { ...fireLeftBelow(1), opposite: true };
const CRAFTSMAN_THINGS = [
  "stoneHatchet",
  "rope",
  "club",
  "stoneKnife",
  "spear",
  "fangKnife",
  "hideCarrier",
  "fiberCap",
  "fiberTunic",
  "fiberLeggings",
  "leatherTunic",
  "furTunic",
  "hideShield",
  "pickaxe",
  "whetstone",
];

test("the things the craftsman makes are the work of another archetype for the mage and the cook", () => {
  for (const item of CRAFTSMAN_THINGS)
    for (const archetype of [MAGE, COOK])
      assert.equal(
        isWorkOfAnother(item, archetype),
        true,
        `${item} for ${archetype}`,
      );
});

test("the things the mage makes too, and the raw items, are no work of another archetype", () => {
  for (const item of [
    "bandage",
    "poultice",
    "driedBerry",
    "firewood",
    "torch",
    "stone",
    "stick",
    "fiber",
    "wolfHide",
    "berry",
  ])
    for (const archetype of [MAGE, COOK])
      assert.equal(
        isWorkOfAnother(item, archetype),
        false,
        `${item} for ${archetype}`,
      );
});

test("the craftsman's own things are no work of another archetype for the craftsman", () => {
  assert.equal(isWorkOfAnother("club", "craftsman"), false);
  assert.equal(isWorkOfAnother("stoneHatchet", "craftsman"), false);
});

// decision: D-479 "The making of the lantern (D-1016) grows „Rzucanie czaru Płomyk”, so the mage alone makes it."
test("the lantern is the work of the mage alone", () => {
  assert.equal(isWorkOfAnother("lantern", MAGE), false);
  assert.equal(isWorkOfAnother("lantern", CRAFTSMAN), true);
  assert.equal(isWorkOfAnother("lantern", COOK), true);
});

// Catches the cook left out of the measurement of its map, or measured on a map whose data and whose
// opened maps do not ask for it.
test("the cook is measured on Las — rozstaje, Las — wykrot, Zbocze — chata, Pustkowie — rozbity wóz and the maps that open them, and on no other", () => {
  const ladder = Object.keys(MAPS);
  const characters = charactersOf({
    ladder,
    programIds: Object.keys(REFERENCE_PROGRAMS),
  });
  const measured = characters.needed(ladder);
  assert.deepEqual(
    [...new Set(measured.map(({ archetype }) => archetype))].sort(),
    [COOK, CRAFTSMAN, MAGE],
  );
  assert.deepEqual(
    measured
      .filter(({ archetype }) => archetype === COOK)
      .map(({ mapId }) => mapId),
    [
      "forestDeep",
      "forestPack",
      "forestCrossroads",
      "slopeHut",
      "wastelandWreck",
      "forestUprooted",
    ],
  );
});

// Catches the craftsman or the mage fed by a map of the cook: its stock, or the practice of the cook.
// decision: D-982 "A map measured with the cook alone is neither a candidate map nor a supplier for a map measured with another archetype, that of the craftsman included."
test("the mage and the craftsman take the same from the maps before with and without the maps of the cook", () => {
  const ladder = Object.keys(MAPS);
  const ofCook = [
    "forestCrossroads",
    "slopeHut",
    "wastelandWreck",
    "forestUprooted",
  ];
  const without = ladder.filter((id) => !ofCook.includes(id));
  const programIds = Object.keys(REFERENCE_PROGRAMS);
  const standing = charactersOf({ ladder, programIds });
  const gone = charactersOf({ ladder: without, programIds });
  for (const mapId of without)
    for (const archetype of [MAGE, CRAFTSMAN])
      assert.deepEqual(
        standing.takenBefore(mapId, archetype),
        gone.takenBefore(mapId, archetype),
        `${mapId} for ${archetype}`,
      );
});

// Catches a measurement that reads the exception by an archetype's name: a mark set on another one
// gives no effect, or the cook keeps it once his mark is gone. „Las — polana” is the craftsman's alone,
// „Las — rozstaje” the cook's.
test("the maps an archetype measures alone give nothing to another one by the mark of its data, whatever its name", () => {
  const ladder = Object.keys(MAPS);
  const characters = charactersOf({
    ladder,
    programIds: Object.keys(REFERENCE_PROGRAMS),
  });
  const marks = () => [
    characters.gives("forestGlade", MAGE),
    characters.gives("forestCrossroads", MAGE),
    characters.gives("forestGlade", CRAFTSMAN),
    characters.gives("forestCrossroads", COOK),
  ];
  assert.deepEqual(marks(), [true, false, true, true], "the data as they are");
  const { craftsman, cook } = ARCHETYPES;
  const held = cook.ownMapsFeedNoOther;
  try {
    craftsman.ownMapsFeedNoOther = true;
    delete cook.ownMapsFeedNoOther;
    assert.deepEqual(marks(), [false, true, true, true]);
    const sourcesFor = (archetype) =>
      characters
        .takenBefore("slopeForge", archetype)
        .sources.map(({ mapId }) => mapId);
    assert.ok(!sourcesFor(COOK).includes("forestGlade"), "craftsman's map");
    assert.ok(
      sourcesFor(CRAFTSMAN).includes("forestCrossroads"),
      "the cook's map",
    );
  } finally {
    delete craftsman.ownMapsFeedNoOther;
    cook.ownMapsFeedNoOther = held;
  }
});

// Catches a map that the cook is measured on beside the mage left out of his practice, or run by the mage
// where its stock is brought out.
// decision: D-982 "A candidate or a supplier measured with the archetype of the measured map's character runs with a character of that archetype and the best program for it, and any other with the archetype it is measured with."
test("the cook takes the practice and the stock of Las — głębiej and Las — wataha from its own measurements there", () => {
  const { sources, practices } = charactersOf({
    ladder: Object.keys(MAPS),
    programIds: Object.keys(REFERENCE_PROGRAMS),
  }).takenBefore("forestCrossroads", COOK);
  const own = [
    { mapId: "forestDeep", archetype: COOK },
    { mapId: "forestPack", archetype: COOK },
  ];
  assert.deepEqual(practices[COOK], own);
  assert.deepEqual(
    sources.filter(({ mapId }) => ["forestDeep", "forestPack"].includes(mapId)),
    own,
  );
});

// Catches the instrument refusing the lantern because no map of the data meets the mage.
test("the lantern stands for the cook on the maps it is measured on, the mage meeting no map", () => {
  for (const mapId of [
    "forestDeep",
    "forestPack",
    "forestCrossroads",
    "slopeHut",
    "wastelandWreck",
    "forestUprooted",
  ])
    assert.equal(existsOnMap("lantern", mapId, COOK), true, mapId);
});

// Catches a cook given a stone it can light nothing with, a cook with no lantern, and a craftsman or a
// mage whose gift changed.
test("the cook is given one lantern and no stone, the craftsman its stone as before, the mage nothing", () => {
  // decision: D-1098 "The one stone for a flint that D-438 gives goes only to a character whose archetype lights with a flint, so a cook enters with none."
  // decision: D-1098 "The instrument gives it one for each map, the tool that the meeting of the cook leaves in the chest (D-541), and makes each further lantern its program names from what the maps before the measured one gave (D-477), though the mage alone makes it in the game."
  assert.deepEqual(givenTo("forestDeep", COOK), [
    { item: "lantern", count: 1 },
  ]);
  assert.deepEqual(givenTo("forestDeep", CRAFTSMAN), [
    { item: "stone", count: 1 },
  ]);
  assert.deepEqual(givenTo("forestDeep", MAGE), []);
});

// Catches the given lantern still asked of the stock, as itself or as its raw ingredients, and a
// further lantern given for nothing.
test("a cook's list asks the stock for no first lantern, and for the ingredients of a second one", () => {
  // decision: D-1098 "The instrument gives it one for each map, the tool that the meeting of the cook leaves in the chest (D-541), and makes each further lantern its program names from what the maps before the measured one gave (D-477), though the mage alone makes it in the game."
  const list = (count) => [{ item: "lantern", count }];
  assert.deepEqual(rawNamedList(list(1), [], "forestDeep", {}, COOK), []);
  assert.deepEqual(rawNamedList(list(2), [], "forestDeep", {}, COOK), [
    { item: "stick", count: 6 },
    { item: "fiber", count: 2 },
  ]);
});

// Catches a lantern counted with no piece behind it, and a second one made of ingredients that lack.
test("a cook's stock starts with a lantern as a piece and no stone, and with a second lantern made of its ingredients", () => {
  // decision: D-1098 "The instrument gives it one for each map, the tool that the meeting of the cook leaves in the chest (D-541), and makes each further lantern its program names from what the maps before the measured one gave (D-477), though the mage alone makes it in the game."
  const take = [{ item: "lantern", count: 2 }];
  const one = startOn("forestDeep", COOK, take, [], {});
  assert.equal(one.chest.lantern, 1);
  assert.equal(one.chest.stone ?? 0, 0);
  assert.deepEqual(
    one.chestPieces.map(({ kind }) => kind),
    ["lantern"],
  );
  const two = startOn("forestDeep", COOK, take, [], { stick: 6, fiber: 2 });
  assert.equal(two.chest.lantern, 2);
  assert.equal(two.chest.stick, 0);
  assert.equal(two.chest.fiber, 0);
  assert.equal(two.chestPieces.length, 2);
});

// Catches runs that go without the given lantern, so the cook lights no fire, and a given lantern that
// stays in the stock though no run brought it out. The cook gathers berries only by a fire it lit, and
// brings them out only from a run that solves its map; the sticks of the fire and the food are given.
test("the runs of a stock by the cook light their fire with the given lantern and leave none in the stock", () => {
  // decision: D-1098 "A cook that the balance instrument measures lights its fires with a lantern (D-1016)."
  const supplies = [
    { item: "stick", count: 8 },
    { item: "driedBerry", count: 20 },
  ];
  const byLantern = program({
    take: [
      ["lantern", 1],
      ["stick", 8],
      ["driedBerry", 20],
    ],
    bring: [["berry", 5]],
    groups: [
      {
        name: "Program",
        rules: [
          [satietyBelow(60), eatItem("driedBerry")],
          [fireBurns, gather("berry")],
          [fireBurns, walkTo("berry")],
          [fireLeftBelow(1), { kind: "lanternCampfire" }],
          [fireLeftBelow(1), craftFire],
          [always, explore],
        ],
      },
    ],
  });
  // A forest too warm to freeze in, so that only the lighting decides.
  const forestEdge = MAPS.forestEdge;
  MAPS.forestEdge = { ...forestEdge, ambientTemperature: 20 };
  let stock;
  try {
    [stock] = stockAttempts({
      takes: [[{ item: "berry", count: 1 }]],
      candidate: {
        mapId: "forestEdge",
        program: byLantern,
        branches: [],
        archetype: COOK,
        given: [...givenTo("forestEdge", COOK), ...supplies],
      },
      practice: {},
      gear: {},
      maxRuns: 1,
    });
  } finally {
    MAPS.forestEdge = forestEdge;
  }
  assert.equal(stock.complete, true);
  assert.equal(stock.chest.lantern ?? 0, 0);
  assert.deepEqual(stock.chestPieces, []);
});

// decision: D-982 "In a measurement with the mage, on the map where the craftsman is met and on those before it, a thing that the craftsman alone makes leaves the gear and the list of a program"
test("a craftsman's thing stands on no map before the meeting map and on the meeting map itself", () => {
  // The meeting map is Zbocze, the map whose row places the craftsman's figure (D-438).
  for (const mapId of ["forestEdge", "forestDeep", "wasteland3", "slope"])
    assert.equal(existsOnMap("club", mapId, MAGE), false, mapId);
});

test("a craftsman's thing stands on the maps that follow the meeting map in the order of the data", () => {
  assert.equal(existsOnMap("club", "slopeRidge", MAGE), true);
  assert.equal(existsOnMap("stoneHatchet", "forestLair", MAGE), true);
});

test("an item no archetype makes stands on every map", () => {
  assert.equal(existsOnMap("stone", "forestEdge", MAGE), true);
  assert.equal(existsOnMap("bandage", "forestEdge", MAGE), true);
});

test("moving the craftsman's figure moves the border where the things appear", () => {
  // The figure moved from Zbocze to the first map: the border moves with it, though no name changed.
  const moved = {
    ...MAPS,
    forestEdge: { ...MAPS.forestEdge, figure: MAPS.slope.figure },
    slope: { ...MAPS.slope, figure: undefined },
  };
  assert.equal(existsOnMap("club", "forestEdge", MAGE, moved), false);
  assert.equal(existsOnMap("club", "forest", MAGE, moved), true);
  assert.equal(existsOnMap("club", "slope", MAGE, moved), true);
});

test("a map set without the craftsman's figure refuses to say where his things stand", () => {
  const withoutFigure = {
    ...MAPS,
    slope: { ...MAPS.slope, figure: undefined },
  };
  assert.throws(() => existsOnMap("club", "slopeRidge", MAGE, withoutFigure));
});

test("a stone hatchet is brought out raw as one stone, one stick and three fibres", () => {
  assert.deepEqual(rawListOf([{ item: "stoneHatchet", count: 1 }]), [
    { item: "stone", count: 1 },
    { item: "stick", count: 1 },
    { item: "fiber", count: 3 },
  ]);
});

test("the raw list keeps the other entries and adds the counts of one thing", () => {
  assert.deepEqual(
    rawListOf([
      { item: "stone", count: 1 },
      { item: "hideCarrier", count: 1 },
      { item: "berry", count: 2 },
    ]),
    [
      { item: "stone", count: 1 },
      { item: "wolfHide", count: 2 },
      { item: "fiber", count: 3 },
      { item: "berry", count: 2 },
    ],
  );
  assert.deepEqual(
    rawListOf([
      { item: "stoneHatchet", count: 1 },
      { item: "stick", count: 2 },
    ]),
    [
      { item: "stone", count: 1 },
      { item: "stick", count: 3 },
      { item: "fiber", count: 3 },
    ],
  );
});

test("a count of several pieces is opened by its recipe for each piece", () => {
  assert.deepEqual(rawListOf([{ item: "hideShield", count: 2 }]), [
    { item: "stick", count: 6 },
    { item: "wolfHide", count: 2 },
  ]);
});

test("a stone hatchet made from a stock takes out its stone, its stick and the rope made of three fibres", () => {
  const before = {
    chest: { stone: 1, stick: 1, fiber: 3 },
    chestPieces: [],
  };
  const snapshot = JSON.stringify(before);
  const after = makeFromStock(before, [{ item: "stoneHatchet", count: 1 }]);
  assert.equal(after.chest.stoneHatchet, 1);
  assert.equal(after.chest.stone, 0);
  assert.equal(after.chest.stick, 0);
  assert.equal(after.chest.fiber, 0);
  assert.equal(after.chest.rope, 0);
  // The piece takes the middle of its kind: shortening 4 and uses 30 (`stoneHatchet` in the data).
  assert.deepEqual(after.chestPieces, [
    { kind: "stoneHatchet", numbers: { shortening: 4, uses: 30 }, wear: 0 },
  ]);
  assert.equal(
    JSON.stringify(before),
    snapshot,
    "the stock given is not changed",
  );
});

test("a pickaxe is brought out raw as two stones, one stick and three fibres, and made of them with 30 uses", () => {
  const list = [{ item: "pickaxe", count: 1 }];
  assert.deepEqual(rawListOf(list), [
    { item: "stone", count: 2 },
    { item: "stick", count: 1 },
    { item: "fiber", count: 3 },
  ]);
  const after = makeFromStock(
    { chest: { stone: 3, stick: 1, fiber: 3 }, chestPieces: [] },
    list,
  );
  assert.deepEqual(after.chest, {
    stone: 1,
    stick: 0,
    fiber: 0,
    rope: 0,
    pickaxe: 1,
  });
  assert.deepEqual(after.chestPieces, [
    { kind: "pickaxe", numbers: { uses: 30 }, wear: 0 },
  ]);
});

test("a whetstone is brought out raw as two pieces of ore and made of them with 6 uses", () => {
  const list = [{ item: "whetstone", count: 1 }];
  assert.deepEqual(rawListOf(list), [{ item: "ore", count: 2 }]);
  const after = makeFromStock({ chest: { ore: 3 }, chestPieces: [] }, list);
  assert.deepEqual(after.chest, { ore: 1, whetstone: 1 });
  assert.deepEqual(after.chestPieces, [
    { kind: "whetstone", numbers: { uses: 6 }, wear: 0 },
  ]);
});

test("a thing one ingredient short is not made, and the stock keeps what it holds", () => {
  const stock = { chest: { stone: 1, stick: 1, fiber: 2 }, chestPieces: [] };
  const after = makeFromStock(stock, [{ item: "stoneHatchet", count: 1 }]);
  assert.equal(after.chest.stoneHatchet ?? 0, 0);
  assert.equal(after.chest.stone, 1);
  assert.equal(after.chest.stick, 1);
  assert.equal(after.chest.fiber, 2);
  assert.deepEqual(after.chestPieces, []);
});

test("a list is made in its order, each piece as long as the stock holds its ingredients, the piece made last in the chest", () => {
  const stock = {
    chest: { stone: 2, stick: 2, fiber: 3, stoneKnife: 1 },
    chestPieces: [pieceOfKind("stoneKnife")],
  };
  const after = makeFromStock(stock, [{ item: "club", count: 2 }]);
  // One club: its rope made of the three fibres, then stone, stick and rope taken out. The second
  // club lacks the fibres for its rope and is not made.
  assert.equal(after.chest.club, 1);
  assert.equal(after.chest.stone, 1);
  assert.equal(after.chest.stick, 1);
  assert.equal(after.chest.fiber, 0);
  assert.equal(after.chest.stoneKnife, 1);
  assert.deepEqual(after.chestPieces, [
    { kind: "stoneKnife", numbers: { damage: 8, blows: 30 }, wear: 0 },
    { kind: "club", numbers: { damage: 12, blows: 20 }, wear: 0 },
  ]);
});

// Catches the rope of the list twisted first and used up by the pickaxe that stands after it.
test("a thing of the list that goes into another thing of it is made after it, so both are there", () => {
  const after = makeFromStock(
    { chest: { stone: 2, stick: 1, fiber: 6 }, chestPieces: [] },
    [
      { item: "rope", count: 1 },
      { item: "pickaxe", count: 1 },
    ],
  );
  assert.deepEqual(after.chest, {
    stone: 0,
    stick: 0,
    fiber: 0,
    rope: 1,
    pickaxe: 1,
  });
});

// Catches an order changed for things of which none goes into another: each takes the same stone.
test("of two things that ask for the same last stone the one named first is made", () => {
  const stock = { chest: { stone: 1, stick: 1, fiber: 3 }, chestPieces: [] };
  const both = ["club", "stoneHatchet"];
  for (const items of [both, both.toReversed()]) {
    const list = items.map((item) => ({ item, count: 1 }));
    const { chest } = makeFromStock(stock, list);
    assert.deepEqual(
      both.filter((item) => chest[item] > 0),
      [items[0]],
    );
  }
});

test("a counted thing made from a stock is counted and gives no piece", () => {
  const stock = { chest: { wolfHide: 2, fiber: 3 }, chestPieces: [] };
  const after = makeFromStock(stock, [{ item: "hideCarrier", count: 1 }]);
  assert.equal(after.chest.hideCarrier, 1);
  assert.equal(after.chest.wolfHide, 0);
  assert.equal(after.chest.rope, 0);
  assert.equal(after.chest.fiber, 0);
  assert.deepEqual(after.chestPieces, []);
});

test("an entry that is no work of another archetype is not made here", () => {
  const stock = { chest: { berry: 3 }, chestPieces: [] };
  const after = makeFromStock(stock, [{ item: "driedBerry", count: 1 }]);
  assert.equal(after.chest.berry, 3);
  assert.equal(after.chest.driedBerry ?? 0, 0);
});

// Catches a power that a branch opens put in by the instrument, a power put into a thing of the other
// kind, and a power put into a thing that carries none.
// decision: D-794 "Where a reference program names an enchanted thing, the balance instrument enchants the piece it made from the stock (D-477) as a mage at the first level does, with no branch and no chance, so it puts in „płomyk” or „ciepło”, and neither „żar” nor „szron”, which branches open (D-793)."
test("a mage at the first level puts „płomyk” into a weapon and „ciepło” into clothing, and nothing else", () => {
  assert.equal(canEnchant("club", "flame"), true);
  assert.equal(canEnchant("fangKnife", "flame"), true);
  assert.equal(canEnchant("leatherTunic", "warmth"), true);
  for (const [item, power] of [
    ["club", "ember"],
    ["club", "frost"],
    ["club", "warmth"],
    ["leatherTunic", "flame"],
    ["stick", "flame"],
    ["hideCarrier", "warmth"],
    ["club", "noSuchPower"],
    ["club", "toString"],
  ])
    assert.equal(canEnchant(item, power), false, `${power} in ${item}`);
});

// Catches the base number not taken from the data, a rank of a branch counted, the fang not taken,
// and a state changed in place.
test("a worn club takes „płomyk” of 4 for one fang of the chest, and without a fang stays as it was", () => {
  const club = { kind: "club", numbers: { damage: 12, blows: 20 }, wear: 0 };
  const worn = { gear: { mainHand: "club" }, gearPieces: { mainHand: club } };
  const snapshot = JSON.stringify(worn);
  const made = enchantWith(worn, { wolfFang: 2, stick: 1 }, "club", "flame");
  assert.deepEqual(made.gearPieces.mainHand, {
    ...club,
    enchantment: { kind: "flame", value: 4 },
  });
  assert.deepEqual(made.chest, { wolfFang: 1, stick: 1 });
  assert.equal(JSON.stringify(worn), snapshot);
  assert.equal(enchantWith(worn, { stick: 1 }, "club", "flame"), null);
});

const CLOTHES = ["fiberCap", "fiberTunic", "fiberLeggings"];

/** What a character of `archetype` starts a map run on `mapId` with, from a stock of `chest`. */
function startOn(mapId, archetype, take, gear, chest) {
  return wornFromStock(
    { chest, chestPieces: [] },
    {
      list: namedList(take, gear, mapId, archetype),
      gear: gearOnMap(gear, mapId, archetype),
      mapId,
      archetype,
    },
    {},
  );
}

const worn = (start) => Object.values(start.gear).filter(Boolean).sort();

// Catches the craftsman's own things left out on the meeting map, and not made because they are no
// work of another archetype for it.
// decision: D-982 "In a measurement with the mage, on the map where the craftsman is met and on those before it, a thing that the craftsman alone makes leaves the gear and the list of a program, and in a measurement with the craftsman it stays in both there too (D-438)."
test("the craftsman's fibre clothing is made on Zbocze from the stock's fibre and worn there, each piece only where its fibre suffices", () => {
  assert.deepEqual(rawNamedList([], CLOTHES, "slope", {}, CRAFTSMAN), [
    { item: "fiber", count: 18 },
  ]);
  const full = startOn("slope", CRAFTSMAN, [], CLOTHES, { fiber: 18 });
  assert.deepEqual(worn(full), [...CLOTHES].sort());
  assert.equal(full.chest.fiber, 0);
  // The cap takes 4 and the tunic 8, so 17 pieces leave 5 of the 6 the leggings ask.
  const short = startOn("slope", CRAFTSMAN, [], CLOTHES, { fiber: 17 });
  assert.deepEqual(worn(short), ["fiberCap", "fiberTunic"]);
  assert.equal(short.chest.fiber, 5);
  assert.deepEqual(
    standingThings({
      mapId: "slope",
      program: program({ groups: [] }),
      gear: CLOTHES,
      archetype: CRAFTSMAN,
    }),
    CLOTHES,
  );
});

test("the mage measured on Zbocze gets no craftsman's thing and no stone", () => {
  assert.deepEqual(rawNamedList([], CLOTHES, "slope"), []);
  const start = startOn("slope", MAGE, [], CLOTHES, { fiber: 18 });
  assert.deepEqual(worn(start), []);
  assert.deepEqual(start.chest, { fiber: 18 });
});

// Catches no stone given, a stone given where a map before lays one, and the given stone still asked
// of the stock.
// decision: D-982 "In a measurement with the mage, on the map where the craftsman is met and on those before it, a thing that the craftsman alone makes leaves the gear and the list of a program, and in a measurement with the craftsman it stays in both there too (D-438)."
test("the craftsman is given one stone, for its flint, where no map before lays stone, and none where one does", () => {
  const take = [{ item: "flint", count: 1 }];
  // Zbocze is the first map that lays stone, so the stock of its flint asks for the stick alone.
  assert.deepEqual(rawNamedList(take, [], "slope", {}, CRAFTSMAN), [
    { item: "stick", count: 1 },
  ]);
  const start = startOn("slope", CRAFTSMAN, take, [], { stick: 1 });
  assert.equal(start.chest.flint, 1);
  assert.equal(start.chest.stone, 0);
  assert.equal(startOn("slope", CRAFTSMAN, [], [], {}).chest.stone, 1);

  assert.deepEqual(rawNamedList(take, [], "slopeRidge", {}, CRAFTSMAN), [
    { item: "stone", count: 1 },
    { item: "stick", count: 1 },
  ]);
  const later = startOn("slopeRidge", CRAFTSMAN, take, [], { stick: 1 });
  assert.equal(later.chest.flint ?? 0, 0);
  assert.equal(later.chest.stone ?? 0, 0);
});

test("stone laid before at a density above 0 ends the gift, and stone laid at none does not", () => {
  const laying = (density) => ({
    ...MAPS,
    forestEdge: {
      ...MAPS.forestEdge,
      resources: [{ id: "stone", density, stock: 1 }],
    },
  });
  assert.deepEqual(givenTo("slope", CRAFTSMAN, laying(0.1)), []);
  assert.deepEqual(givenTo("slope", CRAFTSMAN, laying(0)), [
    { item: "stone", count: 1 },
  ]);
  assert.deepEqual(givenTo("slope", MAGE), []);
});

test("a craftsman holds no practice of a skill it lacks, and the mage is still refused one by name", () => {
  const practice = { flameSpell: 10, weaponCrafting: 10 };
  const idle = program({ groups: [] });
  const skills = skillsFor(idle, practice, [], CRAFTSMAN);
  assert.equal(skills.weaponCrafting.practice, 10);
  assert.deepEqual(
    Object.keys(skills).sort(),
    [...ARCHETYPES.craftsman.predispositions].sort(),
  );
  assert.throws(() => skillsFor(idle, practice), /weaponCrafting/);
});

/**
 * Runs `work` with trial maps laid behind those of the data, and restores the data: `trialAfter`, with no
 * furnace, and `trialSecond`, a second map with one. Both count things of ore.
 */
function withTrialMaps(work) {
  MAPS.trialAfter = { ...MAPS.slopeRidge, name: "Próbna za piecem" };
  MAPS.trialSecond = { ...MAPS.slopeFurnace, name: "Próbna z piecem" };
  try {
    work();
  } finally {
    delete MAPS.trialAfter;
    delete MAPS.trialSecond;
  }
}

// Catches the sword made on the first map with a furnace or before it, not made after it, or a rule
// that holds for one archetype alone.
// decision: D-1001 "The instrument makes a thing whose recipe names the furnace from the stock (D-477), for a program of the mage and of the craftsman alike, only on a measured map that stands in the order of the game maps' data after the first map whose data place a furnace."
test("a sword is made from the stock only on the maps after the first map with a furnace", () => {
  withTrialMaps(() => {
    for (const archetype of [MAGE, CRAFTSMAN]) {
      const startsWith = (mapId) =>
        startOn(mapId, archetype, [], ["sword"], { ore: 6, rope: 1 });
      for (const mapId of ["forest", "slopeGully", "slopeFurnace"]) {
        const start = startsWith(mapId);
        assert.deepEqual(worn(start), [], `${archetype} on ${mapId}`);
        assert.equal(start.chest.sword ?? 0, 0);
        assert.equal(start.chest.ore, 6);
      }
      for (const mapId of ["trialAfter", "trialSecond"]) {
        const start = startsWith(mapId);
        assert.deepEqual(worn(start), ["sword"], `${archetype} on ${mapId}`);
        assert.equal(start.chest.ore, 0);
      }
    }
  });
});

// Catches a report that says nothing of the sword it left out, or one that says it where it is made.
// decision: D-1001 "On that map and on every map before it the thing is not made, and the report says that it cannot be."
test("the report says that a sword a program names cannot be made on the first map with a furnace or before it", () => {
  REFERENCE_PROGRAMS.trialSword = program({ take: [["sword", 1]], groups: [] });
  REFERENCE_PROGRAM_NEEDS.trialSword = { gear: ["sword"] };
  const reportOn = (mapId) =>
    renderProgression({
      seeds: [1],
      maps: [],
      rows: [
        programRow(
          { mapId, programId: "trialSword", labels: { trialSword: "Próbny" } },
          { runs: 0, complete: true, chest: {}, chestPieces: [] },
          [],
        ).row,
      ],
    });
  try {
    withTrialMaps(() => {
      for (const mapId of ["forest", "slopeFurnace"])
        assert.match(
          reportOn(mapId),
          new RegExp(
            `^Cannot be made.*${MAPS[mapId].name}, Próbny: miecz\\.$`,
            "m",
          ),
        );
      assert.doesNotMatch(reportOn("trialAfter"), /Cannot be made/);
    });
  } finally {
    delete REFERENCE_PROGRAMS.trialSword;
    delete REFERENCE_PROGRAM_NEEDS.trialSword;
  }
});

/**
 * The first solved map run, on the seeds 1 to 100, of the program of „Zbocze — żleb” with the craftsman
 * and the things the instrument makes for it, wearing `gear`; undefined where none solves the map. The
 * practice buys „Ostrzenie” and nothing else.
 */
function solvedGully(gear) {
  const { branches } = needsOf("slopeGullyOre");
  const { take } = slopeGullyOre.tripPlan;
  // What the list and the gear ask of the maps before, by the recipes.
  const start = startOn("slopeGully", CRAFTSMAN, take, gear, {
    stone: 9,
    stick: 10,
    fiber: 9,
    berry: 4,
    wolfHide: 2,
  });
  assert.equal(start.chest.rope, 1, "the rope of the list is there");
  const skills = skillsFor(
    slopeGullyOre,
    { toolCrafting: 35 },
    branches,
    CRAFTSMAN,
  );
  assert.deepEqual(
    skills.toolCrafting.ranks,
    { sharpening: 1 },
    "precondition: the character can sharpen",
  );
  for (let seed = 1; seed <= 100; seed += 1) {
    const run = runOnce({
      mapId: "slopeGully",
      program: slopeGullyOre,
      seed,
      skills,
      ...start,
    });
    if (run.outcome === "solved") return run;
  }
  return undefined;
}

// Catches a program that cannot chip or sharpen: a pickaxe of 30 uses makes at most three attempts.
test("the program of Zbocze — żleb solves its map with the things made from the stock and brings out the ore of a whetstone", () => {
  const { gear } = needsOf("slopeGullyOre");
  assert.ok(gear.includes("pickaxe"), "precondition: it wears a pickaxe");
  const run = solvedGully(gear);
  assert.ok(run, "no seed of 1 to 100 solved");
  assert.ok(run.loot.ore >= 2, `brought out ${run.loot.ore} pieces of ore`);
});

// Catches the rule that makes a pickaxe lost: the map keeps ore and pickaxes out of the backpack.
test("the program of Zbocze — żleb that starts with an empty hand makes a pickaxe on the map and solves it", () => {
  const run = solvedGully(["hideCarrier"]);
  assert.ok(run, "no seed of 1 to 100 solved");
  assert.equal(
    run.takenPieces.some(({ kind }) => kind === "pickaxe"),
    false,
  );
});

/**
 * What the cook's practice stands at before „Zbocze — chata”: what the first solvings of „Las — głębiej”,
 * „Las — wataha” and „Las — rozstaje” by the programs of the cook pay, read from runs of them.
 */
const COOK_PRACTICE = {
  exploration: 7,
  smallItemGathering: 150,
  campfireCrafting: 36,
  eating: 42,
  oneHandedCombat: 30,
  kicking: 31,
  dodging: 44,
  cooking: 19,
};

/**
 * What a run of the cook's program `programId` on `mapId` starts from: the things the instrument makes
 * of a stock that holds the whole raw list, the gear of its needs and the skills its practice buys.
 */
function cookStart(mapId, programId) {
  const { branches, gear, enchanted } = needsOf(programId);
  const cookProgram = REFERENCE_PROGRAMS[programId];
  const { take } = cookProgram.tripPlan;
  const raw = rawNamedList(take, gear, mapId, enchanted, COOK);
  const chest = Object.fromEntries(raw.map(({ item, count }) => [item, count]));
  return {
    mapId,
    program: cookProgram,
    skills: skillsFor(cookProgram, COOK_PRACTICE, branches, COOK),
    ...wornFromStock(
      { chest, chestPieces: [] },
      {
        list: namedList(take, gear, mapId, COOK),
        gear: gearOnMap(gear, mapId, COOK),
        enchanted,
        mapId,
        archetype: COOK,
      },
      {},
    ),
  };
}

/** The first of the seeds 1 to 40 on which `start` solves its map; undefined where none does. */
const solvedSeed = (start) =>
  seedRange(1, 40).find(
    (seed) => runOnce({ ...start, seed }).outcome === "solved",
  );

// Catches a program of the hut that solves no run with the clothes and the second lantern made for it,
// and one that solves it with one dish alone.
// decision: D-1350 "Berries are so few there that one dish does not keep the three of them fed, and a program has to cook two, „Zupa jagodowa” and „Grzyby z jagodami” (D-1023)."
test("the program of Zbocze — chata brings no food, solves its map and feeds the residents with both dishes", () => {
  const start = cookStart("slopeHut", "slopeHutTwoDishes");
  assert.deepEqual(worn(start), ["fiberCap", "fiberLeggings", "leatherTunic"]);
  assert.equal(start.gearPieces.torso.enchantment.kind, "warmth");
  assert.deepEqual(
    start.program.tripPlan.take.map(({ item }) => item),
    ["lantern", "stick"],
  );
  const seed = solvedSeed(start);
  assert.ok(seed, "no seed of 1 to 40 solved");
  const fed = trace({ ...start, seed }).lines.filter((line) =>
    line.includes(":: FED "),
  );
  for (const dish of ["berrySoup", "mushroomsWithBerries"])
    assert.ok(
      fed.some((line) => line.endsWith(` ${ITEMS[dish].name}`)),
      `${dish} in:\n${fed.join("\n")}`,
    );
});

// Catches the „pemikan” of the list not made of the meat of the stock, the tunic left cold, and a
// program that solves no run with them.
// decision: D-1352 "A stock run of a candidate that is measured with the cook, and whose map has a creature that leaves such a carcass and does not suppress the dressing (D-120), brings that carcass out beside what the list „Wynieś” of its program names, and the instrument dresses the carcasses of the stock into meat before it cooks a dish."
test("the program of Pustkowie — rozbity wóz starts with two pemmicans and a warm tunic made of its stock and solves its map", () => {
  const start = cookStart("wastelandWreck", "wastelandWreckPemmican");
  assert.equal(start.chest.pemmican, 2);
  assert.deepEqual(worn(start), ["leatherTunic"]);
  assert.equal(start.gearPieces.torso.enchantment.kind, "warmth");
  assert.ok(solvedSeed(start), "no seed of 1 to 40 solved");
});
