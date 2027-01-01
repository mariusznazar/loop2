// Which characters measure the maps of a progression measurement, and which reference programs count
// for them; the measurement and its refusals both read it. A program counts on a map for a character of
// the archetype it is written for, where the map is the one it is written for or stands after it in the
// order of the rows of the game maps' data (D-427, D-438). A map is measured with the archetype its data
// name, the mage where they name none, and beside it with another one where the map opens a map that one
// measures, since the two are compared with one character (D-448), or where a program is written for
// that one on the map. What a measurement takes from the maps before the measured one follows from it
// (D-982). It stands apart so that `balance/progression.mjs` and `balance/progression-refusals.mjs`
// share one definition and neither imports the other.

import {
  ARCHETYPES,
  CREATED_ARCHETYPE,
} from "../dist/browser/sim/data/archetypes.js";
import { MAPS } from "../dist/browser/sim/data/maps.js";
import {
  REFERENCE_PROGRAM_ARCHETYPES,
  REFERENCE_PROGRAM_MAPS,
} from "../tests/sim/reference-programs.mjs";
import { archetypeOf } from "./engine.mjs";

/** The archetype the reference program `programId` is written for, the mage where the file names none. */
export function archetypeOfProgram(programId) {
  return REFERENCE_PROGRAM_ARCHETYPES[programId] ?? CREATED_ARCHETYPE;
}

/** The programs of `programIds` written for `archetype`, in their order. */
export function programsFor(archetype, programIds) {
  return programIds.filter((id) => archetypeOfProgram(id) === archetype);
}

/** Whether `mapId` is the map `programId` is written for or stands after it; an overlay's map stands after the game's own. */
function reaches(programId, mapId) {
  const order = Object.keys(MAPS);
  return (
    order.indexOf(mapId) >= order.indexOf(REFERENCE_PROGRAM_MAPS[programId])
  );
}

/**
 * The programs of `programIds`, in their order, that count on `mapId` where the best program of a
 * character of `archetype` there is chosen (D-438).
 */
export function countingOn(mapId, programIds, archetype) {
  return programsFor(archetype, programIds).filter((id) => reaches(id, mapId));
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

/**
 * The characters of a measurement of the maps of `ladder` with the programs `programIds`. Each
 * measurement of a map stands as `{ mapId, archetype }`:
 * - `takenBefore(mapId, archetype)`: what the measurement of a map with `archetype` takes from the
 *   maps before it: `sources`, the measurements its candidates and suppliers come from, in the order of
 *   the maps, each map with `archetype` where that one measures it and else with the archetype of its
 *   data, a map the mage does not measure being none for the mage, and a map that gives nothing to
 *   `archetype` none for it (`gives`); and `practices`, by
 *   archetype, for that one and each of the sources, the measurements whose first solvings give a
 *   character of it its practice, those with that archetype alone (D-438);
 * - `needed(mapIds)`: the measurements the maps of `mapIds` need, each with the archetype of its data,
 *   those of the maps that open them with the same one, and every one they take from, in the order of
 *   the maps;
 * - `gives(mapId, archetype)`: whether the map gives anything to a measurement with `archetype`, which
 *   one measured with a single archetype whose data mark `ownMapsFeedNoOther` does only to that one's,
 *   as the cook's do (D-982);
 * - `beside(mapId)`: the other archetypes the map is measured with, but one for which some map it needs
 *   has no program that counts there, as where the caller names a part of the programs.
 */
export function charactersOf({ ladder, programIds }) {
  const measuring = (mapId) => [
    ...new Set([
      archetypeOf(mapId),
      ...ladder.filter((id) => MAPS[id].opensAfter === mapId).map(archetypeOf),
      ...programIds
        .filter((id) => REFERENCE_PROGRAM_MAPS[id] === mapId)
        .map(archetypeOfProgram),
    ]),
  ];
  const gives = (mapId, archetype) => {
    const [only, ...others] = measuring(mapId);
    return (
      others.length > 0 ||
      only === archetype ||
      !ARCHETYPES[only].ownMapsFeedNoOther
    );
  };
  const takenBefore = (mapId, archetype) => {
    const earlier = mapsBefore(ladder, mapId);
    const measuredWith = (each) =>
      earlier
        .filter((id) => measuring(id).includes(each))
        .map((id) => ({ mapId: id, archetype: each }));
    const sources = earlier.flatMap((id) => {
      if (measuring(id).includes(archetype)) return [{ mapId: id, archetype }];
      return archetype === CREATED_ARCHETYPE || !gives(id, archetype)
        ? []
        : [{ mapId: id, archetype: archetypeOf(id) }];
    });
    const held = new Set([archetype, ...sources.map((each) => each.archetype)]);
    const practices = Object.fromEntries(
      [...held].map((each) => [each, measuredWith(each)]),
    );
    return { sources, practices };
  };
  const reachedFrom = (measurements) => {
    const found = new Map();
    const add = (measurement) => {
      const { mapId, archetype } = measurement;
      const key = JSON.stringify([mapId, archetype]);
      if (found.has(key)) return;
      found.set(key, measurement);
      const { sources, practices } = takenBefore(mapId, archetype);
      for (const each of [sources, ...Object.values(practices)].flat())
        add(each);
    };
    measurements.forEach(add);
    return [...found.values()].sort(
      (a, b) => ladder.indexOf(a.mapId) - ladder.indexOf(b.mapId),
    );
  };
  return {
    takenBefore,
    gives,
    needed: (mapIds) =>
      reachedFrom(
        mapIds.flatMap((mapId) => {
          const archetype = archetypeOf(mapId);
          const { opensAfter } = MAPS[mapId];
          return [mapId, ...(opensAfter === undefined ? [] : [opensAfter])].map(
            (id) => ({ mapId: id, archetype }),
          );
        }),
      ),
    beside: (mapId) =>
      measuring(mapId).filter(
        (archetype) =>
          archetype !== archetypeOf(mapId) &&
          reachedFrom([{ mapId, archetype }]).every(
            (each) =>
              countingOn(each.mapId, programIds, each.archetype).length > 0,
          ),
      ),
  };
}
