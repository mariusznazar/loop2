// The best share of a map among several programs, found without counting to the end the programs that
// can no longer have it. The mode `progression` reads only this one number of the measurement of a map
// with the character of the map that opens it (D-448, `balance/progression.mjs`), so a program whose
// failures already leave it no way past the most solved so far changes nothing in the tables. The
// number is the most solved over all the seeds, so it is the same whatever order the seeds are counted
// in and however many are counted at once (invariant balance-instrument-threads).

import { solvedShareOf } from "./engine.mjs";

/** The seeds a program is counted on before the program to count next is chosen again. */
export const SEEDS_PER_STEP = 10;

/** The most of all the seeds, `total` of them, that `contender` can still solve. */
function reachOf(contender, total) {
  return total - (contender.counted - contender.solved);
}

/** The share of the counted seeds `contender` solved, by which its uncounted seeds are guessed. */
function rateOf(contender) {
  return contender.solved / contender.counted;
}

/** What `reachOf` is expected to give once the seeds already given to `contender` are counted. */
function expectedReachOf(contender, total) {
  const waiting = contender.given - contender.counted;
  return reachOf(contender, total) - waiting * (1 - rateOf(contender));
}

/** How many of all the seeds `contender` is expected to solve. */
function expectedSolvedOf(contender, total) {
  return contender.solved + rateOf(contender) * (total - contender.counted);
}

/**
 * The contender to count next, or undefined where none is worth counting now. First come those not
 * counted yet, each on its first seeds whatever the others gave, so that a program that cannot be run
 * at all still ends the measurement with its error; the rest waits until each has a first answer.
 * Then come those that can still solve more than the most solved so far, the furthest expected reach
 * first; of equals the one given the most seeds, which comes to its end the soonest. While counts are
 * `waiting`, one whose expected reach is below what some contender is expected to solve is left for
 * later, since the counts on their way will likely rule it out: without this a high `atOnce` counts
 * every program to its end before its failures are known. The guesses decide only the order and the
 * waiting, never the result.
 */
function nextOf(contenders, total, waiting) {
  if (total === 0) return undefined;
  const fresh = contenders.find((contender) => contender.given === 0);
  if (fresh !== undefined) return fresh;
  if (contenders.some((contender) => contender.counted === 0)) return undefined;
  const most = Math.max(...contenders.map((contender) => contender.solved));
  const likelyMost = Math.max(
    ...contenders.map((contender) => expectedSolvedOf(contender, total)),
  );
  return contenders
    .filter(
      (contender) =>
        contender.given < total &&
        reachOf(contender, total) > most &&
        (!waiting || expectedReachOf(contender, total) >= likelyMost),
    )
    .sort(
      (a, b) =>
        expectedReachOf(b, total) - expectedReachOf(a, total) ||
        b.given - a.given,
    )[0];
}

/**
 * The largest share of `seeds` that a program of `programIds` solves, in percent. `countSolved`, given a
 * program and some of the seeds, gives a promise of how many of them the program solves; at most `atOnce`
 * of its calls wait for their answer at the same time, each on at most `step` seeds.
 */
export async function bestShareOf({
  programIds,
  seeds,
  countSolved,
  atOnce = 1,
  step = SEEDS_PER_STEP,
}) {
  const contenders = programIds.map((programId) => ({
    programId,
    given: 0,
    counted: 0,
    solved: 0,
  }));
  const waiting = new Set();
  const count = async (contender) => {
    const part = seeds.slice(contender.given, contender.given + step);
    contender.given += part.length;
    const solved = await countSolved(contender.programId, part);
    contender.counted += part.length;
    contender.solved += solved;
  };
  for (;;) {
    while (waiting.size < atOnce) {
      const contender = nextOf(contenders, seeds.length, waiting.size > 0);
      if (contender === undefined) break;
      const counting = count(contender).then(() => waiting.delete(counting));
      waiting.add(counting);
    }
    if (waiting.size === 0) break;
    await Promise.race(waiting);
  }
  const most = Math.max(0, ...contenders.map((contender) => contender.solved));
  return solvedShareOf(most, seeds.length);
}
