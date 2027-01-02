// The reader of the team of an old saved document (D-206, D-545, D-549): a bad value takes only its
// own thing, numbers and resurrections are read as the rules of numbers give, and it throws for no value.
import assert from "node:assert/strict";
import { test } from "node:test";
import { carriedTeam } from "../../dist/browser/sim/carried-team.js";
import { gearSlots } from "../../dist/browser/sim/character.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import {
  CONDITIONS,
  CONNECTIVES,
} from "../../dist/browser/sim/data/conditions.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { GEAR_PLACES } from "../../dist/browser/sim/data/gear.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import { TRAITS } from "../../dist/browser/sim/data/traits.js";
import { countedWeaponItems } from "../../dist/browser/sim/wear.js";

const NOW = 1_000_000;
/** The real milliseconds one spent use of the resurrection takes to return: 240 minutes of the data. */
const RENEWAL = 240 * 60 * 1000;

const emptyGear = () =>
  Object.fromEntries(gearSlots().map((slot) => [slot, null]));

const noWear = () =>
  Object.fromEntries(countedWeaponItems().map((weapon) => [weapon, 0]));

/** A character of the document with every field valid, changed by `fields`. */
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

/** The team of a document with `characters` and the rest valid, changed by `fields`. */
const team = (characters, fields = {}) => ({
  characters,
  chest: { pieces: {} },
  chestPieces: [],
  resurrectionUsesSpent: 0,
  resurrectionNextReturnAtMs: null,
  ...fields,
});

const club = (numbers = { damage: 4, blows: 10 }, wear = 2) => ({
  kind: "club",
  numbers,
  wear,
});

/** Former names of made-up content beside today's data: an item of the document that became a known one. */
const FORMER = {
  today: {
    actions: ACTIONS,
    conditions: CONDITIONS,
    connectives: CONNECTIVES,
    gearPlaces: GEAR_PLACES,
    items: ITEMS,
    skills: SKILLS,
    branches: BRANCHES,
    maps: MAPS,
    creatures: CREATURES,
    archetypes: ARCHETYPES,
  },
  former: {
    actions: {},
    conditions: {},
    connectives: {},
    gearPlaces: {},
    items: {
      oldHide: { became: "bandage" },
      oldStick: { became: "stick" },
      oldBranch: { became: "stick" },
    },
    skills: { oldFlame: { became: "flameSpell" } },
    branches: { oldClean: { became: "cleanFlame" } },
    maps: {},
    creatures: {},
    archetypes: {},
  },
};

test("a character with one unreadable skill keeps everything else, and the skill is named with it", () => {
  // decision: D-548 "A carried character holds every skill its archetype teaches today, one its document lacks with practice 0, and a skill its archetype no longer teaches is lost and named (D-96)."
  const read = carriedTeam(
    team([
      character({
        skills: {
          exploration: { practice: 3, ranks: {} },
          flameSpell: { practice: 2, ranks: "unreadable" },
        },
      }),
    ]),
    2,
    NOW,
  );
  const [kept] = read.team.characters;
  assert.equal(read.team.characters.length, 1);
  assert.equal(kept.name, "Ola");
  assert.equal(kept.id, 1);
  assert.deepEqual(kept.skills.exploration, { practice: 3, ranks: {} });
  assert.deepEqual(read.lost, [
    { kind: "skill", name: "Rzucanie czaru Płomyk", of: "Ola" },
  ]);
});

test("a skill the archetype does not teach today is lost and named with its character", () => {
  // decision: D-548 "A carried character holds every skill its archetype teaches today, one its document lacks with practice 0, and a skill its archetype no longer teaches is lost and named (D-96)."
  const read = carriedTeam(
    team([
      character({
        archetypeId: "craftsman",
        skills: { flameSpell: { practice: 4, ranks: {} } },
      }),
    ]),
    2,
    NOW,
  );
  assert.equal(read.team.characters[0].skills.flameSpell, undefined);
  assert.deepEqual(read.lost, [
    { kind: "skill", name: "Rzucanie czaru Płomyk", of: "Ola" },
  ]);
});

test("a skill the document lacks comes with practice 0", () => {
  // decision: D-548 "A carried character holds every skill its archetype teaches today, one its document lacks with practice 0, and a skill its archetype no longer teaches is lost and named (D-96)."
  const read = carriedTeam(team([character({ skills: {} })]), 2, NOW);
  assert.deepEqual(read.team.characters[0].skills.flameSpell, {
    practice: 0,
    ranks: {},
  });
  assert.deepEqual(read.lost, []);
});

