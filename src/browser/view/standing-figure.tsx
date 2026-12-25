/**
 * The standing figure of a character as the pages show it (D-389, D-445, D-540): the strip of
 * standing-strip.ts on one canvas, laid at the width of all its frames and clipped to one by
 * standing-figure.css, which also steps through them where the place asks for motion. It is a
 * picture, hidden from assistive technology. Nothing runs when the module is imported.
 */
import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import type { ArchetypeId } from "../sim/data/archetypes.js";
import type { WornPlace } from "../sim/data/worn-things.js";
import type { Gear } from "../sim/types.js";
import {
  drawStanding,
  STANDING_PICTURES,
  type StandingPictures,
  standingStrip,
} from "./standing-strip.js";
import { dressOf } from "./worn-layers.js";

export function StandingFigure({
  archetypeId,
  gear,
  moving = false,
  pictures = STANDING_PICTURES,
}: {
  archetypeId: ArchetypeId;
  /** What the character wears; null for the starting clothes. */
  gear: Readonly<Partial<Pick<Gear, WornPlace>>> | null;
  moving?: boolean;
  pictures?: StandingPictures;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const loaded = useSyncExternalStore(pictures.watch, () =>
    pictures.of(archetypeId),
  );
  useEffect(() => pictures.ask(archetypeId), [pictures, archetypeId]);
  // Before the browser paints, so that a change of gear shows in the commit that brings it. Run at
  // every commit: what the canvas holds says whether the dress has changed.
  useLayoutEffect(() => {
    const element = canvas.current;
    if (loaded === null || element === null) return;
    const dress = dressOf(archetypeId, gear);
    const files = dress.map(({ pictures }) => pictures.frames.file).join();
    if (element.dataset.dress === files) return;
    element.dataset.dress = files;
    const pen = element.getContext("2d");
    if (pen === null) {
      console.error(
        `standing-not-drawn kind=none code=no-context place=view/standing-figure.StandingFigure`,
      );
      return;
    }
    drawStanding(pen, archetypeId, dress, loaded);
  });
  const { width, height, frames } = standingStrip(archetypeId);
  return (
    <div
      className={
        moving ? "standing-figure standing-figure-moving" : "standing-figure"
      }
      aria-hidden="true"
      style={{ "--frames": frames } as CSSProperties}
    >
      {/* A canvas of its own for each archetype, so that none shows another's figure. */}
      <canvas key={archetypeId} ref={canvas} width={width} height={height} />
    </div>
  );
}
