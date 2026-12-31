// What the scene's memory keeps of a fight (D-532, D-831, D-835): its plan, the place it is fought at
// and the move of the view. The fight is written into a sent game by hand: attacked at minute 2,
// resolved at minute 7, at pace 1, so 5000 ms of real time are left at the attack. Each exchange of the
// turns given is two turns of 1000 ms, the creature's and the character's.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMemory,
  firstMemory,
  restartedMemory,
  runsEnded,
} from "../../dist/browser/view/scene-memory.js";
import { sceneDrawing } from "../../dist/browser/view/scene-picture.js";
import { completeRevelation } from "../sim/understanding-fixture.mjs";
import { sent, withRun } from "./scene-timeline-fixture.mjs";

/** The place the mage has reached when the attack comes. */
const REACHED = 150;

const bite = { kind: "strike", damage: 3, characterHealth: 50 };
const did = (action) => ({
  ruleId: 1,
  action,
  refill: false,
  damage: 3,
  creatureHealth: 20,
  characterHealth: 50,
  broke: false,
});
const turnsOf = (...actions) => ({
  kind: "turns",
  result: {
    exchanges: actions.map((action) => ({
      announced: 0,
      defends: false,
      creatureAction: bite,
      characterAction: did(action),
    })),
    outcome: "creatureDeparted",
  },
});
const KICK = { kind: "kick" };
const SPARK = { kind: "spark" };
const TWO_TURNS = turnsOf(KICK, KICK);
const NONE = { kind: "noEncounter" };

/** The state in `minute` of the fight attacked in the minute `attacked`. */
function fighting(minute = 2, { attacked = 2, ...patch } = {}) {
  const combat = {
    creatureId: "wolf",
    attackMinute: attacked,
    resolveMinute: attacked + 5,
  };
  return withRun(sent(), {
    minute,
    current: null,
    activeCombat: combat,
    lastCombat: { ...combat, result: null },
    ...patch,
  });
}

/** The state after the fight, the character gone on to explore. */
const fought = (minute = 7) =>
  fighting(minute, {
    activeCombat: null,
    lastCombat: {
      creatureId: "wolf",
      attackMinute: 2,
      resolveMinute: 7,
      result: TWO_TURNS.result,
    },
    current: {
      activity: { kind: "rule", ruleId: 1, action: { kind: "explore" } },
      startMinute: 7,
      endMinute: 20,
      stepTo: null,
    },
  });

const atStop = (state) => ({ ...state, discovery: completeRevelation() });
const paused = (state) => ({ ...state, paused: true });

const attacked = (minute = 2) => [
  { kind: "attacked", minute, creature: "wolf" },
];

/** The memory after a reading of `state` at the scene time `scene`. */
const read = (
  memory,
  state,
  { scene = 0, moment = scene, events = [], turns = TWO_TURNS, turn } = {},
) =>
  advanceMemory(
    memory,
    state,
    sceneDrawing(state),
    events,
    () => REACHED,
    { scene, moment, turn },
    undefined,
    turns,
  );

/** A scene first drawn on `state`, as after a load. */
const loaded = (state) => read(firstMemory(state, []), state);

/** A scene that has drawn the game before the attack. */
function before() {
  const state = withRun(sent(), { current: null, minute: 1 });
  return read(firstMemory(state, []), state, { turns: NONE });
}

const steps = ({ plan }) =>
  plan.turns.map((turn) => turn.steps.map(({ lengthMs }) => lengthMs));

test("at the attack the plan runs the creature in and lays the turns one after another", () => {
  const { fight } = read(before(), fighting(), {
    scene: 1000,
    events: attacked(),
  });
  assert.deepEqual(fight.plan.runIn, { begins: 1000, ends: 1300 });
  assert.equal(fight.plan.turnsFrom, 1300);
  assert.deepEqual(
    fight.plan.turns.map(({ begins, ends }) => [begins, ends]),
    [
      [1300, 2300],
      [2300, 3300],
      [3300, 4300],
      [4300, 5300],
    ],
  );
  // Each turn holds one side's action of 500 ms: the kick of 400 ms hits after 100 and the wolf's
  // flinch of 400 begins there, and the wolf's bite takes 500.
  assert.deepEqual(steps(fight), [[500], [500], [500], [500]]);
});

