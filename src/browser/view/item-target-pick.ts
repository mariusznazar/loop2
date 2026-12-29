import {
  ACTIONS,
  NATURE_ENERGY_NAME,
  type ActionDef,
} from "../sim/data/actions.js";
import { WIELDING_SLOT } from "../sim/data/gear.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import {
  itemTargets,
  takesItem,
  type ItemAction,
} from "../sim/action-targets.js";
import { actionPrice, type ActionPrice } from "../sim/action-price.js";
import { actionMinutes } from "../sim/skills.js";
import {
  actionOutsideReason,
  editorRepertoire,
  skillsOn,
  TAUGHT_BY_PREFIX,
} from "../sim/understanding.js";
import type { Action, GameState } from "../sim/types.js";

import { targetName } from "../sim/element-words.js";

import { countedName } from "./counted-name.js";
import type { PickCell } from "./pick-cells.js";

/** What the main hand of the character of the map run holds, which the price of an extraction names. */
export function mainHandOf(state: GameState): ItemId | null | undefined {
  return state.run?.character.gear[WIELDING_SLOT];
}

/** Whether an action names an item as its target, as the data of its kind say („Wytwórz”, „Opatrz”). */
export function namesItem(action: Action): action is ItemAction {
  return takesItem(action.kind);
}

/**
 * A price as the player reads it, after an action's name (D-363): the pieces it uses up, then the
 * nature energy, each with its name in the form its count takes — „6 patyków”, „2 patyki, 10 energii
 * natury” —, or the uses of a tool — „2 patyki, 1 użycie krzesiwa”, „Odłup — ruda (6 użyć kilofa)” —,
 * and the one tool „Rozłup” breaks, as one piece of it — „1 kilof”. Null for a price that takes nothing.
 */
export function priceText(price: ActionPrice): string | null {
  const pieces =
    price.breaks === undefined
      ? price.pieces
      : [...price.pieces, { item: price.breaks, count: 1 }];
  const parts = pieces.map(({ item, count }) => {
    const { name, plural } = ITEMS[item];
    return `${count} ${countedName(count, { one: name, ...plural })}`;
  });
  if (price.natureEnergy > 0)
    parts.push(
      `${price.natureEnergy} ${countedName(price.natureEnergy, NATURE_ENERGY_NAME)}`,
    );
  if (price.toolUse !== undefined) {
    const { item, uses } = price.toolUse;
    const noun = countedName(uses, {
      one: "użycie",
      few: "użycia",
      many: "użyć",
    });
    parts.push(`${uses} ${noun} ${ITEMS[item].genitive}`);
  }
  return parts.length === 0 ? null : parts.join(", ");
}

/**
 * The items the Understanding holds that a kind of action takes as its target, in the data's order:
 * those whose row holds the property the kind's row names. Empty for a kind that takes none.
 */
export function knownTargets(state: GameState, kind: Action["kind"]): ItemId[] {
  const { items } = editorRepertoire(state);
  return itemTargets(kind).filter((id) => items.includes(id));
}

/**
 * The time one making of a target takes, as the pick shows it beside the target's cell: the minutes
 * of the property of the target's row that the action's row names, during a map run as the
 * simulation gives them for the character of the map run, without the branches the map suppresses
 * (D-120). Null for an action whose time is its own, which stands beside the action itself.
 */
export function itemTargetTime(
  state: GameState,
  kind: Action["kind"],
  item: ItemId,
): string | null {
  const minutes = (ACTIONS[kind] as ActionDef).minutes;
  if (minutes === null || typeof minutes !== "object") return null;
  const base = ITEMS[item][minutes.fromTarget]?.minutes;
  if (base === undefined) return null;
  const run = state.run;
  const taken = run
    ? actionMinutes(
        base,
        kind,
        skillsOn(run.character.skills, run.mapId),
        item,
        run.character,
      )
    : base;
  return `${taken} min`;
}

/**
 * The pick of the target of an action that names an item: the targets the Understanding holds, in the
 * data's order, and the held target where it does not, greyed. Each cell is the item's name,
 * capitalised, with its price in brackets, as the action takes it, during a map run without the
 * branches the map suppresses (D-120). Pure.
 */
export function itemTargetPick(
  state: GameState,
  held: ItemAction,
): PickCell<ItemId>[] {
  const known = knownTargets(state, held.kind);
  const skills = skillsOn(state.run?.character.skills ?? {}, state.run?.mapId);
  return (Object.keys(ITEMS) as ItemId[])
    .filter((id) => id === held.item || known.includes(id))
    .map((id) => {
      const price = priceText(
        actionPrice(held.kind, skills, id, mainHandOf(state)),
      );
      const name = targetName(ITEMS[id].name);
      const reason = archetypeReason(state, { ...held, item: id });
      return {
        value: id,
        label: price === null ? name : `${name} (${price})`,
        chosen: id === held.item,
        greyed: reason !== null || !known.includes(id),
        reason,
      };
    });
}

/**
 * The reason „robi to {archetyp}” of an action or of its target in a map run: the archetype of the
 * run's character does not learn it, while another archetype of the data does, met or not (D-289,
 * D-310). Null where the reason does not hold, and outside a map run, where the picks follow the
 * editor's offer.
 */
export function archetypeReason(
  state: GameState,
  action: Action,
): string | null {
  if (state.run === null) return null;
  const reason = actionOutsideReason(state, action);
  return reason !== null && reason.startsWith(TAUGHT_BY_PREFIX) ? reason : null;
}

/**
 * Whether the target of an action with an item stands greyed in the rule panel's pick: the
 * Understanding does not hold it, or the archetype of the map run's character does not learn it
 * (D-289). Judged as the pick judges it, so `switchItems` writes what the pick shows open.
 */
export function targetGreyed(state: GameState, action: ItemAction): boolean {
  return (
    !knownTargets(state, action.kind).includes(action.item) ||
    archetypeReason(state, action) !== null
  );
}
