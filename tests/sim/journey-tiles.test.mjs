import assert from "node:assert/strict";
import { test } from "node:test";
import {
  drawnTile,
  journeyPatch,
  journeyStanding,
  journeyTile,
  tilesToCamp,
} from "../../dist/browser/sim/journey-tiles.js";

// The bounds of the lands, easier end first, written out by hand.
const TABLE = {
  forest: {
    temperature: [0, -9],
    resources: {
      stick: [
        [1, 0.5],
        [12, 8],
        [30, 40],
      ],
      berry: [
        [1, 0.4],
        [8, 6],
        [40, 50],
      ],
      moss: [
        [0.4, 0.3],
        [6, 6],
        [60, 60],
      ],
      fiber: [
        [0.4, 0.3],
        [6, 6],
        [60, 60],
      ],
      mushroom: [
        [0.4, 0.4],
        [6, 6],
        [60, 60],
      ],
      herb: [
        [0.4, 0.4],
        [6, 6],
        [60, 60],
      ],
    },
  },
  wasteland: {
    temperature: [-13, -22],
    resources: {
      berry: [
        [0.3, 0.3],
        [6, 6],
        [60, 60],
      ],
    },
  },
  deadZone: {
    temperature: [37, 37],
    resources: {
      stick: [
        [0.7, 0.7],
        [12, 12],
        [30, 30],
      ],
      berry: [
        [0.5, 0.5],
        [8, 8],
        [40, 40],
      ],
      moss: [
        [0.4, 0.4],
        [6, 6],
        [60, 60],
      ],
      fiber: [
        [0.4, 0.4],
        [6, 6],
        [60, 60],
      ],
    },
  },
};
const CAMP = { q: 0, r: 0 };
const SEEDS = Array.from({ length: 40 }, (_, i) => (i * 2654435761) >>> 0);

const distance = (a, b) =>
  (Math.abs(a.q - b.q) +
    Math.abs(a.r - b.r) +
    Math.abs(a.q + a.r - b.q - b.r)) /
  2;
const STEPS = [
  [1, 0],
  [0, 1],
  [-1, 1],
  [-1, 0],
  [0, -1],
  [1, -1],
];
const beside = (at) => STEPS.map(([q, r]) => ({ q: at.q + q, r: at.r + r }));

/** Every place at most `radius` steps from the camp. */
function disc(radius) {
  const places = [];
  for (let q = -radius; q <= radius; q += 1)
    for (let r = -radius; r <= radius; r += 1)
      if (distance({ q, r }, CAMP) <= radius) places.push({ q, r });
  return places;
}

/** The places exactly `steps` from the camp. */
const ring = (steps) =>
  disc(steps).filter((at) => distance(at, CAMP) === steps);

const patchName = ({ a, b }) => `${a},${b}`;

test("one seed gives one tile at one place in any order of discovery", () => {
  // invariant: journey-tiles
  const places = disc(12);
  for (const seed of SEEDS.slice(0, 5)) {
    const forward = places.map((at) => journeyTile(seed, at));
    // Another world in between, and the places asked from the last to the first.
    for (const at of places) journeyTile(seed + 1, at);
    const backward = [...places]
      .reverse()
      .map((at) => journeyTile(seed, at))
      .reverse();
    assert.deepEqual(backward, forward);
  }
  assert.notDeepEqual(
    places.map((at) => journeyTile(SEEDS[1], at)),
    places.map((at) => journeyTile(SEEDS[2], at)),
  );
});

test("a tile is made when it is asked for, at any distance from the camp", () => {
  // decision: D-1160 "The world of a journey is made of hexagonal tiles as a game map is, has no bounds and comes into being as the character goes, by rules the player can foresee and with chances of what lies there that change on the way."
  for (const at of [
    { q: 1_000_000, r: -3 },
    { q: -70_000, r: 900_000 },
  ]) {
    const tile = journeyTile(7, at);
    assert.ok(Object.hasOwn(TABLE, tile.land));
    assert.ok(Number.isInteger(tile.temperature));
    assert.deepEqual(journeyTile(7, at), tile);
  }
});

