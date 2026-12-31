/**
 * How the game draws an icon of its data: the file and, for an action or a use of a function, the plate
 * under it (D-291).
 * Pure; nothing runs when the module is imported.
 */
import {
  ACTIONS,
  type ActionId,
  type ActionPlateId,
} from "../sim/data/actions.js";
import { PROGRAM_FUNCTIONS } from "../sim/data/program-functions.js";

export type IconLook = {
  /** File name in `assets/icons`, without the extension. */
  icon: string;
  /**
   * The plate the icon stands on: the kind of its action, or `function` for a use of a function, which
   * is no kind of action (D-40). Left out for the icon of a thing and of a move of a creature, which
   * have none.
   */
  plate?: ActionPlateId | "function";
};

/** The icon of an action with the plate of its kind, wherever the game shows it. */
export function actionLook(kind: ActionId): IconLook {
  const { icon, plate } = ACTIONS[kind];
  return { icon, plate };
}

/** The icon of a use of a function, one for every function, on its plate. */
export function functionLook(): IconLook {
  return { icon: PROGRAM_FUNCTIONS.icon, plate: "function" };
}
