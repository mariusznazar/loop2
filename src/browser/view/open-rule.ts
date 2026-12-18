/**
 * The state of the open rule of the program panel (D-306, D-173): the row or header whose rule panel
 * stands open and the program shown it was opened under, held by the Hook `useOpenRule`. The rule
 * panel closes when another program is shown and when the question „Zapisać, odrzucić, wrócić?”
 * appears, follows its rule to the group that holds it now, closes with a rule that is gone, and
 * gives the focus back to the row or header at the commit after it is closed. Nothing runs when the
 * module is imported.
 */
import { type RefObject, useLayoutEffect, useRef, useState } from "react";
import type { Program } from "../sim/types.js";
import { focusClearOfHints } from "./controls/react-hint.js";
import type { RuleListTarget } from "./rule-list.js";
import type { RulePanelOpen } from "./rule-panel.js";
import type { RunScreenSnapshot } from "./run-screen-state.js";

/**
 * The row or header whose rule panel stands open, with the program shown it was opened under; the
 * pick it opened on, where one was asked for, as it is for a rule just added (D-124).
 */
type OpenRule = { key: string; target: RulePanelOpen };

/** What the Hook needs of the panel that holds it. */
type OpenRuleSource = {
  /** The list's position of what the panel shows. */
  key: string;
  /** The program shown, as it stands now. */
  program: Program;
  /** The question „Zapisać, odrzucić, wrócić?” the screen holds, or null. */
  question: RunScreenSnapshot["question"];
  /** The area of the editing, in which the row or header takes the focus. */
  editing: RefObject<HTMLElement | null>;
};

/** What the Hook gives the panel: the rule open now, and the acts that open and close it. */
export type OpenRuleState = {
  /** The open target as the program holds it now; null where no rule panel stands open. */
  followed: RulePanelOpen | null;
  /** Opens the rule panel for `target`, under the program shown. */
  openRule: (target: RuleListTarget) => void;
  /** Closes the rule panel and moves the focus to its row or header at the next commit. */
  closeRule: () => void;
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
  program,
  question,
  editing,
}: OpenRuleSource): OpenRuleState {
  const [openState, setOpen] = useState<OpenRule | null>(null);
  const [questionSeen, setQuestionSeen] = useState(question);
  // Set by what closes the rule panel, so the commit that follows moves the focus: a control that
  // leaves the page loses it.
  const focusClosed = useRef<RuleListTarget | null>(null);

  useLayoutEffect(() => {
    const closed = focusClosed.current;
    if (closed !== null) {
      focusClosed.current = null;
      // The row of the rule is not drawn while its group is folded: the header of the group takes the focus then.
      const row =
        closed.ruleId === null
          ? null
          : editing.current?.querySelector(`[data-rule="${closed.ruleId}"]`);
      const target =
        row ??
        editing.current?.querySelector(
          `[data-group="${closed.groupId}"] .rule-list-header`,
        );
      // The row may lie under a frame of a hint, which holds it out of reach.
      if (target instanceof HTMLElement) focusClearOfHints(target);
    }
  });

  // The open rule belongs to the program shown: another shown leaves it.
  let open = openState;
  // The question „Zapisać, odrzucić, wrócić?” closes the window as it appears, so that it is seen and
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
  const followed = open === null ? null : holdingTarget(program, open.target);
  if (open !== null && followed === null) setOpen(null);

  return {
    followed,
    openRule: (target) => setOpen({ key, target }),
    closeRule() {
      if (followed === null) return;
      focusClosed.current = followed;
      setOpen(null);
    },
  };
}