test("nothing lies on the camp tile, though sticks lie beside it", () => {
  // decision: D-1167 "Nothing to gather lies on the camp tile of a journey."
  let sticksBeside = 0;
  for (const seed of SEEDS) {
    const camp = journeyTile(seed, CAMP);
    assert.equal(camp.land, "forest");
    assert.deepEqual(camp.resources, []);
    sticksBeside += beside(CAMP).filter((at) =>
      journeyTile(seed, at).resources.some(({ id }) => id === "stick"),
    ).length;
  }
  assert.ok(sticksBeside > 0, "precondition: sticks beside a camp");
});

test("the land of the start lies within 3 steps of the camp", () => {
  // decision: D-1163 "Two touching tiles of different patches of a journey's world are always of different lands, and the camp lies in the middle of a patch of Las."
  // decision: D-1161 "The lands of a journey are Las, in which it starts, Pustkowie and Martwa strefa, and they alternate on the way."
  for (let seed = 0; seed < 300; seed += 1)
    for (const at of disc(3))
      assert.equal(journeyTile(seed, at).land, "forest", `seed ${seed}`);
});

test("two touching tiles of different patches are of different lands", () => {
  // decision: D-1161 "The lands of a journey are Las, in which it starts, Pustkowie and Martwa strefa, and they alternate on the way."
  // decision: D-1163 "Two touching tiles of different patches of a journey's world are always of different lands, and the camp lies in the middle of a patch of Las."
  const places = disc(30);
  let borders = 0;
  for (const seed of SEEDS) {
    for (const at of places) {
      const patch = patchName(journeyPatch(seed, at));
      const { land } = journeyTile(seed, at);
      for (const next of beside(at)) {
        if (patchName(journeyPatch(seed, next)) === patch) continue;
        borders += 1;
        assert.notEqual(
          journeyTile(seed, next).land,
          land,
          `seed ${seed} at ${at.q},${at.r} and ${next.q},${next.r}`,
        );
      }
    }
  }
  assert.ok(borders > 1000, "precondition: borders between patches");
});

test("a patch is about 8 tiles wide", () => {
  // A hexagon 8 tiles wide covers 64 tiles.
  const sizes = new Map();
  for (const seed of SEEDS.slice(0, 10))
    for (const at of disc(30)) {
      const patch = journeyPatch(seed, at);
      // The camp's patch and the six around it, which the disc holds whole.
      if (Math.max(...[patch.a, patch.b, -patch.a - patch.b].map(Math.abs)) > 1)
        continue;
      const key = `${seed}:${patchName(patch)}`;
      sizes.set(key, (sizes.get(key) ?? 0) + 1);
    }
  assert.equal(sizes.size, 10 * 7);
  const counts = [...sizes.values()];
  const mean = counts.reduce((sum, size) => sum + size, 0) / counts.length;
  assert.ok(mean > 58 && mean < 70, `mean size ${mean}`);
  assert.ok(
    counts.every((size) => size > 45 && size < 85),
    `sizes ${Math.min(...counts)} to ${Math.max(...counts)}`,
  );
});

test("in one direction from the camp different worlds have other lands and borders", () => {
  // decision: D-1169 "The patches of a journey's world are turned around the camp by an angle drawn from its seed, one of many more than the six that turn their lattice onto itself, so that the lands lie elsewhere from one world to another."
  // 14 steps along the first axis: the camp's own land stands 8√3, about 14, tiles from the camp, in
  // other directions than this one when the patches are not turned.
  const at = { q: 14, r: 0 };
  const lands = SEEDS.map((seed) => journeyTile(seed, at).land);
  assert.deepEqual([...new Set(lands)].sort(), [
    "deadZone",
    "forest",
    "wasteland",
  ]);
  // The directions from the camp in which a border crosses the ring 8 steps out, where the camp's
  // neighbouring patches stand: with the patches not turned they are near the same six in every world.
  const around = ring(8);
  const onBorder = new Set();
  for (const seed of SEEDS)
    for (const at of around) {
      const patch = patchName(journeyPatch(seed, at));
      for (const next of beside(at))
        if (
          distance(next, CAMP) === 8 &&
          patchName(journeyPatch(seed, next)) !== patch
        )
          onBorder.add(patchName({ a: at.q, b: at.r }));
    }
  assert.ok(
    onBorder.size > 40,
    `borders at ${onBorder.size} of ${around.length} places`,
  );
});

