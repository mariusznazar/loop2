// The time of earning loops: the open game passing them minute by minute, the catch-up after a load
// passing the minutes away of all the characters together, and the report the catch-up writes. The
// expectations come from D-239 (a game minute of an earning loop is a real minute), D-240 (the
// catch-up goes in the order of the open game), D-241 (the end of an earning loop's map run is dealt with at
// once), D-242 (the clock of an earning loop), D-246 (the report), D-247 (the minutes it computes)
// and D-248 (the save time). The decisions name where the game departs
// from its predecessor: no upper bound of the catch-up (D-247), one button for the whole report
// and no minutes in a line of an earning loop that stopped in the open game (D-246). Where an expectation is
// a relation (the catch-up against the open game) no value comes from today's run; the rest are
// written out by hand from the sentences of the invariants.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createCharacter,
  newGame,
  send,
  advanceMinutes,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import {
  catchUp,
  closeAwayReport,
  loopSpan,
  passLoops,
  startLoop,
} from "../../dist/browser/sim/loop.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "./program-fixture.mjs";
import { REFERENCE_PROGRAMS } from "./reference-programs.mjs";
import { newKnowingGame, completedByAll } from "./understanding-fixture.mjs";
import { frozen } from "./frozen.mjs";
import { shortOfCompletion } from "./completion-fixture.mjs";

/** One real minute in ms: 60 s × 1000. */
const MIN = 60_000;
/** The renewal of one used use of the resurrection, 240 real minutes in ms: 240 × 60 000 (D-190). */
const RENEWAL_MS = 14_400_000;
/**
 * The start at this real moment seeds a map run on which the empty program dies in game minute 243,
 * of cold (`tests/sim/acceptance.test.mjs`, `tests/sim/minute-span-split.test.mjs`).
 */
const S = 1_760_000_800_000;
const COLD_DEATH_MINUTE = 243;
const FOREST = { mapId: "forest", characterId: 1 };
const FOREST_DEEP = { mapId: "forestDeep", characterId: 1 };
/**
 * A state of the attack generator whose next draw is below the 0.01 chance of the wolf of Las —
 * głębiej, so that the attack comes in the first minute the map allows it: game minute 181
 * (`tests/sim/encounters.test.mjs`).
 */
const WOLF_DRAW = 35;
const HEALTHY = { temperature: 37, satiety: 100, health: 100 };
/** One game minute from a death of cold: chilled, with health the next minute takes away. */
const DYING = { temperature: 30, satiety: 100, health: 0.1 };
const EXPLORE = { kind: "explore" };

const entry = (item, count) => ({ item, count });
const EMPTY = programFromRules();
/** Explores, and in a combat, where only a combat verb can be carried out, kicks. */
const WOLF_PROGRAM = programFromRules(
  { condition: { kind: "always" }, action: EXPLORE },
  { condition: { kind: "always" }, action: { kind: "kick" } },
);

/** `program` with the trip plan given. */
function withTrip(program, take, bring) {
  return { ...program, tripPlan: { take, bring } };
}

/** `skills` with one practice in each skill: what a character needs to have practice at all (D-190). */
function practised(skills) {
  return Object.fromEntries(
    Object.entries(skills).map(([id, skill]) => [
      id,
      { ...skill, practice: 1 },
    ]),
  );
}

/**
 * A knowing game with Ala (1) and Ola (2) in the team, each with a practice of 1 in each skill, Las
 * solved, the first program the empty one, all three uses of the team's resurrection left and the chest holding `chest`.
 */
function game(chest = {}) {
  let state = setProgram(newKnowingGame(), EMPTY).state;
  state = createCharacter(state, "Ala").state;
  state = createCharacter(state, "Ola").state;
  return completedByAll({
    ...state,
    solvedMaps: ["forestEdge", "forest"],
    team: {
      ...state.team,
      characters: state.team.characters.map((character) => ({
        ...character,
        skills: practised(character.skills),
      })),
      chest: { pieces: chest },
    },
  });
}

/** The game with the earning loops of Ala and Ola started, Ola's first, and saved at `S`. */
function looping(chest = {}) {
  let state = startLoop(game(chest), { ...FOREST, characterId: 2 }, S).state;
  state = startLoop(state, FOREST, S).state;
  return withSaveTime(state, S);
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

/** `state` with the earning loop of the character `id` changed by `change`. */
function changingLoop(state, id, change) {
  return {
    ...state,
    loops: { ...state.loops, [id]: { ...state.loops[id], ...change } },
  };
}

/** `state` with the map run of the earning loop of the character `id` changed by `change`. */
function changingRun(state, id, change) {
  const loop = state.loops[id];
  return changingLoop(state, id, { run: { ...loop.run, ...change } });
}

/** The map run of the character `id` `minutes` game minutes from a completion, carrying `backpack`. */
function shortBy(state, id, minutes, backpack = {}, practice = {}) {
  const run = state.loops[id].run;
  return changingRun(state, id, {
    ...shortOfCompletion(minutes, run.minute),
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, ...backpack },
    },
    practice,
  });
}

/** The map run of the character `id` one game minute from a death of cold. */
function dyingNext(state, id) {
  return changingRun(state, id, { body: { ...DYING } });
}

/**
 * The game with the earning loop of Ala alone started on Las — głębiej, the map of the wolf, and saved at
 * `S`, her map run in game minute 180 with `body`, an exploration under way and the attack generator
 * at `WOLF_DRAW`: the attack comes in the next game minute.
 */
function wolfNext(body = HEALTHY) {
  const solved = completedByAll({
    ...game(),
    solvedMaps: ["forestEdge", "forest", "forestDeep"],
  });
  const started = withSaveTime(startLoop(solved, FOREST_DEEP, S).state, S);
  const prepared = changingRun(started, 1, {
    minute: 180,
    attackRandom: WOLF_DRAW,
    body: { ...body },
    streak: 180,
    current: {
      activity: { kind: "rule", ruleId: 1, action: EXPLORE },
      startMinute: 175,
      endMinute: 195,
      stepTo: null,
    },
  });
  return withProgram(prepared, 1, WOLF_PROGRAM);
}

/**
 * The state with the team's uses of the resurrection as given: `spent` used, the next of them returning
 * at the real moment `nextMs`, or with none spent `null`.
 */
function withUses(state, spent, nextMs) {
  return {
    ...state,
    team: {
      ...state.team,
      resurrectionUsesSpent: spent,
      resurrectionNextReturnAtMs: nextMs,
    },
  };
}

/** The state with all three uses spent, the first one returning at the real moment `returnMs`. */
function usedUpUntil(state, returnMs) {
  return withUses(state, 3, returnMs);
}

/** The state with two uses spent: one left, the clock running to a moment far beyond the cases' readings. */
function oneLeft(state) {
  return withUses(state, 2, S + 10_000 * MIN);
}

/** The state with the character `id` having no practice yet: no practice and no rank in any skill. */
function withoutPractice(state, id) {
  const [character] = game().team.characters.filter(
    (listed) => listed.id === id,
  );
  return changing(state, id, {
    skills: Object.fromEntries(
      Object.keys(character.skills).map((skill) => [
        skill,
        { practice: 0, ranks: {} },
      ]),
    ),
  });
}

/** The game with the earning loop of Ala alone started and saved at `S`: Ola, in the team, has none. */
function aloneLooping(chest = {}) {
  return withSaveTime(startLoop(game(chest), FOREST, S).state, S);
}

const withProgram = (state, id, program) =>
  changingLoop(state, id, { program });

const ala = (state) => state.team.characters[0];

/** The report a state holds, as lines keyed by the character, for a short expectation. */
const line = (characterId, over = {}) => ({
  characterId,
  minutes: 0,
  chest: {},
  resurrectionUsed: false,
  stop: null,
  ...over,
});

/** A state loads back from its saved document, stamped with the moment given. */
function assertLoadsBack(state, label) {
  const stamped = withSaveTime(state, S);
  const loaded = loadSavedGame(JSON.parse(JSON.stringify(savedGame(stamped))));
  assert.equal(loaded.ok, true, `${label} loads back`);
  assert.deepEqual(loaded.state, stamped, label);
}

/** The open game over `minutes` whole minutes, one call to `passLoops` for each. */
function openGame(state, fromMs, minutes) {
  let current = state;
  let clock = fromMs;
  const events = [];
  for (let minute = 0; minute < minutes; minute += 1) {
    const passed = passLoops(current, clock, clock + MIN);
    current = passed.state;
    clock = passed.clockMs;
    events.push(...passed.events);
  }
  return { state: current, clockMs: clock, events };
}

