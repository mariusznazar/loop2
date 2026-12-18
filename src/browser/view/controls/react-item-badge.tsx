/**
 * The badge of an item, a shared control in React (D-501, D-265): the icon of an item drawn as a mask
 * of its file, with the text the screen gives beside it, such as „Patyk — 8/8 ciosów”. Nothing clicks
 * it, so it is no button and holds no stop of the keyboard; the icon is hidden from a reader of the
 * screen, which the text serves. `tests/view/shared-controls.test.mjs` holds it. Nothing here runs
 * when the module is imported.
 */
import { IconMask } from "./react-button.js";

/** The icon and the text of one badge of an item: the file name of the icon in `assets/icons`, without the extension, and the item's name with what the screen says of it. */
export type ItemBadge = { icon: string; text: string };

export function ReactItemBadge({ icon, text }: ItemBadge) {
  return (
    <span className="item-badge">
      <IconMask icon={icon} />
      {text}
    </span>
  );
}