test("the shape of the patches and the side of the other lands depend on the seed", () => {
  const places = disc(16);
  const shapes = new Set(
    SEEDS.map((seed) =>
      places.map((at) => patchName(journeyPatch(seed, at))).join(";"),
    ),
  );
  assert.ok(shapes.size > 30, `only ${shapes.size} shapes`);
  // The middle of a patch beside the camp's one, 8 tiles along the first axis.
  const sides = new Set(
    SEEDS.map((seed) => journeyTile(seed, { q: 8, r: 0 }).land),
  );
  assert.deepEqual([...sides].sort(), ["deadZone", "wasteland"]);
});

/** Whether some line of tiles leaves a patch and comes back to it, looked for along the three axes. */
function comesBack(seed, places) {
  const names = new Map(
    places.map((at) => [`${at.q},${at.r}`, patchName(journeyPatch(seed, at))]),
  );
  return STEPS.slice(0, 3).some(([dq, dr]) =>
    places.some(({ q, r }) => {
      const first = names.get(`${q},${r}`);
      let left = false;
      for (let step = 1; ; step += 1) {
        const name = names.get(`${q + dq * step},${r + dr * step}`);
        if (name === undefined) return false;
        if (name !== first) left = true;
        else if (left) return true;
      }
    }),
  );
}

test("the borders of the patches are irregular", () => {
  // A straight line crosses a regular hexagon once, so only a strayed border lets it come back.
  const places = disc(16);
  const irregular = SEEDS.filter((seed) => comesBack(seed, places)).length;
  assert.ok(irregular > 5, `irregular in ${irregular} worlds`);
});

/**
 * The two ends of what a number at this distance may be: the half of the bounds that moves evenly from
 * the easier one at the camp to the harder one at 40 tiles and beyond.
 */
function half([easy, hard], steps) {
  const from = Math.min(steps / 40, 1) / 2;
  const ends = [from, from + 0.5].map((part) => easy + (hard - easy) * part);
  return [Math.min(...ends), Math.max(...ends)];
}

test("each number is drawn from the half of the bounds that the distance gives", () => {
  // decision: D-1160 "The world of a journey is made of hexagonal tiles as a game map is, has no bounds and comes into being as the character goes, by rules the player can foresee and with chances of what lies there that change on the way."
  // decision: D-1161 "A tile of a journey draws its numbers within the bounds of its land, and the numbers of each game map of a land keep within them, so a change of the land holds for the maps and the journeys alike."
  // decision: D-1165 "A tile of a journey draws each of its numbers from a half of the bounds of its land that moves evenly with the distance from the camp, from the easier half at the camp to the harder half at 40 tiles and beyond, and no number ever leaves the bounds."
  // decision: D-1162 "The farther from the camp, the nearer to the hard end of the bounds of its land the numbers of a tile are drawn, while the rules of the land stay the same."
  const seen = new Set();
  for (const steps of [1, 10, 20, 30, 40, 60]) {
    for (const seed of SEEDS) {
      for (const at of ring(steps)) {
        const tile = drawnTile(seed, at);
        const bounds = TABLE[tile.land];
        seen.add(tile.land);
        const check = (value, pair, whole, what) => {
          let [low, high] = half(pair, steps);
          if (whole) [low, high] = [Math.round(low), Math.round(high)];
          assert.ok(
            value >= low - 1e-9 && value <= high + 1e-9,
            `${tile.land} ${what} ${value} at ${steps}: ${low}..${high}`,
          );
          if (whole) assert.ok(Number.isInteger(value), `${what} ${value}`);
        };
        check(tile.temperature, bounds.temperature, true, "temperature");
        assert.deepEqual(
          tile.resources.map(({ id }) => id),
          Object.keys(bounds.resources),
        );
        for (const resource of tile.resources) {
          const [chance, stock, minutes] = bounds.resources[resource.id];
          check(resource.chance, chance, false, `${resource.id} chance`);
          check(resource.stock, stock, true, `${resource.id} stock`);
          check(resource.renewMinutes, minutes, true, `${resource.id} minutes`);
        }
      }
    }
  }
  assert.equal(seen.size, 3);
});

