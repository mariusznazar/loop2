/**
 * The report the program panel makes to the tracker of the hints about the advices of the program it shows
 * (D-810, D-1190, D-1191), as a hook of the panel: the advices go to the tracker with the closing of an editing,
 * and the elements their steps light up carry their marks: the sentence of the first rule of a common condition,
 * and the header of the group of the same rules and of the long group. A panel that leaves the screen takes its
 * advice away. Nothing runs when the module is imported.
 */
import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import { HINTS, type HintElement } from "../sim/data/hints.js";
import { longGroupAdvice, sameRulesAdvice } from "../sim/program-advice.js";
import type {
  Program,
  ProgramId,
  ProgramKind,
  SavedProgram,
} from "../sim/types.js";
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
  /** The advice of a common condition the panel shows now, or null where the program holds none. */
  readonly advice: ProgramAdvice | null;
  /** Whether the editing of a rule or of a group stands in place of the list. */
  readonly editingStands: boolean;
  /** The element the rule list and the editing stand in; the sentence of the first rule is looked for in it. */
  readonly editing: RefObject<HTMLElement | null>;
  /** The program shown, whose change makes the marked elements to be looked for again. */
  readonly program: Program;
  readonly programKind: ProgramKind;
  /** The saved programs of the list, which the rules of the program shown are compared with (D-1191). */
  readonly programs: readonly SavedProgram[];
  /**
   * The number of the saved program that is no other program: the one shown, or the one the copy shown comes
   * from (D-1191).
   */
  readonly shownId: ProgramId | undefined;
  /** Whether the panel shows the copy of a map run, which the words of the advice take (D-1191). */
  readonly copy: boolean;
};

/** Reports the advices of the panel to the tracker and marks the elements their steps stand at. */
export function useAdviceReport({
  mode,
  hints,
  advice,
  editingStands,
  editing,
  program,
  programKind,
  programs,
  shownId,
  copy,
}: AdviceReportInput): void {
  const found = sameRulesAdvice(
    program,
    programKind,
    programs.filter((saved) => saved.id !== shownId),
  );
  const sameRules = found === null ? null : { ...found, copy };
  const longGroup = longGroupAdvice(program);
  // The advices go with the closing of an editing (D-810, D-1192).
  const wasEditing = useRef(false);
  useEffect(() => {
    const closed = wasEditing.current && !editingStands;
    wasEditing.current = editingStands;
    hints?.report({
      shared: { owner: mode, advice, sameRules, longGroup, closed },
    });
  }, [hints, mode, advice, sameRules, longGroup, editingStands]);
  useEffect(
    () => () => hints?.report({ shared: { owner: mode, advice: null } }),
    [hints, mode],
  );
  useLayoutEffect(() => {
    // The sentence, not the row, carries the mark of a common condition, since the row carries the mark of its
    // amber bar in the same attribute (D-527). One header may carry the marks of both layout hints (P-8).
    const wanted: [string, HintElement][] = [];
    if (advice !== null)
      wanted.push([
        `[data-rule="${advice.firstRuleId}"] .rule-sentence`,
        SHARED_RULE_MARK,
      ]);
    for (const [group, element] of [
      [sameRules?.groupId, HINTS.sameRules.element],
      [longGroup?.groupId, HINTS.longGroup.element],
    ] as const)
      if (group !== undefined)
        wanted.push([`[data-group="${group}"] .rule-list-header`, element]);
    const marked = new Map<HTMLElement, HintElement[]>();
    for (const [selector, element] of wanted) {
      const target = editing.current?.querySelector<HTMLElement>(selector);
      if (target) marked.set(target, [...(marked.get(target) ?? []), element]);
    }
    for (const [target, names] of marked)
      target.setAttribute(TUTORIAL_MARKS.element, names.join(" "));
    return () => {
      for (const target of marked.keys())
        target.removeAttribute(TUTORIAL_MARKS.element);
    };
  }, [advice, sameRules, longGroup, editingStands, program]);
}
