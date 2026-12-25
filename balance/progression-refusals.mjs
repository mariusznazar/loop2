// The refusals of the progression measurement (`balance/progression.mjs`): each one stops a measurement
// before any map run, when its order of the maps, its named programs or its reference programs cannot
// give the measurement a map to count on. They stand apart from the measurement, which imports them,
// and the definitions they read stand in `balance/counted-programs.mjs`.

import { MAPS } from "../dist/browser/sim/data/maps.js";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_MAPS,
} from "../tests/sim/reference-programs.mjs";
import { archetypeOf } from "./engine.mjs";
import {
  archetypeOfProgram,
  charactersOf,
  countingOn,
  mapsBefore,
  programsWithoutThing,
} from "./counted-programs.mjs";

/**
 * Refuses an order of the maps, `ladder`, that names a map the game's data lacks, that leaves out a map
 * of `mapIds`, the maps to be measured, or that does not place the map that opens one of them before it,
 * since that map is compared with the character built for its opener (D-448).
 */
export function checkLadder(ladder, mapIds) {
  for (const mapId of ladder)
    if (!Object.hasOwn(MAPS, mapId))
      throw new Error(`progression: no map ${mapId}`);
  for (const mapId of mapIds) {
    if (!ladder.includes(mapId))
      throw new Error(
        `progression: the order of the maps does not name ${mapId}`,
      );
    const opener = MAPS[mapId].opensAfter;
    if (opener !== undefined && !mapsBefore(ladder, mapId).includes(opener))
      throw new Error(
        `progression: the order of the maps does not place ${opener}, which opens ${mapId}, before ${mapId}`,
      );
  }
}

/** Refuses a program, named as `role`, that is no reference program or is not among `programIds`. */
function checkNamedProgram(programId, role, programIds) {
  if (!Object.hasOwn(REFERENCE_PROGRAMS, programId))
    throw new Error(`progression: no reference program ${programId}`);
  if (!programIds.includes(programId))
    throw new Error(
      `progression: ${role} ${programId} is not among the programs measured`,
    );
}

/**
 * Refuses a thing program that is no reference program or is not among `programIds`; programs named as
 * holding the thing without a thing program; one of them that is no reference program, is not among
 * `programIds` or is the thing program; and a thing program with them that leaves no program of
 * `programIds` for the row without the thing.
 */
export function checkThingProgram(
  thingProgramId,
  holderProgramIds,
  programIds,
) {
  if (thingProgramId === undefined) {
    if (holderProgramIds.length > 0)
      throw new Error(
        "progression: programs are named as holding the thing without a thing program",
      );
    return;
  }
  checkNamedProgram(thingProgramId, "the thing program", programIds);
  for (const holder of holderProgramIds) {
    checkNamedProgram(holder, "the holder of the thing", programIds);
    if (holder === thingProgramId)
      throw new Error(
        `progression: ${holder} is the thing program, so it is not named as holding the thing too`,
      );
  }
  const rest = programsWithoutThing(
    programIds,
    thingProgramId,
    holderProgramIds,
  );
  if (rest.length === 0) {
    const named =
      holderProgramIds.length === 0 ? "" : " and those named as holding it";
    throw new Error(
      `progression: no program besides the thing program ${thingProgramId}${named} to compare it with`,
    );
  }
}

/**
 * The first map that a measurement could choose no best program on, with the archetype it is measured
 * with, or null: a map measured — one of `mapIds`, a map that opens one of them or a map either takes
 * from — on which no program of `programIds` counts for that archetype, with `wall` false; and, where
 * `others` is given, the programs left for a wall's row without the thing, a map of `mapIds` on which
 * none of them counts, with `wall` true (D-438, D-468).
 */
export function uncountedMap({ mapIds, ladder, programIds, others }) {
  const { needed } = charactersOf({ ladder, programIds });
  const lacks = (programs) => (each) =>
    countingOn(each.mapId, programs, each.archetype).length === 0;
  const measured = needed(mapIds).find(lacks(programIds));
  if (measured !== undefined) return { ...measured, wall: false };
  if (others === undefined) return null;
  const wall = mapIds
    .map((mapId) => ({ mapId, archetype: archetypeOf(mapId) }))
    .find(lacks(others));
  return wall === undefined ? null : { ...wall, wall: true };
}

/**
 * The first wall of `mapIds` measured with another archetype than the one the thing program is written
 * for, with that archetype, or undefined: the program counts for no character of it (D-427).
 */
export function wallOfAnother(mapIds, thingProgramId) {
  return mapIds
    .map((mapId) => ({ mapId, archetype: archetypeOf(mapId) }))
    .find(({ archetype }) => archetype !== archetypeOfProgram(thingProgramId));
}

/**
 * Refuses a program of `programIds` written for no map of the game's data, and what `uncountedMap`
 * finds: a map measured on which no program measured counts, and a wall on which no program besides
 * the thing program and the programs named as holding the thing too counts; and what `wallOfAnother`
 * finds.
 */
export function checkCounting({
  mapIds,
  ladder,
  programIds,
  thingProgramId,
  holderProgramIds,
}) {
  for (const programId of programIds) {
    const mapId = REFERENCE_PROGRAM_MAPS[programId];
    if (!Object.hasOwn(MAPS, mapId ?? ""))
      throw new Error(
        `progression: ${programId} is written for no map of the data: ${mapId}`,
      );
  }
  const others =
    thingProgramId === undefined
      ? undefined
      : programsWithoutThing(programIds, thingProgramId, holderProgramIds);
  const uncounted = uncountedMap({ mapIds, ladder, programIds, others });
  if (uncounted?.wall)
    throw new Error(
      `progression: no program besides the thing program ${thingProgramId} and its holders counts on ${uncounted.mapId}`,
    );
  if (uncounted)
    throw new Error(
      `progression: no program measured counts on ${uncounted.mapId}, each being written for a map after it or for another archetype than the ${uncounted.archetype}`,
    );
  const strange =
    thingProgramId !== undefined && wallOfAnother(mapIds, thingProgramId);
  if (strange)
    throw new Error(
      `progression: the thing program ${thingProgramId} is not written for the ${strange.archetype}, which measures ${strange.mapId}`,
    );
}
