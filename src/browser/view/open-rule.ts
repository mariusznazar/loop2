/**
 * The state of the open rule of the program panel (D-306, D-173): the row or header whose editing
 * stands open in place of the list of rules (D-288) and the program shown it was opened under, held by
 * the Hook `useOpenRule`. The editing closes when another program is shown and when the question
 * „Zapisać, odrzucić, wrócić?” appears, follows its rule to the group that holds it now, closes with a
 * rule that is gone, and after it is closed by the player gives the list back where it stood, with the
 * focus on its row and the marks of what changed (`list-return.ts`; D-1220, D-1221). An editing that
 * opens out of sight takes the top of the page (D-288). Nothing runs when the module is imported.
 */
import { type RefObject, useLayoutEffect, useRef, useState } from "react";
import type { Program } from "../sim/types.js";
import type { ChangeMarks } from "./change-marks.js";
import { useListReturn } from "./list-return.js";
import type { RuleListTarget } from "./rule-row.js";
import type { RulePanelOpen } from "./rule-panel.js";
import type { RunScreenSnapshot } from "./run-screen-state.js";

/**
 * The row or header whose rule panel stands open, with the program shown it was opened under; the
 * pick it opened on, where one was asked for, as it is for a rule just added (D-124).
 */
type OpenRule = { key: string; target: RulePanelOpen };

/** The editing as the last drawing left it: the program it stood over, to find what a deletion took. */
type Standing = { key: string; target: RulePanelOpen; program: Program };

/** What the Hook needs of the panel that holds it. */
type OpenRuleSource = {
  /** The list's position of what the panel shows. */
  key: string;
  /**
   * The program that holds the rule numbered `ruleId`, as it stands now: the program shown, or for a
   * rule of a function the function as a program (`function-editing.tsx`); null for a group's editing.
   */
  programOf: (ruleId: number | null) => Program;
  /** The question „Zapisać, odrzucić, wrócić?” the screen holds, or null. */
  question: RunScreenSnapshot["question"];
  /** The area of the editing and of the list, in which the row or header takes the focus. */
  editing: RefObject<HTMLElement | null>;
};

/**
 * Scrolls the page so that `element` stands at its top, where the page can scroll it: the page of a test
 * double may have no such method.
 */
function scrollToTop(element: Element): void {
  if (typeof element.scrollIntoView === "function")
    element.scrollIntoView({ block: "start" });
}

/** Whether the top of `element` lies outside the window of the page. */
function topOutOfSight(element: Element): boolean {
  const height = element.ownerDocument.defaultView?.innerHeight ?? 0;
  const { top } = element.getBoundingClientRect();
  return top < 0 || top > height;
}

/** What the Hook gives the panel: the rule open now, and the acts that open and close it. */
export type OpenRuleState = {
  /** The open target as the program holds it now; null where no rule panel stands open. */
  followed: RulePanelOpen | null;
  /** The marks of what the last editing changed, for the list to draw (D-1221); null where none stands. */
  marks: ChangeMarks | null;
  /** Notes where the list stands; the area calls it on a click or a key press, before anything answers it. */
  noteList: () => void;
  /** Opens the rule panel for `target`, under the program shown. */
  openRule: (target: RuleListTarget) => void;
  /**
   * Closes the rule panel and moves the focus at the next commit to its row or header, or to the header of
   * `made`, the group just copied from it (D-987) or just made a function (D-1142).
   */
  closeRule: (made?: RuleListTarget) => void;
};

/**
 * The open target as the program holds it now: a rule's panel goes with the group that holds the rule
 * (D-306), so the group named is that one; null where the rule is gone, and where a group's own panel
 * names a group that is gone. Pure.
 */
function holdingTarget(
  program: Program,
  target: RulePanelOpen,
): RulePanelOpen | null {
  if (target.ruleId === null)
    return program.groups.some((group) => group.id === target.groupId)
      ? target
      : null;
  const holder = program.groups.find((group) =>
    group.rules.some((rule) => rule.id === target.ruleId),
  );
  return holder === undefined ? null : { ...target, groupId: holder.id };
}

/**
 * The open rule of the program panel: its state, its closing and the focus after it. A Hook of its
 * own, so that the panel's component stays under the threshold of a function; it is called at the
 * top level of that component, after the Hooks that come before the effect of the focus.
 */
export function useOpenRule({
  key,
  programOf,
  question,
  editing,
}: OpenRuleSource): OpenRuleState {
  const [openState, setOpen] = useState<OpenRule | null>(null);
  const [questionSeen, setQuestionSeen] = useState(question);
  // Set by what closes the rule panel, so the commit that follows moves the focus: a control that
  // leaves the page loses it.
  const closedAt = useRef<{ at: RuleListTarget; made: boolean } | null>(null);
  const back = useListReturn(editing);
  const standing = useRef<Standing | null>(null);

  // The open rule belongs to the program shown: another shown leaves it.
  let open = openState;
  // The question „Zapisać, odrzucić, wrócić?” closes the editing as it appears, so that it is seen and
  // takes the focus.
  if (question !== questionSeen) {
    setQuestionSeen(question);
    if (question !== null && open !== null) {
      open = null;
      setOpen(null);
    }
  }
  if (open !== null && open.key !== key) {
    open = null;
    setOpen(null);
  }
  // The open rule goes with its rule to the group that holds it now; a rule gone closes its panel.
  const program = programOf(open?.target.ruleId ?? null);
  const followed = open === null ? null : holdingTarget(program, open.target);
  if (open !== null && followed === null) setOpen(null);

  // After each drawing: an editing that opens with its top out of sight, where the list was scrolled
  // far down, takes the top of the page, and one in sight leaves the page as it is; an editing that
  // the player closed, or whose rule or group is gone, gives the list back (`list-return.ts`).
  useLayoutEffect(() => {
    const before = standing.current;
    standing.current =
      followed === null ? null : { key, target: followed, program };
    if (followed !== null) {
      const another =
        before === null ||
        before.target.ruleId !== followed.ruleId ||
        (followed.ruleId === null &&
          before.target.groupId !== followed.groupId);
      if (!another) return;
      back.opened(followed, program, before === null);
      const top = editing.current?.querySelector(".rule-panel");
      if (top != null && topOutOfSight(top)) scrollToTop(top);
      return;
    }
    const closed = closedAt.current;
    closedAt.current = null;
    if (closed !== null)
      back.closed({ key, programOf }, closed.at, closed.made);
    else if (
      before !== null &&
      before.key === key &&
      holdingTarget(programOf(before.target.ruleId), before.target) === null
    )
      back.gone({ key, programOf }, before.target, before.program);
  });

  return {
    followed,
    marks: back.marks?.key === key ? back.marks : null,
    noteList: back.noteList,
    openRule: (target) => setOpen({ key, target }),
    closeRule(made) {
      if (followed === null) return;
      closedAt.current = { at: made ?? followed, made: made !== undefined };
      setOpen(null);
    },
  };
}
