// The life of an earning loop in the simulation: it starts, passes game minutes, takes each end of
// a map run at once and stops. The expectations come from D-22 (the seed), D-179 (the trip plan),
// D-183 and D-245 (stopping), D-190 (death), D-200 (a rank bought), D-241 (what the game state
// holds of an earning loop), D-243 (the start) and D-249 (what an earning loop's map run discovers). Where an
// expectation is a relation (an earning loop's map run equals the manual one) no value comes from today's run.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  end,
  newGame,
  programOf,
  send,
  setProgram,
  settleDeath,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { teamAfterDeath } from "../../dist/browser/sim/resurrection.js";
import {
  advanceLoopRun,
  endLoopRun,
  passLoops,
  startLoop,
  stopLoop,
  takeLoopPractice,
  waitingPractice,
} from "../../dist/browser/sim/loop.js";
import { deleteProgram, editProgram } from "../../dist/browser/sim/programs.js";
import { mixSeed, nextSeed } from "../../dist/browser/sim/random.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { branchRank } from "../../dist/browser/sim/skills.js";
import {
  buyBranch,
  takeBackBranch,
} from "../../dist/browser/sim/branch-ranks.js";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame, completedByAll } from "./understanding-fixture.mjs";
import { frozen as deepFreeze } from "./frozen.mjs";

/** A real moment of the browser's clock, in ms. */
const T0 = 1_760_000_000_000;
/** The renewal of one used use of the resurrection, 240 real minutes in ms: 240 × 60 000 (D-190). */
const RENEWAL_MS = 14_400_000;
/**
 * The send at this real moment takes the seed 1946377216 from a new game, on which the empty
 * program dies in game minute 239, of cold (`tests/sim/acceptance.test.mjs`, worked out by hand
 * there), so `startLoop` at this moment seeds the first map run the same.
 */
const COLD_REAL_MS = 1_760_000_800_000;
const COLD_SEED = 1_946_377_216;
const COLD_DEATH_MINUTE = 239;
const FOREST = { mapId: "forest", characterId: 1 };
const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const WANDER = { kind: "wander" };
const HEALTHY = { temperature: 37, satiety: 100, health: 100 };
/** One game minute from a death of cold: chilled, with health the next minute takes away. */
const DYING = { temperature: 30, satiety: 100, health: 0.1 };

const entry = (item, count) => ({ item, count });
const rule = (condition, action) => ({ condition, action });
const below = (kind, value) => ({ kind, value });
const itemBelow = (item, value) => ({ kind: "itemBelow", item, value });
const gather = (resource) => ({ kind: "gather", resource });
const walkTo = (resource) => ({ kind: "walkTo", resource });

const EMPTY = programFromRules();
/** A program that lives through the first 480 game minutes of Las on the seed above. */
const SURVIVING = programFromRules(
  rule(below("satietyBelow", 35), { kind: "eat", item: "berry" }),
  rule(below("temperatureBelow", 36), { kind: "lightCampfire" }),
  rule(below("temperatureBelow", 36.5), {
    kind: "feedCampfire",
    item: "stick",
  }),
  rule(below("temperatureBelow", 35.2), { kind: "walkToCampfire" }),
  rule(below("campfireLeftBelow", 1), { kind: "craftCampfire" }),
  rule(itemBelow("berry", 1), gather("berry")),
  rule(itemBelow("berry", 1), walkTo("berry")),
  rule({ kind: "hereBelow", resource: "berry", value: 1 }, EXPLORE),
  rule(itemBelow("berry", 1), { kind: "wander" }),
  rule(itemBelow("stick", 8), gather("stick")),
  rule(itemBelow("stick", 8), walkTo("stick")),
  rule(below("temperatureBelow", 36), { kind: "lightItem", item: "stick" }),
  rule(ALWAYS, EXPLORE),
  rule({ kind: "awayFromCampfire" }, { kind: "walkToCampfire" }),
  rule(ALWAYS, gather("stick")),
  rule(ALWAYS, gather("berry")),
  rule(ALWAYS, { kind: "wander" }),
);

/** `program` with the trip plan given. */
function withTrip(program, take, bring) {
  return { ...program, tripPlan: { take, bring } };
}

/**
 * A knowing game with Ala (1) and Ola (2) in the team, Las solved, the first program holding
 * `program` and the chest holding `chest`.
 */
function game(program = EMPTY, chest = {}) {
  let state = setProgram(newKnowingGame(), program).state;
  state = createCharacter(state, "Ala").state;
  state = createCharacter(state, "Ola").state;
  return completedByAll({
    ...state,
    solvedMaps: ["forestEdge", "forest"],
    team: { ...state.team, chest: { pieces: chest } },
  });
}

/** `state` with the character `id` changed by `change`. */
function changing(state, id, change) {
  return {
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((character) =>
        character.id === id ? { ...character, ...change } : character,
      ),
    },
  };
}

/**
 * `state` with all three uses of the team's resurrection spent, the first one returning at the real
 * moment `returnMs`: no use is left before that moment, and one is at it.
 */
function usedUpUntil(state, returnMs) {
  return {
    ...state,
    team: {
      ...state.team,
      resurrectionUsesSpent: 3,
      resurrectionNextReturnAtMs: returnMs,
    },
  };
}

/** `state` with the character `id` holding one practice in each skill: practice a death with no resurrection takes. */
function practised(state, id = 1) {
  const [character] = state.team.characters.filter(
    (listed) => listed.id === id,
  );
  return changing(state, id, {
    skills: Object.fromEntries(
      Object.entries(character.skills).map(([skill, held]) => [
        skill,
        { ...held, practice: held.practice + 1 },
      ]),
    ),
  });
}

/** `state` with the map run of the earning loop of character `id` changed by `change`. */
function changingRun(state, id, change) {
  const loop = state.loops[id];
  return {
    ...state,
    loops: {
      ...state.loops,
      [id]: { ...loop, run: { ...loop.run, ...change } },
    },
  };
}

/** The game started in an earning loop of Ala on Las at `realMs`. */
function looping(program = EMPTY, chest = {}, realMs = T0) {
  return startLoop(game(program, chest), FOREST, realMs).state;
}

/** The explore activity of a map run, ending in the next game minute. */
function endingNext(run) {
  return {
    activity: { kind: "rule", ruleId: 1, action: EXPLORE },
    startMinute: run.minute,
    endMinute: run.minute + 1,
    stepTo: null,
  };
}

/**
 * The earning loop of Ala one game minute from a completion: healthy, the streak at 479 of the 480 that
 * solve Las, an exploration ending in the next minute (as `tests/sim/completion.test.mjs` does),
 * carrying `backpack` and having gathered `practice` in the map run.
 */
function oneShort(state, backpack = {}, practice = {}) {
  const run = state.loops[1].run;
  return changingRun(state, 1, {
    body: { ...HEALTHY },
    streak: 479,
    current: endingNext(run),
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, ...backpack },
    },
    practice,
  });
}

/** The earning loop of Ala one game minute from a death of cold. */
function dyingNext(state) {
  return changingRun(state, 1, { body: { ...DYING } });
}

/** The earning loop of `state` with the earning loop's gathered practice set. */
function holding(state, practice) {
  return {
    ...state,
    loops: { ...state.loops, 1: { ...state.loops[1], practice } },
  };
}

/** One game minute passed in Ala's earning loop and its end taken at `nowMs`. */
function passedAndEnded(state, nowMs = T0) {
  return endLoopRun(advanceLoopRun(state, 1, 1).state, 1, nowMs);
}

/** The ids of the fields a `GameMapRun` adds to a `MapRun`. */
const MANUAL_ONLY = [
  "longestStreak",
  "longestFedStreak",
  "minutesByAction",
  "enteredWith",
  "copy",
  "bringPlan",
  "deposited",
  "solvedMapRun",
  "characterCompletedMap",
  "pausedForTutorial",
  "deathSettlement",
  "completionSettlement",
];

/** The plain map run of a manual map run. */
function plainRun(manual) {
  return Object.fromEntries(
    Object.entries(manual).filter(([key]) => !MANUAL_ONLY.includes(key)),
  );
}

const ala = (state) => state.team.characters[0];

test("the first map run of an earning loop goes on the program of its row, from the seed a send takes, and the earning loop holds the content of the program and nothing of its copy", () => {
  // decision: D-22 "The first map run of an earning loop, with none before it, takes a new seed, as a send of a character does"
  // decision: D-241 "The game state holds its earning loops beside the one manual map run, by character number, so a character has at most one, each with the content of the program taken at its start, its map run going on or, in its place, the wait for the things of its list „Zabierz” (D-179), the number of that map run or of the one waited for, the count of its completions and the practice gathered from those completions since the player last took the practice waiting with „Odbierz”"
  // decision: D-243 "The player starts an earning loop with „Puść w pętlę”, which stands in the card „Wyślij na wyprawę” of the page of a map, beside „Oceń na 12 ziarnach”, while the character picked there may run one (D-490), and takes the program of that character's list „Program”, which its click first judges anew (D-439)."
  const state = game(withTrip(EMPTY, [], []));
  const result = startLoop(state, FOREST, T0);
  const loop = result.state.loops[1];
  const sent = send(state, FOREST, T0).state;
  assert.deepEqual(loop.program, state.programs[0].program);
  assert.deepEqual(Object.keys(loop).sort(), [
    "completed",
    "inARow",
    "loopRecord",
    "practice",
    "program",
    "run",
    "runNumber",
  ]);
  assert.equal(loop.runNumber, 1);
  assert.equal(loop.completed, 0);
  assert.equal(loop.inARow, 0);
  assert.equal(loop.loopRecord, 0);
  assert.deepEqual(loop.practice, {});
  assert.equal(loop.run.minute, 0);
  assert.equal(loop.run.mapId, "forest");
  assert.equal(loop.run.character.id, 1);
  // D-22: the first seed is what a send of the same state at the same moment takes, and it is kept.
  assert.equal(loop.run.seed, sent.run.seed);
  assert.equal(loop.run.seed, mixSeed(state.lastSeed, T0));
  assert.equal(result.state.lastSeed, loop.run.seed);
  // The map run is the one a manual send starts: the same layout, body, skills and first activity.
  assert.deepEqual(loop.run, plainRun(sent.run));
  assert.deepEqual(result.events, []);
});

