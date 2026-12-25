// The counting of reference programs on maps, which the progression measurement and its refusals both
// read: a program counts on a map where the map is the one the program is written for or stands after
// it in the order of the rows of the game maps' data (D-438). It stands apart so that
// `balance/progression.mjs` and `balance/progression-refusals.mjs` share one definition and neither
// imports the other.

import { MAPS } from "../dist/browser/sim/data/maps.js";
import { REFERENCE_PROGRAM_MAPS } from "../tests/sim/reference-programs.mjs";

/**
 * Whether the reference program `programId` counts on `mapId` where the best program of the map is
 * chosen: where the map is the one the program is written for or stands after it in the order of the
 * rows of the game maps' data, a map an overlay adds standing after the game's own (D-438).
 */
export function countsOn(programId, mapId) {
  const order = Object.keys(MAPS);
  return (
    order.indexOf(mapId) >= order.indexOf(REFERENCE_PROGRAM_MAPS[programId])
  );
}

/** The programs of `programIds` that count on `mapId`, in their order. */
export function countingOn(mapId, programIds) {
  return programIds.filter((programId) => countsOn(programId, mapId));
}

/**
 * The programs of `programIds` that may stand in the row without the thing of a wall's comparison:
 * those other than the thing program and the ones `holderProgramIds` names as holding the thing too.
 */
export function programsWithoutThing(
  programIds,
  thingProgramId,
  holderProgramIds,
) {
  return programIds.filter(
    (id) => id !== thingProgramId && !holderProgramIds.includes(id),
  );
}

/** The maps that stand before `mapId` in `ladder`, an order of maps that names it, in that order. */
export function mapsBefore(ladder, mapId) {
  return ladder.slice(0, ladder.indexOf(mapId));
}
