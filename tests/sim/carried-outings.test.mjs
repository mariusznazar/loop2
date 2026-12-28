// The reader of the outings of an old saved document (D-546): the manual run and the loops of a carried
// game are read as far as their data allow, a bad value takes only its own thing, and it throws for no value.
// decision: D-546 "An outing of a character that was itself lost gives its gear and its backpack to the chest and pays no practice, and an outing whose own data cannot be read gives what can be read of it and ends."
// invariant: saved-game-reader
import assert from "node:assert/strict";
import { test } from "node:test";
import { carriedOutings } from "../../dist/browser/sim/carried-outings.js";
import { carriedPrograms } from "../../dist/browser/sim/carried-programs.js";
import { carriedTeam } from "../../dist/browser/sim/carried-team.js";
import { gearSlots } from "../../dist/browser/sim/character.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { emptyProgram } from "../../dist/browser/sim/programs.js";
import { countedWeaponItems } from "../../dist/browser/sim/wear.js";

const NOW = 1_000_000;

const emptyGear = () =>
  Object.fromEntries(gearSlots().map((slot) => [slot, null]));

const noWear = () =>
  Object.fromEntries(countedWeaponItems().map((weapon) => [weapon, 0]));

const club = () => ({
  kind: "club",
  numbers: { damage: 4, blows: 10 },
  wear: 2,
});

/** The program of a document: an empty one, as the game holds it, read from JSON. */
const PROGRAM = JSON.parse(JSON.stringify(emptyProgram()));

/** A character of the team with every field valid. */
const character = (fields = {}) => ({
  id: 1,
  name: "Ola",
  archetypeId: "elementalMage",
  traits: { carryingCapacity: 10 },
  skills: { exploration: { practice: 3, ranks: {} } },
  generation: 1,
  gear: emptyGear(),
  gearPieces: emptyGear(),
  changedSlots: [],
  judgingResets: 0,
  wear: noWear(),
  completedMaps: [],
  ...fields,
});

/** The team as the team reader gives it, of `characters`. */
const readTeam = (characters = [character()]) =>
  carriedTeam(
    {
      characters,
      chest: { pieces: {} },
      chestPieces: [],
      resurrectionUsesSpent: 0,
      resurrectionNextReturnAtMs: null,
    },
    2,
    NOW,
  );

/** The programs as the program reader gives them: one program „Bojowy” under number 1. */
const readPrograms = (
  list = [{ id: 1, name: "Bojowy", kind: "map", program: PROGRAM }],
) => carriedPrograms(list, 2);

/** A manual run going on, of character 1 on the map „forest”, changed by `fields`. */
const run = (fields = {}) => ({
  mapId: "forest",
  character: {
    id: 1,
    gear: emptyGear(),
    gearPieces: emptyGear(),
    wear: noWear(),
    backpack: {},
    backpackPieces: [],
  },
  death: null,
  completion: null,
  deathSettlement: null,
  completionSettlement: null,
  practice: {},
  copy: { program: PROGRAM, programId: 1, deletedName: null, base: PROGRAM },
  ...fields,
});

/** A loop of character `key`: its run going on, its practice waiting, changed by `fields`. */
const loop = (fields = {}) => ({
  practice: {},
  run: run(),
  ...fields,
});

test("a run whose map is unknown still gives its backpack", () => {
  const outings = carriedOutings(
    run({
      mapId: "no-such-map",
      character: {
        ...run().character,
        backpack: { stone: 3 },
      },
    }),
    {},
    readTeam(),
    readPrograms(),
  );
  assert.equal(outings.run.backpack.counts.stone, 3);
  assert.equal(outings.run.characterId, 1);
});

test("a run going on gives its gear and pieces back on its listed character", () => {
  const gear = { ...emptyGear(), mainHand: "club" };
  const gearPieces = { ...emptyGear(), mainHand: club() };
  const outings = carriedOutings(
    run({ character: { ...run().character, gear, gearPieces } }),
    {},
    readTeam(),
    readPrograms(),
  );
  assert.equal(outings.run.end, null);
  assert.equal(outings.run.holding.onCharacter.gear.mainHand, "club");
  assert.equal(
    outings.run.holding.onCharacter.gearPieces.mainHand.kind,
    "club",
  );
  assert.equal(outings.run.holding.onCharacter.gearPieces.mainHand.wear, 2);
});

test("a death not settled is named as an end that is not settled", () => {
  const unsettled = carriedOutings(
    run({ death: { minute: 5, cause: "fall" } }),
    {},
    readTeam(),
    readPrograms(),
  );
  assert.deepEqual(unsettled.run.end, { kind: "death", settled: false });
  const settled = carriedOutings(
    run({
      death: { minute: 5, cause: "fall" },
      deathSettlement: { kind: "noPractice" },
    }),
    {},
    readTeam(),
    readPrograms(),
  );
  assert.deepEqual(settled.run.end, { kind: "death", settled: true });
});

