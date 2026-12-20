// Invariant character-team: Every character belongs to exactly one team.
//
// The simulation is driven through its public functions of the built game: `newGame`,
// `createCharacter`, `setProgram`, `send`, `advanceMinutes`, `restart` and `end` of `game.js`,
// `startLoop`, `advanceLoopRun`, `endLoopRun`, `stopLoop` and `catchUp` of `loop.js`, and the load
// of a saved game state (`savedGame` and `loadSavedGame` of `saved-game.js`, as the `reload` step:
// the state stamped with a save time, written as a document, read as the JSON text it becomes and
// loaded). After every input the check records the JSON of the whole game state, or, where the
// function threw or the load refused, the error and the state as it stood before.
// The `newGame` step starts from a game whose Understanding holds everything the built data
// modules list, as `newKnowingGame` of `understanding-fixture.mjs` gives it, so that the rules of
// the program stay what the check drives.
//
// Reading of the sentence:
// - a character: an entry of a team's list of characters, the character a map run carries, which
//   names a character by its `id` — the map run the player sends a character to and the map run
//   of each earning loop — and the character number each earning loop stands under;
// - a team: the game state's one team, `team`, with its list `characters`;
// - belongs to exactly one team: each id of a team's list stands once in the lists of all teams
//   taken together, and the id of the map run's character, of each earning loop's and the number
//   each earning loop stands under stand once in them.
//
// Scenario (written out below): a new game, three characters created, two of them under the same
// name and one typed with white space around it, a send of the second character to the map Las
// (`forest`), 30 game minutes, a restart, an end, a send of the third character, a character
// created during that map run, an end.
//
// Scenario of the load and the earning loops (written out below): a new game, three characters
// created, an earning loop of the first on Skraj lasu (`forestEdge`), a load, a send of the second
// to Las beside the earning loop, the earning loop's map run to its end and the end taken, a load
// with a map run and an earning loop at once, a character created, an earning loop of the fourth,
// a load, the catch-up of 400 game minutes from the load's save time, which takes the earning
// loops through a death each, a load, the end of the map run and a last load; after every one of
// them the team holds the characters it held.
//
// Controls, so the check can fail: sends of character ids no team holds — 0, the next id not yet
// given, the id written as a string, none — must each be refused, leaving the game state as it
// stood, while a send of a character of the team is taken; a send of another id the simulation
// took would give a map run whose character belongs to no team. Starts of an earning loop for such
// ids must each be refused with the very state, while the start for a character of the team is
// taken. Documents of a game with a map run and an earning loop, each altered so that an earning
// loop or the map run names a character no team holds, the id of a map run's character is a
// string or absent, or two entries of the team's list bear one id, must each be refused by the
// load, leaving the game state as it stood, while the document unaltered is loaded. The reading
// must flag made-up states of the same kinds. The scenarios must create more than one character,
// two of them sharing a name, and send two different characters, so the compared ids are not
// trivial.
//
// Does NOT cover: a game state no function of the simulation returned; maps other than Las and
// Skraj lasu.
import assert from "node:assert/strict";
import { test } from "node:test";
import * as game from "../../dist/browser/sim/game.js";
import * as loop from "../../dist/browser/sim/loop.js";
import * as saved from "../../dist/browser/sim/saved-game.js";
import { programWithRules } from "./program-fixture.mjs";
import {
  completedByAll,
  newKnowingGame,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

const T = 1760000000000;
const T_OTHER = 1760000123456;
const ALWAYS = { kind: "always" };
const PROGRAM = programWithRules([
  { condition: ALWAYS, action: { kind: "explore" } },
  { condition: ALWAYS, action: { kind: "wander" } },
]);

/** The ids `send` takes for the map Las and the given character. */
function sent(characterId) {
  return { mapId: "forest", characterId };
}

// Characters take the ids 1, 2, 3 … in the order they are created.
const STEPS = [
  ["newGame"],
  ["setProgram", PROGRAM],
  ["createCharacter", "Ala"],
  ["createCharacter", "  Ola "],
  ["createCharacter", "Ala"],
  ["send", sent(2), T],
  ["advanceMinutes", 30],
  ["restart"],
  ["end"],
  ["send", sent(3), T_OTHER],
  ["createCharacter", "Ela"],
  ["advanceMinutes", 5],
  ["end"],
];
const REFUSED_SENDS = [sent(0), sent(4), sent("1"), { mapId: "forest" }];
const CONTROL_STEPS = [
  ["newGame"],
  ["setProgram", PROGRAM],
  ["createCharacter", "Ala"],
  ["createCharacter", "Ola"],
  ["createCharacter", "Ela"],
  ...REFUSED_SENDS.map((ids) => ["send", ids, T]),
  ["send", sent(1), T],
];

// The earning loops are on Skraj lasu (`forestEdge`), the one map the new game of the scenarios
// has solved. A game minute of an earning loop passes in 60 real seconds.
const LOOP_MINUTE_MS = 60000;
const CATCH_UP_MINUTES = 400;

/** The ids `startLoop` takes for Skraj lasu and the given character. */
function looped(characterId) {
  return { mapId: "forestEdge", characterId };
}

// Characters take the ids 1, 2, 3, 4 in the order they are created.
const LOAD_AT = T + 5000;
const LOOP_STEPS = [
  ["newGame"],
  ["setProgram", PROGRAM],
  ["createCharacter", "Ala"],
  ["createCharacter", "  Ola "],
  ["createCharacter", "Ala"],
  ["startLoop", looped(1), T],
  ["reload", T + 1000],
  ["send", sent(2), T_OTHER],
  ["advanceLoopRun", 1, 5000],
  ["endLoopRun", 1, T + 2000],
  ["reload", T + 3000],
  ["createCharacter", "Ela"],
  ["startLoop", looped(4), T + 4000],
  ["reload", LOAD_AT],
  ["catchUp", LOAD_AT + CATCH_UP_MINUTES * LOOP_MINUTE_MS],
  ["reload", LOAD_AT + CATCH_UP_MINUTES * LOOP_MINUTE_MS],
  ["end"],
  ["reload", LOAD_AT + CATCH_UP_MINUTES * LOOP_MINUTE_MS + 1000],
];

const REFUSED_LOOP_STARTS = [
  looped(0),
  looped(4),
  looped("1"),
  { mapId: "forestEdge" },
];
const LOOP_CONTROL_STEPS = [
  ["newGame"],
  ["setProgram", PROGRAM],
  ["createCharacter", "Ala"],
  ["createCharacter", "Ola"],
  ["createCharacter", "Ela"],
  ...REFUSED_LOOP_STARTS.map((ids) => ["startLoop", ids, T]),
  ["startLoop", looped(1), T],
];

// A game with the earning loop of character 1 and the map run of character 2, saved and altered at
// one place each, so that the document names a character no team holds or one twice. An
// alteration is a path of keys and list places from the top of the document, and a value set, a
// key renamed or a key removed there.
const ALTERED_DOCUMENTS = [
  [
    "an earning loop under a character no team holds",
    [{ path: ["game", "loops", "1"], rename: "9" }],
  ],
  [
    "an earning loop's map run carrying a character no team holds",
    [{ path: ["game", "loops", "1", "run", "character", "id"], set: 9 }],
  ],
  [
    "an earning loop's map run carrying a character id written as a string",
    [{ path: ["game", "loops", "1", "run", "character", "id"], set: "1" }],
  ],
  [
    "an earning loop's map run carrying no character id",
    [{ path: ["game", "loops", "1", "run", "character", "id"], remove: true }],
  ],
  [
    "a map run carrying a character no team holds",
    [{ path: ["game", "run", "character", "id"], set: 9 }],
  ],
  [
    "a map run carrying a character id written as a string",
    [{ path: ["game", "run", "character", "id"], set: "2" }],
  ],
  [
    "two entries of the team's list under one id",
    [{ path: ["game", "team", "characters", 2, "id"], set: 1 }],
  ],
];
const LOAD_CONTROL_STEPS = [
  ["newGame"],
  ["setProgram", PROGRAM],
  ["createCharacter", "Ala"],
  ["createCharacter", "Ola"],
  ["createCharacter", "Ela"],
  ["startLoop", looped(1), T],
  ["send", sent(2), T_OTHER],
  ...ALTERED_DOCUMENTS.map(([, changes]) => [
    "reloadAltered",
    T + 1000,
    changes,
  ]),
  ["reload", T + 1000],
];

/** The saved document of a game state stamped with a save time, as the JSON text it becomes. */
function savedDocument(state, nowMs) {
  return JSON.parse(
    JSON.stringify(saved.savedGame(game.withSaveTime(state, nowMs))),
  );
}

/** One alteration of a document: a value set, a key renamed or a key removed. */
function alter(document, { path, set, rename, remove }) {
  let at = document;
  for (const part of path.slice(0, -1)) at = at[part];
  const last = path[path.length - 1];
  if (remove) delete at[last];
  else if (rename !== undefined) {
    at[rename] = at[last];
    delete at[last];
  } else at[last] = set;
}

function load(document) {
  const loaded = saved.loadSavedGame(document);
  if (!loaded.ok) {
    throw new Error(`the load refused the document as ${loaded.reason}`);
  }
  return loaded.state;
}

function apply(name, state, args) {
  if (name === "newGame") return withEdgeSolved(newKnowingGame());
  if (name === "reload") return load(savedDocument(state, args[0]));
  if (name === "reloadAltered") {
    const document = savedDocument(state, args[0]);
    for (const alteration of args[1]) alter(document, alteration);
    return load(document);
  }
  const step = game[name] ?? loop[name];
  const after = step(state, ...args).state;
  // Each character completed Skraj lasu, the one solved map, so that its earning loop starts there.
  return name === "createCharacter" ? completedByAll(after) : after;
}

/** The JSON of the whole game state after each step, with the error of a step that threw. */
function drive(steps) {
  let state;
  const records = [];
  for (const [name, ...args] of steps) {
    let error = null;
    try {
      state = apply(name, state, args);
    } catch (thrown) {
      error = String(thrown);
    }
    records.push({
      step: name,
      error,
      state: JSON.parse(JSON.stringify(state)),
    });
  }
  return records;
}

/** The id of every entry of the team's list of characters, in order. */
function teamIds(state) {
  return state.team.characters.map((character) => character.id);
}

function count(list, value) {
  return list.filter((entry) => entry === value).length;
}

/** What breaks the sentence in one recorded state, as messages. */
function membershipErrors(index, record) {
  const state = record.state;
  const ids = teamIds(state);
  const where = `step ${index} (${record.step})`;
  const found = [...new Set(ids)]
    .filter((id) => count(ids, id) !== 1)
    .map(
      (id) =>
        `${where}: the character ${JSON.stringify(id)} stands ${count(ids, id)} times in the lists of the teams`,
    );
  if (state.run !== null && state.run !== undefined) {
    const carried = state.run.character.id;
    if (count(ids, carried) !== 1) {
      found.push(
        `${where}: the map run's character ${JSON.stringify(carried)} stands ${count(ids, carried)} times in the lists of the teams`,
      );
    }
  }
  const numbers = ids.map(String);
  for (const [key, entry] of Object.entries(state.loops ?? {})) {
    const carried = entry.run.character.id;
    if (count(ids, carried) !== 1) {
      found.push(
        `${where}: the character ${JSON.stringify(carried)} of the map run of the earning loop ${key} stands ${count(ids, carried)} times in the lists of the teams`,
      );
    }
    if (count(numbers, key) !== 1) {
      found.push(
        `${where}: the earning loop stands under the character ${key}, which stands ${count(numbers, key)} times in the lists of the teams`,
      );
    }
  }
  return found;
}

function allMembershipErrors(records) {
  return records.flatMap((record, index) => membershipErrors(index, record));
}

test("every character of every state belongs to one team", () => {
  // invariant: character-team
  // decision: D-56 "A map run names the team's character it carries by that number"
  const records = drive(STEPS);
  assert.equal(records.length, STEPS.length);
  assert.deepEqual(
    records.filter((record) => record.error).map((record) => record.error),
    [],
    "a step of the scenario was refused",
  );
  assert.deepEqual(allMembershipErrors(records), []);
  const last = records[records.length - 1].state;
  assert.deepEqual(
    last.team.characters.map((character) => character.name),
    ["Ala", "Ola", "Ala", "Ela"],
    "the scenario does not hold the characters it is meant to",
  );
  const carried = new Set(
    records
      .filter((record) => record.state.run)
      .map((record) => record.state.run.character.id),
  );
  assert.deepEqual(
    carried,
    new Set([2, 3]),
    "the scenario does not send two different characters",
  );
});

test("a send of a character no team holds is refused", () => {
  // invariant: character-team
  // decision: D-56 "A map run names the team's character it carries by that number"
  const records = drive(CONTROL_STEPS);
  assert.deepEqual(allMembershipErrors(records), []);
  const first = CONTROL_STEPS.length - REFUSED_SENDS.length - 1;
  const before = records[first - 1].state;
  REFUSED_SENDS.forEach((ids, offset) => {
    const record = records[first + offset];
    assert.notEqual(
      record.error,
      null,
      `the send of ${JSON.stringify(ids)} was taken`,
    );
    assert.deepEqual(
      record.state,
      before,
      `the refused send of ${JSON.stringify(ids)} changed the game`,
    );
  });
  const taken = records[records.length - 1];
  assert.equal(
    taken.error,
    null,
    "the send of a character of the team was refused",
  );
  assert.equal(taken.state.run.character.id, 1);
});

test("every character through a load and an earning loop belongs to one team", () => {
  // invariant: character-team
  const records = drive(LOOP_STEPS);
  assert.equal(records.length, LOOP_STEPS.length);
  assert.deepEqual(
    records
      .map((record, index) => [index, record.step, record.error])
      .filter(([, , error]) => error),
    [],
    "a step of the scenario was refused",
  );
  assert.deepEqual(allMembershipErrors(records), []);
  assert.deepEqual(
    records[records.length - 1].state.team.characters.map(
      (character) => character.name,
    ),
    ["Ala", "Ola", "Ala", "Ela"],
    "the scenario does not hold the characters it is meant to",
  );
  const looping = new Set(
    records.flatMap((record) => Object.keys(record.state.loops).map(Number)),
  );
  assert.deepEqual(
    looping,
    new Set([1, 4]),
    "the scenario does not put two characters into earning loops",
  );
  const beside = records.flatMap((record, index) =>
    record.state.run && Object.keys(record.state.loops).length > 0
      ? [index]
      : [],
  );
  assert.ok(
    beside.length > 0,
    "no state of the scenario holds a map run and an earning loop at once",
  );
  const loaded = records.flatMap((record, index) =>
    record.step === "reload" ? [index] : [],
  );
  assert.ok(
    loaded.some((index) => beside.includes(index)),
    "no load of the scenario brings back a map run and an earning loop at once",
  );
  assert.ok(
    loaded
      .slice(0, 3)
      .some((index) => Object.keys(records[index].state.loops).length > 0),
    "no load of the scenario brings back an earning loop",
  );
  const caught = records.findIndex((record) => record.step === "catchUp");
  for (const key of ["1", "4"]) {
    assert.ok(
      records[caught].state.loops[key].runNumber >
        records[caught - 1].state.loops[key].runNumber,
      "the catch-up carries an earning loop through no end of a map run",
    );
  }
});

test("a start of an earning loop for a character no team holds is refused", () => {
  // invariant: character-team
  const records = drive(LOOP_CONTROL_STEPS);
  assert.deepEqual(allMembershipErrors(records), []);
  const first = LOOP_CONTROL_STEPS.length - REFUSED_LOOP_STARTS.length - 1;
  const before = records[first - 1].state;
  REFUSED_LOOP_STARTS.forEach((ids, offset) => {
    const record = records[first + offset];
    assert.equal(
      record.error,
      null,
      `the start for ${JSON.stringify(ids)} threw`,
    );
    assert.deepEqual(
      record.state,
      before,
      `the refused start for ${JSON.stringify(ids)} changed the game`,
    );
  });
  const taken = records[records.length - 1];
  assert.equal(
    taken.error,
    null,
    "the start for a character of the team threw",
  );
  assert.deepEqual(
    Object.keys(taken.state.loops).sort(),
    ["1"],
    "the start for a character of the team was refused",
  );
  assert.equal(taken.state.loops["1"].run.character.id, 1);
});

test("a load naming a character no team holds or one twice is refused", () => {
  // invariant: character-team
  const records = drive(LOAD_CONTROL_STEPS);
  assert.deepEqual(allMembershipErrors(records), []);
  const first = LOAD_CONTROL_STEPS.length - ALTERED_DOCUMENTS.length - 1;
  const before = records[first - 1].state;
  assert.deepEqual(
    Object.keys(before.loops).sort(),
    ["1"],
    "the game saved holds no earning loop of 1",
  );
  assert.equal(
    before.run.character.id,
    2,
    "the game saved holds no map run of 2",
  );
  ALTERED_DOCUMENTS.forEach(([label], offset) => {
    const record = records[first + offset];
    assert.ok(
      (record.error ?? "").includes("the load refused the document"),
      `the load of a document with ${label} was taken`,
    );
    assert.deepEqual(
      record.state,
      before,
      `the refused load of ${label} changed the game`,
    );
  });
  const taken = records[records.length - 1];
  assert.equal(
    taken.error,
    null,
    "the load of the document unaltered was refused",
  );
  assert.deepEqual(Object.keys(taken.state.loops).sort(), ["1"]);
  assert.equal(taken.state.run.character.id, 2);
});

test("control: the reading flags an earning loop or a map run of no character of the team", () => {
  // invariant: character-team
  const record = (characters, run, loops) => ({
    step: "made up",
    state: {
      team: { characters: characters.map((id) => ({ id })) },
      run,
      loops,
    },
  });
  const loopOf = (character) => ({ run: { character: { id: character } } });

  assert.deepEqual(
    membershipErrors(
      0,
      record([1, 2], { character: { id: 2 } }, { 1: loopOf(1) }),
    ),
    [],
  );
  assert.ok(
    membershipErrors(0, record([1, 2], null, { 1: loopOf(9) })).length > 0,
    "an earning loop whose map run carries no character of the team goes unseen",
  );
  assert.ok(
    membershipErrors(0, record([1, 2], null, { 9: loopOf(1) })).length > 0,
    "an earning loop under a character no team holds goes unseen",
  );
  assert.ok(
    membershipErrors(0, record([1, 2], null, { 1: loopOf("1") })).length > 0,
    "an earning loop whose map run carries the id as a string goes unseen",
  );
  assert.ok(
    membershipErrors(0, record([1, 1], null, { 1: loopOf(1) })).length > 0,
    "a character of the team listed twice goes unseen",
  );
});