test("starting an earning loop makes its program the map program of the character and the one last entered with, leaves the other characters' programs, drops the stopped line and leaves the counts, the manual map run and other characters as they were", () => {
  // decision: D-243 "For that list the start counts as a send: the program becomes the map program assigned to the character (D-170) and the one with which a character last entered a map"
  // decision: D-244 "The game opens no map of an earning loop's map run, so what the map-run view and the program editor show during a map run stands for a manual map run; the firing counts cover a manual map run, and the start of an earning loop leaves the counts a manual map run left as they were"
  // decision: D-245 "On the character's card and screen, until the next send or start of that character and after a load of the saved game state too, stands in the role `text-secondary` „Pętla zatrzymana · wprawa: {umiejętność} +{n}, …”, or „Pętla zatrzymana” where the earning loop gathered no practice"
  const program = programFromRules(rule(ALWAYS, EXPLORE));
  let state = game(program);
  // A manual map run of Ola ended by „Zakończ” leaves counts beside the first program.
  state = end(send(state, { mapId: "forest", characterId: 2 }, T0).state).state;
  state = {
    ...state,
    mapPrograms: { 1: 9, 2: 1 },
    stoppedLoops: { 1: { exploration: 2 }, 2: { eating: 1 } },
  };
  assert.notEqual(state.ruleCounts, null, "precondition: counts stand");
  const result = startLoop(state, { ...FOREST, programId: 1 }, T0);
  const after = result.state;
  assert.equal(after.lastEnteredProgram, 1);
  assert.deepEqual(after.mapPrograms, { 1: 1, 2: 1 });
  assert.deepEqual(after.stoppedLoops, { 2: { eating: 1 } });
  assert.deepEqual(after.ruleCounts, state.ruleCounts);
  assert.equal(after.countsProgram, state.countsProgram);
  assert.equal(after.run, null);
  assert.deepEqual(after.team.characters, state.team.characters);
  assert.deepEqual(result.events, []);
});

test("an earning loop starts beside a manual map run of another character, which it leaves as it stands", () => {
  // decision: D-241 "The game state holds its earning loops beside the one manual map run, by character number, so a character has at most one, each with the content of the program taken at its start, its map run going on or, in its place, the wait for the things of its list „Zabierz” (D-179), the number of that map run or of the one waited for, the count of its completions and the practice gathered from those completions since the player last took the practice waiting with „Odbierz”"
  const sent = send(game(), { mapId: "forest", characterId: 2 }, T0).state;
  const result = startLoop(sent, FOREST, T0);
  assert.notEqual(result.state, sent);
  assert.equal(result.state.run, sent.run);
  assert.equal(result.state.paused, sent.paused);
  assert.deepEqual(Object.keys(result.state.loops), ["1"]);
});

test("without a program number an earning loop takes the map program assigned to the character, else the suggested one", () => {
  // decision: D-164 "Programs belong to the player, as one list shared by all characters; a character enters a map with the map program assigned to it (D-170), and a manual map run or an earning loop carries out a copy taken at its start"
  // decision: D-243 "The player starts an earning loop with „Puść w pętlę”, which stands in the card „Wyślij na wyprawę” of the page of a map, beside „Oceń na 12 ziarnach”, while the character picked there may run one (D-490), and takes the program of that character's list „Program”, which its click first judges anew (D-439)."
  let state = game();
  state = editProgram(
    state,
    1,
    programFromRules(rule(ALWAYS, { kind: "wander" })),
  ).state;
  // A second program the row shows when it is picked.
  state = {
    ...state,
    programs: [
      ...state.programs,
      {
        id: 2,
        name: "Drugi",
        kind: "map",
        program: programFromRules(rule(ALWAYS, EXPLORE)),
      },
    ],
    nextProgramId: 3,
  };
  const picked = { ...state, mapPrograms: { 1: 2 } };
  const byPick = startLoop(picked, FOREST, T0).state;
  assert.deepEqual(byPick.loops[1].program, state.programs[1].program);
  assert.equal(byPick.mapPrograms[1], 2);
  const byLast = startLoop(
    { ...state, lastEnteredProgram: 2 },
    FOREST,
    T0,
  ).state;
  assert.deepEqual(byLast.loops[1].program, state.programs[1].program);
  const byDefault = startLoop(state, FOREST, T0).state;
  assert.deepEqual(byDefault.loops[1].program, state.programs[0].program);
});

test("a start the map, the character or the program does not allow returns the very state", () => {
  // decision: D-490 "A character runs an earning loop only on a map it has completed itself."
  // decision: D-239 "The completion that lets a character run an earning loop on a map (D-490) does not certify that the chosen program survives every seed."
  // decision: D-241 "The game state holds its earning loops beside the one manual map run, by character number, so a character has at most one, each with the content of the program taken at its start, its map run going on or, in its place, the wait for the things of its list „Zabierz” (D-179), the number of that map run or of the one waited for, the count of its completions and the practice gathered from those completions since the player last took the practice waiting with „Odbierz”"
  // decision: D-243 "A character in an earning loop takes no pick in that card (D-329), and the player stops the earning loop first."
  const state = game();
  const refused = [
    ["a map the data lacks", state, { ...FOREST, mapId: "nowhere" }],
    ["a map not solved", state, { ...FOREST, mapId: "forestDeep" }],
    [
      "a map the account solved and the character has not completed",
      changing(state, 1, { completedMaps: ["forestEdge"] }),
      FOREST,
    ],
    ["a character not in the team", state, { ...FOREST, characterId: 99 }],
    ["a program not on the list", state, { ...FOREST, programId: 99 }],
    [
      "a character already in an earning loop",
      startLoop(state, FOREST, T0).state,
      FOREST,
    ],
    [
      "a character in the manual map run",
      send(state, FOREST, T0).state,
      FOREST,
    ],
  ];
  // The control: the same game allows a start that none of the refusals names.
  assert.notEqual(startLoop(state, FOREST, T0).state, state);
  for (const [name, from, ids] of refused) {
    const result = startLoop(from, ids, T0);
    assert.equal(result.state, from, `${name}: the very state`);
    assert.deepEqual(result.events, [], `${name}: no event`);
  }
});

// invariant: trip-transfer
// A map run of an earning loop takes from the chest on a solved map,
// and what the chest lacks does not come, the earning loop going on cut (D-179).
test("the first map run of an earning loop takes its take list from the chest although the map is solved, as far as the chest holds", () => {
  const state = game(
    withTrip(EMPTY, [entry("stick", 4), entry("berry", 6)], []),
    {
      stick: 6,
      berry: 4,
    },
  );
  const run = startLoop(state, FOREST, T0).state;
  assert.deepEqual(run.team.chest.pieces, { stick: 2, berry: 0 });
  const backpack = run.loops[1].run.character.backpack;
  assert.equal(backpack.stick, 4);
  assert.equal(backpack.berry, 4, "cut to the four the chest held");
});

test("an earning loop's map run is the map run of a manual send over the same game minutes, whatever the program", () => {
  for (const program of [EMPTY, SURVIVING]) {
    const state = game(program);
    const sent = send(state, FOREST, COLD_REAL_MS).state;
    let loop = startLoop(state, FOREST, COLD_REAL_MS).state;
    assert.equal(loop.loops[1].run.seed, COLD_SEED, "precondition: the seed");
    let manual = sent;
    for (const span of [1, 29, 110]) {
      loop = advanceLoopRun(loop, 1, span).state;
      manual = advanceMinutes(manual, span).state;
      assert.deepEqual(loop.loops[1].run, plainRun(manual.run));
    }
  }
});

// invariant: map-run-repeatability
// D-22: the first seed is the only one an earning loop takes from real time, so two starts from one state
// at one moment pass the same map runs through their ends.
test("two earning loops from one state at one moment go the same map runs, ends and seeds included", () => {
  // decision: D-239 "Each map run of an earning loop is a map run of its own, followed at once by the next as long as the earning loop goes on"
  const route = () => {
    let state = looping(EMPTY, {}, COLD_REAL_MS);
    const seen = [];
    for (let end = 0; end < 3; end += 1) {
      state = advanceLoopRun(state, 1, 5000).state;
      state = endLoopRun(state, 1, T0 + end).state;
      seen.push(state);
    }
    return seen;
  };
  const first = route();
  assert.deepEqual(route(), first);
  // The route passed an end: a death, covered, and the earning loop's next map run with another seed.
  assert.equal(first[0].loops[1].runNumber, 2);
  assert.notEqual(first[0].loops[1].run.seed, COLD_SEED);
});

