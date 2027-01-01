/**
 * The words a screen says of the whole set „Czekaj na komplet” waits for (D-179, D-1022), and of the earning
 * loop that waits for it (D-244). Pure.
 */
import { backpackCap } from "../sim/character.js";
import { ITEMS } from "../sim/data/items.js";
import { MAPS, type MapId } from "../sim/data/maps.js";
import { mapOfLoop } from "../sim/loop-state.js";
import { NO_TRIP_LIMITS, tripMissing, type TripLimits } from "../sim/trip.js";
import { suppressedOn } from "../sim/surroundings.js";
import type {
  CharacterId,
  Chest,
  EarningLoop,
  GameState,
  LoopWaited,
  TripPlan,
} from "../sim/types.js";
import { waitedThings, type WaitedThing } from "../sim/waited-things.js";
import { itemList } from "./trip-lines.js";

/** What stands beside „Puść w pętlę” while the whole set is not ready (D-243). */
export const LOOP_STARTS_WAITING_TEXT =
  "Komplet nie jest gotowy: postać zacznie od czekania w obozie.";

/**
 * „krzesiwo 1, jagoda 6”, what `chest` is short of the whole set an entry to `mapId` by `plan` waits for, at
 * the backpack of `holder`, in the order of the list; null where the set is ready and for a plan without
 * „Czekaj na komplet”.
 */
function missingList(
  plan: TripPlan,
  chest: Chest,
  holder: Parameters<typeof backpackCap>[0],
  mapId: MapId,
): string | null {
  return shortOf(
    plan,
    chest,
    backpackCap(holder, suppressedOn(mapId)),
    MAPS[mapId],
  );
}

/** What `chest` is short of the whole set at a backpack of `height` places within `limits`, or null. */
function shortOf(
  plan: TripPlan,
  chest: Chest,
  height: number,
  limits: TripLimits,
): string | null {
  const missing = tripMissing(plan, chest, height, limits);
  return missing.length === 0 ? null : itemList(missing);
}

const sentenceOf = (list: string | null): string | null =>
  list === null ? null : `Brakuje do kompletu: ${list}.`;

/**
 * „Brakuje do kompletu: krzesiwo 1, jagoda 6.”, what stands under an entry held off; null where the entry is
 * open (D-1022). The arguments are `missingList`'s.
 */
export function missingSetSentence(
  ...set: Parameters<typeof missingList>
): string | null {
  return sentenceOf(missingList(...set));
}

/**
 * The same sentence of a journey, which has no limits of a map and starts at the camp, where no skill is
 * suppressed (D-1471).
 */
export function journeyMissingSentence(
  plan: TripPlan,
  chest: Chest,
  holder: Parameters<typeof backpackCap>[0],
): string | null {
  const height = backpackCap(holder, undefined);
  return sentenceOf(shortOf(plan, chest, height, NO_TRIP_LIMITS));
}

/**
 * „Dziś brakuje: krzesiwo 1.”, what stands after the words of a judging made with the whole set; null where the
 * chest holds it (D-1022). The arguments are `missingList`'s.
 */
export function missingTodaySentence(
  ...set: Parameters<typeof missingList>
): string | null {
  const list = missingList(...set);
  return list === null ? null : `Dziś brakuje: ${list}.`;
}

const MS_PER_MINUTE = 60_000;
const MINUTES_PER_HOUR = 60;

/** A time waited, in whole minutes: „12 min” below an hour, „2 godz.” from it, rounded down. Pure. */
export function waitedTime(minutes: number): string {
  return minutes < MINUTES_PER_HOUR
    ? `${minutes} min`
    : `${Math.floor(minutes / MINUTES_PER_HOUR)} godz.`;
}

/**
 * „czekała na komplet 3 godz., brakuje: krzesiwo 1”, what the report after being away says of a loop that
 * waited (D-246); without „brakuje” where it did not wait at the end of the absence, or waited then only
 * for its character's action to end. Pure.
 */
export function reportWaitedText({ minutes, missing }: LoopWaited): string {
  const short = missing?.length ? `, brakuje: ${itemList(missing)}` : "";
  return `czekała na komplet ${waitedTime(minutes)}${short}`;
}

/**
 * „Pętla: {mapa} · czeka na komplet od {czas} · domknięte {k}”, the line of a loop that waits, at the real
 * moment `nowMs` (D-244); null for a loop on its map. A clock read behind the start of the wait gives zero.
 * Pure.
 */
export function waitingLoopLine(
  loop: EarningLoop,
  nowMs: number,
): string | null {
  if (loop.run !== null) return null;
  const minutes = Math.floor(
    Math.max(0, nowMs - loop.waiting.sinceMs) / MS_PER_MINUTE,
  );
  return `Pętla: ${MAPS[mapOfLoop(loop)].name} · czeka na komplet od ${waitedTime(minutes)} · domknięte ${loop.completed}`;
}

/** One line under the line of a waiting loop: a missing thing, or that the set is whole (D-244). */
export type WaitedLine = {
  text: string;
  /** Nobody makes or brings the thing, so the line stands in `warning`. */
  warning: boolean;
  /** The sentence on the camp's use of the thing, or null. */
  hint: string | null;
};

/** „robi sama, Bartek (praca stoi), przynosi Celina (też czeka)”, or null where nobody sees to the thing. */
function whoSeesTo(
  { makers, bringers }: WaitedThing,
  waiter: CharacterId,
  nameOf: (id: CharacterId) => string,
): string | null {
  const made = makers.map(
    ({ characterId, stands }) =>
      `${characterId === waiter ? "sama" : nameOf(characterId)}${stands ? " (praca stoi)" : ""}`,
  );
  const brought = bringers.map(
    ({ characterId, waits }) =>
      `${nameOf(characterId)}${waits ? " (też czeka)" : ""}`,
  );
  const parts = [
    ...(made.length === 0 ? [] : [`robi ${made.join(", ")}`]),
    ...(brought.length === 0 ? [] : [`przynosi ${brought.join(", ")}`]),
  ];
  return parts.length === 0 ? null : parts.join(", ");
}

function campUseHint({ hintLeave, held, needed }: WaitedThing): string | null {
  if (!hintLeave) return null;
  const leave = `„zostaw co najmniej ${needed}”`;
  return held > 0
    ? `obóz też tego używa — możesz ustawić ${leave}`
    : `obóz też tego używa — gdy rzecz będzie w skrzynce, ustaw ${leave}`;
}

/**
 * The lines under the line of the waiting loop of a character (D-244): one for each missing thing in the
 * order of „Zabierz”, or the one that says the set is whole and the character ends its action; none for a
 * character with no loop or one on its map. Pure.
 */
export function waitedLines(
  state: GameState,
  characterId: CharacterId,
): WaitedLine[] {
  const loop = state.loops[characterId];
  if (loop === undefined || loop.run !== null) return [];
  const things = waitedThings(state, characterId);
  if (things.length === 0)
    return [
      { text: "komplet gotowy, kończy pracę", warning: false, hint: null },
    ];
  const nameOf = (id: CharacterId): string =>
    state.team.characters.find((character) => character.id === id)!.name;
  return things.map((thing) => {
    const who = whoSeesTo(thing, characterId, nameOf);
    return {
      text: `${ITEMS[thing.item].name} ${thing.held} z ${thing.needed} — ${who ?? "nikt tego nie robi ani nie przynosi"}`,
      warning: who === null,
      hint: campUseHint(thing),
    };
  });
}
