import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMemory,
  firstMemory,
  runsEnded,
} from "../../dist/browser/view/scene-memory.js";
import { sceneDrawing } from "../../dist/browser/view/scene-picture.js";
import { completeRevelation } from "../sim/understanding-fixture.mjs";
import { doing, withRun } from "./scene-timeline-fixture.mjs";

// The mage's places are those of the data: 42 at the sticks, 275 at the right edge, where
// „Eksploruj” leads it.
const AT_STICKS = 42;
const RIGHT_EDGE = 275;

const GATHER = { kind: "gather", resource: "stick" };
const EXPLORE = { kind: "explore" };

/** Fails where the memory reads a place that no walk or stay asks for. */
const notRead = () => assert.fail("the place reached is not read here");

/** The memory after a reading at the scene time `scene` and the moment time `moment`. */
const read = (
  memory,
  state,
  { scene = 0, moment = 0, reached = notRead, events = [] } = {},
) =>
  advanceMemory(
    memory,
    state,
    sceneDrawing(state),
    events,
    reached,
    { scene, moment },
    undefined,
    { kind: "noEncounter" },
  );

/** The memory of a scene first drawn on `state`. */
const firstDraw = (state) => read(firstMemory(state, []), state);

const stands = ({ x, from, walk }) => ({ x, from, walk });

/** A scene at the sticks that reads „Eksploruj” at the scene time 1000: a walk under way. */
function walkingRight() {
  return read(firstDraw(doing(GATHER)), doing(EXPLORE), {
    scene: 1000,
    reached: () => AT_STICKS,
  });
}

test("a new target starts a walk from the place reached, at the scene time, facing the way it goes", () => {
  // decision: D-319 "A target that changes on the way turns the mage from the place it has reached"
  const { shown } = walkingRight();
  assert.deepEqual(
    [shown.x, shown.from, shown.facing, shown.walk, shown.start],
    [RIGHT_EDGE, AT_STICKS, "right", 2, 1000],
  );
});

test("a turn on the way starts a new walk from the place reached, at its own time", () => {
  // decision: D-319 "A target that changes on the way turns the mage from the place it has reached"
  const turned = read(walkingRight(), doing(GATHER), {
    scene: 1200,
    reached: () => 150,
  });
  const { shown } = turned;
  assert.deepEqual(
    [shown.x, shown.from, shown.facing, shown.walk, shown.start],
    [AT_STICKS, 150, "left", 3, 1200],
  );
});

test("a reading that leads to the same place keeps the walk and its start", () => {
  const walking = walkingRight();
  const later = read(walking, doing(EXPLORE), { scene: 1100 });
  assert.equal(later.shown, walking.shown);
});

test("an action that leads nowhere, a death and a completion stop the mage at the place reached", () => {
  for (const state of [
    doing({ kind: "eat", item: "berry" }),
    doing(EXPLORE, { death: { minute: 4, cause: "cold" } }),
    doing(EXPLORE, { completion: { minute: 4 } }),
  ]) {
    const stopped = read(walkingRight(), state, {
      scene: 1200,
      reached: () => 150,
    });
    assert.deepEqual(stands(stopped.shown), { x: 150, from: null, walk: 2 });
  }
});

test("a first draw and a map run started place the mage with no walk", () => {
  // decision: D-319 "At the start of a map run, after „Restart”, after a load and under the system's setting for reduced motion the mage stands at its place at once"
  const first = firstDraw(doing(EXPLORE));
  assert.deepEqual(stands(first.shown), {
    x: RIGHT_EDGE,
    from: null,
    walk: 1,
  });
  const restarted = read(walkingRight(), doing(GATHER), {
    scene: 1200,
    events: [{ kind: "mapRunStarted", minute: 0 }],
  });
  assert.deepEqual(stands(restarted.shown), {
    x: AT_STICKS,
    from: null,
    walk: 3,
  });
});

/** The state after a gathering of sticks ended with a stick more, and the events that say so. */
function gathered() {
  const before = doing(GATHER);
  const after = withRun(before, {
    character: {
      ...before.run.character,
      backpack: { ...before.run.character.backpack, stick: 1 },
    },
  });
  const events = [
    {
      kind: "activityFinished",
      activity: { kind: "rule", ruleId: 1, action: GATHER },
    },
  ];
  return { before, after, events };
}

test("the effect of a gathering's end starts at the scene time and keeps it", () => {
  const { before, after, events } = gathered();
  const ended = read(firstDraw(before), after, { scene: 700, events });
  assert.equal(ended.effects.shown.kind, "flight");
  assert.equal(ended.effects.start, 700);
  assert.equal(read(ended, after, { scene: 900 }).effects.start, 700);
});

