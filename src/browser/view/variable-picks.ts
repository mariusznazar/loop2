/**
 * The variables in the editing of a rule of a function (D-1203): the cells of the variables that stand
 * in the pick of a thing and at the number of a condition, the program after a variable is picked and the
 * program after a plain thing or number takes a variable's place. The editing of a rule of a program has
 * none. Nothing draws here and nothing runs when the module is imported.
 */
import type {
  ProgramKind,
  Condition,
  Action,
  GroupId,
  Program,
  VariableId,
} from "../sim/types.js";
import type { ItemId } from "../sim/data/items.js";
import { isGonePart } from "../sim/gone-parts.js";
import {
  markIn,
  variablesAt,
  type ValuePlace,
  withNextThing,
  withPlainAt,
  withVariableAt,
} from "../sim/variable-edits.js";
import { type ConditionPath, replaceRules } from "./condition-edits.js";
import { rowAt } from "./condition-field.js";
import { heldContent, type FunctionView } from "./function-editing.js";
import type { RuleField } from "./program-editor.js";
import { PICK_REASONS, type RulePickCell } from "./rule-picks.js";
import { showVariable } from "./variable-words.js";

/** Why a variable stands greyed (D-1203). */
const NO_THING_FITS = "żadna rzecz nie pasuje do wszystkich reguł z tą zmienną";

/** The rule of a function the editing changes, with the row of its condition that stands open. */
export type EditedPlace = {
  within: Pick<FunctionView, "held" | "use">;
  /** The function as a program of one group. */
  program: Program;
  groupId: GroupId;
  /** The place of the rule in its group; null for the group's own editing. */
  index: number | null;
  row: ConditionPath;
};

/** The cell of a variable: its name, and beside it the value of the use; null where no use gives one. */
export type VariableCell = RulePickCell<string> & {
  name: string;
  beside: string | null;
};

/** The variables of the picks of one editing. */
export type VariablePicks = {
  /**
   * The cells of the variables that may stand at `field`; none where nothing there can be one. `nth` tells
   * the things of „Idź” apart, the number of them standing for one more.
   */
  cells: (field: RuleField, nth?: number) => VariableCell[];
  pick: (field: RuleField, id: VariableId, nth?: number) => void;
};

/** The place `field` changes, with the part that holds it; null where it holds no thing or number there. */
function placeOf(
  { program, groupId, index, row }: EditedPlace,
  field: RuleField,
  nth: number,
): { place: ValuePlace; part: Condition | Action } | null {
  const rule =
    index === null
      ? undefined
      : program.groups.find((group) => group.id === groupId)?.rules[index];
  if (rule === undefined) return null;
  const { id: ruleId, action } = rule;
  if (field === "actionTarget")
    return "kind" in action && ("resource" in action || "item" in action)
      ? { place: { ruleId, at: "action", of: "thing", nth }, part: action }
      : null;
  if (field !== "conditionTarget" && field !== "number") return null;
  const part = rowAt(rule.condition, row);
  if (part === null || isGonePart(part)) return null;
  if (field === "number")
    return "value" in part
      ? { place: { ruleId, at: row, of: "number" }, part }
      : null;
  return "resource" in part || "item" in part
    ? { place: { ruleId, at: row, of: "thing" }, part }
    : null;
}

/**
 * The content of the function with the rules as the program shows them, under their numbers there, and with
 * the empty field of „Idź” where `place` is of it.
 */
function contentOf(
  { within, program, groupId }: EditedPlace,
  place: ValuePlace,
) {
  const { rules } = program.groups.find((group) => group.id === groupId)!;
  return {
    ...heldContent(within.held),
    rules: withNextThing(rules, place),
    nextRuleId: program.nextRuleId,
    kind: within.held.kind,
  };
}

/**
 * The program with `value` in place of the variable that stands at `field`; null where none stands there,
 * so that the pick goes on as that of a plain thing or number. A pick of the thing or number under the
 * mark takes the variable away too.
 */
export function withPlainPicked(
  edited: EditedPlace,
  field: RuleField,
  value: string | number,
  nth = 0,
): Program | null {
  const found = placeOf(edited, field, nth);
  if (found === null || markIn(found.part, found.place.of, nth) === undefined)
    return null;
  const { rules } = withPlainAt(
    contentOf(edited, found.place),
    found.place,
    value as ItemId | number,
  );
  return replaceRules(edited.program, edited.groupId, rules);
}

/**
 * The picks of the variables of the editing of `edited`: a cell reads the name of the variable, and where
 * the function is unfolded in a program also the value of that use (D-1203). `onCommit` takes the program
 * with the variable in place, and nothing where the variable stands there already.
 */
export function variablePicks(
  edited: EditedPlace,
  programKind: ProgramKind,
  onCommit: (program: Program, field: RuleField) => void,
): VariablePicks {
  const { held, use } = edited.within;
  const words = use === null ? null : showVariable({ held, use }, programKind);
  return {
    cells: (field, nth = 0) => {
      const found = placeOf(edited, field, nth);
      if (found === null) return [];
      const mark = markIn(found.part, found.place.of, nth);
      return variablesAt(contentOf(edited, found.place), found.place).map(
        ({ variable: { id, name }, fits, standsBeside }) => {
          const unfit = standsBeside ? PICK_REASONS.onList : NO_THING_FITS;
          const beside = words === null ? null : words(id)!.text;
          return {
            value: String(id),
            name,
            beside,
            label: beside === null ? name : `${name} — ${beside}`,
            chosen: id === mark,
            greyed: !fits,
            reason: fits ? null : unfit,
            time: null,
            note: null,
          };
        },
      );
    },
    pick: (field, id, nth = 0) => {
      const found = placeOf(edited, field, nth);
      if (found === null || markIn(found.part, found.place.of, nth) === id)
        return;
      const { rules } = withVariableAt(
        contentOf(edited, found.place),
        found.place,
        id,
      );
      onCommit(replaceRules(edited.program, edited.groupId, rules), field);
    },
  };
}
