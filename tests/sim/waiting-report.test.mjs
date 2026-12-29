// What the report of an absence says of an earning loop that waited for its whole set (D-246): the
// game minutes waited and what the set lacked when the absence ended.
import assert from "node:assert/strict";
import { test } from "node:test";
import { BALANCE } from "../../dist/browser/sim/data/balance.js";
import {
  createCharacter,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import {
  catchUp,
  catchUpPart,
  passLoops,
  startLoop,
} from "../../dist/browser/sim/loop.js";
import { campEntry, campProgramsOf, rule, under } from "./camp-fixture.mjs";
import { shortOfCompletion } from "./completion-fixture.mjs";
import { frozen } from "./frozen.mjs";
import { programFromRules } from "./program-fixture.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const MIN = 60_000;
const S = 1_760_000_800_000;

const ROPE = { kind: "craft", item: "rope" };
const entry = (item, count) => ({ item, count });
const ONE_ROPE = [entry("rope", 1)];

/** A character in an earning loop that waits for all of `take`, its map run changed by `change`. */
const waiter = (take, { change, bring = [], ...rest } = {}) => ({
  ...rest,
  loop: { plan: { take, bring, waitForAll: true }, change },
});

/** A character that ends the making of a rope in the game minute `minute`. */
const maker = (minute) => ({ current: under(ROPE, 10, minute) });

const practised = (character) => ({
  ...character,
  skills: Object.fromEntries(
    Object.entries(character.skills).map(([id, skill]) => [
      id,
      { ...skill, practice: 1 },
    ]),
  ),
});

/**
 * A saved game with one craftsman for each of `people`, numbered from 1: `rules` make its camp
 * program, `current` is its action under way at the camp and `loop` puts it in an earning loop on
 * Las. A loop with a changed map run starts with a chest that lets it go, and the chest holds
 * `pieces` afterwards. The campfire of the camp burns through every test.
 */
function game(people, pieces) {
  let state = setProgram(newKnowingGame(), programFromRules()).state;
  for (let made = 0; made < people.length; made += 1)
    state = createCharacter(state, "Ala", "craftsman").state;
  state = completedByAll({ ...state, solvedMaps: ["forestEdge", "forest"] });
  const { programs, campPrograms } = campProgramsOf(people);
  const entries = people.map(({ current = null }, index) => [
    index + 1,
    campEntry({ current, seed: index + 1 }),
  ]);
  state = {
    ...state,
    programs: [...state.programs, ...programs],
    campPrograms,
    camp: {
      ...state.camp,
      campfireMinutes: 9999,
      characters: Object.fromEntries(entries),
    },
    team: {
      ...state.team,
      characters: state.team.characters.map(practised),
    },
  };
  for (const [index, { loop }] of people.entries())
    if (loop) state = withLoop(state, index + 1, loop, pieces);
  return withSaveTime(holding(state, pieces), S);
}

const holding = (state, pieces) => ({
  ...state,
  team: { ...state.team, chest: { pieces } },
});

function withLoop(state, id, { plan, change }, pieces) {
  const [first, ...rest] = state.programs;
  const program = { ...programFromRules(), tripPlan: plan };
  const all = Object.fromEntries(plan.take.map((one) => [one.item, one.count]));
  const { loops } = startLoop(
    holding(
      { ...state, programs: [{ ...first, program }, ...rest] },
      change ? all : pieces,
    ),
    { mapId: "forest", characterId: id, programId: first.id },
    S,
  ).state;
  const loop = change
    ? { ...loops[id], run: { ...loops[id].run, ...change } }
    : loops[id];
  return { ...state, loops: { ...state.loops, [id]: loop } };
}

/** The state after an absence that ends `to` minutes after S and began at `from`. */
const away = (state, to, from = 0) =>
  catchUp(withSaveTime(state, S + from * MIN), S + to * MIN).state;

const lineOf = (state, id) =>
  state.awayReport.find((line) => line.characterId === id);

const noUseLeft = (state) => ({
  ...state,
  team: {
    ...state.team,
    resurrectionUsesSpent: BALANCE.resurrectionUses,
    resurrectionNextReturnAtMs: S + 1_000_000 * MIN,
  },
});

// Catches minutes counted from the start of the loop or to the end of the absence, and the things
// taken at the setting off left out of the chest.
test("a line of 480 minutes says that 180 of them were waited, and that nothing is missing where the loop went on", () => {
  // Its map run ends in minute 75, and the rope it then lacks is made in minute 255.
  const walks = waiter(ONE_ROPE, { change: shortOfCompletion(75) });
  const back = away(game([maker(255), walks], { fiber: 3 }), 480);
  assert.equal(back.loops[2].runNumber, 2, "precondition: one map run since");
  assert.deepEqual(back.awayReport, [
    {
      characterId: 2,
      minutes: 480,
      chest: { rope: -1 },
      resurrectionUsed: false,
      stop: null,
      waited: { minutes: 180, missing: null },
    },
  ]);
});

test("a loop that waits at the end of the absence has each thing missing with its number, in the order of its list", () => {
  // decision: D-246 "A `text` line whose loop waited in the absence says how long, as D-244 gives, and, where it still waits, what is missing"
  const set = [entry("stick", 3), entry("moss", 2), entry("rope", 2)];
  const state = game([waiter(set)], { stick: 1, moss: 2 });
  const line = lineOf(away(state, 30), 1);
  assert.equal(line.minutes, 30);
  assert.deepEqual(line.waited, {
    minutes: 30,
    missing: [entry("stick", 2), entry("rope", 2)],
  });
});

test("a loop that waits only for its own action to end lacks nothing", () => {
  const busy = waiter(ONE_ROPE, { current: under(ROPE, 60, 60) });
  const state = game([maker(5), busy], { fiber: 3 });
  assert.deepEqual(lineOf(away(state, 20), 2).waited, {
    minutes: 20,
    missing: [],
  });
});

test("a loop that did not pass a minute waiting has no time waited in its line", () => {
  const walks = waiter(ONE_ROPE, { change: shortOfCompletion(5) });
  const state = game([walks], {});
  assert.ok(!("waited" in lineOf(away(state, 4), 1)));
  const ended = away(state, 5);
  assert.equal(ended.loops[1].run, null, "precondition: it waits from here");
  assert.ok(!("waited" in lineOf(ended, 1)));
  assert.equal(lineOf(away(state, 6), 1).waited.minutes, 1);
});

test("a further return adds its minutes waited to the same line and takes what is missing now", () => {
  const set = [entry("stick", 1), entry("rope", 1)];
  const state = frozen(game([maker(90), waiter(set)], { fiber: 3 }));
  const first = frozen(away(state, 60));
  assert.deepEqual(lineOf(first, 2).waited, {
    minutes: 60,
    missing: [entry("stick", 1), entry("rope", 1)],
  });

  const second = frozen(away(first, 100, 60));
  assert.deepEqual(lineOf(second, 2).waited, {
    minutes: 100,
    missing: [entry("stick", 1)],
  });

  const third = frozen(away(holding(second, { stick: 1, rope: 1 }), 110, 100));
  assert.deepEqual(lineOf(third, 2).waited, { minutes: 101, missing: null });

  const fourth = away(third, 130, 110);
  assert.equal(fourth.awayReport.length, 1);
  assert.equal(lineOf(fourth, 2).minutes, 130);
  assert.deepEqual(lineOf(fourth, 2).waited, { minutes: 101, missing: null });
});

test("a loop that waited and then stopped in the absence keeps the time waited and lacks nothing", () => {
  const state = noUseLeft(game([maker(10), waiter(ONE_ROPE)], { fiber: 3 }));
  const back = away(state, 1000);
  assert.ok(!(2 in back.loops), "precondition: a death stopped it");
  const line = lineOf(back, 2);
  assert.deepEqual(line.stop, { generation: 2, away: true });
  assert.deepEqual(line.waited, { minutes: 10, missing: null });
});

test("waiting in the open game stands nowhere in the report, not in the line of a loop that stopped there either", () => {
  const people = [maker(10), waiter(ONE_ROPE), waiter([entry("moss", 1)])];
  const state = noUseLeft(game(people, { fiber: 3 }));
  const open = passLoops(state, S, S + 1000 * MIN).state;
  assert.deepEqual(open.awayReport, [
    {
      characterId: 2,
      minutes: 0,
      chest: {},
      resurrectionUsed: false,
      stop: { generation: 2, away: false },
    },
  ]);
});

// Catches a part that forgets what the loop lacks, or that counts a minute at its border twice.
test("the parts of a catch-up one after another give the report of one whole catch-up", () => {
  const state = game(
    [
      waiter([entry("rope", 1), entry("berry", 2)]),
      { rules: [rule(ROPE)] },
      waiter(ONE_ROPE, { change: shortOfCompletion(20), rules: [rule(ROPE)] }),
    ],
    { fiber: 60, berry: 2 },
  );
  for (const minutes of [10, 20, 35, 400]) {
    const now = S + minutes * MIN;
    const whole = catchUp(state, now).state;
    for (const size of [1, 7, 20]) {
      let part = { state, clockMs: S };
      while (part.clockMs < now)
        part = catchUpPart(part.state, part.clockMs, now, size);
      assert.deepEqual(part.state, whole, `${minutes} minutes by ${size}`);
    }
  }
  const { awayReport } = away(state, 400);
  assert.ok(awayReport.every(({ waited }) => waited.minutes > 0));
});
