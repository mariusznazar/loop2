/**
 * The field „Warunek” of the window of a rule and of a rule group as a list (D-288, D-306): over each
 * list of two parts or more the switch „wszystkie / którykolwiek”, two halves of the shared button, the
 * chosen one selected in its group (D-44); under it the parts, each after the word of the list's
 * connective, „i” or „lub”, the first after none; a row is the shared button with the sentence of its
 * condition, and a bracket, a list in a list, stands as a list of its own, which the stylesheet sets in
 * with a line at its left (`program-panel.css`), up to the fourth list; a deeper list stands at the
 * indent of the list it is in and writes its depth. Under each list, the whole condition and each
 * bracket, „+ warunek” and „+ nawias”, at its indent. A condition of one row is a list of that row, with no
 * switch. One row stands open at a time, selected in its group, and under it stands what the window
 * gives it to unfold — its pick of a condition, its number and its target. A row or a list is named by
 * its address, the path of `condition-edits.ts`. The window (`rule-panel.tsx`) holds which row is open
 * and makes the edits; this module draws the list and tells it the row tapped, the half of a switch
 * pressed and the list whose „+ warunek” or „+ nawias” was pressed, and gives it the program of such an
 * addition with the address of the new row. Nothing runs when the module is imported.
 */
import type { ReactNode } from "react";
import { CONNECTIVES, type ConnectiveId } from "../sim/data/conditions.js";
import type {
  Condition,
  GroupId,
  JoinedCondition,
  Program,
  ProgramRule,
} from "../sim/types.js";
import {
  type ConditionPath,
  withConditionBracket,
  withConditionRow,
} from "./condition-edits.js";
import { ReactButton } from "./controls/react-button.js";
import {
  conditionFields,
  ruleFields,
  type RuleField,
} from "./program-editor.js";
import { FIELD_LABELS } from "./rule-pick.js";
import { conditionSentence } from "./rule-sentence.js";

/** The condition of the closed list in the row at `path` of `condition`; null where the path names no row. */
export function rowAt(
  condition: JoinedCondition,
  path: ConditionPath,
): Condition | null {
  let part: JoinedCondition | undefined = condition;
  for (const at of path)
    part = part !== undefined && "parts" in part ? part.parts[at] : undefined;
  return part !== undefined && "kind" in part ? part : null;
}

/** The first row of `condition` in the order its sentence reads, into brackets. */
function firstRow(condition: JoinedCondition): ConditionPath {
  if ("kind" in condition) return [];
  const first = condition.parts[0];
  return first === undefined ? [] : [0, ...firstRow(first)];
}

/** The row the window stands open on: `wanted` where it still names a row of `condition`, otherwise the first. */
export function openRowOf(
  condition: JoinedCondition,
  wanted: ConditionPath | null,
): ConditionPath {
  return wanted !== null && rowAt(condition, wanted) !== null
    ? wanted
    : firstRow(condition);
}

/** The fields of the row of the closed list itself: its pick, its number and its target. */
export function inRow(field: RuleField): boolean {
  return (
    field === "condition" || field === "number" || field === "conditionTarget"
  );
}

/**
 * The fields of the window in the order the player moves through them (D-306): those of the open row
 * `row` — its condition, its number and its target, each only where it has one — then, for a rule, its
 * action and the action's target.
 */
export function windowFields(
  row: Condition | null,
  rule: ProgramRule | undefined,
): RuleField[] {
  return [
    ...(row === null ? [] : conditionFields(row)),
    ...(rule === undefined
      ? []
      : ruleFields(rule).filter((field) => !inRow(field))),
  ];
}

/**
 * The deepest list that stands set in from the list it is in, the whole condition counting as the
 * first: at a page area 360 px wide a fifth list set in once more leaves its switch wider than its
 * frame (D-396), so a deeper list stands at the indent of the list it is in and writes its depth.
 */
const INDENTED_LEVELS = 4;

/** Whether the list at `path`, the whole condition at the empty path, stands deeper than the indent grows. */
const pastIndent = (path: ConditionPath): boolean =>
  path.length + 1 > INDENTED_LEVELS;

function samePath(a: ConditionPath, b: ConditionPath): boolean {
  return a.length === b.length && a.every((at, place) => at === b[place]);
}

/**
 * „+ warunek” (a row „Zawsze”) or, with `bracket`, „+ nawias” (a bracket of one row „Zawsze”) under
 * the list at `path` of the condition of the rule `index` of `groupId`, null for the group's own: the
 * program the edit gives and the address of the new row, which stands at the end of that list, in
 * the new bracket for „+ nawias”. Null where the edit changes nothing, as past the depth the program
 * check reads.
 */
export function addedPart(
  program: Program,
  groupId: GroupId,
  index: number | null,
  path: ConditionPath,
  bracket: boolean,
): { program: Program; row: ConditionPath } | null {
  const next = (bracket ? withConditionBracket : withConditionRow)(
    program,
    groupId,
    index,
    path,
  );
  const group = next?.groups.find((each) => each.id === groupId);
  let list = index === null ? group?.condition : group?.rules[index]?.condition;
  for (const at of path)
    list = list !== undefined && "parts" in list ? list.parts[at] : undefined;
  if (next === null || list === undefined || !("parts" in list)) return null;
  const end = [...path, list.parts.length - 1];
  return { program: next, row: bracket ? [...end, 0] : end };
}