test("the run-in of an attack at 8× lasts an eighth of 300 ms", () => {
  const state = { ...fighting(), pace: 8 };
  const { fight } = read(before(), state, { events: attacked() });
  assert.deepEqual(fight.plan.runIn, { begins: 0, ends: 37.5 });
});

test("at an attack that is a discovery the turns wait for „Wznów” and keep the plan after it", () => {
  const stopped = read(before(), atStop(fighting()), {
    scene: 1000,
    events: attacked(),
  });
  assert.equal(stopped.fight.plan.runIn, null);
  assert.equal(stopped.fight.plan.turnsFrom, 1000);
  assert.equal(stopped.fight.plan.turns[3].ends, 5000);
  const resumed = read(stopped, fighting(), { scene: 1000, moment: 4000 });
  assert.equal(resumed.fight.plan, stopped.fight.plan);
});

test("a load at the stop of the attack plans the turns as the stop does", () => {
  const { fight } = loaded(atStop(fighting()));
  assert.equal(fight.plan.runIn, null);
  assert.equal(fight.plan.turnsFrom, 0);
  assert.equal(fight.plan.turns[3].ends, 4000);
});

test("a load in the fight enters the turns at the part of the fight that has passed", () => {
  // Three minutes of the five are left: two fifths of the 4 turns have passed, 1.6 of them.
  const { fight } = loaded(fighting(4));
  assert.equal(fight.plan.runIn, null);
  assert.equal(fight.plan.turnsFrom, -1600);
  assert.equal(fight.plan.turns[3].ends, 2400);
});

test("a reading that changes nothing of the turns keeps the very plan", () => {
  const first = read(before(), fighting(), { events: attacked() });
  const next = read(first, fighting(3), { scene: 1000 });
  assert.equal(next.fight.plan, first.fight.plan);
});

test("several edits in one pause count once, against what the fight shows when time goes on", () => {
  const first = read(before(), fighting(), { events: attacked() });
  const once = read(first, paused(fighting(3)), {
    scene: 1000,
    turns: turnsOf(SPARK, KICK),
  });
  const twice = read(once, paused(fighting(3)), {
    scene: 1000,
    turns: turnsOf(KICK, SPARK),
  });
  assert.equal(twice.fight.plan, first.fight.plan);
  const undone = read(twice, fighting(3), { scene: 1000 });
  assert.equal(undone.fight.plan, first.fight.plan);
  const changed = read(twice, fighting(3), {
    scene: 1000,
    turns: turnsOf(KICK, SPARK),
  });
  assert.notEqual(changed.fight.plan, first.fight.plan);
});

test("the place of the fight is where the character and the creature stood, though the next action leads on", () => {
  const first = read(before(), fighting(), { events: attacked() });
  assert.equal(first.fight.place.x, REACHED);
  assert.equal(first.fight.place.creature.side, "right");
  const stop = read(first, atStop(fought()), { scene: 5000 });
  assert.equal(stop.fight.plan, null);
  assert.deepEqual(stop.fight.place, first.fight.place);
  const gone = read(stop, fought(8), { scene: 6000 });
  assert.equal(gone.fight, null);
});

test("a discovery in a later minute, and a load after the fight, find no place kept", () => {
  const first = read(before(), fighting(), { events: attacked() });
  assert.equal(read(first, atStop(fought(9)), { scene: 7000 }).fight, null);
  assert.equal(loaded(atStop(fought())).fight, null);
});

test("the camera comes closer at the attack and goes back when the fight ends", () => {
  const start = before();
  assert.equal(start.view.to.width, 336);
  const first = read(start, fighting(), { scene: 1000, events: attacked() });
  // The middle of the gap, 202, lies 131.25 from the left edge of the closer rectangle.
  assert.deepEqual(
    [first.view.to.width, first.view.to.x, first.view.gone],
    [262.5, 70.75, 0],
  );
  const over = read(first, fought(), { scene: 6000 });
  assert.deepEqual(
    [over.view.from.width, over.view.to.width, over.view.gone],
    [262.5, 336, 0],
  );
});

