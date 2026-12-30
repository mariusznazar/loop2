/**
 * The field „Warunek” of the editing of a rule and of a rule group as frames (D-288, D-306, D-516): the
 * whole condition is a frame holding its list, and a bracket, a list in a list, a frame set in it
 * (`program-panel.css`), up to the fourth list; a deeper list stands at the indent of the list it is in
 * and writes its depth. A list of two parts or more, a bracket and a list from the fifth have a top
 * line: the depth, the switch „wszystkie / którykolwiek” as the shared switch of joined buttons with its
 * line, „W nawias” of the list, which puts it into a new list holding it alone, and for a bracket the
 * destructive „Usuń nawias” (D-507). Under the top line the parts, each after the word of the list's
 * connective, „i” or „lub”, the first after none; under them „+ warunek” and „+ nawias”. A row is the
 * shared button with the sentence of its condition, the mark of the condition before it where the copy
 * of a map run gives one (D-300), and the shared „⋯” after it, whose menu holds the moves of the row one
 * place within its list, „W nawias”, which puts it alone into a new bracket, and the destructive „Usuń
 * warunek”. A condition of one row is a list of that row, with no top line. One row is the open row, the
 * one the edits address; while its pick stands open (`pickOpen`) it is selected in its group, and under
 * it stands what the editing gives it to unfold — its pick of a condition, its number and its target.
 * A move at an end of its list and „Usuń warunek” of the only row stand off, and „Usuń nawias” of a
 * bracket that holds the whole condition takes off its parentheses alone, keeping its rows. A row or a
 * list is named by its address, the path of `condition-edits.ts`, which the stylesheet does not read and
 * the field finds its controls by. The editing (`rule-panel.tsx`) holds which row is open and on which
 * field; this module makes the edits of the list and hands each program to the editing, with the address
 * the open row stands at after it: the row the menu was pressed on after „W nawias” and a move, which
 * keep its field (D-306); a deleted open row gives way to the row that takes the focus, else to the
 * first. A deletion asks nothing (D-303), and the focus goes to the row now in the place of the part
 * deleted, else to the row before it, else to „+ warunek” of its list (styleguide rule "Focus does not
 * fall to the page"); where only the parentheses go, the open row stays open on its field and the focus
 * goes to the first row the bracket held; after „W nawias” of a row and a move it goes to the „⋯” of that
 * row in its new place (D-501), after „W nawias” of a list to that button in its new place. The focus
 * waits until the editing draws the program the edit made, which the screen of a map run draws a moment
 * later. Nothing runs when the module is imported.
 */
