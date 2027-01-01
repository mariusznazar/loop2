/**
 * The question „Zapisać, odrzucić, wrócić?” in React (D-173, D-172, D-122, D-44, D-39): the band
 * the program panel of the screen of a map run draws just above the heading of the copy, under the
 * band of a discovery, while the player's „Zakończ” waits for an answer: the sentence in the role
 * `warning`, the three answers „Zapisz”, „Odrzuć” and „Wróć” in that order, and, where the program
 * the copy belongs to holds changes the copy lacks, the line of D-172 under the sentence, and after it
 * what the save does to the functions (D-164).
 * It is a component with no boundary of its own: the program panel of the screen of a map run
 * renders it just above the heading of the copy, from the game state it was given, and answers its
 * three callbacks, which the game view carries out. It builds no element after a DOM module's
 * pattern (D-265). Nothing runs when the module is imported.
 */
import { shownRun } from "../sim/outing.js";
import { programHasChangesCopyLacks } from "../sim/programs.js";
import { programById } from "../sim/program-lookup.js";
import type { GameState, ShownRun } from "../sim/types.js";
import { ReactButton } from "./controls/react-button.js";
import { FunctionSaveLines, inThisOuting } from "./function-save-lines.js";

/**
 * The line beside the save buttons of the copy, when the program `name` the copy belongs to holds
 * changes the copy lacks (D-172). With unsaved changes of the copy it promises that the save in the
 * program replaces them; without, it says only what the copy lacks, since „Zapisz w programie” is
 * inactive then. The question of „Zakończ” stands only with unsaved changes, so it takes the full form.
 * `run`, the map run or the journey whose copy lacks them, gives the words that name it.
 */
export function copyLacksSentence(
  run: ShownRun | null,
  name: string,
  unsaved: boolean,
): string {
  const lacks = `Zapisany program ${name} ma zmiany, których nie ma ${inThisOuting(run)}`;
  return unsaved ? `${lacks} — zapis w programie je zastąpi.` : `${lacks}.`;
}

/** What the three answers of the question ask for; the game view turns each into its act. */
export type EndQuestionControls = {
  /** „Zapisz”: the copy is saved, in its program or as a new one, and the map run ends. */
  saveAndEnd(): void;
  /** „Odrzuć”: the map run ends and the copy's unsaved changes go with it. */
  discardAndEnd(): void;
  /** „Wróć”: the question closes and the map run stays as it was before „Zakończ”. */
  back(): void;
};

/** What the panel gives the question; every render gives it whole. */
export type EndQuestionProps = {
  /** The game state the question draws; it draws no line of D-172 without a run. */
  state: GameState;
  controls: EndQuestionControls;
};

/**
 * The question: the sentence, then „Zapisz”, „Odrzuć” — a destructive button, since it loses the
 * copy's changes (D-44) — and „Wróć”; under the sentence the line of D-172 where the copy's program
 * is on the list and holds changes the copy lacks, the same line the save buttons of the panel carry.
 */
export function EndQuestion({ state, controls }: EndQuestionProps) {
  const run = shownRun(state);
  const owner =
    run === null ? undefined : programById(state.programs, run.copy.programId);
  return (
    <div className="end-question">
      <div className="end-question-row">
        <p className="end-question-text">Zapisać, odrzucić, wrócić?</p>
        <ReactButton
          text="Zapisz"
          variant="dense"
          onClick={() => controls.saveAndEnd()}
        />
        <ReactButton
          text="Odrzuć"
          kind="destructive"
          variant="dense"
          onClick={() => controls.discardAndEnd()}
        />
        <ReactButton
          text="Wróć"
          variant="dense"
          onClick={() => controls.back()}
        />
      </div>
      {owner !== undefined && programHasChangesCopyLacks(state) ? (
        <p className="end-question-note">
          {copyLacksSentence(run, owner.name, true)}
        </p>
      ) : null}
      <FunctionSaveLines
        state={state}
        noteClass="end-question-note end-question-info"
        warningClass="end-question-note"
      />
    </div>
  );
}
