/**
 * The picks of the rule panel's editing and the row of its action (D-306, D-290, D-293, D-363,
 * D-486): the pick of a condition, which unfolds under the row of the condition with the names of its
 * groups, the cells of the group shown, the switch of the direction, the number and the target where
 * the condition has them and „Gotowe z warunkiem”; the row of the action and the pick of the action in
 * two steps, the action and then its target where it takes one, with „Gotowe z czynnością”. The data of the picks come from
 * `rule-picks.ts`; `rule-panel.tsx` holds which pick stands open and draws the editing with these.
 * Nothing runs when the module is imported.
 */
import { useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent } from "react";
import { ACTIONS } from "../sim/data/actions.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { conditionNumber } from "../sim/program.js";
import { programActionDef, programConditionDef } from "../sim/camp-programs.js";
import { isGonePart, goneWords } from "../sim/gone-parts.js";
import { isOpposite } from "../sim/rule-conditions.js";
import { actionTarget } from "../sim/skills.js";
import type {
  Action,
  Condition,
  GameState,
  GonePart,
  ProgramKind,
} from "../sim/types.js";
import { IconMask, ReactButton } from "./controls/react-button.js";
import { ReactJoinedSwitch } from "./controls/react-joined-switch.js";
import { ReactNumberField } from "./controls/react-number-field.js";
import { ReactPickCell } from "./controls/react-pick-cell.js";
import {
  actionFieldValue,
  actionPriceText,
  actionTime,
  readNumberField,
  type RuleField,
} from "./program-editor.js";
import { useProgramKind } from "./program-kind.js";
import {
  actionPickGroups,
  actionTargetStep,
  conditionPickGroups,
  conditionTargetPick,
  type RulePickCell,
} from "./rule-picks.js";
import { actionSentence, namesResource } from "./rule-sentence.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";

/** The words of each field above its value or its pick; the fields and their order are D-306's. */
export const FIELD_LABELS: Record<RuleField, string> = {
  condition: "Warunek",
  conditionDirection: "Kiedy spełniony",
  number: "Liczba",
  conditionTarget: "Cel warunku",
  action: "Czynność",
  actionTarget: "Cel czynności",
};

/**
 * Cells to a line as the page draws the grid of the pick in `grid`: the number of its column tracks,
 * which the browser gives in pixels, so the arrow keys go to the line above or below in either layout.
 * Where the page gives no tracks in pixels — a document laid out by no browser — the two columns of
 * the computer layout (D-290).
 */
function drawnColumns(grid: HTMLElement | null): number {
  const cells = grid?.querySelector(".rule-panel-cells");
  const view = cells?.ownerDocument.defaultView;
  if (cells == null || view == null) return 2;
  const tracks = view
    .getComputedStyle(cells)
    .gridTemplateColumns.split(" ")
    .filter((track) => track !== "");
  return tracks.length > 0 && tracks.every((track) => track.endsWith("px"))
    ? tracks.length
    : 2;
}

/**
 * The cell an arrow key moves to from the cell at `at` of `total` cells, `columns` to a line. Left
 * and right step through the cells in their order; up and down go to the line above or below, keeping
 * the column, or the last cell of a shorter line. At an edge the cell stays.
 */
function cellAfterKey(
  total: number,
  columns: number,
  at: number,
  key: string,
): number {
  const line = Math.floor(at / columns);
  if (key === "ArrowLeft") return Math.max(0, at - 1);
  if (key === "ArrowRight") return Math.min(total - 1, at + 1);
  if (key === "ArrowDown")
    return (line + 1) * columns < total
      ? Math.min((line + 1) * columns + (at % columns), total - 1)
      : at;
  if (key === "ArrowUp") return line > 0 ? at - columns : at;
  return at;
}

/** The cells of a grid, in the order the panel draws them. */
function cellsOf(grid: HTMLElement | null): HTMLElement[] {
  return grid === null
    ? []
    : [...grid.querySelectorAll<HTMLElement>(".pick-cell")];
}

/**
 * Where the panel puts the focus once it stands drawn: the cell the keyboard stands on in the pick of
 * the condition or of the action just opened, the row of the open condition or the row of the action
 * after „Gotowe z …” folds its pick, so the focus never falls to the page.
 */
export type PanelFocus = "condition" | "action" | "conditionRow" | "actionRow";

