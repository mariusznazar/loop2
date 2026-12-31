import assert from "node:assert/strict";
import { test } from "node:test";
import {
  wayToCamp,
  wayToCampfire,
  wayToResources,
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
  assert.equal(wayToResources(newJourneyWorld(seed), CAMP, ["stick"]), null);

  // Precondition: the farther tile would win a tie by its row, were the distances equal.
  assert.ok(far.r < near.r);
  const nearerFirst = revealAll(seed, [near, far]);
  assert.deepEqual(wayToResources(nearerFirst, CAMP, ["stick"]).tile, near);

  const world = revealAll(seed, [far, near]);
  const way = wayToResources(world, CAMP, ["stick"]);
  assert.deepEqual([way.tile, way.minutes], [near, 15]);
  assert.equal(distance(way.next, CAMP), 1);
  assert.equal(distance(way.next, near), 2);

  const emptied = takeJourneyPieces(world, near, "stick", 99).world;
  assert.deepEqual(wayToResources(emptied, CAMP, ["stick"]).tile, far);
  const bare = takeJourneyPieces(emptied, far, "stick", 99).world;
  assert.equal(wayToResources(bare, CAMP, ["stick"]), null);
});

test("on a tile with the resource the way takes 0 minutes and steps nowhere", () => {
  const seed = 3;
  const at = ring(3).find((each) => holds(seed, each, "stick"));
  const way = wayToResources(revealAll(seed, [at]), at, ["stick"]);
  assert.deepEqual(way, { tile: at, minutes: 0, next: at });
});

