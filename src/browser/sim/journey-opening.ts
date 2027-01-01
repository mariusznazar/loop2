// What opens the journeys (D-1471), and what the player learns with them (D-118): the one answer for
// the game minute, the load of an older saved game, the reset and whoever else asks whether the journeys
// are open.
import { JOURNEY } from "./data/lands.js";
import type { MapId } from "./data/maps.js";
import type { Understanding } from "./types.js";

/** The actions and the conditions of a program that the player learns with the journeys. */
export type JourneyLessons = Pick<Understanding, "actions" | "conditions">;

/**
 * What the journeys teach (D-118): „Idź — obóz”, which leads the character of a journey home, the
 * whole of „Wędruj” with its directions, and the conditions that read where a journey stands and has been. An
 * entry added here is held by no new game before its own event, and is learned and announced as these
 * are.
 */
export const JOURNEY_LESSONS: Readonly<JourneyLessons> = {
  actions: ["wander", "walkToCamp"],
  conditions: ["campDistanceBelow", "farthestBelow", "inLand"],
};

/** Whether the solving of the map `mapId` is what opens the journeys (D-1471). */
export function opensJourneys(mapId: MapId): boolean {
  return mapId === JOURNEY.openedBy;
}

/** Whether the journeys are open in a game whose solved maps are `solvedMaps` (D-1471). */
export function journeysOpen(solvedMaps: readonly MapId[]): boolean {
  return solvedMaps.some(opensJourneys);
}

/**
 * `understanding` with what the journeys teach where `solvedMaps` open them, so that whoever holds the
 * opening map solved knows it (D-118); the very `understanding` where nothing is to add.
 */
export function withJourneyLessons(
  understanding: Understanding,
  solvedMaps: readonly MapId[],
  lessons: Readonly<JourneyLessons> = JOURNEY_LESSONS,
): Understanding {
  if (!journeysOpen(solvedMaps)) return understanding;
  const actions = lessons.actions.filter(
    (kind) => !understanding.actions.includes(kind),
  );
  const conditions = lessons.conditions.filter(
    (kind) => !understanding.conditions.includes(kind),
  );
  return actions.length === 0 && conditions.length === 0
    ? understanding
    : {
        ...understanding,
        actions: [...understanding.actions, ...actions],
        conditions: [...understanding.conditions, ...conditions],
      };
}