/** The element `wanted` names in the panel `root`, with `row` the address of its open row; null while it stands not. */
export function focusTarget(
  root: HTMLElement,
  wanted: PanelFocus,
  row: readonly number[],
): HTMLElement | null {
  switch (wanted) {
    case "condition":
    case "action":
      return root.querySelector<HTMLElement>(
        `.rule-panel-pick[aria-label="${FIELD_LABELS[wanted]}"] .pick-cell[tabindex="0"]`,
      );
    case "conditionRow":
      return root.querySelector<HTMLElement>(
        `.condition-item[data-path="${row.join(".")}"] > .condition-body > .button`,
      );
    case "actionRow":
      return root.querySelector<HTMLElement>(
        ".rule-panel-action-row > .button",
      );
  }
}

/** What a pick shows under the name of each cell of its grid: its description, where „Objaśnienia” is on. */
type Describe = ((value: string) => string | null) | null;

/**
 * The grid of the cells of one pick, `label` its name for a reader of the screen: each cell with its
 * time beside it. The keys move the cursor among the cells, a greyed one included so that its reason
 * can be read, and Enter picks a cell that is not greyed; the cell the cursor stands on, the chosen
 * one before the cursor moves, is the only one in the order of Tab, so Tab leaves the grid.
 */
function PickGrid({
  label,
  cells,
  icon,
  describe,
  onChoose,
}: {
  label: string;
  cells: RulePickCell<string>[];
  /** The file name of the icon of the cell of each value, where the cells carry one. */
  icon?: (value: string) => string;
  describe: Describe;
  onChoose: (value: string) => void;
}) {
  const grid = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState<number | null>(null);
  const chosenAt = cells.findIndex((cell) => cell.chosen);
  const tabbable =
    cursor !== null && cursor < cells.length ? cursor : Math.max(0, chosenAt);

  function gridKey(event: KeyboardEvent<HTMLDivElement>): void {
    const stands = cellsOf(grid.current);
    const at = stands.indexOf(event.target as HTMLElement);
    if (at < 0) return;
    if (event.key === "Enter") {
      event.preventDefault();
      const cell = cells[at];
      if (cell !== undefined && !cell.greyed) onChoose(cell.value);
      return;
    }
    if (!event.key.startsWith("Arrow")) return;
    event.preventDefault();
    const to = cellAfterKey(
      cells.length,
      drawnColumns(grid.current),
      at,
      event.key,
    );
    setCursor(to);
    stands[to]?.focus();
  }

  function gridFocus(event: FocusEvent<HTMLDivElement>): void {
    const at = cellsOf(grid.current).indexOf(event.target);
    if (at >= 0 && at !== cursor) setCursor(at);
  }

  return (
    <div
      className="rule-panel-pick"
      role="group"
      aria-label={label}
      ref={grid}
      onKeyDown={gridKey}
      onFocus={gridFocus}
    >
      <div className="rule-panel-cells">
        {cells.map((cell, at) => (
          <div className="rule-panel-cell" key={cell.value}>
            <ReactPickCell
              text={cell.label}
              icon={icon?.(cell.value)}
              description={describe?.(cell.value) ?? null}
              note={cell.note}
              chosen={cell.chosen}
              greyed={cell.greyed}
              reason={cell.reason}
              onPick={() => onChoose(cell.value)}
              // Only the cell the keyboard stands on is in the order of Tab, so Tab leaves the grid.
              tabIndex={at === tabbable ? 0 : -1}
            />
            {cell.time === null ? null : (
              <span className="rule-panel-time">{cell.time}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * The names of the groups of a pick in a row, as pills selected in their group, the one `shown`
 * selected (D-290); a click on a name shows the cells of its group and changes no rule.
 */
function GroupPills({
  label,
  groups,
  shown,
  onShow,
}: {
  label: string;
  groups: { id: string; label: string }[];
  shown: string;
  onShow: (id: string) => void;
}) {
  return (
    <div className="rule-panel-groups" role="group" aria-label={label}>
      {groups.map((group) => (
        <ReactButton
          key={group.id}
          text={group.label}
          variant="filter-pill"
          selected={group.id === shown}
          onClick={() => onShow(group.id)}
        />
      ))}
    </div>
  );
}

/**
 * The description each cell of the grid of `field` shows under its name while the switch „Objaśnienia”
 * is on (D-486): an action's or a condition's from its row of the data, and a target's from the row of
 * its item, a resource's being the item's of the same identifier (D-444); none for a place of the gear,
 * the target of „Miejsce wyposażenia”, whose data hold no description. A camp program has its own
 * where the camp is another place than a map.
 */
function cellDescriptions(
  field: RuleField,
  condition: Condition | GonePart | null,
  programKind: ProgramKind,
): (value: string) => string | null {
  switch (field) {
    case "condition":
      return (value) =>
        programConditionDef(programKind, value as Condition["kind"])
          .description;
    case "action":
      return (value) =>
        programActionDef(programKind, value as Action["kind"]).description;
    case "conditionTarget":
      if (
        condition !== null &&
        !isGonePart(condition) &&
        condition.kind === "emptyPlace"
      )
        return () => null;
      return (value) => ITEMS[value as ItemId].description;
    case "actionTarget":
      return (value) => ITEMS[value as ItemId].description;
    case "conditionDirection":
    case "number":
      return () => null;
  }
}

/**
 * The switch of the direction of a condition (D-306), its two buttons in the words and the order of
 * its data; none where the kind has one direction.
 */
function DirectionRow({
  condition,
  onChoose,
}: {
  condition: Condition | GonePart;
  onChoose: (value: string) => void;
}) {
  if (isGonePart(condition)) return null;
  // The words of a direction are the same in both kinds of program.
  const { directions } = programConditionDef("map", condition.kind);
  if (directions === undefined) return null;
  const plain = { value: "plain", text: directions.plain };
  const opposite = { value: "opposite", text: directions.opposite };
  return (
    <div className="rule-panel-field">
      <span className="rule-panel-label">
        {FIELD_LABELS.conditionDirection}
      </span>
      <ReactJoinedSwitch
        label={FIELD_LABELS.conditionDirection}
        options={
          directions.first === "plain" ? [plain, opposite] : [opposite, plain]
        }
        value={isOpposite(condition) ? "opposite" : "plain"}
        onChoose={onChoose}
      />
    </div>
  );
}

/** The number field of a condition, with the unit of its kind beside it; none where the kind takes none. */
function NumberRow({
  condition,
  onCommit,
}: {
  condition: Condition | GonePart;
  onCommit: (value: number) => void;
}) {
  const programKind = useProgramKind();
  // A gone condition has no number, so none is drawn for it (D-547).
  if (isGonePart(condition)) return null;
  const number = conditionNumber(condition.kind, programKind);
  if (number === null || !("value" in condition)) return null;
  // The unit comes from the condition's data, beside the field and not in the field itself.
  const def = programConditionDef(programKind, condition.kind);
  return (
    <div className="rule-panel-field">
      <span className="rule-panel-label">{FIELD_LABELS.number}</span>
      <span className="rule-panel-value">
        <span className="rule-panel-number">
          <ReactNumberField
            label={FIELD_LABELS.number}
            number={number}
            value={condition.value}
            rule={(text, held) => readNumberField(text, held, number)}
            onCommit={onCommit}
          />
        </span>
        {def.unit === undefined ? null : (
          <span className="rule-panel-unit">{def.unit}</span>
        )}
      </span>
    </div>
  );
}

/** What a pick of the editing is given besides its data: the setting of the descriptions and its edits. */
type PickEdits = {
  /** Whether the switch „Objaśnienia” stands on, so the cells show their descriptions (D-486). */
  described: boolean;
  /** The group of the pick shown, by its identifier; null for the group of the value the rule holds. */
  group: string | null;
  onGroup: (id: string) => void;
  onChoose: (field: RuleField, value: string) => void;
  /** „Gotowe z …”: folds the pick. */
  onDone: () => void;
};

/**
 * The pick of the condition `condition` of the open row, which unfolds under the row (D-306, D-290):
 * the names of the groups over the cells of the group shown, the switch of the direction, the
 * number and the target where the condition has them, and „Gotowe z warunkiem”.
 */
export function ConditionPickView({
  state,
  condition,
  described,
  group,
  onGroup,
  onChoose,
  onCommitNumber,
  onDone,
}: PickEdits & {
  state: GameState;
  condition: Condition | GonePart;
  onCommitNumber: (value: number) => void;
}) {
  const programKind = useProgramKind();
  const groups = conditionPickGroups(state, condition, programKind);
  const shown = group ?? groups.find((each) => each.shown)?.id ?? "";
  const targets = conditionTargetPick(state, condition);
  return (
    <>
      <GroupPills
        label="Grupy warunków"
        groups={groups}
        shown={shown}
        onShow={onGroup}
      />
      <PickGrid
        key={shown}
        label={FIELD_LABELS.condition}
        cells={groups.find((each) => each.id === shown)?.cells ?? []}
        describe={
          described
            ? cellDescriptions("condition", condition, programKind)
            : null
        }
        onChoose={(value) => onChoose("condition", value)}
      />
      <DirectionRow
        condition={condition}
        onChoose={(value) => onChoose("conditionDirection", value)}
      />
      <NumberRow condition={condition} onCommit={onCommitNumber} />
      {targets === null ? null : (
        <div className="rule-panel-field">
          <span className="rule-panel-label">
            {FIELD_LABELS.conditionTarget}
          </span>
          <PickGrid
            label={FIELD_LABELS.conditionTarget}
            cells={targets.map((cell) => ({ ...cell, time: null, note: null }))}
            describe={
              described
                ? cellDescriptions("conditionTarget", condition, programKind)
                : null
            }
            onChoose={(value) => onChoose("conditionTarget", value)}
          />
        </div>
      )}
      <ReactButton text="Gotowe z warunkiem" variant="small" onClick={onDone} />
    </>
  );
}

/**
 * What the row of the action reads: the verb with its target and, in brackets, its price (D-363),
 * such as „Zbierz — Patyk” and „Wytwórz — Opatrunek (2 mchy)”; a verb with no target reads as its cell
 * of the pick does.
 */
function actionRowText(state: GameState, action: Action | GonePart): string {
  if (isGonePart(action)) return goneWords(action.gone);
  if (!namesResource(action)) return actionFieldValue(state, action);
  const price = actionPriceText(state, action.kind, action.resource);
  const sentence = actionSentence(action);
  return price === null ? sentence : `${sentence} (${price})`;
}

/**
 * The row of the action (D-306, D-293, D-363, D-486): its icon, the action with its target and its
 * price, the time of one carrying out, and under it, while „Objaśnienia” is on, the description of
 * the action; „zmień ▾” ends its text, and „zwiń ▴” while its pick stands open. A click on the row
 * opens the pick of the action or folds it.
 */
export function ActionRow({
  state,
  action,
  open,
  described,
  onToggle,
}: {
  state: GameState;
  action: Action | GonePart;
  open: boolean;
  described: boolean;
  onToggle: () => void;
}) {
  const programKind = useProgramKind();
  const value = actionRowText(state, action);
  // A gone action has no icon, time or description to draw: it has no kind (D-547).
  const gone = isGonePart(action);
  const time = gone
    ? null
    : actionTime(state, action.kind, actionTarget(action));
  return (
    <div className="rule-panel-action">
      <div className="rule-panel-action-row condition-row-place">
        {gone ? null : <IconMask icon={ACTIONS[action.kind].icon} />}
        <ReactButton
          text={`${value} ${open ? "zwiń ▴" : "zmień ▾"}`}
          label={`${FIELD_LABELS.action}: ${value}`}
          selected={open}
          expanded={open}
          onClick={onToggle}
        />
        {time === null ? null : <span className="rule-panel-time">{time}</span>}
      </div>
      {described && !gone ? (
        <p className="rule-panel-action-description">
          {programActionDef(programKind, action.kind).description}
        </p>
      ) : null}
    </div>
  );
}

/**
 * The pick of the action `action`, which unfolds under its row in two steps (D-306): „1 Czynność”,
 * the names of the groups over the cells of the group shown, and, where the action takes a
 * target, „2” under the question its data give with the targets; with none, the sentence that says
 * so. „Gotowe z czynnością” ends it. The open pick is a zone a step of the tutorial keeps clear, so the step on the
 * campfire, which stands at the row of the action at a pick (D-482), leaves the cells the player is picking from in sight.
 */
export function ActionPickView({
  state,
  action,
  described,
  group,
  onGroup,
  onChoose,
  onDone,
}: PickEdits & { state: GameState; action: Action | GonePart }) {
  const programKind = useProgramKind();
  const groups = actionPickGroups(state, action, programKind);
  const shown = group ?? groups.find((each) => each.shown)?.id ?? "";
  const step = actionTargetStep(state, action, programKind);
  return (
    <div className="rule-panel-action-open" {...{ [TUTORIAL_MARKS.clear]: "" }}>
      <p className="rule-panel-step">
        <span className="rule-panel-step-number">1</span> {FIELD_LABELS.action}
      </p>
      <GroupPills
        label="Grupy czynności"
        groups={groups}
        shown={shown}
        onShow={onGroup}
      />
      <PickGrid
        key={shown}
        label={FIELD_LABELS.action}
        cells={groups.find((each) => each.id === shown)?.cells ?? []}
        icon={(value) => ACTIONS[value as Action["kind"]].icon}
        describe={
          described ? cellDescriptions("action", null, programKind) : null
        }
        onChoose={(value) => onChoose("action", value)}
      />
      {step.takesTarget ? (
        <>
          <p className="rule-panel-step">
            <span className="rule-panel-step-number">2</span> {step.question}
          </p>
          <PickGrid
            label={FIELD_LABELS.actionTarget}
            cells={step.cells}
            describe={
              described
                ? cellDescriptions("actionTarget", null, programKind)
                : null
            }
            onChoose={(value) => onChoose("actionTarget", value)}
          />
        </>
      ) : (
        <p className="rule-panel-no-target">{step.sentence}</p>
      )}
      <ReactButton
        text="Gotowe z czynnością"
        variant="small"
        onClick={onDone}
      />
    </div>
  );
}
