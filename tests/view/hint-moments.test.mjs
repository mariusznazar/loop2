// The part of a hint's moment the game state holds (D-482, D-04): `momentHolds(id, state)` of
// src/browser/view/hint-moments.ts says whether the moment of the hint `id` holds in `state`, read
// without the word „pierwszy”. For hints 3 and 5 it says whether the state is one their moment starts
// at; how long a moment once begun lasts, and when a hint counts as shown, belongs to the tracker
// (tests/view/hint-tracker.test.mjs). The game states are made by the simulation; where a case needs
// a state that a run of these programs does not reach, such as a completion, it writes that part in.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  end,
  mapRunEnded,
  newGame,
  nowAndNext,
  send,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { restoreHints } from "../../dist/browser/sim/hints.js";
import { advanceLoopRun, startLoop } from "../../dist/browser/sim/loop.js";
import {
  copyHasUnsavedChanges,
  createProgram,
  deleteProgram,
  discardCopyChanges,
  saveCopyAsNewProgram,
  saveCopyIntoProgram,
  switchProgram,
} from "../../dist/browser/sim/programs.js";
import { momentHolds } from "../../dist/browser/view/hint-moments.js";
import {
  always,
  explore,
  gather,
  kick,
  lightFire,
  program,
} from "../sim/reference-programs.mjs";
import {
  fullUnderstanding,
  newKnowingGame,
  withEdgeSolved,
  completedByAll,
} from "../sim/understanding-fixture.mjs";

const HINT_IDS = [
  "whoGoes",
  "streak",
  "noRule",
  "discovery",
  "ruleOrder",
  "chill",
  "campfire",
  "copyChange",
];

/** The discovery of the campfire alone, as a band holds it. */
const CAMPFIRE_BAND = {
  actions: [],
  trees: [],
  conditions: [],
  items: ["campfire"],
  creatures: [],
};

/** A program of one group with the actions of `actions`, each under „Zawsze”. */
const rulesOf = (...actions) =>
  program({
    groups: [{ name: "Program", rules: actions.map((each) => [always, each]) }],
  });

/** A new game with Ala, in no map run, with Las open to send her to. */
const idle = () => createCharacter(withEdgeSolved(newGame()), "Ala").state;

/** A game with Ala that knows everything, with Las — głębiej, where a wolf attacks, open. */
const knowing = () => ({
  ...createCharacter(newKnowingGame(), "Ala").state,
  solvedMaps: ["forestEdge", "forest", "forestDeep"],
});

/** The game with its one program replaced by `content`. */
const withProgram = (game, content) => ({
  ...game,
  programs: [{ ...game.programs[0], program: content }],
});

const sent = (game, mapId = "forest", realMs = 0) =>
  send(game, { mapId, characterId: 1 }, realMs).state;

/** `minutes` more game minutes of the map run, the pauses of discoveries before each lifted. */
function advance(state, minutes = 1) {
  let next = state;
  for (let minute = 0; minute < minutes; minute += 1) {
    next = advanceMinutes(setPaused(next, false).state, 1).state;
  }
  return next;
}

/** The first state after a further game minute of `state`'s map run in which `found` holds. */
function advanceUntil(state, found) {
  let next = state;
  for (let minute = 0; minute < 400; minute += 1) {
    next = advance(next);
    if (found(next)) return next;
    if (mapRunEnded(next.run)) break;
  }
  return assert.fail("precondition: the map run reaches the state of the case");
}

const rulesInCopy = (state) =>
  state.run.copy.program.groups.flatMap((group) => group.rules).length;

/** The band at the first chill of a new game in Las, at which the game writes a rule (D-123). */
const firstChill = () =>
  advanceUntil(sent(idle()), (state) => state.discovery !== null);

/** The band that names the campfire: the first stick gathered by a game that does not know it. */
function campfireBand() {
  const understanding = fullUnderstanding();
  understanding.items = understanding.items.filter(
    (item) => item !== "campfire",
  );
  const game = createCharacter(
    withEdgeSolved({ ...newGame(), understanding }),
    "Ala",
  ).state;
  const state = advanceUntil(
    sent(withProgram(game, rulesOf(gather("stick"), explore))),
    (next) => next.discovery !== null,
  );
  assert.deepEqual(
    state.discovery.items,
    ["campfire"],
    "precondition: the band names the campfire",
  );
  return state;
}

