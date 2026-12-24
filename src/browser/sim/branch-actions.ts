// The actions that a branch which is no number opens (D-770): their refusals and their effects. It
// imports only the data and the backpack helpers, so the program can take its refusals and effects
// in without a cycle of imports.
import { backpackRoom } from "./character.js";
import { ACTIONS } from "./data/actions.js";
import { sameHex } from "./hex.js";
import type { Campfire, MapRun } from "./types.js";

/** The part of a map run these actions read and change. */
type ActionState = Pick<MapRun, "campfires" | "character">;

/** The campfire on the character's tile, burning or not; a tile holds at most one. */
export function campfireHere(run: ActionState): Campfire | undefined {
  return run.campfires.find((campfire) =>
    sameHex(campfire.at, run.character.at),
  );
}

/**
 * Why „Rozbierz — ognisko” cannot take a campfire apart now (D-68, D-380): null where it can. The
 * reasons come in this order: no campfire on the character's tile, „tu nie stoi ognisko”; the
 * campfire burns, „ognisko jeszcze płonie”; the backpack has no free place, „plecak pełny”.
 */
export function dismantleRefusal(run: ActionState): string | null {
  const here = campfireHere(run);
  if (here === undefined) return "tu nie stoi ognisko";
  if (here.minutesLeft > 0) return "ognisko jeszcze płonie";
  return backpackRoom(run.character) > 0 ? null : "plecak pełny";
}

/**
 * The campfires and the character after „Rozbierz — ognisko” took the campfire of the character's
 * tile apart (D-68): the campfire gone and the sticks the action's row names in the backpack, those
 * with no room lost; null where it cannot be carried out, in the cases `dismantleRefusal` names. The
 * inputs are not changed.
 */
export function dismantled(run: ActionState): ActionState | null {
  if (dismantleRefusal(run) !== null) return null;
  const { item, count } = ACTIONS.dismantleCampfire.returns;
  const { backpack } = run.character;
  const taken = Math.min(count, backpackRoom(run.character));
  const here = campfireHere(run);
  return {
    campfires: run.campfires.filter((campfire) => campfire !== here),
    character: {
      ...run.character,
      backpack: { ...backpack, [item]: backpack[item] + taken },
    },
  };
}
