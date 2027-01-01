// The carried versions: one full document each of versions 24 to 56 carried into a new game,
// what stayed of each and what was named as lost, the identifiers of the version 24 document found in
// today's data, and the numbers at their edge and the former names made up beside it (D-206, D-213,
// D-549). The documents of versions 24 to 29 stand in `carried-documents.mjs`, and those of
// versions 30 to 53, 55 and 56 in `carried-document-30.mjs`, `carried-document-31.mjs`,
// `carried-document-32.mjs`, `carried-document-33.mjs`, `carried-document-34.mjs`,
// `carried-document-35.mjs`, `carried-document-36.mjs`, `carried-document-37.mjs`,
// `carried-document-38.mjs`, `carried-document-39.mjs`, `carried-document-40.mjs`,
// `carried-document-41.mjs`, `carried-document-42.mjs`, `carried-document-43.mjs`,
// `carried-document-44.mjs`, `carried-document-45.mjs`, `carried-document-46.mjs`,
// `carried-document-47.mjs`, `carried-document-48.mjs`, `carried-document-49.mjs`,
// `carried-document-50.mjs`, `carried-document-51.mjs`, `carried-document-52.mjs` and
// `carried-document-53.mjs`, `carried-document-55.mjs` and `carried-document-56.mjs`.
// invariant: save-version
// invariant: saved-game-reader
import assert from "node:assert/strict";
import { test } from "node:test";
import { campCharacterOf } from "../../dist/browser/sim/camp-state.js";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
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
import { formerIdentifier } from "../../dist/browser/sim/former-names-lookup.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { skillProgress } from "../../dist/browser/sim/skills.js";
import {
  DOCUMENT_OF_24,
  DOCUMENT_OF_25,
  DOCUMENT_OF_26,
  DOCUMENT_OF_27,
  DOCUMENT_OF_28,
  DOCUMENT_OF_29,
} from "./carried-documents.mjs";
import { DOCUMENT } from "./saved-game-fixture.mjs";
import { DOCUMENT_OF_41 } from "./carried-document-41.mjs";
import { DOCUMENT_OF_42 } from "./carried-document-42.mjs";
import { DOCUMENT_OF_43 } from "./carried-document-43.mjs";
import { DOCUMENT_OF_44 } from "./carried-document-44.mjs";
import { DOCUMENT_OF_45 } from "./carried-document-45.mjs";
import { DOCUMENT_OF_46 } from "./carried-document-46.mjs";
import { DOCUMENT_OF_47 } from "./carried-document-47.mjs";
import { DOCUMENT_OF_48 } from "./carried-document-48.mjs";
import { DOCUMENT_OF_49 } from "./carried-document-49.mjs";
import { DOCUMENT_OF_50 } from "./carried-document-50.mjs";
import { DOCUMENT_OF_51 } from "./carried-document-51.mjs";
import { DOCUMENT_OF_52 } from "./carried-document-52.mjs";
import { DOCUMENT_OF_53 } from "./carried-document-53.mjs";
import { DOCUMENT_OF_55 } from "./carried-document-55.mjs";
import { DOCUMENT_OF_56 } from "./carried-document-56.mjs";
import { DOCUMENT_OF_30 } from "./carried-document-30.mjs";
import { DOCUMENT_OF_31 } from "./carried-document-31.mjs";
import { DOCUMENT_OF_32 } from "./carried-document-32.mjs";
import { DOCUMENT_OF_33 } from "./carried-document-33.mjs";
import { DOCUMENT_OF_34 } from "./carried-document-34.mjs";
import { DOCUMENT_OF_35 } from "./carried-document-35.mjs";
import { DOCUMENT_OF_36 } from "./carried-document-36.mjs";
import { DOCUMENT_OF_37 } from "./carried-document-37.mjs";
import { DOCUMENT_OF_38 } from "./carried-document-38.mjs";
import { DOCUMENT_OF_39 } from "./carried-document-39.mjs";
import { DOCUMENT_OF_40 } from "./carried-document-40.mjs";

/** The real moment of the carrying, after the save of every document here. */
const NOW = 1_760_000_100_000;
const MAX = Number.MAX_SAFE_INTEGER;

/** The data of today as a former-name source with no former names, which the tables start as. */
const TODAY = {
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
};

/** The practice of simple tools that Ala alone had of the three mages of each carried document. */
const ALA_LOSES = [
  {
    kind: "skill",
    name: "Wytwarzanie prostych narzędzi",
    of: "Ala",
    count: 1,
  },
];

const NO_FORMER_NAMES = Object.fromEntries(
  Object.keys(TODAY).map((catalogue) => [catalogue, {}]),
);

/**
 * The tree of Ala that each document of these versions holds with a branch since taken out of the data:
 * „Zwinny odskok” of the dodging in version 31, „Kop w łapę” of the kicking from version 32 on (D-545).
 */
const emptiedTreesOf = (version) => {
  const trees = [];
  const emptied = (skill, skillName) =>
    trees.push({ characterId: 1, characterName: "Ala", skill, skillName });
  if (version === 31) emptied("dodging", "Unik przed ciosem");
  if (version >= 32) emptied("kicking", "Kopanie");
  return trees;
};

/** Former names made up beside today's data: `rows` name the identifiers gone, by catalogue. */
const formerly = (rows) => ({
  today: TODAY,
  former: { ...NO_FORMER_NAMES, ...rows },
});

/** The breastplate and the iron pickaxe in the chest of the documents from version 39 on. */
const FURNACE_THINGS = [
  {
    kind: "breastplate",
    numbers: { reduction: 3, insulation: 12, blows: 43 },
    wear: 7,
  },
  { kind: "ironPickaxe", numbers: { uses: 54 }, wear: 5 },
];

/** A deep copy of `document` with `change` applied to its game, the version kept as it is. */
function edited(document, change) {
  const copy = structuredClone(document);
  change(copy.game, copy);
  return copy;
}

/** What the carrying of `document` gives, which must be a carried game the strict load accepts. */
function carried(document, source) {
  const answer = carriedSave(document, NOW, source);
  assert.equal(answer.kind, "carried");
  const loaded = loadSavedGame(savedGame(answer.state));
  assert.equal(loaded.ok, true, loaded.ok ? "" : loaded.reason);
  return answer;
}

/** The names of the programs of a carried game, in their order. */
const programNames = (state) => state.programs.map((program) => program.name);

/** The names of the characters of a carried game, in their order. */
const characterNames = (state) =>
  state.team.characters.map((character) => character.name);

/** The ways a version 24 or 25 document keeps its game, which both share (the first case, D-206). */
function assertKeptWhole(answer) {
  assert.equal(answer.report.rescued, false);
  assert.equal(answer.report.outingEnded, true);
  assert.deepEqual(answer.report.lost, ALA_LOSES);
  assert.deepEqual(answer.report.emptiedTrees, []);
  assert.deepEqual(answer.report.programsWithGone, []);
  assert.deepEqual(answer.report.programsPassedOver, []);
  assert.deepEqual(characterNames(answer.state), ["Ala", "Ola", "Ewa"]);
  assert.deepEqual(
    answer.state.team.characters.map((character) => character.id),
    [1, 2, 3],
  );
  assert.deepEqual(programNames(answer.state), [
    "Program",
    "Las nocą",
    "Trzy czasowniki",
    "Program 2 (z wyprawy)",
  ]);
  assert.equal(answer.report.keptProgram, "Program 2 (z wyprawy)");
}

test("the document of version 32 is carried, and the strict load refuses it as of another version", () => {
  // invariant: save-version
  // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
  assert.deepEqual(loadSavedGame(structuredClone(DOCUMENT_OF_32)), {
    ok: false,
    reason: "version",
  });
  assert.equal(carried(DOCUMENT_OF_32).report.rescued, false);
});

test("the document of version 33 is carried, and the strict load refuses it as of another version", () => {
  // invariant: save-version
  // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
  assert.deepEqual(loadSavedGame(structuredClone(DOCUMENT_OF_33)), {
    ok: false,
    reason: "version",
  });
  assert.equal(carried(DOCUMENT_OF_33).report.rescued, false);
});

test("the document of version 34 is carried with every program a map program, and the strict load refuses it as of another version", () => {
  // invariant: save-version
  // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
  // decision: D-206 "In a saved game state from before the kinds of programs (D-991) every program is a map program, and the program picked for a character, or else the one it used last, is the map program assigned to it, and where no map program can be kept the game adds one empty one"
  // decision: D-546 "Where the copy of the closed manual map run holds unsaved changes by the game's own measure (D-171, D-168), the game keeps it as a new program at the end of the list, named as D-169 gives, at the content revision 0; its program stays untouched, it is assigned to no character"
  assert.deepEqual(loadSavedGame(structuredClone(DOCUMENT_OF_34)), {
    ok: false,
    reason: "version",
  });
  const { state, report } = carried(DOCUMENT_OF_34);
  assert.equal(report.rescued, false);
  assert.deepEqual(
    state.programs.map(({ name, kind }) => [name, kind]),
    [
      ["Program", "map"],
      ["Las nocą", "map"],
      ["Trzy czasowniki", "map"],
      ["Program 2 (z wyprawy)", "map"],
    ],
  );
  // Character 2 had program 3 picked; character 1 used last a program deleted since.
  assert.deepEqual(state.mapPrograms, { 2: 3 });
  assert.deepEqual(state.campPrograms, {});
});

