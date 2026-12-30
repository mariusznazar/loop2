/**
 * The row of a rule with a function in the list of rules (D-1147): folded, one row with the name of the
 * function, the number of its rules, what its rules show in that use and, in a map run, the rule that
 * acts now and the next one; unfolded, the rules of the function under it, each drawn as a plain rule
 * (`rule-row.tsx`) under its composed number. The rules of a function are only read here. Nothing runs
 * when the module is imported.
 */
import { goneRuleReason } from "../sim/gone-parts.js";
import {
  innerRuleId,
  innerRuleOf,
  isFunctionUse,
  useCount,
  useJudgement,
} from "../sim/program-functions.js";
import type { RuleJudgement } from "../sim/program.js";
import type {
  GroupId,
  ProgramFunction,
  ProgramRule,
  RuleId,
} from "../sim/types.js";
import { GameIcon } from "./controls/react-game-icon.js";
import { functionLook } from "./icon-look.js";
import { useProgramKind } from "./program-kind.js";
import { FaultMark } from "./rule-fault.js";
import {
  faultedRule,
  plaqueWordsOf,
  ruleCountText,
  RuleFrame,
  RuleRow,
  standingOf,
  type ListParts,
  type UseRowProps,
} from "./rule-row.js";
import { actionSentence, conditionSentence } from "./rule-sentence.js";

/**
 * What the folded row shows of the use in the signs of a map run. A use whose own condition holds a
 * gone part is judged by its rules as not met, so it takes first what a plain rule with a gone part
 * takes: the amber bar, and no reason, since the words stand in the line (D-547).
 */
function judgedUse(
  parts: ListParts,
  groupId: GroupId,
  rule: ProgramRule,
): RuleJudgement | undefined {
  const judgement = parts.signs?.judgement;
  if (judgement === undefined) return undefined;
  if (goneRuleReason(rule) !== null && judgement.groups[groupId] !== "unmet")
    return { bar: "blocked", reason: null };
  return useJudgement(rule.id, parts.expanded, judgement);
}

/**
 * „teraz: 2. {condition} → {action}” and „potem: …” under the folded row, each only where the rule the
 * row of the run names belongs to this use.
 */
function ActingLines({
  parts,
  user,
  rules,
}: {
  parts: ListParts;
  user: RuleId;
  rules: ProgramFunction["rules"];
}) {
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
    const { condition, action } = rules[at];
    return (
      <span className="rule-use-line" key={word}>
        {`${word}: ${at + 1}. ${conditionSentence(condition, programKind)} → ${actionSentence(action)}`}
      </span>
    );
  });
}

/** The row of a use of a function and, while unfolded, the rows of its rules under it. */
export function UseRow({ parts, groupId, rule, number }: UseRowProps) {
  const use = isFunctionUse(rule.action) ? rule.action.use : null;
  const held = parts.functions?.find((each) => each.id === use);
  const rules = held?.rules ?? [];
  const user = rule.id;
  const expanded = parts.unfolded.includes(user);
  const ofUse = (id: RuleId) => innerRuleOf(id)?.user === user;
  const judged = judgedUse(parts, groupId, rule);
  const faulted = expanded
    ? undefined
    : faultedRule(parts.expanded, parts.faults, rule);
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
              {held?.name}
            </span>
            <span className="rule-use-size">
              funkcja · {ruleCountText(rules.length)}
            </span>
          </>
        }
        // Unfolded, each rule of the function gives its own reason and carries its own signs.
        reason={expanded ? null : judged?.reason}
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
          expanded ? null : (
            <ActingLines parts={parts} user={user} rules={rules} />
          )
        }
      />
      {expanded && rules.length > 0 ? (
        <li className="rule-inner">
          <ol className="rule-inner-list">
            {rules.map((own, index) => (
              <RuleRow
                key={own.id}
                parts={parts}
                groupId={groupId}
                rule={own}
                id={innerRuleId({ user, inner: own.id })}
                number={`${number}.${index + 1}`}
                inner
              />
            ))}
          </ol>
        </li>
      ) : null}
    </>
  );
}
