import assert from "node:assert/strict";
import { test } from "node:test";
import {
  placeInFrame,
  placeInScene,
  viewRead,
  viewSeen,
} from "../../dist/browser/view/scene-closer-view.js";

// The closer view is 336 / 1.28 = 262.5 by 152 / 1.28 = 118.75 pixels, its top on line 33.25.
const USUAL = { x: 0, y: 0, width: 336, height: 152 };
const CLOSE_MIDDLE = { x: 36.75, y: 33.25, width: 262.5, height: 118.75 };
// Half way between the usual view and the closer one in the middle.
const HALF = { x: 18.375, y: 16.625, width: 299.25, height: 135.375 };

const near = (seen, expected) => {
  for (const [key, value] of Object.entries(expected))
    assert.ok(
      Math.abs(seen[key] - value) < 1e-9,
      `${key}: ${seen[key]} is not ${value}`,
    );
};

/** A reading with its scene time and its moment time; a middle of null means no fight under way. */
const reading = (middle, standing, scene, moment = scene) => ({
  middle,
  standing,
  times: { scene, moment },
});

const at = (view, scene, moment = scene) =>
  viewSeen(view, { scene, moment, reducedMotion: false });

/** A view that stands usual and starts to come closer at scene time 1000. */
const coming = () =>
  viewRead(
    viewRead(null, reading(null, "going", 0)),
    reading(168, "going", 1000),
  );

test("the closer view is 1/1.28 of the scene on its lower edge, round the middle of the sides and inside the scene", () => {
  // decision: D-349 "In a fight the camera of the scene comes closer, up to 1.28 times"
  // decision: D-835 "The lower edge of that part lies on the lower edge of the frame and its middle at the middle between the two sides of the fight, moved no farther than the edges of the frame allow."
  const cases = [
    ["in the middle", 168, 36.75],
    ["at the left edge", 40, 0],
    ["at the right edge", 300, 73.5],
  ];
  for (const [name, middle, x] of cases) {
    const seen = at(viewRead(null, reading(middle, "going", 0)), 0);
    near(seen, { ...CLOSE_MIDDLE, x });
    assert.equal(Math.round(seen.y + seen.height), 152, name);
  }
});

// Catches a move of another length, one that does not start and end slowly, and one that a further
// reading starts again.
test("a move takes 400 ms, starting and ending slowly, however often the game is read", () => {
  let view = coming();
  near(at(view, 1000), USUAL);
  near(at(view, 1100), { x: 5.7421875, width: 324.515625 });
  near(at(view, 1200), HALF);
  view = viewRead(view, reading(168, "going", 1200));
  near(at(view, 1300), { x: 31.0078125 });
  assert.ok(at(view, 1399).x < 36.75);
  near(at(view, 1400), CLOSE_MIDDLE);
  near(at(view, 9000), CLOSE_MIDDLE);
});

test("a move turned back half way goes from where it is, with no jump", () => {
  // decision: D-835 "Each of its moves begins from what is seen at that moment, so a fight that ends before the camera has come close makes no jump."
  const view = viewRead(coming(), reading(null, "going", 1200));
  near(at(view, 1200), HALF);
  near(at(view, 1300), { x: 15.50390625 });
  near(at(view, 1600), USUAL);
});

// Catches a move that runs on the clock of the moment while the player's pause holds the game.
test("a move stands in the player's pause and goes on after it", () => {
  let view = viewRead(coming(), reading(168, "paused", 1200));
  near(at(view, 1200, 8000), HALF);
  view = viewRead(view, reading(168, "going", 1200, 9000));
  near(at(view, 1200, 9000), HALF);
  near(at(view, 1400, 9200), CLOSE_MIDDLE);
});

test("at a stop in a fight the view goes back on the time of the moment, and comes closer again after it", () => {
  // decision: D-835 "The camera stands closer while a fight is under way and time goes on or the player's pause holds it, and at its usual distance otherwise"
  for (const standing of ["discovery", "dead", "completed"]) {
    const close = viewRead(null, reading(168, "going", 1000));
    const stopped = viewRead(close, reading(168, standing, 2000));
    near(at(stopped, 2000, 2000), CLOSE_MIDDLE);
    near(at(stopped, 2000, 2200), HALF);
    near(at(stopped, 2000, 2400), USUAL);
    const resumed = viewRead(stopped, reading(168, "going", 2000, 2200));
    near(at(resumed, 2000, 2200), HALF);
    near(at(resumed, 2400, 2600), CLOSE_MIDDLE);
  }
});

test("a return that „Wznów” finds under way goes on where no fight is under way", () => {
  const close = viewRead(null, reading(168, "going", 1000));
  const stopped = viewRead(close, reading(null, "discovery", 2000));
  const resumed = viewRead(stopped, reading(null, "going", 2000, 2200));
  near(at(resumed, 2000, 2200), HALF);
  near(at(resumed, 2200, 2400), USUAL);
});

test("the view is close at once after a load in a fight, in the pause too, and usual at a stop", () => {
  // decision: D-835 "After a load in a fight, or a return to the screen of the map run, it stands closer at once."
  for (const standing of ["going", "paused"])
    near(at(viewRead(null, reading(168, standing, 0)), 0), CLOSE_MIDDLE);
  near(at(viewRead(null, reading(168, "discovery", 0)), 0), USUAL);
  near(at(viewRead(null, reading(null, "going", 0)), 0), USUAL);
});

test("under reduced motion the view is the usual one", () => {
  // decision: D-349 "The frost and the badge over the head do not move with the camera, and under the system's setting for reduced motion the camera stays where it is."
  const view = viewRead(null, reading(168, "going", 0));
  near(viewSeen(view, { scene: 0, moment: 0, reducedMotion: true }), USUAL);
});

test("a place of the scene lies enlarged in the frame of the closer view, and back", () => {
  // decision: D-835 "The camera comes closer by showing a smaller part of the frame, enlarged to the whole picture"
  const right = { x: 73.5, y: 33.25, width: 262.5, height: 118.75 };
  near(placeInFrame({ x: 168, y: 136 }, right), { x: 120.96, y: 131.52 });
  near(placeInFrame({ x: 336, y: 152 }, right), { x: 336, y: 152 });
  near(placeInScene({ x: 120.96, y: 131.52 }, right), { x: 168, y: 136 });
  near(placeInFrame({ x: 168, y: 136 }, USUAL), { x: 168, y: 136 });
});
