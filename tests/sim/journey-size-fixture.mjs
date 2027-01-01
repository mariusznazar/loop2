// Journeys walked by rule, to measure how large the saved world of a journey grows: shared by the test of
// the saved world and by that of the whole save.
import {
  journeyWorldMinute,
  newJourneyWorld,
  revealedTile,
  revealJourneyTile,
  saveJourneyWorld,
  takeJourneyPieces,
} from "../../dist/browser/sim/journey-world.js";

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

const bytesOf = (value) => Buffer.byteLength(JSON.stringify(value));

/**
 * The largest saved form, with its size in bytes, after any stop of a journey of `minutes` minutes that
 * walks on, stopping every `stride` tiles of `step` minutes each.
 */
function largest(seed, walk, journey, minutes) {
  const { stride, step, explore, around, gather } = journey;
  let world = newJourneyWorld(seed);
  let minute = 0;
  let most = { size: 0, world: null };
  let at = { q: 0, r: 0 };
  let walked = 0;
  const pass = (count) => {
    for (let i = 0; i < count; i += 1)
      world = journeyWorldMinute(world, (minute += 1));
  };
  while (minute + stride * step + explore <= minutes) {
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
    const saved = saveJourneyWorld(world);
    const size = bytesOf(saved);
    if (size > most.size) most = { size, world: saved };
  }
  return most;
}

/** The largest saved world, with its size, of `journey` over every seed and every walk. */
export const worstOf = (journey, minutes) =>
  SEEDS.flatMap((seed) =>
    WALKS.map((walk) => largest(seed, walk, journey, minutes)),
  ).reduce((most, each) => (each.size > most.size ? each : most));

/**
 * A step of 1 minute, an exploration of 7 minutes that reveals the six tiles around too, and three steps
 * between stops, so that almost every revealed tile is new.
 */
const WORST = { stride: 3, step: 1, explore: 7, around: true };

/**
 * The worst journey that gathers nothing, and the one that takes the whole stock of up to four resources,
 * a minute for each.
 */
export const EXPLORING = { ...WORST, gather: () => {} };
export const GATHERING = {
  ...WORST,
  gather: (resources, take) => {
    for (const { id, stock } of resources.slice(0, 4)) take(id, stock, 1);
  },
};
/** A journey that explores each tile it steps on and gathers one piece there. */
export const TYPICAL = {
  stride: 1,
  step: 5,
  explore: 20,
  around: false,
  gather: (resources, take) => {
    if (resources.length > 0) take(resources[0].id, 1, 10);
  },
};