// invariant: loop-run-knowledge
// D-249: a manual map run of the same game discovers the first
// chill, which the precondition shows; the earning loop's map run takes the same minutes and discovers
// nothing.
test("an earning loop's map run through the first chill leaves the Understanding, the programs and the counts as it found them, and its copy empty", () => {
  // decision: D-93 "On Programy and on the screen of a map run the list of rules stands under the line „sprawdzany od góry — wygrywa pierwsza grupa i pierwsza reguła w niej, których warunek jest spełniony”, and during a manual map run every program rule of the copy the map run carries out shows how many times it fired in that map run, written as „Wykonano {n}×”"
  // decision: D-249 "A map run of an earning loop discovers nothing: the Understanding and the program stay as they stand, game time goes on, and the game writes no program rule at a discovery, and the player discovers what the character met in a manual map run"
  // decision: D-244 "The game opens no map of an earning loop's map run, so what the map-run view and the program editor show during a map run stands for a manual map run; the firing counts cover a manual map run, and the start of an earning loop leaves the counts a manual map run left as they were"
  let state = setProgram(newGame(), EMPTY).state;
  state = completedByAll({
    ...createCharacter(state, "Ala").state,
    solvedMaps: ["forestEdge", "forest"],
  });
  const manual = advanceMinutes(send(state, FOREST, COLD_REAL_MS).state, 100);
  assert.ok(
    manual.events.some((event) => event.kind === "discovered"),
    "precondition: a manual map run discovers within these minutes",
  );
  assert.notDeepEqual(manual.state.understanding, state.understanding);
  const started = startLoop(state, FOREST, COLD_REAL_MS).state;
  const passed = advanceLoopRun(started, 1, 100);
  assert.equal(passed.passed, 100);
  assert.deepEqual(passed.state.understanding, state.understanding);
  assert.deepEqual(passed.state.programs, state.programs);
  assert.equal(passed.state.ruleCounts, state.ruleCounts);
  assert.equal(passed.state.countsProgram, state.countsProgram);
  assert.deepEqual(passed.state.loops[1].program, state.programs[0].program);
  assert.deepEqual(passed.state.loops[1].program.groups[0].rules, []);
  assert.equal(passed.state.discovery, null);
  assert.equal(passed.state.paused, false);
  assert.deepEqual(passed.events, []);
});

// invariant: loop-run-knowledge
test("an earning loop's map run through a death and its next map run still leaves the Understanding and the programs as they were", () => {
  // decision: D-239 "Each map run of an earning loop is a map run of its own, followed at once by the next as long as the earning loop goes on"
  let state = setProgram(newGame(), EMPTY).state;
  state = completedByAll({
    ...createCharacter(state, "Ala").state,
    solvedMaps: ["forest"],
  });
  state = startLoop(state, FOREST, COLD_REAL_MS).state;
  const before = {
    understanding: state.understanding,
    programs: state.programs,
  };
  state = advanceLoopRun(state, 1, 1000).state;
  state = endLoopRun(state, 1, T0).state;
  state = advanceLoopRun(state, 1, 150).state;
  assert.equal(state.loops[1].runNumber, 2);
  assert.deepEqual(state.understanding, before.understanding);
  assert.deepEqual(state.programs, before.programs);
});

// D-249, D-119: the repertoire is computed on each call that passes minutes, so what a manual
// map run discovers meanwhile widens an earning loop's repertoire.
test("an action a manual map run discovers meanwhile enters the earning loop's next pick, and not before", () => {
  // decision: D-119 "The Understanding belongs to the player and is one for all characters, and what any character discovers enters it for every character"
  // decision: D-119 "A character's repertoire is computed from the Understanding through its archetype's predispositions and the branches the character has bought, and is never saved"
  // „Wędruj” is no action of a new game: the first chill of a manual map run discovers it.
  let state = setProgram(
    newGame(),
    programFromRules(rule(ALWAYS, WANDER)),
  ).state;
  state = completedByAll({
    ...createCharacter(state, "Ala").state,
    solvedMaps: ["forest"],
  });
  state = startLoop(state, FOREST, T0).state;
  assert.deepEqual(
    state.loops[1].run.current.activity,
    { kind: "wait" },
    "precondition: the action is outside the repertoire, so the rule is passed over",
  );
  const unchanged = advanceLoopRun(state, 1, 1).state;
  assert.deepEqual(unchanged.loops[1].run.current.activity, { kind: "wait" });
  const widened = {
    ...state,
    understanding: {
      ...state.understanding,
      actions: [...state.understanding.actions, "wander"],
    },
  };
  const after = advanceLoopRun(widened, 1, 1).state;
  assert.deepEqual(after.loops[1].run.current.activity, {
    kind: "rule",
    ruleId: 1,
    action: WANDER,
  });
});

// invariant: saved-program-edit
// D-241: the copy is taken at the start and
// nothing the player does to the program reaches it, the next map runs of the earning loop included.
test("editing or deleting the program after the start leaves the earning loop on the content it took, in every later map run", () => {
  // decision: D-164 "Programs belong to the player, as one list shared by all characters; a character enters a map with the map program assigned to it (D-170), and a manual map run or an earning loop carries out a copy taken at its start"
  // decision: D-241 "The game state holds its earning loops beside the one manual map run, by character number, so a character has at most one, each with the content of the program taken at its start, its map run going on or, in its place, the wait for the things of its list „Zabierz” (D-179), the number of that map run or of the one waited for, the count of its completions and the practice gathered from those completions since the player last took the practice waiting with „Odbierz”"
  let state = game(programFromRules(rule(ALWAYS, EXPLORE)));
  state = {
    ...state,
    programs: [
      ...state.programs,
      { id: 2, name: "Drugi", kind: "map", program: programFromRules() },
    ],
    nextProgramId: 3,
  };
  state = startLoop(state, FOREST, T0).state;
  const taken = state.loops[1].program;
  const edited = editProgram(
    state,
    1,
    programFromRules(rule(ALWAYS, { kind: "wander" })),
  ).state;
  assert.deepEqual(edited.loops[1].program, taken);
  const deleted = deleteProgram(edited, 1).state;
  assert.deepEqual(deleted.loops[1].program, taken);
  // The next map run is picked from the content taken, not from the edited program or none.
  const ended = passedAndEnded(oneShort(deleted)).state;
  assert.deepEqual(ended.loops[1].program, taken);
  assert.deepEqual(ended.loops[1].run.current.activity, {
    kind: "rule",
    ruleId: 1,
    action: EXPLORE,
  });
});

// D-200: a rank bought during the earning loop acts from the next map run; the one going on keeps the
// skills of its start.
test("a rank bought during an earning loop reaches the next map run and not the one going on", () => {
  // decision: D-200 "The player buys a branch rank with „Kup” on the screen Postać, at a character in an earning loop too, and the rank acts from that character's next map run, the next map run of that earning loop included, while the map run going on keeps the skills of its start"
  // decision: D-239 "Each map run of an earning loop is a map run of its own, followed at once by the next as long as the earning loop goes on"
  let state = looping(EMPTY);
  state = changing(state, 1, {
    skills: {
      ...ala(state).skills,
      smallItemGathering: { practice: 160, ranks: {} },
    },
  });
  // The map run going on started with the skills before this practice.
  const bought = buyBranch(state, 1, "patrol").state;
  assert.equal(branchRank(ala(bought).skills, "patrol"), 1);
  assert.equal(branchRank(bought.loops[1].run.character.skills, "patrol"), 0);
  const next = passedAndEnded(oneShort(bought)).state;
  assert.equal(branchRank(next.loops[1].run.character.skills, "patrol"), 1);
  assert.equal(next.loops[1].run.minute, 0);
});

// D-492: a rank taken back during the earning loop stops acting from the next map run; the one going on
// keeps the skills of its start.
test("a rank taken back during an earning loop leaves the next map run and stays in the one going on", () => {
  // decision: D-492 "A rank taken back stops acting from the character's next map run, as a bought rank starts acting from it."
  let state = looping(EMPTY);
  state = changing(state, 1, {
    skills: {
      ...ala(state).skills,
      smallItemGathering: { practice: 160, ranks: {} },
    },
  });
  const bought = buyBranch(state, 1, "patrol").state;
  const holding = passedAndEnded(oneShort(bought)).state;
  assert.equal(
    branchRank(holding.loops[1].run.character.skills, "patrol"),
    1,
    "precondition: the map run going on started with the rank",
  );
  const taken = takeBackBranch(holding, 1, "patrol").state;
  assert.equal(branchRank(ala(taken).skills, "patrol"), 0);
  assert.equal(branchRank(taken.loops[1].run.character.skills, "patrol"), 1);
  const next = passedAndEnded(oneShort(taken)).state;
  assert.equal(branchRank(next.loops[1].run.character.skills, "patrol"), 0);
});

