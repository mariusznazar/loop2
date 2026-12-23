/**
 * A sheet of pictures, which the screens that show a figure by its frames draw with, and the
 * percentage of a whole, which the scene places its page elements by. Nothing runs when the module is
 * imported.
 */
import type { CSSProperties } from "react";
import type { SceneSprite } from "./scene-sprite.js";

/** A part of a whole as a percentage with four decimals, which is finer than a pixel at any scale. */
export function percent(part: number, whole: number): string {
  return `${Number(((part / whole) * 100).toFixed(4))}%`;
}

/** A sheet: its picture laid at the width of all its frames, clipped to one, which CSS steps through. */
export function Sheet({ sprite }: { sprite: SceneSprite }) {
  return (
    <div
      className="scene-sheet"
      style={{ "--frames": sprite.frames } as CSSProperties}
    >
      <img src={sprite.href} alt="" draggable={false} />
    </div>
  );
}
