import assert from "node:assert/strict";
import { test } from "node:test";
import { metFigure } from "../../dist/browser/view/scene-archetype.js";
import {
  advanceMemory,
  firstMemory,
} from "../../dist/browser/view/scene-memory.js";
import { sceneDrawing } from "../../dist/browser/view/scene-picture.js";
import { completeRevelation } from "../sim/understanding-fixture.mjs";
import { doing, sceneOf, withRun } from "./scene-timeline-fixture.mjs";

// The frame is 336 pixels wide and the mage's frame 64, its figure within columns 20 to 44 where it faces
// right and 19 to 43 where it faces left (`SCENE_FIGHT`); those envelopes stand 2 clear columns apart, so
// the met figure's frame has its left edge 28 pixels beside the mage's. The mage's places are those of
// the data: 42 at the sticks, 275 at the right edge, where „Eksploruj” leads it.
const AT_STICKS = 42;
const RIGHT_EDGE = 275;
const GROUND = 136;

const GATHER = { kind: "gather", resource: "stick" };
const EXPLORE = { kind: "explore" };

/** The stop at the meeting of the craftsman, the next action already begun. */
const meeting = (action = EXPLORE, patch = {}) => ({
  ...doing(action, patch),
  paused: true,
  discovery: completeRevelation({ archetypes: ["craftsman"] }),
});

const attack = {
  activeCombat: { creatureId: "wolf", attackMinute: 3 },
  current: null,
};

const NO_TIMES = { scene: 0, moment: 0 };

/**
 * The memory after the reading of `state`, with the events of a call of its own, where the mage has
 * reached `reached`, which a reading reads only where it moves or stops the mage.
 */
const read = (memory, state, reached = memory.shown?.x) =>
  advanceMemory(
    memory,
    state,
    sceneDrawing(state),
    [],
    () => reached,
    NO_TIMES,
    undefined,
    { kind: "noEncounter" },
  );

/** The memory of a scene whose mage walks from `from` to `place`, read at `state`. */
const walkingTo = (memory, state, place, from) =>
  read(
    {
      ...memory,
      shown: {
        ...memory.shown,
        x: place,
        from,
        walk: memory.shown.walk + 1,
      },
    },
    state,
    from,
  );

/** The memory of a scene that stands at `mageX` and then reads `state`. */
function standingAt(mageX, state) {
  const first = read(firstMemory(state, []), state);
  return read(
    { ...first, shown: { ...first.shown, x: mageX, from: null } },
    state,
  );
}

const figureOf = (state, memory) =>
  metFigure(sceneDrawing(state), memory.shown);

/** The stop read after a reading at the sticks, with the walk the scene starts to the next place. */
function stopAfterSticks() {
  const before = doing(GATHER);
  const stop = meeting();
  const reading = read(read(firstMemory(before, []), before), stop);
  const memory = read(reading, stop);
  return { stop, memory };
}

test("the met craftsman stands on the right of the mage, the two facing each other, beside where the mage is drawn and not where its next action leads it", () => {
  // decision: D-316 "The figure of an archetype the player meets (D-541) stands at the stop of that discovery beside the place where the scene draws the character"
  const { stop, memory } = stopAfterSticks();
  const figure = figureOf(stop, memory);
  assert.deepEqual(
    [figure.x, figure.y, figure.faces],
    [AT_STICKS + 28, GROUND, "left"],
  );
  assert.equal(memory.shown.facing, "right");
});

test("the craftsman stands on the left where the figure does not fit on the right, and the mage turns to it though its next action leads it right", () => {
  // decision: D-316 "The figure of an archetype the player meets (D-541) stands at the stop of that discovery beside the place where the scene draws the character"
  const state = meeting();
  // The figure's last column is 43 of its frame: at 264 it is 335, the frame's last, at 265 past it.
  for (const [mageX, x, faces] of [
    [264, 292, "left"],
    [265, 237, "right"],
    [RIGHT_EDGE, 247, "right"],
  ]) {
    const memory = standingAt(mageX, state);
    const figure = figureOf(state, memory);
    assert.deepEqual([figure.x, figure.faces], [x, faces], `${mageX}`);
    assert.equal(memory.shown.facing, faces === "left" ? "right" : "left");
  }
  const walking = walkingTo(
    standingAt(RIGHT_EDGE, state),
    state,
    RIGHT_EDGE,
    AT_STICKS + 200,
  );
  assert.equal(
    walking.shown.facing,
    "right",
    "the craftsman stands on the right of 242",
  );
});