// `catch-up-minutes` at its smallest: the span of real time as whole minutes, the rest waiting.
test("the span gives whole minutes and the clock's new value, the rest waiting, and a clock turned back gives none and the reading", () => {
  // decision: D-239 "An earning loop goes one game minute per real minute, and the speed control does not reach it, while a manual map run may be fast-forwarded"
  // decision: D-242 "Earning loops go by the browser's date, on one loop clock of the browser view: a date apart from the game state up to which their whole game minutes have been counted, each game minute as long as the balance data gives, and a reading before it passes zero game minutes and sets it to that reading"
  const from = 5_000_000;
  assert.deepEqual(loopSpan(from, from + 90_000), {
    minutes: 1,
    clockMs: from + MIN,
  });
  assert.deepEqual(loopSpan(from, from + MIN), {
    minutes: 1,
    clockMs: from + MIN,
  });
  assert.deepEqual(loopSpan(from, from + MIN - 1), {
    minutes: 0,
    clockMs: from,
  });
  assert.deepEqual(loopSpan(from, from), { minutes: 0, clockMs: from });
  assert.deepEqual(loopSpan(from, from + 7 * MIN + 59_999), {
    minutes: 7,
    clockMs: from + 7 * MIN,
  });
  // Turned back: nothing is taken and the clock runs from the reading.
  assert.deepEqual(loopSpan(from, from - 1), { minutes: 0, clockMs: from - 1 });
  assert.deepEqual(loopSpan(from, 0), { minutes: 0, clockMs: 0 });
  // A time of any sign is arithmetic; no upper bound (D-247): ten years of minutes.
  assert.deepEqual(loopSpan(-90_000, 0), { minutes: 1, clockMs: -30_000 });
  const tenYears = 10 * 365 * 24 * 60;
  assert.deepEqual(loopSpan(0, tenYears * MIN), {
    minutes: tenYears,
    clockMs: tenYears * MIN,
  });
});

test("a moment that is no safe integer is a RangeError in the span, the open game and the catch-up", () => {
  const state = looping();
  for (const bad of [NaN, Infinity, 1.5, "1", undefined, 2 ** 53]) {
    assert.throws(() => loopSpan(bad, 0), RangeError);
    assert.throws(() => loopSpan(0, bad), RangeError);
    assert.throws(() => passLoops(state, S, bad), RangeError);
    assert.throws(() => passLoops(state, bad, S), RangeError);
    assert.throws(() => catchUp(state, bad), RangeError);
  }
});

// invariant: catch-up-minutes
test("the catch-up passes an earning loop one game minute for each whole real minute from the save time, and the rest waits", () => {
  // decision: D-239 "An earning loop goes one game minute per real minute, and the speed control does not reach it, while a manual map run may be fast-forwarded"
  const state = looping();
  const at90 = catchUp(state, S + 90_000);
  assert.equal(at90.clockMs, S + MIN);
  assert.equal(at90.state.loops[1].run.minute, 1);
  assert.equal(at90.state.loops[2].run.minute, 1);
  const exact = catchUp(state, S + MIN);
  assert.equal(exact.clockMs, S + MIN);
  assert.equal(exact.state.loops[1].run.minute, 1);
  // Just under a minute: nothing passes, the very state, the rest waiting at the save time.
  const under = catchUp(state, S + MIN - 1);
  assert.equal(under.state, state);
  assert.deepEqual(under.events, []);
  assert.equal(under.clockMs, S);
  const zero = catchUp(state, S);
  assert.equal(zero.state, state);
  assert.equal(zero.clockMs, S);
  // The rest, read again later from the clock's value, completes a minute: nothing was lost.
  const later = passLoops(at90.state, at90.clockMs, S + 2 * MIN);
  assert.equal(later.state.loops[1].run.minute, 2);
});

// invariant: catch-up-minutes
test("a clock turned back before the save time passes nothing, takes nothing and starts the clock from the reading", () => {
  // decision: D-242 "Earning loops go by the browser's date, on one loop clock of the browser view: a date apart from the game state up to which their whole game minutes have been counted, each game minute as long as the balance data gives, and a reading before it passes zero game minutes and sets it to that reading"
  const state = looping({ stick: 4 });
  for (const now of [S - 1, S - 100 * MIN, 0, -5 * MIN]) {
    const result = catchUp(state, now);
    assert.equal(result.state, state);
    assert.deepEqual(result.events, []);
    assert.equal(result.clockMs, now);
    assert.deepEqual(result.state.team.chest.pieces, { stick: 4 });
    assert.equal(result.state.loops[1].run.minute, 0);
  }
  const open = passLoops(state, S, S - 1);
  assert.equal(open.state, state);
  assert.equal(open.clockMs, S - 1);
});

test("a negative save time catches up as arithmetic gives it", () => {
  const state = withSaveTime(looping(), -150_000);
  const result = catchUp(state, 0);
  assert.equal(result.clockMs, 2 * MIN - 150_000);
  assert.equal(result.state.loops[1].run.minute, 2);
});

test("with a save time of null the catch-up returns the very state and a clock set to the reading", () => {
  // decision: D-242 "Earning loops go by the browser's date, on one loop clock of the browser view: a date apart from the game state up to which their whole game minutes have been counted, each game minute as long as the balance data gives, and a reading before it passes zero game minutes and sets it to that reading"
  for (const state of [looping(), game()]) {
    const never = { ...state, saveTimeMs: null };
    const unsaved = catchUp(never, S + 50 * MIN);
    assert.equal(unsaved.state, never);
    assert.deepEqual(unsaved.events, []);
    assert.equal(unsaved.clockMs, S + 50 * MIN);
  }
});

test("with no earning loop the minutes pass at the camp, and the clock keeps the rest shorter than a minute", () => {
  // decision: D-242 "The loop clock runs also while no character is in an earning loop."
  const fresh = withSaveTime(game(), S);
  for (const passed of [
    catchUp(fresh, S + 5 * MIN + 20_000),
    passLoops(fresh, S, S + 5 * MIN + 20_000),
  ]) {
    assert.equal(passed.clockMs, S + 5 * MIN);
    assert.deepEqual(passed.events, []);
    // Five minutes of 0.6 off the full 100.
    assert.equal(passed.state.camp.characters[1].satiety, 97);
    assert.deepEqual(passed.state.awayReport, []);
  }
});

test("the open game passes no minute before a whole one: the very state, the clock where it stood", () => {
  // decision: D-239 "An earning loop goes one game minute per real minute, and the speed control does not reach it, while a manual map run may be fast-forwarded"
  // decision: D-242 "Earning loops go by the browser's date, on one loop clock of the browser view: a date apart from the game state up to which their whole game minutes have been counted, each game minute as long as the balance data gives, and a reading before it passes zero game minutes and sets it to that reading"
  const state = looping();
  const result = passLoops(state, S, S + MIN - 1);
  assert.equal(result.state, state);
  assert.deepEqual(result.events, []);
  assert.equal(result.clockMs, S);
});

// D-250: the catch-up reads neither the manual run nor the pause.
test("the catch-up and the open game read neither the manual map run nor the pause, and leave them as they stand", () => {
  // decision: D-212 "No time that passed between the save and the load advances it, the computing of time away included"
  // decision: D-239 "An earning loop goes one game minute per real minute, and the speed control does not reach it, while a manual map run may be fast-forwarded"
  // decision: D-250 "A pause of a manual map run, its stop at a discovery and the screen after its end hold that map run, and the earning loops of other characters and the work at the camp go on through them"
  const manual = send(game(), FOREST, S).state;
  // Ola has an earning loop beside Ala's manual map run, which sits paused one minute in.
  let state = startLoop(manual, { ...FOREST, characterId: 2 }, S).state;
  state = advanceMinutes(state, 1).state;
  // Ela stays at the camp, where her satiety falls 0.6 a game minute.
  state = createCharacter(state, "Ela").state;
  state = { ...state, paused: true, pace: 16 };
  state = withSaveTime(state, S);
  const atCamp = (after) => after.camp.characters[3].satiety;
  const result = catchUp(state, S + 10 * MIN);
  assert.equal(result.state.loops[2].run.minute, 10);
  assert.equal(result.state.run, state.run);
  assert.equal(result.state.paused, true);
  assert.equal(result.state.pace, 16);
  assert.equal(result.state.discovery, state.discovery);
  assert.equal(result.state.realMsCarry, state.realMsCarry);
  assert.equal(atCamp(result.state), 94);
  const live = passLoops(state, S, S + 10 * MIN);
  assert.equal(live.state.loops[2].run.minute, 10);
  assert.equal(live.state.run, state.run);
  assert.equal(live.state.paused, true);
  assert.equal(atCamp(live.state), 94);
});

