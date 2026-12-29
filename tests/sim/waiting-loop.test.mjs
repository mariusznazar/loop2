// An earning loop whose program waits for its whole set (D-179): it starts with waiting and waits
// after a map run while the chest is short, and meanwhile its character is at the camp.
import assert from "node:assert/strict";
import { test } from "node:test";
import { newBackpack } from "../../dist/browser/sim/character.js";
import { closedOutings } from "../../dist/browser/sim/closed-outings.js";
import { createCharacter, setProgram } from "../../dist/browser/sim/game.js";
import { putOnPiece, takeOffPiece } from "../../dist/browser/sim/gear.js";
import { mapOfLoop, runOfLoop } from "../../dist/browser/sim/loop-state.js";
import {
  advanceLoopRun,
  endLoopRun,
  passLoops,
  startLoop,
  stopLoop,
  takeLoopPractice,
  waitingPractice,
} from "../../dist/browser/sim/loop.js";
import { nextSeed } from "../../dist/browser/sim/random.js";
import { resetByScope } from "../../dist/browser/sim/reset-scope.js";
import { campEntry, campProgramsOf, rule, under } from "./camp-fixture.mjs";
import { frozen } from "./frozen.mjs";
import { programFromRules } from "./program-fixture.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const MIN = 60_000;
/** The first send of a new game at this real moment takes the seed below (`tests/sim/loop.test.mjs`). */
const T0 = 1_760_000_800_000;
const FIRST_SEED = 1_946_377_216;
const FOREST = { mapId: "forest", characterId: 1 };

const entry = (item, count) => ({ item, count });
const TAKE = [entry("stick", 2), entry("moss", 3), entry("rope", 1)];
const FULL = { stick: 2, moss: 3, rope: 1 };
const SHORT = { stick: 2, moss: 3 };

/** What the character has at the camp before the loop: an action under way, and no need to eat yet. */
const AT_CAMP = campEntry({
  satiety: 55,
  natureEnergy: 10,
  current: under({ kind: "craft", item: "rope" }, 30, 20),
});

/**
 * A knowing game with Ala (1), who completed Las, at the camp as `AT_CAMP` says. Its program takes
 * `TAKE` and brings moss and rope, and waits for the whole set unless `waits` is false.
 */
function game(pieces, { waits = true } = {}) {
  const program = {
    ...programFromRules(),
    tripPlan: {
      take: TAKE,
      bring: [entry("moss", 10), entry("rope", 10)],
      ...(waits && { waitForAll: true }),
    },
  };
  let state = setProgram(newKnowingGame(), program).state;
  state = createCharacter(state, "Ala", "elementalMage").state;
  return completedByAll({
    ...state,
    solvedMaps: ["forestEdge", "forest"],
    camp: { ...state.camp, characters: { 1: AT_CAMP } },
    team: { ...state.team, chest: { pieces: { ...pieces } } },
  });
}

const looping = (state) => startLoop(state, FOREST, T0).state;
const waitingLoop = () => looping(game(SHORT));
const ala = (state) => state.team.characters[0];

/** What the chest holds, with no key at zero. */
const held = ({ team }) =>
  Object.fromEntries(
    Object.entries(team.chest.pieces).filter(([, count]) => count > 0),
  );

function withLoop(state, change) {
  return { ...state, loops: { 1: { ...state.loops[1], ...change } } };
}

/** The loop going on, its map run changed by `change` and carrying `backpack` alone. */
function onMap(state, change, backpack = {}) {
  const { run } = state.loops[1];
  return withLoop(state, {
    run: {
      ...run,
      ...change,
      character: {
        ...run.character,
        backpack: { ...newBackpack(), ...backpack },
      },
    },
  });
}

/** A map run that completes Las in its next game minute, at 49.4 satiety: 50 less the 0.6 of a minute. */
const COMPLETING = {
  body: { temperature: 37, satiety: 50, health: 100 },
  natureEnergy: 40,
  streak: 479,
  practice: { exploration: 2 },
  current: {
    activity: { kind: "rule", ruleId: 1, action: { kind: "explore" } },
    startMinute: 0,
    endMinute: 1,
    stepTo: null,
  },
};

