import { CREATURES, type CreatureDef } from "../sim/data/creatures.js";
import { FURNACE } from "../sim/data/furnace.js";
import { ITEMS } from "../sim/data/items.js";
import { MAPS, type MapId } from "../sim/data/maps.js";
import { type MapDef } from "../sim/data/map-defs.js";
import { RESOURCES, type ResourceId } from "../sim/data/resources.js";
import { SKILLS } from "../sim/data/skills.js";
import { silencesPowers } from "../sim/enchanting.js";
import { fedGroupOf } from "../sim/fed.js";
import { canSendMap } from "../sim/game.js";
import {
  expectedTiles,
  meanAttackGap,
  minutesWithoutFire,
  usualStep,
} from "../sim/map-card.js";
import type { SolvingRequirement } from "../sim/solving.js";
import type { Understanding } from "../sim/types.js";
import { withMinusSign } from "./body-row.js";
import { countedName, withPreposition } from "./counted-name.js";
import { requirementText } from "./status-row.js";

/** The maps a character can be sent to, in the data's order. Pure. */
export function sendMaps(solvedMaps?: readonly MapId[]): MapId[] {
  const maps = Object.keys(MAPS) as MapId[];
  return solvedMaps === undefined
    ? maps
    : maps.filter((mapId) => canSendMap(solvedMaps, mapId));
}

/**
 * The map's solving condition as a sentence, the solving text of the map's data alone, which the page
 * writes in its part „Cel” under the bars of the requirements (D-327, D-133). Pure.
 */
export function solvingSentence(mapId: MapId): string {
  return MAPS[mapId].solvingText;
}

/**
 * The one short sentence of what the map demands, written by hand in the map's data, which the page
 * shows at the top of „Cel” (D-327). Pure.
 */
export function goalSentence(mapId: MapId): string {
  return MAPS[mapId].goalText;
}

/** A line of a part of the page that stands in a role of its own, `warning` where `warning` is true (D-327). */
export type PageLine = { text: string; warning: boolean };

/**
 * A row of the table „Teren”: its label and its value, and the note that stands apart after the value
 * where the row has one.
 */
export type TableRow = {
  label: string;
  value: string;
  note: string | null;
};

/**
 * A resource of „Co tu jest”: its identifier, the icon file of its data, its name, the
 * tiles that hold it with its stock, and its renewal, which stands apart.
 */
export type ResourceLine = {
  id: ResourceId;
  icon: string;
  name: string;
  spread: string;
  renewal: PageLine;
};

/**
 * An attacker of „Co tu jest”: its icon file from the data, its name, which the page draws in `danger`
 * (D-327), its health and blow, and its chance, quiet time and mean gap.
 */
export type AttackerLines = {
  icon: string;
  name: string;
  /** „{n} zdrowia · cios {m}”, the creature's health and blow from its data. */
  strength: string;
  odds: string;
  /** The record of D-440 as a line, set at the creature the map's data name for it where a record stands. */
  record?: string;
};

/** The tag of the state of a map beside its name on the page, and the role it stands in. */
export type StateTag = { text: string; role: "positive" | "accent" };

/**
 * The tag of the state of the page of a map (D-327): „✓ rozwiązana” in `positive` once the map is solved,
 * „● czeka” in `accent` before. Pure.
 */
export function stateTag(solved: boolean): StateTag {
  return solved
    ? { text: "✓ rozwiązana", role: "positive" }
    : { text: "● czeka", role: "accent" };
}

/**
 * A bar of „Cel”: the name of the requirement as the header of a map run writes it, its numbers at zero,
 * and on a bar of made or extracted pieces the icon file of the item the bar asks for.
 */
export type GoalBar = { name: string; numbers: string; icon?: string };

/**
 * The bars of „Cel” (D-327, D-133): one for each requirement present in the map's solving condition, in the
 * order of the header of a map run — the streak, the count of those fed, the beaten attacks, the pieces of
 * an item in the backpack, the pieces made on the map, the pieces extracted there — with the name the header
 * gives it, and „0 / {required}”, the streak and the count of those fed in hours or in minutes where it is
 * not a whole number of hours; a condition that
 * lacks a requirement gives no bar for it. An order gives a bar for each of its items, in the data's order,
 * each named by its item and not by the kit (D-327), with the item's icon, which the bar of extracted pieces
 * has too. The page knows no map run, so every bar stands at zero. Pure.
 */
