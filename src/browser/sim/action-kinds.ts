// What a kind of action is, read from the row that every action has in the data: a common place of the
// rules asks here instead of naming the kinds, so that a new action is answered as its row says. The
// types are computed from the same rows, so the compiler narrows an action as the running code does.
import { ACTIONS, type BackpackSource } from "./data/actions.js";
import type { Action, CombatVerbKind } from "./types.js";

type Rows = typeof ACTIONS;

/** The actions whose row in the data holds the fields of `Row`. */
export type ActionsWith<Row> = Extract<
  Action,
  {
    kind: {
      [Kind in Action["kind"]]: Rows[Kind] extends Row ? Kind : never;
    }[Action["kind"]];
  }
>;

const COMBAT_VERBS: Record<CombatVerbKind, true> = {
  strike: true,
  throwWeapon: true,
  kick: true,
  kickPaw: true,
  dodge: true,
  pressure: true,
  spark: true,
  gust: true,
  gale: true,
  ember: true,
  frost: true,
};

export type CombatVerb = Extract<Action, { kind: CombatVerbKind }>;

/** Whether only a fight carries the action out (D-140): no game minute outside one counts to it. */
export function isCombatVerb(action: Action): action is CombatVerb {
  return Object.hasOwn(COMBAT_VERBS, action.kind);
}

export type MoveAction = Exclude<ActionsWith<{ minutes: null }>, CombatVerb>;

/**
 * Whether the action takes the character onto a neighbouring tile: its minutes are those of the tile it
 * steps onto, so its row holds none. A row of a combat verb holds none either.
 */
export function movesCharacter(action: Action): action is MoveAction {
  return ACTIONS[action.kind].minutes === null && !isCombatVerb(action);
}

/** Whether the action adds to the backpack in the way `source`, as its row says. */
export function addsBy<Source extends BackpackSource>(
  action: Action,
  source: Source,
): action is ActionsWith<{ addsToBackpack: Source }> {
  return ACTIONS[action.kind].addsToBackpack === source;
}