// D-119: a character's repertoire comes from the branches that character has bought, so it is
// computed from the earning loop's own skills, not from the manual map run's.
test("an earning loop picks its rules by the skills of its own character, whatever the manual map run beside it has bought", () => {
  // decision: D-119 "A character's repertoire is computed from the Understanding through its archetype's predispositions and the branches the character has bought, and is never saved; an action or item of a bought branch is open only to the character that bought it"
  // decision: D-120 "An archetype opens character skills, not actions: an action is open to a character when the character skill that its pair of verb and target grows is among the predispositions of the character's archetype and, for an action opened by a branch, the character has bought that branch"
  // decision: D-200 "The player buys a branch rank with „Kup” on the screen Postać, at a character in an earning loop too, and the rank acts from that character's next map run, the next map run of that earning loop included, while the map run going on keeps the skills of its start"
  const patrolling = programFromRules(
    rule(ALWAYS, { kind: "patrol", resource: "berry" }),
  );
  /** Ala looping, her entrance tile revealed with berries, the rank bought or not; Ola in the manual map run. */
  const picking = (ranked, olaRanked) => {
    let state = game(patrolling);
    const rich = {
      smallItemGathering: { practice: 160, ranks: {} },
    };
    for (const [id, has] of [
      [1, ranked],
      [2, olaRanked],
    ]) {
      if (has) {
        state = changing(state, id, {
          skills: { ...state.team.characters[id - 1].skills, ...rich },
        });
        state = buyBranch(state, id, "patrol").state;
      }
    }
    state = send(state, { mapId: "forest", characterId: 2 }, T0).state;
    state = startLoop(state, FOREST, T0 + 1).state;
    const run = state.loops[1].run;
    const tiles = run.tiles.map((tile) =>
      tile.at.q === run.character.at.q && tile.at.r === run.character.at.r
        ? { ...tile, revealed: true, stock: { berry: 5 } }
        : tile,
    );
    state = changingRun(state, 1, { tiles });
    return advanceLoopRun(state, 1, 1).state.loops[1].run.current.activity;
  };
  assert.equal(picking(true, false).action?.kind, "patrol");
  assert.deepEqual(picking(false, true), { kind: "wait" });
  assert.deepEqual(picking(false, false), { kind: "wait" });
});

test("a map run of an earning loop is passed minute by minute as in one go, and stops at its end with the minute of the end counted", () => {
  const state = looping(EMPTY, {}, COLD_REAL_MS);
  const oneGo = advanceLoopRun(state, 1, 5000);
  assert.equal(oneGo.passed, COLD_DEATH_MINUTE);
  assert.deepEqual(oneGo.state.loops[1].run.death, {
    minute: COLD_DEATH_MINUTE,
    cause: "cold",
  });
  assert.equal(oneGo.state.loops[1].run.minute, COLD_DEATH_MINUTE);
  const split = advanceLoopRun(advanceLoopRun(state, 1, 100).state, 1, 5000);
  assert.equal(split.passed, COLD_DEATH_MINUTE - 100);
  assert.deepEqual(split.state, oneGo.state);
  // Fewer minutes than the map run lasts: exactly those.
  const part = advanceLoopRun(state, 1, 60);
  assert.equal(part.passed, 60);
  assert.equal(part.state.loops[1].run.minute, 60);
  assert.deepEqual(part.events, []);
});

// invariant: death-settled-once
// D-221: the function that passes game time leaves the end as it found it and takes no moment.
test("passing the minutes of a death leaves it unsettled: the character, the chest and the earning loop stand as they did", () => {
  // decision: D-221 "A character's death is settled by a function of the simulation apart from the functions that pass game time, which leave the death unsettled and take no real moment"
  const state = looping(EMPTY, { stick: 3 }, COLD_REAL_MS);
  const after = advanceLoopRun(state, 1, 5000).state;
  assert.deepEqual(after.team, state.team);
  assert.equal(after.loops[1].runNumber, 1);
  assert.equal(after.loops[1].completed, 0);
  assert.deepEqual(after.loops[1].practice, state.loops[1].practice);
  assert.equal(after.lastSeed, state.lastSeed);
});

test("passing the minute of a completion deposits nothing, pays nothing and counts nothing, and a further pass changes nothing", () => {
  const state = oneShort(
    looping(withTrip(EMPTY, [], [entry("stick", 2)]), {}),
    { stick: 3 },
    { smallItemGathering: 9 },
  );
  const done = advanceLoopRun(state, 1, 5);
  assert.equal(done.passed, 1);
  assert.deepEqual(done.state.loops[1].run.completion, { minute: 1 });
  assert.deepEqual(done.state.team, state.team);
  assert.equal(done.state.loops[1].completed, 0);
  assert.deepEqual(done.state.solvedMaps, ["forestEdge", "forest"]);
  const again = advanceLoopRun(done.state, 1, 5);
  assert.equal(again.state, done.state);
  assert.equal(again.passed, 0);
});

test("passing no minutes, or minutes of a character with no earning loop, returns the very state", () => {
  const state = looping();
  assert.equal(
    advanceLoopRun(state, 1, 1).passed,
    1,
    "the control: a minute passes",
  );
  assert.equal(advanceLoopRun(state, 1, 0).state, state);
  assert.equal(advanceLoopRun(state, 1, 0).passed, 0);
  assert.equal(advanceLoopRun(state, 2, 10).state, state);
  assert.equal(advanceLoopRun(state, 2, 10).passed, 0);
  assert.equal(advanceLoopRun(state, 99, 10).state, state);
});

test("minutes that are no whole number from 0 up are a RangeError", () => {
  const state = looping();
  for (const minutes of [-1, 1.5, NaN, Infinity, "3", undefined, null]) {
    assert.throws(() => advanceLoopRun(state, 1, minutes), RangeError);
  }
});

// invariant: trip-transfer
// invariant: trip-run-end
// D-179: loot goes to the chest at completion by the frozen bring list, the
// next map run takes from the chest as it then stands, on the same copy and at game minute 0.
test("a completion deposits the bring list's clipped loot, counts the map run, adds its practice to the earning loop and starts the next map run in the same step", () => {
  // decision: D-22 "A restart of a map run keeps its seed, any other map run outside an earning loop takes a new seed, and each map run of an earning loop takes its seed from a draw of the map run before it"
  // decision: D-189 "Earned loot reaches the chest on completion; practice earned during an earning loop is gathered there and added to the character skills when the player takes it with „Odbierz”, which adds all of it, the map run going on included, and leaves the backpack and the earning loop as they are, and when the earning loop stops, including practice from a run stopped before its completion without death"
  // decision: D-239 "Each map run of an earning loop is a map run of its own, followed at once by the next as long as the earning loop goes on"
  // decision: D-241 "The game state holds its earning loops beside the one manual map run, by character number, so a character has at most one, each with the content of the program taken at its start, its map run going on or, in its place, the wait for the things of its list „Zabierz” (D-179), the number of that map run or of the one waited for, the count of its completions and the practice gathered from those completions since the player last took the practice waiting with „Odbierz”"
  const program = withTrip(
    EMPTY,
    [entry("stick", 3)],
    [entry("stick", 2), entry("berry", 5)],
  );
  const started = looping(program, { stick: 5 });
  assert.deepEqual(started.team.chest.pieces, { stick: 2 });
  const ready = holding(
    oneShort(started, { berry: 2 }, { smallItemGathering: 9 }),
    { smallItemGathering: 40 },
  );
  const skillsBefore = ala(ready).skills;
  const passed = advanceLoopRun(ready, 1, 1).state;
  const result = endLoopRun(passed, 1, T0);
  const after = result.state;
  const loop = after.loops[1];
  assert.deepEqual(result.events, [{ kind: "loopRunEnded", characterId: 1 }]);
  // Bring: 2 of the 3 sticks the backpack holds, then 2 of the 5 berries it holds (it holds 2).
  // The chest was {stick 2}: it holds {stick 4, berry 2}; the next map run takes 3 sticks of it.
  assert.deepEqual(after.team.chest.pieces, { stick: 1, berry: 2 });
  assert.equal(loop.run.character.backpack.stick, 3);
  assert.equal(loop.run.character.backpack.berry, 0);
  assert.equal(loop.completed, 1);
  assert.equal(loop.runNumber, 2);
  // 40 gathered by the earning loop, then the map run's 9 and the one exploration of its last minute.
  assert.deepEqual(loop.practice, { smallItemGathering: 49, exploration: 1 });
  assert.equal(loop.run.minute, 0);
  assert.equal(loop.run.completion, null);
  assert.equal(loop.run.seed, nextSeed(passed.loops[1].run.seed));
  assert.deepEqual(loop.program, program);
  // Practice stays with the earning loop; the map is solved already and the first seed stays the last seed.
  assert.deepEqual(ala(after).skills, skillsBefore);
  assert.deepEqual(after.solvedMaps, ["forestEdge", "forest"]);
  assert.equal(after.lastSeed, ready.lastSeed);
});

// invariant: trip-transfer
test("a completion deposits no more than the chest has room for", () => {
  // decision: D-50 "The chest belongs to a team and has a cap on the places that all its things take together, by the same rule of capacity as the backpack"
  const program = withTrip(EMPTY, [], [entry("stick", 2), entry("berry", 5)]);
  const ready = oneShort(looping(program, { moss: 59 }), {
    stick: 3,
    berry: 2,
  });
  const after = passedAndEnded(ready).state;
  assert.deepEqual(after.team.chest.pieces, { moss: 59, stick: 1 });
});

