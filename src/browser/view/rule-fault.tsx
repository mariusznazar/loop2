/**
 * The mark of a rule that surely will not start in a manual map run, and the explanation that a click on
 * it unfolds under the row (D-305, D-308). The mark is the shared button of the variant `square` with „!”
 * in `warning`; it is the only button of its row and it opens no editing. The explanation is a row of its
 * own under the rule's row, so a click on its words does not open the rule. The faults come from the
 * simulation (`standingMarks`) and their words from `rule-fault-words.ts`; this file only draws them.
 */
import type { PointerEvent } from "react";
import { isGonePart } from "../sim/gone-parts.js";
import type { RuleFault } from "../sim/rule-faults.js";
import type { GameState, Program, RuleId } from "../sim/types.js";
import { ReactButton } from "./controls/react-button.js";
import {
  FAULT_MARK_RULE,
  ruleFaultWords,
  type CoveringRow,
} from "./rule-fault-words.js";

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
  if (found === null || isGonePart(found.rule.action)) return null;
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
  if (found === null || isGonePart(found.rule.action)) return null;
  const covering =
    fault.kind === "covered"
      ? (coveringRow(program, fault.by) ?? undefined)
      : undefined;
  return ruleFaultWords(fault, { name, action: found.rule.action, covering });
}

/**
 * The mark of rule `id`: a button that unfolds or folds its explanation, and says so to the reader of the
 * screen. A press on it begins no drag of the row, so the pointer event stops at the mark.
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
    <span
      className="rule-fault-mark"
      onPointerDown={(event: PointerEvent<HTMLSpanElement>) =>
        event.stopPropagation()
      }
    >
      <ReactButton
        text="!"
        kind="secondary"
        variant="square"
        label={FAULT_MARK_RULE}
        expanded={open}
        controls={open ? explanationId(id) : undefined}
        onClick={onToggle}
      />
    </span>
  );
}

/** The explanation of a rule's fault, a row of its own under the rule's row (`rule-list-rules`). */
export function FaultExplanation({ id, words }: { id: RuleId; words: string }) {
  return (
    <li className="rule-fault-explain" id={explanationId(id)}>
      {words}
    </li>
  );
}
