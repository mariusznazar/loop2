// The furnace on the running scene: where the drawing holds it, which of its two frames shows, where it
// lies among the figures and which light it casts. No map holds a furnace yet, so each case puts one in
// the map run. Every place, file and frame is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { Scene } from "three";
import { sceneDrawing } from "../../dist/browser/view/scene-picture.js";
import { addLight } from "../../dist/browser/view/stage-light.js";
import {
  characterOf,
  image,
  sceneOf,
  sent,
  withRun,
} from "./scene-timeline-fixture.mjs";

/** The sent state with a furnace on the character's tile, its minutes of burning and of embers as given. */
function atFurnace(minutesLeft, emberMinutesLeft = 0, patch = {}) {
  const state = sent();
  const furnace = {
    at: state.run.character.at,
    minutesLeft,
    emberMinutesLeft,
  };
  return withRun(state, { furnace, ...patch });
}

/** A burning campfire on the character's tile. */
const campfire = () => [{ at: sent().run.character.at, minutesLeft: 42 }];

const DRAWN = {
  href: "/sprites/furnace.png",
  width: 34,
  height: 36,
  frames: 2,
  x: 283,
  y: 132,
};

const furnaceIn = (shown) =>
  shown.things.find(
    (thing) => !("layers" in thing) && image(thing)[0] === "furnace.png",
  );

test("the drawing of a run on the furnace's tile holds the furnace, cold and burning, beside a campfire there", () => {
  const cold = sceneDrawing(atFurnace(0, 0, { campfires: campfire() }));
  assert.deepEqual(cold.furnace, { ...DRAWN, burning: false });
  assert.equal(cold.fire.burning, true);
  const lit = sceneDrawing(atFurnace(1, 0, { campfires: campfire() }));
  assert.deepEqual(lit.furnace, { ...DRAWN, burning: true });
});

test("the drawing of a run on another tile than the furnace's holds no furnace", () => {
  // decision: D-316 "The scene shows the furnace of the map only while the character stands on its tile"
  const elsewhere = withRun(sent(), {
    furnace: { at: { q: 99, r: 99 }, minutesLeft: 5, emberMinutesLeft: 0 },
  });
  assert.equal(sceneDrawing(elsewhere).furnace, null);
  assert.equal(sceneDrawing(sent()).furnace, null);
  assert.equal(furnaceIn(sceneOf(elsewhere).at(0)), undefined);
});

test("the scene shows the burning frame while the furnace has minutes left and the cold one otherwise, embers included", () => {
  // decision: D-316 "The scene shows the furnace of the map only while the character stands on its tile, at a place of its own, so that a campfire may stand there with it: in its burning picture while it has minutes of burning left, and in its cold one otherwise, embers included."
  const frameOf = (state) => furnaceIn(sceneOf(state).at(1000)).frame;
  assert.equal(frameOf(atFurnace(1)), 1);
  assert.equal(frameOf(atFurnace(0)), 0);
  assert.equal(frameOf(atFurnace(0, 30)), 0);
});

test("the furnace lies behind the figures, at its own place", () => {
  const shown = sceneOf(atFurnace(5)).at(0);
  const furnace = furnaceIn(shown);
  assert.equal(furnace.x, 283);
  assert.equal(furnace.y, 132);
  assert.equal(furnace.grey, false);
  assert.ok(
    shown.things.indexOf(furnace) < shown.things.indexOf(characterOf(shown)),
  );
});

/** The look as far as the light reads it. */
const LOOK = {
  sky: "#102030",
  daylightAbove: { colour: "#ffffff", strength: 1 },
  daylightSide: { colour: "#ffffff", strength: 1 },
  shadowStrength: 0.5,
  firelight: { colour: "#ff8800", strength: 1, smallShare: 0.5 },
  fogStrength: 0.5,
};

const BARE = {
  layout: { strips: [], marks: [], things: [], walls: [] },
};

/** The point lights the stage holds after showing the state, those that shine and all of them. */
function lightsOf(state) {
  const scene = new Scene();
  const light = addLight(scene, { look: LOOK, landscape: BARE });
  light.show(sceneOf(state).at(0));
  const all = [];
  scene.traverse((object) => {
    if (object.isPointLight) all.push(object);
  });
  return { all, shining: all.filter(({ intensity }) => intensity > 0) };
}

test("a burning furnace casts a light of its own beside the campfire's, and a cold one none", () => {
  // decision: D-316 "A burning furnace casts a light of its own."
  const both = lightsOf(atFurnace(5, 0, { campfires: campfire() }));
  assert.equal(both.shining.length, 2);
  const [first, second] = both.shining.map(({ position }) => position.x);
  assert.notEqual(first, second);

  const furnaceAlone = lightsOf(atFurnace(5));
  assert.equal(furnaceAlone.shining.length, 1);

  const cold = lightsOf(atFurnace(0, 30));
  assert.equal(cold.shining.length, 0);
  // The light stands in the scene at no strength, so that no shader compiles anew when it is lit.
  assert.equal(cold.all.length, both.all.length);
});