// invariant: catch-up-death-moment
test("a death in game minute 243 of the catch-up is settled at the save time plus 243 minutes, whatever the reading", () => {
  const state = aloneLooping();
  const death = S + COLD_DEATH_MINUTE * MIN;
  // Covered: one of the three uses is spent, and the clock returns it the renewal after that moment.
  for (const now of [death, death + 57 * MIN + 31_000]) {
    const result = catchUp(state, now);
    assert.equal(result.state.team.resurrectionUsesSpent, 1);
    assert.equal(
      result.state.team.resurrectionNextReturnAtMs,
      death + RENEWAL_MS,
    );
    assert.equal(ala(result.state).generation, 1);
  }
});

// invariant: catch-up-death-moment
test("a use returning exactly at the moment of the death covers it, and a millisecond later does not", () => {
  const death = S + COLD_DEATH_MINUTE * MIN;
  const reading = S + 300 * MIN + 17_000;
  const covered = catchUp(usedUpUntil(aloneLooping(), death), reading).state;
  assert.equal(ala(covered).generation, 1);
  assert.equal(covered.team.resurrectionUsesSpent, 3);
  assert.equal(covered.team.resurrectionNextReturnAtMs, death + RENEWAL_MS);
  assert.ok(covered.loops[1]);
  const lost = catchUp(usedUpUntil(aloneLooping(), death + 1), reading).state;
  assert.equal(ala(lost).generation, 2);
  assert.equal(lost.team.resurrectionUsesSpent, 3);
  assert.equal(lost.team.resurrectionNextReturnAtMs, death + 1);
  assert.equal(lost.loops[1], undefined);
});

// invariant: catch-up-death-moment
test("the moment of a death is the same in one call and in calls split at any minute", () => {
  // decision: D-242 "Each game minute has its own real moment, the loop clock's value plus the real time up to and including that game minute, and a death in it is settled at that moment, in the open game as in the catch-up"
  const state = aloneLooping();
  const death = S + COLD_DEATH_MINUTE * MIN;
  const split = openGame(state, S, 300).state;
  assert.equal(split.team.resurrectionUsesSpent, 1);
  assert.equal(split.team.resurrectionNextReturnAtMs, death + RENEWAL_MS);
  const whole = passLoops(state, S, S + 300 * MIN).state;
  assert.deepEqual(whole, split);
  const uneven = passLoops(
    passLoops(state, S, S + 100 * MIN + 1).state,
    S + 100 * MIN,
    S + 300 * MIN,
  ).state;
  assert.deepEqual(uneven, split);
});

/**
 * The open game minute by minute against the catch-up, over the same span: the same characters, earning
 * loops, chest and resurrection, and the same ends in the same order.
 */
function assertRelation(state, minutes, label) {
  const open = openGame(state, S, minutes);
  const caught = catchUp(state, S + minutes * MIN);
  assert.equal(open.clockMs, caught.clockMs, label);
  assert.deepEqual(
    open.state.team.chest,
    caught.state.team.chest,
    `${label}: chest`,
  );
  assert.deepEqual(open.state.team, caught.state.team, `${label}: team`);
  assert.deepEqual(open.state.loops, caught.state.loops, `${label}: loops`);
  assert.deepEqual(open.events, caught.events, `${label}: events`);
}

// invariant: catch-up-state
// D-240: a relation, so no value comes from today's run.
test("a character alone in an earning loop ends the catch-up as the open game does, through a covered death and an uncovered one", () => {
  // decision: D-239 "Each map run of an earning loop is a map run of its own, followed at once by the next as long as the earning loop goes on"
  // decision: D-241 "In every game state the browser view holds or a saved game state admits, the map run of an earning loop is going on or the earning loop waits for the things of its list „Zabierz” (D-179): the function that reaches its end deals with that end at once"
  // It dies of cold in minute 243 and again 243 minutes later: each death is covered, the second by the
  // use the first death's clock returns, 240 minutes after the first, so the earning loop goes on.
  assertRelation(aloneLooping({ stick: 3 }), 600, "covered then covered");
  const longer = catchUp(aloneLooping(), S + 600 * MIN).state;
  assert.equal(ala(longer).generation, 1);
  assert.equal(longer.loops[1].runNumber, 3);
  // The use of the first death returned at minute 483 and the clock stopped with the stock full; the
  // second death, in minute 486, spent a use of the full stock and started the clock anew.
  assert.equal(longer.team.resurrectionUsesSpent, 1);
  assert.equal(
    longer.team.resurrectionNextReturnAtMs,
    S + 486 * MIN + RENEWAL_MS,
  );
  // Uncovered at the first death.
  const uncovered = usedUpUntil(aloneLooping(), S + 400 * MIN);
  assertRelation(uncovered, 600, "uncovered");
  const stopped = catchUp(uncovered, S + 600 * MIN).state;
  assert.equal(ala(stopped).generation, 2);
  assert.equal(stopped.loops[1], undefined);
  // Through a completion, deposit into the chest and the take of the next map run.
  let completing = shortBy(aloneLooping({ moss: 50 }), 1, 1, { stick: 4 });
  completing = withProgram(
    completing,
    1,
    withTrip(EMPTY, [entry("moss", 5)], [entry("stick", 4)]),
  );
  assertRelation(completing, 600, "through a completion");
  const done = catchUp(completing, S + MIN).state;
  assert.equal(done.loops[1].completed, 1);
  assert.deepEqual(done.team.chest.pieces, { moss: 45, stick: 4 });
});

// invariant: catch-up-state
// D-240: a relation, so no value comes from today's run.
test("a character whose map run meets a wolf's attack ends the catch-up as the open game does, with the combat under way at the end of the span, resolved in it and ending in a covered death", () => {
  // decision: D-140 "A creature acts by pairs of condition and action kept in its data, of the same form as program rules, and an attack interrupts the action under way, which is lost"
  // decision: D-190 "The death of a character with practice uses up one use while any is left, and a death of a character with practice with none left stops its earning loop"
  // decision: D-240 "The catch-up takes place when the player returns and advances the missed game minutes of all the characters together, one game minute after another, within each game minute the characters in the order of the player's list, as in the open game (D-242)"
  const state = wolfNext();
  // Preconditions: the wolf attacks in game minute 181 and the combat is resolved in minute 186.
  const underWay = openGame(state, S, 3).state.loops[1].run;
  assert.equal(underWay.activeCombat?.attackMinute, 181);
  const resolved = openGame(state, S, 20).state.loops[1].run;
  assert.equal(resolved.activeCombat, null);
  assert.equal(resolved.lastCombat?.attackMinute, 181);
  assert.notEqual(resolved.lastCombat?.result ?? null, null);
  assertRelation(state, 3, "the combat under way");
  assertRelation(state, 20, "the combat resolved");
  // The character's health low enough for the combat to end in its death, which the resurrection covers.
  const dying = wolfNext({ ...HEALTHY, health: 30 });
  const opened = openGame(dying, S, 20).state;
  assert.equal(
    opened.loops[1].runNumber,
    2,
    "precondition: the first map run died",
  );
  assert.equal(ala(opened).generation, 1);
  assertRelation(dying, 20, "a death in the combat");
  assert.deepEqual(catchUp(dying, S + 20 * MIN).state.awayReport, [
    line(1, { minutes: 20, resurrectionUsed: true }),
  ]);
});

// invariant: loop-run-knowledge
// D-249: an earning loop passes through a span in which a manual map run would discover, and the
// Understanding and the programs stay.
test("a catch-up across the first chill leaves the Understanding and the programs as they were", () => {
  // decision: D-249 "A map run of an earning loop discovers nothing: the Understanding and the program stay as they stand, game time goes on, and the game writes no program rule at a discovery, and the player discovers what the character met in a manual map run"
  let state = setProgram(newGame(), EMPTY).state;
  state = completedByAll({
    ...createCharacter(state, "Ala").state,
    solvedMaps: ["forestEdge", "forest"],
  });
  const manual = advanceMinutes(send(state, FOREST, S).state, 100);
  assert.ok(
    manual.events.some((event) => event.kind === "discovered"),
    "precondition: a manual map run discovers within these minutes",
  );
  const started = withSaveTime(startLoop(state, FOREST, S).state, S);
  const result = catchUp(started, S + 100 * MIN);
  assert.equal(result.state.loops[1].run.minute, 100);
  assert.deepEqual(result.state.understanding, state.understanding);
  assert.deepEqual(result.state.programs, state.programs);
  assert.deepEqual(result.state.loops[1].program, state.programs[0].program);
  assert.equal(result.state.discovery, null);
  assert.deepEqual(result.events, []);
});