export function goalBars(map: MapDef): GoalBar[] {
  const {
    streak,
    fedStreak,
    defeatedAttacks,
    backpackItem,
    madeHere,
    extractedHere,
  } = map.solving;
  const bars: GoalBar[] = [];
  const add = (
    requirement: SolvingRequirement,
    required: string,
    icon?: string,
  ) => {
    const header = requirementText(requirement);
    bars.push({
      name: header.slice(0, header.lastIndexOf(" ")),
      numbers: `0 / ${required}`,
      ...(icon === undefined ? {} : { icon }),
    });
  };
  if (streak !== undefined)
    add(
      { kind: "streak", count: 0, required: streak, met: false },
      streakText(streak),
    );
  if (fedStreak !== undefined)
    add(
      {
        kind: "fedStreak",
        group: fedGroupOf(map)!,
        count: 0,
        required: fedStreak,
        met: false,
      },
      streakText(fedStreak),
    );
  if (defeatedAttacks !== undefined)
    add(
      {
        kind: "defeatedAttacks",
        count: 0,
        required: defeatedAttacks,
        met: false,
      },
      `${defeatedAttacks}`,
    );
  if (backpackItem !== undefined)
    add(
      {
        kind: "backpackItem",
        item: backpackItem.item,
        count: 0,
        required: backpackItem.count,
        met: false,
      },
      `${backpackItem.count}`,
    );
  for (const { item, count } of madeHere?.items ?? [])
    add(
      {
        kind: "madeHere",
        parts: [{ item, count: 0, required: count }],
        kit: undefined,
        count: 0,
        required: count,
        met: false,
      },
      `${count}`,
      ITEMS[item].icon,
    );
  if (extractedHere !== undefined) {
    const { item, count } = extractedHere;
    add(
      { kind: "extractedHere", item, count: 0, required: count, met: false },
      `${count}`,
      ITEMS[item].icon,
    );
  }
  return bars;
}

/** The streak as whole hours, or in minutes where it is not a whole number of hours (D-325, D-327). Pure. */
export function streakText(minutes: number): string {
  return minutes % 60 === 0 ? `${minutes / 60} h` : `${minutes} min`;
}

/** The sentence under the pieces a map asks for: the stock counts in the minute the streak closes (D-327). */
const HOLD_SENTENCE =
  "w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz";

/** The row of the pieces to hold in the backpack under the bars of „Cel”: the item's icon, its words and the sentence under them. */
export type HoldRow = { icon: string; text: string; sentence: string };

/**
 * The row of the pieces the solving condition asks to hold in the backpack (D-327): the icon of the item,
 * „{n} × {przedmiot} w plecaku” with the count of the condition and the item's name from its data, and
 * the sentence that the stock is counted in the minute the streak closes, so it is to be kept and not
 * gathered once; null where the condition asks no pieces. Pure.
 */
export function holdRow(map: MapDef): HoldRow | null {
  const { backpackItem } = map.solving;
  if (backpackItem === undefined) return null;
  const item = ITEMS[backpackItem.item];
  return {
    icon: item.icon,
    text: `${backpackItem.count} × ${item.name} w plecaku`,
    sentence: HOLD_SENTENCE,
  };
}

/**
 * The sentence of the same minute under the bars of made or extracted pieces (D-327), written once for all of
 * them; null on a map that asks for neither, and where the map asks pieces in the backpack too, whose row
 * carries the sentence already. Pure.
 */
export function orderSentence(map: MapDef): string | null {
  const { madeHere, extractedHere, backpackItem } = map.solving;
  const asksHere = madeHere !== undefined || extractedHere !== undefined;
  return asksHere && backpackItem === undefined ? HOLD_SENTENCE : null;
}

/**
 * The sentence of the items that do not go in (D-187, D-188), with the whole list and the names of the
 * items from their data; null on a map that lists none. Pure.
 */
export function keptOutSentence(map: MapDef): string | null {
  if (map.keepsOut === undefined) return null;
  const names = map.keepsOut.map((item) => ITEMS[item].name).join(", ");
  return `Na tę mapę nie wniesiesz: ${names}.`;
}

/**
 * The rows of the table „Teren” (D-327): the grid, the entrance, the step with a note where it stands
 * against the usual step, the minutes without fire with the temperature as their note, left out
 * where the map does not cool the body below the chill threshold, and on a map whose data place a
 * furnace the furnace (D-1000), and on a map with those fed them in the same way (D-1094). A note comes apart from the value, so
 * the view draws it in its own role. Pure.
 */
export function terrainRows(map: MapDef): TableRow[] {
  const usual = usualStep(Object.values(MAPS));
  let note: string | null = null;
  if (map.stepMinutes > usual) note = " — drożej niż zwykle";
  else if (map.stepMinutes < usual) note = " — taniej niż zwykle";
  const minutes = minutesWithoutFire(map);
  const fed = fedGroupOf(map);
  const row = (label: string, value: string, rowNote: string | null = null) =>
    ({ label, value, note: rowNote }) satisfies TableRow;
  return [
    row("siatka", `${map.width} × ${map.height}`),
    row("wejście", map.entrance === null ? "losowe" : "stałe"),
    row("krok", `${map.stepMinutes} min`, note),
    ...(minutes === null
      ? []
      : [
          row(
            "bez ognia",
            `${minutes} min`,
            ` — otoczenie ${withMinusSign(map.ambientTemperature)} °C`,
          ),
        ]),
    ...(map.furnace === undefined
      ? []
      : [row(FURNACE.name, "widać od wejścia")]),
    ...(fed === null ? [] : [row(fed.name, "widać od wejścia")]),
  ];
}

/**
 * The lines of „Co tu jest” (D-327): each resource of the map with its identifier for its icon, its name,
 * the tiles that hold it and its stock, and its renewal, which reads „nie odnawia się” in `warning`
 * where the resource does not renew. The view writes the renewal after the tiles, with " · " between.
 * Pure.
 */
