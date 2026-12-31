/**
 * The rules of „Opraw — {tusza}” (D-1311, D-1313): why it cannot start, what it takes and what it
 * leaves. It asks for no fire and no tool, and the carcass goes only as the dressing ends, with the
 * coming of the meat, so an attack that breaks it off costs nothing. Pure.
 */
import { addsBy } from "./action-kinds.js";
import { shortOfOne, using } from "./character.js";
import { cooksDish } from "./cooking.js";
import { ACTIONS } from "./data/actions.js";
import { ITEMS, type ItemId } from "./data/items.js";
import type { Action, RunCharacter } from "./types.js";

/** The pieces a dressing of `carcass` takes; none for the bare verb, which names no carcass. */
export function dressingPieces(
  carcass: ItemId | undefined,
): { item: ItemId; count: number }[] {
  return carcass === undefined ? [] : [{ item: carcass, count: 1 }];
}

/** Why a dressing of `carcass` cannot start now, null where it can. */
export function dressingRefusal(
  character: Pick<RunCharacter, "backpack">,
  carcass: ItemId,
): string | null {
  return shortOfOne(character.backpack, carcass);
}

/**
 * The thing an action makes and its number, null for one that makes none: a making names its product,
 * and a dressing its material, which the row of the carcass gives.
 */
export function madeBy(action: Action): { item: ItemId; count: number } | null {
  if (addsBy(action, "dresses")) return ITEMS[action.item].dressing!;
  if (!addsBy(action, "makes")) return null;
  const count = cooksDish(action) ? ACTIONS[action.kind].cooks.portions : 1;
  return { item: action.item, count };
}

/**
 * The character after a finished dressing of `carcass`: the carcass gone and its meat in the backpack,
 * which fits in the places the carcass leaves (D-1311). Null where the carcass is no longer there.
 */
export function dressingLanded(
  character: RunCharacter,
  carcass: ItemId,
): RunCharacter | null {
  const dressing = ITEMS[carcass].dressing;
  if (dressing === undefined || character.backpack[carcass] < 1) return null;
  const { item, count } = dressing;
  const taken = using(character, carcass, 1);
  return {
    ...taken,
    backpack: { ...taken.backpack, [item]: taken.backpack[item] + count },
  };
}
