/**
 * The field „Warunek” of the window of a rule and of a rule group as a list (D-288, D-306): over each
 * list of two parts or more the switch „wszystkie / którykolwiek”, two halves of the shared button as
 * pills, the chosen one selected in its group (D-44); under it the parts, each after the word of the list's
 * connective, „i” or „lub”, the first after none; a row is the shared button with the sentence of its
 * condition, and a bracket, a list in a list, stands as a list of its own, which the stylesheet sets in
 * with a line at its left (`program-panel.css`), up to the fourth list; a deeper list stands at the
 * indent of the list it is in and writes its depth. Under each list, the whole condition and each
 * bracket, „+ warunek” and „+ nawias”, at its indent. A condition of one row is a list of that row, with no
 * switch. One row stands open at a time, selected in its group, and under it stands what the window
 * gives it to unfold — its pick of a condition, its number and its target — and, at its end, the
 * controls of the row: „↑” and „↓” as squares, which move it one place within its list, „W nawias”,
 * which puts it alone into a new bracket, and the destructive „Usuń warunek”, the last two small. Under the switch of each list of two
 * parts or more stands its „W nawias”, which puts the list into a new list holding it alone, and at the
 * head of each bracket the destructive „Usuń nawias” (D-288, D-507). These controls stand in every
 * layout, under names other than „W górę”, „W dół” and „Usuń” of the rule; an arrow at an end of its
 * list and „Usuń warunek” of the only row stand off, and „Usuń nawias” of a bracket that holds the
 * whole condition takes off its parentheses alone, keeping its rows. A row or a list is named by its
 * address, the path of `condition-edits.ts`, which the stylesheet does not read and the field finds
 * its controls by. The window (`rule-panel.tsx`) holds which row is open and on which field; this module
 * makes the edits of the list and hands each program to the window, with the address the open row
 * stands at after it: the same field after „W nawias” and an arrow, as a rule moved by an arrow keeps
 * its field (D-306); a deleted open row gives way to the row that takes the focus, else to the first. A
 * deletion asks nothing (D-303), and the focus goes to the row now in the place of the part deleted,
 * else to the row before it, else to „+ warunek” of its list (styleguide rule "Focus does not fall to
 * the page"); where only the parentheses go, the open row stays open on its field and the focus goes
 * to the first row the bracket held; after „W nawias” and an arrow it stays on the control pressed in its new place, or on the
 * other arrow where the one pressed stands off now. The focus waits until the window draws the program
 * the edit made, which the screen of a map run draws a moment later. Nothing runs when the module is
 * imported.
 */
import { type ReactNode, type RefObject, useLayoutEffect, useRef } from "react";
import { CONNECTIVES, type ConnectiveId } from "../sim/data/conditions.js";
import { sameData } from "../sim/programs.js";
import type {
  Condition,
  GroupId,
  JoinedCondition,
  Program,
  ProgramRule,
} from "../sim/types.js";
import {
  type ConditionPath,
  holdsWholeCondition,
  withConditionBracket,
  withConditionConnective,
  withConditionRow,
  withConditionRowMoved,
  withConditionWrapped,
  withoutConditionBracket,
  withoutConditionRow,
} from "./condition-edits.js";
import { ReactButton } from "./controls/react-button.js";
import {
  conditionFields,
  ruleFields,
  type RuleField,
} from "./program-editor.js";
import { FIELD_LABELS } from "./rule-pick.js";
import { conditionSentence } from "./rule-sentence.js";

/** The part of `condition` at `path`, a row or a list; none where the path names nothing. */
function partAt(
  condition: JoinedCondition,
  path: ConditionPath,
): JoinedCondition | undefined {
  let part: JoinedCondition | undefined = condition;
  for (const at of path)
    part = part !== undefined && "parts" in part ? part.parts[at] : undefined;
  return part;
}

