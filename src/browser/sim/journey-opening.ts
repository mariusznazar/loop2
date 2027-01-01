// What opens the journeys (D-1471), and what the player learns with them (D-118): the one answer for
// the game minute, the load of an older saved game, the reset and whoever else asks whether the journeys
// are open.
import { ACTIONS, type ActionDef } from "./data/actions.js";
import { JOURNEY } from "./data/lands.js";
import type { MapId } from "./data/maps.js";
import type { Action, Understanding } from "./types.js";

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

/**
 * What the journeys add to actions a player may have known before them, where they are what brought the
 * discovery of `actions`, and nothing else otherwise: the direction „Dalej od obozu” of „Wędruj” (D-118),
 * which is no discovery of its own. The journeys alone bring an action of theirs that no event reveals.
 */
export function journeyAdditions(
  actions: Understanding["actions"],
): readonly Action[] {
  const brought = actions.some(
    (kind) =>
      JOURNEY_LESSONS.actions.includes(kind) &&
      (ACTIONS[kind] as ActionDef).revealedBy === undefined,
  );
  return brought ? [{ kind: "wander", away: true }] : [];
}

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
