// What opens the journeys (D-1471), and the action „Idź — obóz” the player learns with it (D-118): the
// one answer for the game minute, the reset and whoever else asks whether the journeys are open.
import { JOURNEY } from "./data/lands.js";
import type { MapId } from "./data/maps.js";
import type { Understanding } from "./types.js";

/** The action that leads the character of a journey home, which comes with the journeys (D-118). */
export const WAY_TO_CAMP: Understanding["actions"][number] = "walkToCamp";

/** Whether the journeys are open in a game whose solved maps are `solvedMaps` (D-1471). */
export function journeysOpen(solvedMaps: readonly MapId[]): boolean {
  return solvedMaps.includes(JOURNEY.openedBy);
}

/**
 * `understanding` with „Idź — obóz” where `solvedMaps` open the journeys, so that whoever holds the
 * opening map solved knows the way home (D-118); the very `understanding` where nothing is to add.
 */
export function withWayToCamp(
  understanding: Understanding,
  solvedMaps: readonly MapId[],
): Understanding {
  return !journeysOpen(solvedMaps) ||
    understanding.actions.includes(WAY_TO_CAMP)
    ? understanding
    : { ...understanding, actions: [...understanding.actions, WAY_TO_CAMP] };
}
