// The passing of one landscape into another: what is seen of each at a time, and how the pictures are laid
// over one another to give it. Every time and share is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  landscapesAt,
  opacitiesOf,
  passageLeft,
  passageRead,
} from "../../dist/browser/view/scene-passage.js";

const reading = (map, standing, scene, moment = scene) => ({
  map,
  standing,
  times: { scene, moment },
});

/** The shares at the times by map, in thousandths. */
const seen = (passage, scene, moment = scene) =>
  Object.fromEntries(
    landscapesAt(passage, { scene, moment }).map(({ map, share }) => [
      map,
      Math.round(share * 1000),
    ]),
  );

/** The passage from the forest into the wasteland that starts at time 1000. */
const coming = () =>
  passageRead(
    passageRead(null, reading("forest", "going", 0)),
    reading("wasteland", "going", 1000),
  );

test("the first landscape stands at once", () => {
  const first = passageRead(null, reading("forest", "going", 0));
  assert.deepEqual(seen(first, 0), { forest: 1000 });
  assert.equal(passageLeft(first, { scene: 0, moment: 0 }), 0);
});

// Catches a passage that a further reading starts again or that goes by the number of readings.
test("a passage takes as long however often the game is read", () => {
  // decision: D-1490 "At a border one picture passes into the other over a second and a half, the same at every pace of the journey"
  let often = coming();
  for (let at = 1010; at <= 1750; at += 10)
    often = passageRead(often, reading("wasteland", "going", at));
  assert.deepEqual(seen(often, 1750), { forest: 500, wasteland: 500 });
  assert.deepEqual(seen(coming(), 1750), seen(often, 1750));
  assert.equal(passageLeft(often, { scene: 1750, moment: 1750 }), 750);
  assert.deepEqual(seen(often, 2500), { wasteland: 1000 });
});

test("a third land enters over the two that are seen, and the three make the whole picture", () => {
  const third = passageRead(coming(), reading("deadZone", "going", 1750));
  assert.deepEqual(seen(third, 1750), {
    forest: 500,
    wasteland: 500,
    deadZone: 0,
  });
  assert.deepEqual(seen(third, 2500), {
    forest: 250,
    wasteland: 250,
    deadZone: 500,
  });
  assert.deepEqual(seen(third, 3250), { deadZone: 1000 });
});

test("the pictures laid over one another end with the share of each", () => {
  const shares = [0.25, 0, 0.25, 0.5];
  const opacities = opacitiesOf(shares);
  // Each layer leaves of those below it what its opacity lets through.
  const left = opacities.map((opacity, index) =>
    opacities
      .slice(index + 1)
      .reduce((share, above) => share * (1 - (above ?? 0)), opacity ?? 0),
  );
  assert.deepEqual(left, shares);
  assert.equal(opacities[1], null);
  assert.equal(opacities[0], 1, "the lowest covers what stood before");
});
