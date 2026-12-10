/**
 * The rule panel of the program editor in React, the window of a rule or of a rule group (D-288,
 * D-289, D-290, D-293, D-296, D-299, D-300, D-302, D-306). The rule list seats it directly under the
 * row or header it changes, and the stylesheet lays it over the rows below as a window
 * (`program-panel.css`); the parts that make it a window — its heading, the sentence of a group, the
 * bar of the phone layout, the reach of the rows it lies over and its hint of the tutorial — are those
 * of `rule-window.tsx`. Where the page gives it that hint (`hint`, D-482), the window draws its frame
 * right under the header and the sentence of D-302 and tells it each pick of an action. The panel
 * changes one program rule, or one rule group: for a rule the field „Warunek” and the action with its
 * target, where it has one; for a group its name and the field „Warunek”. The field „Warunek” is a list
 * of rows (`condition-field.tsx`), one of them open at a time — the first in the order the sentence
 * reads, into brackets, when the window opens, and the one tapped or added by „+ warunek” or „+ nawias”
 * after that, a new row opening on its pick of a condition — with its fields under
 * it: the pick of its condition, its number and its target, each only where it has one. The fields
 * follow as those of the open row, then the action and its target, so after a row's last field the
 * window of a rule goes on to the action, and that of a group stays on the row. One field at a time
 * shows its pick, a grid of pick cells in the groups and sections of the data, the others their value,
 * so the pick comes in steps (D-282). Where the page gives it the setting of the switch „Opisy” (D-486), the
 * switch stands beside „✕” and, while on, each cell of a pick of an action, a condition and an item
 * shows under its name the description of its data. Each pick hands the page a whole new program through `onCommit`, never
 * the game state, and moves to the next field; a pick of the value held commits nothing and moves on
 * too. In a grid the arrow keys move among the cells, a greyed one included so that its reason can be
 * read, Enter picks and does nothing on a greyed cell, and only one cell of the grid is in the order
 * of Tab, so Tab leaves the grid. „✕” and Escape, read in the window, ask the page to close it through
 * `onClose`, after the field that holds the focus has confirmed what was typed into it; opening another
 * rule is the page's, by `open`. The window takes no backdrop, marks itself as no modal dialog and
 * traps no focus (D-370 is its pattern). Nothing runs when the module is imported.
 */
