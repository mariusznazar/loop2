/**
 * The facts under the name of a thing on the screen Wiedza (D-416): the pairs of name and value its card
 * shows, and whether the closing sentence stands under them. The facts come from the game's data and the
 * solved maps alone, with no character and no skill, so each number is the base one the card says it is
 * (D-416, D-293, D-363). Pure; nothing runs when the module is imported.
 */
import { ACTIONS, type ActionDef, type ActionId } from "../sim/data/actions.js";
import { CREATURES, type CreatureId } from "../sim/data/creatures.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { JOURNEY_LANDS, LANDS } from "../sim/data/lands.js";
import { MAPS, type MapId } from "../sim/data/maps.js";
import { actionPrice } from "../sim/action-price.js";
import { journeysOpen } from "../sim/journey-opening.js";
import { countedName, itemForms } from "./counted-name.js";
import {
  campfireBaseValues,
  campfireOrigins,
  furnaceBaseValues,
  itemBaseValues,
  itemOrigins,
} from "./knowledge-facts.js";
import { priceText } from "./item-target-pick.js";
import { sendMaps } from "./map-lines.js";

/** One fact of a card: its name, such as „Czas”, and its value, such as „5 min”. */
export type Fact = { name: string; value: string };

/** The facts of a card and whether the closing sentence stands under them. */
export type CardFacts = { facts: Fact[]; closingSentence: boolean };

/** The no-break space that joins a number to the word after it, so that a narrow column never breaks them. */
const NO_BREAK_SPACE = "\u00a0";

/** Joins each number to the word after it with a no-break space; the data's text keeps its other spaces. */
function joinNumbers(text: string): string {
  return text.replace(/(\d) /gu, `$1${NO_BREAK_SPACE}`);
}

/** A line of the form „name: value” as a fact, split at its first colon. */
function factOf(line: string): Fact {
  const colon = line.indexOf(":");
  return {
    name: line.slice(0, colon),
    value: joinNumbers(line.slice(colon + 1).trim()),
  };
}

/** The minutes of an action as the card shows them: „tura” in combat, the fixed minutes, or what its target gives. */
function minutesValue(def: ActionDef): string | null {
  if (def.combat !== undefined) return "tura";
  if (def.minutes === null) return null;
  if (typeof def.minutes === "object") return "zależy od rzeczy";
  return `${def.minutes} min`;
}

/**
 * The facts of an action: „Czas”, its minutes, and „Zużywa”, what carrying it out uses up at the data's
 * price, the pieces and then the nature energy. An action whose price its target gives shows none here.
 * The closing sentence stands where the card shows a number: fixed minutes or a price. Pure.
 */
export function actionFacts(kind: ActionId): CardFacts {
  const def: ActionDef = ACTIONS[kind];
  const facts: Fact[] = [];
  const minutes = minutesValue(def);
  if (minutes !== null)
    facts.push({ name: "Czas", value: joinNumbers(minutes) });
  const price = priceText(actionPrice(kind, {}));
  if (price !== null) facts.push({ name: "Zużywa", value: joinNumbers(price) });
  return {
    facts,
    closingSentence: typeof def.minutes === "number" || price !== null,
  };
}

/**
 * The facts of an item: where it comes from and its base values, each line split at its first colon.
 * An item has no closing sentence: its base values lead with the words that say so. Pure.
 */
export function itemFacts(id: ItemId): CardFacts {
  const base = itemBaseValues(id);
  return {
    facts: [
      ...itemOrigins(id).map(factOf),
      ...(base === null ? [] : [factOf(base)]),
    ],
    closingSentence: false,
  };
}

/** The facts of the campfire: where it comes from and its base values. No closing sentence. Pure. */
export function campfireFacts(): CardFacts {
  return {
    facts: [...campfireOrigins().map(factOf), factOf(campfireBaseValues())],
    closingSentence: false,
  };
}

/** The facts of the furnace: its base values alone, since it is made of nothing. No closing sentence. Pure. */
export function furnaceFacts(): CardFacts {
  return { facts: [factOf(furnaceBaseValues())], closingSentence: false };
}

/**
 * The facts of a creature: „Skąd”, the open maps it attacks on, joined by commas, then, once the journeys
 * are open, „w podróży:” with the lands of a journey it attacks in, and „Łup”, what a beaten attack leaves,
 * each piece with its count. The open maps and the journeys are the ones `solvedMaps` opens, so no
 * character's skill enters. The closing sentence stands where the loot counts
 * are shown. Pure.
 */
export function creatureFacts(
  id: CreatureId,
  solvedMaps: readonly MapId[],
): CardFacts {
  const open = sendMaps(solvedMaps).filter((mapId) =>
    (MAPS[mapId].attackers ?? []).some((attacker) => attacker.id === id),
  );
  const lands = journeysOpen(solvedMaps)
    ? JOURNEY_LANDS.filter((land) =>
        LANDS[land].attackers.some((attacker) => attacker.id === id),
      )
    : [];
  const places = open.map((mapId): string => MAPS[mapId].name);
  if (lands.length > 0)
    places.push(
      `w podróży: ${lands.map((land) => LANDS[land].name).join(", ")}`,
    );
  const loot = CREATURES[id].loot;
  const facts: Fact[] = [];
  if (places.length > 0)
    facts.push({ name: "Skąd", value: joinNumbers(places.join(", ")) });
  if (loot.length > 0)
    facts.push({
      name: "Łup",
      value: joinNumbers(
        loot
          .map(
            ({ item, count }) =>
              `${count} ${countedName(count, itemForms(ITEMS[item]))}`,
          )
          .join(", "),
      ),
    });
  return { facts, closingSentence: loot.length > 0 };
}
