import { ITEMS } from "../sim/data/items.js";
import { MAPS } from "../sim/data/maps.js";
import { type MapDef } from "../sim/data/map-defs.js";
import { workingEntries } from "../sim/gone-parts.js";
import { sameData } from "../sim/program-lookup.js";
import { mapRun, shownRun } from "../sim/outing.js";
import {
  NO_TRIP_LIMITS,
  sendTake,
  tripEntryCut,
  tripKeepsOut,
  tripLoot,
  type TripLimits,
} from "../sim/trip.js";
import type { Chest, GameState, TripEntry, TripPlan } from "../sim/types.js";
import { countedName } from "./counted-name.js";
import { keptOutSentence } from "./map-lines.js";

/** The word for a place in the three forms a count takes. */
const PLACE_FORMS = { one: "miejsce", few: "miejsca", many: "miejsc" };

/**
 * What the trip plan loses at an entry to the map, as sentences in the order they stand (D-188): the
 * clipped plan, where the map cuts the requested equipment below what the character could carry, then
 * the list of the items the map keeps out, where the take list names one, whatever the chest holds.
 * Empty where the plan loses nothing. Pure.
 */
export function tripWarnings(
  plan: TripPlan,
  height: number,
  map: MapDef,
): string[] {
  const clipped = tripEntryCut(plan, height, map)
    ? `Plan wyprawy wejdzie przycięty: mapa wpuszcza najwyżej ${map.carryIn} ${countedName(map.carryIn!, PLACE_FORMS)}.`
    : null;
  const keptOut = tripKeepsOut(plan, map) ? keptOutSentence(map) : null;
  return [clipped, keptOut].filter((sentence) => sentence !== null);
}

/**
 * The line „Wejdzie: …” above „Wejdź jako {imię} →” in the card (D-329): what the send takes from the
 * team's chest, from the function the send takes through, „Wejdzie: patyk 6, jagoda 4”, or „Wejdzie: nic” when it takes
 * none. Every map takes from the chest, a solved one included (D-189), and the card of a journey says the same of a
 * journey, which has no limits of a map. Pure.
 */
export function entersLine(
  plan: TripPlan,
  chest: Chest,
  height: number,
  map: TripLimits,
): string {
  const items = itemList(sendTake(plan, chest, height, map));
  return items ? `Wejdzie: ${items}` : "Wejdzie: nic";
}

/**
 * The line of the practice under „Wejdź jako {imię} →” in the card (D-489): whether the completion of
 * the map of the page would still pay the picked character practice, by whether it has completed that
 * map itself. Pure.
 */
export function mapPracticeLine(completed: boolean): string {
  return completed
    ? "Tę mapę już rozwiązała: przejście nie da jej wprawy."
    : "Za pierwsze rozwiązanie tej mapy dostanie wprawę.";
}

/**
 * The mark beside „Puść w pętlę” when the program's bring list holds no working position: the earning loop
 * earns nothing for the chest (D-326); a gone thing earns nothing either (D-547), so only the positions
 * that work count. Null where one does. Pure.
 */
export function emptyLoopMark(plan: TripPlan): string | null {
  return workingEntries(plan.bring).length === 0
    ? "Pętla nic nie zarobi do skrzynki"
    : null;
}

/** The items of a list as „patyk 3, jagoda 2”, the form of the trip lines and of the end window. */
export function itemList(entries: readonly TripEntry[]): string {
  return entries
    .map(({ item, count }) => `${ITEMS[item].name} ${count}`)
    .join(", ");
}

/** A frozen completion result, or a preview of that same transfer in a continuing run. */
export function tripTexts(state: GameState): {
  deposited: string | null;
  preview: string | null;
} {
  const run = shownRun(state);
  if (!run || run.death) return { deposited: null, preview: null };
  if (run.completion) {
    const items = itemList(run.deposited ?? []);
    return {
      deposited: items
        ? `Do skrzynki: ${items}.`
        : "Do skrzynki nic nie trafiło.",
      preview: null,
    };
  }
  const visible =
    run.bringPlan.length > 0 ||
    !sameData(run.bringPlan, run.copy.program.tripPlan.bring);
  const items = visible
    ? itemList(
        tripLoot(
          run,
          state.team.chest,
          // A journey has no cap and no list of things kept out.
          "world" in run ? NO_TRIP_LIMITS : MAPS[run.mapId],
        ),
      )
    : "";
  return {
    deposited: null,
    preview: visible ? `Wyniesie: ${items || "nic"}` : null,
  };
}

const SOLVED_RUN_TEXT =
  "Ta postać już rozwiązała tę mapę: to przejście nie płaci wprawy; zapas bierze ze skrzynki i wynosi do niej jak każde inne.";

/**
 * The line of a run of a map its character had completed when it started, whatever its moment
 * (D-215); null for any other run.
 */
export function solvedRunText(state: GameState): string | null {
  return mapRun(state)?.characterCompletedMap ? SOLVED_RUN_TEXT : null;
}
