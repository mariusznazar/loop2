/**
 * The row of a rule with a function in the list of rules (D-1147): folded, one row with the name of the
 * function, the values of that use, the number of its rules, what its rules show in that use and, in a
 * map run, one line with its reason or the rule that acts (D-1373); unfolded, the rules of the function under it, which
 * `function-editing.tsx` draws and changes. Nothing runs when the module is imported.
 */
import { filledRule } from "../sim/function-variables.js";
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
  type PlaqueRules,
  ruleCountText,
  RuleFrame,
  SentenceParts,
  standingOf,
  type ListParts,
  type UseRowProps,
} from "./rule-row.js";
import { ruleOfUse, useReason } from "./rule-reasons.js";
import { actionSentence } from "./rule-sentence.js";
import { valuePieces } from "./variable-words.js";

/**
 * The line under the name of a folded function (D-1373): why it cannot start, else the number and the
 * action of its rule that acts now, or of the next one where none does, the action with the values of the
 * use. The program of a map run draws the line empty too, so that what fills it moves nothing (D-1370).
 */
function UseLine({
  parts,
  user,
  held,
  use,
  reason,
}: {
  parts: ListParts;
  user: RuleId;
  held: ProgramFunction | undefined;
  use: FunctionUse | null;
  reason: string | null;
}) {
  if (reason !== null)
    return <span className="rule-use-line rule-reason">{reason}</span>;
  if (parts.signs === null) return null;
  const named = [parts.plaques.now, parts.plaques.next].find((id) =>
    ruleOfUse(user, id),
  );
  const inner = named == null ? undefined : innerRuleOf(named)?.inner;
  const at = held?.rules.findIndex((each) => each.id === inner) ?? -1;
  return (
    <span className="rule-use-line">
      {held === undefined || use === null || at < 0
        ? null
        : `${at + 1}. ${actionSentence(filledRule(held.rules[at], held, use).action)}`}
    </span>
  );
}

/**
 * The plaques of the folded row: where two rules of the function act, one now and another next, „teraz”
 * alone, since the line under the name tells of that rule only (D-1373).
 */
function plaqueWordsOfUse(plaques: PlaqueRules, user: RuleId): string[] {
  const words = plaqueWordsOf(plaques, (id) => ruleOfUse(user, id));
  return words.length > 1 && plaques.now !== plaques.next ? ["teraz"] : words;
}

/** The row of a use of a function and, while unfolded, the rows of its rules under it. */
export function UseRow({ parts, groupId, rule, number }: UseRowProps) {
  const use = isFunctionUse(rule.action) ? rule.action : null;
  const held = parts.functions?.find((each) => each.id === use?.use);
  const rules = held?.rules ?? [];
  const programKind = useProgramKind();
  const user = rule.id;
  const expanded = parts.unfolded.includes(user);
  const ofUse = (id: RuleId) => ruleOfUse(user, id);
  const judgement = parts.signs?.judgement;
  const judged =
    judgement && judgedRow(rule, groupId, parts.expanded, judgement);
  const faulted = expanded
    ? undefined
    : faultedRule(parts.expanded, parts.faults, rule);
  const values =
    held === undefined || use === null
      ? []
      : valuePieces(held, use, programKind, expanded);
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
        bar={judged?.bar}
        standing={expanded ? "" : standingOf(parts.signs, ofUse)}
        plaqueWords={expanded ? [] : plaqueWordsOfUse(parts.plaques, user)}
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
        // Unfolded, each rule of the function gives its own reason and carries its own signs.
        below={
          expanded ? null : (
            <UseLine
              parts={parts}
              user={user}
              held={held}
              use={use}
              reason={useReason(parts.signs, rule, held, judged, programKind)}
            />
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