test("a tie of goals goes by row and column in any order of discovery", () => {
  for (const steps of [1, 2, 5]) {
    const { seed, places } = twoWithBerries(steps);
    for (const order of [places, [...places].reverse()]) {
      const way = wayToResources(revealAll(seed, order), CAMP, ["berry"]);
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
  const way = wayToResources(revealAll(seed, [goal]), from, ["stick"]);
  assert.deepEqual(way.next, { q: from.q + 1, r: from.r });
});

/** The tiles of the way to the nearest berry, each next step asked anew from the tile reached. */
function wayWalked(world, from) {
  const way = [from];
  for (;;) {
    const { next, minutes } = wayToResources(world, way.at(-1), ["berry"]);
    if (minutes === 0) return way;
    way.push(next);
  }
}

/** A seed whose tile `at` holds berries. */
const seedWithBerries = (...places) => {
  for (let seed = 1; ; seed += 1)
    if (places.every((at) => holds(seed, at, "berry"))) return seed;
};

test("the way for a thing passes the camp by where a way as short does so", () => {
  // decision: D-1166 "The way of „Idź” and of „Idź — ognisko” on a journey passes the tile of the camp by over its whole length where a way as short does so, and where every shortest way leads through the camp, the character enters it and the journey ends."
  // From (-1, 2) to (1, -2), 4 steps: the first steps by rows and columns lead over (0, 0).
  const from = { q: -1, r: 2 };
  const goal = { q: 1, r: -2 };
  const world = revealAll(seedWithBerries(goal), [goal]);
  const way = wayWalked(world, from);
  assert.equal(distance(from, goal), 4);
  assert.equal(way.length, 5, "no step longer");
  assert.ok(way.every((at) => distance(at, CAMP) > 0));

  // The first step decides: from (1, 1) to (-2, 0) the step by rows and columns is onto (1, 0), from
  // which the only shortest way leads through the camp.
  const west = { q: -2, r: 0 };
  const lit = revealAll(seedWithBerries(west), [west]);
  const turned = wayWalked(lit, { q: 1, r: 1 });
  assert.deepEqual(turned[1], { q: 0, r: 1 });
  assert.equal(turned.length, 5);
  assert.ok(turned.every((at) => distance(at, CAMP) > 0));
});

test("where every shortest way leads through the camp, the way enters it", () => {
  const goal = { q: 0, r: -2 };
  const world = revealAll(seedWithBerries(goal), [goal]);
  const from = { q: 0, r: 1 };
  assert.deepEqual(wayToResources(world, from, ["berry"]).next, CAMP);
  assert.equal(wayWalked(world, from).length, 4);
});

/** Which of two equally near tiles with berries the way from `from` leads to, whichever was found first. */
function tieWonBy(from, one, other) {
  assert.equal(distance(from, one), distance(from, other), "precondition");
  const seed = seedWithBerries(one, other);
  const won = [
    [one, other],
    [other, one],
  ].map((order) => {
    const { tile } = wayToResources(revealAll(seed, order), from, ["berry"]);
    return order.find((at) => distance(at, tile) === 0);
  });
  assert.equal(won[0], won[1]);
  return won[0];
}

test("of equally near goals the way leads to the one reached without entering the camp, then by row and column", () => {
  // decision: D-1166 "Of equally near goals the character takes the one it can reach without entering the camp, and only then the one of the smaller row and, in one row, of the smaller column."
  const through = { q: 0, r: -1 };
  const lower = { q: 2, r: 1 };
  const upper = { q: 2, r: 0 };
  const from = { q: 0, r: 1 };
  const berries = [through, lower, upper];
  assert.deepEqual(
    berries.map((at) => distance(from, at)),
    [2, 2, 2],
  );
  const seed = seedWithBerries(...berries);
  for (const order of [berries, [...berries].reverse()]) {
    const { tile, next } = wayToResources(revealAll(seed, order), from, [
      "berry",
    ]);
    assert.deepEqual(tile, upper, "the smaller row of the two others");
    assert.ok(distance(next, CAMP) > 0);
  }
});

test("a goal straight through the camp loses a tie in each of the three directions of a line", () => {
  // decision: D-1166 "Of equally near goals the character takes the one it can reach without entering the camp, and only then the one of the smaller row and, in one row, of the smaller column."
  for (const { from, through, past } of [
    {
      from: { q: 0, r: 1 },
      through: { q: 0, r: -1 },
      past: { q: 2, r: 0 },
    },
    {
      from: { q: 1, r: 0 },
      through: { q: -1, r: 0 },
      past: { q: -1, r: 1 },
    },
    {
      from: { q: -1, r: 1 },
      through: { q: 1, r: -1 },
      past: { q: 1, r: 0 },
    },
  ]) {
    assert.ok(through.r < past.r, "precondition: the row alone would pick it");
    assert.equal(tieWonBy(from, through, past), past);
  }
});

test("a goal on a line with the camp that the way reaches without it wins a tie by its row", () => {
  // Short of the camp on the way to it, and beyond the character on the far side from it.
  const beyond = { q: 2, r: 2 };
  const short = { q: 0, r: 1 };
  assert.equal(tieWonBy({ q: 0, r: 3 }, short, beyond), short);
  const far = { q: 0, r: -3 };
  assert.equal(tieWonBy({ q: 0, r: -1 }, far, { q: 2, r: -2 }), far);
});

test("a campfire on the camp tile loses a tie with another", () => {
  const other = { q: 1, r: 3 };
  const fires = [{ at: CAMP }, { at: other }];
  assert.deepEqual(wayToCampfire({ q: 1, r: 1 }, fires).tile, other);
});

test("the way to a campfire passes the camp by as well, and one on the camp tile is reached", () => {
  const from = { q: -1, r: 2 };
  const fire = { at: { q: 1, r: -2 } };
  assert.equal(wayToCampfire(from, []), null);
  let at = from;
  for (let step = 0; step < 4; step += 1) {
    at = wayToCampfire(at, [fire]).next;
    assert.ok(distance(at, CAMP) > 0);
  }
  assert.deepEqual(at, fire.at);
  assert.deepEqual(wayToCampfire({ q: 1, r: 0 }, [fire, { at: CAMP }]), {
    tile: CAMP,
    minutes: 5,
    next: CAMP,
  });
});

test("the way for several things leads to the nearest tile that holds a piece of each", () => {
  // decision: D-1230 "„Idź” takes one to three things and leads to the nearest known tile, by game minutes of walking, on which at least one piece of each of them lies."
  const seed = 3;
  const both = (at) => holds(seed, at, "stick") && holds(seed, at, "berry");
  const stick = ring(2).find((at) => holds(seed, at, "stick") && !both(at));
  const near = ring(4).find(both);
  const far = ring(6).find(both);
  const world = revealAll(seed, [far, near, ...(stick ? [stick] : [])]);
  const things = ["stick", "berry"];
  assert.deepEqual(wayToResources(world, CAMP, things).tile, near);
  const emptied = takeJourneyPieces(world, near, "berry", 99).world;
  assert.deepEqual(wayToResources(emptied, CAMP, things).tile, far);
});