/** A map run that dies of cold in its next game minute. */
const DYING = {
  ...COMPLETING,
  body: { temperature: 30, satiety: 50, health: 0.1 },
  streak: 0,
};

test("a loop with one of its three things missing begins no map run and leaves the other two in the chest", () => {
  // decision: D-179 "The trip plan holds a switch: with „Wchodź z tym, co jest”, which a new program has, a map run starts with what the chest gives, and with „Czekaj na komplet” only once the chest holds everything of the list „Zabierz” that the map lets in and the backpack holds."
  const state = waitingLoop();
  const loop = state.loops[1];
  assert.equal(loop.run, null);
  assert.deepEqual(held(state), SHORT);
  assert.deepEqual(loop.waiting, {
    mapId: "forest",
    seed: FIRST_SEED,
    sinceMs: T0,
  });
  assert.equal(loop.runNumber, 1);
  assert.equal(loop.completed, 0);
  assert.equal(runOfLoop(loop), null);
  assert.equal(mapOfLoop(loop), "forest");
});

test("a loop that starts with waiting leaves the character at the camp as it is, and its program is assigned as at any start", () => {
  // decision: D-243 "With „Czekaj na komplet” and a whole set (D-179) the chest does not hold, „Puść w pętlę” acts all the same: the earning loop starts with waiting at the camp, the character keeping the satiety, the nature energy and the action it has"
  const before = { ...game(SHORT), stoppedLoops: { 1: {} } };
  const state = looping(frozen(before));
  assert.deepEqual(state.camp, before.camp);
  assert.deepEqual(state.mapPrograms, { 1: 1 });
  assert.equal(state.lastEnteredProgram, 1);
  assert.equal(state.lastSeed, FIRST_SEED);
  assert.deepEqual(state.stoppedLoops, {});
});

test("a loop with its whole set in the chest starts at once with all of it, and one without the switch with what there is", () => {
  const ready = looping(game(FULL));
  assert.equal(ready.loops[1].run.character.backpack.rope, 1);
  assert.deepEqual(held(ready), {});
  assert.equal(ready.camp.characters[1].current, null);
  assert.ok(!("waiting" in ready.loops[1]));

  const free = looping(game(SHORT, { waits: false }));
  assert.equal(free.loops[1].run.character.backpack.stick, 2);
  assert.deepEqual(held(free), {});
});

test("a completion puts the loot into the chest, then the loop waits with the number and the seed of the next map run", () => {
  // decision: D-239 "Each map run of an earning loop is a map run of its own, followed at once by the next as long as the earning loop goes on, save where the switch „Czekaj na komplet” of its trip plan has it wait at the camp (D-179)."
  // decision: D-241 "The game state holds its earning loops beside the one manual map run, by character number, so a character has at most one, each with the content of the program taken at its start, its map run going on or, in its place, the wait for the things of its list „Zabierz” (D-179), the number of that map run or of the one waited for"
  const going = onMap(looping(game(FULL)), COMPLETING, { moss: 2 });
  const { state, events } = endLoopRun(
    advanceLoopRun(going, 1, 1).state,
    1,
    T0 + MIN,
  );
  assert.deepEqual(state.loops[1], {
    program: going.loops[1].program,
    run: null,
    waiting: {
      mapId: "forest",
      seed: nextSeed(FIRST_SEED),
      sinceMs: T0 + MIN,
    },
    runNumber: 2,
    completed: 1,
    inARow: 1,
    loopRecord: 1,
    // The two of the map run and the one of the exploration that ends in its last minute.
    practice: { exploration: 3 },
  });
  assert.deepEqual(held(state), { moss: 2 });
  assert.deepEqual(events, [{ kind: "loopRunEnded", characterId: 1 }]);
});

