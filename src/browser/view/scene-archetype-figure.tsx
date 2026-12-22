/**
 * The figure of an archetype met at a discovery, as the scene draws it (D-316, D-322): at the stop of
 * the meeting it stands beside the mage on its idle sheet, and after „Wznów” it runs off to the right
 * edge on its run sheet, an effect of an ordinary event as a creature that departs is, which also the
 * system's setting for reduced motion shows, still, for its time. Its place and its facing come from
 * `scene-archetype.ts`; its sheets face right, so a figure facing left is mirrored. Nothing runs when
 * the module is imported.
 */
import type { AnimationEvent, CSSProperties } from "react";
import { metFigure } from "./scene-archetype.js";
import type { MetFigureOut } from "./scene-archetype.js";
import type { Shown } from "./scene-memory.js";
import type { SceneDrawing } from "./scene-picture.js";
import { boxOf, percent, Sheet } from "./scene-sheet.js";

export function SceneArchetypeFigure({
  drawing,
  shown,
  effects,
  onEnd,
}: {
  drawing: SceneDrawing;
  shown: Shown;
  /** The run off the scene keeps, and the number that tells one from the next. */
  effects: { serial: number; shown: MetFigureOut | null };
  onEnd: (event: AnimationEvent<HTMLDivElement>) => void;
}) {
  const frame = drawing.background;
  const standing = metFigure(drawing, shown);
  const out = effects.shown;
  return (
    <>
      {standing === null ? null : (
        <div
          key={standing.key}
          className="scene-figure"
          data-facing={standing.faces}
          style={boxOf(standing.idle, frame)}
        >
          <div className="scene-figure-sprite">
            <Sheet sprite={standing.idle} />
          </div>
        </div>
      )}
      {out === null ? null : (
        <div
          key={`out-${effects.serial}`}
          className="scene-effect scene-figure scene-figure-out"
          data-facing={out.faces}
          style={
            {
              ...boxOf(out.sprite, frame),
              "--run": percent(out.run, out.sprite.width),
            } as CSSProperties
          }
          onAnimationEnd={onEnd}
        >
          <div className="scene-figure-sprite">
            <Sheet sprite={out.sprite} />
          </div>
        </div>
      )}
    </>
  );
}
