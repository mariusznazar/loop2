/**
 * The figure of a character in the tab „Wyposażenie” of the screen Postać (D-445, D-540, D-272, D-271, D-43):
 * the standing figure of `standing-figure.tsx` in what the tiles of the character's gear show, moving in its
 * standing frames, drawn at `CHARACTER_FIGURE_SCALE` times the size the picture band of the tutorial's windows draws it,
 * in the box `CHARACTER_FIGURE` gives, with no clearing under it; and the same figure in no gear at the top of
 * the window that introduces its archetype (`archetype-picture.tsx`). Its size, box and factor come from the
 * game's data; the view names none, and each size is the picture's pixels times `PICTURE_PIXEL` times the
 * factor, written into the elements' styles.
 *
 * It is a picture: no element of it takes the keyboard or a click, it is hidden from assistive technology
 * and no text stands on it. Nothing runs when the module is imported.
 */
import type { ArchetypeId } from "../sim/data/archetypes.js";
import {
  CHARACTER_FIGURE,
  CHARACTER_FIGURE_SCALE,
  PICTURE_PIXEL,
} from "../sim/data/scene.js";
import type { Gear } from "../sim/types.js";
import { StandingFigure } from "./standing-figure.js";
import { standingStrip } from "./standing-strip.js";

/** The size of one pixel of the figure, in CSS pixels: the band's pixel, times the figure's factor. */
const FIGURE_PIXEL = PICTURE_PIXEL * CHARACTER_FIGURE_SCALE;

/** The figure of a character of the archetype in its gear: one frame centred in its box, its feet on the box's bottom edge. */
export function CharacterFigure({
  archetypeId,
  gear,
}: {
  archetypeId: ArchetypeId;
  /** What the tiles of the character's gear show; null for the starting clothes and an empty hand. */
  gear: Readonly<Gear> | null;
}) {
  const { frameWidth, height } = standingStrip(archetypeId);
  return (
    <div
      className="character-figure"
      aria-hidden="true"
      style={{
        width: CHARACTER_FIGURE.width * FIGURE_PIXEL,
        height: CHARACTER_FIGURE.height * FIGURE_PIXEL,
      }}
    >
      <div
        className="character-figure-sprite"
        style={{
          width: frameWidth * FIGURE_PIXEL,
          height: height * FIGURE_PIXEL,
          left: ((CHARACTER_FIGURE.width - frameWidth) / 2) * FIGURE_PIXEL,
          bottom: 0,
        }}
      >
        <StandingFigure archetypeId={archetypeId} gear={gear} moving />
      </div>
    </div>
  );
}
