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
import { ITEMS } from "../sim/data/items.js";
import { RESOURCES } from "../sim/data/resources.js";
import { combatItem } from "../sim/program.js";
import { whole } from "./body-row.js";
import { capitalized } from "./capitalized.js";
import type {
  CombatCharacterAction,
  Condition,
  LastCombat,
} from "../sim/types.js";

/** The name, from its data, of the item a turn's action names: the piece it takes from the backpack or breaks. */
function namedItem(action: CombatCharacterAction["action"]): string {
  const item = combatItem(action);
  if (item === null) throw new Error(`the action ${action.kind} names no item`);
  return ITEMS[item].name;
}

/**
 * The words of the refill of an empty slot that a turn of combat takes its piece from (D-457): the
 * words of the place the action takes its piece from, the place of its item target for „Ucisk” and
 * the main hand for a strike, which takes its weapon from there (D-456), with the name of the item
 * the action names, from its data, where the words mark it (D-340). Used by the paragraph of an
 * encounter and by the chronicle alike, so they name the same place and the same piece.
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
  const name = namedItem(action);
  return row.refill.replace(REFILL_ITEM_MARK, () => name);
}

/**
 * The words of the break of the weapon a strike broke (D-145): the item's name from its data with a
 * capital first letter and „pękł”, with no actor, as the entry of the chronicle reads (D-340) and as
 * the paragraph of an encounter reads right after the strike (D-147).
 */
export function breakWords(action: CombatCharacterAction["action"]): string {
  return `${capitalized(namedItem(action))} pękł`;
}

function conditionText(condition: Condition): string {
  const def: ConditionDef = CONDITIONS[condition.kind];
  if (!("value" in condition)) return def.label;
  const number = `${condition.value}${def.unit === undefined ? "" : ` ${def.unit}`}`;
  if (condition.kind === "hereBelow")
    return `${def.label} ${number} ${RESOURCES[condition.resource].name}`;
  if (condition.kind === "itemBelow")
    return `${def.label} ${number} ${ITEMS[condition.item].name}`;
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

function actionText(combat: LastCombat): string[] {
  const result = combat.result;
  if (!result) return [];
  const creature = CREATURES[combat.creatureId];
  const lines = result.exchanges.flatMap((exchange) => {
    const actions: string[] = [];
    const blow = exchange.creatureAction;
    // A turn ended by the character's action before the creature's response holds none (D-140).
    if (blow?.kind === "strike") {
      actions.push(`${capitalized(creature.name)} gryzie: −${blow.damage}`);
    } else if (blow !== null) {
      actions.push(`${capitalized(creature.name)} odskakuje`);
    }
    const character = exchange.characterAction;
    if (character) {
      // The refill of an empty slot is an element of its own, before the turn's action (D-457).
      if (character.refill)
        actions.push(`Mag ${refillWords(character.action)}`);
      if (character.action.kind === "dodge") {
        actions.push("Mag odskakuje");
      } else if (character.action.kind === "pressure") {
        // „Ucisk” gives the mage's own health after its turn, not the creature's (D-144, D-147).
        actions.push(
          `Mag ${ACTIONS.pressure.status.toLowerCase()}: zdrowie ${whole(character.characterHealth)}/${BALANCE.body.startHealth}`,
        );
      } else if (character.action.kind === "equip") {
        // „Załóż” has no creature health to show: it puts the piece on and takes the turn (D-458).
        actions.push(
          `Mag ${ACTIONS.equip.status.toLowerCase()} ${ITEMS[character.action.item].name}`,
        );
      } else {
        const action = ACTIONS[character.action.kind].status.toLowerCase();
        actions.push(
          `Mag ${action}: ${creature.name} ${character.creatureHealth}/${creature.health}`,
        );
      }
      // The break follows the strike that caused it, before the next turn (D-147, D-340).
      if (character.broke) actions.push(breakWords(character.action));
    }
    return actions;
  });
  const outcome =
    result.outcome === "creatureDefeated"
      ? `${capitalized(creature.name)} pokonany.`
      : result.outcome === "characterDied"
        ? "Mag zginął w walce."
        : `${capitalized(creature.name)} odszedł.`;
  return [...lines, outcome];
}

/** The last attack and its recorded result, formatted without rerunning the encounter. */
export function combatText(combat: LastCombat): string {
  const creature = CREATURES[combat.creatureId];
  const intro = `Napada ${creature.name} (${creature.health}/${creature.health}). ${capitalized(creature.name)}: ${programText(combat.creatureId)}.`;
  const actions = actionText(combat);
  return actions.length === 0 ? intro : `${intro} ${actions.join(" · ")}`;
}