// invariant: minute-span-split
// invariant: map-run-repeatability
// D-242: one minute step, the moments counted from the loop clock, the open game
// minute by minute, so every split of a span agrees, through the ends of map runs.
test("the open game over a span gives the same state and events in calls of any size", () => {
  // decision: D-242 "In the open game a reading passes its game minutes one after another, within each game minute the characters in the team's order, however many game minutes it brings; the death and the first completion of the manual map run that the reading brings are settled after those game minutes, at the reading, so that of two deaths for the account's last use of the resurrection in the open game the earlier in real time takes it, and the clock of the returns runs from the moment of the death that started it"
  let state = shortBy(looping({ moss: 50 }), 1, 1, { stick: 4 });
  state = withProgram(
    state,
    1,
    withTrip(EMPTY, [entry("moss", 5)], [entry("stick", 4)]),
  );
  const reference = openGame(state, S, 700);
  const whole = passLoops(state, S, S + 700 * MIN);
  assert.deepEqual(whole.state, reference.state);
  assert.deepEqual(whole.events, reference.events);
  assert.equal(whole.clockMs, S + 700 * MIN);
  for (const sizes of [
    [1, 699],
    [243, 457],
    [242, 1, 1, 456],
    [100, 100, 100, 100, 100, 100, 100],
    [350, 350],
  ]) {
    let current = state;
    let clock = S;
    const events = [];
    for (const size of sizes) {
      const passed = passLoops(current, clock, clock + size * MIN + 31_000);
      current = passed.state;
      clock = passed.clockMs;
      events.push(...passed.events);
    }
    assert.deepEqual(current, reference.state, sizes.join("+"));
    assert.deepEqual(events, reference.events, sizes.join("+"));
  }
  assert.ok(reference.events.length >= 4, "precondition: the span met ends");
  // Repeated from the same state: the same route.
  assert.deepEqual(openGame(state, S, 700), reference);
  assert.deepEqual(
    catchUp(state, S + 700 * MIN),
    catchUp(state, S + 700 * MIN),
  );
});

test("the open game passes minute by minute, the characters in the team's order, and gives one event for each end", () => {
  // decision: D-242 "In the open game a reading passes its game minutes one after another, within each game minute the characters in the team's order, however many game minutes it brings; the death and the first completion of the manual map run that the reading brings are settled after those game minutes, at the reading, so that of two deaths for the account's last use of the resurrection in the open game the earlier in real time takes it, and the clock of the returns runs from the moment of the death that started it"
  let state = looping();
  state = dyingNext(dyingNext(state, 1), 2);
  const result = passLoops(state, S, S + MIN);
  assert.deepEqual(result.events, [
    { kind: "loopRunEnded", characterId: 1 },
    { kind: "loopRunEnded", characterId: 2 },
  ]);
  // Ola ends in minute 1, Ala in minute 2: the minutes come first.
  let staggered = shortBy(looping(), 1, 2);
  staggered = shortBy(staggered, 2, 1);
  const order = passLoops(staggered, S, S + 2 * MIN);
  assert.deepEqual(order.events, [
    { kind: "loopRunEnded", characterId: 2 },
    { kind: "loopRunEnded", characterId: 1 },
  ]);
});

// invariant: trip-transfer
test("with room in the chest for one, the character that completes first in time gets it, and of two in one game minute the character earlier on the list, in the open game and the catch-up alike", () => {
  // decision: D-240 "The catch-up takes place when the player returns and advances the missed game minutes of all the characters together, one game minute after another, within each game minute the characters in the order of the player's list, as in the open game (D-242)"
  // decision: D-240 "Each character finds in the chest and at the campfire of the camp what the game minutes before and the characters earlier on the list left there"
  // decision: D-242 "In the open game a reading passes its game minutes one after another, within each game minute the characters in the team's order, however many game minutes it brings; the death and the first completion of the manual map run that the reading brings are settled after those game minutes, at the reading, so that of two deaths for the account's last use of the resurrection in the open game the earlier in real time takes it, and the clock of the returns runs from the moment of the death that started it"
  // decision: D-246 "After being away the player reads a report on Siedziba, one line for each character that had an earning loop, a later earning loop of a character whose earning loop a death stopped opening a line of its own, each line standing in the card of its character in „Drużyna”, under a line, with no name before it, the line of an earning loop a death stopped before a later line of that character: an earning loop a death stopped in `danger`, „pętla stanęła po {m} min — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie. Teraz to pokolenie {n}.”, and the others in `text`, „{m} min · skrzynka: {przedmiot} +{n}, {przedmiot} −{n} · wprawa do odebrania: {umiejętność} +{n}”, with „Odbierz” in `positive` where practice waits, a button that opens no screen, with what is empty left out, with „ · wskrzeszenie zużyte” where a resurrection covered a death, {m} in both lines being the game minutes the catch-up passed"
  let base = looping({ moss: 57 });
  base = withProgram(base, 1, withTrip(EMPTY, [], [entry("stick", 5)]));
  base = withProgram(base, 2, withTrip(EMPTY, [], [entry("berry", 5)]));
  const ending = (alaMinute, olaMinute) =>
    shortBy(shortBy(base, 1, alaMinute, { stick: 5 }), 2, olaMinute, {
      berry: 5,
    });
  for (const [label, state, pieces, alaChange, olaChange] of [
    ["Ola first", ending(2, 1), { moss: 57, berry: 3 }, {}, { berry: 3 }],
    ["together", ending(2, 2), { moss: 57, stick: 3 }, { stick: 3 }, {}],
  ]) {
    const open = passLoops(state, S, S + 2 * MIN).state;
    assert.deepEqual(open.team.chest.pieces, pieces, `${label}: open game`);
    // The open game writes nothing for completions.
    assert.deepEqual(open.awayReport, [], label);
    const caught = catchUp(state, S + 2 * MIN).state;
    assert.deepEqual(caught.team.chest.pieces, pieces, `${label}: catch-up`);
    assert.deepEqual(
      caught.awayReport,
      [
        line(1, { minutes: 2, chest: alaChange }),
        line(2, { minutes: 2, chest: olaChange }),
      ],
      label,
    );
  }
});

// invariant: trip-transfer
test("in the catch-up a character takes from the chest what another brought in an earlier game minute, and nothing brought only later", () => {
  // decision: D-240 "The catch-up takes place when the player returns and advances the missed game minutes of all the characters together, one game minute after another, within each game minute the characters in the order of the player's list, as in the open game (D-242)"
  // decision: D-240 "Each character finds in the chest and at the campfire of the camp what the game minutes before and the characters earlier on the list left there"
  const brings = withTrip(EMPTY, [], [entry("stick", 4)]);
  const takes = withTrip(EMPTY, [entry("stick", 2)], []);
  let state = shortBy(looping(), 1, 2);
  state = shortBy(state, 2, 1, { stick: 4 });
  state = withProgram(withProgram(state, 1, takes), 2, brings);
  // Ola brings 4 sticks in minute 1, so Ala, higher on the list, finds them at her end in minute 2.
  const handed = catchUp(state, S + 2 * MIN).state;
  assert.deepEqual(handed.team.chest.pieces, { stick: 2 });
  assert.equal(handed.loops[1].run.character.backpack.stick, 2);
  assert.deepEqual(handed.awayReport, [
    line(1, { minutes: 2, chest: { stick: -2 } }),
    line(2, { minutes: 2, chest: { stick: 4 } }),
  ]);
  // Ola's end comes in minute 1 and Ala brings the sticks in minute 2, so Ola goes on without them.
  let early = shortBy(looping(), 1, 2, { stick: 4 });
  early = shortBy(early, 2, 1);
  early = withProgram(withProgram(early, 1, brings), 2, takes);
  const missed = catchUp(early, S + 2 * MIN).state;
  assert.deepEqual(missed.team.chest.pieces, { stick: 4 });
  assert.equal(missed.loops[2].run.character.backpack.stick ?? 0, 0);
  assert.deepEqual(missed.awayReport, [
    line(1, { minutes: 2, chest: { stick: 4 } }),
    line(2, { minutes: 2 }),
  ]);
});

/**
 * The game with Ala, Ola and Ela in earning loops with `program` on Las, saved at `S`, each started at a
 * moment of its own, so that their map runs differ and end apart.
 */