test("the program picked for a character stands before the one it used last, which stands where no pick was", () => {
  // decision: D-206 "In a saved game state from before the kinds of programs (D-991) every program is a map program, and the program picked for a character, or else the one it used last, is the map program assigned to it, and where no map program can be kept the game adds one empty one"
  const document = edited(DOCUMENT_OF_34, (game) => {
    game.pickedPrograms = { 2: 3 };
    game.lastUsedPrograms = { 1: 4, 2: 1 };
  });
  assert.deepEqual(carried(document).state.mapPrograms, { 1: 4, 2: 3 });
});

for (const document of [DOCUMENT_OF_35, DOCUMENT_OF_36])
  test(`the document of version ${document.version} is carried with each program of its kind and both assignments, its campfire of the camp extinguished and every character full, and the strict load refuses it as of another version`, () => {
    // invariant: save-version
    // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
    assert.deepEqual(loadSavedGame(structuredClone(document)), {
      ok: false,
      reason: "version",
    });
    const { state, report } = carried(document);
    assert.equal(report.rescued, false);
    assert.deepEqual(
      state.programs
        .filter(({ kind }) => kind === "camp")
        .map(({ name }) => name),
      ["Obóz"],
    );
    // Character 1 was assigned a program deleted since, which is not carried.
    assert.deepEqual(state.mapPrograms, { 2: 3 });
    assert.deepEqual(state.campPrograms, { 2: 5 });
    assert.equal(state.camp.campfireMinutes, 0);
    assert.deepEqual(characterNames(state), ["Ala", "Ola", "Ewa"]);
    for (const { id } of state.team.characters) {
      const { satiety, natureEnergy } = campCharacterOf(state, id);
      assert.deepEqual([satiety, natureEnergy], [100, 100], `character ${id}`);
    }
  });

test("the document of version 37 is carried with its camp and nothing lost, no lantern in it, and the strict load refuses it as of another version", () => {
  // invariant: save-version
  // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
  // decision: D-206 "Carried are the characters with their gear, practice, branches and completed maps, the chest, the spent uses of the resurrection, the Understanding, the opened maps, the programs with their kinds and trip plans, the programs assigned to the characters, the hints shown, the archetypes that left a tool (D-541), the pace, the counters of numbers and, of the camp, the minutes its campfire still burns, how many pieces of each item it leaves in the chest and the satiety and nature energy of each character"
  assert.deepEqual(loadSavedGame(structuredClone(DOCUMENT_OF_37)), {
    ok: false,
    reason: "version",
  });
  const { state, report } = carried(DOCUMENT_OF_37);
  assert.equal(report.rescued, false);
  assert.deepEqual(report.lost, []);
  assert.equal(state.camp.campfireMinutes, 95);
  assert.deepEqual(state.camp.leaveAtLeast, { stick: 3 });
  assert.deepEqual(
    [1, 2, 3].map((id) => {
      const { satiety, natureEnergy } = campCharacterOf(state, id);
      return [satiety, natureEnergy];
    }),
    [
      [41.5, 30],
      [0, 55],
      [80, 0],
    ],
  );
  assert.equal(state.team.chest.pieces.lantern ?? 0, 0);
  assert.equal(
    state.team.chestPieces.some(({ kind }) => kind === "lantern"),
    false,
  );
});

test("the document of version 38 is carried with its camp, its lantern and nothing lost, every program with „Wchodź z tym, co jest”, and the strict load refuses it as of another version", () => {
  // invariant: save-version
  // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
  // decision: D-206 "Carried are the characters with their gear, practice, branches and completed maps, the chest, the spent uses of the resurrection, the Understanding, the opened maps, the programs with their kinds and trip plans"
  assert.deepEqual(loadSavedGame(structuredClone(DOCUMENT_OF_38)), {
    ok: false,
    reason: "version",
  });
  const { state, report } = carried(DOCUMENT_OF_38);
  assert.equal(report.rescued, false);
  assert.deepEqual(report.lost, []);
  assert.equal(state.camp.campfireMinutes, 95);
  assert.deepEqual(state.camp.leaveAtLeast, { stick: 3 });
  assert.equal(state.team.chest.pieces.lantern, 2);
  assert.ok(state.programs.length > 0, "precondition: programs carried");
  for (const { name, program } of state.programs)
    assert.equal(program.tripPlan.waitForAll, undefined, name);
});

test("the document of version 39 is carried with its breastplate, its iron pickaxe and nothing lost, every program with „Wchodź z tym, co jest”, and the strict load refuses it as of another version", () => {
  // invariant: save-version
  // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
  // decision: D-206 "Carried are the characters with their gear, practice, branches and completed maps, the chest, the spent uses of the resurrection, the Understanding, the opened maps, the programs with their kinds and trip plans"
  assert.deepEqual(loadSavedGame(structuredClone(DOCUMENT_OF_39)), {
    ok: false,
    reason: "version",
  });
  const { state, report } = carried(DOCUMENT_OF_39);
  assert.equal(report.rescued, false);
  assert.deepEqual(report.lost, []);
  assert.equal(state.team.chest.pieces.breastplate, 1);
  assert.equal(state.team.chest.pieces.ironPickaxe, 1);
  assert.ok(state.programs.length > 0, "precondition: programs carried");
  for (const { name, program } of state.programs)
    assert.equal(program.tripPlan.waitForAll, undefined, name);
});

test("the document of version 39 is carried with its camp and nothing lost, its camp's embers and dish left at none, and the strict load refuses it as of another version", () => {
  // invariant: save-version
  // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
  assert.deepEqual(loadSavedGame(structuredClone(DOCUMENT_OF_39)), {
    ok: false,
    reason: "version",
  });
  const { state, report } = carried(DOCUMENT_OF_39);
  assert.equal(report.rescued, false);
  assert.deepEqual(report.lost, []);
  assert.equal(state.camp.campfireMinutes, 95);
  assert.deepEqual(state.camp.leaveAtLeast, { stick: 3 });
  // The embers of the camp and the working dish of each character are passed over: version 39 holds none.
  assert.equal(state.camp.emberMinutesLeft, 0);
  assert.equal(state.camp.embersUsed, false);
  for (const { id } of state.team.characters)
    assert.equal(campCharacterOf(state, id).dish, null, `character ${id}`);
});

test("the document of version 40 is carried with its camp, its switch „Czekaj na komplet” and nothing lost, its camp's embers and dish left at none, and the strict load refuses it as of another version", () => {
  // invariant: save-version
  // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
  assert.deepEqual(loadSavedGame(structuredClone(DOCUMENT_OF_40)), {
    ok: false,
    reason: "version",
  });
  const { state, report } = carried(DOCUMENT_OF_40);
  assert.equal(report.rescued, false);
  assert.deepEqual(report.lost, []);
  assert.equal(state.camp.campfireMinutes, 95);
  assert.deepEqual(state.camp.leaveAtLeast, { stick: 3 });
  assert.ok(
    state.programs.some(({ program }) => program.tripPlan.waitForAll),
    "a program keeps the switch",
  );
  // Version 40 holds no embers of the camp and no working dish.
  assert.equal(state.camp.emberMinutesLeft, 0);
  assert.equal(state.camp.embersUsed, false);
  for (const { id } of state.team.characters)
    assert.equal(campCharacterOf(state, id).dish, null, `character ${id}`);
});

test("the sword, the furnace and its actions of a version 36 document stay after the carrying", () => {
  // decision: D-206 "Carried are the characters with their gear, practice, branches and completed maps, the chest"
  const document = edited(DOCUMENT_OF_36, (game) => {
    game.understanding.items.push("furnace", "sword");
    game.understanding.actions.push("lightFurnace");
    game.team.chest.pieces.ore = 6;
    game.programs[0].program.groups[0].rules[0].action = {
      kind: "craft",
      item: "sword",
    };
  });
  const { state, report } = carried(document);
  assert.deepEqual(report.lost, carried(DOCUMENT_OF_36).report.lost);
  for (const item of ["furnace", "sword"])
    assert.ok(state.understanding.items.includes(item), item);
  assert.ok(state.understanding.actions.includes("lightFurnace"));
  assert.equal(state.team.chest.pieces.ore, 6);
  assert.deepEqual(state.programs[0].program.groups[0].rules[0].action, {
    kind: "craft",
    item: "sword",
  });
});

test("the document of version 24 keeps its characters and its programs, and names the lost skill of Ala alone", () => {
  assertKeptWhole(carried(DOCUMENT_OF_24));
});

test("the document of version 25 keeps its characters and its programs, and names the lost skill of Ala alone", () => {
  assertKeptWhole(carried(DOCUMENT_OF_25));
});

