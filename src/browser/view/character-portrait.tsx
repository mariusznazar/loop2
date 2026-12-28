/**
 * The picture of a character (D-446, D-445, D-280, D-540): the first standing frame of the character's
 * archetype in what the tiles of its gear show, the strip of `standing-figure.tsx`, in a field that the
 * screens place, on the card of a character on Siedziba, in the header card of the screen Postać, on the
 * tile of a character in the card „Wyślij na wyprawę” and on its button in the switch of the screen Mapy. The
 * same part of the frame is drawn at four sizes, `card`, `head`, `tile` and `switch`, by the classes
 * `character-portrait-card`, `character-portrait-head`, `character-portrait-tile` and `character-portrait-switch`,
 * which no rule of a card of a section reads; the sizes, the drawn size of the strip and its shift stand in
 * the stylesheet `src/browser/character-portrait.css`, read from `src/browser/tokens.css`.
 *
 * The picture is still: it has no animation, and it is hidden from a reader of the screen, since the card
 * is named by the character's name. No element of it takes the keyboard or a click, and no text stands on it.
 * Nothing runs when the module is imported.
 */
import type { ArchetypeId } from "../sim/data/archetypes.js";
import type { Gear } from "../sim/types.js";
import { StandingFigure } from "./standing-figure.js";

/** The four places the picture takes: the card of a character on Siedziba, the header card of the screen Postać, the tile of the card „Wyślij na wyprawę” and the button of the switch of the screen Mapy. */
export type PortraitSize = "card" | "head" | "tile" | "switch";

/** The picture of a character of the archetype at `size`, drawn by its stylesheet's rule for the size. */
export function CharacterPortrait({
  archetypeId,
  size,
  gear,
}: {
  archetypeId: ArchetypeId;
  size: PortraitSize;
  /** What the tiles of the character's gear show. */
  gear: Readonly<Gear>;
}) {
  return (
    <div
      className={`character-portrait character-portrait-${size}`}
      aria-hidden="true"
    >
      <StandingFigure archetypeId={archetypeId} gear={gear} />
    </div>
  );
}