test("the wolf's run in starts at the scene time", () => {
  const state = doing(EXPLORE, {
    activeCombat: { creatureId: "wolf", attackMinute: 3 },
    current: null,
  });
  const attacked = read(firstDraw(doing(EXPLORE)), state, {
    scene: 800,
    reached: () => RIGHT_EDGE,
    events: [{ kind: "attacked" }],
  });
  assert.equal(attacked.creatureEffects.shown.kind, "creatureIn");
  assert.equal(attacked.creatureEffects.start, 800);
});

test("the run off of a met craftsman starts at the scene time", () => {
  const stop = {
    ...doing(EXPLORE),
    paused: true,
    discovery: completeRevelation({ archetypes: ["craftsman"] }),
  };
  const resumed = { ...stop, paused: false, discovery: null };
  const after = read(firstDraw(stop), resumed, { scene: 900 });
  assert.notEqual(after.figureEffects.shown, null);
  assert.equal(after.figureEffects.start, 900);
});

/** A map run going on with the streak `streak`. */
const lit = (streak) => doing(GATHER, { streak });

test("a return of the warmth starts at the scene time and keeps it while the streak grows again", () => {
  // decision: D-620 "A loss of the streak takes the warmth back over 2 s, and in the player's pause and at a discovery the return waits until the scene goes on; at a death, at a completion, at the start of a map run, after „Restart” and after a load the light stands at once where it belongs."
  const full = firstDraw(lit(480));
  const lost = read(full, lit(0), { scene: 1500 });
  assert.deepEqual([lost.warmth.from, lost.warmth.start], [1, 1500]);
  const grown = read(lost, lit(24), { scene: 1700 });
  assert.deepEqual([grown.warmth.from, grown.warmth.start], [1, 1500]);
});

/** A death of cold read by a scene that was going on, at the moment time 50. */
function dead() {
  const state = doing(EXPLORE, { death: { minute: 4, cause: "cold" } });
  return {
    state,
    memory: read(walkingRight(), state, {
      scene: 2000,
      moment: 50,
      reached: () => 150,
      events: [{ kind: "characterDied" }],
    }),
  };
}

test("a moment starts at the moment time and keeps it", () => {
  const { state, memory } = dead();
  assert.deepEqual([memory.moment.playing, memory.moment.start], [true, 50]);
  const later = read(memory, state, {
    scene: 2100,
    moment: 300,
    reached: () => 150,
  });
  assert.equal(later.moment.start, 50);
});

test("ending what runs puts the walk at its place, drops the effects, sets the warmth at its goal and the moment on its last image", () => {
  // decision: D-367 "Any other reading starts none, so that an effect overdue when its turn comes, one at a stop or in a reading that carries several ends, is dropped; an effect already running finishes, standing still while the scene does, unless the map run is left, the scene is hidden"
  const { before, after, events } = gathered();
  const lost = withRun(after, { streak: 0 });
  const full = firstDraw(withRun(before, { streak: 480 }));
  const gathering = read(full, lost, { scene: 700, events });
  const walking = read(gathering, withRun(doing(EXPLORE), { streak: 0 }), {
    scene: 800,
    reached: () => AT_STICKS,
  });
  assert.equal(walking.shown.from, AT_STICKS);
  assert.notEqual(walking.effects.shown, null);
  assert.equal(walking.warmth.from, 1);
  const ended = runsEnded(walking);
  assert.deepEqual(
    [ended.shown.x, ended.shown.from, ended.effects.shown, ended.warmth.from],
    [RIGHT_EDGE, null, null, null],
  );
  assert.equal(ended.warmth.shown, 0);
  assert.equal(runsEnded(dead().memory).moment.playing, false);
});

test("ending what runs drops the creature's effect and the run off too", () => {
  const stop = {
    ...doing(EXPLORE),
    paused: true,
    discovery: completeRevelation({ archetypes: ["craftsman"] }),
  };
  const resumed = { ...stop, paused: false, discovery: null };
  const running = read(firstDraw(stop), resumed, { scene: 900 });
  assert.equal(runsEnded(running).figureEffects.shown, null);
  const fight = doing(EXPLORE, {
    activeCombat: { creatureId: "wolf", attackMinute: 3 },
    current: null,
  });
  const attacked = read(firstDraw(doing(EXPLORE)), fight, {
    reached: () => RIGHT_EDGE,
    events: [{ kind: "attacked" }],
  });
  assert.equal(runsEnded(attacked).creatureEffects.shown, null);
});

test("ending what runs changes nothing where nothing runs", () => {
  // The view is dropped by the first end, so the second has nothing left to end.
  const still = runsEnded(firstDraw(doing(GATHER)));
  assert.equal(runsEnded(still), still);
});