test("the document of version 26 keeps its characters and its programs, and names the lost skill of Ala alone", () => {
  // decision: D-563 "A game carried (D-206) from a version whose data hold „Wytwarzanie prostych narzędzi” loses the practice of that character skill and the branches bought in it, and the notice of D-96 names the skill among the lost things once for each mage that had practice in it"
  const answer = carried(DOCUMENT_OF_26);
  assert.equal(answer.report.rescued, false);
  assert.equal(answer.report.outingEnded, true);
  assert.deepEqual(answer.report.lost, ALA_LOSES);
  assert.deepEqual(answer.report.emptiedTrees, []);
  assert.deepEqual(characterNames(answer.state), ["Ala", "Ola", "Ewa"]);
  assert.deepEqual(programNames(answer.state), [
    "Program",
    "Las nocą",
    "Trzy czasowniki",
    "Tłuk i sznur",
    "Naprawa",
    "Program 2 (z wyprawy)",
  ]);
  assert.equal(answer.report.keptProgram, "Program 2 (z wyprawy)");
  // The programs that hold a gone part (D-547) are named as such, not as lost: the version 26 document
  // keeps those parts from the fixture of the test, and the carrying keeps them as they are.
  assert.deepEqual(answer.report.programsWithGone, [
    "Las nocą",
    "Trzy czasowniki",
    "Program 2 (z wyprawy)",
  ]);
  // The programs with a rule of making a craftsman's thing or of repair, which the mage now passes over
  // (D-563), in the order of the list: „Tłuk i sznur” makes the club and the rope, „Naprawa” mends.
  // decision: D-563 "The last sentence of the notice of such a game, standing only where a program of the player's list holds a rule „Wytwórz” of a thing the craftsman alone makes or a rule „Napraw”"

  assert.deepEqual(answer.report.programsPassedOver, [
    "Tłuk i sznur",
    "Naprawa",
  ]);
  // Their rules are carried as the document holds them, the rules the mage passes over among them.
  for (const name of ["Tłuk i sznur", "Naprawa"]) {
    const held = DOCUMENT_OF_26.game.programs.find((p) => p.name === name);
    const carriedProgram = answer.state.programs.find((p) => p.name === name);
    assert.deepEqual(carriedProgram.program, held.program, name);
  }
  const [ala] = answer.state.team.characters;
  assert.equal(ala.skills.toolmaking, undefined);
  assert.equal(answer.state.understanding.trees.includes("toolmaking"), false);
});

test("a second mage with practice in the gone skill is named once beside the first", () => {
  // decision: D-563 "A game carried (D-206) from a version whose data hold „Wytwarzanie prostych narzędzi” loses the practice of that character skill and the branches bought in it, and the notice of D-96 names the skill among the lost things once for each mage that had practice in it"
  const document = edited(DOCUMENT_OF_26, (game) => {
    game.team.characters[1].skills.toolmaking.practice = 1;
  });
  assert.deepEqual(carried(document).report.lost, [
    ...ALA_LOSES,
    { ...ALA_LOSES[0], of: "Ola" },
  ]);
});

/** A lantern as every lantern of an older version comes (D-1016). */
const NEW_LANTERN = { kind: "lantern", numbers: { uses: 20 }, wear: 0 };

/**
 * The ropes the chest holds after the carrying: its own 2 and the 1 of the manual run, and from version 28
 * on the 1 of the loop's run too.
 */
const ROPES = {
  27: 3,
  28: 4,
  29: 4,
  30: 4,
  31: 4,
  32: 4,
  33: 4,
  34: 4,
  35: 4,
  36: 4,
  37: 4,
  38: 4,
  39: 4,
  40: 4,
};

/** The powers of the two enchanted clubs of a document from version 30 on (D-791); no older one has any. */
const POWERS = [
  { enchantment: { kind: "flame", value: 4 } },
  { enchantment: { kind: "ember", value: 5 } },
];
const ENCHANTED = {
  30: POWERS,
  31: POWERS,
  32: POWERS,
  33: POWERS,
  34: POWERS,
  35: POWERS,
  36: POWERS,
  37: POWERS,
  38: POWERS,
  39: POWERS,
  40: POWERS,
};

/**
 * Practice and bought ranks in the craftsman's four trees. The practice earns the points the ranks cost
 * (D-495, D-496, D-562): 6 for 5 in the first tree, 5 for 5, 5 for 4 and 5 for 5 in the others.
 */
const CRAFTS = {
  weaponCrafting: {
    practice: 60,
    ranks: { strongBinding: 1, weaponNimbleHands: 1, repair: 1 },
  },
  toolCrafting: {
    practice: 57,
    ranks: { toolNimbleHands: 1, sturdyTools: 1, sharpening: 1 },
  },
  clothingCrafting: {
    practice: 43,
    ranks: { clothingNimbleHands: 1, warmWeave: 2, durableSeams: 1 },
  },
  fireStriking: { practice: 61, ranks: { quickFlint: 2, dryTinder: 1 } },
};

for (const older of [
  DOCUMENT_OF_27,
  DOCUMENT_OF_28,
  DOCUMENT_OF_29,
  DOCUMENT_OF_30,
  DOCUMENT_OF_31,
  DOCUMENT_OF_32,
  DOCUMENT_OF_33,
  DOCUMENT_OF_34,
  DOCUMENT_OF_35,
  DOCUMENT_OF_36,
  DOCUMENT_OF_37,
  DOCUMENT_OF_38,
  DOCUMENT_OF_39,
  DOCUMENT_OF_40,
]) {
  test(`the document of version ${older.version} keeps its characters, skills and programs, names nothing as lost, and the ready pieces of its runs reach the chest with no mark`, () => {
    // decision: D-206 "Carried are the characters with their gear, practice, branches and completed maps, the chest"
    const { state, report } = carried(older);
    assert.equal(report.rescued, false);
    assert.equal(report.outingEnded, true);
    assert.deepEqual(report.lost, []);
    assert.deepEqual(report.emptiedTrees, emptiedTreesOf(older.version));
    // The programs that hold a gone part (D-547) are named as such, not as lost.
    assert.deepEqual(report.programsWithGone, [
      "Las nocą",
      "Trzy czasowniki",
      "Program 2 (z wyprawy)",
    ]);
    assert.deepEqual(report.programsPassedOver, []);
    // The faults of rules are not carried, so the carried game starts with none, as a new game does.
    assert.deepEqual(state.ruleFaults, { rules: {}, outing: null });
    assert.deepEqual(characterNames(state), ["Ala", "Ola", "Ewa"]);
    assert.deepEqual(programNames(state), [
      "Program",
      "Las nocą",
      "Trzy czasowniki",
      // The camp program of the documents from version 35 on; no older version holds one.
      ...(older.version >= 35 ? ["Obóz"] : []),
      "Program 2 (z wyprawy)",
    ]);
    // Every skill of the document is kept; the carried game may hold empty ones beside them. Ola's
    // loop closes with the carrying: it gives the 12 and 30 waiting in it and the 2 of its run going on.
    const fromTheLoop = {
      exploration: { practice: 14, ranks: {} },
      smallItemGathering: { practice: 30, ranks: {} },
    };
    older.game.team.characters.forEach((character, at) => {
      const kept = state.team.characters[at];
      const skills = {
        ...character.skills,
        ...(character.name === "Ola" ? fromTheLoop : {}),
      };
      const emptied = emptiedTreesOf(older.version)
        .filter(({ characterName }) => characterName === character.name)
        .map(({ skill }) => skill);
      for (const [id, skill] of Object.entries(skills)) {
        const expected = emptied.includes(id) ? { ...skill, ranks: {} } : skill;
        assert.deepEqual(kept.skills[id], expected, `${character.name} ${id}`);
      }
    });
    const [ala, , ewa] = state.team.characters;
    assert.deepEqual(ala.skills.tending, {
      practice: 110,
      ranks: { strongerRoll: 1, pressure: 1 },
    });
    assert.deepEqual(ewa.skills.weaponCrafting, {
      practice: 5,
      ranks: { strongBinding: 1 },
    });
    // The chest's own pieces, then the club of the loop's gear and the backpack of the manual run.
    const [ownClub, runClub] = ENCHANTED[older.version] ?? [{}, {}];
    // From version 38 on the chest and the backpack of the manual run each hold a lantern too, and
    // from version 39 on the chest holds a breastplate and an iron pickaxe.
    const lantern = () => (older.version >= 38 ? [NEW_LANTERN] : []);
    assert.deepEqual(state.team.chestPieces, [
      { kind: "club", numbers: { damage: 11, blows: 19 }, wear: 4, ...ownClub },
      { kind: "fiberCap", numbers: { insulation: 9, minutes: 470 }, wear: 12 },
      { kind: "hideShield", numbers: { reduction: 2, blows: 22 }, wear: 0 },
      { kind: "flint", numbers: { shortening: 0, uses: 18 }, wear: 6 },
      ...lantern(),
      ...(older.version >= 39 ? FURNACE_THINGS : []),
      { kind: "club", numbers: { damage: 14, blows: 23 }, wear: 9 },
      { kind: "club", numbers: { damage: 13, blows: 24 }, wear: 0, ...runClub },
      { kind: "stoneHatchet", numbers: { shortening: 4, uses: 30 }, wear: 9 },
      ...lantern(),
    ]);
    assert.equal(state.team.chest.pieces.club, 3);
    assert.equal(state.team.chest.pieces.stoneHatchet, 1);
    assert.equal(state.team.chest.pieces.rope, ROPES[older.version]);
  });

  test(`a craftsman of version ${older.version} keeps the practice and the bought ranks of its three trees of making and its tree of lighting a fire`, () => {
    // decision: D-545 "In every other case, a change of a number of the tree or a new branch among them, the tree stays bought whole."
    const document = edited(older, (game) => {
      const ewa = game.team.characters[2];
      assert.equal(ewa.archetypeId, "craftsman", "precondition");
      Object.assign(ewa.skills, structuredClone(CRAFTS));
    });
    const { state, report } = carried(document);
    const ewa = state.team.characters[2];
    assert.equal(ewa.archetypeId, "craftsman");
    for (const [id, skill] of Object.entries(CRAFTS)) {
      assert.deepEqual(ewa.skills[id], skill, id);
      assert.ok(state.understanding.trees.includes(id), id);
    }
    assert.deepEqual(report.emptiedTrees, emptiedTreesOf(older.version));
    assert.deepEqual(report.lost, []);
  });

  test(`a solved order of version ${older.version} that is not settled yet is settled first and does not perish`, () => {
    // decision: D-546 "A manual map run that had already ended in a completion or a death gives nothing back a second time, and a completion or a death not yet settled is settled first, at the moment of the carrying"
    // The reader reads no solving condition, so the completion of the run on „Głęboki las” stands for
    // the solved order, with what a completion leaves in the game before its settlement.
    const document = edited(older, (game) => {
      game.run.completion = { minute: 212 };
      game.solvedMaps.push("forestDeep");
      game.team.characters[0].completedMaps.push("forestDeep");
    });
    const { state } = carried(document);
    assert.deepEqual(state.solvedMaps, ["forestEdge", "forest", "forestDeep"]);
    assert.deepEqual(state.team.characters[0].completedMaps, [
      "forestEdge",
      "forest",
      "forestDeep",
    ]);
    // The settlement of the first completion gives a use of the resurrection back, 2 spent to 1.
    assert.equal(state.team.resurrectionUsesSpent, 1);
    // The run that ended gives its backpack to the chest no second time.
    assert.equal(state.team.chest.pieces.stoneHatchet, undefined);
  });
}

