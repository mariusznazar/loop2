import { ACTIONS, type ActionDef } from "../sim/data/actions.js";
import { BALANCE } from "../sim/data/balance.js";
import { CONDITIONS, type ConditionDef } from "../sim/data/conditions.js";
import { CREATURES } from "../sim/data/creatures.js";
import {
  GEAR_PLACES,
  GEAR_SLOTS,
  REFILL_ITEM_MARK,
  WIELDING_SLOT,
} from "../sim/data/gear.js";
import { ITEMS, type ItemDef, type ItemId } from "../sim/data/items.js";
import { RESOURCES, type Gender } from "../sim/data/resources.js";
import { combatItem } from "../sim/program.js";
import type { ArchetypeWords } from "./archetype-words.js";
import { whole } from "./body-row.js";
import { capitalized } from "./capitalized.js";
import type {
  CombatCharacterAction,
  CombatCreatureAction,
  CombatExchange,
  CombatOutcome,
  Condition,
  LastCombat,
  WeaponPower,
} from "../sim/types.js";

/** The item a turn's action names: the piece it takes from the backpack or breaks. */
function namedItem(action: CombatCharacterAction["action"]): ItemId {
  const item = combatItem(action);
  if (item === null) throw new Error(`the action ${action.kind} names no item`);
  return item;
}

/** „pękł” in the form each gender of a name takes (D-340). */
const BROKE: Record<Gender, string> = {
  masculine: "pękł",
  feminine: "pękła",
  neuter: "pękło",
  plural: "pękły",
};

/** The sentence of each power of a weapon, before the accusative of the creature's name (D-147). */
const POWER_ACTED: Record<WeaponPower, string> = {
  flame: "Płomyk z broni oślepia",
  ember: "Broń podpala",
  frost: "Broń mrozi",
};

/**
 * The words of the refill of an empty slot that a turn of combat takes its piece from (D-457): the
 * words of the place the action takes its piece from, the place of its item target for „Ucisk” and
 * the main hand for a strike or a throw, which take their weapon from there (D-456, D-774), with the
 * accusative of the name of the item the action names, from its data, where the words mark it
 * (D-340). Used by the paragraph of an encounter and by the chronicle alike, so they name the same
 * place and the same piece.
 */
export function refillWords(action: CombatCharacterAction["action"]): string {
  const def: ActionDef = ACTIONS[action.kind];
  const effect = def.combat;
  const place =
    effect !== undefined && "place" in effect
      ? effect.place
      : GEAR_SLOTS[WIELDING_SLOT];
  const row = GEAR_PLACES[place];
  if (!("refill" in row)) throw new Error(`the place ${place} has no refill`);
  const { accusative }: ItemDef = ITEMS[namedItem(action)];
  return row.refill.replace(REFILL_ITEM_MARK, () => accusative);
}

/**
 * The words of the break of a piece (D-145): the item's name from its data with a capital first
 * letter and „pękł” in the gender of that name, with no actor, as the entry of the chronicle reads
 * (D-340).
 */
export function brokenItemWords(item: ItemId): string {
  const { name, gender }: ItemDef = ITEMS[item];
  return `${capitalized(name)} ${BROKE[gender]}`;
}

/**
 * The words of the break of the weapon a strike broke, as the entry of the chronicle and the paragraph
 * of an encounter read them right after the strike (D-147).
 */
export function breakWords(action: CombatCharacterAction["action"]): string {
  return brokenItemWords(namedItem(action));
}

function conditionText(condition: Condition): string {
  const def: ConditionDef = CONDITIONS[condition.kind];
  if (!("value" in condition)) return def.label;
  const number = `${condition.value}${def.unit === undefined ? "" : ` ${def.unit}`}`;
  if (condition.kind === "hereBelow")
    return `${def.label} ${number} ${RESOURCES[condition.resource].name}`;
  if (condition.kind === "itemBelow")
    return `${def.label} ${number} ${ITEMS[condition.item].name}`;
  if (condition.kind === "itemAtLeast")
    return `${def.label} ${number} ${capitalized(ITEMS[condition.item].name)}`;
  return `${def.label} ${number}`;
}

function creatureActionName(action: "strike" | "dodge"): string {
  return action === "strike" ? "Uderz" : ACTIONS.dodge.label;
}

function programText(creatureId: LastCombat["creatureId"]): string {
  const creature = CREATURES[creatureId];
  return creature.rules
    .map(
      (rule) =>
        `${conditionText(rule.condition)} → ${creatureActionName(rule.action.kind)}`,
    )
    .join("; ");
}

/**
 * The words of what the creature does in a turn: its strike with the health it took, or as a blocked
 * blow where it took none (D-147), its dodge, or the turn it loses. A turn that slowing alone took
 * reads the frost holding it; any other lost turn reads its getting up from the ground (D-140).
 */
function creatureActionWords(
  blow: CombatCreatureAction,
  subject: string,
  slowingTook: boolean,
): string {
  if (blow.kind === "strike") {
    const taken = blow.damage === 0 ? "cios zablokowany" : `−${blow.damage}`;
    return `${subject} gryzie: ${taken}`;
  }
  if (blow.kind === "dodge") return `${subject} odskakuje`;
  return slowingTook
    ? `${subject} grzęźnie w szronie`
    : `${subject} zbiera się z ziemi`;
}