test("the gear of a lost character under a former identifier reaches the chest as today's item", () => {
  // decision: D-206 "A bad or unknown value takes with it only the thing it belongs to — a piece, a skill, a program — and not the character that holds it, and a character is lost only where the data lack its archetype, its gear then going to the chest."
  const read = carriedTeam(
    team([
      character({
        archetypeId: "druid",
        gear: { ...emptyGear(), pocket1: "oldHide" },
      }),
    ]),
    2,
    NOW,
    FORMER,
  );
  assert.deepEqual(read.pile.counts, { bandage: 1 });
  assert.deepEqual(read.lost, [{ kind: "character", name: "Ola" }]);
});

test("two keys of one skill keep the one under today's identifier and name the other as lost", () => {
  const read = carriedTeam(
    team([
      character({
        skills: {
          oldFlame: { practice: 1, ranks: {} },
          flameSpell: { practice: 2, ranks: {} },
        },
      }),
    ]),
    2,
    NOW,
    FORMER,
  );
  assert.deepEqual(read.team.characters[0].skills.flameSpell, {
    practice: 2,
    ranks: {},
  });
  assert.deepEqual(read.lost, [
    { kind: "skill", name: "Rzucanie czaru Płomyk", of: "Ola" },
  ]);
});

test("two keys of one branch keep the rank under today's identifier, whichever key comes first", () => {
  const ranks = (order) =>
    Object.fromEntries(order.map((key) => [key, key === "oldClean" ? 1 : 2]));
  const read = carriedTeam(
    team([
      character({
        skills: {
          flameSpell: { practice: 3, ranks: ranks(["oldClean", "cleanFlame"]) },
        },
      }),
      character({
        id: 2,
        name: "Ania",
        skills: {
          flameSpell: { practice: 3, ranks: ranks(["cleanFlame", "oldClean"]) },
        },
      }),
    ]),
    3,
    NOW,
    FORMER,
  );
  const [first, second] = read.team.characters;
  assert.deepEqual(first.skills.flameSpell, {
    practice: 3,
    ranks: { cleanFlame: 2 },
  });
  assert.deepEqual(second.skills.flameSpell, {
    practice: 3,
    ranks: { cleanFlame: 2 },
  });
  assert.deepEqual(read.lost, [
    { kind: "branch", name: "Czysty płomień", of: "Ola" },
    { kind: "branch", name: "Czysty płomień", of: "Ania" },
  ]);
});

test("the wear of a renamed weapon is kept, of two keys of one weapon that under today's identifier, else the first", () => {
  // decision: D-549 "Where two keys of the wear of a character stand for one weapon counted in pieces, the one under today's identifier stays, else the first of them in the document."
  const wears = [
    { oldStick: 3 },
    { oldStick: 3, stick: 1 },
    { stick: 1, oldStick: 3 },
    { oldBranch: 2, oldStick: 3 },
    // A stick breaks at its blow 8: the count is carried as it stands (D-386).
    { oldStick: 9 },
  ];
  const read = carriedTeam(
    team(wears.map((wear, at) => character({ id: at + 1, wear }))),
    wears.length + 1,
    NOW,
    FORMER,
  );
  assert.deepEqual(
    read.team.characters.map(({ wear }) => wear.stick),
    [3, 1, 1, 2, 9],
  );
  assert.deepEqual(read.lost, []);
});

test("an unreadable name becomes the word of the archetype", () => {
  const read = carriedTeam(team([character({ name: 7 })]), 2, NOW);
  assert.equal(read.team.characters[0].name, "mag");
});

test("the carrying capacity a character keeps is its own where readable, else the data's for a new character", () => {
  const read = carriedTeam(
    team([
      character({ id: 1, name: "A", traits: { carryingCapacity: 7 } }),
      character({ id: 2, name: "B", traits: { carryingCapacity: "x" } }),
    ]),
    3,
    NOW,
  );
  const [kept, unreadable] = read.team.characters;
  assert.equal(kept.traits.carryingCapacity, 7);
  assert.equal(unreadable.traits.carryingCapacity, TRAITS.carryingCapacity);
});

test("an unreadable generation becomes 1", () => {
  const read = carriedTeam(team([character({ generation: "two" })]), 2, NOW);
  assert.equal(read.team.characters[0].generation, 1);
});