test("the loot that completes the set sends the character into the next map run at once", () => {
  const started = looping(game({ stick: 4, moss: 6, rope: 1 }));
  assert.deepEqual(held(started), SHORT, "precondition: no rope is left");
  const going = onMap(started, COMPLETING, { rope: 1 });
  const { state } = endLoopRun(advanceLoopRun(going, 1, 1).state, 1, T0 + MIN);
  assert.equal(state.loops[1].run.seed, nextSeed(FIRST_SEED));
  assert.equal(state.loops[1].run.character.backpack.rope, 1);
  assert.equal(state.loops[1].runNumber, 2);
  assert.deepEqual(held(state), {});
});

test("from the minute after a completion the waiting character lives at the camp, from the satiety that map run ended with", () => {
  // decision: D-1010 "A character comes back from a manual map run that is closed as completed, by „Zakończ”, a reset (D-402) or a carried game (D-206) of a saved game state that holds a camp, with the satiety and nature energy at the end of that run, and from an earning loop with those at the end of its last completed map run."
  const going = onMap(looping(game(FULL)), COMPLETING, { moss: 2 });
  const at = (minutes) => passLoops(going, T0, T0 + minutes * MIN).state;
  assert.equal(at(1).camp.characters[1].satiety, 49.4);
  const later = at(5);
  // Four minutes at the camp, 0.6 satiety each.
  assert.equal(later.camp.characters[1].satiety, 47);
  assert.equal(later.camp.characters[1].natureEnergy, 40);
  assert.equal(later.loops[1].waiting.sinceMs, T0 + MIN);
  assert.equal(later.loops[1].inARow, 1);
});

test("a covered death leads to waiting too, the character back with what it left the camp with", () => {
  // decision: D-1010 "Where it has no such end, as after a death or „Zakończ” before the end of a map run, it comes back with those it left the camp with."
  const started = looping(game(FULL));
  const character = ala(started);
  const skills = {
    ...character.skills,
    exploration: { ...character.skills.exploration, practice: 5 },
  };
  const going = onMap(
    {
      ...started,
      team: { ...started.team, characters: [{ ...character, skills }] },
    },
    DYING,
  );
  const { state } = passLoops(going, T0, T0 + MIN);
  assert.equal(state.team.resurrectionUsesSpent, 1);
  assert.equal(state.loops[1].run, null);
  assert.equal(state.loops[1].waiting.sinceMs, T0 + MIN);
  assert.equal(state.loops[1].runNumber, 2);
  assert.equal(state.loops[1].inARow, 0);
  assert.equal(state.camp.characters[1].satiety, 55);
  assert.equal(state.camp.characters[1].natureEnergy, 10);
});

test("a waiting character works on at the camp as one with no loop does", () => {
  // decision: D-179 "A character whose earning loop waits so works at the camp by its camp program"
  // decision: D-244 "Where the camp uses a missing thing and „Zostaw co najmniej” (D-1008) is below its number in the whole set, „obóz też tego używa — możesz ustawić „zostaw co najmniej 10”” stands at it, with that number, or, with none of it in the chest, „obóz też tego używa — gdy rzecz będzie w skrzynce, ustaw „zostaw co najmniej 10””, and the game puts nothing aside by itself."
  const feed = { kind: "feedCampfire", item: "stick" };
  const short = game(SHORT);
  const before = {
    ...short,
    ...campProgramsOf([{ rules: [rule(feed)] }]),
    camp: {
      ...short.camp,
      campfireMinutes: 99,
      characters: { 1: campEntry() },
    },
  };
  before.programs = [...short.programs, ...before.programs];
  const passed = (state) => passLoops(state, T0, T0 + MIN).state;
  const waits = passed(looping(before));
  assert.deepEqual(waits.camp, passed(before).camp);
  assert.deepEqual(waits.camp.characters[1].current.action, feed);
});

test("a waiting loop has no map run to pass and no end to take", () => {
  const state = frozen(waitingLoop());
  const advanced = advanceLoopRun(state, 1, 5);
  assert.equal(advanced.state, state);
  assert.equal(advanced.passed, 0);
  assert.equal(endLoopRun(state, 1, T0).state, state);
});