/** The seven trees of the branches that are no number (D-772), as the mage of version 31 holds them. */
const SEVEN_TREES = {
  campfireCrafting: {
    practice: 900,
    ranks: { carefulFeeding: 2, neatConstruction: 1, quickFeeding: 1 },
  },
  eating: { practice: 40, ranks: { quickMeal: 2 } },
  kicking: { practice: 30, ranks: { heavierKick: 2 } },
  dodging: { practice: 35, ranks: {} },
  oneHandedCombat: { practice: 31, ranks: { strongerStrike: 1 } },
  senseSpell: { practice: 30, ranks: { furtherSense: 1 } },
  renewSpell: { practice: 15, ranks: { deeperRenew: 2 } },
};

test("a mage of version 31 keeps the practice and the bought ranks of the seven trees of the branches that are no number, but the tree of a branch since taken out", () => {
  // decision: D-545 "In every other case, a change of a number of the tree or a new branch among them, the tree stays bought whole."
  const { state, report } = carried(DOCUMENT_OF_31);
  assert.equal(report.rescued, false);
  const [ala] = state.team.characters;
  assert.equal(ala.archetypeId, "elementalMage");
  for (const [id, skill] of Object.entries(SEVEN_TREES)) {
    assert.deepEqual(ala.skills[id], skill, id);
    assert.ok(state.understanding.trees.includes(id), id);
  }
  // „Zwinny odskok” is in the data no more, so the tree of „Unik przed ciosem” comes back empty.
  assert.deepEqual(report.emptiedTrees, emptiedTreesOf(31));
  assert.deepEqual(report.lost, []);
});

test("a mage of version 31 has the point of the new threshold of „Wytwarzanie ogniska” that its practice has passed", () => {
  // Practice 900 reaches the eighth threshold, new with the branches that are no number: 8 points, of
  // which the 2 ranks of „Oszczędne dorzucanie” (1 and 1) and one each of „Zgrabna konstrukcja” and
  // „Szybkie dorzucanie” (1 each) spend 4.
  const [ala] = carried(DOCUMENT_OF_31).state.team.characters;
  assert.deepEqual(skillProgress(ala.skills, "campfireCrafting"), {
    level: 9,
    next: 1200,
    points: 4,
  });
});

/**
 * Checks that the carrying of `document` keeps what its Understanding held of `list` at the start,
 * „Mam co najmniej” of a condition list as „Zapas”, held once, and adds `ids` after it, past the
 * count of the Wiedza of the document, so not yet seen.
 */
function assertAddedUnseen(document, state, list, ids) {
  const held = [
    ...new Set(
      document.game.understanding[list].map((id) =>
        id === "itemAtLeast" ? "itemBelow" : id,
      ),
    ),
  ];
  const now = state.understanding[list];
  assert.deepEqual(now.slice(0, held.length), held, list);
  assert.deepEqual(
    now.slice(held.length).filter((id) => ids.includes(id)),
    ids,
    list,
  );
  assert.ok(state.knowledgeSeen[list] <= held.length, `${list} unseen`);
}

/**
 * The actions the branches that are no number open in the trees each document knows, in the order of
 * the data: the documents of versions 24 to 30 know no tree of „Wyczucie” and of „Odnowa”.
 */
const OPENED_IN_OLDER = ["dismantleCampfire", "throwWeapon"];
const OPENED_ACTIONS = [
  [DOCUMENT_OF_24, OPENED_IN_OLDER],
  [DOCUMENT_OF_25, OPENED_IN_OLDER],
  [DOCUMENT_OF_26, OPENED_IN_OLDER],
  [DOCUMENT_OF_27, OPENED_IN_OLDER],
  [DOCUMENT_OF_28, OPENED_IN_OLDER],
  [DOCUMENT_OF_29, OPENED_IN_OLDER],
  [DOCUMENT_OF_30, OPENED_IN_OLDER],
  [DOCUMENT_OF_31, [...OPENED_IN_OLDER, "summon", "greatRenewal"]],
];

for (const [document, actions] of OPENED_ACTIONS) {
  test(`a game of version ${document.version} gets the actions and the condition of the new branches of the trees it knows at the end of their lists, unseen`, () => {
    // decision: D-195 "A character skill tree with all its branches enters the Understanding in the game minute in which the player discovers the first action grown by that skill, together with any action a branch of that tree opens"
    const { state } = carried(document);
    assertAddedUnseen(document, state, "actions", actions);
    assertAddedUnseen(document, state, "conditions", ["attackPossibleWithin"]);
  });
}

test("a game that knows no tree of „Wyczucie” gets no „Przywołaj”", () => {
  const document = edited(DOCUMENT_OF_31, (game) => {
    const { understanding } = game;
    understanding.trees = understanding.trees.filter(
      (tree) => tree !== "senseSpell",
    );
    understanding.actions = understanding.actions.filter(
      (action) => action !== "sense",
    );
    delete game.team.characters[0].skills.senseSpell;
  });
  const { understanding } = carried(document).state;
  assert.equal(understanding.trees.includes("senseSpell"), false);
  assert.equal(understanding.actions.includes("summon"), false);
  assert.equal(understanding.actions.includes("greatRenewal"), true);
});

test("a game that knows no creature and no tree of „Unik przed ciosem” gets no „Czas do możliwej napaści”", () => {
  // Any held creature adds that tree (D-143), so the game holds none, and no action or practice that
  // grows it.
  const document = edited(DOCUMENT_OF_31, (game) => {
    const { understanding } = game;
    understanding.creatures = [];
    understanding.trees = understanding.trees.filter(
      (tree) => tree !== "dodging",
    );
    understanding.actions = understanding.actions.filter(
      (action) => action !== "dodge",
    );
    delete game.team.characters[0].skills.dodging;
  });
  const { understanding } = carried(document).state;
  assert.equal(understanding.trees.includes("dodging"), false);
  assert.equal(
    understanding.conditions.includes("attackPossibleWithin"),
    false,
  );
});

/**
 * The identifiers the document of version 24 holds, by catalogue: the actions, conditions and
 * connectives of its programs, its skills, archetypes, items and maps, and the discovered ones.
 */
function identifiersOf(document) {
  const found = {
    actions: new Set(),
    conditions: new Set(),
    connectives: new Set(),
    skills: new Set(),
    archetypes: new Set(),
    items: new Set(),
    maps: new Set(),
    creatures: new Set(),
  };
  const add = (catalogue, ids) => ids.forEach((id) => found[catalogue].add(id));
  const walk = (value, key) => {
    if (Array.isArray(value)) {
      if (key === "take" || key === "bring") {
        add(
          "items",
          value.map((entry) => entry.item),
        );
      }
      value.forEach((entry) => walk(entry, key));
      return;
    }
    if (value === null || typeof value !== "object") return;
    if (typeof value.connective === "string") {
      found.connectives.add(value.connective);
    } else if (key === "action" && typeof value.kind === "string") {
      found.actions.add(value.kind);
    } else if (typeof value.kind === "string" && key !== "action") {
      found.conditions.add(value.kind);
    }
    for (const [childKey, child] of Object.entries(value)) {
      walk(child, childKey);
    }
  };
  for (const entry of document.game.programs) walk(entry.program, "program");
  for (const character of document.game.team.characters) {
    add("skills", Object.keys(character.skills));
    add("archetypes", [character.archetypeId]);
    add("maps", character.completedMaps);
  }
  add("maps", document.game.solvedMaps);
  add("items", Object.keys(document.game.team.chest.pieces));
  const { discovery, understanding } = document.game;
  add("skills", discovery.trees);
  add("actions", discovery.actions);
  add("conditions", discovery.conditions);
  add("items", discovery.items);
  add("creatures", discovery.creatures);
  add("archetypes", discovery.archetypes ?? []);
  add(
    "creatures",
    understanding.creatures.map((entry) => entry.id ?? entry),
  );
  return found;
}