/** The minute of an attack in a map run of a copy that holds no rule. */
function attacked() {
  const state = advanceUntil(
    sent(knowing(), "forestDeep", 7919),
    (next) => nowAndNext(next).now.kind === "combat",
  );
  assert.equal(rulesInCopy(state), 0, "precondition: the copy holds no rule");
  return state;
}

const completed = (state) => ({
  ...state,
  run: { ...state.run, completion: { minute: state.run.minute } },
});

const atTemperature = (state, temperature) => ({
  ...state,
  run: { ...state.run, body: { ...state.run.body, temperature } },
});

/** Asserts `momentHolds(id, state)` for each `[name, state, expected]` of `variants`. */
function expectMoments(id, variants) {
  for (const [name, state, expected] of variants) {
    assert.equal(momentHolds(id, state), expected, `${id}: ${name}`);
  }
}

// Catches hint 2 read from the presence of a map run alone, so that it stands on the screen of an
// ended one; read from an earning loop; or held only in the first run of a game or its first minute.
test("hint 2 holds in a manual map run that has not ended, the first or a later one, and in no other state", () => {
  // decision: D-482 "A hint stands from the start of its moment to its end"
  const running = sent(idle());
  const death = advanceUntil(running, (state) => state.run.death !== null);
  const looping = startLoop(
    completedByAll({ ...idle(), solvedMaps: ["forestEdge", "forest"] }),
    { mapId: "forest", characterId: 1 },
    0,
  ).state;
  expectMoments("streak", [
    ["no map run", idle(), false],
    ["a map run at minute 0", running, true],
    ["the same run later", advance(running, 30), true],
    ["a paused run", setPaused(running, true).state, true],
    ["a later run, after „Zakończ”", sent(end(running).state), true],
    ["the run stopped by „Zakończ”", end(running).state, false],
    ["the run ended in death", death, false],
    ["the run ended in a completion", completed(running), false],
    ["an earning loop and no manual run", looping, false],
  ]);
});

// Catches hint 3's start read from the copy alone, so that it starts where the character does not
// wait, or from the wait alone, so that it starts over a copy with a rule the character cannot carry
// out; and rules counted in the first group only.
test("hint 3 starts while the character waits as „Teraz” writes it and the copy holds no rule, and not without both", () => {
  // decision: D-482 "A hint stands from the start of its moment to its end"
  const waiting = sent(idle());
  assert.equal(
    nowAndNext(waiting).now.kind,
    "wait",
    "precondition: „Teraz” writes the wait",
  );
  const noGroup = setProgram(waiting, { ...rulesOf(), groups: [] }).state;
  const kicking = sent(withProgram(idle(), rulesOf(kick)));
  assert.equal(
    nowAndNext(kicking).now.kind,
    "wait",
    "precondition: a kick outside a fight leaves the character waiting",
  );
  const secondGroup = setProgram(
    waiting,
    program({
      groups: [
        { name: "Pusta", rules: [] },
        { name: "Druga", rules: [[always, kick]] },
      ],
    }),
  ).state;
  assert.equal(nowAndNext(secondGroup).now.kind, "wait", "precondition");
  const exploring = advance(sent(withProgram(idle(), rulesOf(explore))));
  const emptied = setProgram(exploring, rulesOf()).state;
  assert.equal(
    nowAndNext(emptied).now.kind,
    "action",
    "precondition: the action under way goes on without its rule",
  );
  expectMoments("noRule", [
    ["a wait with an empty group", waiting, true],
    ["a wait with no group", noGroup, true],
    ["a wait over a copy with a rule", kicking, false],
    ["a wait over a rule in the second group", secondGroup, false],
    ["an action under way over a copy without a rule", emptied, false],
    ["a minute of an attack over a copy without a rule", attacked(), false],
    ["no map run", idle(), false],
  ]);
});