test("at an attack that is a discovery the camera waits for „Wznów”", () => {
  // decision: D-322 "At the stop at a discovery that the first attack makes, the creature already stands beside the mage, with no run in, and the turns of the fight begin, and the camera comes closer, at „Wznów”."
  const stopped = read(before(), atStop(fighting()), { events: attacked() });
  assert.equal(stopped.view.to.width, 336);
  const resumed = read(stopped, fighting(), { moment: 3000 });
  assert.deepEqual([resumed.view.to.width, resumed.view.gone], [262.5, 0]);
});

test("after a load in a fight the camera stands close at once", () => {
  // decision: D-835 "After a load in a fight, or a return to the screen of the map run, it stands closer at once."
  const { view } = loaded(fighting(4));
  assert.deepEqual([view.from.width, view.to.width], [262.5, 262.5]);
});

test("a flash shown shortly before a fight counts in the limit of the next one", () => {
  const first = read(before(), fighting(), {
    events: attacked(),
    turns: turnsOf(SPARK),
  });
  const [spell] = first.fight.plan.turns[0].steps;
  const over = read(first, fought(), { scene: spell.flashFrom + 100 });
  const again = read(over, fighting(8, { attacked: 8 }), {
    scene: spell.flashFrom + 500,
    events: attacked(8),
  });
  assert.deepEqual(again.fight.plan.flashed, [spell.flashFrom]);
});

test("a flash shown shortly before a map run started counts in the limit of its first fight", () => {
  const first = read(before(), fighting(), {
    events: attacked(),
    turns: turnsOf(SPARK),
  });
  const [spell] = first.fight.plan.turns[0].steps;
  const restarted = restartedMemory(
    read(first, fought(), { scene: spell.flashFrom + 100 }),
    withRun(sent(), { current: null, minute: 1 }),
  );
  const again = read(restarted, fighting(8, { attacked: 8 }), {
    scene: spell.flashFrom + 500,
    events: attacked(8),
  });
  assert.deepEqual(again.fight.plan.flashed, [spell.flashFrom]);
});

test("a reading that changes nothing returns the memory it was given", () => {
  const events = attacked();
  const state = fighting();
  const first = read(before(), state, { events });
  assert.equal(read(first, state, { events }), first);
});

test("a scene told to end what runs ends the fight's parts, and the next reading plans as after a return", () => {
  const first = read(before(), fighting(), { events: attacked() });
  const cut = runsEnded(first);
  assert.deepEqual([cut.fight, cut.view], [null, null]);
  const back = read(cut, fighting(4), { scene: 2000 });
  assert.equal(back.fight.plan.runIn, null);
  assert.equal(back.fight.plan.turns[3].ends, 4400);
  assert.deepEqual([back.view.from.width, back.view.to.width], [262.5, 262.5]);
});

test("a scene plans its turns where the turn the clock goes by stands", () => {
  const state = fighting(4);
  const { fight } = read(firstMemory(state, []), state, {
    scene: 2000,
    turn: { turn: 1, share: 0.5 },
  });
  assert.ok(Math.abs(fight.plan.turnsFrom - 500) < 0.001);
});

test("a run-in the clock is already in began that much earlier", () => {
  const { fight } = read(before(), fighting(), {
    scene: 1000,
    events: attacked(),
    turn: { turn: 0, share: -0.1 },
  });
  assert.deepEqual(fight.plan.runIn, { begins: 800, ends: 1100 });
  assert.equal(fight.plan.turnsFrom, 1100);
});

test("a plan the clock has left behind moves to it, and one a frame apart stays", () => {
  const first = read(before(), fighting(), { events: attacked() });
  // The plan has 0.5 of its first turn behind it at 800 ms.
  const near = read(first, fighting(3), {
    scene: 800,
    turn: { turn: 0, share: 0.52 },
  });
  assert.equal(near.fight.plan, first.fight.plan);
  const slow = read(first, fighting(3), {
    scene: 800,
    turn: { turn: 0, share: 0.25 },
  });
  assert.equal(slow.fight.plan.turnsFrom, first.fight.plan.turnsFrom + 250);
  assert.equal(
    slow.fight.plan.turns[1].ends,
    first.fight.plan.turns[1].ends + 250,
  );
});
