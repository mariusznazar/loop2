/**
 * The report the program panel makes to the tracker of the hints about the advice of a common condition
 * (D-810), as a hook of the panel: the advice goes to the tracker with the closing of an editing, and the
 * sentence of its first rule carries the mark the step lights up; a panel that leaves the screen takes its
 * advice away. The panel gives the hook what it shows, and the hook reports it as the panel did before the
 * move. Nothing runs when the module is imported.
 */
import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import type { HintElement } from "../sim/data/hints.js";
import type { Program } from "../sim/types.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";
import type { ProgramAdvice, SharedReport } from "./tutorial-shared.js";

/** The mark of the sentence of the rule that the advice of a common condition speaks of first (D-810). */
const SHARED_RULE_MARK: HintElement = "sharedRule";

/** What the panel gives the hook: the panel's owner, the tracker it reports to, and what it shows now. */
export type AdviceReportInput = {
  /** The screen the panel serves, which names the panel the report comes from. */
  readonly mode: string;
  /** The tracker of the hints; a panel given none reports nothing. */
  readonly hints:
    { report(report: { shared: SharedReport }): void } | undefined;
  /** The advice the panel shows now, or null where the program holds none. */
  readonly advice: ProgramAdvice | null;
  /** Whether the editing of a rule or of a group stands in place of the list. */
  readonly editingStands: boolean;
  /** The element the rule list and the editing stand in; the sentence of the first rule is looked for in it. */
  readonly editing: RefObject<HTMLElement | null>;
  /** The program shown, whose change makes the sentence of the first rule to be looked for again. */
  readonly program: Program;
};

/** Reports the advice of the panel to the tracker and marks the sentence of its first rule (D-810). */
export function useAdviceReport({
  mode,
  hints,
  advice,
  editingStands,
  editing,
  program,
}: AdviceReportInput): void {
  // The advice goes with the closing of an editing (D-810); the sentence, not the row, carries the mark,
  // since the row carries the mark of its amber bar in the same attribute (D-527).
  const wasEditing = useRef(false);
  useEffect(() => {
    const closed = wasEditing.current && !editingStands;
    wasEditing.current = editingStands;
    hints?.report({ shared: { owner: mode, advice, closed } });
  }, [hints, mode, advice, editingStands]);
  useEffect(
    () => () => hints?.report({ shared: { owner: mode, advice: null } }),
    [hints, mode],
  );
  useLayoutEffect(() => {
    const sentence =
      advice === null
        ? null
        : editing.current?.querySelector<HTMLElement>(
            `[data-rule="${advice.firstRuleId}"] .rule-sentence`,
          );
    if (!sentence) return undefined;
    sentence.setAttribute(TUTORIAL_MARKS.element, SHARED_RULE_MARK);
    return () => sentence.removeAttribute(TUTORIAL_MARKS.element);
  }, [advice, editingStands, program]);
}