test("with a wolf attacking in the same minute the craftsman stands on the other side of the mage, or behind the wolf where that side has no room", () => {
  // decision: D-316 "Where a creature attacks the character in the same game minute, the creature stands where it stands at every attack and the figure on the other side of the character or, where it does not fit in the frame there, behind the creature"
  const state = meeting(EXPLORE, attack);
  // The wolf's frame is 64 wide: right of a mage at 42 it starts at 101, left of one at 275 at 216.
  for (const [mageX, x, faces, mageFaces] of [
    [42, 14, "right", "right"],
    [RIGHT_EDGE, 169, "right", "left"],
    // No room on the left of a mage at 0, and the wolf from 59 to 122: behind it.
    [0, 106, "left", "right"],
  ]) {
    const memory = standingAt(mageX, state);
    const figure = figureOf(state, memory);
    assert.deepEqual([figure.x, figure.faces], [x, faces], `${mageX}`);
    assert.equal(memory.shown.facing, mageFaces, `${mageX}`);
  }
});

test("a scene drawn first at the stop, as after a load, puts the craftsman beside the place of the next action, where it draws the mage", () => {
  // decision: D-316 "The figure of an archetype the player meets (D-541) stands at the stop of that discovery beside the place where the scene draws the character"
  const state = meeting();
  const memory = read(firstMemory(state, []), state);
  assert.equal(memory.shown.x, RIGHT_EDGE);
  assert.equal(figureOf(state, memory).x, 247);
});

test("no craftsman stands where the map run ends in the minute of the meeting", () => {
  // decision: D-322 "Where the map run ends in that game minute, the scene shows no such figure"
  for (const patch of [
    { death: { minute: 4, cause: "cold" } },
    { completion: { minute: 4 } },
  ]) {
    const state = meeting(EXPLORE, patch);
    assert.equal(figureOf(state, standingAt(AT_STICKS, state)), null);
  }
});

test("after „Wznów” the craftsman runs from its place to the right edge, once, and the mage turns the way it walks", () => {
  // decision: D-316 "The figure of an archetype the player meets (D-541) stands at the stop of that discovery beside the place where the scene draws the character"
  const { stop, memory } = stopAfterSticks();
  assert.equal(memory.figureEffects.shown, null);
  const resumed = { ...stop, paused: false, discovery: null };
  const after = read(memory, resumed);
  const { shown } = after.figureEffects;
  assert.deepEqual(
    [shown.x, shown.y, shown.faces, shown.run],
    [70, GROUND, "right", 266],
  );
  assert.equal(figureOf(resumed, after), null);
  assert.equal(after.shown.facing, "right");
  assert.equal(read(after, resumed).figureEffects, after.figureEffects);
});

test("after „Wznów” a mage that turned to a craftsman on its left turns back the way it walks", () => {
  // decision: D-316 "The figure of an archetype the player meets (D-541) stands at the stop of that discovery beside the place where the scene draws the character"
  const stop = meeting();
  const first = standingAt(RIGHT_EDGE, stop);
  const walk = walkingTo(first, stop, RIGHT_EDGE, 250);
  assert.equal(walk.shown.facing, "right");
  const memory = walkingTo(walk, stop, 290, 270);
  assert.equal(memory.shown.facing, "left");
  const resumed = { ...stop, paused: false, discovery: null };
  assert.equal(read(memory, resumed).shown.facing, "right");
});

test("a map run that ends or starts anew at the stop runs no craftsman off", () => {
  // decision: D-322 "Where the map run ends in that game minute, the scene shows no such figure"
  const { stop, memory } = stopAfterSticks();
  const ended = withRun(
    { ...stop, discovery: null },
    { completion: { minute: 4 } },
  );
  assert.equal(read(memory, ended).figureEffects.shown, null);
  const restarted = { ...stop, paused: false, discovery: null };
  const anew = advanceMemory(
    memory,
    restarted,
    sceneDrawing(restarted),
    [{ kind: "mapRunStarted", minute: 0 }],
    () => RIGHT_EDGE,
    NO_TIMES,
    undefined,
    { kind: "noEncounter" },
  );
  assert.equal(anew.figureEffects.shown, null);
});

test("the met craftsman stands and runs off as a figure in its starting clothes, whatever the character wears", () => {
  // decision: D-322 "At the discovery of an archetype (D-541) the icon of the archetype comes out on a plaque as the icon of every other thing discovered does, and the figure of the archetype already stands beside the character in its starting clothes and in the frames of standing"
  const { character } = doing(EXPLORE).run;
  const gear = {
    ...character.gear,
    head: "fiberCap",
    torso: "leatherTunic",
    legs: "fiberLeggings",
  };
  const worn = { character: { ...character, gear } };
  const stop = meeting(EXPLORE, worn);
  const scene = sceneOf(doing(GATHER, worn)).read(1000, stop);
  const filesAt = (ms) => {
    const met = scene
      .at(ms)
      .things.find((thing) =>
        thing.layers?.some(({ picture }) =>
          picture.file.startsWith("craftsman-"),
        ),
      );
    return [...new Set(met?.layers.map(({ picture }) => picture.file))].sort();
  };
  const STARTING = [
    "craftsman-body.png",
    "craftsman-start-head.png",
    "craftsman-start-legs.png",
    "craftsman-start-torso.png",
  ];
  assert.deepEqual(filesAt(1000), STARTING);
  scene.read(1000, { ...stop, paused: false, discovery: null });
  assert.deepEqual(filesAt(1150), STARTING);
});
