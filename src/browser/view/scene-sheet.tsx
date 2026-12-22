/**
 * A sheet of the scene's pictures and the place of one in the frame, which the scene, its parts and the
 * screens that show a figure by its frames draw with. Nothing runs when the module is imported.
 */
import type { AnimationEvent, CSSProperties } from "react";
import type { SceneSprite, ScenePlacedSprite } from "./scene-picture.js";

/** A part of a whole as a percentage with four decimals, which is finer than a pixel at any scale. */
export function percent(part: number, whole: number): string {
  return `${Number(((part / whole) * 100).toFixed(4))}%`;
}

/** The box of a sprite placed by its left edge and the line it stands on, in percentages of the frame. */
export function boxOf(
  sprite: ScenePlacedSprite,
  frame: SceneSprite,
): CSSProperties {
  return {
    left: percent(sprite.x, frame.width),
    top: percent(sprite.y - sprite.height, frame.height),
    width: percent(sprite.width, frame.width),
    height: percent(sprite.height, frame.height),
  };
}

/** A sheet: its picture laid at the width of all its frames, clipped to one, which CSS steps through. */
export function Sheet({
  sprite,
  className,
  momentKey,
  onAnimationEnd,
}: {
  sprite: SceneSprite;
  className?: string;
  /** The key of the moment the sheet's life animation tells the end of, where it does. */
  momentKey?: string;
  onAnimationEnd?: (event: AnimationEvent<HTMLDivElement>) => void;
}) {
  return (
    <div
      className={
        className === undefined ? "scene-sheet" : `scene-sheet ${className}`
      }
      data-moment-key={momentKey}
      style={{ "--frames": sprite.frames } as CSSProperties}
      onAnimationEnd={onAnimationEnd}
    >
      <img src={sprite.href} alt="" draggable={false} />
    </div>
  );
}
