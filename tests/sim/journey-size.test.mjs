import assert from "node:assert/strict";
import { test } from "node:test";
import {
  journeyWorldMinute,
  newJourneyWorld,
  revealedTile,
  revealJourneyTile,
  saveJourneyWorld,
  takeJourneyPieces,
} from "../../dist/browser/sim/journey-world.js";

const JOURNEY_MINUTES = 1800;
const LIMIT = 16384;
const SEEDS = [1, 2654435761, 918273645];
const STEPS = [
  [1, 0],
  [0, 1],
  [-1, 1],
  [-1, 0],
  [0, -1],
  [1, -1],
];
// Each walk repeats its steps: the six straight directions, and a walk that steps in turn by -q and
// -r, so that both coordinates of its tiles carry a minus sign and soon three digits.
const WALKS = [
  ...STEPS.map((step) => [step]),
  [
    [-1, 0],
    [0, -1],
  ],
];

/**
 * The largest size in bytes of the saved form after any stop of a journey that walks on, stopping
 * every `stride` tiles of `step` minutes each.
 */
function largest(seed, walk, { stride, step, explore, around, gather }) {
  let world = newJourneyWorld(seed);
  let minute = 0;
  let size = 0;
  let at = { q: 0, r: 0 };
  let walked = 0;
  const pass = (count) => {
    for (let i = 0; i < count; i += 1)
      world = journeyWorldMinute(world, (minute += 1));
  };
  while (minute + stride * step + explore <= JOURNEY_MINUTES) {
    pass(stride * step);
    for (let i = 0; i < stride; i += 1) {
      const [dq, dr] = walk[walked++ % walk.length];
      at = { q: at.q + dq, r: at.r + dr };
    }
    pass(explore);
    world = revealJourneyTile(world, at);
    if (around)
      for (const [q, r] of STEPS)
        world = revealJourneyTile(world, { q: at.q + q, r: at.r + r });
    gather(revealedTile(world, at).resources, (id, pieces, took) => {
      world = takeJourneyPieces(world, at, id, pieces).world;
      pass(took);
    });
    size = Math.max(
      size,
      Buffer.byteLength(JSON.stringify(saveJourneyWorld(world))),
    );
  }
  return size;
}

const worstOf = (journey) =>
  Math.max(
    ...SEEDS.flatMap((seed) =>
      WALKS.map((walk) => largest(seed, walk, journey)),
    ),
  );

// Both worst cases: a step of 1 minute, an exploration of 7 minutes that reveals the six tiles
// around too, and three steps between stops, so that almost every revealed tile is new.
const WORST = { stride: 3, step: 1, explore: 7, around: true };

test("the saved world of a journey of 1800 minutes stays within 16 KB", (t) => {
  const exploring = worstOf({ ...WORST, gather: () => {} });
  const gathering = worstOf({
    ...WORST,
    // The whole stock of up to four resources, a minute for each.
    gather: (resources, take) => {
      for (const { id, stock } of resources.slice(0, 4)) take(id, stock, 1);
    },
  });
  const typical = worstOf({
    stride: 1,
    step: 5,
    explore: 20,
    around: false,
    gather: (resources, take) => {
      if (resources.length > 0) take(resources[0].id, 1, 10);
    },
  });
  t.diagnostic(
    `saved bytes: exploring ${exploring}, gathering ${gathering}, typical ${typical}`,
  );
  // Preconditions: the saved form holds the hundreds of tiles such a journey reveals.
  assert.ok(exploring > 4000 && gathering > 4000);
  assert.ok(exploring <= LIMIT, `exploring ${exploring}`);
  assert.ok(gathering <= LIMIT, `gathering ${gathering}`);
});