// Catches hint 4 read from the pause, which the player sets too, held only at the first discovery of
// a game, or left standing after „Wznów”.
test("hint 4 holds while the band of a discovery stands, the first one or a later one", () => {
  // decision: D-482 "A hint stands from the start of its moment to its end"
  const first = firstChill();
  const resumed = setPaused(first, false).state;
  const later = advanceUntil(resumed, (state) => state.discovery !== null);
  expectMoments("discovery", [
    ["a run before any discovery", sent(idle()), false],
    ["a run the player paused", setPaused(sent(idle()), true).state, false],
    ["the band of the first discovery", first, true],
    ["after „Wznów”", resumed, false],
    ["the band of a later discovery", later, true],
  ]);
});

// Catches rules counted in one group only, the rule the game wrote left out of the count, one rule
// counted as two, or the program on the list counted where no map run stands.
test("hint 5 starts while the copy of a map run holds two rules or more, counted in all its groups, the rule the game wrote included", () => {
  // decision: D-482 "A hint stands from the start of its moment to its end"
  const twoGroups = program({
    groups: [
      { name: "A", rules: [[always, kick]] },
      { name: "B", rules: [[always, explore]] },
    ],
  });
  const one = sent(withProgram(idle(), rulesOf(kick)));
  const written = advanceUntil(one, (state) => state.discovery !== null);
  assert.equal(rulesInCopy(written), 2, "precondition: the game wrote a rule");
  assert.equal(
    copyHasUnsavedChanges(written),
    false,
    "precondition: the rule is the game's",
  );
  expectMoments("ruleOrder", [
    ["a copy of no rule", sent(idle()), false],
    ["a copy of one rule", one, false],
    [
      "two rules in one group",
      sent(withProgram(idle(), rulesOf(kick, explore))),
      true,
    ],
    [
      "one rule in each of two groups",
      sent(withProgram(idle(), twoGroups)),
      true,
    ],
    [
      "three rules",
      sent(withProgram(idle(), rulesOf(kick, explore, kick))),
      true,
    ],
    ["a rule of the player and the rule the game wrote", written, true],
    [
      "a program of two rules with no map run",
      withProgram(idle(), rulesOf(kick, explore)),
      false,
    ],
  ]);
});

// Catches a chill read at or below the threshold in place of below it, or read from the band of the
// first chill, which „Wznów” clears while the character goes on being chilled.
test("hint 6 holds while the character is chilled, below 35 °C, in a map run", () => {
  // decision: D-482 "A hint stands from the start of its moment to its end"
  const first = firstChill();
  assert.ok(
    first.run.body.temperature < 35,
    "precondition: the first band is that of the chill",
  );
  const running = sent(idle());
  expectMoments("chill", [
    ["a warm body", running, false],
    ["at 35 °C", atTemperature(running, 35), false],
    ["just below 35 °C", atTemperature(running, 34.999999), true],
    ["the minute of the first chill", first, true],
    ["a chill after „Wznów”", setPaused(first, false).state, true],
    ["warmed back above the threshold", atTemperature(first, 36), false],
    ["no map run", idle(), false],
  ]);
});

// Catches hint 7 held at any band, or from the Understanding, which keeps the campfire after the
// band that named it is gone.
test("hint 7 holds while the band's discovery names the campfire", () => {
  // decision: D-482 "A hint stands from the start of its moment to its end"
  const band = campfireBand();
  expectMoments("campfire", [
    ["the band that names the campfire", band, true],
    ["a band that names no campfire", firstChill(), false],
    ["after „Wznów”", setPaused(band, false).state, false],
    ["a run of a game that knows the campfire", sent(knowing()), false],
  ]);
  assert.equal(momentHolds("discovery", band), true, "it is a band too");
});