test("every identifier the document of version 24 holds is in today's data but the gone skill and the stock from a number up, which their former names answer", () => {
  const found = identifiersOf(DOCUMENT_OF_24);
  const catalogues = {
    actions: "actions",
    conditions: "conditions",
    connectives: "connectives",
    skills: "skills",
    archetypes: "archetypes",
    items: "items",
    maps: "maps",
    creatures: "creatures",
  };
  for (const [name, catalogue] of Object.entries(catalogues)) {
    const gone = { skills: ["toolmaking"], conditions: ["itemAtLeast"] }[name];
    for (const id of gone ?? []) assert.ok(found[name].has(id), id);
    const ids = [...found[name]].filter((id) => !gone?.includes(id));
    if (name !== "creatures") {
      assert.ok(ids.length > 0, `${name} of the document are none`);
    }
    for (const id of ids) {
      assert.deepEqual(
        formerIdentifier(catalogue, id, formerly({})),
        { kind: "today", id },
        `${name} ${id} is not in today's data`,
      );
    }
  }
  assert.deepEqual(formerIdentifier("skills", "toolmaking"), {
    kind: "gone",
    name: "Wytwarzanie prostych narzędzi",
  });
  assert.deepEqual(formerIdentifier("conditions", "itemAtLeast"), {
    kind: "today",
    id: "itemBelow",
    opposite: true,
  });
  assert.deepEqual(formerIdentifier("branches", "nimbleHands"), {
    kind: "gone",
    name: "Sprawne ręce",
  });
});

test("the former names start empty: no catalogue has a row", () => {
  for (const catalogue of Object.keys(TODAY)) {
    assert.deepEqual(NO_FORMER_NAMES[catalogue], {});
  }
});

test("the numbers at their edge are carried with no exception and pass the last gate", () => {
  const cases = {
    "the ids of the character and the program": (game) => {
      game.team.characters[0].id = MAX;
      game.programs[0].id = MAX;
    },
    "the counter of characters and the counter of programs": (game) => {
      game.nextCharacterId = MAX;
      game.nextProgramId = MAX;
    },
    "a count of the chest at the bound": (game) => {
      game.team.chest.pieces.stick = MAX;
    },
    "a resurrection moment at the top of the safe integers": (game, copy) => {
      copy.game.team.resurrectionNextReturnAtMs = MAX;
    },
    "a resurrection moment at the bottom of the safe integers": (
      game,
      copy,
    ) => {
      copy.game.team.resurrectionNextReturnAtMs = -MAX;
    },
  };
  for (const [label, change] of Object.entries(cases)) {
    for (const document of [
      DOCUMENT_OF_24,
      DOCUMENT_OF_25,
      DOCUMENT_OF_26,
      DOCUMENT_OF_27,
      DOCUMENT_OF_28,
      DOCUMENT_OF_29,
      DOCUMENT_OF_30,
      DOCUMENT_OF_31,
      DOCUMENT_OF_32,
      DOCUMENT_OF_33,
      DOCUMENT_OF_34,
      DOCUMENT_OF_35,
      DOCUMENT_OF_36,
      DOCUMENT_OF_37,
      DOCUMENT_OF_38,
      DOCUMENT_OF_39,
    ]) {
      const answer = carried(
        edited(document, (game, copy) => change(game, copy)),
      );
      assert.equal(answer.report.rescued, false, label);
    }
  }
});

test("made-up former names: a removed item is named as lost with its count", () => {
  const document = edited(DOCUMENT_OF_24, (game) => {
    game.team.chest.pieces.oldNut = 2;
  });
  const answer = carried(
    document,
    formerly({ items: { oldNut: { removed: "Orzech" } } }),
  );
  assert.deepEqual(
    answer.report.lost.filter((loss) => loss.kind === "item"),
    [{ kind: "item", name: "Orzech", count: 2 }],
  );
});

test("made-up former names: an item that became today's item adds its count to it", () => {
  // The rope the carrying holds without the made-up item is the baseline: the manual run's backpack
  // goes to the chest too, so the count is not the chest's alone.
  const baseline = carried(DOCUMENT_OF_24).state.team.chest.pieces.rope;
  const document = edited(DOCUMENT_OF_24, (game) => {
    game.team.chest.pieces.oldHide = 3;
  });
  const answer = carried(
    document,
    formerly({ items: { oldHide: { became: "rope" } } }),
  );
  assert.equal(answer.state.team.chest.pieces.rope, baseline + 3);
  assert.equal(answer.state.team.chest.pieces.oldHide, undefined);
});

test("made-up former names: two items merged into one at the bound stop at it and load", () => {
  const document = edited(DOCUMENT_OF_24, (game) => {
    game.team.chest.pieces.oldA = MAX;
    game.team.chest.pieces.oldB = MAX;
  });
  const answer = carried(
    document,
    formerly({
      items: { oldA: { became: "rope" }, oldB: { became: "rope" } },
    }),
  );
  assert.equal(answer.state.team.chest.pieces.rope, MAX);
});

const ENCHANTING_DISCOVERED = ["enchantFlame", "enchantEmber", "enchantFrost"];

test("a game of version 29 that holds „Odnów” gets „Zaklnij płomykiem”, the tree, „żarem” and „szronem”, not „ciepłem”, and its mages the skill with no practice", () => {
  // decision: D-548 "The crafting of one named item is such an event of an entry too: an action held that the data reveal by that crafting proves that the player crafted the item, so carrying adds also what the same crafting reveals"
  const document = edited(DOCUMENT_OF_29, (game) => {
    game.understanding.actions.push("renew");
  });
  const { state } = carried(document);
  assert.deepEqual(
    state.understanding.actions.filter((kind) => kind.startsWith("enchant")),
    ENCHANTING_DISCOVERED,
  );
  assert.ok(state.understanding.trees.includes("enchanting"));
  const [ala, , ewa] = state.team.characters;
  assert.deepEqual(ala.skills.enchanting, { practice: 0, ranks: {} });
  assert.equal(ewa.skills.enchanting, undefined);
});

test("„Zaklnij płomykiem” held without „Odnów” brings no „Odnów”", () => {
  // decision: D-548 "An action that the data reveal by the crafting of any item of a list proves no item of it, and an item held proves no crafting."
  const document = edited(DOCUMENT_OF_29, (game) => {
    game.understanding.actions.push("enchantFlame");
  });
  assert.equal(
    document.game.understanding.actions.includes("renew"),
    false,
    "precondition: the document holds no „Odnów”",
  );
  const { actions } = carried(document).state.understanding;
  assert.ok(actions.includes("enchantFlame"), "precondition: it is held");
  assert.equal(actions.includes("renew"), false);
});

test("every lantern of version 41, partly burnt or not, is carried as a new one of 20 uses, in the chest and in the backpack of the manual run, with no tool left by any archetype", () => {
  // invariant: saved-game-reader
  // decision: D-1016 "It starts with 20 uses, and each finished „Rozpal latarenką — ognisko” takes one, on a map and at the camp alike, while the passing of time takes none."
  const burnt = DOCUMENT_OF_41.game.team.chestPieces.filter(
    ({ kind }) => kind === "lantern",
  );
  assert.deepEqual(burnt, [
    { kind: "lantern", numbers: { minutes: 340 }, wear: 25 },
  ]);
  const { state, report } = carried(DOCUMENT_OF_41);
  assert.deepEqual(report.lost, []);
  assert.deepEqual(
    state.team.chestPieces.filter(({ kind }) => kind === "lantern"),
    [NEW_LANTERN, NEW_LANTERN],
  );
  assert.equal(state.team.chest.pieces.lantern, 2);
  assert.deepEqual(state.toolsLeftBy, []);
});

test("a lantern whose minutes cannot be read is lost and named, the rest carried", () => {
  // invariant: saved-game-reader
  // decision: D-206 "A bad or unknown value takes with it only the thing it belongs to — a piece, a skill, a program — and not the character that holds it"
  for (const numbers of [
    { minutes: "340" },
    { minutes: 0 },
    { minutes: -5 },
    { minutes: 2.5 },
    { minutes: null },
    { minutes: 340, uses: 20 },
    { seconds: 340 },
    {},
    340,
  ]) {
    const name = JSON.stringify(numbers);
    const document = edited(DOCUMENT_OF_41, (game) => {
      game.team.chestPieces.find(({ kind }) => kind === "lantern").numbers =
        numbers;
    });
    const { state, report } = carried(document);
    assert.equal(state.team.chest.pieces.lantern, 1, name);
    assert.equal(report.lost.length, 1, name);
    assert.ok(state.team.chest.pieces.club > 0, name);
  }
});

test("a lantern with uses keeps its uses and its wear, and the archetypes that left a tool are kept", () => {
  // invariant: saved-game-reader
  // decision: D-206 "Carried are the characters with their gear, practice, branches and completed maps, the chest, the spent uses of the resurrection, the Understanding, the opened maps, the programs with their kinds and trip plans"
  const { state } = carried(DOCUMENT);
  assert.ok(
    state.team.chestPieces.some(
      (piece) =>
        piece.kind === "lantern" &&
        piece.numbers.uses === 20 &&
        piece.wear === 5,
    ),
  );
  assert.deepEqual(state.toolsLeftBy, ["cook", "craftsman"]);
});

