/**
 * What a save of the copy of a map run or of a journey does to the functions, said where the player saves (D-164, D-172):
 * the other programs that change too and where a rule will not work in them (D-1148), a fix that will be
 * lost and a function changed outside it.
 * The head of the program panel draws the lines beside its save buttons and the question of „Zakończ”
 * under its sentence, each with the classes of its place. The facts are those of `function-copy.ts`.
 * Nothing runs when the module is imported.
 */
import { saveOutcome } from "../sim/function-copy.js";
import type { UnfitUse } from "../sim/function-uses.js";
import { shownRun } from "../sim/outing.js";
import { programById } from "../sim/program-lookup.js";
import type {
  GameState,
  ProgramFunction,
  SavedProgram,
  ShownRun,
} from "../sim/types.js";
import { ruleNumber } from "./program-editor.js";

/** One line: its words and whether it warns of work that will be lost or was changed (D-39). */
export type SaveLine = { text: string; warning: boolean };

/** „Zapis w programie zmieni też program B.”, or „… programy: B, C.” */
function changesText(programs: readonly SavedProgram[]): string {
  const names = programs.map(({ name }) => name).join(", ");
  const noun = programs.length === 1 ? "program" : "programy:";
  return `Zapis w programie zmieni też ${noun} ${names}.`;
}

/**
 * „Nie zadziała: reguła 4 w programie Podstawowy mag (reguła 2.2) — patyk tu nie pasuje.”, one sentence
 * for each rule of a function a thing of a use does not fit (D-1148, D-1202); null where none.
 */
export function unfitText(unfit: readonly UnfitUse[]): string | null {
  const sentences = unfit.map(
    (each) =>
      `Nie zadziała: reguła ${each.ruleNumber} w programie ${each.program.name} (reguła ${ruleNumber(each.groupIndex, each.ruleIndex)}) — ${each.reason}.`,
  );
  return sentences.length > 0 ? sentences.join(" ") : null;
}

/**
 * What a save loses of a function the program does not use: the fix of one on the player's list, or the
 * whole of one made in the map run.
 */
function lostText({ name }: ProgramFunction, onList: boolean): string {
  return onList
    ? `Poprawka funkcji ${name} przepadnie przy zapisie: program już jej nie używa.`
    : `Funkcja ${name} przepadnie przy zapisie: program jej nie używa.`;
}

/** „w tej podróży” for a journey, „w tym przejściu” for a map run: where a line of D-172 finds a change missing. */
export function inThisOuting(run: ShownRun | null): string {
  return run !== null && "world" in run ? "w tej podróży" : "w tym przejściu";
}

/** The line of D-172 for a function; it promises a replacement only where the run changed it too. */
function outsideText(
  run: ShownRun,
  { name }: ProgramFunction,
  replaced: boolean,
): string {
  const lacks = `Zapisana funkcja ${name} ma zmiany, których nie ma ${inThisOuting(run)}`;
  return replaced ? `${lacks} — zapis w programie je zastąpi.` : `${lacks}.`;
}

/**
 * The lines of the functions beside the save buttons; none without a map run or a journey. Where the copy's program
 * is gone, no „Zapisz w programie” stands, so only what a save as a new program loses is said. Pure.
 */
export function functionSaveLines(state: GameState): SaveLine[] {
  const run = shownRun(state);
  if (run === null) return [];
  const { changes, unfit, lost, outside } = saveOutcome(
    run.copy,
    state.programs,
    state.functions,
    // As the save itself reads them: what it writes stands in no map run, so no map narrows it.
    { items: state.understanding.items },
  );
  const unfitLine = unfitText(unfit);
  const owned = programById(state.programs, run.copy.programId) !== undefined;
  return [
    ...(owned && changes.length > 0
      ? [{ text: changesText(changes), warning: false }]
      : []),
    ...(owned && unfitLine !== null
      ? [{ text: unfitLine, warning: true }]
      : []),
    ...lost.map((each) => ({
      text: lostText(
        each,
        state.functions?.some(({ id }) => id === each.id) ?? false,
      ),
      warning: true,
    })),
    ...(owned ? outside : []).map(({ saved, replaced }) => ({
      text: outsideText(run, saved, replaced),
      warning: true,
    })),
  ];
}

/** The lines as paragraphs, each with the class of its place for its role. */
export function FunctionSaveLines({
  state,
  noteClass,
  warningClass,
}: {
  state: GameState;
  noteClass: string;
  warningClass: string;
}) {
  return (
    <>
      {functionSaveLines(state).map(({ text, warning }) => (
        <p key={text} className={warning ? warningClass : noteClass}>
          {text}
        </p>
      ))}
    </>
  );
}