export function resourceLines(map: MapDef): ResourceLine[] {
  return map.resources.map((resource) => {
    const { holding, tiles } = expectedTiles(map, resource);
    return {
      id: resource.id,
      icon: RESOURCES[resource.id].icon,
      name: RESOURCES[resource.id].name,
      spread: `≈ ${holding} z ${tiles} kafelków · po ${resource.stock}`,
      renewal:
        resource.renewMinutes === undefined
          ? { text: "nie odnawia się", warning: true }
          : { text: `+1 co ${resource.renewMinutes} min`, warning: false },
    };
  });
}

/**
 * The chance of a minute in Polish notation with at most one decimal: a fraction of 0.015 reads as
 * the percentage „1,5”, and 0.01 as „1”. Pure.
 */
function percentText(chancePerMinute: number): string {
  const tenths = Math.round(chancePerMinute * 1000);
  const whole = Math.floor(tenths / 10);
  const decimal = tenths % 10;
  return decimal === 0 ? `${whole}` : `${whole},${decimal}`;
}

/** The creature whose record the map's data show (D-440), or null where the data name none. Pure. */
export function recordCreatureOf(map: MapDef): CreatureDef | null {
  return map.recordCreature === undefined
    ? null
    : CREATURES[map.recordCreature];
}

/**
 * The record of D-440 as a line, „{creature}: {number} z {health}”, the „z” as Polish says it before the
 * health („z 70”, „z 24”), with the name and the health from the data of the creature the map names
 * for it; null where the map names none or no record stands, so there is no line before the first
 * judging on the map. Pure.
 */
export function recordLine(map: MapDef, record: number | null): string | null {
  const creature = recordCreatureOf(map);
  if (creature === null || record === null) return null;
  return `${creature.name}: ${record} ${withPreposition(creature.health)} ${creature.health}`;
}

/**
 * The lines of „Co tu jest” (D-327, D-142) for the creatures: for each attacker, its creature's icon, name, health and blow,
 * and its chance per minute, its quiet time and its mean gap in one number; at the creature the map's data
 * name for the record, the line of the record where one stands (D-440). Pure.
 */
export function attackerLines(
  map: MapDef,
  record: number | null = null,
): AttackerLines[] {
  const line = recordLine(map, record);
  return (map.attackers ?? []).map((attacker) => {
    const creature = CREATURES[attacker.id];
    const strength = `${creature.health} zdrowia · cios ${creature.strikeDamage}`;
    return {
      icon: creature.icon,
      name: creature.name,
      strength,
      odds: `${percentText(attacker.chancePerMinute)} % szansy na minutę, ${attacker.cooldownMinutes} min spokoju od wejścia i po każdej walce — średnio co ≈ ${meanAttackGap(attacker)} min`,
      ...(line !== null && attacker.id === map.recordCreature
        ? { record: line }
        : {}),
    };
  });
}

/**
 * The lines of „Odbiera” (D-327): the entry cap and the exit cap, the sentence of the items that do not
 * go in (D-188), and after them „gasi: {umiejętność}”
 * for each skill the map suppresses, in the order of the map's data, with the skill's name from the data,
 * and after those, on a map that silences the powers in things (D-120), the line of the enchanted things;
 * each on its own line in `warning`. A cap the map does not set gives no line, and a zero cap counts. Pure.
 */
export function capLines(map: MapDef): PageLine[] {
  const lines: PageLine[] = [];
  if (map.carryIn !== undefined)
    lines.push({ text: `wnosisz najwyżej ${map.carryIn}`, warning: true });
  if (map.carryOut !== undefined)
    lines.push({ text: `wynosisz najwyżej ${map.carryOut}`, warning: true });
  const keptOut = keptOutSentence(map);
  if (keptOut !== null) lines.push({ text: keptOut, warning: true });
  for (const skill of map.suppresses ?? [])
    lines.push({ text: `gasi: ${SKILLS[skill].name}`, warning: true });
  if (silencesPowers(map.suppresses ?? []))
    lines.push({
      text: "zaklęte rzeczy działają tu jak zwykłe",
      warning: true,
    });
  return lines;
}

/** „Do nakarmienia: 2 wędrowców”, the count of those fed from the map's data; null on a map without them (D-1094). Pure. */
export function fedCountLine(map: MapDef): string | null {
  if (map.fed === undefined) return null;
  const count = map.fed.people.length;
  return `Do nakarmienia: ${count} ${countedName(count, fedGroupOf(map)!.counted)}`;
}

/**
 * The reward of a map that gives a recipe, „Nagroda: przepis na {danie}”, with „ · poznany” once `known`,
 * the items of the Understanding, holds the dish (D-1006, D-1094); null on a map that gives none. Pure.
 */
export function rewardLine(
  map: MapDef,
  known: Understanding["items"],
): string | null {
  const dish = map.teaches;
  if (dish === undefined) return null;
  const line = `Nagroda: przepis na ${ITEMS[dish].accusative}`;
  return known.includes(dish) ? `${line} · poznany` : line;
}
