// The switch „Czekaj na komplet” of the trip plan, the key `waitForAll`. Expectations come from D-179,
// D-182, D-206 and D-442 in foundations/decisions.md, written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { carriedPrograms } from "../../dist/browser/sim/carried-programs.js";
import { contentFingerprint } from "../../dist/browser/sim/judging-record.js";
import {
  checkProgram,
  checkStoredProgram,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import {
  copyProgram,
  createProgram,
  editProgram,
} from "../../dist/browser/sim/programs.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { programWithRules } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

const T0 = 1_760_000_000_000;

/** A program with no rule whose trip plan takes one berry, with `switched` beside its lists. */
const planned = (switched = {}) => ({
  ...programWithRules([]),
  tripPlan: {
    take: [{ item: "berry", count: 1 }],
    bring: [],
    ...switched,
  },
});

const NOT_THE_SWITCH = [false, "true", 1, 0, null, undefined, {}];

test("a program with `waitForAll: true` passes the check and keeps the key, one without it gains none", () => {
  // decision: D-179 "The trip plan holds a switch: with „Wchodź z tym, co jest”, which a new program has, a map run starts with what the chest gives, and with „Czekaj na komplet” only once the chest holds everything of the list „Zabierz” that the map lets in and the backpack holds."
  for (const check of [
    (value) => checkProgram(value, null),
    (value) => checkStoredProgram(value),
  ]) {
    assert.deepEqual(
      check(planned({ waitForAll: true })).tripPlan,
      planned({ waitForAll: true }).tripPlan,
    );
    assert.deepEqual(Object.keys(check(planned()).tripPlan), ["take", "bring"]);
  }
});

test("a program with any other value of `waitForAll` is refused", () => {
  // invariant: saved-game-reader
  for (const value of NOT_THE_SWITCH) {
    const held = planned({ waitForAll: value });
    assert.throws(() => checkProgram(held, null), ProgramCheckError);
    assert.throws(() => checkStoredProgram(held), ProgramCheckError);
  }
});

test("a camp program with the switch is refused, by the editor and as a stored one", () => {
  // decision: D-182 "The program of a new game and a newly created map program have both trip lists empty, and a camp program has no trip plan."
  const camp = {
    ...programWithRules([]),
    tripPlan: { take: [], bring: [], waitForAll: true },
  };
  assert.throws(
    () => checkProgram(camp, null, null, "camp"),
    ProgramCheckError,
  );
  assert.throws(() => checkStoredProgram(camp, "camp"), ProgramCheckError);
});

/** A knowing game whose program 1 holds `content`. */
const holding = (content) => editProgram(newKnowingGame(), 1, content).state;

test("a copy of a program has the switch, and the saved game state keeps it", () => {
  const copied = copyProgram(holding(planned({ waitForAll: true })), 1).state;
  const document = JSON.parse(
    JSON.stringify(savedGame({ ...copied, saveTimeMs: T0 })),
  );
  const loaded = loadSavedGame(document);
  assert.equal(loaded.ok, true);
  assert.deepEqual(
    loaded.state.programs.map((saved) => saved.program.tripPlan.waitForAll),
    [true, true],
  );
});

test("a change of the switch alone raises the content revision and changes the fingerprint", () => {
  // decision: D-442 "Each program of the player's list carries a content revision, a whole number kept with its number, its name and its content: 0 when the program is made — the first program of a new game, a program created, a program „Kopiuj” appends (D-167), a copy saved or kept as a new program (D-546) and a program carried from a saved game state (D-206) — and one higher at each save into the program after which its rules, its rule groups with their order or its trip plan differ from what they were, the rule the game writes at the first chill (D-123) and the rule the step of the first rule of the tutorial writes (D-482) included."
  const before = holding(planned());
  const waiting = editProgram(before, 1, planned({ waitForAll: true })).state;
  const back = editProgram(waiting, 1, planned()).state;
  const states = [before, waiting, back];
  assert.deepEqual(
    states.map((state) => state.programs[0].contentRevision),
    [1, 2, 3],
  );
  const prints = states.map((state) =>
    contentFingerprint(state.programs[0].program),
  );
  assert.notEqual(prints[1], prints[0]);
  assert.equal(prints[2], prints[0]);
});

/** What the reader of an older saved game state gives of one program of `kind` named „Las”. */
const carried = (kind, content) =>
  carriedPrograms(
    [{ id: 1, name: "Las", kind, program: content, contentRevision: 7 }],
    2,
  );

const carriedPlan = (kind, content) =>
  carried(kind, content).programs.find(({ name }) => name === "Las").program
    .tripPlan;

test("the reader keeps the switch in a map program and gives a program without it none", () => {
  // decision: D-206 "Carried are the characters with their gear, practice, branches and completed maps, the chest, the spent uses of the resurrection, the Understanding, the opened maps, the programs with their kinds and trip plans"
  // decision: D-182 "The switch of the trip plan of a new program, and of one from a saved game state that holds no switch, stands at „Wchodź z tym, co jest” (D-179)."
  // invariant: saved-game-reader
  assert.deepEqual(
    carriedPlan("map", planned({ waitForAll: true })),
    planned({ waitForAll: true }).tripPlan,
  );
  assert.deepEqual(carriedPlan("map", planned()), planned().tripPlan);
});

test("the reader drops the switch from a camp program", () => {
  // decision: D-182 "The program of a new game and a newly created map program have both trip lists empty, and a camp program has no trip plan."
  // invariant: saved-game-reader
  for (const value of [true, "yes"])
    assert.deepEqual(carriedPlan("camp", planned({ waitForAll: value })), {
      take: [],
      bring: [],
    });
});

test("a map program with a value that is no switch is lost by its name", () => {
  // decision: D-206 "A bad or unknown value takes with it only the thing it belongs to"
  // invariant: saved-game-reader
  for (const value of [false, "true", null])
    assert.deepEqual(carried("map", planned({ waitForAll: value })).lost, [
      "Las",
    ]);
});

test("a new program holds no switch", () => {
  // decision: D-182 "The switch of the trip plan of a new program, and of one from a saved game state that holds no switch, stands at „Wchodź z tym, co jest” (D-179)."
  const { programs } = createProgram(newKnowingGame()).state;
  assert.deepEqual(
    programs.map((saved) => Object.keys(saved.program.tripPlan)),
    [
      ["take", "bring"],
      ["take", "bring"],
    ],
  );
});