function threeLooping(program, chest) {
  let state = createCharacter(game(chest), "Ela").state;
  state = completedByAll({
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((character) => ({
        ...character,
        skills: practised(character.skills),
      })),
    },
  });
  state = setProgram(state, program).state;
  for (const characterId of [1, 2, 3])
    state = startLoop(
      state,
      { ...FOREST, characterId },
      S + characterId * 7919,
    ).state;
  return withSaveTime(state, S);
}

// invariant: catch-up-state
// invariant: minute-span-split
// D-240, D-242: relations, so no value comes from today's run.
test("characters that meet at the chest and at the resurrection end the catch-up, and one reading of many minutes, as the open game does minute by minute", () => {
  // decision: D-240 "The catch-up takes place when the player returns and advances the missed game minutes of all the characters together, one game minute after another, within each game minute the characters in the order of the player's list, as in the open game (D-242)"
  // decision: D-242 "In the open game a reading passes its game minutes one after another, within each game minute the characters in the team's order, however many game minutes it brings; the death and the first completion of the manual map run that the reading brings are settled after those game minutes, at the reading, so that of two deaths for the account's last use of the resurrection in the open game the earlier in real time takes it, and the clock of the returns runs from the moment of the death that started it"
  const swapping = withTrip(
    REFERENCE_PROGRAMS.forestBest,
    [entry("stick", 3), entry("berry", 2)],
    [entry("stick", 2), entry("berry", 3), entry("moss", 2)],
  );
  let dying = threeLooping(EMPTY, { stick: 9 });
  dying = shortBy(dying, 1, 3, { stick: 4 });
  dying = shortBy(dying, 2, 1, { berry: 5 });
  dying = withProgram(
    dying,
    1,
    withTrip(EMPTY, [entry("berry", 2)], [entry("stick", 4)]),
  );
  dying = withProgram(
    dying,
    2,
    withTrip(EMPTY, [entry("stick", 3)], [entry("berry", 5)]),
  );
  // Ela dies in minute 1 and takes one of the two uses left; the last one goes to the first of the three
  // deaths of cold some 243 minutes later, and the other two deaths stop their earning loops.
  dying = withUses(dyingNext(dying, 3), 1, S + 10_000 * MIN);
  for (const [label, state, minutes, ends, stops] of [
    [
      "map runs that complete",
      threeLooping(swapping, { stick: 5 }),
      1500,
      4,
      0,
    ],
    ["deaths that stop two earning loops", dying, 400, 6, 2],
  ]) {
    const reference = openGame(state, S, minutes);
    assert.ok(reference.events.length >= ends, `${label}: precondition, ends`);
    assert.ok(
      3 - Object.keys(reference.state.loops).length >= stops,
      `${label}: precondition, stops`,
    );
    const whole = passLoops(state, S, S + minutes * MIN);
    assert.deepEqual(whole.state, reference.state, label);
    assert.deepEqual(whole.events, reference.events, `${label}: events`);
    assertRelation(state, minutes, label);
  }
});

// invariant: trip-transfer
// invariant: trip-run-end
// D-246: each character's own
// change of the chest; the practice its earning loop gathered stands at the earning loop and in no line (D-189).
test("each character's line holds its own change of the chest with no zero kept, and the practice stays at the earning loop", () => {
  // decision: D-189 "Earned loot reaches the chest on completion; practice earned during an earning loop is gathered there and added to the character skills when the player takes it with „Odbierz”, which adds all of it, the map run going on included, and leaves the backpack and the earning loop as they are, and when the earning loop stops, including practice from a run stopped before its completion without death"
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-240 "Each character finds in the chest and at the campfire of the camp what the game minutes before and the characters earlier on the list left there"
  // decision: D-246 "After being away the player reads a report on Siedziba, one line for each character that had an earning loop, a later earning loop of a character whose earning loop a death stopped opening a line of its own, each line standing in the card of its character in „Drużyna”, under a line, with no name before it, the line of an earning loop a death stopped before a later line of that character: an earning loop a death stopped in `danger`, „pętla stanęła po {m} min — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie"
  // decision: D-246 "After being away the player reads a report on Siedziba, one line for each character that had an earning loop, a later earning loop of a character whose earning loop a death stopped opening a line of its own, each line standing in the card of its character in „Drużyna”, under a line, with no name before it, the line of an earning loop a death stopped before a later line of that character: an earning loop a death stopped in `danger`, „pętla stanęła po {m} min — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie. Teraz to pokolenie {n}.”, and the others in `text`, „{m} min · skrzynka: {przedmiot} +{n}, {przedmiot} −{n} · wprawa do odebrania: {umiejętność} +{n}”, with „Odbierz” in `positive` where practice waits, a button that opens no screen, with what is empty left out, with „ · wskrzeszenie zużyte” where a resurrection covered a death, {m} in both lines being the game minutes the catch-up passed"
  // decision: D-246 "The practice waiting in a line is read from that character's earning loop whenever the report is drawn, so it always equals what „Odbierz” would pay at that moment, and after „Odbierz” it and the button are gone until the earning loop gathers more; the rest of the report lies in the game state, so it survives a reload, and a further return before „Zamknij” adds to it; the report shows from one whole game minute of the catch-up, and an earning loop a death stopped opens it at any number of game minutes"
  let state = looping({ moss: 57 });
  state = shortBy(state, 1, 1, { stick: 5 }, { smallItemGathering: 9 });
  state = shortBy(state, 2, 1, {}, {});
  state = changingLoop(state, 1, { practice: { eating: 3 } });
  state = withProgram(state, 1, withTrip(EMPTY, [], [entry("stick", 5)]));
  state = withProgram(state, 2, withTrip(EMPTY, [entry("stick", 2)], []));
  const result = catchUp(state, S + MIN + 30_000);
  // Ala completes first and fills the chest to 60 with 3 sticks; Ola's completion deposits nothing
  // and its next map run takes 2 of the sticks.
  assert.deepEqual(result.state.team.chest.pieces, { moss: 57, stick: 1 });
  assert.deepEqual(result.state.awayReport, [
    line(1, { minutes: 1, chest: { stick: 3 } }),
    line(2, { minutes: 1, chest: { stick: -2 } }),
  ]);
  // What the earning loop waits to pay is the practice it held before and what the completion added.
  assert.deepEqual(result.state.loops[1].practice, {
    eating: 3,
    smallItemGathering: 9,
    exploration: 1,
  });
  assertLoadsBack(result.state, "a report of two continuing earning loops");
});

// invariant: trip-run-end
test("a covered death in the catch-up gives the earning loop its next map run with nothing back from the dead one, and marks the line", () => {
  // decision: D-190 "The death of a character with practice uses up one use while any is left, and a death of a character with practice with none left stops its earning loop"
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-239 "Each map run of an earning loop is a map run of its own, followed at once by the next as long as the earning loop goes on"
  // decision: D-241 "In every game state the browser view holds or a saved game state admits, the map run of an earning loop is going on or the earning loop waits for the things of its list „Zabierz” (D-179): the function that reaches its end deals with that end at once"
  // decision: D-246 "After being away the player reads a report on Siedziba, one line for each character that had an earning loop, a later earning loop of a character whose earning loop a death stopped opening a line of its own, each line standing in the card of its character in „Drużyna”, under a line, with no name before it, the line of an earning loop a death stopped before a later line of that character: an earning loop a death stopped in `danger`, „pętla stanęła po {m} min — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie. Teraz to pokolenie {n}.”, and the others in `text`, „{m} min · skrzynka: {przedmiot} +{n}, {przedmiot} −{n} · wprawa do odebrania: {umiejętność} +{n}”, with „Odbierz” in `positive` where practice waits, a button that opens no screen, with what is empty left out, with „ · wskrzeszenie zużyte” where a resurrection covered a death, {m} in both lines being the game minutes the catch-up passed"
  // Ala's earning loop starts on a program that takes 2 sticks, so the chest holds 3 at the save.
  let taking = game({ stick: 5 });
  taking = setProgram(taking, withTrip(EMPTY, [entry("stick", 2)], [])).state;
  taking = withSaveTime(startLoop(taking, FOREST, S).state, S);
  assert.deepEqual(taking.team.chest.pieces, { stick: 3 });
  const result = catchUp(taking, S + 300 * MIN);
  // The first map run died in minute 243 (covered) with its 2 sticks; the next took 2 more.
  assert.deepEqual(result.state.team.chest.pieces, { stick: 1 });
  assert.equal(result.state.loops[1].runNumber, 2);
  assert.deepEqual(result.state.awayReport, [
    line(1, {
      minutes: 300,
      chest: { stick: -2 },
      resurrectionUsed: true,
    }),
  ]);
  assertLoadsBack(result.state, "a covered death in a catch-up");
});