/**
 * The words of the creature's part of a turn, none where the turn holds none (D-146): the fire before
 * its action, the frost a slowed creature goes through to act, the action, and then the end of each
 * effect whose last turn this is, the fire's first (D-147).
 */
function creatureTurnWords(
  exchange: CombatExchange,
  creature: { name: string; health: number },
): string[] {
  const blow = exchange.creatureAction;
  const { burn, slow } = exchange.creatureEffects ?? {};
  const subject = capitalized(creature.name);
  const parts: string[] = [];
  if (burn)
    parts.push(
      `${subject} płonie: ${creature.name} ${burn.creatureHealth}/${creature.health}`,
    );
  if (blow !== null) {
    if (slow && blow.kind !== "lost")
      parts.push(`${subject} brnie przez szron`);
    parts.push(creatureActionWords(blow, subject, slow?.takesTurn === true));
  }
  if (burn?.ends) parts.push(`${subject} gaśnie`);
  if (slow?.ends) parts.push(`${subject} otrząsa się ze szronu`);
  return parts;
}

/**
 * The words of the character's action of a turn: the refill of its empty slot, the action with its
 * outcome, the power of the weapon that acted at the strike, and the break of the weapon the strike
 * caused (D-457, D-147, D-340). Each row of an action or a refill begins with the word of the
 * character's archetype.
 */
function characterTurnWords(
  character: CombatCharacterAction,
  creature: { name: string; accusative: string; health: number },
  words: ArchetypeWords,
): string[] {
  const actions: string[] = [];
  // The refill of an empty slot is an element of its own, before the turn's action (D-457).
  if (character.refill)
    actions.push(`${words.capital} ${refillWords(character.action)}`);
  // A dodge that deals no damage reads as it always did; one that dealt the damage of „Kontra” reads the
  // creature's health after it, as a strike does (D-144, D-147).
  if (character.action.kind === "dodge" && character.damage === 0) {
    actions.push(`${words.capital} odskakuje`);
  } else if (character.action.kind === "pressure") {
    // „Ucisk” gives the character's own health after its turn, not the creature's (D-144, D-147).
    actions.push(
      `${words.capital} ${ACTIONS.pressure.status.toLowerCase()}: zdrowie ${whole(character.characterHealth)}/${BALANCE.body.startHealth}`,
    );
  } else if (character.action.kind === "equip") {
    // „Załóż” has no creature health to show: it puts the piece on and takes the turn (D-458).
    actions.push(
      `${words.capital} ${ACTIONS.equip.status.toLowerCase()} ${ITEMS[character.action.item].accusative}`,
    );
  } else {
    const action = ACTIONS[character.action.kind].status.toLowerCase();
    // An ordinary blow and a throw name their weapon; a kick and a spell use none (D-147, D-444).
    const weapon =
      character.action.kind === "strike" ||
      character.action.kind === "throwWeapon"
        ? ` ${ITEMS[character.action.item].instrumental}`
        : "";
    actions.push(
      `${words.capital} ${action}${weapon}: ${creature.name} ${character.creatureHealth}/${creature.health}`,
    );
  }
  // The record holds a power only where it acted, so one that waited is not told (D-791).
  if (character.power)
    actions.push(`${POWER_ACTED[character.power]} ${creature.accusative}`);
  // The break follows the strike that caused it, before the next turn (D-147, D-340).
  if (character.broke) actions.push(breakWords(character.action));
  return actions;
}

/**
 * The words that end the paragraph of an encounter, by its result (D-146, D-147): „Podmuch” ends it
 * in flight, which is no leaving of the creature's own. The character's death starts with its
 * archetype's word.
 */
function outcomeWords(
  outcome: CombatOutcome,
  name: string,
  words: ArchetypeWords,
): string {
  const creatureName = capitalized(name);
  if (outcome === "creatureDefeated") return `${creatureName} pokonany.`;
  if (outcome === "characterDied") return `${words.capital} zginął w walce.`;
  if (outcome === "characterFled")
    return `${creatureName} odleciał — starcie przerwane.`;
  return `${creatureName} odszedł.`;
}

function actionText(combat: LastCombat, words: ArchetypeWords): string[] {
  const result = combat.result;
  if (!result) return [];
  const creature = CREATURES[combat.creatureId];
  const lines = result.exchanges.flatMap((exchange) => {
    const creatureWords = creatureTurnWords(exchange, creature);
    const characterWords =
      exchange.characterAction === null
        ? []
        : characterTurnWords(exchange.characterAction, creature, words);
    // A turn gives its actions in the order it took them: the character first where it acts first,
    // the creature first otherwise (D-140, D-147).
    return result.characterFirst
      ? [...characterWords, ...creatureWords]
      : [...creatureWords, ...characterWords];
  });
  return [...lines, outcomeWords(result.outcome, creature.name, words)];
}

/**
 * The last attack and its recorded result, formatted without rerunning the encounter. `words` are the
 * archetype's words of the character the attack names, which begin its rows.
 */
export function combatText(combat: LastCombat, words: ArchetypeWords): string {
  const creature = CREATURES[combat.creatureId];
  const intro = `Napada ${creature.name} (${creature.health}/${creature.health}). ${capitalized(creature.name)}: ${programText(combat.creatureId)}.`;
  const actions = actionText(combat, words);
  return actions.length === 0 ? intro : `${intro} ${actions.join(" · ")}`;
}
