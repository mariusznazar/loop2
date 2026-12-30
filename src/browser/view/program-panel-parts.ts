/**
 * What the program panel (`program-panel.tsx`), its head (`program-head.tsx`) and the state of its
 * open rule (`open-rule.ts`) share, so that no one of them reads another's definitions: the program
 * shown, the actions the view asks of the boundary, the source of the question of „Zakończ” and the
 * value of the copy's position on the list. Nothing runs when the module is imported.
 */
import type { MoveHint } from "./chronicle-entries.js";
import type { EndQuestionControls } from "./end-question.js";
import type { RunScreenReading } from "./run-screen-reading.js";
import type { FunctionContent } from "../sim/program-check.js";
import type {
  FunctionId,
  GroupId,
  Program,
  ProgramId,
  RuleId,
} from "../sim/types.js";

/** What the panel shows: the copy of the map run, or a saved program by its number (D-165). */
export type ShownProgram =
  { kind: "copy" } | { kind: "saved"; programId: ProgramId };

/** The value of the copy's position on the list; a saved program's value is its number. */
export const COPY_VALUE = "copy";

/**
 * What the button „▶ Jak {imię} wybiera” of the header of the program asks of the game (D-518): the
 * animation of the pick plays from the top, and the map run that goes on stands in the pause.
 */
export type PickControls = { playPick(): void };

/**
 * What the panel of a map run needs of the screen Przejście: the state it reads the question „Zapisać,
 * odrzucić, wrócić?” (D-173) and the play of the animation of the pick from, and the answers of the
 * three buttons of the question; with `playPick` among them the header draws the button of the
 * animation, without it none.
 */
export type EndQuestionSource = {
  state: RunScreenReading;
  answers: EndQuestionControls & Partial<PickControls>;
};

/** What the view asks of the boundary, which holds the program shown and the game state. */
export type PanelActions = {
  /** Shows `next`; uncommitted text of the editor goes to the program it was typed into first. */
  show: (next: ShownProgram) => void;
  /** An edit of the program shown, a whole new program, with the hint of a move where it is one. */
  edit: (program: Program, move?: MoveHint) => void;
  /** An edit of the rules of a function the program shown uses (D-1148). */
  editFunction: (
    functionId: FunctionId,
    content: FunctionContent,
    move?: MoveHint,
  ) => void;
  /** „Zrób z tego funkcję” of a rule group of the program shown (D-1142), with the variables of `chosen` or none. */
  makeFunction: (groupId: GroupId, chosen?: FunctionContent) => void;
  /** „Rozwiń na reguły” of a use of a function in the program shown (D-1143). */
  unfoldUse: (ruleId: RuleId) => void;
  createProgram: () => void;
  renameProgram: (programId: ProgramId, name: string) => void;
  deleteProgram: (programId: ProgramId) => void;
  saveCopy: () => void;
  saveCopyAsNew: (name: string) => void;
  discardCopy: () => void;
  switchProgram: (programId: ProgramId) => void;
};
