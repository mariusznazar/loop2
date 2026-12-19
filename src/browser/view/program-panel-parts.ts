/**
 * What the program panel (`program-panel.tsx`), its head (`program-head.tsx`) and the state of its
 * open rule (`open-rule.ts`) share, so that no one of them reads another's definitions: the program
 * shown, the actions the view asks of the boundary, the source of the question of „Zakończ” and the
 * value of the copy's position on the list. Nothing runs when the module is imported.
 */
import type { MoveHint } from "./chronicle-entries.js";
import type { EndQuestionControls } from "./end-question.js";
import type { RunScreenReading } from "./run-screen-reading.js";
import type { ProgramId, Program } from "../sim/types.js";

/** What the panel shows: the copy of the map run, or a saved program by its number (D-165). */
export type ShownProgram =
  { kind: "copy" } | { kind: "saved"; programId: ProgramId };

/** The value of the copy's position on the list; a saved program's value is its number. */
export const COPY_VALUE = "copy";

/**
 * What the panel of a map run needs to draw the question „Zapisać, odrzucić, wrócić?” (D-173): the
 * state of the screen Przejście it reads the question from, and the answers of its three buttons.
 */
export type EndQuestionSource = {
  state: RunScreenReading;
  answers: EndQuestionControls;
};

/** What the view asks of the boundary, which holds the program shown and the game state. */
export type PanelActions = {
  /** Shows `next`; uncommitted text of the editor goes to the program it was typed into first. */
  show: (next: ShownProgram) => void;
  /** An edit of the program shown, a whole new program, with the hint of a move where it is one. */
  edit: (program: Program, move?: MoveHint) => void;
  createProgram: () => void;
  renameProgram: (programId: ProgramId, name: string) => void;
  deleteProgram: (programId: ProgramId) => void;
  saveCopy: () => void;
  saveCopyAsNew: (name: string) => void;
  discardCopy: () => void;
  switchProgram: (programId: ProgramId) => void;
};