test("the seeds of the successive map runs of an earning loop follow the draw of the fifth generator, and the last seed is not touched after the start", () => {
  // decision: D-22 "A restart of a map run keeps its seed, any other map run outside an earning loop takes a new seed, and each map run of an earning loop takes its seed from a draw of the map run before it"
  // decision: D-239 "Each map run of an earning loop is a map run of its own, followed at once by the next as long as the earning loop goes on"
  let state = looping(EMPTY, {}, COLD_REAL_MS);
  const start = state.lastSeed;
  let seed = state.loops[1].run.seed;
  for (let run = 2; run <= 4; run += 1) {
    state = oneShort(state);
    state = passedAndEnded(state, T0 + run).state;
    seed = nextSeed(seed);
    assert.equal(state.loops[1].run.seed, seed);
    assert.equal(state.loops[1].runNumber, run);
  }
  assert.equal(state.lastSeed, start);
});

// invariant: trip-run-end
// invariant: death-settled-once
// D-190: a use of the resurrection left does not save the map run; one is used up, the map
// run pays nothing, what the earning loop gathered stays and the next map run starts at once.
test("a death with a use of the resurrection left is settled at the moment given: one used up, nothing paid, the carried items gone, the earning loop going on at its next map run", () => {
  // decision: D-22 "A restart of a map run keeps its seed, any other map run outside an earning loop takes a new seed, and each map run of an earning loop takes its seed from a draw of the map run before it"
  // decision: D-189 "Every run pays loot only on completion, an earning-loop run included; a run that ends in death pays neither loot nor practice."
  // decision: D-190 "A character's death takes what it carried and pays nothing of its map run; when the resurrection has no use left, it also takes all the character's practice, the practice gathered at its earning loop included, and every rank of branch it bought, and the character's generation number grows by one, its archetype unchanged, except that the death of a character with no practice yet — none in any skill, no rank of branch bought and none gathered at its earning loop — takes nothing besides what it carried, leaves the generation number as it was, uses up no use of the resurrection, whether one is left or not, and does not stop its earning loop"
  // decision: D-190 "The death of a character with practice uses up one use while any is left, and a death of a character with practice with none left stops its earning loop"
  // decision: D-239 "Each map run of an earning loop is a map run of its own, followed at once by the next as long as the earning loop goes on"
  const ready = holding(
    changingRun(
      dyingNext(
        looping(withTrip(EMPTY, [entry("berry", 2)], [entry("berry", 2)]), {
          berry: 4,
        }),
      ),
      1,
      { practice: { smallItemGathering: 9 } },
    ),
    { smallItemGathering: 40, eating: 3 },
  );
  assert.deepEqual(ready.team.chest.pieces, { berry: 2 });
  const passed = advanceLoopRun(ready, 1, 1).state;
  assert.ok(passed.loops[1].run.death, "precondition: the character died");
  const skillsBefore = ala(passed).skills;
  const result = endLoopRun(passed, 1, T0);
  const after = result.state;
  const loop = after.loops[1];
  assert.deepEqual(result.events, [{ kind: "loopRunEnded", characterId: 1 }]);
  assert.equal(after.team.resurrectionUsesSpent, 1);
  assert.equal(after.team.resurrectionNextReturnAtMs, T0 + RENEWAL_MS);
  assert.equal(ala(after).generation, 1);
  assert.deepEqual(ala(after).skills, skillsBefore);
  assert.deepEqual(loop.practice, { smallItemGathering: 40, eating: 3 });
  assert.equal(loop.completed, 0);
  assert.equal(loop.runNumber, 2);
  assert.equal(loop.run.minute, 0);
  assert.equal(loop.run.death, null);
  assert.equal(loop.run.seed, nextSeed(passed.loops[1].run.seed));
  // Nothing came back: the berries of the dead map run are gone and the next one took the last two.
  assert.deepEqual(after.team.chest.pieces, { berry: 0 });
  assert.equal(loop.run.character.backpack.berry, 2);
  assert.deepEqual(after.solvedMaps, ["forestEdge", "forest"]);
});

// invariant: death-settled-once
// D-190: without a resurrection the character loses its practice and ranks and the
// earning loop stops with what it gathered.
test("a death with no use of the resurrection left takes the character's skills, raises the generation, drops the earning loop with its practice and leaves the chest and the stock's clock", () => {
  // decision: D-190 "A character's death takes what it carried and pays nothing of its map run; when the resurrection has no use left, it also takes all the character's practice, the practice gathered at its earning loop included, and every rank of branch it bought, and the character's generation number grows by one, its archetype unchanged, except that the death of a character with no practice yet — none in any skill, no rank of branch bought and none gathered at its earning loop — takes nothing besides what it carried, leaves the generation number as it was, uses up no use of the resurrection, whether one is left or not, and does not stop its earning loop"
  // decision: D-190 "The death of a character with practice uses up one use while any is left, and a death of a character with practice with none left stops its earning loop"
  let state = looping(withTrip(EMPTY, [entry("berry", 2)], []), { berry: 4 });
  state = usedUpUntil(
    changing(state, 1, {
      skills: {
        ...ala(state).skills,
        smallItemGathering: { practice: 160, ranks: {} },
      },
    }),
    T0 + 1,
  );
  state = bought(state);
  state = holding(dyingNext(state), { smallItemGathering: 40 });
  const passed = advanceLoopRun(state, 1, 1).state;
  const result = endLoopRun(passed, 1, T0);
  const after = result.state;
  assert.deepEqual(result.events, [{ kind: "loopRunEnded", characterId: 1 }]);
  assert.deepEqual(after.loops, {});
  assert.equal(ala(after).generation, 2);
  assert.equal(after.team.resurrectionUsesSpent, 3);
  assert.equal(after.team.resurrectionNextReturnAtMs, T0 + 1);
  assert.equal(ala(after).skills.smallItemGathering.practice, 0);
  assert.equal(branchRank(ala(after).skills, "patrol"), 0);
  assert.deepEqual(
    after.team.chest.pieces,
    { berry: 2 },
    "the carried berries are not back",
  );
  assert.deepEqual(after.stoppedLoops, {});
  assert.deepEqual(after.awayReport, []);
  assert.equal(after.lastSeed, state.lastSeed);
});

/** Ala with the patrol branch bought, out of the practice her skills hold. */
function bought(state) {
  return buyBranch(state, 1, "patrol").state;
}

test("a death at the very moment a use returns uses that use, and a millisecond before it takes everything", () => {
  // decision: D-190 "A character's death takes what it carried and pays nothing of its map run; when the resurrection has no use left, it also takes all the character's practice, the practice gathered at its earning loop included, and every rank of branch it bought, and the character's generation number grows by one, its archetype unchanged, except that the death of a character with no practice yet — none in any skill, no rank of branch bought and none gathered at its earning loop — takes nothing besides what it carried, leaves the generation number as it was, uses up no use of the resurrection, whether one is left or not, and does not stop its earning loop"
  // decision: D-190 "The death of a character with practice uses up one use while any is left, and a death of a character with practice with none left stops its earning loop"
  // decision: D-239 "Each map run of an earning loop is a map run of its own, followed at once by the next as long as the earning loop goes on"
  const dead = (returnAt) =>
    advanceLoopRun(dyingNext(usedUpUntil(practised(looping()), returnAt)), 1, 1)
      .state;
  const at = endLoopRun(dead(T0), 1, T0).state;
  assert.equal(at.loops[1].runNumber, 2);
  assert.equal(ala(at).generation, 1);
  const before = endLoopRun(dead(T0 + 1), 1, T0).state;
  assert.deepEqual(before.loops, {});
  assert.equal(ala(before).generation, 2);
});

// invariant: death-settled-once
// D-241, D-221: the end is consumed in the call that met it; no state leaves with an earning loop's run ended.
test("a death is settled once: the state the end leaves holds no end, a further end changes nothing, and a load of it settles nothing", () => {
  // decision: D-221 "A load refuses a saved game state that holds a death unsettled"
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-241 "In every game state the browser view holds or a saved game state admits, the map run of an earning loop is going on or the earning loop waits for the things of its list „Zabierz” (D-179): the function that reaches its end deals with that end at once"
  const passed = advanceLoopRun(dyingNext(looping()), 1, 1).state;
  const settled = endLoopRun(passed, 1, T0);
  assert.equal(settled.state.loops[1].run.death, null);
  const again = endLoopRun(settled.state, 1, T0 + 5);
  assert.equal(again.state, settled.state);
  assert.deepEqual(again.events, []);
  const loaded = loadSavedGame(savedGame(withSaveTime(settled.state, T0)));
  assert.equal(loaded.ok, true);
  assert.deepEqual(loaded.state, withSaveTime(settled.state, T0));
  // The state before the end holds a death unsettled, and a load refuses it whole.
  const refused = loadSavedGame(savedGame(withSaveTime(passed, T0)));
  assert.deepEqual(refused, { ok: false, reason: "shape" });
});

test("taking an end reads the moment only when there is an end to settle, and the moment must be a safe integer", () => {
  // decision: D-386 "A moment of real time that the game state stores, the save time and the moment the next spent use of the account's resurrection returns, is a safe integer of milliseconds of any sign, which the load takes without comparing it with any clock; the function that stamps a save time, the function that settles a death and the function that settles the first completion of a map refuse a moment that is no safe integer with a RangeError, and the last two read no moment where there is nothing to settle"
  const running = looping();
  assert.equal(endLoopRun(running, 1, NaN).state, running);
  assert.equal(endLoopRun(running, 2, NaN).state, running);
  const dead = advanceLoopRun(dyingNext(running), 1, 1).state;
  for (const moment of [NaN, Infinity, 1.5, "1", undefined, 2 ** 53]) {
    assert.throws(() => endLoopRun(dead, 1, moment), RangeError);
  }
  const completed = advanceLoopRun(oneShort(running), 1, 1).state;
  assert.throws(() => endLoopRun(completed, 1, NaN), RangeError);
});

