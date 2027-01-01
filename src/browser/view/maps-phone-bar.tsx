/**
 * The bar of the phone on the page of a map (D-329, D-274, D-499): a block on `panel` with a line in `accent` at
 * its top, pinned to the bottom of the screen in the phone layout and standing on the page at all times while the
 * page stands, drawn after the card „Wyślij na wyprawę”. At its left stand the name of the picked character and
 * under it the name of the program its list shows, then, in `warning`, how many of the program's rules the
 * character will not carry out on the map (D-1020), where there are any, and, for a program with „Czekaj na
 * komplet” that the chest is short of, „Brakuje do kompletu: …” in a line of its own, which makes „Wejdź →”
 * inactive and describes it (D-1022), each breaking in its row; at its right
 * „Wejdź →” in the main look, as high as a plain button, which does what „Wejdź jako {imię} →” of the card does.
 * With no character picked — none takes a pick, or the team has none — the bar stands on with „Wejdź →” inactive
 * and no name and no program, and while a manual map run waits or has ended „Wejdź →” stands inactive too (D-287).
 * The computer layout draws no bar: the stylesheet shows it below 1280 px alone. The bar performs nothing itself:
 * its click goes to the screen. The bar carries the mark of a zone a step of the tutorial keeps clear (D-482).
 * The bar of the page of a journey holds the same parts, so both are drawn by `PhoneSendBar`.
 * Nothing here runs when the module is imported.
 */
import { useId } from "react";
import { expandedProgram } from "../sim/program-functions.js";
import { rowProgram } from "../sim/programs.js";
import type { CharacterId, GameState, ProgramId } from "../sim/types.js";
import type { MapId } from "../sim/data/maps.js";
import { unusableRules } from "../sim/unusable-rules.js";
import { ReactButton } from "./controls/react-button.js";
import { enterActive } from "./send-lines.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";
import { unusableNote } from "./unusable-rule-words.js";
import { missingSetSentence } from "./waiting-lines.js";

/** The text of the bar's button, which names no character: the bar's own name and program say whom it sends. */
const BAR_ENTER_TEXT = "Wejdź →";

/** What the screen gives the bar; every draw of the screen gives it whole. */
export type MapsPhoneBarProps = {
  /** The game state the bar draws. */
  state: GameState;
  /** The map of the page the bar stands on. */
  mapId: MapId;
  /** The character picked in the card, one that takes a pick, or null where none does. */
  picked: CharacterId | null;
  /** The player sends the picked character into a manual map run on the map with the program its list shows. */
  onEnter: (
    characterId: CharacterId,
    mapId: MapId,
    programId: ProgramId,
  ) => void;
};

/** A bar pinned to the bottom of the phone: whom it sends with which program, and the button that does. */
export function PhoneSendBar({
  sends,
  unusable,
  missing,
  text,
  disabled,
  onSend,
  keptClear,
}: {
  /** The names of the picked character and of its program, or null where no character is picked. */
  sends: { character: string; program: string } | null;
  /** How many rules of the program the character will not carry out, in words, where there are any. */
  unusable?: string | null;
  /** What the chest lacks of the whole set the program waits for, or null. */
  missing: string | null;
  text: string;
  disabled: boolean;
  onSend: () => void;
  /** Whether a step of the tutorial keeps the bar clear (D-482). */
  keptClear?: boolean;
}) {
  const missingId = useId();
  return (
    <div
      className="maps-phone-bar"
      {...(keptClear ? { [TUTORIAL_MARKS.clear]: "" } : {})}
    >
      <div className="maps-phone-bar-info">
        {sends === null ? null : (
          <>
            <span className="maps-phone-bar-name">{sends.character}</span>
            <span className="maps-phone-bar-program">{sends.program}</span>
            {unusable ? (
              <span className="maps-phone-bar-unusable">{unusable}</span>
            ) : null}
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
        text={text}
        disabled={disabled}
        describedBy={missing === null ? undefined : missingId}
        onClick={onSend}
      />
    </div>
  );
}

/** The bar pinned to the bottom of the phone, for the map of the page. */
export function MapsPhoneBar({
  state,
  mapId,
  picked,
  onEnter,
}: MapsPhoneBarProps) {
  const character =
    picked === null
      ? undefined
      : state.team.characters.find((listed) => listed.id === picked);
  const program =
    character === undefined ? null : rowProgram(state, character.id);
  const unusable =
    character === undefined || program === null
      ? null
      : unusableRules(
          state.understanding,
          character,
          expandedProgram(program.program, state.functions),
          mapId,
        );
  const missing =
    character === undefined || program === null
      ? null
      : missingSetSentence(
          program.program.tripPlan,
          state.team.chest,
          character,
          mapId,
        );
  return (
    <PhoneSendBar
      sends={
        character === undefined || program === null
          ? null
          : { character: character.name, program: program.name }
      }
      unusable={unusable === null ? null : unusableNote(unusable)}
      missing={missing}
      text={BAR_ENTER_TEXT}
      disabled={!enterActive(state, picked, missing)}
      onSend={() => {
        if (character === undefined || program === null) return;
        onEnter(character.id, mapId, program.id);
      }}
      keptClear
    />
  );
}