// invariant: catch-up-minutes
// D-240, D-246: an earning loop a death stopped opens its line at any number of game minutes.
test("an earning loop that stops in the catch-up writes its line with the minutes it worked and the generation, and the others go on", () => {
  // decision: D-190 "A character's death takes what it carried and pays nothing of its map run; when the resurrection has no use left, it also takes all the character's practice, the practice gathered at its earning loop included, and every rank of branch it bought, and the character's generation number grows by one, its archetype unchanged, except that the death of a character with no practice yet — none in any skill, no rank of branch bought and none gathered at its earning loop — takes nothing besides what it carried, leaves the generation number as it was, uses up no use of the resurrection, whether one is left or not, and does not stop its earning loop"
  // decision: D-190 "The death of a character with practice uses up one use while any is left, and a death of a character with practice with none left stops its earning loop"
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-239 "Each map run of an earning loop is a map run of its own, followed at once by the next as long as the earning loop goes on"
  // decision: D-241 "In every game state the browser view holds or a saved game state admits, the map run of an earning loop is going on or the earning loop waits for the things of its list „Zabierz” (D-179): the function that reaches its end deals with that end at once"
  // decision: D-246 "After being away the player reads a report on Siedziba, one line for each character that had an earning loop, a later earning loop of a character whose earning loop a death stopped opening a line of its own, each line standing in the card of its character in „Drużyna”, under a line, with no name before it, the line of an earning loop a death stopped before a later line of that character: an earning loop a death stopped in `danger`, „pętla stanęła po {m} min — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie"
  // decision: D-246 "After being away the player reads a report on Siedziba, one line for each character that had an earning loop, a later earning loop of a character whose earning loop a death stopped opening a line of its own, each line standing in the card of its character in „Drużyna”, under a line, with no name before it, the line of an earning loop a death stopped before a later line of that character: an earning loop a death stopped in `danger`, „pętla stanęła po {m} min — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie. Teraz to pokolenie {n}.”, and the others in `text`, „{m} min · skrzynka: {przedmiot} +{n}, {przedmiot} −{n} · wprawa do odebrania: {umiejętność} +{n}”, with „Odbierz” in `positive` where practice waits, a button that opens no screen, with what is empty left out, with „ · wskrzeszenie zużyte” where a resurrection covered a death, {m} in both lines being the game minutes the catch-up passed"
  // Ola has no practice, so its death in minute 243 takes nothing and stops nothing (D-190).
  let state = withoutPractice(usedUpUntil(looping(), S + 10_000 * MIN), 2);
  state = changingLoop(state, 1, { practice: { eating: 3 } });
  const result = catchUp(state, S + 300 * MIN);
  assert.equal(result.state.loops[1], undefined);
  assert.equal(ala(result.state).generation, 2);
  assert.equal(result.state.loops[2].run.minute, 300 - COLD_DEATH_MINUTE);
  assert.equal(result.state.team.characters[1].generation, 1);
  assert.deepEqual(
    result.events.map((event) => event.characterId),
    [1, 2],
  );
  assert.deepEqual(result.state.awayReport, [
    line(1, {
      minutes: COLD_DEATH_MINUTE,
      stop: { generation: 2, away: true },
    }),
    line(2, { minutes: 300 }),
  ]);
  assert.deepEqual(result.state.stoppedLoops, {}, "death pays nothing");
  assertLoadsBack(result.state, "an earning loop stopped in a catch-up");
});

test("an earning loop that stops in the first minute of the catch-up opens the report at one minute", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-246 "The practice waiting in a line is read from that character's earning loop whenever the report is drawn, so it always equals what „Odbierz” would pay at that moment, and after „Odbierz” it and the button are gone until the earning loop gathers more; the rest of the report lies in the game state, so it survives a reload, and a further return before „Zamknij” adds to it; the report shows from one whole game minute of the catch-up, and an earning loop a death stopped opens it at any number of game minutes"
  const state = usedUpUntil(dyingNext(looping(), 1), S + 99 * MIN);
  const result = catchUp(state, S + MIN);
  assert.deepEqual(result.state.awayReport, [
    line(1, { minutes: 1, stop: { generation: 2, away: true } }),
    line(2, { minutes: 1 }),
  ]);
  assertLoadsBack(result.state, "a stop in the first minute");
});

test("a catch-up with no whole minute writes no line", () => {
  // decision: D-246 "The practice waiting in a line is read from that character's earning loop whenever the report is drawn, so it always equals what „Odbierz” would pay at that moment, and after „Odbierz” it and the button are gone until the earning loop gathers more; the rest of the report lies in the game state, so it survives a reload, and a further return before „Zamknij” adds to it; the report shows from one whole game minute of the catch-up, and an earning loop a death stopped opens it at any number of game minutes"
  const state = looping();
  assert.deepEqual(catchUp(state, S + MIN - 1).state.awayReport, []);
});

// D-246: a further return before „Zamknij” adds to the report.
test("a further return adds to the line of an earning loop still going, and its chest changes add up with no zero kept", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-246 "The practice waiting in a line is read from that character's earning loop whenever the report is drawn, so it always equals what „Odbierz” would pay at that moment, and after „Odbierz” it and the button are gone until the earning loop gathers more; the rest of the report lies in the game state, so it survives a reload, and a further return before „Zamknij” adds to it; the report shows from one whole game minute of the catch-up, and an earning loop a death stopped opens it at any number of game minutes"
  let state = looping({ stick: 1 });
  state = withSaveTime(state, S);
  state = {
    ...state,
    awayReport: [
      line(2, {
        minutes: 4,
        chest: { stick: -2, berry: 1 },
        resurrectionUsed: true,
      }),
    ],
  };
  state = shortBy(state, 2, 1, { stick: 2 }, { eating: 1 });
  state = withProgram(state, 2, withTrip(EMPTY, [], [entry("stick", 2)]));
  const result = catchUp(state, S + MIN);
  // Ola completes: +2 sticks, which with the earlier −2 leaves none.
  assert.deepEqual(result.state.awayReport, [
    line(2, {
      minutes: 5,
      chest: { berry: 1 },
      resurrectionUsed: true,
    }),
    line(1, { minutes: 1 }),
  ]);
  assertLoadsBack(result.state, "a report added to");
});

test("a later earning loop of a character whose line stopped opens a line of its own", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-246 "After being away the player reads a report on Siedziba, one line for each character that had an earning loop, a later earning loop of a character whose earning loop a death stopped opening a line of its own, each line standing in the card of its character in „Drużyna”, under a line, with no name before it, the line of an earning loop a death stopped before a later line of that character: an earning loop a death stopped in `danger`, „pętla stanęła po {m} min — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie"
  const stopped = line(2, {
    minutes: 40,
    stop: { generation: 2, away: true },
  });
  const state = {
    ...looping(),
    awayReport: [stopped],
  };
  const stoppedState = changing(state, 2, { generation: 2 });
  const result = catchUp(stoppedState, S + 3 * MIN);
  assert.deepEqual(result.state.awayReport, [
    stopped,
    line(1, { minutes: 3 }),
    line(2, { minutes: 3 }),
  ]);
  assertLoadsBack(result.state, "two lines of one character");
});

// D-246: the open game writes a stop into the same report and no minutes of its own.
test("an earning loop that stops in the open game writes a line of 0 minutes, and a covered death or a completion writes nothing", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-239 "Each map run of an earning loop is a map run of its own, followed at once by the next as long as the earning loop goes on"
  // decision: D-241 "In every game state the browser view holds or a saved game state admits, the map run of an earning loop is going on or the earning loop waits for the things of its list „Zabierz” (D-179): the function that reaches its end deals with that end at once"
  // decision: D-246 "An earning loop a death stops in the open game enters the same report, as the one kind of line that is no line of a return, „pętla stanęła — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie"
  const stopping = usedUpUntil(dyingNext(looping(), 1), S + 99 * MIN);
  const stopped = passLoops(stopping, S, S + MIN + 5);
  assert.equal(stopped.state.loops[1], undefined);
  assert.deepEqual(stopped.events, [{ kind: "loopRunEnded", characterId: 1 }]);
  assert.deepEqual(stopped.state.awayReport, [
    line(1, { stop: { generation: 2, away: false } }),
  ]);
  assertLoadsBack(stopped.state, "a stop in the open game");
  const covered = passLoops(dyingNext(looping(), 1), S, S + MIN);
  assert.deepEqual(covered.state.awayReport, []);
  assert.deepEqual(covered.events, [{ kind: "loopRunEnded", characterId: 1 }]);
  assert.equal(covered.state.loops[1].runNumber, 2);
  const completed = passLoops(shortBy(looping(), 1, 1), S, S + MIN);
  assert.deepEqual(completed.state.awayReport, []);
  assert.equal(completed.state.loops[1].completed, 1);
});

