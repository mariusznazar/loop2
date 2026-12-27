// „Odłup” and „Rozłup” (D-953, D-954): what the end of each takes and brings, its draw, the wear and the
// break of the pickaxe, its practice, the pieces counted where a map asks for them, the reasons of a
// refusal and their order (D-380), the checks of a program that names them and the fault marks that
// reckon with what they bring (D-305). The cases lay the ore on tiles of Las
// by hand. The numbers are written out here: „Odłup” lasts 15 minutes, hits below a draw of 0.7 and takes
// 10 uses; „Rozłup” brings 2 ores and asks for 20 uses left. The one draw of an attempt is worked out
// apart from the simulation, by a mulberry32 step written out below from the published algorithm.
import assert from "node:assert/strict";
import { test } from "node:test";
import { newGear } from "../../dist/browser/sim/character.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { sameHex, tileAt } from "../../dist/browser/sim/hex.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import {
  allowedResources,
  checkAction,
} from "../../dist/browser/sim/program-check.js";
import { ruleFaults } from "../../dist/browser/sim/rule-faults.js";
import {
  newMapRun,
  pickActivity,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import {
  outsideReason,
  reachOf,
} from "../../dist/browser/sim/understanding.js";
import { withLaidMap } from "./laid-map.mjs";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

const forest = MAPS.forest;
const IDS = { mapId: "forest", characterId: 1 };
const IDLE = programFromRules();
const ALWAYS = { kind: "always" };
const CHIP = { kind: "chip", resource: "ore" };
const SPLIT = { kind: "split", resource: "ore" };

/** One mulberry32 step over a uint32 state, written out apart from `random.ts`. */
function mulberry32(state) {
  const next = (state + 0x6d2b79f5) >>> 0;
  let t = next;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return { value: ((t ^ (t >>> 14)) >>> 0) / 4294967296, state: next };
}

/** The first state whose one draw lies from `low` up to but not at `high`. */
function stateDrawing(low, high) {
  for (let state = 1; ; state += 1) {
    const { value } = mulberry32(state);
    if (value >= low && value < high) return state;
  }
}

const HIT = stateDrawing(0, 0.7);
const MISS = stateDrawing(0.85, 1);

const pickaxe = (wear = 0, uses = 30) => ({
  kind: "pickaxe",
  numbers: { uses },
  wear,
});

/** The skill of extraction with the ranks given. */
const extracting = (ranks = {}) => ({ extraction: { practice: 0, ranks } });
const SPLITTING = extracting({ splitting: 1 });

/**
 * A map run of Las on a revealed tile with `ore`, the main hand holding `piece` (none for null), the
 * backpack holding `moss` and nothing else, and the generator of extraction at `draw`.
 */
function runWith({
  piece = pickaxe(),
  ore = 6,
  moss = 0,
  draw = HIT,
  skills = {},
} = {}) {
  const { run } = newMapRun(forest, 3, IDLE, IDS, { skills });
  const { character } = run;
  return {
    ...run,
    extractionRandom: draw,
    character: {
      ...character,
      backpack: { ...character.backpack, moss },
      gear: { ...character.gear, mainHand: piece && piece.kind },
      gearPieces: { ...character.gearPieces, mainHand: piece },
    },
    tiles: run.tiles.map((tile) =>
      sameHex(tile.at, character.at)
        ? { ...tile, revealed: true, stock: { ore } }
        : tile,
    ),
  };
}

/** `run` with `action` as its current activity, ending in the next minute. */
const endingNext = (run, action) => ({
  ...run,
  current: {
    activity: ruleActivity(action),
    startMinute: run.minute - 14,
    endMinute: run.minute + 1,
    stepTo: null,
  },
});

/** The run and the events of the minute in which `action` ends in a run made by `runWith`. */
function ended(action, fields, map = forest) {
  return stepMinute(endingNext(runWith(fields), action), map, IDLE);
}

const oreHere = (run) => tileAt(run.tiles, run.character.at).stock.ore;
const broken = (events) =>
  events.filter((event) => event.kind === "pieceBroke");

/** Checks the ore of the backpack and of the tile, the wear of the pickaxe (null for none) and the practice. */
function assertEnd(run, { taken, left, wear, practice }, name) {
  assert.equal(run.character.backpack.ore, taken, `${name}: the backpack`);
  assert.equal(oreHere(run), left, `${name}: the tile`);
  assert.equal(
    run.character.gearPieces.mainHand?.wear ?? null,
    wear,
    `${name}: the wear`,
  );
  assert.deepEqual(
    run.practice,
    practice === 0 ? {} : { extraction: practice },
    `${name}: the practice`,
  );
}

// Catches a miss that spares the pickaxe, and a practice given for the change of the state alone.
test("a missed „Odłup” takes 10 uses, brings no ore and gives no practice", () => {
  // decision: D-953 "Each finished „Odłup”, a hit or a miss, takes 10 uses from the pickaxe of the main hand; with fewer uses left the attempt goes as any other and the pickaxe breaks after it, leaving the hand."
  // decision: D-953 "„Odłup” and „Rozłup” grow „Wydobycie”, a character skill among the predispositions of the craftsman alone: a hit and a „Rozłup” add one practice each, whatever the number of pieces, and a miss adds none."
  const { run, events } = ended(CHIP, { draw: MISS });
  assertEnd(run, { taken: 0, left: 6, wear: 10, practice: 0 }, "a miss");
  assert.deepEqual(broken(events), []);
});

test("„Odłup” that hits brings one ore from the tile, takes 10 uses and gives one practice", () => {
  // decision: D-953 "It lasts 15 game minutes, hits with a chance of 70 in 100, drawn from a random generator of its own (D-22), and a hit brings one ore into the backpack."
  const { run, events } = ended(CHIP, { draw: HIT });
  assertEnd(run, { taken: 1, left: 5, wear: 10, practice: 1 }, "a hit");
  assert.equal(run.character.gear.mainHand, "pickaxe");
  assert.deepEqual(broken(events), []);
});

// Catches an attempt drawn from the generator of gathering, one that draws twice, and a „Rozłup” that
// draws.
test("„Odłup” draws once from its own generator and „Rozłup” draws nothing, and neither moves another generator", () => {
  // decision: D-953 "It lasts 15 game minutes, hits with a chance of 70 in 100, drawn from a random generator of its own (D-22), and a hit brings one ore into the backpack."
  for (const [action, draw, after] of [
    [CHIP, HIT, mulberry32(HIT).state],
    [CHIP, MISS, mulberry32(MISS).state],
    [SPLIT, MISS, MISS],
  ]) {
    const before = runWith({ draw, skills: SPLITTING });
    const { run } = stepMinute(endingNext(before, action), forest, IDLE);
    assert.equal(run.extractionRandom, after, `${action.kind} at ${draw}`);
    for (const stream of ["gatherRandom", "pieceRandom", "flintRandom"])
      assert.equal(run[stream], before[stream], `${action.kind}: ${stream}`);
  }
});

test("„Pewny cios” raises the chance by 5 in 100 for each rank, and a draw past it still misses", () => {
  // decision: D-954 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Pewny cios” +5 percentage points of the chance that „Odłup” hits, prices 1, 1, 2; „Szybki cios” −2 minutes of „Odłup” and of „Rozłup”, prices 1, 1; „Lekka ręka” −2 uses that one „Odłup” takes from the pickaxe, prices 1, 2; „Rozłupanie”, which opens „Rozłup — {rzecz}”, price 2; „Bogata żyła” one piece more from an „Odłup” that hits, price 3."
  for (const [low, high, rank, taken] of [
    [0.69, 0.7, 0, 1],
    [0.7, 0.71, 0, 0],
    [0.74, 0.75, 1, 1],
    [0.75, 0.76, 1, 0],
    [0.84, 0.849, 3, 1],
    [0.851, 0.86, 3, 0],
  ]) {
    const skills = extracting({ sureBlow: rank });
    const { run } = ended(CHIP, { draw: stateDrawing(low, high), skills });
    assert.equal(run.character.backpack.ore, taken, `${low} at rank ${rank}`);
  }
});

test("„Bogata żyła” brings two ores for one practice, and one where the tile holds one or the backpack has one free place", () => {
  // decision: D-954 "Where the tile holds one ore or the backpack has one free place, an „Odłup” that hits brings one ore with „Bogata żyła” too, as „Pełna garść” does at a gathering (D-197)."
  const skills = extracting({ richVein: 1 });
  for (const [name, fields, taken, left] of [
    ["room and ore", {}, 2, 4],
    ["one ore", { ore: 1 }, 1, 0],
    ["one free place", { moss: 14 }, 1, 5],
  ]) {
    const { run } = ended(CHIP, { ...fields, skills });
    assertEnd(run, { taken, left, wear: 10, practice: 1 }, name);
  }
});

// Catches a taking that writes the stock of the character's tile onto the other tiles of the map.
test("„Odłup” that hits changes the stock of its own tile alone", () => {
  // decision: D-953 "It lasts 15 game minutes, hits with a chance of 70 in 100, drawn from a random generator of its own (D-22), and a hit brings one ore into the backpack."
  const before = runWith({ draw: HIT });
  const [rich, bare] = before.tiles.filter(
    (tile) => !sameHex(tile.at, before.character.at),
  );
  const tiles = before.tiles.map((tile) =>
    tile === rich
      ? { ...tile, stock: { ore: 3 } }
      : tile === bare
        ? { ...tile, stock: {} }
        : tile,
  );
  const { run } = stepMinute(
    endingNext({ ...before, tiles }, CHIP),
    forest,
    IDLE,
  );
  assert.equal(oreHere(run), 5, "the character's tile");
  assert.deepEqual(tileAt(run.tiles, rich.at).stock, { ore: 3 });
  assert.deepEqual(tileAt(run.tiles, bare.at).stock, {});
});

// Catches a use spared where the piece cannot move, and a practice given for a draw that brought nothing.
test("„Odłup” that ends on a tile with no ore left, or with the backpack full, takes its uses and gives no practice", () => {
  for (const [name, fields, left] of [
    ["no ore", { ore: 0 }, 0],
    ["a full backpack", { moss: 15 }, 6],
    ["a backpack over its height", { moss: 17 }, 6],
  ]) {
    const { run } = ended(CHIP, fields);
    assertEnd(run, { taken: 0, left, wear: 10, practice: 0 }, name);
  }
});

test("„Lekka ręka” takes 2 uses less for each rank from „Odłup”, 6 at full ranks", () => {
  // decision: D-954 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Pewny cios” +5 percentage points of the chance that „Odłup” hits, prices 1, 1, 2; „Szybki cios” −2 minutes of „Odłup” and of „Rozłup”, prices 1, 1; „Lekka ręka” −2 uses that one „Odłup” takes from the pickaxe, prices 1, 2; „Rozłupanie”, which opens „Rozłup — {rzecz}”, price 2; „Bogata żyła” one piece more from an „Odłup” that hits, price 3."
  for (const [rank, wear] of [
    [1, 8],
    [2, 6],
  ]) {
    const skills = extracting({ lightHand: rank });
    const { run } = ended(CHIP, { skills });
    assert.equal(run.character.gearPieces.mainHand.wear, wear, `rank ${rank}`);
  }
});

// Catches a pickaxe kept at 0 uses left, an attempt that brings nothing for want of uses, a break with no
// event, and a break that leaves the hand holding the kind without its piece.
test("„Odłup” with 10 uses left or fewer goes as any other, and the pickaxe breaks after it with its event", () => {
  // decision: D-953 "Each finished „Odłup”, a hit or a miss, takes 10 uses from the pickaxe of the main hand; with fewer uses left the attempt goes as any other and the pickaxe breaks after it, leaving the hand."
  for (const [name, wear, draw, taken] of [
    ["10 left, a hit", 20, HIT, 1],
    ["4 left, a hit", 26, HIT, 1],
    ["4 left, a miss", 26, MISS, 0],
  ]) {
    const { run, events } = ended(CHIP, { piece: pickaxe(wear), draw });
    assertEnd(
      run,
      { taken, left: 6 - taken, wear: null, practice: taken },
      name,
    );
    assert.equal(run.character.gear.mainHand, null, name);
    assert.deepEqual(broken(events), [
      { kind: "pieceBroke", minute: 1, item: "pickaxe" },
    ]);
  }
  const { run } = ended(CHIP, { piece: pickaxe(19) });
  assert.equal(run.character.gearPieces.mainHand.wear, 29, "11 left");
});

test("„Rozłup” brings two ores and breaks the pickaxe whatever uses it has, for one practice, and „Bogata żyła”, „Pewny cios” and „Lekka ręka” do nothing to it", () => {
  // decision: D-954 "„Rozłup — Ruda” lasts as long as „Odłup — Ruda”, draws nothing, always brings two ores into the backpack and always breaks the pickaxe of the main hand."
  // decision: D-954 "„Pewny cios” and „Bogata żyła” do nothing to it."
  const all = { splitting: 1, richVein: 1, sureBlow: 3, lightHand: 2 };
  for (const [name, piece, ranks] of [
    ["a new pickaxe", pickaxe(), { splitting: 1 }],
    ["a pickaxe with 54 uses", pickaxe(0, 54), { splitting: 1 }],
    ["20 uses left", pickaxe(10), { splitting: 1 }],
    ["every branch", pickaxe(), all],
  ]) {
    const fields = { piece, draw: MISS, skills: extracting(ranks) };
    const { run, events } = ended(SPLIT, fields);
    assertEnd(run, { taken: 2, left: 4, wear: null, practice: 1 }, name);
    assert.equal(run.character.gear.mainHand, null, name);
    assert.deepEqual(broken(events), [
      { kind: "pieceBroke", minute: 1, item: "pickaxe" },
    ]);
  }
});

test("„Rozłup” that ends where two ores cannot move breaks nothing and brings nothing", () => {
  // decision: D-954 "It is carried out only with a pickaxe that has at least 20 uses left, on a tile that holds at least two ores and with at least two free places in the backpack, so that no pickaxe breaks for less."
  for (const [name, fields, left, wear] of [
    ["one ore", { ore: 1 }, 1, 0],
    ["one free place", { moss: 14 }, 6, 0],
    ["19 uses left", { piece: pickaxe(11) }, 6, 11],
  ]) {
    const { run, events } = ended(SPLIT, { ...fields, skills: SPLITTING });
    assertEnd(run, { taken: 0, left, wear, practice: 0 }, name);
    assert.deepEqual(broken(events), [], name);
  }
});

test("an extraction that ends with no pickaxe in the hand changes nothing and draws nothing", () => {
  for (const action of [CHIP, SPLIT]) {
    const { run } = ended(action, { piece: null, skills: SPLITTING });
    assertEnd(run, { taken: 0, left: 6, wear: null, practice: 0 }, action.kind);
    assert.equal(run.extractionRandom, HIT, action.kind);
  }
});

test("both last 15 minutes, 2 less for each rank of „Szybki cios”, and take nothing at their start", () => {
  // decision: D-954 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Pewny cios” +5 percentage points of the chance that „Odłup” hits, prices 1, 1, 2; „Szybki cios” −2 minutes of „Odłup” and of „Rozłup”, prices 1, 1; „Lekka ręka” −2 uses that one „Odłup” takes from the pickaxe, prices 1, 2; „Rozłupanie”, which opens „Rozłup — {rzecz}”, price 2; „Bogata żyła” one piece more from an „Odłup” that hits, price 3."
  for (const action of [CHIP, SPLIT])
    for (const [rank, minutes] of [
      [0, 15],
      [1, 13],
      [2, 11],
    ]) {
      const skills = extracting({ splitting: 1, quickBlow: rank });
      const before = runWith({ skills });
      const { run } = pickActivity(
        before,
        programFromRules({ condition: ALWAYS, action }),
      );
      const { activity, startMinute, endMinute } = run.current;
      const name = `${action.kind} at rank ${rank}`;
      assert.deepEqual(activity.action, action, name);
      assert.equal(endMinute - startMinute, minutes, name);
      assertEnd(run, { taken: 0, left: 6, wear: 0, practice: 0 }, name);
      assert.equal(run.extractionRandom, HIT, name);
    }
});

test("the branches of gathering change neither the minutes, the chance nor the pieces of „Odłup”", () => {
  // decision: D-953 "No branch of „Zbieranie małych przedmiotów” acts on either."
  const ranks = { keenEye: 3, fullHand: 1, patrol: 1, nimbleFingers: 2 };
  const skills = {
    smallItemGathering: { practice: 0, ranks },
    ...extracting(),
  };
  const picked = pickActivity(
    runWith({ skills }),
    programFromRules({ condition: ALWAYS, action: CHIP }),
  ).run.current;
  assert.equal(picked.endMinute - picked.startMinute, 15);
  const past = ended(CHIP, { skills, draw: stateDrawing(0.7, 0.75) }).run;
  assert.equal(past.character.backpack.ore, 0, "the chance");
  const hit = ended(CHIP, { skills }).run;
  assert.equal(hit.character.backpack.ore, 1, "the pieces");
});

// The wolf attacks at the first minute, one minute before the extraction would end.
test("an extraction that an attack interrupts takes no use and no ore, draws nothing and gives no practice", () => {
  // decision: D-953 "An extraction that an attack interrupts takes no use, brings no ore and draws nothing."
  const map = {
    ...forest,
    attackers: [{ id: "wolf", chancePerMinute: 1, cooldownMinutes: 1 }],
  };
  for (const action of [CHIP, SPLIT]) {
    const waiting = {
      ...runWith({ skills: SPLITTING }),
      attackCooldownStart: -10,
    };
    const start = endingNext(waiting, action);
    start.current.endMinute = 2;
    let { run } = stepMinute(start, map, IDLE);
    assert.ok(run.activeCombat, "precondition: the wolf attacked");
    for (let minute = 0; minute < 3; minute += 1)
      run = stepMinute(run, map, IDLE).run;
    assertEnd(run, { taken: 0, left: 6, wear: 0, practice: 0 }, action.kind);
    assert.equal(run.extractionRandom, HIT, action.kind);
  }
});

// Catches ore counted on a map that does not ask for it, a hit of two counted as one, and a miss counted.
test("the ore an extraction brings is counted where the map asks for it, piece by piece, and nowhere else", () => {
  // decision: D-136 "Of the pieces of an item made there, and of a material extracted there, it counts those the character still has at the completion, in the backpack or in the gear, so that a piece used up, broken or thrown away counts no more"
  const quarry = {
    ...forest,
    solving: { streak: 480, extractedHere: { item: "ore", count: 8 } },
  };
  const rich = extracting({ richVein: 1, splitting: 1 });
  for (const [name, action, fields, map, counts] of [
    ["a hit", CHIP, {}, quarry, { ore: 1 }],
    ["a rich hit", CHIP, { skills: rich }, quarry, { ore: 2 }],
    ["a split", SPLIT, { skills: rich }, quarry, { ore: 2 }],
    ["a miss", CHIP, { draw: MISS }, quarry, {}],
    ["another map", CHIP, {}, forest, {}],
  ])
    assert.deepEqual(
      ended(action, fields, map).run.madeHereCounts,
      counts,
      name,
    );
  const again = endingNext(ended(CHIP, {}, quarry).run, CHIP);
  assert.deepEqual(
    stepMinute({ ...again, extractionRandom: HIT }, quarry, IDLE).run
      .madeHereCounts,
    { ore: 2 },
    "a second hit",
  );
});

const club = { kind: "club", numbers: { damage: 9, blows: 20 }, wear: 0 };

/** `run` with its tile not explored yet. */
const unrevealed = (run) => ({
  ...run,
  tiles: run.tiles.map((tile) => ({ ...tile, revealed: false })),
});

test("„Odłup” names the hand first, then the ore, then the full backpack, and never waits for uses", () => {
  // decision: D-380 "„Odłup” names the hand first, „w ręku: nic” or „w ręku: tłuk”, then „tu nie leży ruda”, then „plecak pełny”."
  for (const [fields, reason] of [
    [{ piece: null, ore: 0, moss: 15 }, "w ręku: nic"],
    [{ piece: club, ore: 0, moss: 15 }, "w ręku: tłuk"],
    [{ ore: 0, moss: 15 }, "tu nie leży ruda"],
    [{ moss: 15 }, "plecak pełny"],
    [{ moss: 14, ore: 1, piece: pickaxe(29) }, null],
  ])
    assert.equal(actionRefusal(runWith(fields), CHIP), reason);
  assert.equal(
    actionRefusal(unrevealed(runWith()), CHIP),
    "tu nie leży ruda",
    "a tile not explored",
  );
});

test("„Rozłup” names the hand, the uses, the ore and the backpack in this order, and goes at 20 uses, two ores and two free places", () => {
  // decision: D-380 "„Rozłup” names the hand, then „za mało użyć: {n} z {m}”, then „tu nie leży ruda” or, at one ore, „za mało rudy”, then „plecak pełny” or, at one free place, „za mało miejsca w plecaku: 1 z 2”."
  for (const [fields, reason] of [
    [{ piece: null, ore: 0, moss: 15 }, "w ręku: nic"],
    [{ piece: club, ore: 0, moss: 15 }, "w ręku: tłuk"],
    [{ piece: pickaxe(20), ore: 1, moss: 15 }, "za mało użyć: 10 z 20"],
    [{ piece: pickaxe(11), ore: 0 }, "za mało użyć: 19 z 20"],
    [{ ore: 0, moss: 15 }, "tu nie leży ruda"],
    [{ ore: 1, moss: 15 }, "za mało rudy"],
    [{ moss: 15 }, "plecak pełny"],
    [{ moss: 14 }, "za mało miejsca w plecaku: 1 z 2"],
    [{ piece: pickaxe(10), ore: 2, moss: 13 }, null],
  ])
    assert.equal(
      actionRefusal(runWith({ ...fields, skills: SPLITTING }), SPLIT),
      reason,
    );
  assert.equal(actionRefusal(runWith(), SPLIT), "gałąź niewykupiona");
});

test("neither takes a pickaxe out of the backpack into an empty hand", () => {
  // decision: D-953 "It is held in the main hand and is no weapon (D-456), and neither extraction takes one from the backpack (D-457)."
  // decision: D-457 "„Odłup”, „Rozłup” and „Naostrz” take no pickaxe from the backpack either: with none in the main hand each is passed over, and a pickaxe comes into the hand only by „Załóż — Kilof” or on the screen Postać."
  const run = runWith({ piece: null, skills: SPLITTING });
  const { character } = run;
  const spare = {
    ...run,
    character: {
      ...character,
      backpack: { ...character.backpack, pickaxe: 1 },
      backpackPieces: [pickaxe()],
    },
  };
  for (const action of [CHIP, SPLIT]) {
    assert.equal(actionRefusal(spare, action), "w ręku: nic", action.kind);
    const after = stepMinute(endingNext(spare, action), forest, IDLE).run;
    assert.deepEqual(after.character, spare.character, action.kind);
  }
});

const ORE_LAID = {
  resources: [
    ...forest.resources,
    { id: "ore", density: 0.4, stock: 6, renewMinutes: 60 },
  ],
};

/** The reach of a character of `archetypeId` and `skills` in a map run of Las, less the items `unknown`. */
function reachFor(archetypeId, skills, unknown = []) {
  const state = newKnowingGame();
  const { understanding } = state;
  return reachOf({
    ...state,
    understanding: {
      ...understanding,
      items: understanding.items.filter((item) => !unknown.includes(item)),
    },
    team: { ...state.team, characters: [{ id: 1, archetypeId, skills }] },
    run: { mapId: "forest", character: { id: 1, skills } },
  });
}

test("a rule that extracts ore lies in the craftsman's repertoire once the ore is known, and names the ore before that", () => {
  const cases = [
    ["craftsman", SPLITTING, [], null, null],
    ["craftsman", {}, [], null, "gałąź niewykupiona"],
    [
      "craftsman",
      SPLITTING,
      ["ore"],
      "jeszcze nieodkryte: ruda",
      "jeszcze nieodkryte: ruda",
    ],
    ["elementalMage", {}, [], "robi to rzemieślnik", "robi to rzemieślnik"],
  ];
  for (const [archetype, skills, unknown, chip, split] of cases) {
    const reach = reachFor(archetype, skills, unknown);
    const reason = (action) =>
      outsideReason(
        reach,
        { id: 1, condition: ALWAYS, action },
        skills,
        "forest",
      );
    assert.equal(reason(CHIP), chip, `${archetype}: chip`);
    assert.equal(reason(SPLIT), split, `${archetype}: split`);
  }
});

// Catches a check that lets a saved or an edited program gather a material taken by extraction alone, or
// extract one that is gathered.
test("the check of a program takes ore for „Odłup” and „Rozłup” alone, and a gathered resource for „Zbierz” and „Obchód” alone", () => {
  // decision: D-953 "A material with the mark, the ore, is taken by extraction alone: it is a target of „Odłup — {rzecz}” and „Rozłup — {rzecz}” and no target of „Zbierz” or „Obchód”, while the actions and conditions that only seek or count what lies on a tile take it as any other material."
  withLaidMap("forest", ORE_LAID, () => {
    const check = (kind, resource) => () =>
      checkAction({ kind, resource }, allowedResources(null));
    for (const kind of ["chip", "split"]) {
      assert.deepEqual(check(kind, "ore")(), { kind, resource: "ore" });
      assert.throws(check(kind, "stick"), /stick is not a target/, kind);
      assert.throws(check(kind, undefined), kind);
    }
    for (const kind of ["gather", "patrol"]) {
      assert.deepEqual(check(kind, "stick")(), { kind, resource: "stick" });
      assert.throws(check(kind, "ore"), /ore is not a target/, kind);
    }
    assert.deepEqual(check("walkTo", "ore")(), {
      kind: "walkTo",
      resource: "ore",
    });
  });
});

// A whetstone is made of 2 ores. Catches a mark that reckons an extraction as a gathering: one that
// misses the second ore of „Bogata żyła” or of „Rozłup”, or adds the one of „Pełna garść”.
test("a making of 2 ores fed by an extraction below 1 ore is marked where the extraction brings one ore, and not where it brings two", () => {
  // decision: D-305 "The explanation names one reason, the first that holds of these three: the conditions of the rule and of its rule group can never hold together; one rule „Wędruj” above it, whose conditions hold whenever this rule's do, always wins, which is said of no rule that can start in combat; or the condition „Zapas co najmniej” or the action asks for more pieces of an item than the character has or can gather, every rule that gathers the item and can itself start stopping below that number by „Zapas poniżej”."
  const fullHand = {
    smallItemGathering: { practice: 0, ranks: { fullHand: 1 } },
  };
  const marked = {
    kind: "threshold",
    item: "ore",
    needed: 2,
    neededBy: "action",
    gatherer: 1,
    below: 1,
  };
  for (const [name, action, skills, expected] of [
    ["„Odłup”", CHIP, extracting(), marked],
    ["„Pełna garść”", CHIP, { ...fullHand, ...extracting() }, marked],
    ["„Bogata żyła”", CHIP, extracting({ richVein: 1 }), undefined],
    ["„Rozłup”", SPLIT, SPLITTING, undefined],
  ]) {
    const faults = ruleFaults({
      program: programFromRules(
        { condition: { kind: "itemBelow", item: "ore", value: 1 }, action },
        { condition: ALWAYS, action: { kind: "craft", item: "whetstone" } },
      ),
      reach: reachFor("craftsman", skills),
      skills,
      mapId: "forest",
      backpack: Object.fromEntries(Object.keys(ITEMS).map((item) => [item, 0])),
      gear: newGear(),
    });
    assert.deepEqual(faults[2], expected, name);
  }
});
