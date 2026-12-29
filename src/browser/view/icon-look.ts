/**
 * How the game draws an icon of its data: the file and, for an action, the plate of its kind (D-291).
 * Pure; nothing runs when the module is imported.
 */
import {
  ACTIONS,
  type ActionId,
  type ActionPlateId,
} from "../sim/data/actions.js";

export type IconLook = {
  /** File name in `assets/icons`, without the extension. */
  icon: string;
  /** The kind of action whose plate the icon stands on; left out for the icon of a thing, which has none. */
  plate?: ActionPlateId;
};

/** The icon of an action with the plate of its kind, wherever the game shows it. */
export function actionLook(kind: ActionId): IconLook {
  const { icon, plate } = ACTIONS[kind];
  return { icon, plate };
}