test("an unreadable or repeated number becomes the next free one, and the counter is one above the numbers in use", () => {
  const read = carriedTeam(
    team([
      character({ id: 3, name: "A" }),
      character({ id: 3, name: "B" }),
      character({ id: "x", name: "C" }),
    ]),
    2,
    NOW,
  );
  assert.deepEqual(
    read.team.characters.map((kept) => [kept.name, kept.id]),
    [
      ["A", 3],
      ["B", 4],
      ["C", 5],
    ],
  );
  assert.equal(read.nextCharacterId, 6);
  assert.deepEqual([...read.documentNumbers], [3]);
});

test("a number above 2^52 that hands out the next one counts as unreadable", () => {
  const read = carriedTeam(team([character({ id: 2 ** 52 + 1 })]), 1, NOW);
  assert.equal(read.team.characters[0].id, 1);
  assert.equal(read.nextCharacterId, 2);
});

test("a character of an archetype the game lacks is lost, named, and its gear goes to the pile", () => {
  const read = carriedTeam(
    team([
      character({
        archetypeId: "removedArchetype",
        gear: { ...emptyGear(), mainHand: "bandage" },
        gearPieces: { ...emptyGear(), pocket1: club() },
      }),
    ]),
    2,
    NOW,
  );
  assert.deepEqual(read.team.characters, []);
  assert.deepEqual(read.lost, [{ kind: "character", name: "Ola" }]);
  assert.deepEqual(read.pile.counts, { bandage: 1 });
  assert.deepEqual(read.pile.pieces, [club()]);
});

test("a gear item in a slot it does not fit goes to the pile; a piece kept in its slot stays there", () => {
  const kept = club({ damage: 5, blows: 9 }, 0);
  const read = carriedTeam(
    team([
      character({
        gear: { ...emptyGear(), mainHand: "club", pocket1: "bandage" },
        gearPieces: { ...emptyGear(), mainHand: kept },
      }),
      character({
        id: 2,
        name: "Ania",
        gear: { ...emptyGear(), mainHand: "bandage" },
      }),
    ]),
    3,
    NOW,
  );
  const [first, second] = read.team.characters;
  assert.equal(first.gear.mainHand, "club");
  assert.deepEqual(first.gearPieces.mainHand, kept);
  assert.equal(first.gear.pocket1, "bandage");
  assert.equal(second.gear.mainHand, null);
  assert.deepEqual(read.pile.counts, { bandage: 1 });
  assert.deepEqual(read.lost, []);
});

test("a slot whose piece is of another kind than its item loses the item, named, and keeps the piece for the chest", () => {
  // decision: D-206 "A bad or unknown value takes with it only the thing it belongs to — a piece, a skill, a program — and not the character that holds it"
  const flint = (wear) => ({
    kind: "flint",
    numbers: { shortening: 0, uses: 18 },
    wear,
  });
  // A club fits the hand and does not fit the head; neither slot has a piece of a club.
  for (const slot of ["mainHand", "head"]) {
    const read = carriedTeam(
      team([
        character({
          gear: { ...emptyGear(), [slot]: "club" },
          gearPieces: { ...emptyGear(), [slot]: flint(6) },
        }),
      ]),
      2,
      NOW,
    );
    const [kept] = read.team.characters;
    assert.equal(kept.gear[slot], null, slot);
    assert.equal(kept.gearPieces[slot], null, slot);
    assert.deepEqual(read.pile.pieces, [flint(6)], slot);
    assert.deepEqual(read.pile.counts, {}, slot);
    assert.deepEqual(
      read.lost,
      [{ kind: "item", name: "tłuk", of: "Ola" }],
      slot,
    );
  }
});

test("gear in a slot the data no longer has goes to the pile under the item's name, its piece with it", () => {
  const read = carriedTeam(
    team([
      character({
        gear: { ...emptyGear(), oldPocket: "bandage", oldHand: "club" },
        gearPieces: { ...emptyGear(), oldHand: club() },
      }),
    ]),
    2,
    NOW,
  );
  const [kept] = read.team.characters;
  assert.equal(Object.hasOwn(kept.gear, "oldPocket"), false);
  assert.equal(Object.hasOwn(kept.gear, "oldHand"), false);
  assert.deepEqual(read.pile.counts, { bandage: 1 });
  assert.deepEqual(read.pile.pieces, [club()]);
  assert.deepEqual(read.lost, []);
});

