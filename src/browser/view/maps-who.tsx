/**
 * The switch over the content of the tabs of the screen Mapy, in React (D-1013): „Cała drużyna” and each
 * character of the team with its picture and name, in the order of D-54, built of the shared button
 * selected in its group (D-44, D-40). It stands from the second character of the team. The pick is the
 * screen's: the switch only draws it and says which button was pressed. Nothing here runs when the module
 * is imported.
 */
import type { Character, CharacterId } from "../sim/types.js";
import { CharacterPortrait } from "./character-portrait.js";
import { ReactButton } from "./controls/react-button.js";

/** The button of the whole team. */
const TEAM_TEXT = "Cała drużyna";

export type MapsWhoProps = {
  /** The characters of the team, in the order the team holds them. */
  characters: readonly Character[];
  /** The character picked, or null for the whole team. */
  viewerId: CharacterId | null;
  /** Called with the pick of the button pressed. */
  onViewer: (viewerId: CharacterId | null) => void;
};

/** The switch, or nothing while the team holds fewer than two characters. */
export function MapsWho({ characters, viewerId, onViewer }: MapsWhoProps) {
  if (characters.length < 2) return null;
  return (
    <div className="maps-who" role="group" aria-label="Czyje przejścia">
      <ReactButton
        text={TEAM_TEXT}
        selected={viewerId === null}
        onClick={() => onViewer(null)}
      />
      {characters.map((character) => (
        <ReactButton
          key={character.id}
          text={character.name}
          picture={
            <CharacterPortrait
              archetypeId={character.archetypeId}
              size="switch"
              gear={character.gear}
            />
          }
          selected={viewerId === character.id}
          onClick={() => onViewer(character.id)}
        />
      ))}
    </div>
  );
}