// invariant: trip-run-end
// D-245, D-183: the practice of the earning loop and of the map
// run going on are paid, the loot of that map run stays out.
test("stopping an earning loop pays the earning loop's practice and the map run's into the skills, records the sum, drops the earning loop and deposits nothing", () => {
  // decision: D-189 "Earned loot reaches the chest on completion; practice earned during an earning loop is gathered there and added to the character skills when the player takes it with „Odbierz”, which adds all of it, the map run going on included, and leaves the backpack and the earning loop as they are, and when the earning loop stops, including practice from a run stopped before its completion without death"
  // decision: D-245 "„Zatrzymaj” is a destructive button that acts at once on the click: the items carried in the map run going on are lost, its loot stays out of the chest, the practice D-189 gives enters the character skills, and the character returns to its ordinary state"
  const program = withTrip(EMPTY, [], [entry("stick", 3)]);
  let state = holding(looping(program, { berry: 1 }), {
    smallItemGathering: 40,
    exploration: 2,
  });
  state = changingRun(state, 1, {
    practice: { smallItemGathering: 5, eating: 1 },
    character: {
      ...state.loops[1].run.character,
      backpack: { ...state.loops[1].run.character.backpack, stick: 3 },
    },
  });
  const before = ala(state).skills;
  const result = stopLoop(state, 1);
  const after = result.state;
  assert.deepEqual(result.events, []);
  assert.deepEqual(after.loops, {});
  assert.deepEqual(after.stoppedLoops, {
    1: { smallItemGathering: 45, exploration: 2, eating: 1 },
  });
  const skills = ala(after).skills;
  assert.equal(
    skills.smallItemGathering.practice,
    before.smallItemGathering.practice + 45,
  );
  assert.equal(skills.exploration.practice, before.exploration.practice + 2);
  assert.equal(skills.eating.practice, before.eating.practice + 1);
  assert.deepEqual(after.team.chest, state.team.chest);
  assert.equal(after.lastSeed, state.lastSeed);
});

test("stopping an earning loop that gathered nothing writes an empty sum, and stopping an earning loop of one character leaves another's", () => {
  // decision: D-245 "„Zatrzymaj” is a destructive button that acts at once on the click: the items carried in the map run going on are lost, its loot stays out of the chest, the practice D-189 gives enters the character skills, and the character returns to its ordinary state"
  const state = startLoop(
    looping(),
    { mapId: "forest", characterId: 2 },
    T0 + 1,
  ).state;
  const stopped = stopLoop(state, 1).state;
  assert.deepEqual(stopped.stoppedLoops, { 1: {} });
  assert.deepEqual(Object.keys(stopped.loops), ["2"]);
  assert.equal(stopped.loops[2], state.loops[2]);
  assert.deepEqual(ala(stopped).skills, ala(state).skills);
});

test("stopping an earning loop whose map run ended in death pays only the earning loop's own practice, and a character with no earning loop leaves the very state", () => {
  // decision: D-189 "Every run pays loot only on completion, an earning-loop run included; a run that ends in death pays neither loot nor practice."
  // decision: D-189 "Earned loot reaches the chest on completion; practice earned during an earning loop is gathered there and added to the character skills when the player takes it with „Odbierz”, which adds all of it, the map run going on included, and leaves the backpack and the earning loop as they are, and when the earning loop stops, including practice from a run stopped before its completion without death"
  // decision: D-245 "„Zatrzymaj” is a destructive button that acts at once on the click: the items carried in the map run going on are lost, its loot stays out of the chest, the practice D-189 gives enters the character skills, and the character returns to its ordinary state"
  const state = holding(
    changingRun(dyingNext(looping()), 1, { practice: { eating: 7 } }),
    { smallItemGathering: 40 },
  );
  const dead = advanceLoopRun(state, 1, 1).state;
  const stopped = stopLoop(dead, 1).state;
  assert.deepEqual(stopped.stoppedLoops, { 1: { smallItemGathering: 40 } });
  assert.equal(
    ala(stopped).skills.eating.practice,
    ala(dead).skills.eating.practice,
  );
  assert.equal(stopLoop(stopped, 1).state, stopped);
  assert.equal(stopLoop(stopped, 2).state, stopped);
});

// invariant: loop-practice-payment
// D-189, D-246: „Odbierz” pays all the practice waiting, the map run going on included, and leaves
// the map run, its backpack, the earning loop and the chest as they were.
test("taking the practice pays what the earning loop and its map run going on gathered, empties both and changes nothing else", () => {
  // decision: D-189 "Earned loot reaches the chest on completion; practice earned during an earning loop is gathered there and added to the character skills when the player takes it with „Odbierz”, which adds all of it, the map run going on included, and leaves the backpack and the earning loop as they are, and when the earning loop stops, including practice from a run stopped before its completion without death"
  // decision: D-241 "The game state holds its earning loops beside the one manual map run, by character number, so a character has at most one, each with the content of the program taken at its start, its map run going on or, in its place, the wait for the things of its list „Zabierz” (D-179), the number of that map run or of the one waited for, the count of its completions and the practice gathered from those completions since the player last took the practice waiting with „Odbierz”"
  const program = withTrip(EMPTY, [], [entry("stick", 3)]);
  let state = holding(looping(program, { berry: 1 }), {
    smallItemGathering: 40,
    exploration: 2,
  });
  state = changingRun(state, 1, {
    practice: { smallItemGathering: 5, eating: 1 },
    character: {
      ...state.loops[1].run.character,
      backpack: { ...state.loops[1].run.character.backpack, stick: 3 },
    },
  });
  assert.deepEqual(waitingPractice(state.loops[1]), {
    smallItemGathering: 45,
    exploration: 2,
    eating: 1,
  });
  const before = ala(state).skills;
  const result = takeLoopPractice(state, 1);
  const after = result.state;
  assert.deepEqual(result.events, []);
  const skills = ala(after).skills;
  assert.equal(
    skills.smallItemGathering.practice,
    before.smallItemGathering.practice + 45,
  );
  assert.equal(skills.exploration.practice, before.exploration.practice + 2);
  assert.equal(skills.eating.practice, before.eating.practice + 1);
  const loop = after.loops[1];
  assert.deepEqual(loop.practice, {});
  assert.deepEqual(loop.run.practice, {});
  assert.deepEqual(waitingPractice(loop), {});
  // The map run, its backpack, the counts, the program, the chest and the seed stay as they were.
  assert.deepEqual(loop.run, { ...state.loops[1].run, practice: {} });
  assert.deepEqual(loop.program, state.loops[1].program);
  assert.equal(loop.runNumber, state.loops[1].runNumber);
  assert.equal(loop.completed, state.loops[1].completed);
  assert.deepEqual(after.team.chest, state.team.chest);
  assert.equal(after.lastSeed, state.lastSeed);
  assert.deepEqual(after.stoppedLoops, {});
});

// invariant: loop-practice-payment
// D-246: „Odbierz” never pays the same practice twice, not at the completion of the map run it was
// taken in the middle of, nor at the stop after it.
test("practice taken is paid once: the completion of the map run it was taken in adds only what came after, and so does the stop", () => {
  // decision: D-189 "Earned loot reaches the chest on completion; practice earned during an earning loop is gathered there and added to the character skills when the player takes it with „Odbierz”, which adds all of it, the map run going on included, and leaves the backpack and the earning loop as they are, and when the earning loop stops, including practice from a run stopped before its completion without death"
  // decision: D-241 "The game state holds its earning loops beside the one manual map run, by character number, so a character has at most one, each with the content of the program taken at its start, its map run going on or, in its place, the wait for the things of its list „Zabierz” (D-179), the number of that map run or of the one waited for, the count of its completions and the practice gathered from those completions since the player last took the practice waiting with „Odbierz”"
  let state = holding(oneShort(looping(), {}, { smallItemGathering: 9 }), {
    smallItemGathering: 40,
  });
  const start = ala(state).skills;
  state = takeLoopPractice(state, 1).state;
  assert.equal(
    ala(state).skills.smallItemGathering.practice,
    start.smallItemGathering.practice + 49,
  );
  // The map run completes in its next game minute, whose exploration is the one practice after.
  const completed = passedAndEnded(state).state;
  assert.equal(completed.loops[1].completed, 1);
  assert.deepEqual(completed.loops[1].practice, { exploration: 1 });
  assert.deepEqual(waitingPractice(completed.loops[1]), { exploration: 1 });
  const stopped = stopLoop(completed, 1).state;
  assert.deepEqual(stopped.stoppedLoops, { 1: { exploration: 1 } });
  const end = ala(stopped).skills;
  assert.equal(
    end.smallItemGathering.practice,
    start.smallItemGathering.practice + 49,
  );
  assert.equal(end.exploration.practice, start.exploration.practice + 1);
});

