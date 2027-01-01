// Where the frame of the world of a journey may stand (D-1595): the points that join the parts of the
// world, the place that still holds one of them and how far the frame may go, on made-up points.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  held,
  joiningPoints,
  reachFrom,
} from "../../dist/browser/view/journey-pan.js";

const HALF = { x: 150, y: 200 };
const at = (x, y) => ({ x, y });
const apart = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

/** Whether the frame gets from each of `stops` to each other by pans that each start where one ended. */
function allReached(stops) {
  const reached = [stops[0]];
  const left = new Set(stops.slice(1));
  for (const from of reached) {
    const reach = reachFrom(stops, from, from, HALF);
    for (const stop of left) {
      const within =
        stop.x >= reach.left &&
        stop.x <= reach.right &&
        stop.y >= reach.top &&
        stop.y <= reach.bottom;
      if (!within) continue;
      left.delete(stop);
      reached.push(stop);
    }
  }
  return left.size === 0;
}

// Catches a world in parts of which one cannot be panned to, the character's own tile among them.
test("the parts of a world that lie apart are joined, so the frame gets from each tile to each other", () => {
  const camp = [at(0, 0), at(40, 0)];
  const aside = [at(-900, 300), at(-900, 340)];
  const character = at(400, 1500);
  const tiles = [...camp, ...aside, character];
  assert.equal(allReached(tiles), false, "precondition: they lie apart");
  const stops = [...tiles, ...joiningPoints(tiles)];
  assert.ok(allReached(stops));
});

// Catches a join of two tiles over an empty place where other tiles lie between them.
test("tiles that lie beside each other get no point between, and each part is joined to the nearest", () => {
  assert.deepEqual(joiningPoints([at(0, 0)]), []);
  // An L: its two ends lie 566 px apart over an empty corner, each tile 40 px from the next.
  const bend = [
    ...Array.from({ length: 11 }, (_, i) => at(0, i * 40)),
    ...Array.from({ length: 10 }, (_, i) => at((i + 1) * 40, 400)),
  ];
  assert.deepEqual(joiningPoints(bend), []);
  const joining = joiningPoints([at(0, 0), at(1000, 0), at(1000, 400)]);
  assert.ok(joining.length > 0);
  for (const point of joining)
    assert.ok(point.y === 0 || point.x === 1000, `${point.x},${point.y}`);
});

// Catches a pan that loses every tile, in the corner of a world that is no rectangle too.
test("a place that holds no tile gives the nearest one that does, and a place that holds one stays", () => {
  const bend = [at(0, 0), at(0, 1000), at(1000, 1000)];
  assert.deepEqual(held(bend, at(140, 190), HALF), at(140, 190));
  const corner = held(bend, at(900, 100), HALF);
  assert.ok(
    bend.some(
      (tile) =>
        Math.abs(tile.x - corner.x) <= HALF.x &&
        Math.abs(tile.y - corner.y) <= HALF.y,
    ),
  );
  assert.ok(apart(corner, at(900, 100)) <= apart(at(900, 800), at(900, 100)));
});

// Catches a frame that goes on past the last tile of its way, where the finger is to scroll the page.
test("the frame goes each way to the last tile on that way and no further", () => {
  const bend = [at(0, 0), at(0, 500), at(0, 1000), at(1000, 1000)];
  // Up at the end of the bend nothing lies over the frame, though the world goes up at its other end.
  assert.deepEqual(reachFrom(bend, at(1000, 1000), at(1000, 1000), HALF), {
    left: 0,
    right: 1000,
    top: 1000,
    bottom: 1000,
  });
  assert.deepEqual(reachFrom(bend, at(0, 0), at(0, 0), HALF), {
    left: 0,
    right: 0,
    top: 0,
    bottom: 1000,
  });
});
