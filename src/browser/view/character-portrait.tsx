/**
 * The picture of a character (D-446, D-445, D-280): one still frame of the idle sheet of the character's
 * archetype, in a field that the screens place, on the card of a character on Siedziba, in the header
 * card of the screen Postać and on the tile of a character in the card „Wyślij na wyprawę”. The same part
 * of the frame is drawn at three sizes, `card`, `head` and `tile`, by the classes `character-portrait-card`,
 * `character-portrait-head` and `character-portrait-tile`, which no rule of a card of a section reads; the
 * sizes, the drawn size of the sheet and its shift stand in the stylesheet `src/browser/character-portrait.css`,
 * read from `src/browser/tokens.css`. The file of the idle sheet comes from the scene's data; the view names
 * none.
 *
 * The picture is still: it has no animation, and it is hidden from a reader of the screen, since the card
 * is named by the character's name. No element of it takes the keyboard or a click, and no text stands on it.
 * Nothing runs when the module is imported.
 */
import type { ArchetypeId } from "../sim/data/archetypes.js";
import { SCENE_MAGES } from "../sim/data/scene.js";

/** The three places the picture takes: the card of a character on Siedziba, the header card of the screen Postać and the tile of the card „Wyślij na wyprawę”. */
export type PortraitSize = "card" | "head" | "tile";

/**
 * The picture of a character of the archetype at `size`: the first frame of its idle sheet, drawn by its
 * stylesheet's rule for the size. Its file is set here, in the element's style, as the scene's data names it.
 */
export function CharacterPortrait({
  archetypeId,
  size,
}: {
  archetypeId: ArchetypeId;
  size: PortraitSize;
}) {
  const { file } = SCENE_MAGES[archetypeId].idle;
  return (
    <div
      className={`character-portrait character-portrait-${size}`}
      aria-hidden="true"
      style={{ backgroundImage: `url("/sprites/${file}")` }}
    />
  );
}
