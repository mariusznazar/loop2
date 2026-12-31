// The state of the camp in the saved game state: what the strict load takes and refuses of it, what
// the reader of saved game states carries of it (D-206), and the entry of a character with none.
import assert from "node:assert/strict";
import { test } from "node:test";
import { campCharacterOf, newCamp } from "../../dist/browser/sim/camp-state.js";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { newGame } from "../../dist/browser/sim/game.js";
import { catchUp } from "../../dist/browser/sim/loop.js";
import { streamState } from "../../dist/browser/sim/random.js";
import { loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { DOCUMENT_OF_35 } from "./carried-document-35.mjs";
import { DOCUMENT_OF_36 } from "./carried-document-36.mjs";
import { DOCUMENT } from "./saved-game-fixture.mjs";

const NOW = 1_760_000_100_000;

/** A camp with an action going on, stops and a line of the report. */
const CAMP = {
  campfireMinutes: 95,
  emberMinutesLeft: 0,
  embersUsed: false,
  leaveAtLeast: { stick: 3, berry: 60 },
  characters: {
    1: {
      satiety: 41.5,
      natureEnergy: 0,
      seed: 4294967295,
      pieceRandom: 7,
      flintRandom: 8,
      cookingRandom: 9,
      dressingRandom: 12,
      dish: { item: "berrySoup", minutesLeft: 60 },
      current: {
        action: { kind: "eat", item: "berry" },
        minutes: 5,
        minutesLeft: 5,
      },
      stop: null,
    },
    2: {
      satiety: 0,
      natureEnergy: 100,
      seed: 1,
      pieceRandom: 2,
      flintRandom: 3,
      cookingRandom: 10,
      dressingRandom: 13,
      dish: null,
      current: null,
      stop: { kind: "hunger", cause: "noRule" },
    },
    3: {
      satiety: 100,
      natureEnergy: 12.25,
      seed: 0,
      pieceRandom: 0,
      flintRandom: 0,
      cookingRandom: 0,
      dressingRandom: 0,
      dish: null,
      current: null,
      stop: { kind: "fire", noEnergy: true },
    },
  },
  report: [
    {
      characterId: 2,
      minutes: 30,
      made: { rope: 2 },
      practice: { eating: 4 },
      stops: [
        { stop: { kind: "leave", item: "stick" }, minutes: 10 },
        { stop: { kind: "full" }, minutes: 0 },
        { stop: { kind: "missing", item: "berry" }, minutes: 20 },
      ],
    },
  ],
};

/** The full document of the current version with `edit` applied to a copy of `CAMP` in it. */
function withCamp(edit = () => {}) {
  const document = structuredClone(DOCUMENT);
  document.game.camp = structuredClone(CAMP);
  edit(document.game.camp, document.game);
  return document;
}

test("a full camp loads as it stands", () => {
  const loaded = loadSavedGame(withCamp());
  assert.equal(loaded.ok, true);
  assert.deepEqual(loaded.state.camp, CAMP);
});

test("each other stop and each cause of hunger loads as it stands", () => {
  for (const stop of [
    { kind: "hunger", cause: "noFood" },
    { kind: "hunger", cause: "other" },
    { kind: "fire", noEnergy: false },
    { kind: "energy" },
    { kind: "full" },
    { kind: "leave", item: "berry" },
    { kind: "missing", item: "stick" },
  ]) {
    const loaded = loadSavedGame(
      withCamp((camp) => (camp.characters[2].stop = structuredClone(stop))),
    );
    assert.deepEqual(loaded.state?.camp.characters[2].stop, stop);
  }
});

// A number above a limit of the balance data is no fault of the build of a document (D-386).
test("a satiety, an energy and a number to leave above the limits of the data load as they stand", () => {
  // invariant: save-version
  // decision: D-386 "The simulation keeps the limits of the balance data at the move that would pass them, not the load, and a game state above such a limit reads as full or exhausted."
  const loaded = loadSavedGame(
    withCamp((camp) => {
      camp.characters[1].satiety = 101;
      camp.characters[1].natureEnergy = 250;
      camp.leaveAtLeast.stick = 61;
    }),
  );
  assert.equal(loaded.ok, true);
  assert.equal(loaded.state.camp.characters[1].satiety, 101);
  assert.equal(loaded.state.camp.characters[1].natureEnergy, 250);
  assert.equal(loaded.state.camp.leaveAtLeast.stick, 61);
});

test("an action under way that no camp program may hold loads as it stands", () => {
  // invariant: save-version
  // decision: D-213 "The load refuses a document only where it is badly formed — a key missing, foreign or not its own, a number of a wrong type or out of its range, an identifier the game's data do not hold, a reference the simulation follows that leads nowhere, a hole in a list, or a count of pieces other than the pieces in the places they stand in — and it loads as it stands a well-formed game state that today's rules and data of the game would not make, trimming and repairing nothing."
  const loaded = loadSavedGame(
    withCamp(
      (camp) => (camp.characters[1].current.action = { kind: "wander" }),
    ),
  );
  assert.deepEqual(loaded.state?.camp.characters[1].current, {
    action: { kind: "wander" },
    minutes: 5,
    minutesLeft: 5,
  });
});

const first = (camp) => camp.characters[1];
const line = (camp) => camp.report[0];
/** Puts `value` under `key` as an own key, `__proto__` included. */
const define = (holder, key, value) =>
  Object.defineProperty(holder, key, { value, enumerable: true });
const entryUnder = (key) => (camp) =>
  define(camp.characters, key, structuredClone(CAMP.characters[1]));

/** Each rule of the load of the camp, by a document that breaks it alone. */
const REFUSED = {
  "no key of the camp": (camp) => delete camp.report,
  "a foreign key of the camp": (camp) => (camp.extra = 0),
  "a foreign key of an entry": (camp) => (first(camp).extra = 0),
  "a key of an entry missing": (camp) => delete first(camp).stop,
  "a character not of the team": entryUnder("9"),
  "the key __proto__ of a character": entryUnder("__proto__"),
  "an inherited name as a character": entryUnder("toString"),
  "a number of a character not canonical": entryUnder("01"),
  "a satiety below 0": (camp) => (first(camp).satiety = -1),
  "a satiety that is no number": (camp) => (first(camp).satiety = null),
  "an energy below 0": (camp) => (first(camp).natureEnergy = -0.5),
  "a campfire below 0": (camp) => (camp.campfireMinutes = -1),
  "a campfire of no whole minute": (camp) => (camp.campfireMinutes = 1.5),
  "a seed above 32 bits": (camp) => (first(camp).seed = 4294967296),
  "a generator of pieces below 0": (camp) => (first(camp).pieceRandom = -1),
  "a generator of the flint of no whole number": (camp) =>
    (first(camp).flintRandom = 0.5),
  "minutes left above the minutes": (camp) =>
    (first(camp).current.minutesLeft = 6),
  "minutes left below 1": (camp) => (first(camp).current.minutesLeft = 0),
  "minutes of an action of no whole number": (camp) =>
    (first(camp).current.minutes = 5.5),
  "an action on an item unknown": (camp) =>
    (first(camp).current.action.item = "nothing"),
  "a stop of no kind": (camp) => (first(camp).stop = { kind: "sleep" }),
  "a cause of hunger of no kind": (camp) =>
    (camp.characters[2].stop.cause = "sleep"),
  "a lack of energy that is no flag": (camp) =>
    (camp.characters[3].stop.noEnergy = 1),
  "a foreign key of a stop": (camp) =>
    (camp.characters[3].stop = { kind: "full", item: "stick" }),
  "a foreign key of a stop for lack of energy": (camp) =>
    (camp.characters[3].stop = { kind: "energy", noEnergy: true }),
  "an item of a stop unknown": (camp) =>
    (first(camp).stop = { kind: "leave", item: "toString" }),
  "an item to leave unknown": (camp) => define(camp.leaveAtLeast, "nothing", 1),
  "the key __proto__ to leave": (camp) =>
    define(camp.leaveAtLeast, "__proto__", 1),
  "an inherited name to leave": (camp) =>
    define(camp.leaveAtLeast, "constructor", 1),
  "0 to leave": (camp) => (camp.leaveAtLeast.stick = 0),
  "a part of a piece to leave": (camp) => (camp.leaveAtLeast.stick = 1.5),
  "a second line of one character": (camp) =>
    camp.report.push(structuredClone(line(camp))),
  "a line of a character not of the team": (camp) =>
    (line(camp).characterId = 9),
  "a line of 0 minutes": (camp) =>
    Object.assign(line(camp), { minutes: 0, stops: [] }),
  "stops above the minutes of the line": (camp) =>
    (line(camp).stops[1].minutes = 1),
  "a made item unknown": (camp) => define(line(camp).made, "__proto__", 1),
  "a made count below 0": (camp) => (line(camp).made.rope = -1),
  "a practice of no skill": (camp) =>
    define(line(camp).practice, "constructor", 1),
  "a minute of a stop below 0": (camp) => (line(camp).stops[1].minutes = -1),
};

test("the load refuses whole as shape a camp that breaks any one of its rules", () => {
  // invariant: save-version
  const loaded = Object.entries(REFUSED).map(([rule, edit]) => [
    rule,
    loadSavedGame(withCamp(edit)),
  ]);
  assert.deepEqual(
    loaded,
    Object.keys(REFUSED).map((rule) => [rule, { ok: false, reason: "shape" }]),
  );
});

test("the reader carries of a refused camp its campfire, what to leave, satiety and energy", () => {
  // invariant: saved-game-reader
  // decision: D-206 "Carried are the characters with their gear, practice, branches and completed maps, the chest, the spent uses of the resurrection, the Understanding, the opened maps, the programs with their kinds and trip plans, the programs assigned to the characters, the hints shown, the archetypes that left a tool (D-541), the pace, the counters of numbers and, of the camp, the minutes its campfire still burns, how many pieces of each item it leaves in the chest and the satiety and nature energy of each character."
  const carried = carriedSave(
    withCamp((camp) => (camp.extra = 0)),
    NOW,
  );
  assert.equal(carried.kind, "carried");
  const { camp } = carried.state;
  assert.equal(camp.campfireMinutes, 95);
  assert.deepEqual(camp.leaveAtLeast, { stick: 3, berry: 60 });
  assert.deepEqual(camp.report, []);
  assert.deepEqual(
    [1, 2, 3].map((id) => [
      camp.characters[id].satiety,
      camp.characters[id].natureEnergy,
      camp.characters[id].current,
      camp.characters[id].stop,
    ]),
    [
      [41.5, 0, null, null],
      [0, 100, null, null],
      [100, 12.25, null, null],
    ],
  );
  assert.notEqual(camp.characters[1].seed, CAMP.characters[1].seed);
});

// Catches a completed manual run whose character comes back with what it set out with.
test("the reader brings the character of a completed manual run back to the camp with the run's satiety and energy", () => {
  // decision: D-1010 "A character comes back from a manual map run that is closed as completed, by „Zakończ”, a reset (D-402) or a carried game (D-206) of a saved game state that holds a camp, with the satiety and nature energy at the end of that run, and from an earning loop with those at the end of its last completed map run."
  // invariant: saved-game-reader
  const carried = (end) =>
    carriedSave(
      withCamp((camp, game) => {
        camp.extra = 0;
        Object.assign(game.run, end);
        game.run.body.satiety = 79.4;
        game.run.natureEnergy = 33;
      }),
      NOW,
    ).state.camp.characters;
  const { id } = DOCUMENT.game.run.character;
  const left = CAMP.characters[id];
  for (const settlement of [null, { kind: "noPractice" }]) {
    const camp = carried({
      completion: { minute: 212 },
      completionSettlement: settlement,
    });
    assert.equal(camp[id].satiety, 79.4);
    assert.equal(camp[id].natureEnergy, 33);
  }
  // A run that goes on and one that ended in a death leave the values the character set out with.
  for (const end of [{}, { death: { minute: 212, cause: "cold" } }]) {
    assert.equal(carried(end)[id].satiety, left.satiety);
    assert.equal(carried(end)[id].natureEnergy, left.natureEnergy);
  }
});

// Catches an entry under a number written another way taking the place of the character's.
test("the reader passes over an entry of the camp under a number written another way", () => {
  // invariant: saved-game-reader
  const carried = carriedSave(
    withCamp((camp) => {
      camp.characters["01"] = { satiety: 3, natureEnergy: 4 };
    }),
    NOW,
  );
  assert.equal(carried.state.camp.characters[1].satiety, 41.5);
  assert.equal(carried.state.camp.characters[1].natureEnergy, 0);
});

test("a value of the camp the reader cannot read becomes the fresh one and is named as no loss", () => {
  // invariant: saved-game-reader
  const sound = carriedSave(
    withCamp((camp) => (camp.extra = 0)),
    NOW,
  );
  const carried = carriedSave(
    withCamp((camp) => {
      camp.campfireMinutes = -1;
      camp.leaveAtLeast = { stick: 0, nothing: 4, berry: 2 };
      camp.characters[1].satiety = "full";
      camp.characters[2].natureEnergy = -3;
      camp.characters[3] = 7;
      camp.characters[9] = structuredClone(CAMP.characters[1]);
    }),
    NOW,
  );
  const { camp } = carried.state;
  assert.equal(camp.campfireMinutes, 0);
  assert.deepEqual(camp.leaveAtLeast, { berry: 2 });
  assert.equal(camp.characters[1].satiety, 100);
  assert.equal(camp.characters[1].natureEnergy, 0);
  assert.equal(camp.characters[2].satiety, 0);
  assert.equal(camp.characters[2].natureEnergy, 100);
  assert.equal(campCharacterOf(carried.state, 3).satiety, 100);
  assert.equal(camp.characters[9], undefined);
  assert.deepEqual(carried.report.lost, sound.report.lost);
});

for (const document of [DOCUMENT_OF_35, DOCUMENT_OF_36])
  test(`a saved game state of version ${document.version} gets an extinguished campfire and full characters`, () => {
    // invariant: saved-game-reader
    const carried = carriedSave(structuredClone(document), NOW);
    assert.deepEqual(carried.state.camp, newCamp());
    const [{ id }] = carried.state.team.characters;
    const entry = campCharacterOf(carried.state, id);
    assert.equal(entry.satiety, 100);
    assert.equal(entry.natureEnergy, 100);
    assert.notDeepEqual(carried.state.campPrograms, {});
  });

// Catches a sword made at the camp by an older camp program, or its rule standing in the way of the next.
test("a camp program of version 36 that names the sword is carried, makes none and works by its next rule", () => {
  // decision: D-992 "The reader of D-206 keeps such an element in its place as one that does not work in this version (D-547), under its name, though it works in a map program."
  const document = structuredClone(DOCUMENT_OF_36);
  const always = { kind: "always" };
  const { program } = document.game.programs.find(({ id }) => id === 5);
  program.groups[0].rules = ["sword", "rope"].map((item, index) => ({
    id: index + 1,
    condition: always,
    action: { kind: "craft", item },
  }));
  // The craftsman, who has the skill of both makings.
  document.game.campPrograms = { 3: 5 };
  Object.assign(document.game.team.chest.pieces, { ore: 6, rope: 1, fiber: 3 });
  const { state } = carriedSave(document, NOW);
  const { rules } = state.programs.find(({ id }) => id === 5).program.groups[0];
  assert.ok(rules[0].action.gone, "the sword is a gone part under its name");
  const { fiber, ore } = state.team.chest.pieces;
  const minutes = (fire, count) =>
    catchUp(
      { ...state, camp: { ...state.camp, campfireMinutes: fire } },
      NOW + count * 60_000,
    ).state;
  // The campfire is extinguished: the work stands, and the reason is told.
  assert.deepEqual(minutes(0, 1).camp.characters[3].stop, {
    kind: "fire",
    noEnergy: false,
  });
  const worked = minutes(100, 11);
  assert.deepEqual(worked.camp.report[0].made, { rope: 1 });
  assert.equal(worked.team.chest.pieces.ore, ore);
  assert.equal(worked.team.chest.pieces.fiber ?? 0, fiber - 3);
  assert.equal(worked.team.chest.pieces.sword, undefined);
});

// Catches the values of a completed manual run carried into a camp its saved game state never had.
test("a completed manual run of a saved game state from before the camp starts its character full", () => {
  // decision: D-1010 "A game carried from a saved game state with no camp, of a version before it, starts every character at the camp full."
  // invariant: saved-game-reader
  const document = structuredClone(DOCUMENT_OF_35);
  Object.assign(document.game.run, {
    completion: { minute: 212 },
    completionSettlement: null,
    death: null,
    natureEnergy: 7,
  });
  document.game.run.body.satiety = 12;
  const { state } = carriedSave(document, NOW);
  const entry = campCharacterOf(state, document.game.run.character.id);
  assert.equal(entry.satiety, 100);
  assert.equal(entry.natureEnergy, 100);
});

test("a new game has an extinguished campfire with no embers, nothing to leave, no entry and no line", () => {
  assert.deepEqual(newGame(NOW).camp, {
    campfireMinutes: 0,
    emberMinutesLeft: 0,
    embersUsed: false,
    leaveAtLeast: {},
    characters: {},
    report: [],
  });
});

test("a character with no entry is fresh, its generators seeded from a camp seed of its own", () => {
  // decision: D-22 "Every random draw of a character's work at the camp comes from generators seeded by the camp seed the game state keeps for that character, one generator for each kind of draw"
  const game = newGame(NOW);
  const entry = campCharacterOf(game, 1);
  const {
    seed,
    pieceRandom,
    flintRandom,
    cookingRandom,
    dressingRandom,
    ...rest
  } = entry;
  assert.deepEqual(rest, {
    satiety: 100,
    natureEnergy: 100,
    dish: null,
    current: null,
    stop: null,
  });
  assert.equal(pieceRandom, streamState(seed, "piece"));
  assert.equal(flintRandom, streamState(seed, "sparing"));
  assert.equal(cookingRandom, streamState(seed, "cooking"));
  assert.equal(dressingRandom, streamState(seed, "dressing"));
  assert.notEqual(campCharacterOf(game, 2).seed, seed);
  assert.notEqual(campCharacterOf(newGame(NOW + 1), 1).seed, seed);
  assert.deepEqual(campCharacterOf(game, 1), entry);
});

test("a character with an entry has that entry", () => {
  const { state } = loadSavedGame(withCamp());
  assert.deepEqual(campCharacterOf(state, 2), CAMP.characters[2]);
});