test("a lost character's gear in a slot the data no longer has goes to the pile too", () => {
  const read = carriedTeam(
    team([
      character({
        archetypeId: "removedArchetype",
        gear: { ...emptyGear(), oldPocket: "bandage" },
      }),
    ]),
    2,
    NOW,
  );
  assert.deepEqual(read.pile.counts, { bandage: 1 });
  assert.deepEqual(read.lost, [{ kind: "character", name: "Ola" }]);
});

test("a piece with unreadable numbers in the chest is lost and named, and the kind's count follows the readable pieces", () => {
  const read = carriedTeam(
    team([], {
      chest: { pieces: { club: 2 } },
      chestPieces: [club({ damage: "x", blows: 10 }), club()],
    }),
    2,
    NOW,
  );
  assert.deepEqual(read.team.chestPieces, [club()]);
  assert.deepEqual(read.team.chest.pieces, { club: 1 });
  assert.deepEqual(read.lost, [{ kind: "item", name: "tłuk" }]);
});

test("counts of an item under two identifiers add up, and an unknown item is lost and named", () => {
  const read = carriedTeam(
    team([], {
      chest: { pieces: { oldHide: 1, bandage: 2, ghost: 4, spirit: 0 } },
    }),
    2,
    NOW,
    FORMER,
  );
  assert.deepEqual(read.team.chest.pieces, { bandage: 3 });
  assert.deepEqual(read.lost, [{ kind: "item", name: "ghost", count: 4 }]);
});

test("a completed map that is gone is lost and named; a map kept once", () => {
  const read = carriedTeam(
    team([character({ completedMaps: ["forest", "forest", "vanishedMap"] })]),
    2,
    NOW,
  );
  assert.deepEqual(read.team.characters[0].completedMaps, ["forest"]);
  assert.deepEqual(read.lost, [
    { kind: "map", name: "vanishedMap", of: "Ola" },
  ]);
});

test("spent resurrections are cut to the data's number, and an unreadable moment starts the clock anew", () => {
  const cut = carriedTeam(
    team([], { resurrectionUsesSpent: 5, resurrectionNextReturnAtMs: 123 }),
    2,
    NOW,
  );
  assert.equal(cut.team.resurrectionUsesSpent, 3);
  assert.equal(cut.team.resurrectionNextReturnAtMs, 123);

  const anew = carriedTeam(
    team([], { resurrectionUsesSpent: 2, resurrectionNextReturnAtMs: "soon" }),
    2,
    NOW,
  );
  assert.equal(anew.team.resurrectionNextReturnAtMs, NOW + RENEWAL);

  const unsafe = carriedTeam(
    team([], {
      resurrectionUsesSpent: 1,
      resurrectionNextReturnAtMs: Number.MAX_SAFE_INTEGER - 100,
    }),
    2,
    NOW,
  );
  assert.equal(unsafe.team.resurrectionNextReturnAtMs, NOW + RENEWAL);

  const none = carriedTeam(
    team([], { resurrectionUsesSpent: 0, resurrectionNextReturnAtMs: 5 }),
    2,
    NOW,
  );
  assert.equal(none.team.resurrectionNextReturnAtMs, null);
});

test("a team that is no team of a document is read as a new game's, and the part is named", () => {
  const read = carriedTeam("no team", 7, NOW);
  assert.deepEqual(read.team.characters, []);
  assert.deepEqual(read.unread, ["team"]);
  assert.equal(read.nextCharacterId, 7);
});

test("an unreadable chest is read as a new game's chest and named", () => {
  const read = carriedTeam(team([], { chest: "chest" }), 2, NOW);
  assert.deepEqual(read.team.chest, { pieces: {} });
  assert.deepEqual(read.unread, ["chest"]);
});

test("a record the document lacks or that cannot be read is 0, and „Najdalej” is raised to „Najdalej z powrotem”", () => {
  // decision: D-1531 "Both records stay with the character when its saved game state is carried to a new version"
  const records = [
    {},
    { farthest: 12, farthestReturn: 7 },
    { farthest: "x", farthestReturn: -1 },
    { farthest: 4, farthestReturn: 9 },
    { farthestReturn: 5 },
    { farthest: 6, farthestReturn: 2.5 },
  ];
  const read = carriedTeam(
    team(records.map((held, at) => character({ id: at + 1, ...held }))),
    records.length + 1,
    NOW,
  );
  assert.deepEqual(
    read.team.characters.map((kept) => [kept.farthest, kept.farthestReturn]),
    [
      [0, 0],
      [12, 7],
      [0, 0],
      [9, 9],
      [5, 5],
      [6, 0],
    ],
  );
  assert.deepEqual(read.lost, []);
});