test("a crafted list of the archetypes that left a tool keeps the known ones once and drops the rest", () => {
  // invariant: saved-game-reader
  for (const [given, kept] of [
    [["cook", "cook", "__proto__", "constructor", 5, null, "nobody"], ["cook"]],
    ["cook", []],
    [{ length: 2, 0: "cook" }, []],
    [undefined, []],
  ]) {
    const document = edited(DOCUMENT, (game) => {
      game.toolsLeftBy = given;
    });
    const { state } = carried(document);
    assert.deepEqual(state.toolsLeftBy, kept, JSON.stringify(given));
  }
});

test("a player of version 41 who knows the craftsman gets the flint, both „Skrzesaj” and their tree at the carrying", () => {
  // invariant: saved-game-reader
  // decision: D-1110 "The meeting of the craftsman (D-541) brings the flint, „Skrzesaj — ognisko” and „Skrzesaj”, and with them their tree, „Krzesanie ognia” (D-195), whether or not the flint it leaves found room in the chest."
  const lit = ["flintCampfire", "flintItem"];
  const document = edited(DOCUMENT_OF_41, (game) => {
    const held = game.understanding;
    assert.ok(held.archetypes.includes("craftsman"), "precondition");
    held.items = held.items.filter((id) => id !== "flint");
    held.actions = held.actions.filter((id) => !lit.includes(id));
    held.trees = held.trees.filter((id) => id !== "fireStriking");
  });
  const { understanding } = carried(document).state;
  assert.ok(understanding.items.includes("flint"));
  for (const id of lit) assert.ok(understanding.actions.includes(id), id);
  assert.ok(understanding.trees.includes("fireStriking"));
});

test("a lantern of version 41 in the backpack of a loop's run comes back to the chest as a new one", () => {
  // invariant: saved-game-reader
  // decision: D-1016 "It starts with 20 uses, and each finished „Rozpal latarenką — ognisko” takes one, on a map and at the camp alike, while the passing of time takes none."
  const document = edited(DOCUMENT_OF_41, (game) => {
    const { character } = game.loops[2].run;
    character.backpack.lantern = 1;
    character.backpackPieces = [
      ...character.backpackPieces,
      { kind: "lantern", numbers: { minutes: 12 }, wear: 3 },
    ];
  });
  const { state, report } = carried(document);
  assert.deepEqual(report.lost, []);
  assert.deepEqual(
    state.team.chestPieces.filter(({ kind }) => kind === "lantern"),
    [NEW_LANTERN, NEW_LANTERN, NEW_LANTERN],
  );
});

test("the document of version 42 is carried with its characters, its lantern, its tools left and nothing lost, its map run ended, and the strict load refuses it as of another version", () => {
  // invariant: save-version
  // invariant: saved-game-reader
  // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
  // decision: D-206 "Carried are the characters with their gear, practice, branches and completed maps, the chest, the spent uses of the resurrection, the Understanding, the opened maps, the programs with their kinds and trip plans"
  assert.deepEqual(loadSavedGame(structuredClone(DOCUMENT_OF_42)), {
    ok: false,
    reason: "version",
  });
  const { state, report } = carried(DOCUMENT_OF_42);
  assert.equal(report.rescued, false);
  assert.deepEqual(report.lost, []);
  assert.deepEqual(characterNames(state), ["Ala", "Ola", "Ewa", "Ula"]);
  assert.deepEqual(programNames(state), [
    "Program",
    "Las nocą",
    "Trzy czasowniki",
    "Obóz",
    "Program 2 (z wyprawy)",
  ]);
  assert.deepEqual(state.solvedMaps, ["forestEdge", "forest"]);
  assert.deepEqual(state.team.characters[0].completedMaps, [
    "forestEdge",
    "forest",
  ]);
  assert.equal(state.team.resurrectionUsesSpent, 2);
  assert.equal(state.camp.campfireMinutes, 95);
  // The lantern of the chest and the one of the backpack of the manual run, each with its own wear.
  assert.deepEqual(
    state.team.chestPieces.filter(({ kind }) => kind === "lantern"),
    [
      { kind: "lantern", numbers: { uses: 20 }, wear: 5 },
      { kind: "lantern", numbers: { uses: 20 }, wear: 17 },
    ],
  );
  assert.deepEqual(state.toolsLeftBy, ["cook", "craftsman"]);
  assert.equal(report.outingEnded, true);
  assert.equal(state.run, null);
  assert.deepEqual(state.loops, {});
});

test("the document of version 43 is carried with its programs as they stood, no function and nothing lost, its map run ended, and the strict load refuses it as of another version", () => {
  // invariant: save-version
  // invariant: saved-game-reader
  // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
  // decision: D-206 "Carried are the characters with their gear, practice, branches and completed maps, the chest, the spent uses of the resurrection, the Understanding, the opened maps, the programs with their kinds and trip plans"
  assert.deepEqual(loadSavedGame(structuredClone(DOCUMENT_OF_43)), {
    ok: false,
    reason: "version",
  });
  const { state, report } = carried(DOCUMENT_OF_43);
  assert.equal(report.rescued, false);
  assert.deepEqual(report.lost, []);
  assert.deepEqual(characterNames(state), ["Ala", "Ola", "Ewa", "Ula"]);
  assert.deepEqual(programNames(state), [
    "Program",
    "Las nocą",
    "Trzy czasowniki",
    "Obóz",
    "Program 2 (z wyprawy)",
  ]);
  // Every program of the list with its content, and the one kept from the copy with the copy's own,
  // each rule with „Kopnij w łapę” holding „Kopnij” (D-1244).
  const held = [
    ...DOCUMENT_OF_43.game.programs.map(({ program }) => program),
    DOCUMENT_OF_43.game.run.copy.program,
  ];
  assert.match(JSON.stringify(held), /"kickPaw"/, "precondition");
  assert.deepEqual(
    state.programs.map(({ program }) => program),
    JSON.parse(JSON.stringify(held).replaceAll('"kickPaw"', '"kick"')),
  );
  assert.equal("functions" in state, false);
  assert.equal("nextFunctionId" in state, false);
  assert.deepEqual(state.solvedMaps, ["forestEdge", "forest"]);
  assert.equal(state.team.resurrectionUsesSpent, 2);
  assert.equal(state.camp.campfireMinutes, 95);
  assert.deepEqual(state.toolsLeftBy, ["cook", "craftsman"]);
  assert.equal(report.outingEnded, true);
  assert.equal(state.run, null);
  assert.deepEqual(state.loops, {});
});

test("the document of version 44 is carried with its functions and their uses as they stood, no variable and nothing lost, and the strict load refuses it as of another version", () => {
  // invariant: save-version
  // invariant: saved-game-reader
  // decision: D-1209 "With the functions the reader of D-206 carries their variables and the values of their uses, and a function or a use from a saved game state older than the variables enters unchanged."
  assert.deepEqual(loadSavedGame(structuredClone(DOCUMENT_OF_44)), {
    ok: false,
    reason: "version",
  });
  const { game } = DOCUMENT_OF_44;
  const { state, report } = carried(DOCUMENT_OF_44);
  assert.equal(report.rescued, false);
  assert.deepEqual(report.lost, []);
  assert.deepEqual(characterNames(state), ["Ala", "Ola", "Ewa", "Ula"]);
  // Every program of the list with its content, each rule with „Kopnij w łapę” holding „Kopnij” (D-1244).
  const held = game.programs.map(({ program }) => program);
  assert.match(JSON.stringify(held), /"kickPaw"/, "precondition");
  assert.deepEqual(
    state.programs.slice(0, -1).map(({ program }) => program),
    JSON.parse(JSON.stringify(held).replaceAll('"kickPaw"', '"kick"')),
  );
  // The function the map run changed is kept as a new one, which the program kept from the run uses.
  const [changed] = game.run.copy.functions;
  assert.deepEqual(state.functions, [
    ...game.functions,
    { ...changed, id: 8, name: "Jedzenie (2)" },
  ]);
  assert.equal(state.nextFunctionId, 9);
  assert.equal(report.keptProgram, "Program 2 (z wyprawy)");
  const uses = state.programs
    .at(-1)
    .program.groups.flatMap(({ rules }) => rules)
    .map(({ action }) => action)
    .filter((action) => "use" in action);
  assert.deepEqual(uses, [{ use: 8 }, { use: 8 }]);
  assert.equal(report.outingEnded, true);
  assert.equal(state.run, null);
  assert.deepEqual(state.loops, {});
});