import { useId, useLayoutEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { ACTIONS } from "../sim/data/actions.js";
import type { MoveHint } from "./chronicle-entries.js";
import { CONDITIONS } from "../sim/data/conditions.js";
import type { GearPlace } from "../sim/data/gear.js";
import { ITEMS } from "../sim/data/items.js";
import { actionTarget } from "../sim/skills.js";
import type {
  Action,
  Condition,
  GameState,
  GroupId,
  ItemId,
  JoinedCondition,
  Program,
  ProgramRule,
  ResourceId,
} from "../sim/types.js";
import type { ConnectiveId } from "../sim/data/conditions.js";
import {
  type ConditionPath,
  withConditionConnective,
} from "./condition-edits.js";
import {
  addedPart,
  ConditionField,
  inRow,
  openRowOf,
  rowAt,
  windowFields,
} from "./condition-field.js";
import { ReactButton } from "./controls/react-button.js";
import { ReactTextField } from "./controls/react-text-field.js";
import type { DescriptionsSetting } from "./descriptions-setting.js";
import { itemTargetTime, namesItem } from "./item-target-pick.js";
import {
  actionFieldValue,
  actionPick,
  actionTargetPick,
  actionTime,
  conditionPick,
  conditionTargetPick,
  fieldAfter,
  offeredItems,
  offeredResources,
  renameGroup,
  withActionItem,
  withActionKind,
  withActionResource,
  withConditionItem,
  withConditionKind,
  withConditionPlace,
  withConditionResource,
  withConditionValue,
  type PickCell,
  type RuleField,
} from "./program-editor.js";
import {
  FIELD_LABELS,
  type FieldPick,
  NumberRow,
  PickGrid,
  cellsOf,
} from "./rule-pick.js";
import {
  GROUP_CONDITION_SENTENCE,
  RuleWindowBar,
  ruleWindowHeading,
  RuleWindowTop,
  closeConfirmingTyped,
  useDescribed,
  useCoverBelow,
  type WindowHint,
} from "./rule-window.js";

/** What the panel shows: a rule, or with a null rule a rule group, opened on `field`, the condition when left out. */
export type RulePanelOpen = {
  groupId: GroupId;
  ruleId: number | null;
  field?: RuleField;
};

/** What the page gives the panel; every call of `update` gives it whole. */
export type RulePanelProps = {
  /** The game state, for what the Understanding holds, the map run and the time of an action. */
  state: GameState;
  /** The program shown: the saved program or the copy. */
  program: Program;
  /** The rule or group the panel is open on; null where it is closed, and then it draws nothing. */
  open: RulePanelOpen | null;
  /** The program shown is the copy a map run carries out, whose change sets the streak to zero. */
  copy: boolean;
};

export type RulePanelHandlers = {
  /**
   * Called with the whole new program after each change, with the hint of a move where „↑” or „↓” of
   * the window moved its rule or its group (the chronicle reads it).
   */
  onCommit: (program: Program, move?: MoveHint) => void;
  /** Called when the player asks to close the panel, by „✕” or Escape. */
  onClose: () => void;
};

/** „Zmiana zeruje passę tego przejścia.”: the panel of the copy says it, and nothing of the counts (D-302). */
const COPY_NOTE = "Zmiana zeruje passę tego przejścia.";

/** The pick of `field` for a holder of `condition` and, for a rule, `action`; null where the field stands not. */
function pickOf(
  state: GameState,
  field: RuleField,
  condition: Condition | null,
  action: Action | null,
): FieldPick | null {
  switch (field) {
    case "condition":
      return condition === null ? null : conditionPick(state, condition);
    case "action":
      return action === null ? null : actionPick(state, action);
    case "conditionTarget":
      return condition === null
        ? null
        : asSection(conditionTargetPick(state, condition));
    case "actionTarget":
      return action === null
        ? null
        : asSection(actionTargetPick(state, action));
    case "number":
      return null;
  }
}

function asSection(cells: PickCell<string>[] | null): FieldPick | null {
  return cells === null ? null : [{ name: null, cells }];
}

/** The value a field shows while its pick is closed: the name of the cell chosen. */
function chosenLabel(pick: FieldPick | null): string {
  for (const section of pick ?? [])
    for (const cell of section.cells) if (cell.chosen) return cell.label;
  return "";
}

/**
 * The time one carrying out takes, as the grid of `field` shows it beside each cell: the time of the
 * kind at a cell of an action, the time the target gives at a cell of the target of an item verb
 * („Wytwórz”: the minutes of its recipe), and none at any other cell.
 */
function cellTimes(
  state: GameState,
  field: RuleField,
  action: Action | null,
): (value: string) => string | null {
  if (field === "action")
    return (value) => actionTime(state, value as Action["kind"]);
  if (field === "actionTarget" && action !== null && namesItem(action)) {
    const kind = action.kind;
    return (value) => itemTargetTime(state, kind, value as ItemId);
  }
  return () => null;
}

/**
 * The description each cell of the grid of `field` shows under its name while the switch „Opisy” is on
 * (D-486): an action's or a condition's from its row of the data, and a target's from the row of its
 * item, a resource's being the item's of the same identifier (D-444); none for a place of the gear,
 * the target of „Puste”, whose data hold no description.
 */
function cellDescriptions(
  field: RuleField,
  condition: Condition | null,
): (value: string) => string | null {
  switch (field) {
    case "condition":
      return (value) => CONDITIONS[value as Condition["kind"]].description;
    case "action":
      return (value) => ACTIONS[value as Action["kind"]].description;
    case "conditionTarget":
      if (condition?.kind === "emptyPlace") return () => null;
      return (value) => ITEMS[value as ItemId].description;
    case "actionTarget":
      return (value) => ITEMS[value as ItemId].description;
    case "number":
      return () => null;
  }
}

/**
 * The rule or group a change addresses: its group, its place in the group (null for the group's own
 * condition), the address of its open row and that row's condition, and its action, null for a group.
 */
type RuleTarget = {
  groupId: GroupId;
  index: number | null;
  row: ConditionPath;
  condition: Condition | null;
  action: Action | null;
};

/** The program after `value` is picked in `field` of `target`; null where it changes nothing. */
function changedProgram(
  state: GameState,
  program: Program,
  target: RuleTarget,
  field: RuleField,
  value: string,
): Program | null {
  const { groupId, index, row, condition, action } = target;
  switch (field) {
    case "condition":
      return withConditionKind(
        program,
        groupId,
        index,
        value as Condition["kind"],
        offeredResources(state),
        offeredItems(state),
        row,
      );
    case "conditionTarget":
      if (condition?.kind === "emptyPlace")
        return withConditionPlace(
          program,
          groupId,
          index,
          value as GearPlace,
          row,
        );
      return condition?.kind === "hereBelow"
        ? withConditionResource(
            program,
            groupId,
            index,
            value as ResourceId,
            row,
          )
        : withConditionItem(program, groupId, index, value as ItemId, row);
    case "action":
      return index === null
        ? null
        : withActionKind(
            program,
            groupId,
            index,
            value as Action["kind"],
            offeredResources(state),
            offeredItems(state),
          );
    case "actionTarget":
      if (index === null) return null;
      // An item verb takes an item of its own targets, any other verb a resource.
      return action !== null && namesItem(action)
        ? withActionItem(program, groupId, index, value as ItemId)
        : withActionResource(program, groupId, index, value as ResourceId);
    case "number":
      return null;
  }
}

/**
 * The fields of the window of the rule or group `index` of `groupId` in `next`, the program a change
 * made, open on the row at `row`.
 */
function fieldsOf(
  next: Program,
  groupId: GroupId,
  index: number | null,
  row: ConditionPath,
): RuleField[] {
  const nextGroup = next.groups.find((each) => each.id === groupId);
  const nextRule = index === null ? undefined : nextGroup?.rules[index];
  const holder = index === null ? nextGroup : nextRule;
  return holder === undefined
    ? []
    : windowFields(rowAt(holder.condition, row), nextRule);
}

/** The field of a rule group's name; the name typed waits in `name` until the field loses the focus or Enter is pressed. */
function GroupNameField({
  groupName,
  name,
  setName,
  commitName,
  moveTo,
}: {
  groupName: string;
  name: string | null;
  setName: (name: string | null) => void;
  commitName: () => void;
  moveTo: (field: RuleField) => void;
}) {
  return (
    <div className="rule-panel-field">
      <span className="rule-panel-label">Nazwa grupy</span>
      <span
        className="rule-panel-name"
        onFocus={() => {
          if (name === null) setName(groupName);
        }}
        onBlur={commitName}
        onKeyDown={(event) => {
          if (event.key !== "Enter") return;
          event.preventDefault();
          commitName();
          moveTo("condition");
        }}
      >
        <ReactTextField
          label="Nazwa grupy"
          value={name ?? groupName}
          onChange={(event) => setName(event.target.value)}
        />
      </span>
    </div>
  );
}

/** What the row of one field reads from the panel; the panel hands each row its own field and these. */
type FieldRowProps = {
  state: GameState;
  field: RuleField;
  condition: Condition | null;
  action: Action | null;
  fields: RuleField[];
  active: RuleField;
  cursor: number | null;
  tabbable: number;
  grid: RefObject<HTMLDivElement | null>;
  numberInput: RefObject<HTMLInputElement | null>;
  /** Whether the switch „Opisy” stands on, so the cells of a pick show their descriptions (D-486). */
  described: boolean;
  moveTo: (field: RuleField) => void;
  onCursor: (at: number | null) => void;
  onChoose: (field: RuleField, value: string) => void;
  onCommitNumber: (value: number) => void;
};

/**
 * The row of one field: its number field, its grid while it is open, or its value and a button that
 * opens it. The pick of the open row's condition is its grid alone, while it is open: the row above it
 * shows its value and opens it.
 */
function FieldRow({
  state,
  field,
  condition,
  action,
  fields,
  active,
  cursor,
  tabbable,
  grid,
  numberInput,
  described,
  moveTo,
  onCursor,
  onChoose,
  onCommitNumber,
}: FieldRowProps) {
  const label = FIELD_LABELS[field];
  if (field === "number")
    return condition === null ? null : (
      <NumberRow
        label={label}
        condition={condition}
        active={active}
        after={fieldAfter(fields, "number")}
        moveTo={moveTo}
        onCommit={onCommitNumber}
        inputRef={numberInput}
      />
    );
  const fieldPick = pickOf(state, field, condition, action);
  if (fieldPick === null) return null;
  const pickGrid = (
    <PickGrid
      field={field}
      sections={fieldPick}
      cursor={cursor}
      tabbable={tabbable}
      gridRef={grid}
      timeOf={cellTimes(state, field, action)}
      describe={described ? cellDescriptions(field, condition) : null}
      onCursor={onCursor}
      onChoose={(value) => onChoose(field, value)}
    />
  );
  if (field === "condition") return field === active ? pickGrid : null;
  // The action field shows the verb with its target and its price, and the time of one carrying out.
  const shown = field === "action" && action !== null;
  const value = shown
    ? actionFieldValue(state, action)
    : chosenLabel(fieldPick);
  const time = shown
    ? actionTime(state, action.kind, actionTarget(action))
    : null;
  return (
    <div className="rule-panel-field">
      <span className="rule-panel-label">{label}</span>
      {field === active ? (
        pickGrid
      ) : (
        <span className="rule-panel-value">
          <ReactButton
            text={value}
            label={`${label}: ${value}`}
            onClick={() => moveTo(field)}
          />
          {time === null ? null : (
            <span className="rule-panel-time">{time}</span>
          )}
        </span>
      )}
    </div>
  );
}

/**
 * What stands open in the window: the row of the condition, null for the first in the order the
 * sentence reads; the field whose pick stands open; and the cell of the open grid the keyboard stands
 * on, null until the keyboard moves there.
 */
type Shown = {
  key: string;
  active: RuleField;
  row: ConditionPath | null;
  cursor: number | null;
};

/**
 * The row and the field open in the window of `open`, set anew whenever the page opens another rule,
 * group or field: the first row, on the field the opener names where that row or the action has it,
 * otherwise on the row's pick of a condition. A rule is named by its number alone, so a rule moved to
 * another group keeps the row and the field it stood on. A row the condition no longer holds gives way
 * to the first. `show` sets the field, the cell of the keyboard and, given, the row.
 */
function useOpenField(
  open: RulePanelOpen | null,
  condition: JoinedCondition | undefined,
  rule: ProgramRule | undefined,
) {
  const openKey =
    open === null
      ? ""
      : open.ruleId === null
        ? `group:${open.groupId}:${open.field ?? "condition"}`
        : `rule:${open.ruleId}:${open.field ?? "condition"}`;
  const [shown, setShown] = useState<Shown | null>(null);
  const kept = shown?.key === openKey ? shown : null;
  const row =
    condition === undefined ? [] : openRowOf(condition, kept?.row ?? null);
  const single = condition === undefined ? null : rowAt(condition, row);
  const fields = windowFields(single, rule);
  const requested: RuleField =
    open?.field !== undefined && fields.includes(open.field)
      ? open.field
      : "condition";
  const current = kept ?? {
    key: openKey,
    active: requested,
    row: null,
    cursor: null,
  };
  if (shown !== current) setShown(current);
  const show = (
    active: RuleField,
    cursor: number | null,
    at: ConditionPath = row,
  ): void => setShown({ key: openKey, active, row: at, cursor });
  // A row just added stands only once the page draws the program that holds it, a moment later on the
  // screen of a map run; until then the window draws the first row, and the focus waits.
  const settled = current.row === null || row.join() === current.row.join();
  return {
    openKey,
    requested,
    row,
    single,
    fields,
    active: current.active,
    cursor: current.cursor,
    settled,
    show,
  };
}

type RulePanelViewProps = RulePanelHandlers &
  RulePanelProps & {
    /** The hint of the tutorial the window draws and tells its picks to; left out, none. */
    hint?: WindowHint;
    /**
     * The setting of the switch „Opisy”, one for the windows of both program panels (D-486); left out,
     * the window draws no switch and its cells no description.
     */
    descriptions?: DescriptionsSetting;
  };

/** The rule panel of the rule or group `open` names; nothing where none is open or it is gone. */
export function RulePanelView({
  state,
  program,
  open,
  copy,
  onCommit,
  onClose,
  hint,
  descriptions,
}: RulePanelViewProps) {
  const groupIndex =
    open === null
      ? -1
      : program.groups.findIndex((each) => each.id === open.groupId);
  const group = groupIndex < 0 ? undefined : program.groups[groupIndex];
  const ruleIndex =
    open === null || open.ruleId === null || group === undefined
      ? -1
      : group.rules.findIndex((each) => each.id === open.ruleId);
  const rule = ruleIndex < 0 ? undefined : group?.rules[ruleIndex];
  // The rule's place in its group for the edits; null addresses the group's own condition.
  const index = open?.ruleId === null ? null : ruleIndex;
  const condition = rule?.condition ?? group?.condition;
  const action = rule?.action ?? null;
  const opened = useOpenField(open, condition, rule);
  const { openKey, requested, row, single, fields, active, cursor, show } =
    opened;
  // The name typed into the group's name field while it has the focus; null while it has none.
  const [name, setName] = useState<string | null>(null);

  const grid = useRef<HTMLDivElement>(null);
  const numberInput = useRef<HTMLInputElement>(null);
  const own = useRef<HTMLElement>(null);
  const headingId = useId();
  useCoverBelow(own);
  const described = useDescribed(descriptions);
  // The field the focus goes to once it stands drawn: the one opened, or the next after a pick.
  const pendingFocus = useRef<RuleField | null>(null);
  const focusedKey = useRef<string | null>(null);

  const pick = pickOf(state, active, single, action);
  const flat = pick?.flatMap((section) => section.cells) ?? [];
  const chosenAt = flat.findIndex((cell) => cell.chosen);
  const tabbable =
    cursor !== null && cursor < flat.length ? cursor : Math.max(0, chosenAt);

  // The focus goes into the panel when it opens, and to the next field after a pick, once that field
  // stands: the page may draw the program a pick made a moment later.
  useLayoutEffect(() => {
    if (focusedKey.current !== openKey) {
      focusedKey.current = openKey;
      pendingFocus.current = openKey === "" ? null : requested;
    }
    const wanted = pendingFocus.current;
    if (wanted === null || wanted !== active || !opened.settled) return;
    const target =
      wanted === "number"
        ? numberInput.current
        : (cellsOf(grid.current)[tabbable] ?? null);
    if (target === null) return;
    pendingFocus.current = null;
    target.focus();
    // The number the rule holds is selected, so the digits the player types replace it instead of
    // standing beside it (a real browser keeps the old digits otherwise).
    if (wanted === "number") numberInput.current?.select();
  });

  if (open === null || group === undefined || condition === undefined)
    return null;
  if (open.ruleId !== null && rule === undefined) return null;
  const groupId = group.id;

  /** Opens `field`'s pick, or its number field, and sends the focus there. */
  function moveTo(field: RuleField): void {
    show(field, null);
    pendingFocus.current = field;
  }

  function setCursor(at: number | null): void {
    show(active, at);
  }

  /** A tap on the row at `path`: it opens on its pick of a condition, the focus going there. */
  function openRow(path: ConditionPath): void {
    show("condition", null, path);
    pendingFocus.current = "condition";
  }

  /** A pick in `field`: the change goes to the page, and the panel moves to the next field. */
  function choose(field: RuleField, value: string): void {
    if (field === "action") hint?.picked(value);
    const next = changedProgram(
      state,
      program,
      { groupId, index, row, condition: single, action },
      field,
      value,
    );
    const following = fieldAfter(
      fieldsOf(next ?? program, groupId, index, row),
      field,
    );
    // After the last field the panel stays on it, the keyboard on the cell now chosen.
    if (following === null) setCursor(null);
    else moveTo(following);
    if (next !== null) onCommit(next);
  }

  function commitNumber(value: number): void {
    const next = withConditionValue(program, groupId, index, value, row);
    if (next !== null) onCommit(next);
  }

  /** A half of the switch of the list at `path`: the chosen half changes nothing. */
  function switchList(path: ConditionPath, connective: ConnectiveId): void {
    const next = withConditionConnective(
      program,
      groupId,
      index,
      path,
      connective,
    );
    if (next !== null) onCommit(next);
  }

  /** „+ warunek” or „+ nawias” of the list at `path`: the new row opens on its pick of a condition. */
  function add(path: ConditionPath, bracket: boolean): void {
    const added = addedPart(program, groupId, index, path, bracket);
    if (added === null) return;
    openRow(added.row);
    onCommit(added.program);
  }

  const fieldRow = (field: RuleField) => (
    <FieldRow
      key={field}
      state={state}
      field={field}
      condition={single}
      action={action}
      fields={fields}
      active={active}
      cursor={cursor}
      tabbable={tabbable}
      grid={grid}
      numberInput={numberInput}
      described={described}
      moveTo={moveTo}
      onCursor={setCursor}
      onChoose={choose}
      onCommitNumber={commitNumber}
    />
  );

  function commitName(): void {
    if (name === null) return;
    setName(null);
    const next = renameGroup(program, groupId, name);
    if (next !== null) onCommit(next);
  }

  const close = () => closeConfirmingTyped(own, onClose);

  return (
    <section
      className="rule-panel"
      ref={own}
      role="dialog"
      aria-labelledby={headingId}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        event.preventDefault();
        close();
      }}
    >
      <RuleWindowTop
        headingId={headingId}
        heading={ruleWindowHeading(groupIndex, group.name, index)}
        descriptions={descriptions}
        described={described}
        onClose={close}
      />
      {copy ? <p className="rule-panel-note">{COPY_NOTE}</p> : null}
      {hint?.frame}
      {index === null ? (
        <GroupNameField
          groupName={group.name}
          name={name}
          setName={setName}
          commitName={commitName}
          moveTo={moveTo}
        />
      ) : null}
      <ConditionField
        condition={condition}
        open={row}
        onOpenRow={openRow}
        onSwitch={switchList}
        onAdd={add}
      >
        {fields.filter(inRow).map(fieldRow)}
      </ConditionField>
      {fields.filter((field) => !inRow(field)).map(fieldRow)}
      {index === null ? (
        <p className="rule-panel-explain">{GROUP_CONDITION_SENTENCE}</p>
      ) : null}
      <RuleWindowBar
        program={program}
        groupId={groupId}
        ruleId={open.ruleId}
        own={own}
        onCommit={onCommit}
      />
    </section>
  );
}
