import assert from "node:assert/strict";
import { test } from "node:test";
import {
  wayToCamp,
  wayToResource,
} from "../../dist/browser/sim/journey-paths.js";
import { journeyTile } from "../../dist/browser/sim/journey-tiles.js";
import {
  newJourneyWorld,
  revealJourneyTile,
  takeJourneyPieces,
} from "../../dist/browser/sim/journey-world.js";

const CAMP = { q: 0, r: 0 };
const distance = (a, b) =>
  (Math.abs(a.q - b.q) +
    Math.abs(a.r - b.r) +
    Math.abs(a.q + a.r - b.q - b.r)) /
  2;

const holds = (seed, at, id) =>
  journeyTile(seed, at).resources.some((each) => each.id === id);

/** The places exactly `steps` from the camp, by row and then by column. */
function ring(steps) {
  const places = [];
  for (let r = -steps; r <= steps; r += 1)
    for (let q = -steps; q <= steps; q += 1)
      if (distance({ q, r }, CAMP) === steps) places.push({ q, r });
  return places;
}

function revealAll(seed, places) {
  return places.reduce(revealJourneyTile, newJourneyWorld(seed));
}

/** A seed with berries on at least two tiles this far from the camp, and those tiles in order. */
function twoWithBerries(steps) {
  for (let seed = 1; seed < 500; seed += 1) {
    const places = ring(steps).filter((at) => holds(seed, at, "berry"));
    if (places.length >= 2) return { seed, places };
  }
  throw new Error("no seed with two such tiles");
}

test("the way to the camp takes the fewest steps over tiles never revealed", () => {
  // decision: D-1166 "The distance between two tiles of a journey's world is the fewest steps between them, and a way on a journey leads over unrevealed tiles too."
  // 40 steps of 5 minutes, along one axis, so only one neighbour is nearer.
  assert.deepEqual(wayToCamp({ q: 40, r: 0 }), {
    tile: CAMP,
    minutes: 200,
    next: { q: 39, r: 0 },
  });
});

test("along a straight line the first step is the one nearer neighbour, on each of six sides", () => {
  for (const [q, r] of [
    [0, -1],
    [1, -1],
    [-1, 0],
    [1, 0],
    [-1, 1],
    [0, 1],
  ]) {
    // Four steps from the camp, so that this step alone leads nearer.
    const from = { q: -4 * q, r: -4 * r };
    assert.deepEqual(wayToCamp(from).next, { q: from.q + q, r: from.r + r });
  }
});

test("of two first steps to the camp the smaller row wins, then the smaller column", () => {
  // From 2, 1 the neighbours 2, 0 and 1, 1 are both nearer: the row decides.
  assert.deepEqual(wayToCamp({ q: 2, r: 1 }).next, { q: 2, r: 0 });
  // From -1, 3 the neighbours -1, 2 and 0, 2 are both nearer, in one row.
  assert.deepEqual(wayToCamp({ q: -1, r: 3 }).next, { q: -1, r: 2 });
  assert.equal(wayToCamp({ q: -1, r: 3 }).minutes, 15);
});

test("on the camp tile the way takes 0 minutes and steps nowhere", () => {
  assert.deepEqual(wayToCamp(CAMP), { tile: CAMP, minutes: 0, next: CAMP });
});

test("the way leads to the nearest revealed tile with a piece of the resource", () => {
  const seed = 3;
  const near = ring(3).find((at) => holds(seed, at, "stick"));
  const far = ring(6).find((at) => holds(seed, at, "stick"));
  // Nothing revealed but the camp: no goal, though sticks lie nearer.
  assert.equal(wayToResource(newJourneyWorld(seed), CAMP, "stick"), null);

  // Precondition: the farther tile would win a tie by its row, were the distances equal.
  assert.ok(far.r < near.r);
  const nearerFirst = revealAll(seed, [near, far]);
  assert.deepEqual(wayToResource(nearerFirst, CAMP, "stick").tile, near);

  const world = revealAll(seed, [far, near]);
  const way = wayToResource(world, CAMP, "stick");
  assert.deepEqual([way.tile, way.minutes], [near, 15]);
  assert.equal(distance(way.next, CAMP), 1);
  assert.equal(distance(way.next, near), 2);

  const emptied = takeJourneyPieces(world, near, "stick", 99).world;
  assert.deepEqual(wayToResource(emptied, CAMP, "stick").tile, far);
  const bare = takeJourneyPieces(emptied, far, "stick", 99).world;
  assert.equal(wayToResource(bare, CAMP, "stick"), null);
});

test("on a tile with the resource the way takes 0 minutes and steps nowhere", () => {
  const seed = 3;
  const at = ring(3).find((each) => holds(seed, each, "stick"));
  const way = wayToResource(revealAll(seed, [at]), at, "stick");
  assert.deepEqual(way, { tile: at, minutes: 0, next: at });
});

test("a tie of goals goes by row and column in any order of discovery", () => {
  for (const steps of [1, 2, 5]) {
    const { seed, places } = twoWithBerries(steps);
    for (const order of [places, [...places].reverse()]) {
      const way = wayToResource(revealAll(seed, order), CAMP, "berry");
      assert.deepEqual(way.tile, places[0]);
      assert.equal(way.minutes, steps * 5);
    }
  }
});

test("the first step to a resource takes the smaller row, then the smaller column", () => {
  const seed = 3;
  const goal = ring(6).find((at) => holds(seed, at, "stick"));
  // Two neighbours of `from` are nearer the goal: one in its row, one in the row below.
  const from = { q: goal.q - 2, r: goal.r - 1 };
  const way = wayToResource(revealAll(seed, [goal]), from, "stick");
  assert.deepEqual(way.next, { q: from.q + 1, r: from.r });
});