test("an earning loop that stops in the open game closes the line of an earlier return, which then reads without minutes", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-246 "An earning loop a death stops in the open game enters the same report, as the one kind of line that is no line of a return, „pętla stanęła — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie"
  const earlier = line(1, {
    minutes: 10,
    chest: { stick: 2 },
    resurrectionUsed: true,
  });
  const state = {
    ...usedUpUntil(dyingNext(looping(), 1), S + 99 * MIN),
    awayReport: [earlier, line(2, { minutes: 3 })],
  };
  const result = passLoops(state, S, S + MIN);
  assert.deepEqual(result.state.awayReport, [
    {
      ...earlier,
      stop: { generation: 2, away: false },
    },
    line(2, { minutes: 3 }),
  ]);
  assertLoadsBack(result.state, "a closed line of an earlier return");
});

test("a stop in the catch-up closes the line of an earlier return with the minutes added", () => {
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-246 "The practice waiting in a line is read from that character's earning loop whenever the report is drawn, so it always equals what „Odbierz” would pay at that moment, and after „Odbierz” it and the button are gone until the earning loop gathers more; the rest of the report lies in the game state, so it survives a reload, and a further return before „Zamknij” adds to it; the report shows from one whole game minute of the catch-up, and an earning loop a death stopped opens it at any number of game minutes"
  const earlier = line(1, { minutes: 10, chest: { stick: 2 } });
  const state = {
    ...usedUpUntil(looping(), S + 9_999 * MIN),
    awayReport: [earlier],
  };
  const result = catchUp(state, S + 400 * MIN);
  assert.deepEqual(result.state.awayReport[0], {
    ...earlier,
    minutes: 10 + COLD_DEATH_MINUTE,
    stop: { generation: 2, away: true },
  });
  assertLoadsBack(result.state, "a stop added to an earlier line");
});

// D-246: one button closes the whole section.
test("closing the report empties it and nothing else, and an empty report is the very state", () => {
  // decision: D-246 "After being away the player reads a report on Siedziba, one line for each character that had an earning loop, a later earning loop of a character whose earning loop a death stopped opening a line of its own, each line standing in the card of its character in „Drużyna”, under a line, with no name before it, the line of an earning loop a death stopped before a later line of that character: an earning loop a death stopped in `danger`, „pętla stanęła po {m} min — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie"
  const state = {
    ...looping(),
    awayReport: [line(1, { minutes: 2 }), line(2, { minutes: 5 })],
  };
  const closed = closeAwayReport(state);
  assert.deepEqual(closed.events, []);
  assert.deepEqual(closed.state.awayReport, []);
  assert.deepEqual({ ...closed.state, awayReport: state.awayReport }, state);
  assert.equal(closed.state.loops, state.loops);
  const again = closeAwayReport(closed.state);
  assert.equal(again.state, closed.state);
});

/** Freezes a value and everything it holds, so a write to it throws in strict code. */
// invariant: simulation-inputs
// The pool of `tests/sim/simulation-inputs.test.mjs` holds no state with an earning loop, so the
// functions of the earning loop are given such states here, frozen.
test("passLoops, catchUp and closeAwayReport write to nothing they are given, through a completion, a covered death and a stop", () => {
  const completing = withProgram(
    shortBy(looping({ moss: 50 }), 1, 1, { stick: 4 }),
    1,
    withTrip(EMPTY, [entry("moss", 5)], [entry("stick", 4)]),
  );
  const stopping = {
    ...usedUpUntil(looping(), S + 9_999 * MIN),
    awayReport: [line(1, { minutes: 4, chest: { stick: 1 } })],
  };
  for (const [name, state] of Object.entries({
    completing,
    stopping,
    fresh: looping(),
  })) {
    const before = JSON.parse(JSON.stringify(state));
    frozen(state);
    for (const [label, call] of [
      ["passLoops", () => passLoops(state, S, S + 700 * MIN)],
      ["catchUp", () => catchUp(state, S + 700 * MIN)],
      ["closeAwayReport", () => closeAwayReport(state)],
    ]) {
      assert.doesNotThrow(call, `${label} on ${name}`);
    }
    assert.deepEqual(JSON.parse(JSON.stringify(state)), before, name);
  }
});

/**
 * An earning loop of Ala that dies of cold in game minute 243, and one of Ola that dies in minute 1: in the
 * real time of the span Ola dies first, in the order of the team's list Ala does.
 */
function oneEarlyOneLate(chest = {}) {
  return dyingNext(looping(chest), 2);
}

// invariant: catch-up-death-moment
// invariant: resurrection-renewal
test("the death earlier in real time starts the clock of the returns, and a death of a character earlier on the list later in time finds that use returned", () => {
  // decision: D-240 "The catch-up takes place when the player returns and advances the missed game minutes of all the characters together, one game minute after another, within each game minute the characters in the order of the player's list, as in the open game (D-242)"
  // decision: D-190 "The used uses return one at a time on one clock: a death that uses up a use of a full stock starts the clock, a death while the clock runs leaves it as it runs, a use returns after the span from the moment the clock started and each next one after the span from the return of the one before it, and the clock stops when the stock is full"
  // Ola, second on the list, dies in minute 1 with all three uses left and starts the clock there, so
  // her use returns 240 minutes later, in minute 241, and the clock stops with the stock full. Ala dies
  // in minute 243, spends a use of the full stock and starts the clock anew.
  const reading = S + COLD_DEATH_MINUTE * MIN + 30_000;
  const caught = catchUp(dyingNext(looping(), 2), reading).state;
  const [first, second] = caught.team.characters;
  assert.equal(first.generation, 1);
  assert.equal(second.generation, 1);
  assert.equal(caught.team.resurrectionUsesSpent, 1);
  assert.equal(
    caught.team.resurrectionNextReturnAtMs,
    S + COLD_DEATH_MINUTE * MIN + RENEWAL_MS,
  );
  assert.deepEqual(caught.awayReport, [
    line(1, { minutes: COLD_DEATH_MINUTE, resurrectionUsed: true }),
    line(2, { minutes: COLD_DEATH_MINUTE, resurrectionUsed: true }),
  ]);
  assertLoadsBack(caught, "a later character dying earlier in real time");
});

// invariant: catch-up-death-moment
// D-240, D-190: characters meet at the shared resurrection, and the catch-up goes by real time.
test("with one use left for two deaths the catch-up gives it to the death earlier in real time, and of two in one game minute to the character earlier on the list", () => {
  // decision: D-190 "A character's death takes what it carried and pays nothing of its map run; when the resurrection has no use left, it also takes all the character's practice, the practice gathered at its earning loop included, and every rank of branch it bought, and the character's generation number grows by one, its archetype unchanged, except that the death of a character with no practice yet — none in any skill, no rank of branch bought and none gathered at its earning loop — takes nothing besides what it carried, leaves the generation number as it was, uses up no use of the resurrection, whether one is left or not, and does not stop its earning loop"
  // decision: D-190 "The death of a character with practice uses up one use while any is left, and a death of a character with practice with none left stops its earning loop"
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-240 "Of two deaths for the last use of the resurrection the earlier in real time takes it, and in one game minute that of the character earlier on the list"
  // decision: D-246 "After being away the player reads a report on Siedziba, one line for each character that had an earning loop, a later earning loop of a character whose earning loop a death stopped opening a line of its own, each line standing in the card of its character in „Drużyna”, under a line, with no name before it, the line of an earning loop a death stopped before a later line of that character: an earning loop a death stopped in `danger`, „pętla stanęła po {m} min — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie"
  // decision: D-246 "After being away the player reads a report on Siedziba, one line for each character that had an earning loop, a later earning loop of a character whose earning loop a death stopped opening a line of its own, each line standing in the card of its character in „Drużyna”, under a line, with no name before it, the line of an earning loop a death stopped before a later line of that character: an earning loop a death stopped in `danger`, „pętla stanęła po {m} min — śmierć bez wskrzeszenia: postać straciła wprawę i wykupione stopnie. Teraz to pokolenie {n}.”, and the others in `text`, „{m} min · skrzynka: {przedmiot} +{n}, {przedmiot} −{n} · wprawa do odebrania: {umiejętność} +{n}”, with „Odbierz” in `positive` where practice waits, a button that opens no screen, with what is empty left out, with „ · wskrzeszenie zużyte” where a resurrection covered a death, {m} in both lines being the game minutes the catch-up passed"
  const state = oneLeft(oneEarlyOneLate());
  const caught = catchUp(state, S + COLD_DEATH_MINUTE * MIN).state;
  const [first, second] = caught.team.characters;
  // Ola's death in minute 1 uses the last use; Ala's, in minute 243, finds none left and takes all.
  assert.equal(first.generation, 2);
  assert.equal(second.generation, 1);
  assert.equal(caught.team.resurrectionUsesSpent, 3);
  assert.equal(caught.team.resurrectionNextReturnAtMs, S + 10_000 * MIN);
  assert.equal(caught.loops[1], undefined);
  assert.ok(caught.loops[2]);
  assert.deepEqual(caught.awayReport, [
    line(1, {
      minutes: COLD_DEATH_MINUTE,
      stop: { generation: 2, away: true },
    }),
    line(2, { minutes: COLD_DEATH_MINUTE, resurrectionUsed: true }),
  ]);
  assertLoadsBack(caught, "the second of two deaths on the last use");
  // Both die in minute 243: the first of the list takes the last use.
  const together = catchUp(oneLeft(looping()), S + 300 * MIN).state;
  assert.equal(together.team.characters[0].generation, 1);
  assert.equal(together.team.characters[1].generation, 2);
  assert.equal(together.team.resurrectionUsesSpent, 3);
});