test("a completion not settled is named as an end that is not settled", () => {
  const unsettled = carriedOutings(
    run({ completion: { minute: 5 } }),
    {},
    readTeam(),
    readPrograms(),
  );
  assert.deepEqual(unsettled.run.end, { kind: "completion", settled: false });
  const settled = carriedOutings(
    run({
      completion: { minute: 5 },
      completionSettlement: { kind: "resurrectionReady" },
    }),
    {},
    readTeam(),
    readPrograms(),
  );
  assert.deepEqual(settled.run.end, { kind: "completion", settled: true });
});

test("an outing of a character the team no longer lists gives its gear as a pile and no practice", () => {
  const gear = { ...emptyGear(), mainHand: "club" };
  const gearPieces = { ...emptyGear(), mainHand: club() };
  const outings = carriedOutings(
    null,
    {
      9: loop({
        practice: { exploration: 4 },
        run: run({
          character: {
            id: 9,
            gear,
            gearPieces,
            wear: noWear(),
            backpack: { stone: 2 },
            backpackPieces: [],
          },
        }),
      }),
    },
    readTeam(),
    readPrograms(),
  );
  const [lostLoop] = outings.loops;
  assert.equal(lostLoop.characterId, null);
  assert.equal(lostLoop.holding.onCharacter, null);
  assert.equal(lostLoop.holding.pile.counts.club, 1);
  assert.equal(lostLoop.holding.pile.pieces.length, 1);
  assert.equal(lostLoop.backpack.counts.stone, 2);
  assert.deepEqual(lostLoop.practice, {});
});

test("a loop's practice waiting and its run going on are summed, stopped at the largest safe integer", () => {
  const outings = carriedOutings(
    null,
    {
      1: loop({
        practice: { exploration: Number.MAX_SAFE_INTEGER },
        run: run({ practice: { exploration: 5 } }),
      }),
    },
    readTeam(),
    readPrograms(),
  );
  assert.equal(outings.loops[0].characterId, 1);
  assert.equal(outings.loops[0].practice.exploration, Number.MAX_SAFE_INTEGER);
});

test("a loop's run that ended adds none of its practice", () => {
  const outings = carriedOutings(
    null,
    {
      1: loop({
        practice: { exploration: 2 },
        run: run({
          death: { minute: 5, cause: "fall" },
          practice: { exploration: 5 },
        }),
      }),
    },
    readTeam(),
    readPrograms(),
  );
  assert.equal(outings.loops[0].practice.exploration, 2);
});

test("a loop key that is no canonical number names no character", () => {
  const outings = carriedOutings(
    null,
    { "01": loop(), "1.0": loop(), " 1": loop() },
    readTeam(),
    readPrograms(),
  );
  assert.equal(outings.loops.length, 3);
  for (const read of outings.loops) assert.equal(read.characterId, null);
});

test("a character number beyond the safe integers names no character", () => {
  const outings = carriedOutings(
    run({
      character: { ...run().character, id: 2 ** 60 },
    }),
    {},
    readTeam(),
    readPrograms(),
  );
  assert.equal(outings.run.characterId, null);
});

test("a negative count of the backpack is named as lost and gives no count", () => {
  const outings = carriedOutings(
    run({ character: { ...run().character, backpack: { stone: -1 } } }),
    {},
    readTeam(),
    readPrograms(),
  );
  assert.equal(outings.run.backpack.counts.stone, undefined);
  assert.equal(outings.lost.length, 1);
});

test("a negative practice count gives no practice", () => {
  const outings = carriedOutings(
    null,
    { 1: loop({ practice: { exploration: -3 } }) },
    readTeam(),
    readPrograms(),
  );
  assert.equal(outings.loops[0].practice.exploration, undefined);
});

test("a copy with a readable program takes its number and name from the list", () => {
  const outings = carriedOutings(run(), {}, readTeam(), readPrograms());
  assert.equal(outings.copy.program !== undefined, true);
  assert.equal(outings.copy.programId, 1);
  assert.equal(outings.copy.name, "Bojowy");
  assert.deepEqual(outings.lost, []);
});

test("an unreadable copy is named under the name it would have had", () => {
  // decision: D-546 "A copy that cannot be read is lost and named (D-96)."
  const outings = carriedOutings(
    run({
      copy: { program: "junk", programId: 1, deletedName: null, base: PROGRAM },
    }),
    {},
    readTeam(),
    readPrograms(),
  );
  assert.equal(outings.copy.program, undefined);
  assert.deepEqual(outings.lost, [
    { kind: "program", name: "Bojowy (z wyprawy)" },
  ]);
});

