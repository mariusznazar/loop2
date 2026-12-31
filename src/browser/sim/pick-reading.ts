import { expandedProgram } from "./program-functions.js";
import { ruleSigns } from "./run-readouts.js";
import type { GameState, GroupId, RuleId } from "./types.js";

/**
 * One row of the program as the pick reads it, with what the pick found there: a rule group whose
 * condition holds or is skipped, a rule whose condition does not hold, a rule that cannot start, the
 * rule that wins.
 */
export type PickRow =
  | { kind: "group"; id: GroupId; found: "holds" | "skipped" }
  | { kind: "rule"; id: RuleId; found: "doesNotHold" | "cannotStart" | "wins" };

/**
 * The rule groups and program rules of the copy of the map run in the order the pick reads them, each
 * with what the pick found (D-518): a group is read, then, where its condition holds, its rules one by
 * one, and a group whose condition does not hold is skipped with its rules unread. The reading ends at
 * the rule that wins, and where none wins, after the last row the pick read. Every found comes from
 * the judging `ruleSigns` gives, the one function that picks the rule (`rule-state-from-pick`). The
 * rows of a use of a function are those of its rules, under their composed numbers (D-1141). Null
 * without a map run. Inputs are not changed.
 */
export function readPick(state: GameState): PickRow[] | null {
  const run = state.run;
  const signs = ruleSigns(state);
  if (!run || !signs) return null;
  // The reading is of the character's turn alone, so a rule that defends cannot start in it.
  const { groups, rules, winner } = signs.pick;
  const rows: PickRow[] = [];
  const { program, functions } = run.copy;
  for (const group of expandedProgram(program, functions).groups) {
    if (groups[group.id] === "unmet") {
      rows.push({ kind: "group", id: group.id, found: "skipped" });
      continue;
    }
    rows.push({ kind: "group", id: group.id, found: "holds" });
    for (const rule of group.rules) {
      if (winner?.id === rule.id) {
        rows.push({ kind: "rule", id: rule.id, found: "wins" });
        return rows;
      }
      rows.push({
        kind: "rule",
        id: rule.id,
        found: rules[rule.id].bar === "blocked" ? "cannotStart" : "doesNotHold",
      });
    }
  }
  return rows;
}
