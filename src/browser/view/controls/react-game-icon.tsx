/**
 * The icon of a thing, a creature, an archetype, a building, an action, a function or a move of a
 * creature (D-291, D-1243): the one place of the view that draws it, and the plate under the icon of an action or of a function. The
 * drawing keeps its own colours (D-43) and stands at 16 px or, `large`, at 32 px. In a button that is disabled the
 * stylesheet greys the drawing and the plate, so no screen says it here. Nothing runs when the
 * module is imported.
 */
import type { CSSProperties } from "react";
import type { IconLook } from "../icon-look.js";

export function GameIcon({
  icon,
  plate,
  large = false,
  label,
  className,
}: IconLook & {
  large?: boolean;
  /** What a reader of the screen hears; left out where a text beside the icon says it. */
  label?: string;
  /** The class of the place that sets its margin or its alignment. */
  className?: string;
}) {
  return (
    <span
      className={[
        "game-icon",
        large ? "large" : undefined,
        plate === undefined ? undefined : `plate plate-${plate}`,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...(label === undefined
        ? { "aria-hidden": true }
        : { role: "img", "aria-label": label })}
      style={{ "--icon": `url("/icons/${icon}.svg")` } as CSSProperties}
    />
  );
}