// D-242: the open game goes minute by minute, so the death earlier in time takes the resurrection.
test("in the open game the death earlier in time takes the last use of the shared resurrection, and of two in one game minute the character earlier in the team's order", () => {
  // decision: D-190 "A character's death takes what it carried and pays nothing of its map run; when the resurrection has no use left, it also takes all the character's practice, the practice gathered at its earning loop included, and every rank of branch it bought, and the character's generation number grows by one, its archetype unchanged, except that the death of a character with no practice yet — none in any skill, no rank of branch bought and none gathered at its earning loop — takes nothing besides what it carried, leaves the generation number as it was, uses up no use of the resurrection, whether one is left or not, and does not stop its earning loop"
  // decision: D-190 "The death of a character with practice uses up one use while any is left, and a death of a character with practice with none left stops its earning loop"
  // decision: D-242 "Each game minute has its own real moment, the loop clock's value plus the real time up to and including that game minute, and a death in it is settled at that moment, in the open game as in the catch-up"
  // decision: D-242 "In the open game a reading passes its game minutes one after another, within each game minute the characters in the team's order, however many game minutes it brings; the death and the first completion of the manual map run that the reading brings are settled after those game minutes, at the reading, so that of two deaths for the account's last use of the resurrection in the open game the earlier in real time takes it, and the clock of the returns runs from the moment of the death that started it"
  const opened = openGame(
    oneLeft(oneEarlyOneLate()),
    S,
    COLD_DEATH_MINUTE,
  ).state;
  assert.equal(opened.team.characters[0].generation, 2);
  assert.equal(opened.team.characters[1].generation, 1);
  assert.equal(opened.team.resurrectionUsesSpent, 3);
  assert.equal(opened.team.resurrectionNextReturnAtMs, S + 10_000 * MIN);
  assert.equal(opened.loops[1], undefined);
  assert.ok(opened.loops[2]);
  // Both die in minute 243: the first of the team's order takes the last use.
  const together = openGame(oneLeft(looping()), S, 300).state;
  assert.equal(together.team.characters[0].generation, 1);
  assert.equal(together.team.characters[1].generation, 2);
  assert.equal(together.team.resurrectionUsesSpent, 3);
  assert.equal(together.team.resurrectionNextReturnAtMs, S + 10_000 * MIN);
});

// D-190: the death of a character with no practice leaves the resurrection for the next one.
// invariant: resurrection-renewal
test("an earning loop of a character with no practice dies on and on with no loss: the resurrection, the generation and the earning loop stay, and no line marks it", () => {
  // decision: D-190 "A character's death takes what it carried and pays nothing of its map run; when the resurrection has no use left, it also takes all the character's practice, the practice gathered at its earning loop included, and every rank of branch it bought, and the character's generation number grows by one, its archetype unchanged, except that the death of a character with no practice yet — none in any skill, no rank of branch bought and none gathered at its earning loop — takes nothing besides what it carried, leaves the generation number as it was, uses up no use of the resurrection, whether one is left or not, and does not stop its earning loop"
  // decision: D-386 "The load of a saved game state admits every game state the game's own functions make, so the game never writes a saved game state that its own load discards"
  // decision: D-239 "Each map run of an earning loop is a map run of its own, followed at once by the next as long as the earning loop goes on"
  // decision: D-241 "In every game state the browser view holds or a saved game state admits, the map run of an earning loop is going on or the earning loop waits for the things of its list „Zabierz” (D-179): the function that reaches its end deals with that end at once"
  const state = withoutPractice(looping(), 1);
  const caught = catchUp(state, S + 300 * MIN).state;
  assert.equal(ala(caught).generation, 1);
  assert.ok(caught.loops[1], "the earning loop goes on");
  assert.equal(caught.loops[1].runNumber, 2);
  assert.deepEqual(caught.awayReport[0], line(1, { minutes: 300 }));
  // Ola, with practice, dies in the same minute and finds the uses left: she takes one.
  assert.equal(caught.team.resurrectionUsesSpent, 1);
  assert.equal(
    caught.team.resurrectionNextReturnAtMs,
    S + 243 * MIN + RENEWAL_MS,
  );
  assert.deepEqual(
    caught.awayReport[1],
    line(2, { minutes: 300, resurrectionUsed: true }),
  );
  // The open game does the same through the same minutes.
  const opened = openGame(state, S, 300).state;
  assert.deepEqual(opened.team, caught.team);
  assert.deepEqual(opened.loops, caught.loops);
  assertLoadsBack(caught, "a death of a character with no practice");
});

// D-190: the practice gathered at the earning loop is practice the character has.
test("a character with no practice in its skills but practice gathered at its earning loop is guarded by the resurrection, and loses it without one", () => {
  // decision: D-190 "A character's death takes what it carried and pays nothing of its map run; when the resurrection has no use left, it also takes all the character's practice, the practice gathered at its earning loop included, and every rank of branch it bought, and the character's generation number grows by one, its archetype unchanged, except that the death of a character with no practice yet — none in any skill, no rank of branch bought and none gathered at its earning loop — takes nothing besides what it carried, leaves the generation number as it was, uses up no use of the resurrection, whether one is left or not, and does not stop its earning loop"
  // decision: D-190 "The death of a character with practice uses up one use while any is left, and a death of a character with practice with none left stops its earning loop"
  const gathered = changingLoop(withoutPractice(aloneLooping(), 1), 1, {
    practice: { eating: 2 },
  });
  const covered = catchUp(gathered, S + 300 * MIN).state;
  assert.deepEqual(covered.loops[1].practice, { eating: 2 });
  assert.equal(covered.team.resurrectionUsesSpent, 1);
  assert.equal(
    covered.team.resurrectionNextReturnAtMs,
    S + 243 * MIN + RENEWAL_MS,
  );
  assert.deepEqual(covered.awayReport, [
    line(1, { minutes: 300, resurrectionUsed: true }),
  ]);
  const lost = catchUp(
    usedUpUntil(gathered, S + 10_000 * MIN),
    S + 300 * MIN,
  ).state;
  assert.equal(lost.loops[1], undefined);
  assert.equal(ala(lost).generation, 2);
  assert.deepEqual(lost.stoppedLoops, {}, "death pays nothing");
});

// D-190: only the practice a death takes counts, and the run that died pays nothing.
test("the practice of the map run that dies is no practice gathered at the earning loop", () => {
  // decision: D-190 "A character's death takes what it carried and pays nothing of its map run; when the resurrection has no use left, it also takes all the character's practice, the practice gathered at its earning loop included, and every rank of branch it bought, and the character's generation number grows by one, its archetype unchanged, except that the death of a character with no practice yet — none in any skill, no rank of branch bought and none gathered at its earning loop — takes nothing besides what it carried, leaves the generation number as it was, uses up no use of the resurrection, whether one is left or not, and does not stop its earning loop"
  const dying = changingRun(
    dyingNext(withoutPractice(aloneLooping(), 1), 1),
    1,
    { practice: { eating: 4 } },
  );
  const caught = catchUp(dying, S + 2 * MIN).state;
  assert.equal(ala(caught).generation, 1);
  assert.equal(caught.team.resurrectionUsesSpent, 0);
  assert.equal(caught.team.resurrectionNextReturnAtMs, null);
  assert.deepEqual(caught.loops[1].practice, {});
});
