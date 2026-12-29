/**
 * The picture at the top of the window that introduces an archetype met on a map (D-1019, D-272): the figure of
 * the tab „Wyposażenie” of the screen Postać in its starting clothes and an empty hand, as a new character of the
 * archetype stands there, on the flat ground of the window. It is no control: it takes no click and no key, and no
 * text stands on it. Nothing runs when the module is imported.
 */
import type { ArchetypeId } from "../sim/data/archetypes.js";
import { CharacterFigure } from "./character-figure.js";

export function ArchetypePicture({
  archetypeId,
}: {
  archetypeId: ArchetypeId;
}) {
  return (
    <div className="archetype-picture">
      <CharacterFigure archetypeId={archetypeId} gear={null} />
    </div>
  );
}