/** The condition of the closed list in the row at `path` of `condition`; null where the path names no row. */
export function rowAt(
  condition: JoinedCondition,
  path: ConditionPath,
): Condition | null {
  const part = partAt(condition, path);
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

/** Whether `path` is `prefix` or stands within the part at `prefix`. */
function startsWith(path: ConditionPath, prefix: ConditionPath): boolean {
  return samePath(path.slice(0, prefix.length), prefix);
}

/** The address as the field writes it on its lists and parts, the parts' indices joined by a dot. */
const addressOf = (path: ConditionPath): string => path.join(".");

/** The condition of the rule `index` of `groupId` in `program`, or the group's own for a null index. */
function conditionIn(
  program: Program,
  groupId: GroupId,
  index: number | null,
): JoinedCondition | undefined {
  const group = program.groups.find((each) => each.id === groupId);
  return index === null ? group?.condition : group?.rules[index]?.condition;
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
  if (next === null) return null;
  const condition = conditionIn(next, groupId, index);
  const list = condition && partAt(condition, path);
  if (list === undefined || !("parts" in list)) return null;
  const end = [...path, list.parts.length - 1];
  return { program: next, row: bracket ? [...end, 0] : end };
}

/**
 * The part a deletion at `path` of `whole` takes out: the part itself, or the bracket around it that
 * it leaves empty, and so on up while each is the only part of its list.
 */
function removedPart(
  whole: JoinedCondition,
  path: ConditionPath,
): ConditionPath {
  let removed = path;
  for (;;) {
    const list = partAt(whole, removed.slice(0, -1));
    if (removed.length < 2 || !list || !("parts" in list)) return removed;
    if (list.parts.length > 1) return removed;
    removed = removed.slice(0, -1);
  }
}

/**
 * Where the part at `path` of `whole` stands in `next`, the condition once the part at `removed` is
 * out: the parts after it in its list one place up, and every part at the empty path where a list at
 * the top left with one row has given way to that row. Null for a part within the one removed.
 */
function pathAfterRemoval(
  next: JoinedCondition,
  removed: ConditionPath,
  path: ConditionPath,
): ConditionPath | null {
  if (startsWith(path, removed)) return null;
  if ("kind" in next) return [];
  const list = removed.length - 1;
  const at = path[list];
  return startsWith(path, removed.slice(0, -1)) &&
    at !== undefined &&
    at > removed[list]
    ? [...path.slice(0, list), at - 1, ...path.slice(list + 1)]
    : path;
}

/**
 * Where the focus goes once the part at `removed` of `whole` is out: the row now in its place, else
 * the row before it, else „+ warunek” of its list, each by its address in `next`.
 */
function focusAfterRemoval(
  whole: JoinedCondition,
  next: JoinedCondition,
  removed: ConditionPath,
): { row: ConditionPath } | { list: ConditionPath } {
  const listPath = removed.slice(0, -1);
  const at = removed[removed.length - 1];
  const list = partAt(whole, listPath);
  const parts = list && "parts" in list ? list.parts : [];
  for (const near of [at + 1, at - 1]) {
    const part = parts[near];
    const placed =
      part && "kind" in part
        ? pathAfterRemoval(next, removed, [...listPath, near])
        : null;
    if (placed !== null) return { row: placed };
  }
  return { list: pathAfterRemoval(next, removed, listPath) ?? [] };
}

/**
 * Where the part at `path` of the condition stands in `next`, once the parentheses of the bracket at
 * `bracket`, which holds the whole condition, are gone: its parts in the place of the list that held
 * it alone, and every part at the empty path where the condition is now one row.
 */
function pathAfterUnwrap(
  next: JoinedCondition,
  bracket: ConditionPath,
  path: ConditionPath,
): ConditionPath {
  return "kind" in next
    ? []
    : [...bracket.slice(0, -1), ...path.slice(bracket.length)];
}

/** The button of the row at `path` in the field `own`. */
const rowButton = (own: HTMLElement, path: ConditionPath) =>
  own.querySelector<HTMLElement>(
    `.condition-item[data-path="${addressOf(path)}"] > .condition-body > .button`,
  );

/** The control named `name` of the list at `path`, or of its pair „+ warunek” and „+ nawias”. */
const listButton = (own: HTMLElement, path: ConditionPath, name: string) => {
  const list = `.condition-list[data-path="${addressOf(path)}"]`;
  return (
    [
      ...own.querySelectorAll<HTMLButtonElement>(
        `${list} > .condition-list-controls > .button, ${list} > .condition-adds > .button`,
      ),
    ].find(
      (button) =>
        (button.getAttribute("aria-label") ?? button.textContent) === name,
    ) ?? null
  );
};

/** The control of the open row labelled `label`. */
const rowControl = (own: HTMLElement, label: string) =>
  own.querySelector<HTMLButtonElement>(
    `.condition-row-controls .button[aria-label="${label}"]`,
  );

/**
 * The focus an edit asks for, given once the window draws `to`, the condition the edit made, with the
 * row at `open` open: the element `find` reads in the field. It is dropped where the window draws
 * a condition that is neither `to` nor `from`, the condition before the edit.
 */
type WantedFocus = {
  from: JoinedCondition;
  to: JoinedCondition;
  open: ConditionPath;
  find: (own: HTMLElement) => HTMLElement | null;
};

/** What the field gives each of its lists: the edits and what the controls read. */
type FieldActs = {
  openRow: (path: ConditionPath) => void;
  switchList: (path: ConditionPath, connective: ConnectiveId) => void;
  add: (path: ConditionPath, bracket: boolean) => void;
  /** Whether the row at `path` has a part before it (`up`) and after it (`down`) in its list. */
  arrows: (path: ConditionPath) => { up: boolean; down: boolean };
  move: (path: ConditionPath, step: -1 | 1) => void;
  /** „W nawias” of the row (`row`) or of the list at `path`. */
  wrap: (path: ConditionPath, row: boolean) => void;
  /**
   * Whether the row, or with `bracket` the bracket, at `path` can go: the condition is never left
   * empty, and a bracket that holds it whole loses its parentheses alone.
   */
  removable: (path: ConditionPath, bracket: boolean) => boolean;
  remove: (path: ConditionPath, bracket: boolean) => void;
};

/** What the window gives the field: the rule or the group, and where its changes go. */
type ConditionFieldProps = {
  condition: JoinedCondition;
  /** The address of the open row. */
  open: ConditionPath;
  /** What the open row unfolds: its pick, its number and its target. */
  children: ReactNode;
  program: Program;
  groupId: GroupId;
  /** The rule's place in its group; null for the group's own condition. */
  index: number | null;
  /** Called with the whole new program after each change. */
  onCommit: (program: Program) => void;
  /** A tap on the row at `path`, or a row just added there: it opens on its pick of a condition, the focus going there. */
  onOpenRow: (path: ConditionPath) => void;
  /**
   * The open row now stands at `path`: with `keep`, on the field and the cell it stood on; otherwise
   * on its pick of a condition, the focus left to the field.
   */
  onPlaceRow: (path: ConditionPath, keep: boolean) => void;
};

/** The edits of the field's lists, each handing the window its program, the open row's place and the focus wanted. */
function fieldActs(
  field: ConditionFieldProps,
  wanted: RefObject<WantedFocus | null>,
): FieldActs {
  const { condition, open, program, groupId, index, onCommit } = field;
  const handOver = (
    next: Program,
    placed: ConditionPath,
    keep: boolean,
    find: WantedFocus["find"],
  ): void => {
    const to = conditionIn(next, groupId, index) ?? condition;
    wanted.current = { from: condition, to, open: placed, find };
    field.onPlaceRow(placed, keep);
    onCommit(next);
  };
  return {
    openRow: field.onOpenRow,
    switchList(path, connective) {
      const next = withConditionConnective(
        program,
        groupId,
        index,
        path,
        connective,
      );
      if (next !== null) onCommit(next);
    },
    add(path, bracket) {
      const added = addedPart(program, groupId, index, path, bracket);
      if (added === null) return;
      field.onOpenRow(added.row);
      onCommit(added.program);
    },
    arrows(path) {
      const at = path[path.length - 1];
      const list = partAt(condition, path.slice(0, -1));
      const size = list && "parts" in list ? list.parts.length : 0;
      return {
        up: at !== undefined && at > 0,
        down: at !== undefined && at < size - 1,
      };
    },
    move(path, step) {
      const next = withConditionRowMoved(program, groupId, index, path, step);
      if (next === null) return;
      const [pressed, other] =
        step === -1
          ? ["Warunek w górę", "Warunek w dół"]
          : ["Warunek w dół", "Warunek w górę"];
      const placed = [...path.slice(0, -1), path[path.length - 1] + step];
      handOver(next, placed, true, (own) => {
        const arrow = rowControl(own, pressed);
        return arrow !== null && !arrow.disabled
          ? arrow
          : rowControl(own, other);
      });
    },
    wrap(path, row) {
      const next = withConditionWrapped(program, groupId, index, path);
      if (next === null) return;
      if (row) {
        const placed = path.length === 0 ? [0, 0] : [...path, 0];
        handOver(next, placed, true, (own) =>
          rowControl(own, "Warunek w nawias"),
        );
        return;
      }
      const placed = startsWith(open, path)
        ? [...path, 0, ...open.slice(path.length)]
        : open;
      handOver(next, placed, true, (own) =>
        listButton(own, [...path, 0], "Lista w nawias"),
      );
    },
    removable(path, bracket) {
      return (
        (bracket ? withoutConditionBracket : withoutConditionRow)(
          program,
          groupId,
          index,
          path,
        ) !== null
      );
    },
    remove(path, bracket) {
      const next = (bracket ? withoutConditionBracket : withoutConditionRow)(
        program,
        groupId,
        index,
        path,
      );
      if (next === null) return;
      const after = conditionIn(next, groupId, index);
      if (after === undefined) return;
      if (bracket && holdsWholeCondition(condition, path)) {
        // Only the parentheses went: the open row stays open on its field, and the focus goes to the
        // first row of what the bracket held.
        const first = pathAfterUnwrap(after, path, [
          ...path,
          ...firstRow(partAt(condition, path) ?? condition),
        ]);
        handOver(next, pathAfterUnwrap(after, path, open), true, (own) =>
          rowButton(own, first),
        );
        return;
      }
      const removed = removedPart(condition, path);
      const focus = focusAfterRemoval(condition, after, removed);
      const kept = pathAfterRemoval(after, removed, open);
      const placed = kept ?? ("row" in focus ? focus.row : firstRow(after));
      handOver(next, placed, kept !== null, (own) =>
        "row" in focus
          ? rowButton(own, focus.row)
          : listButton(own, focus.list, "+ warunek"),
      );
    },
  };
}

/** What every list of the field reads: the row open, what it unfolds, and the edits of the field. */
type ListShared = {
  open: ConditionPath;
  unfolded: ReactNode;
  acts: FieldActs;
};

/**
 * „+ warunek” and „+ nawias” of the list at `path`, two small shared buttons (D-44) side by side
 * under its parts, at its indent. Neither is ever off: an edit past the depth the check reads changes
 * nothing (D-491).
 */
function ConditionAdds({
  path,
  acts,
}: {
  path: ConditionPath;
  acts: FieldActs;
}) {
  return (
    <div className="condition-adds">
      <ReactButton
        text="+ warunek"
        variant="small"
        onClick={() => acts.add(path, false)}
      />
      <ReactButton
        text="+ nawias"
        variant="small"
        onClick={() => acts.add(path, true)}
      />
    </div>
  );
}

/**
 * The controls of the list at `path` as a whole, under its switch: „W nawias” of a list of two parts
 * or more, never off as „+ nawias” is not, and the destructive „Usuń nawias” of a bracket, never off,
 * since where the bracket holds the whole condition it takes off the parentheses alone. None for a
 * condition of one row or a list at the top of one part.
 */
function ListControls({
  path,
  parts,
  acts,
}: {
  path: ConditionPath;
  parts: number;
  acts: FieldActs;
}) {
  const bracket = path.length > 0;
  if (parts < 2 && !bracket) return null;
  return (
    <div className="condition-list-controls">
      {parts < 2 ? null : (
        <ReactButton
          text="W nawias"
          label="Lista w nawias"
          variant="small"
          onClick={() => acts.wrap(path, false)}
        />
      )}
      {bracket ? (
        <ReactButton
          text="Usuń nawias"
          kind="destructive"
          variant="small"
          disabled={!acts.removable(path, true)}
          onClick={() => acts.remove(path, true)}
        />
      ) : null}
    </div>
  );
}

/**
 * The controls of the open row at `path`, at the end of what it unfolds: „↑” and „↓”, off at the ends
 * of its list, and „W nawias”, never off, together, then the destructive „Usuń warunek”, off for the
 * only row of the condition.
 */
function RowControls({ path, acts }: { path: ConditionPath; acts: FieldActs }) {
  const { up, down } = acts.arrows(path);
  return (
    <div className="condition-row-controls">
      <span className="condition-row-moves">
        <ReactButton
          text="↑"
          label="Warunek w górę"
          variant="square"
          disabled={!up}
          onClick={() => acts.move(path, -1)}
        />
        <ReactButton
          text="↓"
          label="Warunek w dół"
          variant="square"
          disabled={!down}
          onClick={() => acts.move(path, 1)}
        />
        <ReactButton
          text="W nawias"
          label="Warunek w nawias"
          variant="small"
          onClick={() => acts.wrap(path, true)}
        />
      </span>
      <ReactButton
        text="Usuń warunek"
        kind="destructive"
        variant="small"
        disabled={!acts.removable(path, false)}
        onClick={() => acts.remove(path, false)}
      />
    </div>
  );
}

/** The switch „wszystkie / którykolwiek” of the list at `path`, its chosen half selected in its group. */
function ConnectiveSwitch({
  connective,
  path,
  acts,
}: {
  connective: ConnectiveId;
  path: ConditionPath;
  acts: FieldActs;
}) {
  const ids = Object.keys(CONNECTIVES) as ConnectiveId[];
  return (
    <div className="condition-switch" role="group" aria-label="Łącznik">
      {ids.map((id) => (
        <ReactButton
          key={id}
          text={CONNECTIVES[id].label}
          variant="combiner-pill"
          selected={id === connective}
          onClick={() => acts.switchList(path, id)}
        />
      ))}
    </div>
  );
}

/** One row: the button with its sentence, and under it, while it stands open, what it unfolds and its controls. */
function ConditionRow({
  row,
  path,
  open,
  unfolded,
  acts,
}: ListShared & { row: Condition; path: ConditionPath }) {
  const isOpen = samePath(path, open);
  return (
    <>
      <ReactButton
        text={conditionSentence(row)}
        selected={isOpen}
        expanded={isOpen}
        onClick={() => acts.openRow(path)}
      />
      {isOpen ? (
        <div className="condition-open">
          {unfolded}
          <RowControls path={path} acts={acts} />
        </div>
      ) : null}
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
      data-path={addressOf(path)}
    >
      {deep ? (
        <span className="condition-depth">poziom {path.length + 1}</span>
      ) : null}
      {parts.length > 1 ? (
        <ConnectiveSwitch
          connective={connective}
          path={path}
          acts={shared.acts}
        />
      ) : null}
      <ListControls path={path} parts={parts.length} acts={shared.acts} />
      {parts.map((part, at) => {
        const partPath = joined ? [...path, at] : path;
        const deepPart = "parts" in part && pastIndent(partPath);
        return (
          <div
            className={
              deepPart ? "condition-item condition-item-deep" : "condition-item"
            }
            key={at}
            data-path={addressOf(partPath)}
          >
            <span className="condition-connective">
              {at === 0 ? "" : CONNECTIVES[connective].word}
            </span>
            <div
              className={
                "parts" in part
                  ? "condition-body"
                  : "condition-body condition-row-place"
              }
            >
              {"parts" in part ? (
                <ConditionList list={part} path={partPath} {...shared} />
              ) : (
                <ConditionRow row={part} path={partPath} {...shared} />
              )}
            </div>
          </div>
        );
      })}
      <ConditionAdds path={path} acts={shared.acts} />
    </div>
  );
}

/**
 * The field „Warunek”: its label and the list of `condition`, the row at `open` open with `children`
 * under it, and the focus an edit of the list asks for, given once the window draws what it made.
 */
export function ConditionField(props: ConditionFieldProps) {
  const { condition, open, children } = props;
  const own = useRef<HTMLDivElement>(null);
  const wanted = useRef<WantedFocus | null>(null);
  useLayoutEffect(() => {
    const focus = wanted.current;
    if (focus === null || own.current === null) return;
    if (!sameData(condition, focus.to)) {
      if (!sameData(condition, focus.from)) wanted.current = null;
      return;
    }
    const target = samePath(open, focus.open) ? focus.find(own.current) : null;
    if (target === null) return;
    wanted.current = null;
    target.focus();
  });
  return (
    <div className="rule-panel-field" ref={own}>
      <span className="rule-panel-label">{FIELD_LABELS.condition}</span>
      <ConditionList
        list={condition}
        path={[]}
        open={open}
        unfolded={children}
        acts={fieldActs(props, wanted)}
      />
    </div>
  );
}
