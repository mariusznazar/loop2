/**
 * The card „Wyślij w podróż” of the page of a journey (D-1470) and the bar of the phone under the page, made
 * from the parts of the card of a map: the tiles, the list „Program” and what the send takes. It holds no
 * judging, loop, practice or warning. Nothing runs when the module is imported.
 */
import { useId } from "react";
import { backpackCap } from "../sim/character.js";
import { rowProgram } from "../sim/programs.js";
import { NO_TRIP_LIMITS } from "../sim/trip.js";
import type { CharacterId, GameState, ProgramId } from "../sim/types.js";
import { ReactButton } from "./controls/react-button.js";
import { screenAddress } from "./screen-address.js";
import { CharacterTiles, ProgramPick } from "./send-card.js";
import { entersLine } from "./trip-lines.js";
import { journeyMissingSentence } from "./waiting-lines.js";

/** The main button where no character is picked, and that of the bar of the phone. */
const SET_OFF_TEXT = "Wyrusz →";

/** What the card and the bar are given of the game and of the pick. */
type JourneyCardState = {
  state: GameState;
  /** The character picked, one that takes a pick, or null where none does. */
  picked: CharacterId | null;
  /** The player sets the picked character off with the program its list shows. */
  onSetOff: (characterId: CharacterId, programId: ProgramId) => void;
};

/**
 * The picked character with its program, what is missing of the whole set the program waits for, and whether
 * it can set off: one journey goes on at a time, and a map run of another character holds none off.
 */
function pickedOf({ state, picked }: JourneyCardState) {
  const character = state.team.characters.find(
    (listed) => listed.id === picked,
  );
  if (character === undefined)
    return { character, program: null, missing: null, active: false };
  const program = rowProgram(state, character.id);
  const missing = journeyMissingSentence(
    program.program.tripPlan,
    state.team.chest,
    character,
  );
  const active = state.journey === undefined && missing === null;
  return { character, program, missing, active };
}

/** The sentence under the inactive main button while there is a journey, its second part a link to it. */
function JourneyNote({ journey }: { journey: GameState["journey"] }) {
  if (journey === undefined) return null;
  return (
    <p className="send-card-run-note">
      {"Podróż jest niezakończona. "}
      <a
        className="send-card-run-link"
        href={screenAddress({
          kind: "journey",
          characterId: journey.character.id,
        })}
      >
        Wróć do niej i ją zakończ, żeby wysłać postać.
      </a>
    </p>
  );
}

/** The card „Wyślij w podróż”. */
export function JourneyCard(
  props: JourneyCardState & {
    nowMs: number;
    onPickCharacter: (characterId: CharacterId) => void;
    onPickProgram: (characterId: CharacterId, programId: ProgramId) => void;
  },
) {
  const { state, picked } = props;
  const { character, program, missing, active } = pickedOf(props);
  const missingId = useId();
  return (
    <section className="card send-card journey-card">
      <h3 className="send-card-heading section-heading">Wyślij w podróż</h3>
      <CharacterTiles
        state={state}
        nowMs={props.nowMs}
        picked={picked}
        onPick={props.onPickCharacter}
      />
      {character === undefined || program === null ? null : (
        <>
          <ProgramPick
            state={state}
            character={character}
            onPickProgram={props.onPickProgram}
          />
          {missing === null ? (
            <p className="send-card-enters">
              {entersLine(
                program.program.tripPlan,
                state.team.chest,
                backpackCap(character, undefined),
                NO_TRIP_LIMITS,
              )}
            </p>
          ) : (
            <p className="send-card-missing" id={missingId}>
              {missing}
            </p>
          )}
        </>
      )}
      <div className="send-card-enter">
        <ReactButton
          kind="main"
          variant="large"
          text={
            character === undefined
              ? SET_OFF_TEXT
              : `Wyrusz jako ${character.name} →`
          }
          disabled={!active}
          describedBy={missing === null ? undefined : missingId}
          onClick={() => {
            if (character === undefined || program === null) return;
            props.onSetOff(character.id, program.id);
          }}
        />
      </div>
      <JourneyNote journey={state.journey} />
    </section>
  );
}

/** The bar pinned to the bottom of the phone under the page of a journey. */
export function JourneyPhoneBar(props: JourneyCardState) {
  const { character, program, missing, active } = pickedOf(props);
  const missingId = useId();
  return (
    <div className="maps-phone-bar">
      <div className="maps-phone-bar-info">
        {character === undefined || program === null ? null : (
          <>
            <span className="maps-phone-bar-name">{character.name}</span>
            <span className="maps-phone-bar-program">{program.name}</span>
            {missing === null ? null : (
              <span className="maps-phone-bar-missing" id={missingId}>
                {missing}
              </span>
            )}
          </>
        )}
      </div>
      <ReactButton
        kind="main"
        text={SET_OFF_TEXT}
        disabled={!active}
        describedBy={missing === null ? undefined : missingId}
        onClick={() => {
          if (character === undefined || program === null) return;
          props.onSetOff(character.id, program.id);
        }}
      />
    </div>
  );
}