// invariant: loop-practice-payment
test("taking the practice twice in a row pays it once, and an earning loop with nothing waiting or a character with no earning loop leaves the very state", () => {
  const state = holding(looping(), { eating: 2 });
  const taken = takeLoopPractice(state, 1).state;
  assert.equal(ala(taken).skills.eating.practice, 2);
  const idle = looping();
  // Nothing waiting (twice in a row, an idle earning loop) and no earning loop (a character with none, one not in
  // the team) give the very state and no event: „Odbierz” that pays nothing is no event.
  for (const [name, before, id] of [
    ["a second take", taken, 1],
    ["an earning loop with nothing waiting", idle, 1],
    ["a character with no earning loop", idle, 2],
    ["a character not in the team", idle, 9],
  ]) {
    const result = takeLoopPractice(before, id);
    assert.equal(result.state, before, name);
    assert.deepEqual(result.events, [], name);
  }
});

test("taking the practice while the map run has ended in death pays only the earning loop's own practice and leaves that map run as it ended", () => {
  // decision: D-189 "Every run pays loot only on completion, an earning-loop run included; a run that ends in death pays neither loot nor practice."
  const state = holding(
    changingRun(dyingNext(looping()), 1, { practice: { eating: 7 } }),
    { smallItemGathering: 40 },
  );
  const dead = advanceLoopRun(state, 1, 1).state;
  const taken = takeLoopPractice(dead, 1).state;
  assert.equal(
    ala(taken).skills.smallItemGathering.practice,
    ala(dead).skills.smallItemGathering.practice + 40,
  );
  assert.equal(
    ala(taken).skills.eating.practice,
    ala(dead).skills.eating.practice,
  );
  assert.deepEqual(taken.loops[1].practice, {});
  assert.equal(taken.loops[1].run, dead.loops[1].run);
});

test("taking the practice of one character leaves the earning loop and the skills of another as they were", () => {
  let state = startLoop(
    looping(),
    { mapId: "forest", characterId: 2 },
    T0 + 1,
  ).state;
  state = holding(state, { eating: 4 });
  state = {
    ...state,
    loops: {
      ...state.loops,
      2: { ...state.loops[2], practice: { exploration: 6 } },
    },
  };
  const taken = takeLoopPractice(state, 1).state;
  assert.equal(taken.loops[2], state.loops[2]);
  assert.deepEqual(taken.team.characters[1], state.team.characters[1]);
  assert.equal(ala(taken).skills.eating.practice, 4);
});

// invariant: death-settled-once
// D-190: practice taken is the character's practice, so a death with no use of the resurrection left takes it
// with the rest, and a death a resurrection covers leaves it.
test("practice taken stays through a death a resurrection covers and goes with a death with no use left", () => {
  // decision: D-190 "A character's death takes what it carried and pays nothing of its map run; when the resurrection has no use left, it also takes all the character's practice, the practice gathered at its earning loop included, and every rank of branch it bought, and the character's generation number grows by one, its archetype unchanged, except that the death of a character with no practice yet — none in any skill, no rank of branch bought and none gathered at its earning loop — takes nothing besides what it carried, leaves the generation number as it was, uses up no use of the resurrection, whether one is left or not, and does not stop its earning loop"
  let state = holding(looping(), { smallItemGathering: 30 });
  state = takeLoopPractice(state, 1).state;
  const taken = ala(state).skills.smallItemGathering.practice;
  assert.equal(taken, 30);
  const covered = passedAndEnded(dyingNext(state)).state;
  assert.equal(ala(covered).skills.smallItemGathering.practice, 30);
  assert.equal(ala(covered).generation, 1);
  const uncovered = passedAndEnded(usedUpUntil(dyingNext(state), T0 + 1)).state;
  assert.equal(ala(uncovered).skills.smallItemGathering.practice, 0);
  assert.equal(ala(uncovered).generation, 2);
});

test("after a death a resurrection covers the earning loop waits for none of the practice the dead map run gathered", () => {
  // decision: D-189 "Every run pays loot only on completion, an earning-loop run included; a run that ends in death pays neither loot nor practice."
  let state = holding(
    changingRun(dyingNext(looping()), 1, { practice: { eating: 7 } }),
    { smallItemGathering: 40 },
  );
  assert.deepEqual(waitingPractice(state.loops[1]), {
    smallItemGathering: 40,
    eating: 7,
  });
  state = passedAndEnded(state).state;
  assert.deepEqual(waitingPractice(state.loops[1]), { smallItemGathering: 40 });
});

// Ola (2) is the second character of the team and her earning loop stops at its death, with no use of the
// resurrection left before the death's minute. Her generation grows from 1, the creation's (D-190), to 2, and
// the report line of the stop names her generation, not Ala's (1), who stays first in the team.
test("an earning loop of a character other than the first that stops in passing writes that character's own generation", () => {
  // decision: D-190 "A character's death takes what it carried and pays nothing of its map run; when the resurrection has no use left, it also takes all the character's practice, the practice gathered at its earning loop included, and every rank of branch it bought, and the character's generation number grows by one, its archetype unchanged, except that the death of a character with no practice yet — none in any skill, no rank of branch bought and none gathered at its earning loop — takes nothing besides what it carried, leaves the generation number as it was, uses up no use of the resurrection, whether one is left or not, and does not stop its earning loop"
  // decision: D-190 "The death of a character with practice uses up one use while any is left, and a death of a character with practice with none left stops its earning loop"
  // decision: D-246 "An earning loop a death stops in the open game enters the same report, as the one kind of line that is no line of a return, „pętla stanęła — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie"
  // decision: D-246 "An earning loop a death stops in the open game enters the same report, as the one kind of line that is no line of a return, „pętla stanęła — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie. Teraz to pokolenie {n}.”"
  let state = startLoop(
    game(EMPTY),
    { mapId: "forest", characterId: 2 },
    T0,
  ).state;
  state = usedUpUntil(practised(state, 2), T0 + 10 ** 9);
  state = changingRun(state, 2, { body: { ...DYING } });
  const passed = passLoops(state, T0, T0 + 5 * 60_000).state;
  assert.equal(ala(passed).generation, 1);
  const line = passed.awayReport.find((listed) => listed.characterId === 2);
  assert.deepEqual(line.stop, { generation: 2, away: false });
  assert.equal(passed.loops[2], undefined);
});

test("a send throws for a character in an earning loop, and clears the stopped line of the character it sends and no other", () => {
  // decision: D-243 "A character in an earning loop takes no pick in that card (D-329), and the player stops the earning loop first."
  // decision: D-245 "On the character's card and screen, until the next send or start of that character and after a load of the saved game state too, stands in the role `text-secondary` „Pętla zatrzymana · wprawa: {umiejętność} +{n}, …”, or „Pętla zatrzymana” where the earning loop gathered no practice"
  const state = looping();
  assert.throws(() => send(state, FOREST, T0));
  // Ola is not in an earning loop: her send goes, and Ala's earning loop stays.
  const sent = send(state, { mapId: "forest", characterId: 2 }, T0).state;
  assert.deepEqual(Object.keys(sent.loops), ["1"]);
  const lines = {
    ...game(),
    stoppedLoops: { 1: { exploration: 1 }, 2: { eating: 2 } },
  };
  assert.deepEqual(send(lines, FOREST, T0).state.stoppedLoops, {
    2: { eating: 2 },
  });
});

test("every state an earning loop makes over 520 minutes of a map run loads back, with the save time it was stamped with", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  let state = looping(SURVIVING, { stick: 4, berry: 2 }, COLD_REAL_MS);
  let loaded = 0;
  assert.ok(state.loops[1], "precondition: the earning loop stands");
  for (let minute = 0; minute < 520; minute += 1) {
    const stamped = withSaveTime(state, T0 + minute);
    const result = loadSavedGame(
      JSON.parse(JSON.stringify(savedGame(stamped))),
    );
    assert.equal(result.ok, true, `minute ${String(minute)}`);
    assert.deepEqual(result.state, stamped);
    loaded += 1;
    state = advanceLoopRun(state, 1, 1).state;
  }
  assert.equal(loaded, 520);
});

test("the states of an earning loop through a death, its settling and the next map run, and of a stopped earning loop, load back", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-245 "On the character's card and screen, until the next send or start of that character and after a load of the saved game state too, stands in the role `text-secondary` „Pętla zatrzymana · wprawa: {umiejętność} +{n}, …”, or „Pętla zatrzymana” where the earning loop gathered no practice"
  let state = practised(looping(EMPTY, { stick: 4 }, COLD_REAL_MS));
  assert.ok(state.loops[1], "precondition: the earning loop stands");
  const check = (name, given) => {
    assert.ok(Object.keys(given.loops).length > 0 || name === "after the stop");
    const stamped = withSaveTime(given, T0);
    const result = loadSavedGame(
      JSON.parse(JSON.stringify(savedGame(stamped))),
    );
    assert.equal(result.ok, true, name);
    assert.deepEqual(result.state, stamped, name);
  };
  for (let minute = 0; minute < COLD_DEATH_MINUTE - 1; minute += 1) {
    state = advanceLoopRun(state, 1, 1).state;
    if (minute % 20 === 0) check(`minute ${String(minute)}`, state);
  }
  state = advanceLoopRun(state, 1, 5).state;
  state = endLoopRun(state, 1, T0).state;
  check("after the covered death", state);
  state = advanceLoopRun(state, 1, 40).state;
  check("in the next map run", state);
  check("after the stop", stopLoop(state, 1).state);
  const second = startLoop(
    state,
    { mapId: "forest", characterId: 2 },
    T0,
  ).state;
  check("two earning loops", second);
  check("one stopped, one going", stopLoop(second, 1).state);
});