test("the document of version 45 is carried with each „Idź” as it stood, with one thing, and the strict load refuses it as of another version", () => {
  // invariant: save-version
  // invariant: saved-game-reader
  // decision: D-1230 "The saved game state holds all the things of „Idź”, and an „Idź” from an older one enters with its one thing."
  assert.deepEqual(loadSavedGame(structuredClone(DOCUMENT_OF_45)), {
    ok: false,
    reason: "version",
  });
  const { game } = DOCUMENT_OF_45;
  const { state, report } = carried(DOCUMENT_OF_45);
  assert.deepEqual(report.lost, []);
  // Every program of the list with its content, each rule with „Kopnij w łapę” holding „Kopnij” (D-1244).
  const held = game.programs.map(({ program }) => program);
  assert.match(JSON.stringify(held), /"kickPaw"/, "precondition");
  assert.deepEqual(
    state.programs.slice(0, -1).map(({ program }) => program),
    JSON.parse(JSON.stringify(held).replaceAll('"kickPaw"', '"kick"')),
  );
  const [changed] = game.run.copy.functions;
  assert.deepEqual(state.functions, [
    ...game.functions,
    { ...changed, id: 8, name: "Jedzenie (2)" },
  ]);
  const walks = state.programs
    .flatMap(({ program }) => program.groups.flatMap(({ rules }) => rules))
    .map(({ action }) => action)
    .filter(({ kind }) => kind === "walkTo");
  assert.ok(walks.length > 0, "precondition");
  for (const walk of walks)
    assert.deepEqual(Object.keys(walk).sort(), ["kind", "resource"]);
});

test("the document of version 46 is carried with each „Idź” and all its things, its functions, their variables and the values of their uses as they stood, and the strict load refuses it as of another version", () => {
  // invariant: save-version
  // invariant: saved-game-reader
  // decision: D-1230 "The saved game state holds all the things of „Idź”, and an „Idź” from an older one enters with its one thing."
  assert.deepEqual(loadSavedGame(structuredClone(DOCUMENT_OF_46)), {
    ok: false,
    reason: "version",
  });
  const { game } = DOCUMENT_OF_46;
  const { state, report } = carried(DOCUMENT_OF_46);
  assert.equal(report.rescued, false);
  assert.deepEqual(report.lost, []);
  assert.deepEqual(report.emptiedTrees, emptiedTreesOf(46));
  assert.deepEqual(characterNames(state), ["Ala", "Ola", "Ewa", "Ula"]);
  // Every program of the list with its content, each rule with „Kopnij w łapę” holding „Kopnij” (D-1244).
  const held = game.programs.map(({ program }) => program);
  assert.match(JSON.stringify(held), /"kickPaw"/, "precondition");
  assert.deepEqual(
    state.programs.slice(0, -1).map(({ program }) => program),
    JSON.parse(JSON.stringify(held).replaceAll('"kickPaw"', '"kick"')),
  );
  const [changed] = game.run.copy.functions;
  assert.deepEqual(state.functions, [
    ...game.functions,
    { ...changed, id: 8, name: "Jedzenie (2)" },
  ]);
  const walks = state.programs
    .flatMap(({ program }) => program.groups.flatMap(({ rules }) => rules))
    .map(({ action }) => action)
    .filter(({ besides }) => besides !== undefined);
  assert.deepEqual(walks[0], {
    kind: "walkTo",
    resource: "berry",
    besides: [{ resource: "stick" }, { resource: "moss" }],
  });
  assert.equal(report.outingEnded, true);
  assert.equal(state.run, null);
  assert.deepEqual(state.loops, {});
});

test("the document of version 47 is carried with its programs, its functions and the things of each „Idź” as they stood, its map run ended, and the strict load refuses it as of another version", () => {
  // invariant: save-version
  // invariant: saved-game-reader
  // decision: D-1230 "The saved game state holds all the things of „Idź”, and an „Idź” from an older one enters with its one thing."
  assert.deepEqual(loadSavedGame(structuredClone(DOCUMENT_OF_47)), {
    ok: false,
    reason: "version",
  });
  const { game } = DOCUMENT_OF_47;
  const { state, report } = carried(DOCUMENT_OF_47);
  assert.equal(report.rescued, false);
  assert.deepEqual(report.lost, []);
  // Version 47 is written without the branch since taken out of the data, so no tree is emptied.
  assert.deepEqual(report.emptiedTrees, []);
  assert.equal(report.fightChanged, false);
  assert.deepEqual(characterNames(state), ["Ala", "Ola", "Ewa", "Ula"]);
  assert.deepEqual(
    state.programs.slice(0, -1).map(({ program }) => program),
    game.programs.map(({ program }) => program),
  );
  const [changed] = game.run.copy.functions;
  assert.deepEqual(state.functions, [
    ...game.functions,
    { ...changed, id: 8, name: "Jedzenie (2)" },
  ]);
  const walks = state.programs
    .flatMap(({ program }) => program.groups.flatMap(({ rules }) => rules))
    .map(({ action }) => action)
    .filter(({ besides }) => besides !== undefined);
  assert.deepEqual(walks[0], {
    kind: "walkTo",
    resource: "berry",
    besides: [{ resource: "stick" }, { resource: "moss" }],
  });
  assert.equal(report.outingEnded, true);
  assert.equal(state.run, null);
  assert.deepEqual(state.loops, {});
});

test("the document of version 48 is carried with its programs, its functions and the things of each „Idź” as they stood, its map run ended, and the strict load refuses it as of another version", () => {
  // invariant: save-version
  // invariant: saved-game-reader
  // decision: D-1230 "The saved game state holds all the things of „Idź”, and an „Idź” from an older one enters with its one thing."
  assert.deepEqual(loadSavedGame(structuredClone(DOCUMENT_OF_48)), {
    ok: false,
    reason: "version",
  });
  const { game } = DOCUMENT_OF_48;
  const { state, report } = carried(DOCUMENT_OF_48);
  assert.equal(report.rescued, false);
  assert.deepEqual(report.lost, []);
  // Version 48 is written without the branch since taken out of the data, so no tree is emptied.
  assert.deepEqual(report.emptiedTrees, []);
  assert.equal(report.fightChanged, false);
  assert.deepEqual(characterNames(state), ["Ala", "Ola", "Ewa", "Ula"]);
  assert.deepEqual(
    state.programs.slice(0, -1).map(({ program }) => program),
    game.programs.map(({ program }) => program),
  );
  const [changed] = game.run.copy.functions;
  assert.deepEqual(state.functions, [
    ...game.functions,
    { ...changed, id: 8, name: "Jedzenie (2)" },
  ]);
  const walks = state.programs
    .flatMap(({ program }) => program.groups.flatMap(({ rules }) => rules))
    .map(({ action }) => action)
    .filter(({ besides }) => besides !== undefined);
  assert.deepEqual(walks[0], {
    kind: "walkTo",
    resource: "berry",
    besides: [{ resource: "stick" }, { resource: "moss" }],
  });
  assert.equal(report.outingEnded, true);
  assert.equal(state.run, null);
  assert.deepEqual(state.loops, {});
});

test("the document of version 49 is carried with its programs, its functions and the things of each „Idź” as they stood, its map run ended and no journey in the new game nor in the sentences, and the strict load refuses it as of another version", () => {
  // invariant: save-version
  // invariant: saved-game-reader
  // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
  // decision: D-1230 "The saved game state holds all the things of „Idź”, and an „Idź” from an older one enters with its one thing."
  assert.deepEqual(loadSavedGame(structuredClone(DOCUMENT_OF_49)), {
    ok: false,
    reason: "version",
  });
  const { game } = DOCUMENT_OF_49;
  const { state, report } = carried(DOCUMENT_OF_49);
  assert.equal(report.rescued, false);
  assert.deepEqual(report.lost, []);
  // Version 49 is written without the branch since taken out of the data, so no tree is emptied.
  assert.deepEqual(report.emptiedTrees, []);
  assert.equal(report.fightChanged, false);
  assert.deepEqual(characterNames(state), ["Ala", "Ola", "Ewa", "Ula"]);
  assert.deepEqual(
    state.programs.slice(0, -1).map(({ program }) => program),
    game.programs.map(({ program }) => program),
  );
  const [changed] = game.run.copy.functions;
  assert.deepEqual(state.functions, [
    ...game.functions,
    { ...changed, id: 8, name: "Jedzenie (2)" },
  ]);
  const walks = state.programs
    .flatMap(({ program }) => program.groups.flatMap(({ rules }) => rules))
    .map(({ action }) => action)
    .filter(({ besides }) => besides !== undefined);
  assert.deepEqual(walks[0], {
    kind: "walkTo",
    resource: "berry",
    besides: [{ resource: "stick" }, { resource: "moss" }],
  });
  assert.equal(report.outingEnded, true);
  assert.equal(state.run, null);
  // Version 49 holds no journey, and that is no fault of the save.
  assert.equal("journey" in state, false);
  assert.equal(report.journeyReturned, false);
  assert.equal(report.keptJourneyProgram, null);
  assert.deepEqual(state.loops, {});
});

