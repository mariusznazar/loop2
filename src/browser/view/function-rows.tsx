/**
 * The row of a rule with a function in the list of rules (D-1147): folded, one row with the name of the
 * function, the values of that use, the number of its rules, what its rules show in that use and, in a
 * map run, the rule that acts now and the next one; unfolded, the rules of the function under it, which
 * `function-editing.tsx` draws and changes. Nothing runs when the module is imported.
 */
import { filledRule, unfitRules } from "../sim/function-variables.js";
import {
  innerRuleOf,
  isFunctionUse,
  useCount,
} from "../sim/program-functions.js";
import { judgedRow } from "../sim/run-readouts.js";
import type { FunctionUse, ProgramFunction, RuleId } from "../sim/types.js";
import { DeletionLine } from "./change-marks.js";
import { GameIcon } from "./controls/react-game-icon.js";
import { FunctionRules } from "./function-editing.js";
import { functionLook } from "./icon-look.js";
import { useProgramKind } from "./program-kind.js";
import { FaultMark } from "./rule-fault.js";
import {
  faultedRule,
  plaqueWordsOf,
  ruleCountText,
  RuleFrame,
  SentenceParts,
  standingOf,
  type ListParts,
  type UseRowProps,
} from "./rule-row.js";
import { actionSentence, conditionParts } from "./rule-sentence.js";
import { valuePieces } from "./variable-words.js";

/**
 * „teraz: 2. {condition} → {action}” and „potem: …” under the folded row, each only where the rule the
 * row of the run names belongs to this use; the rule reads with the values of the use.
 */
function ActingLines({
  parts,
  user,
  held,
  use,
}: {
  parts: ListParts;
  user: RuleId;
  held: ProgramFunction;
  use: FunctionUse;
}) {
  const { rules } = held;
  const programKind = useProgramKind();
  const named = [
    ["teraz", parts.plaques.now],
    ["potem", parts.plaques.next],
  ] as const;
  return named.map(([word, id]) => {
    const inner = id === null ? null : innerRuleOf(id);
    if (inner === null || inner.user !== user) return null;
    const at = rules.findIndex((each) => each.id === inner.inner);
    if (at < 0) return null;
    const { condition, action } = filledRule(rules[at], held, use);
    return (
      <span className="rule-use-line" key={word}>
        {`${word}: ${at + 1}. `}
        <SentenceParts pieces={conditionParts(condition, programKind)} />
        {` → ${actionSentence(action)}`}
      </span>
    );
  });
}

/** The row of a use of a function and, while unfolded, the rows of its rules under it. */
export function UseRow({ parts, groupId, rule, number }: UseRowProps) {
  const use = isFunctionUse(rule.action) ? rule.action : null;
  const held = parts.functions?.find((each) => each.id === use?.use);
  const rules = held?.rules ?? [];
  const programKind = useProgramKind();
  const user = rule.id;
  const expanded = parts.unfolded.includes(user);
  const ofUse = (id: RuleId) => innerRuleOf(id)?.user === user;
  const judgement = parts.signs?.judgement;
  const judged =
    judgement && judgedRow(rule, groupId, parts.expanded, judgement);
  // The row of a use whose rule is under way is the running row, so it names no reason (D-308).
  const running = parts.signs?.running ?? null;
  const silent = expanded || (running !== null && ofUse(running));
  const faulted = expanded
    ? undefined
    : faultedRule(parts.expanded, parts.faults, rule);
  const values =
    held === undefined || use === null
      ? []
      : valuePieces(held, use, programKind, expanded);
  // A thing that does not fit stands in sight on the folded row, whatever the function does (D-310);
  // a gone value already stands in the row in its words (D-547).
  const unfit =
    expanded || held === undefined || use === null
      ? undefined
      : unfitRules(held, use)[0]?.reason;
  const judgedReason =
    silent || values.some((each) => each.gone && each.text === judged?.reason)
      ? null
      : judged?.reason;
  return (
    <>
      <RuleFrame
        parts={parts}
        id={user}
        number={number}
        condition={rule.condition}
        action={
          <>
            <span className="rule-action">
              <GameIcon {...functionLook()} />
              <span className="rule-action-words">
                {held?.name}
                <SentenceParts pieces={values} />
              </span>
            </span>
            <span className="rule-use-size">
              funkcja · {ruleCountText(rules.length)}
            </span>
          </>
        }
        // Unfolded, each rule of the function gives its own reason and carries its own signs.
        reason={unfit ?? judgedReason}
        bar={judged?.bar}
        standing={expanded ? "" : standingOf(parts.signs, ofUse)}
        plaqueWords={expanded ? [] : plaqueWordsOf(parts.plaques, ofUse)}
        mark={
          faulted === undefined ? null : (
            <FaultMark
              id={faulted}
              open={false}
              onToggle={() => parts.openUseFault(user, faulted)}
            />
          )
        }
        time={null}
        count={parts.counts === null ? null : useCount(parts.counts, user)}
        open={() => parts.onOpen({ groupId, ruleId: user })}
        collapser={{ expanded, onToggle: () => parts.toggleUse(user) }}
        below={
          expanded || held === undefined || use === null ? null : (
            <ActingLines parts={parts} user={user} held={held} use={use} />
          )
        }
      />
      <DeletionLine
        marks={parts.changes}
        within={`rule:${user}`}
        at={null}
        as="li"
      />
      {expanded && held !== undefined ? (
        <FunctionRules parts={parts} user={user} />
      ) : null}
    </>
  );
}
