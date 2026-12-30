/**
 * The picks of the rule panel's editing and the row of its action (D-306, D-290, D-293, D-363,
 * D-486): the pick of a condition, which unfolds under the row of the condition with the names of its
 * groups, the cells of the group shown, the switch of the direction, the number and the target where
 * the condition has them and „Gotowe z warunkiem”; the row of the action and the pick of the action in
 * two steps, the action and then its target where it takes one, with „Gotowe z czynnością”. The data of the picks come from
 * `rule-picks.ts`, those of the group „Funkcje” from `function-picks.ts`; `rule-panel.tsx` holds which pick stands open and draws the editing with these.
 * Nothing runs when the module is imported.
 */
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { conditionNumber } from "../sim/program.js";
import { programActionDef, programConditionDef } from "../sim/camp-programs.js";
import { isGonePart, goneWords } from "../sim/gone-parts.js";
import { isFunctionUse } from "../sim/program-functions.js";
import { isOpposite } from "../sim/rule-conditions.js";
import { actionTarget } from "../sim/skills.js";
import type {
  Action,
  Condition,
  FunctionId,
  GameState,
  GonePart,
  ProgramFunction,
  ProgramKind,
  RuleAction,
} from "../sim/types.js";
import { ReactButton } from "./controls/react-button.js";
import { ReactJoinedSwitch } from "./controls/react-joined-switch.js";
import { ReactNumberField } from "./controls/react-number-field.js";
import {
  actionFieldValue,
  actionPriceText,
  actionTime,
  readNumberField,
  type RuleField,
} from "./program-editor.js";
import { GroupPills, PickGrid } from "./pick-grid.js";
import { useProgramKind } from "./program-kind.js";
import {
  actionPickGroups,
  actionTargetStep,
  conditionPickGroups,
  conditionTargetPick,
} from "./rule-picks.js";
import { actionSentence, namesResource } from "./rule-sentence.js";
import { ThingPick } from "./thing-pick.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";
import { GameIcon } from "./controls/react-game-icon.js";
import { actionLook, functionLook } from "./icon-look.js";
import { FUNCTION_GROUP, functionPickGroup } from "./function-picks.js";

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
  // A place of the gear is no thing, so its pick has no kinds and no search.
  const ConditionTarget =
    !isGonePart(condition) && "place" in condition ? PickGrid : ThingPick;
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
          <ConditionTarget
            key={isGonePart(condition) ? "" : condition.kind}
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
 * of the pick does, and a use of a function reads `functionName`.
 */
function actionRowText(
  state: GameState,
  action: RuleAction,
  functionName: string | null,
): string {
  if (isGonePart(action)) return goneWords(action.gone);
  if (isFunctionUse(action)) return functionName ?? "";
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
  functionName,
  open,
  described,
  onToggle,
}: {
  state: GameState;
  action: RuleAction;
  /** The name of the function a use stands for; null for any other action. */
  functionName: string | null;
  open: boolean;
  described: boolean;
  onToggle: () => void;
}) {
  const programKind = useProgramKind();
  const value = actionRowText(state, action, functionName);
  // A gone action and a use of a function have no time or description to draw: neither has a kind
  // (D-547, D-293). A use has the icon of the functions, a gone action none.
  const kindless = isGonePart(action) || isFunctionUse(action);
  const time = kindless
    ? null
    : actionTime(state, action.kind, actionTarget(action));
  return (
    <div className="rule-panel-action">
      <div className="rule-panel-action-row condition-row-place">
        {isGonePart(action) ? null : (
          <GameIcon
            {...(isFunctionUse(action)
              ? functionLook()
              : actionLook(action.kind))}
          />
        )}
        <ReactButton
          text={`${value} ${open ? "zwiń ▴" : "zmień ▾"}`}
          label={`${FIELD_LABELS.action}: ${value}`}
          selected={open}
          expanded={open}
          onClick={onToggle}
        />
        {time === null ? null : <span className="rule-panel-time">{time}</span>}
      </div>
      {described && !kindless ? (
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
 * so. The group „Funkcje”, last, holds `functions` and stands not where there is none (D-290); a pick
 * of one of them goes to `onChooseFunction`. „Gotowe z czynnością” ends it. The open pick is a zone a step of the tutorial keeps clear, so the step on the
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
  functions,
  onChooseFunction,
}: PickEdits & {
  state: GameState;
  action: RuleAction;
  functions: readonly ProgramFunction[];
  onChooseFunction: (id: FunctionId) => void;
}) {
  const programKind = useProgramKind();
  const own = functionPickGroup(functions, action);
  const groups = [
    ...actionPickGroups(state, action, programKind),
    ...(own === null ? [] : [own]),
  ];
  const shown =
    group ??
    (own?.shown === true ? own : groups.find((each) => each.shown))?.id ??
    "";
  const inFunctions = shown === FUNCTION_GROUP;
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
        look={(value) =>
          inFunctions ? functionLook() : actionLook(value as Action["kind"])
        }
        describe={
          described && !inFunctions
            ? cellDescriptions("action", null, programKind)
            : null
        }
        onChoose={(value) =>
          inFunctions
            ? onChooseFunction(Number(value))
            : onChoose("action", value)
        }
      />
      {step.takesTarget ? (
        <>
          <p className="rule-panel-step">
            <span className="rule-panel-step-number">2</span> {step.question}
          </p>
          <ThingPick
            key={isGonePart(action) || isFunctionUse(action) ? "" : action.kind}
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
