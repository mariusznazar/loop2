/**
 * The mark of a rule that surely will not start in a manual map run, and the explanation that a click on
 * it unfolds under the row (D-305, D-308). The mark is the shared button of the variant `square` with „!”
 * in `warning`; it is the only button of a plain row, the row of a use of a function holding its
 * collapser beside it (D-1147), and it opens no editing. The explanation is a row of its
 * own under the rule's row, so a click on its words does not open the rule. The faults come from the
 * simulation (`standingMarks`) and their words from `rule-fault-words.ts`; this file only draws them.
 */
import type { KeyboardEvent, MouseEvent, PointerEvent } from "react";
import { isGonePart } from "../sim/gone-parts.js";
import { isFunctionUse } from "../sim/program-functions.js";
import type { RuleFault } from "../sim/rule-faults.js";
import type { GameState, Program, RuleId } from "../sim/types.js";
import { ReactButton } from "./controls/react-button.js";
import {
  FAULT_MARK_GROUP,
  FAULT_MARK_RULE,
  ruleFaultWords,
  type CoveringRow,
} from "./rule-fault-words.js";

/** The button of an explanation that sets the rule and its cause apart (D-811). */
export const FAULT_BOTH_RULES = "Pokaż obie reguły";

/** The name of the character whose rule the explanations name: the character of the map run, or of the outing. */
export function markedName(state: GameState): string {
  const id = state.run?.character.id ?? state.ruleFaults.outing?.character;
  return state.team.characters.find((each) => each.id === id)?.name ?? "";
}

/** The id of the explanation of rule `id`, which the mark names while the explanation stands. */
export function explanationId(id: RuleId): string {
  return `rule-fault-${id}`;
}

/** The rule with `id` and its group's condition, or null where the program holds no such rule. */
function findRule(program: Program, id: RuleId) {
  for (const group of program.groups)
    for (const rule of group.rules) if (rule.id === id) return { group, rule };
  return null;
}

/** The row of the rule that covers rule `id`, as the explanation quotes it; null where the program holds none. */
function coveringRow(program: Program, id: RuleId): CoveringRow | null {
  const found = findRule(program, id);
  if (
    found === null ||
    isGonePart(found.rule.action) ||
    isFunctionUse(found.rule.action)
  )
    return null;
  return {
    condition: found.rule.condition,
    groupCondition: found.group.condition,
    action: found.rule.action,
  };
}

/**
 * The words of the explanation of `fault`, the fault of rule `id` in `program`, with the character's name.
 * Null where the program holds no such rule, so there is no sentence to give.
 */
export function faultWords(
  program: Program,
  id: RuleId,
  fault: RuleFault,
  name: string,
): string | null {
  const found = findRule(program, id);
  // A gone action and a use of a function have no fault of their own to word.
  if (
    found === null ||
    isGonePart(found.rule.action) ||
    isFunctionUse(found.rule.action)
  )
    return null;
  const covering =
    fault.kind === "covered"
      ? (coveringRow(program, fault.by) ?? undefined)
      : undefined;
  return ruleFaultWords(fault, { name, action: found.rule.action, covering });
}

/**
 * The rule whose row an explanation sets apart with „Pokaż obie reguły” (D-811): the rule a threshold waits
 * on to gather, or the rule that covers a covered one; null for a contradictory rule and for one whose
 * carcass no list names, which no other rule causes.
 */
export function causeOf(fault: RuleFault): RuleId | null {
  if (fault.kind === "threshold") return fault.gatherer;
  if (fault.kind === "covered") return fault.by;
  return null;
}

/** The mark itself, shared by the mark of a rule and the mark of a folded group (D-305). */
function MarkButton({
  label,
  open,
  controls,
  onToggle,
}: {
  label: string;
  open?: boolean;
  controls?: string;
  onToggle: () => void;
}) {
  return (
    <span
      className="rule-fault-mark"
      onPointerDown={(event: PointerEvent<HTMLSpanElement>) =>
        event.stopPropagation()
      }
      onKeyDown={(event: KeyboardEvent<HTMLSpanElement>) =>
        event.stopPropagation()
      }
      onClick={(event: MouseEvent<HTMLSpanElement>) => event.stopPropagation()}
    >
      <ReactButton
        text="!"
        variant="square"
        label={label}
        expanded={open}
        controls={controls}
        onClick={onToggle}
      />
    </span>
  );
}

/**
 * The mark of rule `id`: a button that unfolds or folds its explanation, and says so to the reader of the
 * screen. A press on it begins no drag of the row, and a key or a click on it opens no editing, so the
 * events stop at the mark.
 */
export function FaultMark({
  id,
  open,
  onToggle,
}: {
  id: RuleId;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <MarkButton
      label={FAULT_MARK_RULE}
      open={open}
      controls={open ? explanationId(id) : undefined}
      onToggle={onToggle}
    />
  );
}

/**
 * The mark of a folded group whose rules have a fault: a press unfolds the group and the explanation of its
 * first faulty rule, so it stands in the header and not in the row of a rule (D-305).
 */
export function GroupFaultMark({ onToggle }: { onToggle: () => void }) {
  return <MarkButton label={FAULT_MARK_GROUP} onToggle={onToggle} />;
}

/**
 * The explanation of a rule's fault, a row of its own under the rule's row (`rule-list-rules`). Where the
 * fault has a cause (`causeOf`), it stands with „Pokaż obie reguły” (D-811), which `onBoth` answers.
 */
export function FaultExplanation({
  id,
  words,
  onBoth,
}: {
  id: RuleId;
  words: string;
  onBoth: (() => void) | null;
}) {
  return (
    <li className="rule-fault-explain" id={explanationId(id)}>
      {words}
      {onBoth === null ? null : (
        <ReactButton text={FAULT_BOTH_RULES} variant="small" onClick={onBoth} />
      )}
    </li>
  );
}