test("an earning loop beside a manual map run of another character loads back", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-241 "The game state holds its earning loops beside the one manual map run, by character number, so a character has at most one, each with the content of the program taken at its start, its map run going on or, in its place, the wait for the things of its list „Zabierz” (D-179), the number of that map run or of the one waited for, the count of its completions and the practice gathered from those completions since the player last took the practice waiting with „Odbierz”"
  const sent = send(game(), { mapId: "forest", characterId: 2 }, T0).state;
  const state = advanceMinutes(
    advanceLoopRun(startLoop(sent, FOREST, T0 + 1).state, 1, 30).state,
    30,
  ).state;
  const result = loadSavedGame(
    JSON.parse(JSON.stringify(savedGame(withSaveTime(state, T0)))),
  );
  assert.equal(result.ok, true);
  assert.deepEqual(Object.keys(result.state.loops), ["1"]);
  assert.equal(result.state.run.character.id, 2);
});

/** Freezes a value and everything it holds, so a write to it throws in strict code. */
/** Calls `call` on frozen inputs and checks that they still equal a copy taken before the call. */
function assertPure(name, call, ...inputs) {
  const before = JSON.parse(JSON.stringify(inputs));
  for (const input of inputs) deepFreeze(input);
  try {
    call();
  } catch (error) {
    assert.ok(
      !(
        error instanceof TypeError &&
        /read only|frozen|not extensible/.test(error.message)
      ),
      `${name} wrote to a frozen input: ${error.message}`,
    );
  }
  assert.deepEqual(JSON.parse(JSON.stringify(inputs)), before, name);
}

// invariant: simulation-inputs
// The pool of `tests/sim/simulation-inputs.test.mjs` holds no state with an earning loop, so the
// functions of the earning loop are given such states here, frozen.
test("no function of the earning loop changes a value passed to it, an earning loop, a death and a completion included", () => {
  const program = withTrip(EMPTY, [entry("stick", 2)], [entry("stick", 2)]);
  const fresh = game(program, { stick: 5 });
  const started = startLoop(fresh, FOREST, COLD_REAL_MS).state;
  const midway = advanceLoopRun(started, 1, 50).state;
  const completed = advanceLoopRun(
    oneShort(started, { stick: 3 }, { eating: 1 }),
    1,
    1,
  ).state;
  const dead = advanceLoopRun(dyingNext(started), 1, 1).state;
  const uncovered = usedUpUntil(dead, T0 + 1);
  const states = { fresh, started, midway, completed, dead, uncovered };
  for (const [name, state] of Object.entries(states)) {
    for (const [label, call] of [
      [
        "startLoop",
        (given) => startLoop(given, { ...FOREST, characterId: 2 }, T0),
      ],
      ["stopLoop", (given) => stopLoop(given, 1)],
      ["advanceLoopRun", (given) => advanceLoopRun(given, 1, 30)],
      ["endLoopRun", (given) => endLoopRun(given, 1, T0)],
      ["send", (given) => send(given, FOREST, T0)],
    ]) {
      const given = structuredClone(state);
      assertPure(`${label} on ${name}`, () => call(given), given);
    }
  }
  const practised = structuredClone(
    changing(fresh, 1, { skills: { eating: { practice: 3, ranks: {} } } }),
  );
  const team = practised.team;
  const character = team.characters[0];
  assertPure(
    "teamAfterDeath with a use left",
    () => teamAfterDeath(team, character, {}, T0, character),
    team,
    character,
  );
  const used = structuredClone(usedUpUntil(practised, T0 + 1).team);
  assertPure(
    "teamAfterDeath with none left",
    () =>
      teamAfterDeath(
        used,
        used.characters[0],
        { eating: 1 },
        T0,
        used.characters[0],
      ),
    used,
  );
  const knowing = structuredClone(started);
  assertPure(
    "programOf",
    () =>
      programOf(
        knowing,
        knowing.loops[1].program,
        1,
        knowing.loops[1].run.character.skills,
      ),
    knowing,
  );
});

// invariant: death-settled-once
// invariant: resurrection-renewal
test("what a death does to the team is one rule for a manual map run and an earning loop", () => {
  // decision: D-190 "A character's death takes what it carried and pays nothing of its map run; when the resurrection has no use left, it also takes all the character's practice, the practice gathered at its earning loop included, and every rank of branch it bought, and the character's generation number grows by one, its archetype unchanged, except that the death of a character with no practice yet — none in any skill, no rank of branch bought and none gathered at its earning loop — takes nothing besides what it carried, leaves the generation number as it was, uses up no use of the resurrection, whether one is left or not, and does not stop its earning loop"
  // decision: D-190 "The death of a character with practice uses up one use while any is left, and a death of a character with practice with none left stops its earning loop"
  for (const [name, state, kind] of [
    ["practice, a use left", practised(game()), "resurrectionUsed"],
    [
      "practice, the first use back at the moment",
      usedUpUntil(practised(game()), T0),
      "resurrectionUsed",
    ],
    [
      "practice, none left",
      usedUpUntil(practised(game()), T0 + 1),
      "progressLost",
    ],
    ["no practice, a use left", game(), "noPractice"],
    ["no practice, none left", usedUpUntil(game(), T0 + 1), "noPractice"],
  ]) {
    const viaFunction = teamAfterDeath(
      state.team,
      ala(state),
      {},
      T0,
      ala(state),
    );
    assert.equal(viaFunction.settlement.kind, kind, name);
    const loopDead = advanceLoopRun(
      dyingNext(startLoop(state, FOREST, T0).state),
      1,
      1,
    ).state;
    assert.deepEqual(
      endLoopRun(loopDead, 1, T0).state.team,
      viaFunction.team,
      name,
    );
    const manualDead = advanceMinutes(
      send(state, FOREST, T0).state,
      1000,
    ).state;
    assert.ok(manualDead.run.death, `${name}: precondition`);
    const settled = settleDeath(manualDead, T0).state;
    assert.deepEqual(settled.team, viaFunction.team, name);
    assert.equal(settled.run.deathSettlement.kind, kind, name);
  }
});

// D-190: the practice gathered at the earning loop is practice, whatever the skills hold.
test("a character with no practice in its skills has practice when its earning loop gathered some", () => {
  // decision: D-190 "A character's death takes what it carried and pays nothing of its map run; when the resurrection has no use left, it also takes all the character's practice, the practice gathered at its earning loop included, and every rank of branch it bought, and the character's generation number grows by one, its archetype unchanged, except that the death of a character with no practice yet — none in any skill, no rank of branch bought and none gathered at its earning loop — takes nothing besides what it carried, leaves the generation number as it was, uses up no use of the resurrection, whether one is left or not, and does not stop its earning loop"
  const bare = game().team.characters[0];
  const team = game().team;
  assert.equal(
    teamAfterDeath(team, bare, {}, T0, bare).settlement.kind,
    "noPractice",
  );
  assert.equal(
    teamAfterDeath(team, bare, { eating: 1 }, T0, bare).settlement.kind,
    "resurrectionUsed",
  );
  assert.equal(
    teamAfterDeath(team, bare, { eating: 0 }, T0, bare).settlement.kind,
    "noPractice",
  );
});

// invariant: resurrection-renewal
// D-190: a death of a character with no practice leaves the team and the character as they were, and
// the earning loop goes on at its next map run, the run that died paying nothing.
test("a death of a character with no practice takes the carried items only: the uses of the resurrection, the generation and the earning loop stay, uses left or not", () => {
  // decision: D-189 "Every run pays loot only on completion, an earning-loop run included; a run that ends in death pays neither loot nor practice."
  // decision: D-190 "A character's death takes what it carried and pays nothing of its map run; when the resurrection has no use left, it also takes all the character's practice, the practice gathered at its earning loop included, and every rank of branch it bought, and the character's generation number grows by one, its archetype unchanged, except that the death of a character with no practice yet — none in any skill, no rank of branch bought and none gathered at its earning loop — takes nothing besides what it carried, leaves the generation number as it was, uses up no use of the resurrection, whether one is left or not, and does not stop its earning loop"
  // decision: D-239 "Each map run of an earning loop is a map run of its own, followed at once by the next as long as the earning loop goes on"
  for (const nextReturnMs of [0, T0 + 1]) {
    const state = usedUpUntil(
      changingRun(
        dyingNext(
          looping(withTrip(EMPTY, [entry("berry", 2)], [entry("berry", 2)]), {
            berry: 4,
          }),
        ),
        1,
        { practice: { smallItemGathering: 9 } },
      ),
      nextReturnMs,
    );
    const passed = advanceLoopRun(state, 1, 1).state;
    assert.ok(passed.loops[1].run.death, "precondition: the character died");
    const after = endLoopRun(passed, 1, T0).state;
    assert.equal(after.team.resurrectionUsesSpent, 3, "the uses stay");
    assert.equal(
      after.team.resurrectionNextReturnAtMs,
      nextReturnMs,
      "the clock stays",
    );
    assert.deepEqual(ala(after), ala(passed));
    assert.equal(after.loops[1].runNumber, 2);
    assert.equal(after.loops[1].run.death, null);
    assert.deepEqual(
      after.loops[1].practice,
      {},
      "the run that died paid nothing",
    );
    // The berries of the dead run are gone, and the next one took the last two.
    assert.deepEqual(after.team.chest.pieces, { berry: 0 });
    assert.deepEqual(after.awayReport, []);
  }
});