test("an unreadable base is left undefined so that the copy counts as a difference", () => {
  const outings = carriedOutings(
    run({
      copy: { program: PROGRAM, programId: 1, deletedName: null, base: "junk" },
    }),
    {},
    readTeam(),
    readPrograms(),
  );
  assert.equal(outings.copy.program !== undefined, true);
  assert.equal(outings.copy.base, undefined);
});

test("a copy whose program is gone keeps the name the program had when it was deleted", () => {
  const outings = carriedOutings(
    run({
      copy: {
        program: PROGRAM,
        programId: 7,
        deletedName: "Stary",
        base: PROGRAM,
      },
    }),
    {},
    readTeam(),
    readPrograms(),
  );
  assert.equal(outings.copy.programId, null);
  assert.equal(outings.copy.name, "Stary");
});

test("no value of the document makes the reader throw", () => {
  const values = [
    undefined,
    null,
    0,
    "x",
    [],
    {},
    { character: 1 },
    { copy: 1 },
    [null],
  ];
  for (const value of values) {
    assert.doesNotThrow(() =>
      carriedOutings(value, value, readTeam(), readPrograms()),
    );
    assert.doesNotThrow(() =>
      carriedOutings(
        run({ character: value }),
        { 1: value },
        readTeam(),
        readPrograms(),
      ),
    );
  }
});

/** A copy of `object` without the keys `keys`, so that they are absent rather than null. */
const without = (object, keys) => {
  const copy = { ...object };
  for (const key of keys) delete copy[key];
  return copy;
};

test("a run whose end keys are absent gives no gear back, as an end nobody can read", () => {
  const gear = { ...emptyGear(), mainHand: "club" };
  const outings = carriedOutings(
    without(
      run({
        character: {
          ...run().character,
          gear,
          gearPieces: { ...emptyGear(), mainHand: club() },
        },
      }),
      ["death", "completion"],
    ),
    {},
    readTeam(),
    readPrograms(),
  );
  assert.deepEqual(outings.run.end, { kind: "unreadable", settled: true });
});

test("a run whose end key is of another shape than null gives no gear back when the other key is absent", () => {
  const outings = carriedOutings(
    without(run({ death: null }), ["completion"]),
    {},
    readTeam(),
    readPrograms(),
  );
  assert.deepEqual(outings.run.end, { kind: "unreadable", settled: true });
});

test("a run going on with both end keys held as null still gives its gear back", () => {
  const outings = carriedOutings(run(), {}, readTeam(), readPrograms());
  assert.equal(outings.run.end, null);
});

test("the gear of an unknown item of a character the team no longer lists is named as lost", () => {
  const outings = carriedOutings(
    null,
    {
      9: loop({
        run: run({
          character: {
            id: 9,
            gear: { ...emptyGear(), mainHand: "nosuchitem" },
            gearPieces: emptyGear(),
            wear: noWear(),
            backpack: {},
            backpackPieces: [],
          },
        }),
      }),
    },
    readTeam(),
    readPrograms(),
  );
  assert.equal(outings.loops[0].characterId, null);
  assert.ok(outings.lost.some((entry) => entry.name === "nosuchitem"));
});

test("an outing whose end cannot be read names what it held as lost, gear and backpack alike", () => {
  const outings = carriedOutings(
    without(
      run({
        character: {
          ...run().character,
          gear: { ...emptyGear(), mainHand: "club" },
          gearPieces: { ...emptyGear(), mainHand: club() },
          backpack: { stone: 2 },
          backpackPieces: [],
        },
      }),
      ["death", "completion"],
    ),
    {},
    readTeam(),
    readPrograms(),
  );
  assert.deepEqual(outings.run.end, { kind: "unreadable", settled: true });
  const named = (item) =>
    outings.lost.filter((entry) => entry.name === ITEMS[item].name);
  assert.deepEqual(named("club"), [
    { kind: "item", name: ITEMS.club.name, of: "Ola", count: 1 },
  ]);
  assert.deepEqual(named("stone"), [
    { kind: "item", name: ITEMS.stone.name, of: "Ola", count: 2 },
  ]);
});

test("a run whose end cannot be read names as lost no gear its character still wears", () => {
  const gear = { ...emptyGear(), mainHand: "club" };
  const gearPieces = { ...emptyGear(), mainHand: club() };
  const outings = carriedOutings(
    without(run({ character: { ...run().character, gear, gearPieces } }), [
      "death",
      "completion",
    ]),
    {},
    readTeam([character({ gear, gearPieces })]),
    readPrograms(),
  );
  assert.deepEqual(outings.lost, []);
});
