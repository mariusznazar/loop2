/**
 * The two programs assigned to a character, at the bottom of the header card of the screen Postać
 * (D-170, D-446): the select lists „Program na mapę” and „Program w obozie”, the second with „bez
 * programu” first and under it the sentence that the characters do not work at the camp yet. The
 * component holds no state: a pick goes to the page, also while the character is in a map run or an
 * earning loop, which goes on with its own copy. Nothing runs when the module is imported.
 */
import type { ReactNode } from "react";
import { campProgramOf, rowProgram } from "../sim/programs.js";
import type { Character, GameState, ProgramId } from "../sim/types.js";
import { ReactSelectList } from "./controls/react-select-list.js";
import {
  CAMP_NOT_YET_SENTENCE,
  campProgramPositions,
  NO_PROGRAM_VALUE,
  type ProgramPositions,
  programPositions,
} from "./team-lines.js";

/** The acts of the two lists, which the page turns into calls of the simulation. */
export type CharacterProgramsActs = {
  /** Called with the map program the player picks for the character. */
  onPickProgram: (programId: ProgramId) => void;
  /** Called with the camp program the player picks for the character, or null for „bez programu”. */
  onPickCampProgram: (programId: ProgramId | null) => void;
};

/** One list under its name, with what stands under it. */
function ProgramField({
  label,
  character,
  positions,
  onPick,
  children,
}: {
  label: string;
  character: Character;
  positions: ProgramPositions;
  onPick: (value: string) => void;
  children?: ReactNode;
}) {
  return (
    <div className="character-program">
      <span className="character-program-label">{label}</span>
      <ReactSelectList
        label={`${label}: ${character.name}`}
        options={positions.options}
        value={positions.value}
        onChange={(event) => onPick(event.target.value)}
      />
      {children}
    </div>
  );
}

/** The two lists of `character`. */
export function CharacterPrograms({
  character,
  state,
  onPickProgram,
  onPickCampProgram,
}: CharacterProgramsActs & { character: Character; state: GameState }) {
  return (
    <div className="character-programs">
      <ProgramField
        label="Program na mapę"
        character={character}
        positions={programPositions(
          state.programs,
          rowProgram(state, character.id),
        )}
        onPick={(value) => onPickProgram(Number(value))}
      />
      <ProgramField
        label="Program w obozie"
        character={character}
        positions={campProgramPositions(
          state.programs,
          campProgramOf(state, character.id),
        )}
        onPick={(value) =>
          onPickCampProgram(value === NO_PROGRAM_VALUE ? null : Number(value))
        }
      >
        <p className="character-program-note">{CAMP_NOT_YET_SENTENCE}</p>
      </ProgramField>
    </div>
  );
}