test("the numbers spread over their half, each on its own draw", () => {
  // Far from the camp the forest draws the harder half: -4.5 to -9 degrees, chances of sticks 0.75 to
  // 0.5 and of berries 0.7 to 0.4.
  const drawn = SEEDS.flatMap((seed) =>
    ring(60).map((at) => drawnTile(seed, at)),
  ).filter(({ land }) => land === "forest");
  const temperatures = new Set(drawn.map(({ temperature }) => temperature));
  assert.deepEqual(
    [...temperatures].sort((a, b) => a - b),
    [-9, -8, -7, -6, -5],
  );
  const stick = drawn.map(
    ({ resources }) => (resources[0].chance - 0.5) / 0.25,
  );
  const berry = drawn.map(({ resources }) => (resources[1].chance - 0.4) / 0.3);
  for (const parts of [stick, berry]) {
    assert.ok(Math.min(...parts) < 0.05 && Math.max(...parts) > 0.95);
    const mean = parts.reduce((sum, part) => sum + part, 0) / parts.length;
    assert.ok(mean > 0.46 && mean < 0.54, `mean ${mean}`);
  }
  assert.ok(
    stick.some((part, i) => Math.abs(part - berry[i]) > 0.5),
    "the two chances follow one draw",
  );
});

test("a resource lies on a tile as often as its drawn chance, and renews there", () => {
  // decision: D-1164 "A game map of a land keeps within the bounds of the land in the numbers it gives alone, so a resource that does not renew on a map is allowed there, while on a journey every resource renews."
  let expected = 0;
  let lying = 0;
  for (const seed of SEEDS) {
    for (const at of ring(30)) {
      const drawn = drawnTile(seed, at);
      const tile = journeyTile(seed, at);
      expected += drawn.resources.reduce((sum, { chance }) => sum + chance, 0);
      lying += tile.resources.length;
      assert.deepEqual(
        tile.resources,
        drawn.resources
          .filter(({ lies }) => lies)
          .map(({ id, stock, renewMinutes }) => ({ id, stock, renewMinutes })),
      );
      assert.equal(tile.temperature, drawn.temperature);
      assert.ok(tile.resources.every((each) => each.renewMinutes > 0));
    }
  }
  assert.ok(
    Math.abs(lying - expected) < expected * 0.03,
    `${lying} lie where ${expected} are expected`,
  );
});

test("a character of a journey stands in the land of its tile, so many tiles from the camp", () => {
  const standing = (seed, at) =>
    journeyStanding({ world: { seed }, character: { at } });

  assert.equal(standing(1, { q: 0, r: 0 }).land, "forest");
  assert.equal(standing(1, { q: 0, r: 0 }).tilesToCamp, 0);
  // Two steps west and one north is three steps in the hex grid.
  assert.equal(standing(1, { q: -2, r: -1 }).tilesToCamp, 3);
  // Opposite signs: the two parts of the way share steps.
  assert.equal(standing(1, { q: 3, r: -3 }).tilesToCamp, 3);
  // In the world of seed 1 a tile of the dead zone, whose temperature is 37 everywhere.
  assert.deepEqual(standing(1, { q: -14, r: -13 }), {
    land: "deadZone",
    temperature: 37,
    tilesToCamp: 27,
  });
  assert.equal(tilesToCamp({ q: -14, r: -13 }), 27);
});
