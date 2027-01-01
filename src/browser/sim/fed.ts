// Those fed on a map (D-1090): the satiety each of them holds, how it falls in a game minute, the
// count of the minutes after which none of them is hungry, where the character stands to them, and
// whom a portion of „Nakarm” goes to and what it does (D-1091).
// Cold does not act on them and they lose no health, so a hungry one only ends the count (D-136).
import { eatenBody, satietyAfterMinute, satietyFallOf } from "./body.js";
import { shortOfOne, using } from "./character.js";
import { dishEaten } from "./cooking.js";
import type { ArchetypeId } from "./data/archetypes.js";
import { BALANCE } from "./data/balance.js";
import {
  FED_GROUPS,
  FED_PEOPLE,
  FED_REASONS,
  type FedGroupDef,
  type FedPersonId,
} from "./data/fed-people.js";
import { ITEMS, type ItemDef, type ItemId } from "./data/items.js";
import type { MapDef } from "./data/map-defs.js";
import { MAPS, type MapId } from "./data/maps.js";
import { fromCarcass } from "./dressing.js";
import { offsetToAxial, sameHex } from "./hex.js";
import type { Action, FedState, Ground, Hex, MapRun } from "./types.js";
import { couldEverDo } from "./understanding.js";
import { dishMinute } from "./worn.js";

/** One of those fed fell below the threshold of hunger in this game minute. */
export type FedHungryEvent = {
  kind: "fedHungry";
  minute: number;
  person: FedPersonId;
};

/** A portion given with „Nakarm” went to one of those fed: who got it and what it was (D-479, D-1091). */
export type FedPortionEvent = {
  kind: "fedPortion";
  minute: number;
  person: FedPersonId;
  item: ItemId;
};

/** Whether one of those fed is hungry (D-1090). */
export const isHungry = ({ satiety }: FedState): boolean =>
  satiety < BALANCE.body.starvingBelow;

/** Those fed at the start of a map run on `map`, each full and with no dish; null without them. */
export function startingFed(map: MapDef): MapRun["fed"] {
  if (!map.fed) return null;
  return map.fed.people.map(() => ({
    satiety: BALANCE.body.startSatiety,
    dish: null,
  }));
}

/**
 * Those fed after the step of a game minute in which the character's satiety falls (D-71): each loses
 * what a character with the same working dish loses, and a minute of that dish passes. The values
 * passed are not changed.
 */
export function fallenFed(fed: MapRun["fed"]): MapRun["fed"] {
  return (
    fed &&
    fed.map(({ satiety, dish }) => ({
      satiety: satietyAfterMinute(satiety, satietyFallOf(dish)),
      dish: dishMinute(dish),
    }))
  );
}

/**
 * What a game minute leaves of those fed and their count, `fed` being them as the minute ends and
 * `before` the map run at its start: the count one higher where none of them is hungry and 0
 * otherwise, and an event for each of them who was not hungry before and is now. A journey, whose `map`
 * is null, has none of them.
 */
export function countedFed(
  before: Pick<MapRun, "fed" | "fedStreak">,
  fed: MapRun["fed"],
  map: MapDef | null,
  minute: number,
): { left: Pick<MapRun, "fed" | "fedStreak">; events: FedHungryEvent[] } {
  if (!fed || !map) return { left: { fed, fedStreak: 0 }, events: [] };
  const events = fed.flatMap((person, index): FedHungryEvent[] =>
    isHungry(person) && !isHungry(before.fed![index])
      ? [{ kind: "fedHungry", minute, person: map.fed!.people[index] }]
      : [],
  );
  const fedStreak = fed.some(isHungry) ? 0 : before.fedStreak + 1;
  return { left: { fed, fedStreak }, events };
}

/**
 * The run with the count of the game minutes in which those fed stayed fed set to 0, as a change or a
 * switch of the program sets it (D-131). The run given is not changed.
 */
export function withFedStreakZeroed<Run extends Pick<MapRun, "fedStreak">>(
  run: Run,
): Run {
  return { ...run, fedStreak: 0 };
}

/** The tile those fed stand on; null on a map without them and on a journey, which has none. */
export function fedTile(run: Ground & Pick<MapRun, "fed">): Hex | null {
  if ("world" in run || !run.fed) return null;
  const { col, row } = MAPS[run.mapId].fed!.at;
  return offsetToAxial(col, row);
}

/** Whether the character of the run stands on the tile of those fed; false on a map without them. */
export function standsOnFedTile(
  run: Ground & Pick<MapRun, "fed" | "character">,
): boolean {
  const tile = fedTile(run);
  return tile !== null && sameHex(tile, run.character.at);
}

/** Why „Idź — podopieczni” cannot start, in the words of the player; null where it can. */
export function walkToFedRefusal(
  run: Ground & Pick<MapRun, "fed" | "character">,
): string | null {
  if (!run.fed) return FED_REASONS.absent;
  return standsOnFedTile(run) ? FED_REASONS.atThem : null;
}

