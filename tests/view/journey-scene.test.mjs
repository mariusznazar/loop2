// The scene of a journey: its landscape follows the land of the character's tile, and it ends as the
// scene of a map run does. The world is that of one seed written here, and each test that rests on a
// tile checks first that the world still draws it.
import assert from "node:assert/strict";
import { test } from "node:test";
import { SCENE_LAYOUTS } from "../../dist/browser/sim/data/scene-landscape.js";
import { advanceJourney } from "../../dist/browser/sim/journey.js";
import { journeyTile } from "../../dist/browser/sim/journey-tiles.js";
import {
  newJourneyWorld,
  revealJourneyTile,
} from "../../dist/browser/sim/journey-world.js";
import { journeyShown } from "../../dist/browser/sim/outing.js";
import { newUnderstanding } from "../../dist/browser/sim/understanding.js";
import { sceneMapOf } from "../../dist/browser/view/map-landscape.js";
import {
  endEffectBegins,
  momentBegins,
} from "../../dist/browser/view/scene-moments.js";
import { sceneDrawing } from "../../dist/browser/view/scene-picture.js";
import {
  aboutToEnter,
  always,
  atCamp,
  setOff,
  tripProgram,
  withJourney,
} from "../sim/journey-fixture.mjs";

const SEED = 204219582;
const CAMP = { q: 0, r: 0 };
const FOREST = { q: 0, r: 1 };
const AT_BORDER = { q: 0, r: 3 };
const WASTELAND = { q: 0, r: 4 };
const DEAD_ZONE = { q: 1, r: -6 };

/** A journey that wanders, its character on the tile `at` of the world of `SEED`, which is revealed. */
function journeyOn(at, land) {
  assert.equal(
    journeyTile(SEED, at).land,
    land,
    "precondition: the world draws this land here",
  );
  const state = setOff(atCamp(tripProgram({}, always({ kind: "wander" }))));
  return withJourney(state, {
    seed: SEED,
    world: revealJourneyTile(newJourneyWorld(SEED), at),
    character: { ...state.journey.character, at },
  });
}

const drawingOf = (state) => sceneDrawing(journeyShown(state));

test("the scene of a journey takes the landscape of the map the land of the tile is shown as", () => {
  // decision: D-551 "A journey shows in the place of its scene what a map run shows there, the still picture being that of the kind of place of the land of the character's tile"
  // decision: D-1490 "On a journey the scene shows the landscape of the land the character stands in, each land with one landscape, one time of day and one weather"
  // decision: D-622 "A land of a journey takes the layout, the hour and the weather of the first map of its own kind of place, Las those of „Las”"
  for (const [at, land, mapId] of [
    [FOREST, "forest", "forest"],
    [WASTELAND, "wasteland", "wasteland"],
    [DEAD_ZONE, "deadZone", "deadZone"],
  ])
    assert.equal(sceneMapOf(journeyOn(at, land).journey), mapId, land);
});

test("the landscape changes in the minute in which the character steps over the border of two lands", () => {
  assert.equal(journeyTile(SEED, AT_BORDER).land, "forest", "precondition");
  assert.equal(journeyTile(SEED, WASTELAND).land, "wasteland", "precondition");
  const state = aboutToEnter(
    journeyOn(AT_BORDER, "forest"),
    SEED,
    AT_BORDER,
    WASTELAND,
  );
  assert.equal(sceneMapOf(state.journey), "forest", "precondition");
  const entered = advanceJourney(state, 1).state;
  assert.equal(sceneMapOf(entered.journey), "wasteland");
});

test("the scene of a journey shows the resources of the tile, no warmth and no gold while it goes on", () => {
  const drawing = drawingOf(journeyOn(FOREST, "forest"));
  assert.deepEqual(
    drawing.props.map((prop) => prop.resource),
    ["stick", "berry", "moss", "herb"],
  );
  assert.equal(drawing.standing, "going");
  assert.equal(drawing.warmth, 0);
  assert.equal(drawing.gold, 0);
  assert.deepEqual(drawing.fed, []);
  assert.equal(drawing.creature, null);
  assert.deepEqual(drawingOf(journeyOn(CAMP, "forest")).props, []);
});

test("the plaques of a discovery come out of the landscape of the land of the tile", () => {
  const state = withJourney(journeyOn(DEAD_ZONE, "deadZone"), {
    paused: true,
    discovery: {
      ...newUnderstanding(),
      actions: ["wander"],
      items: [],
      creatures: [],
      archetypes: [],
    },
  });
  const { moment } = drawingOf(state);
  assert.equal(moment.kind, "discovery");
  assert.equal(moment.plaques.length, 1);
  assert.deepEqual(
    moment.plaques[0].from,
    SCENE_LAYOUTS.deadZone1.plaques.right,
  );
});

test("a journey that came back to the camp ends the scene with the whole gold, as a solved map does", () => {
  const going = aboutToEnter(journeyOn(FOREST, "forest"), SEED, FOREST, CAMP);
  const { state, events } = advanceJourney(going, 1);
  assert.ok(state.journey.completion, "precondition: the journey came back");
  assert.equal(momentBegins("completed", events), true);
  assert.equal(endEffectBegins(events), true);
  const drawing = drawingOf(state);
  assert.equal(drawing.standing, "completed");
  assert.equal(drawing.moment.kind, "completion");
  assert.equal(drawing.gold, 1);
  assert.equal(drawing.warmth, 0);
});

test("a journey that ended in a death ends the scene as a death on a map", () => {
  const state = withJourney(journeyOn(WASTELAND, "wasteland"), {
    current: null,
    death: { minute: 7, cause: "cold" },
  });
  const drawing = drawingOf(state);
  assert.equal(drawing.standing, "dead");
  assert.deepEqual(drawing.moment, {
    kind: "death",
    key: "death:7",
    cold: true,
  });
  assert.equal(drawing.gold, 0);
});