test("it throws for no value of a document, and gives a team for each", () => {
  // invariant: saved-game-reader
  const values = [
    null,
    undefined,
    0,
    Number.NaN,
    -1,
    1.5,
    "text",
    true,
    [],
    [null],
    {},
    Object.create(null),
    new Map(),
    JSON.parse('{"__proto__": 1, "characters": []}'),
    Object.defineProperty({}, "characters", {
      enumerable: true,
      get() {
        throw new Error("a getter is not read");
      },
    }),
  ];
  for (const value of values) {
    assert.doesNotThrow(() => carriedTeam(value, value, NOW));
    assert.doesNotThrow(() => carriedTeam(team([value]), value, NOW));
    assert.doesNotThrow(() =>
      carriedTeam(team([character({ skills: value, gear: value })]), 2, NOW),
    );
    assert.doesNotThrow(() =>
      carriedTeam(team([], { chest: value, chestPieces: value }), 2, NOW),
    );
  }
});

test("the gear of an unknown item of a lost character is named as lost, of that character", () => {
  const read = carriedTeam(
    team([
      character({
        name: "Ola",
        archetypeId: "noSuchArchetype",
        gear: { ...emptyGear(), mainHand: "nosuchitem" },
      }),
    ]),
    2,
    NOW,
  );
  assert.deepEqual(read.lost, [
    { kind: "character", name: "Ola" },
    { kind: "item", name: "nosuchitem", of: "Ola" },
  ]);
  assert.equal(read.team.characters.length, 0);
});

test("skills and completed maps that cannot be read at all are named, each skill taught by its own name", () => {
  const read = carriedTeam(
    team([
      character({ archetypeId: "craftsman", skills: 5, completedMaps: 5 }),
    ]),
    2,
    NOW,
  );
  const [kept] = read.team.characters;
  assert.deepEqual(kept.skills.exploration, { practice: 0, ranks: {} });
  assert.deepEqual(
    read.lost.filter((lost) => lost.kind === "skill").map((lost) => lost.name),
    ARCHETYPES.craftsman.predispositions.map((id) => SKILLS[id].name),
  );
  assert.deepEqual(
    read.lost.filter((lost) => lost.kind === "map"),
    [{ kind: "map", name: "nieczytelna mapa", of: "Ola" }],
  );
});

test("a gone item kept piece by piece is named once for its count and its piece, in the chest and in a slot", () => {
  const ghost = { kind: "ghost", numbers: {}, wear: 0 };
  const read = carriedTeam(
    team(
      [
        character({
          gear: { ...emptyGear(), mainHand: "ghost" },
          gearPieces: { ...emptyGear(), mainHand: ghost },
        }),
      ],
      { chest: { pieces: { ghost: 1 } }, chestPieces: [ghost] },
    ),
    2,
    NOW,
  );
  assert.deepEqual(read.lost, [
    { kind: "item", name: "ghost", of: "Ola" },
    { kind: "item", name: "ghost" },
  ]);
});

test("pieces the chest counts and its list of pieces lacks are named with their count", () => {
  const read = carriedTeam(
    team([], { chest: { pieces: { club: 3 } }, chestPieces: [club()] }),
    2,
    NOW,
  );
  assert.deepEqual(read.team.chest.pieces, { club: 1 });
  assert.deepEqual(read.lost, [{ kind: "item", name: "tłuk", count: 2 }]);
});

test("a lost character with no readable name and no readable archetype is named as a character", () => {
  const read = carriedTeam(
    team([character({ name: 7, archetypeId: 7 })]),
    2,
    NOW,
  );
  assert.deepEqual(
    read.lost.map(({ kind, name }) => [kind, name]),
    [["character", "bez czytelnej nazwy"]],
  );
});

test("a gear item the game lacks is named as lost", () => {
  const read = carriedTeam(
    team([character({ gear: { ...emptyGear(), mainHand: "oldSword" } })]),
    2,
    NOW,
  );
  assert.deepEqual(
    read.lost.map(({ kind, name }) => [kind, name]),
    [["item", "oldSword"]],
  );
  assert.equal(read.team.characters[0].gear.mainHand, null);
});

test("a count of spent resurrections nobody can read is named as an unread part", () => {
  const read = carriedTeam(
    team([character()], { resurrectionUsesSpent: "one" }),
    2,
    NOW,
  );
  assert.ok(read.unread.includes("resurrection"));
});