/** The lowest satiety among those fed; undefined on a map without them. */
export function lowestFedSatiety({
  fed,
}: Pick<MapRun, "fed">): number | undefined {
  return fed ? Math.min(...fed.map(({ satiety }) => satiety)) : undefined;
}

/** The group of those fed on `map`, one for all of them; null on a map without them. */
export function fedGroupOf({ fed }: Pick<MapDef, "fed">): FedGroupDef | null {
  return fed ? FED_GROUPS[FED_PEOPLE[fed.people[0]].group] : null;
}

/** The satiety a portion of `item` gives one of `group`; undefined where they do not eat it (D-1091). */
export function portionSatiety(
  { eats }: FedGroupDef,
  item: ItemId,
): number | undefined {
  return eats === "asTheCharacter" ? ITEMS[item].food?.satiety : eats[item];
}

/**
 * Whether a character of `archetype` could ever feed those fed on the map `mapId`: false only where
 * they eat nothing but what comes from a carcass and it could never dress one there (D-1331). True on a
 * map without them. A branch not yet bought counts as one it could buy, as `couldEverDo` looks at none.
 */
export function couldEverFeed(archetype: ArchetypeId, mapId: MapId): boolean {
  const eats = fedGroupOf(MAPS[mapId])?.eats;
  if (eats === undefined || eats === "asTheCharacter") return true;
  if (!(Object.keys(eats) as ItemId[]).every(fromCarcass)) return true;
  return (Object.keys(ITEMS) as ItemId[]).some((item) => {
    const { dressing }: ItemDef = ITEMS[item];
    return (
      dressing !== undefined &&
      couldEverDo({ kind: "dress", item }, archetype, mapId)
    );
  });
}

/** Why „Nakarm — {jedzenie}” cannot start, in the words of the player; null where it can. */
export function feedRefusal(
  run: Ground & Pick<MapRun, "fed" | "character">,
  item: ItemId,
): string | null {
  // Nobody there to be fed stands before what they eat, and both before the lack of the portion (D-380).
  if ("world" in run || !standsOnFedTile(run)) return FED_REASONS.absent;
  const group = fedGroupOf(MAPS[run.mapId])!;
  if (portionSatiety(group, item) === undefined) return FED_REASONS.uneaten;
  return shortOfOne(run.character.backpack, item);
}

/** The place in `fed` of the one of the lowest satiety, the first of them in the order of the data. */
function hungriestIndex(fed: FedState[]): number {
  const lowest = lowestFedSatiety({ fed });
  return fed.findIndex((person) => person.satiety === lowest);
}

/**
 * Those fed after a portion of `item`, which gives `satiety`, goes to the one of the lowest satiety, at
 * equal satiety the first in the order of the data. A dish takes the place of the one that works on
 * them. No branch of the character adds to the portion (D-1091). The values passed are not changed.
 */
export function fedPortion(
  fed: FedState[],
  item: ItemId,
  satiety: number,
): FedState[] {
  const hungriest = hungriestIndex(fed);
  return fed.map((person, index) =>
    index === hungriest
      ? { ...eatenBody(person, satiety), dish: dishEaten(person.dish, item) }
      : person,
  );
}

/**
 * The event of a portion `item` given on `map` in `minute`, read from `fed` as the portion finds it: the
 * one of the lowest satiety gets it, as `fedPortion` gives it. Null where nobody is fed on the map.
 */
function fedPortionEvent(
  fed: MapRun["fed"],
  map: MapDef,
  item: ItemId,
  minute: number,
): FedPortionEvent | null {
  if (!fed) return null;
  return {
    kind: "fedPortion",
    minute,
    person: map.fed!.people[hungriestIndex(fed)],
    item,
  };
}

/**
 * The run after „Nakarm — {jedzenie}” ends: a portion of `item` leaves the backpack and goes to those fed
 * (`fedPortion`). The run given is returned as it is where nobody is fed on the map, they do not eat
 * `item` or the backpack holds no piece of it (D-1091). Inputs are not changed.
 */
export function feedLanded<
  T extends Ground & Pick<MapRun, "character" | "fed">,
>(state: T, item: ItemId): T {
  if ("world" in state || !state.fed || state.character.backpack[item] < 1)
    return state;
  const satiety = portionSatiety(fedGroupOf(MAPS[state.mapId])!, item);
  if (satiety === undefined) return state;
  return {
    ...state,
    character: using(state.character, item, 1),
    fed: fedPortion(state.fed, item, satiety),
  };
}

/**
 * The event of the portion that the action `action` gave when it landed `landed` from `before`: a portion
 * to the one of the lowest satiety of those fed, where `action` is „Nakarm” and the run changed; null for
 * any other action and for a „Nakarm” that found nobody to feed or no portion in the backpack (D-479,
 * D-1091).
 */
export function portionGivenEvent<T extends Pick<MapRun, "fed">>(
  before: T,
  landed: T,
  action: Action,
  map: MapDef,
  minute: number,
): FedPortionEvent | null {
  if (action.kind !== "feed" || landed === before) return null;
  return fedPortionEvent(before.fed, map, action.item, minute);
}