// Catches the change read from the rules alone, which misses a change of the trip plan; the rule the
// game wrote counted as a change; an end tied to „Zapisz w programie” alone; or the hint standing
// where the copy's program is gone and „Zapisz w programie” with it, which the measure of unsaved
// changes alone does not tell apart.
test("hint 8 holds while the copy differs from its program and the program is on the list", () => {
  // decision: D-482 "A hint stands from the start of its moment to its end"
  const running = sent(idle());
  const edited = setProgram(running, rulesOf(explore)).state;
  const planned = setProgram(running, {
    ...running.run.copy.program,
    tripPlan: { take: [{ item: "berry", count: 1 }], bring: [] },
  }).state;
  const gone = deleteProgram(createProgram(running).state, 1).state;
  const editedGone = deleteProgram(createProgram(edited).state, 1).state;
  for (const state of [gone, editedGone]) {
    assert.equal(
      copyHasUnsavedChanges(state),
      true,
      "precondition: a copy whose program is gone counts as unsaved",
    );
  }
  const written = firstChill();
  assert.equal(rulesInCopy(written), 1, "precondition: the game wrote a rule");
  expectMoments("copyChange", [
    ["an unchanged copy", running, false],
    ["a rule added to the copy", edited, true],
    ["a change of the trip plan", planned, true],
    ["after „Zapisz w programie”", saveCopyIntoProgram(edited).state, false],
    ["after „Porzuć zmiany”", discardCopyChanges(edited).state, false],
    [
      "after „Zapisz jako nowy program”",
      saveCopyAsNewProgram(edited, "Druga").state,
      false,
    ],
    [
      "after a switch to another program",
      switchProgram(createProgram(edited).state, 2).state,
      false,
    ],
    ["the rule the game wrote", written, false],
    ["an unchanged copy whose program is gone", gone, false],
    ["a changed copy whose program is gone", editedGone, false],
    ["no map run", idle(), false],
  ]);
});

// Catches hint 1 read from the game state, such as from the team or from a map run, and the second
// place of hint 7 read from a rule of the copy, where only the window of a rule knows the pick.
test("hint 1 and the second place of hint 7 hold no state of their own", () => {
  const lighting = restoreHints(
    sent(withProgram(knowing(), rulesOf(lightFire))),
  );
  expectMoments("whoGoes", [
    ["a game with no character", newGame(), false],
    ["a character and no map run", idle(), false],
    ["a map run", sent(idle()), false],
    ["the hints brought back", restoreHints(idle()), false],
    ["the hints brought back in a map run", lighting, false],
  ]);
  expectMoments("campfire", [
    ["a rule that lights a campfire, the hints brought back", lighting, false],
  ]);
});

// Catches a hint of a map run left standing on the uncovered screen of an ended one, where the body
// stays chilled, the copy may be changed after the end and the band of a discovery made in the last
// minute stays in the game state (D-122).
test("no hint holds on the screen after the end of a map run, in death or a completion or „Zakończ”", () => {
  // decision: D-482 "A hint stands from the start of its moment to its end"
  /** The state with two rules in a changed copy and the band of the campfire. */
  const full = (state) => ({
    ...setProgram(state, rulesOf(kick, explore)).state,
    discovery: CAMPFIRE_BAND,
  });
  const living = full(firstChill());
  for (const id of [
    "streak",
    "discovery",
    "ruleOrder",
    "chill",
    "campfire",
    "copyChange",
  ]) {
    assert.equal(momentHolds(id, living), true, `precondition: ${id} holds`);
  }
  const death = advanceUntil(sent(idle()), (state) => state.run.death !== null);
  assert.ok(death.run.body.temperature < 35, "precondition: a death of cold");
  const emptyCompleted = completed(sent(idle()));
  for (const [name, state] of [
    ["death", full(death)],
    ["a completion", completed(living)],
    ["„Zakończ”", end(living).state],
    ["death over a copy without a rule", death],
    ["a completion over a copy without a rule", emptyCompleted],
  ]) {
    for (const id of HINT_IDS) {
      assert.equal(momentHolds(id, state), false, `${id} after ${name}`);
    }
  }
});

// Catches a moment of a hint read from the loop of a character in an earning loop, which has no
// screen of a map run of its own.
test("no hint holds from an earning loop alone", () => {
  const started = startLoop(
    completedByAll({ ...idle(), solvedMaps: ["forestEdge", "forest"] }),
    { mapId: "forest", characterId: 1 },
    0,
  ).state;
  const looping = advanceLoopRun(started, 1, 100).state;
  assert.ok(
    looping.loops[1].run.body.temperature < 35,
    "precondition: the character of the loop is chilled",
  );
  for (const id of HINT_IDS) {
    assert.equal(momentHolds(id, looping), false, id);
  }
});
