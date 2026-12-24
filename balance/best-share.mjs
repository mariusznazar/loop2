// The contest of the programs of a map: which of them to count next, on which seeds, and which can no
// longer change what is read of the map, so that the rest of their seeds is left out. The mode
// `progression` (`balance/progression.mjs`) reads two things by it. Of the measurement of a map with the
// character of the map that opens it (D-448) it reads the best share alone, so there a program stops
// once it can solve no more than the most solved so far. Of the quick measurement of a map it reads the
// best program, so there a program stops only once the share it can still reach is below the best one's
// share: one that can draw may win on its minutes, and plays on (D-980). What is read is the same
// whatever order the seeds are counted in and however many are counted at once (invariant
// balance-instrument-threads). A contest takes in the results that are there already before it chooses
// anything, so one over the results of a finished contest asks for nothing.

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

/** Whether a program that can solve `reach` seeds of `total` can still raise a best share of `most` seeds. */
function canPass(reach, most) {
  return reach > most;
}

/**
 * Whether a program that can solve `reach` seeds of `total` can still have the share of one that solves
 * `most`. The rounded shares are compared, as where the best program is chosen: with more than 1000
 * seeds two numbers of solved seeds can be one share.
 */
function canMatch(reach, most, total) {
  return solvedShareOf(reach, total) >= solvedShareOf(most, total);
}

/** The contenders of `group` with seeds left to give that can still win in it by the rule of the contest. */
function openIn(group, { total, canStill }) {
  const most = Math.max(...group.map((contender) => contender.solved));
  return group.filter(
    (contender) =>
      contender.given < total &&
      canStill(reachOf(contender, total), most, total),
  );
}

/**
 * The contender to count next, or undefined where none is worth counting now. First comes the one named
 * `first` until all its seeds are given, since its result is the one most likely to rule the others
 * out. Then come those not counted yet, each on its first seeds whatever the others gave, so that a
 * program that cannot be run at all still ends the measurement with its error; the rest waits until
 * each has a first answer. Then come those that can still win in a group of theirs, the furthest
 * expected reach first; of equals the one given the most seeds, which comes to its end the soonest.
 * While counts are `waiting`, one whose expected reach is below what some contender of the group is
 * expected to solve is left for later, since the counts on their way will likely rule it out: without
 * this a high `atOnce` counts every program to its end before its failures are known. The guesses
 * decide only the order and the waiting, never the result.
 */
function nextOf(contest, waiting) {
  const { contenders, groups, first, total } = contest;
  if (total === 0) return undefined;
  if (groups.some((group) => openIn(group, contest).includes(first)))
    return first;
  const fresh = contenders.find((contender) => contender.given === 0);
  if (fresh !== undefined) return fresh;
  if (contenders.some((contender) => contender.counted === 0)) return undefined;
  const worth = groups.flatMap((group) => {
    const likelyMost = Math.max(
      ...group.map((contender) => expectedSolvedOf(contender, total)),
    );
    return openIn(group, contest).filter(
      (contender) =>
        !waiting || expectedReachOf(contender, total) >= likelyMost,
    );
  });
  return worth.sort(
    (a, b) =>
      expectedReachOf(b, total) - expectedReachOf(a, total) ||
      b.given - a.given,
  )[0];
}

/** A program at the start of a contest, with the results `held` of its seeds, undefined for one not there. */
function contenderOf(programId, seeds, held) {
  const missing = seeds.filter((_, index) => held[index] === undefined);
  const counted = seeds.length - missing.length;
  return {
    programId,
    missing,
    given: counted,
    counted,
    solved: held.filter((solved) => solved === true).length,
  };
}

/**
 * Plays the contest of `programIds` on `seeds` to its end by the rule `canStill` and gives its
 * contenders, each with the seeds it was `counted` on and those it `solved`. Each of `groups`, lists of
 * the programs, is a contest of its own over the same counts: a program plays while it can still win in
 * one of them, so one that stands alone in a group is counted on every seed. The other options are
 * those of `bestShareOf`.
 */
async function play({
  programIds,
  groups,
  canStill,
  first,
  seeds,
  heldBy = () => [],
  countSolved,
  atOnce = 1,
  step = SEEDS_PER_STEP,
}) {
  const contenders = programIds.map((programId) =>
    contenderOf(programId, seeds, heldBy(programId)),
  );
  const named = (programId) =>
    contenders.find((contender) => contender.programId === programId);
  const contest = {
    contenders,
    groups: groups.map((group) => group.map(named)),
    first: named(first),
    total: seeds.length,
    canStill,
  };
  const waiting = new Set();
  const count = async (contender) => {
    const part = contender.missing.splice(0, step);
    contender.given += part.length;
    const solved = await countSolved(contender.programId, part);
    contender.counted += part.length;
    contender.solved += solved;
  };
  for (;;) {
    while (waiting.size < atOnce) {
      const contender = nextOf(contest, waiting.size > 0);
      if (contender === undefined) break;
      const counting = count(contender).then(() => waiting.delete(counting));
      waiting.add(counting);
    }
    if (waiting.size === 0) break;
    await Promise.race(waiting);
  }
  return contenders;
}

/**
 * The largest share of `seeds` that a program of `programIds` solves, in percent. `countSolved`, given a
 * program and some of the seeds, gives a promise of how many of them the program solves; at most `atOnce`
 * of its calls wait for their answer at the same time, each on at most `step` seeds. `heldBy`, given a
 * program, says of each of the seeds whether the program solves it where that is known already, and
 * undefined where it is not; only the others are asked for. By default nothing is known.
 */
export async function bestShareOf({ programIds, ...options }) {
  const contenders = await play({
    ...options,
    programIds,
    groups: [programIds],
    canStill: canPass,
  });
  const most = Math.max(0, ...contenders.map((contender) => contender.solved));
  return solvedShareOf(most, options.seeds.length);
}

/**
 * The programs of `programIds`, in their order, that were counted on every one of `seeds`, once each
 * other one can no longer have the best share in any of `groups`, lists of the programs. So of each
 * group every program that has its best share is among them, and a program that stands alone in a group
 * is too; which others are depends on the order the answers came in, and none of those has a best share.
 * `first` names the program to count before the others, if any. The other options are those of
 * `bestShareOf`.
 */
export async function countedWhole({ programIds, groups, first, ...options }) {
  const contenders = await play({
    ...options,
    programIds,
    groups,
    first,
    canStill: canMatch,
  });
  return contenders
    .filter((contender) => contender.counted === options.seeds.length)
    .map((contender) => contender.programId);
}