import { type ReactNode, type RefObject, useLayoutEffect, useRef } from "react";
import { CONNECTIVES, type ConnectiveId } from "../sim/data/conditions.js";
import type { JoinedMark } from "../sim/program.js";
import { sameData } from "../sim/program-lookup.js";
import { isGonePart, passedOverPart } from "../sim/gone-parts.js";
import type {
  Condition,
  GonePart,
  GroupId,
  JoinedCondition,
  Program,
  ProgramKind,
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
import { ReactJoinedSwitch } from "./controls/react-joined-switch.js";
import {
  type MoreMenuItem,
  ReactMoreMenu,
} from "./controls/react-more-menu.js";
import { FIELD_LABELS } from "./rule-pick.js";
import { useProgramKind } from "./program-kind.js";
import {
  conditionParts,
  type SentencePiece,
  type ShowVariable,
} from "./rule-sentence.js";
import { useVariableWords } from "./variable-words.js";
import { SentenceParts } from "./rule-row.js";

/**
 * Whether a part is a row of the field: a condition of the closed list, or a gone part (D-547), which
 * stands in a row's place, its line carrying the menu of a row.
 */
function isRow(part: JoinedCondition | GonePart): part is Condition | GonePart {
  return isGonePart(part) || "kind" in part;
}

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

/** The row at `path` of `condition`: a condition of the closed list or a gone part; null where the path names no row. */
export function rowAt(
  condition: JoinedCondition,
  path: ConditionPath,
): Condition | GonePart | null {
  const part = partAt(condition, path);
  return part !== undefined && isRow(part) ? part : null;
}

/** The first row of `condition` in the order its sentence reads, into brackets. */
function firstRow(condition: JoinedCondition): ConditionPath {
  if (isRow(condition)) return [];
  const first = condition.parts[0];
  return first === undefined ? [] : [0, ...firstRow(first)];
}

/** The row the editing stands open on: `wanted` where it still names a row of `condition`, otherwise the first. */
export function openRowOf(
  condition: JoinedCondition,
  wanted: ConditionPath | null,
): ConditionPath {
  return wanted !== null && rowAt(condition, wanted) !== null
    ? wanted
    : firstRow(condition);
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
  if (isRow(next)) return [];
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
      part && isRow(part)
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
  return isRow(next)
    ? []
    : [...bracket.slice(0, -1), ...path.slice(bracket.length)];
}

/** The element `part` of the item of the row at `path` in the field `own`. */
const rowPart = (own: HTMLElement, path: ConditionPath, part: string) =>
  own.querySelector<HTMLElement>(
    `.condition-item[data-path="${addressOf(path)}"] > ${part}`,
  );

/** The button of the row at `path` in the field `own`. */
const rowButton = (own: HTMLElement, path: ConditionPath) =>
  rowPart(own, path, ".condition-body > .button");

/** The „⋯” of the row at `path` in the field `own`. */
const rowMore = (own: HTMLElement, path: ConditionPath) =>
  rowPart(own, path, ".more-menu > .button");

/** The control named `name` in the top line of the list at `path`, or of its pair „+ warunek” and „+ nawias”. */
const listButton = (own: HTMLElement, path: ConditionPath, name: string) => {
  const list = `.condition-list[data-path="${addressOf(path)}"]`;
  return (
    [
      ...own.querySelectorAll<HTMLButtonElement>(
        `${list} > .condition-top-line > .button, ${list} > .condition-adds > .button`,
      ),
    ].find(
      (button) =>
        (button.getAttribute("aria-label") ?? button.textContent) === name,
    ) ?? null
  );
};

/**
 * The mark beside the condition at `path`, `marks` being the marks of the whole condition in its shape
 * (`judgeProgram`): true or false, or null where `marks` gives none for that place — a condition the
 * pick passed over, or marks of a program the editing no longer draws.
 */
function markAt(
  marks: JoinedMark | undefined,
  path: ConditionPath,
): boolean | null {
  let mark = marks;
  for (const at of path)
    mark = typeof mark === "object" ? mark.parts[at] : undefined;
  return typeof mark === "boolean" ? mark : null;
}

/**
 * The focus an edit asks for, given once the editing draws `to`, the condition the edit made, with the
 * row at `open` open: the element `find` reads in the field. It is dropped where the editing draws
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
  /** Whether the row at `path` has a part before it (`up`) and after it (`down`) in its list, so a move up or down stands on. */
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

/** What the editing gives the field: the rule or the group, and where its changes go. */
type ConditionFieldProps = {
  condition: JoinedCondition;
  /** The address of the open row. */
  open: ConditionPath;
  /**
   * Whether the open row stands unfolded: it is then pressed and holds what it unfolds under it. The
   * editing opens with no row unfolded (D-306), the open row being the one its edits address.
   */
  pickOpen: boolean;
  /** What the open row unfolds: its pick, its number and its target. */
  children: ReactNode;
  program: Program;
  groupId: GroupId;
  /** The rule's place in its group; null for the group's own condition. */
  index: number | null;
  /**
   * The marks of the condition from `ruleSigns` of the state of a map run, which the copy shown carries
   * out (D-300); left out where the program shown is no copy of a map run, and no mark stands then.
   */
  marks?: JoinedMark;
  /** Called with the whole new program after each change. */
  onCommit: (program: Program) => void;
  /** A tap on the row at `path`, or a row just added there: it opens on its pick of a condition, the focus going there. */
  onOpenRow: (path: ConditionPath) => void;
  /**
   * The open row now stands at `path`: with `keep`, on the field and the cell it stood on; otherwise
   * on its pick of a condition, the focus left to the field. With `another` the row there holds
   * another condition than the open one held, so its pick starts anew.
   */
  onPlaceRow: (path: ConditionPath, keep: boolean, another: boolean) => void;
};

/** The edits of the field's lists, each handing the editing its program, the open row's place and the focus wanted. */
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
    field.onPlaceRow(
      placed,
      keep,
      rowAt(to, placed) !== rowAt(condition, open),
    );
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
      const placed = [...path.slice(0, -1), path[path.length - 1] + step];
      handOver(next, placed, true, (own) => rowMore(own, placed));
    },
    wrap(path, row) {
      const next = withConditionWrapped(program, groupId, index, path);
      if (next === null) return;
      if (row) {
        const placed = path.length === 0 ? [0, 0] : [...path, 0];
        handOver(next, placed, true, (own) => rowMore(own, placed));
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
  pickOpen: boolean;
  unfolded: ReactNode;
  acts: FieldActs;
  marks: JoinedMark | undefined;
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

/** The line beside the switch of a list, what its connective asks of the parts. */
export const CONNECTIVE_LINES = {
  all: "muszą być spełnione naraz",
  any: "wystarczy jeden",
} as const satisfies Record<ConnectiveId, string>;

/**
 * The top line of the frame of the list at `path`, which holds `parts` parts: its depth where the list
 * stands past the indent, the switch „wszystkie / którykolwiek” of joined buttons and its line for a
 * list of two parts or more, then that list's „W nawias”, never off as „+ nawias” is not, and for a
 * bracket the destructive „Usuń nawias”, never off, since where the bracket holds the whole condition
 * it takes off the parentheses alone. None for a condition of one row or a list at the top of one part.
 */
function ConditionTopLine({
  path,
  parts,
  connective,
  acts,
}: {
  path: ConditionPath;
  parts: number;
  connective: ConnectiveId;
  acts: FieldActs;
}) {
  const bracket = path.length > 0;
  const deep = pastIndent(path);
  if (parts < 2 && !bracket && !deep) return null;
  return (
    <div className="condition-top-line">
      {deep ? (
        <span className="condition-depth">poziom {path.length + 1}</span>
      ) : null}
      {parts < 2 ? null : (
        <>
          <ReactJoinedSwitch
            label="Łącznik"
            options={(Object.keys(CONNECTIVES) as ConnectiveId[]).map((id) => ({
              value: id,
              text: CONNECTIVES[id].label,
            }))}
            value={connective}
            onChoose={(id) => acts.switchList(path, id)}
          />
          <span className="condition-line">{CONNECTIVE_LINES[connective]}</span>
          <ReactButton
            text="W nawias"
            label="Lista w nawias"
            variant="small"
            onClick={() => acts.wrap(path, false)}
          />
        </>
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
 * The shared „⋯” of the row at `path`, named for the sentence of its condition, with the menu of the
 * row: its moves one place up and down, off at the ends of its list, „W nawias”, never off, and the
 * destructive „Usuń warunek”, off for the only row of the condition, whose result takes the focus.
 */
function RowMenu({
  row,
  path,
  acts,
}: {
  row: Condition | GonePart;
  path: ConditionPath;
  acts: FieldActs;
}) {
  const programKind = useProgramKind();
  const show = useVariableWords();
  const { up, down } = acts.arrows(path);
  const items: MoreMenuItem[] = [
    {
      kind: "action",
      key: "up",
      text: "Przesuń w górę",
      disabled: !up,
      onPick: () => acts.move(path, -1),
    },
    {
      kind: "action",
      key: "down",
      text: "Przesuń w dół",
      disabled: !down,
      onPick: () => acts.move(path, 1),
    },
    {
      kind: "action",
      key: "wrap",
      text: "W nawias",
      onPick: () => acts.wrap(path, true),
    },
    {
      kind: "action",
      key: "remove",
      text: "Usuń warunek",
      destructive: true,
      takesFocus: true,
      disabled: !acts.removable(path, false),
      onPick: () => acts.remove(path, false),
    },
  ];
  return (
    <ReactMoreMenu
      label={`Działania warunku: ${rowText(row, programKind, show)}`}
      items={items}
    />
  );
}

/**
 * The mark beside a condition: ✓ in `positive` where it holds now, ✗ in `text-label` where it does not (D-300); the
 * place that draws it, such as the drawing of frames in the window of the first bracket, gives its class.
 */
export function ConditionMark({
  holds,
  className = "condition-mark",
}: {
  holds: boolean;
  className?: string;
}) {
  return (
    <span
      className={holds ? `${className} holds` : `${className} fails`}
      role="img"
      aria-label={holds ? "spełniony teraz" : "niespełniony teraz"}
    >
      {holds ? "✓" : "✗"}
    </span>
  );
}

/**
 * The words of a row in pieces: its sentence, in a rule of a function with the names of its variables,
 * or for a gone condition the marked text it alone holds (D-547).
 */
function rowPieces(
  row: Condition | GonePart,
  programKind: ProgramKind,
  show: ShowVariable | null,
): SentencePiece[] {
  return isGonePart(row)
    ? [{ text: passedOverPart(row).reason, gone: false }]
    : conditionParts(row, programKind, show);
}

const rowText = (...given: Parameters<typeof rowPieces>) =>
  rowPieces(...given)
    .map((piece) => piece.text)
    .join("");

/** One row: the button with its sentence and, while it stands open, what it unfolds under it. */
function ConditionRow({
  row,
  path,
  open,
  pickOpen,
  unfolded,
  acts,
}: ListShared & { row: Condition | GonePart; path: ConditionPath }) {
  const programKind = useProgramKind();
  const show = useVariableWords();
  const isOpen = pickOpen && samePath(path, open);
  return (
    <>
      <ReactButton
        text={<SentenceParts pieces={rowPieces(row, programKind, show)} />}
        selected={isOpen}
        expanded={isOpen}
        onClick={() => acts.openRow(path)}
      />
      {isOpen ? <div className="condition-open">{unfolded}</div> : null}
    </>
  );
}

/**
 * The part at `path` of the list whose connective is `connective`, the `at`-th of it: the word of the
 * connective before it, and a row's mark before its box and its „⋯” after it; a part that is a list
 * stands as a list of its own in the box, whose item is the deeper kind where the list is.
 */
function ConditionPart({
  part,
  path,
  at,
  connective,
  ...shared
}: ListShared & {
  part: JoinedCondition;
  path: ConditionPath;
  at: number;
  connective: ConnectiveId;
}) {
  const row = "parts" in part ? null : part;
  const mark = row === null ? null : markAt(shared.marks, path);
  const kind =
    row !== null
      ? "condition-item-row"
      : pastIndent(path)
        ? "condition-item-deep"
        : null;
  return (
    <div
      className={["condition-item", kind].filter(Boolean).join(" ")}
      data-path={addressOf(path)}
    >
      <span className="condition-connective">
        {at === 0 ? "" : CONNECTIVES[connective].word}
      </span>
      {mark === null ? null : <ConditionMark holds={mark} />}
      <div
        className={
          row === null ? "condition-body" : "condition-body condition-row-place"
        }
      >
        {row === null ? (
          <ConditionList list={part} path={path} {...shared} />
        ) : (
          <ConditionRow row={row} path={path} {...shared} />
        )}
      </div>
      {row === null ? null : (
        <RowMenu row={row} path={path} acts={shared.acts} />
      )}
    </div>
  );
}

/**
 * The list at `path`: the whole condition at the top, a bracket below it. A condition of one row is a
 * list of that row, whose path stays the path of the whole condition. A list deeper than the indent
 * grows writes its depth in its top line, „poziom {n}”, the whole condition counting as the first.
 */
function ConditionList({
  list,
  path,
  ...shared
}: ListShared & { list: JoinedCondition; path: ConditionPath }) {
  const joined = "parts" in list;
  const parts = joined ? list.parts : [list];
  const connective = joined ? list.connective : "all";
  return (
    <div
      className={[
        "condition-list",
        path.length === 0 ? null : "condition-bracket",
        pastIndent(path) ? "condition-deep" : null,
      ]
        .filter(Boolean)
        .join(" ")}
      data-path={addressOf(path)}
    >
      <ConditionTopLine
        path={path}
        parts={parts.length}
        connective={connective}
        acts={shared.acts}
      />
      {parts.map((part, at) => (
        <ConditionPart
          key={at}
          part={part}
          path={joined ? [...path, at] : path}
          at={at}
          connective={connective}
          {...shared}
        />
      ))}
      {/* A condition gone as a whole is no list, so nothing can be added to it (D-547). */}
      {isGonePart(list) ? null : (
        <ConditionAdds path={path} acts={shared.acts} />
      )}
    </div>
  );
}

/**
 * The field „Warunek”: its label and the list of `condition`, the row at `open` open with `children`
 * under it, and the focus an edit of the list asks for, given once the editing draws what it made.
 */
export function ConditionField(props: ConditionFieldProps) {
  const { condition, open, pickOpen, children } = props;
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
        pickOpen={pickOpen}
        unfolded={children}
        acts={fieldActs(props, wanted)}
        marks={props.marks}
      />
    </div>
  );
}