test("„Zatrzymaj” while the loop waits pays its practice and changes nothing else of the character", () => {
  // decision: D-1010 "„Zatrzymaj” while the earning loop waits changes neither the satiety, nor the nature energy, nor the action under way."
  const state = frozen(
    withLoop(waitingLoop(), { practice: { exploration: 3 } }),
  );
  const stopped = stopLoop(state, 1).state;
  assert.deepEqual(stopped.loops, {});
  assert.deepEqual(stopped.stoppedLoops, { 1: { exploration: 3 } });
  assert.equal(ala(stopped).skills.exploration.practice, 3);
  assert.deepEqual({ ...ala(stopped), skills: ala(state).skills }, ala(state));
  assert.deepEqual(stopped.camp, state.camp);
  assert.deepEqual(held(stopped), SHORT);
});

// invariant: loop-practice-payment
test("„Odbierz” while the loop waits pays its practice once and the loop waits on", () => {
  const state = frozen(
    withLoop(waitingLoop(), { practice: { exploration: 3 } }),
  );
  assert.deepEqual(waitingPractice(state.loops[1]), { exploration: 3 });
  const taken = takeLoopPractice(state, 1).state;
  assert.equal(ala(taken).skills.exploration.practice, 3);
  assert.deepEqual(taken.loops[1], { ...state.loops[1], practice: {} });
  assert.deepEqual(taken.camp, state.camp);
  const stopped = stopLoop(taken, 1).state;
  assert.equal(ala(stopped).skills.exploration.practice, 3);
});

test("a change of gear of a waiting character moves the piece to and from the chest at once and marks no slot", () => {
  // decision: D-453 "While that earning loop waits for the things of its list „Zabierz” (D-179), no map run goes on and the change acts at once, as at the camp."
  // decision: D-460 "While the earning loop waits for the things of its list „Zabierz” (D-179), it holds no gear of a map run, so there is nothing to merge: a piece the player puts on or takes off moves between the character and the chest at once, and no slot counts as changed."
  const put = putOnPiece(frozen(waitingLoop()), 1, "mainHand", "stick");
  assert.equal(put.refusal, null);
  assert.equal(ala(put.state).gear.mainHand, "stick");
  assert.deepEqual(ala(put.state).changedSlots, []);
  assert.deepEqual(held(put.state), { stick: 1, moss: 3 });

  const taken = takeOffPiece(put.state, 1, "mainHand");
  assert.equal(taken.refusal, null);
  assert.equal(ala(taken.state).gear.mainHand, null);
  assert.deepEqual(ala(taken.state).changedSlots, []);
  assert.deepEqual(held(taken.state), SHORT);
});

test("the closing of a waiting loop pays its practice alone, and „Mapy” of a reset closes it so", () => {
  // decision: D-546 "An earning loop that waits for the things of its list „Zabierz” (D-179) has no map run: its closing pays the practice waiting in it and gives back no gear and no backpack."
  const worn = putOnPiece(waitingLoop(), 1, "mainHand", "stick").state;
  const state = frozen(withLoop(worn, { practice: { exploration: 3 } }));
  const closed = closedOutings(state, { counts: {}, pieces: [] }, T0);
  assert.deepEqual(closed.lost, {});
  assert.deepEqual(held(closed), { stick: 1, moss: 3 });
  assert.equal(ala(closed).gear.mainHand, "stick");
  assert.equal(ala(closed).skills.exploration.practice, 3);

  const scope = {
    programs: false,
    chest: false,
    characters: false,
    discoveries: false,
    maps: true,
  };
  const reset = resetByScope(state, scope, T0);
  assert.deepEqual(reset.state.loops, {});
  assert.deepEqual(reset.lost, {});
  assert.deepEqual(held(reset.state), { stick: 1, moss: 3 });
  assert.equal(ala(reset.state).gear.mainHand, "stick");
  assert.equal(ala(reset.state).skills.exploration.practice, 3);
});