/**
 * What every list of the field reads: the row open, what it unfolds, and where a tap, a switch and
 * „+ warunek” or „+ nawias” go.
 */
type ListShared = {
  open: ConditionPath;
  unfolded: ReactNode;
  onOpenRow: (path: ConditionPath) => void;
  onSwitch: (path: ConditionPath, connective: ConnectiveId) => void;
  onAdd: (path: ConditionPath, bracket: boolean) => void;
};

/**
 * „+ warunek” and „+ nawias” of the list at `path`, two plain shared buttons (D-44) side by side
 * under its parts, at its indent. Neither is ever off: an edit past the depth the check reads changes
 * nothing (D-491).
 */
function ConditionAdds({
  path,
  onAdd,
}: {
  path: ConditionPath;
  onAdd: ListShared["onAdd"];
}) {
  return (
    <div className="condition-adds">
      <ReactButton text="+ warunek" onClick={() => onAdd(path, false)} />
      <ReactButton text="+ nawias" onClick={() => onAdd(path, true)} />
    </div>
  );
}

/** The switch „wszystkie / którykolwiek” of the list at `path`, its chosen half selected in its group. */
function ConnectiveSwitch({
  connective,
  path,
  onSwitch,
}: {
  connective: ConnectiveId;
  path: ConditionPath;
  onSwitch: ListShared["onSwitch"];
}) {
  const ids = Object.keys(CONNECTIVES) as ConnectiveId[];
  return (
    <div className="condition-switch" role="group" aria-label="Łącznik">
      {ids.map((id) => (
        <ReactButton
          key={id}
          text={CONNECTIVES[id].label}
          selected={id === connective}
          onClick={() => onSwitch(path, id)}
        />
      ))}
    </div>
  );
}

/** One row: the button with its sentence, and under it, while it stands open, what it unfolds. */
function ConditionRow({
  row,
  path,
  open,
  unfolded,
  onOpenRow,
}: ListShared & { row: Condition; path: ConditionPath }) {
  const isOpen = samePath(path, open);
  return (
    <>
      <ReactButton
        text={conditionSentence(row)}
        selected={isOpen}
        expanded={isOpen}
        onClick={() => onOpenRow(path)}
      />
      {isOpen ? <div className="condition-open">{unfolded}</div> : null}
    </>
  );
}

/**
 * The list at `path`: the whole condition at the top, a bracket below it. A condition of one row is a
 * list of that row, whose path stays the path of the whole condition. A list deeper than the indent
 * grows writes its depth at its top, „poziom {n}”, the whole condition counting as the first.
 */
function ConditionList({
  list,
  path,
  ...shared
}: ListShared & { list: JoinedCondition; path: ConditionPath }) {
  const joined = "parts" in list;
  const parts = joined ? list.parts : [list];
  const connective = joined ? list.connective : "all";
  const deep = pastIndent(path);
  return (
    <div
      className={[
        "condition-list",
        path.length === 0 ? null : "condition-bracket",
        deep ? "condition-deep" : null,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {deep ? (
        <span className="condition-depth">poziom {path.length + 1}</span>
      ) : null}
      {parts.length > 1 ? (
        <ConnectiveSwitch
          connective={connective}
          path={path}
          onSwitch={shared.onSwitch}
        />
      ) : null}
      {parts.map((part, at) => {
        const partPath = joined ? [...path, at] : path;
        const deepPart = "parts" in part && pastIndent(partPath);
        return (
          <div
            className={
              deepPart ? "condition-item condition-item-deep" : "condition-item"
            }
            key={at}
          >
            <span className="condition-connective">
              {at === 0 ? "" : CONNECTIVES[connective].word}
            </span>
            <div className="condition-body">
              {"parts" in part ? (
                <ConditionList list={part} path={partPath} {...shared} />
              ) : (
                <ConditionRow row={part} path={partPath} {...shared} />
              )}
            </div>
          </div>
        );
      })}
      <ConditionAdds path={path} onAdd={shared.onAdd} />
    </div>
  );
}

/**
 * The field „Warunek”: its label and the list of `condition`, the row at `open` open with `children`
 * under it.
 */
export function ConditionField({
  condition,
  open,
  children,
  onOpenRow,
  onSwitch,
  onAdd,
}: {
  condition: JoinedCondition;
  open: ConditionPath;
  children: ReactNode;
  onOpenRow: ListShared["onOpenRow"];
  onSwitch: ListShared["onSwitch"];
  onAdd: ListShared["onAdd"];
}) {
  return (
    <div className="rule-panel-field">
      <span className="rule-panel-label">{FIELD_LABELS.condition}</span>
      <ConditionList
        list={condition}
        path={[]}
        open={open}
        unfolded={children}
        onOpenRow={onOpenRow}
        onSwitch={onSwitch}
        onAdd={onAdd}
      />
    </div>
  );
}