// A game from version 52 on holds a pace of journeys of its own; the two before it hold none (D-130).
for (const [older, pace] of [
  [DOCUMENT_OF_50, 1],
  [DOCUMENT_OF_51, 1],
  [DOCUMENT_OF_52, 2],
  [DOCUMENT_OF_53, 2],
  [DOCUMENT_OF_55, 2],
  [DOCUMENT_OF_56, 2],
]) {
  const { version, game } = older;
  test(`the document of version ${version} is carried with its programs, its functions and the things of each „Idź” as they stood, its map run and its journey ended and the pace of journeys „${pace}×”, and the strict load refuses it as of another version`, () => {
    // invariant: save-version
    // invariant: saved-game-reader
    // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
    // decision: D-546 "A journey that goes on ends at the carrying as a safe return to the camp, with both records raised, its practice paid, the camp tile's too if saved before the records, and no use of the resurrection taken"
    // decision: D-1230 "The saved game state holds all the things of „Idź”, and an „Idź” from an older one enters with its one thing."
    assert.deepEqual(loadSavedGame(structuredClone(older)), {
      ok: false,
      reason: "version",
    });
    const { state, report } = carried(older);
    assert.equal(report.rescued, false);
    assert.deepEqual(report.lost, []);
    // These versions are written without the branch since taken out of the data, so no tree is emptied.
    assert.deepEqual(report.emptiedTrees, []);
    assert.equal(report.fightChanged, false);
    assert.deepEqual(characterNames(state), ["Ala", "Ola", "Ewa", "Ula"]);
    assert.deepEqual(
      state.programs.slice(0, -1).map(({ program }) => program),
      game.programs.map(({ program }) => program),
    );
    const [changed] = game.run.copy.functions;
    assert.deepEqual(state.functions, [
      ...game.functions,
      { ...changed, id: 8, name: "Jedzenie (2)" },
    ]);
    const walks = state.programs
      .flatMap(({ program }) => program.groups.flatMap(({ rules }) => rules))
      .map(({ action }) => action)
      .filter(({ besides }) => besides !== undefined);
    assert.deepEqual(walks[0], {
      kind: "walkTo",
      resource: "berry",
      besides: [{ resource: "stick" }, { resource: "moss" }],
    });
    assert.equal(report.outingEnded, true);
    assert.equal(state.run, null);
    assert.equal(report.journeyReturned, true);
    // Its copy had no unsaved change, so the list keeps no program of it.
    assert.equal(report.keptJourneyProgram, null);
    assert.equal("journey" in state, false);
    assert.equal(state.journeyPace, pace);
    assert.deepEqual(state.loops, {});
  });
}

// The journey of each of these documents was 5 tiles out; the other characters had made no journey.
for (const older of [DOCUMENT_OF_55, DOCUMENT_OF_56]) {
  test(`the characters of a document of version ${older.version} start from 0 and 0, but the one whose journey went on`, () => {
    // invariant: saved-game-reader
    // decision: D-1531 "Both records stay with the character when its saved game state is carried to a new version"
    const { state } = carried(older);
    assert.deepEqual(
      state.team.characters.map(({ farthest, farthestReturn }) => [
        farthest,
        farthestReturn,
      ]),
      [
        [0, 0],
        [0, 0],
        [0, 0],
        [5, 5],
      ],
    );
  });
}

for (const older of [DOCUMENT_OF_51, DOCUMENT_OF_52, DOCUMENT_OF_53]) {
  test(`the document of version ${older.version} keeps the stew of its chest, its „Las — wykrot” solved and the rule that cooks the stew`, () => {
    // decision: D-206 "A saved game state carries the version number of its shape, and the game loads whole only a saved game state whose version is the game's current one"
    const { state } = carried(older);
    assert.equal(state.team.chest.pieces.stew, 2);
    assert.ok(state.solvedMaps.includes("forestUprooted"));
    const actions = state.programs
      .flatMap(({ program }) => program.groups.flatMap(({ rules }) => rules))
      .map(({ action }) => action);
    assert.ok(
      actions.some(({ kind, item }) => kind === "cookPot" && item === "stew"),
    );
  });
}

// Catches a carrying that gives a dish, its recipe or a solving of a map which its version did not have.
test("the document of version 52 brings neither of the two dishes nor of the two maps that came after it", () => {
  const { state } = carried(DOCUMENT_OF_52);
  assert.deepEqual(state.solvedMaps, [
    "forestEdge",
    "forest",
    "forestUprooted",
  ]);
  for (const dish of ["pemmican", "herbBroth"]) {
    assert.equal(state.understanding.items.includes(dish), false, dish);
    assert.equal(state.team.chest.pieces[dish] ?? 0, 0, dish);
  }
});

for (const older of [DOCUMENT_OF_44, DOCUMENT_OF_45, DOCUMENT_OF_46]) {
  test(`„Kopnij w łapę” of version ${older.version} is carried as „Kopnij” in a function and in the copy of the map run, and a loop whose program holds it ends as any other`, () => {
    // invariant: saved-game-reader
    // decision: D-1244 "A game carried from before that fight holds „Kopnij” wherever its programs held „Kopnij w łapę”."
    const withAction = (kind) =>
      edited(older, (game) => {
        const { copy } = game.run;
        for (const { rules } of [
          game.functions[0],
          copy.functions[0],
          copy.program.groups[0],
          game.loops[2].program.groups[0],
        ])
          rules[0].action = { kind };
      });
    const answer = carried(withAction("kickPaw"));
    const { state, report } = answer;
    assert.deepEqual(report.lost, []);
    const kick = { kind: "kick" };
    assert.deepEqual(state.functions[0].rules[0].action, kick);
    // The function the map run changed stands last, as the kept program does.
    assert.deepEqual(state.functions.at(-1).rules[0].action, kick);
    const { groups } = state.programs.at(-1).program;
    assert.deepEqual(groups[0].rules[0].action, kick);
    assert.deepEqual(answer, carried(withAction("kick")));
  });

  test(`a map run of version ${older.version} in a fight ends as one with no fight`, () => {
    // invariant: saved-game-reader
    // decision: D-546 "The manual map run and the earning loops of a carried game (D-206) end: every character gets its gear back as at the end of a map run"
    // The shape a run in a fight had: no action under way, and a last fight with no result yet.
    const document = edited(older, ({ run }) => {
      const { minute } = run;
      const fight = {
        creatureId: "wolf",
        attackMinute: minute,
        resolveMinute: minute + 5,
      };
      run.current = null;
      run.activeCombat = fight;
      run.lastCombat = { ...fight, result: null };
    });
    const answer = carried(document);
    assert.equal(answer.report.outingEnded, true);
    assert.equal(answer.state.run, null);
    assert.deepEqual(answer, carried(older));
  });

  test(`a player of version ${older.version} who knows a creature knows „Przeciwnik szykuje” and „Wytrzymałość” after the carrying, and one who knows none does not`, () => {
    // invariant: saved-game-reader
    // decision: D-548 "An attack of any creature (D-128) is such an event of an entry too, and any creature the Understanding holds proves it."
    const ofFight = ["opponentPrepares", "staminaBelow"];
    const knownWith = (creatures) => {
      const document = edited(older, (game) => {
        game.understanding.creatures = creatures;
        for (const id of ofFight)
          assert.ok(!game.understanding.conditions.includes(id), id);
      });
      const { conditions } = carried(document).state.understanding;
      return ofFight.filter((id) => conditions.includes(id));
    };
    assert.deepEqual(knownWith(["wolf"]), ofFight);
    assert.deepEqual(knownWith([]), []);
  });
}

test("the variables of the functions, their marks and the values of the uses stay in the game carried from the current version", () => {
  // invariant: saved-game-reader
  // decision: D-1209 "With the functions the reader of D-206 carries their variables and the values of their uses, and a function or a use from a saved game state older than the variables enters unchanged."
  const { game } = DOCUMENT;
  const { state, report } = carried(DOCUMENT);
  assert.deepEqual(report.lost, []);
  const [changed] = game.run.copy.functions;
  assert.deepEqual(state.functions, [
    ...game.functions,
    { ...changed, id: 8, name: "Jedzenie (2)" },
  ]);
  assert.deepEqual(
    state.programs.slice(0, -1).map(({ program }) => program),
    game.programs.map(({ program }) => program),
  );
  const uses = state.programs
    .at(-1)
    .program.groups.flatMap(({ rules }) => rules)
    .map(({ action }) => action)
    .filter((action) => "use" in action);
  assert.deepEqual(uses, [
    { use: 8, values: { 1: "berry", 2: 30 } },
    { use: 8, values: { 1: { gone: "tłuk" }, 2: 45 } },
  ]);
});

test("the dish, the actions and the condition of those fed stay in the game carried from the current version", () => {
  // invariant: saved-game-reader
  // decision: D-206 "Carried are the characters with their gear, practice, branches and completed maps, the chest"
  const document = edited(DOCUMENT, (game) => {
    game.team.chest.pieces.mushroomsWithBerries = 3;
    game.understanding.items.push("mushroomsWithBerries");
    game.understanding.actions.push("walkToWanderers", "feed");
    game.understanding.conditions.push("fedSatietyBelow");
    game.solvedMaps.push("forestDeep", "forestCrossroads");
  });
  const { state, report } = carried(document);
  assert.deepEqual(report.lost, []);
  assert.equal(state.team.chest.pieces.mushroomsWithBerries, 3);
  assert.ok(state.understanding.items.includes("mushroomsWithBerries"));
  for (const action of ["walkToWanderers", "feed"])
    assert.ok(state.understanding.actions.includes(action), action);
  assert.ok(state.understanding.conditions.includes("fedSatietyBelow"));
  assert.ok(state.solvedMaps.includes("forestCrossroads"));
  const { rules } = state.programs.find(
    ({ name }) => name === "Trzy czasowniki",
  ).program.groups[0];
  const held = rules.map(({ condition, action }) => [condition, action]);
  assert.deepEqual(held.slice(-2), [
    [
      { kind: "fedSatietyBelow", value: 40 },
      { kind: "feed", item: "mushroomsWithBerries" },
    ],
    [{ kind: "always" }, { kind: "walkToWanderers" }],
  ]);
});
