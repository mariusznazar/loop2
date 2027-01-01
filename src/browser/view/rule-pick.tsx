/**
 * The picks of the rule panel's editing and the row of its action (D-306, D-290, D-293, D-363,
 * D-486): the pick of a condition, which unfolds under the row of the condition with the names of its
 * groups, the cells of the group shown, the switch of the direction, the number and the target where
 * the condition has them and „Gotowe z warunkiem”; the row of the action and the pick of the action in
 * two steps, the action and then its target where it takes one, with „Gotowe z czynnością”. The data of the picks come from
 * `rule-picks.ts`, those of the group „Funkcje” from `function-picks.ts`, those of the variables of a
 * function, which stand before the things and at the number, from `variable-picks.ts`; `rule-panel.tsx`
 * holds which pick stands open and draws the editing with these.
 * Nothing runs when the module is imported.
 */
import {
  WANDER_DIRECTIONS,
  type WanderDirectionId,
} from "../sim/data/wander-directions.js";
import { MOVE_KINDS, type MoveKind } from "../sim/data/creatures.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { conditionTarget } from "../sim/action-targets.js";
import { conditionNumber } from "../sim/program.js";
import { programActionDef, programConditionDef } from "../sim/camp-programs.js";
import { isGonePart, passedOverPart } from "../sim/gone-parts.js";
import { isFunctionUse } from "../sim/program-functions.js";
import { isOpposite } from "../sim/rule-conditions.js";
import { isWalkTo, walkThings } from "../sim/walk-things.js";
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
  ruleActionTime,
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
import {
  actionParts,
  actionSentence,
  namesResource,
  walkThingPieces,
} from "./rule-sentence.js";
import { type MarkedField, WalkFields } from "./walk-fields.js";
import { ThingPick } from "./thing-pick.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";
import { GameIcon } from "./controls/react-game-icon.js";
import { actionLook, functionLook, type IconLook } from "./icon-look.js";
import { FUNCTION_GROUP, functionPickGroup } from "./function-picks.js";
import type { VariableCell, VariablePicks } from "./variable-picks.js";
import { useVariableWords } from "./variable-words.js";
import { SentenceParts } from "./rule-row.js";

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
 * its item, a resource's being the item's of the same identifier (D-444); none for a place of the gear
 * or a move, the targets of „Miejsce wyposażenia” and „Przeciwnik szykuje”, whose data hold no description. A camp program has its own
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
    case "conditionTarget": {
      const target =
        condition === null || isGonePart(condition)
          ? null
          : conditionTarget(condition.kind);
      if (target === "gear" || target === "move" || target === "land")
        return () => null;
      return (value) => ITEMS[value as ItemId].description;
    }
    case "actionTarget":
      return (value) => ITEMS[value as ItemId].description;
    case "conditionDirection":
    case "number":
      return () => null;
  }
}

/** The description of a direction of „Wędruj”, the cells of its second step (D-486). */
function describeDirection(value: string): string {
  return WANDER_DIRECTIONS[value as WanderDirectionId].description;
}

/** The sign of a move, the one the scene shows over the creature (D-1243), with no plate. */
function moveLook(value: string): IconLook {
  return { icon: MOVE_KINDS[value as MoveKind].icon };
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

/**
 * The variables of a function that may stand at `field`, before what is picked or typed there, on the
 * field of a variable (D-1203); nothing where there is none.
 */
function VariableCells({
  field,
  cells,
  variables,
  nth,
}: {
  field: RuleField;
  cells: VariableCell[];
  variables: VariablePicks | undefined;
  /** Which thing of „Idź” the pick changes. */
  nth?: number;
}) {
  if (cells.length === 0 || variables === undefined) return null;
  return (
    <div className="variable-cells">
      <PickGrid
        label={`Zmienne: ${FIELD_LABELS[field]}`}
        cells={cells}
        face={(id) => (
          <VariableFace cell={cells.find((c) => c.value === id)!} />
        )}
        describe={null}
        onChoose={(id) => variables.pick(field, Number(id), nth)}
      />
    </div>
  );
}

/** The name of a variable on its field and, beside it, the value of the use. */
function VariableFace({ cell }: { cell: VariableCell }) {
  return (
    <>
      <span className="rule-variable-name">{cell.name}</span>
      {cell.beside === null ? null : ` — ${cell.beside}`}
    </>
  );
}

/** `cells` with none chosen where a variable stands, `held` being the cells of the variables. */
function unmarkedOf<Cell extends { chosen: boolean }>(
  cells: Cell[],
  held: VariableCell[],
): Cell[] {
  return held.some((each) => each.chosen)
    ? cells.map((cell) => ({ ...cell, chosen: false }))
    : cells;
}

/**
 * The number field of a condition, with the unit of its kind beside it, after the number variables of
 * that kind; none where the kind takes none. Where a variable stands the field is empty, and any number
 * typed, the one under the mark included, takes the variable away (D-1203).
 */
function NumberRow({
  condition,
  variables,
  onCommit,
}: {
  condition: Condition | GonePart;
  variables: VariablePicks | undefined;
  onCommit: (value: number) => void;
}) {
  const programKind = useProgramKind();
  // A gone condition has no number, so none is drawn for it (D-547).
  if (isGonePart(condition)) return null;
  const number = conditionNumber(condition.kind, programKind);
  if (number === null || !("value" in condition)) return null;
  // The unit comes from the condition's data, beside the field and not in the field itself.
  const def = programConditionDef(programKind, condition.kind);
  const offered = variables?.cells("number") ?? [];
  const marked = offered.some((each) => each.chosen);
  return (
    <div className="rule-panel-field">
      <span className="rule-panel-label">{FIELD_LABELS.number}</span>
      <VariableCells field="number" cells={offered} variables={variables} />
      <span className="rule-panel-value">
        <span className="rule-panel-number">
          <ReactNumberField
            label={FIELD_LABELS.number}
            number={number}
            value={condition.value}
            blank={marked}
            rule={(text, held) => {
              const read = readNumberField(text, held, number);
              // The number under the mark, typed, takes the variable away.
              const typed = text.trim() !== "" && Number.isFinite(Number(text));
              return marked ? { ...read, commit: typed } : read;
            }}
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
  /** A pick in a field; `nth` tells the things of „Idź” apart, the number of them standing for one more. */
  onChoose: (field: RuleField, value: string, nth?: number) => void;
  /** „Gotowe z …”: folds the pick. */
  onDone: () => void;
  /** The variables of the function, in the editing of a rule of a function alone. */
  variables?: VariablePicks;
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
  variables,
}: PickEdits & {
  state: GameState;
  condition: Condition | GonePart;
  onCommitNumber: (value: number) => void;
}) {
  const programKind = useProgramKind();
  const groups = conditionPickGroups(state, condition, programKind);
  const shown = group ?? groups.find((each) => each.shown)?.id ?? "";
  const targets = conditionTargetPick(state, condition);
  const things = variables?.cells("conditionTarget") ?? [];
  // A place of the gear, a move and a land are no things, so their picks have no kinds and no search.
  const asksMove = !isGonePart(condition) && "move" in condition;
  const noThing =
    !isGonePart(condition) && ("place" in condition || "land" in condition);
  const ConditionTarget = asksMove || noThing ? PickGrid : ThingPick;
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
      <NumberRow
        condition={condition}
        variables={variables}
        onCommit={onCommitNumber}
      />
      {targets === null ? null : (
        <div className="rule-panel-field">
          <span className="rule-panel-label">
            {FIELD_LABELS.conditionTarget}
          </span>
          <VariableCells
            field="conditionTarget"
            cells={things}
            variables={variables}
          />
          <ConditionTarget
            key={isGonePart(condition) ? "" : condition.kind}
            label={FIELD_LABELS.conditionTarget}
            {...(asksMove ? { look: moveLook } : null)}
            cells={unmarkedOf(
              targets.map((cell) => ({ ...cell, time: null, note: null })),
              things,
            )}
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
 * of the pick does, and a use of a function reads `functionName`. Where a variable stands in place of the
 * target the row draws its name instead, and no price, as the price is that of a thing.
 */
function actionRowText(
  state: GameState,
  action: RuleAction,
  functionName: string | null,
): string {
  if (isGonePart(action)) return passedOverPart(action).reason;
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
  const show = useVariableWords();
  // A variable stands as a piece of its own after the verb.
  const pieces = actionParts(action, show);
  const value =
    pieces.length > 1
      ? pieces.map((piece) => piece.text).join("")
      : actionRowText(state, action, functionName);
  // A gone action and a use of a function have no time or description to draw: neither has a kind
  // (D-547, D-293). A use has the icon of the functions, a gone action none.
  const kindless = isGonePart(action) || isFunctionUse(action);
  const time = ruleActionTime(state, action);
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
          text={
            <>
              {pieces.length > 1 ? <SentenceParts pieces={pieces} /> : value}
              {open ? " zwiń ▴" : " zmień ▾"}
            </>
          }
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
 * so. Over the targets of „Idź” stand the fields of its things (`walk-fields.tsx`). The group „Funkcje”,
 * last, holds `functions` and stands not where there is none (D-290); a pick of one of them goes to
 * `onChooseFunction`. „Gotowe z czynnością” ends it. The open pick is a zone a step of the tutorial keeps clear, so the step on the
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
  onRemoveThing,
  functions,
  onChooseFunction,
  variables,
}: PickEdits & {
  state: GameState;
  action: RuleAction;
  /** „✕” at a thing of „Idź”. */
  onRemoveThing: (nth: number) => void;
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
  const show = useVariableWords();
  const kind = isGonePart(action) || isFunctionUse(action) ? "" : action.kind;
  const offered = (nth: number) => {
    const held = actionTargetStep(state, action, programKind, nth);
    const things = variables?.cells("actionTarget", nth) ?? [];
    return {
      things,
      cells: held.takesTarget ? unmarkedOf(held.cells, things) : [],
    };
  };
  /** The things for the thing `nth`; another `turn` draws the pick anew, on the kind of the thing held. */
  const targets = ({ nth, turn }: MarkedField) => {
    const { things, cells } = offered(nth);
    return (
      <>
        <VariableCells
          field="actionTarget"
          cells={things}
          variables={variables}
          nth={nth}
        />
        <ThingPick
          key={`${kind}:${turn}`}
          label={FIELD_LABELS.actionTarget}
          cells={cells}
          describe={
            described
              ? cellDescriptions("actionTarget", null, programKind)
              : null
          }
          onChoose={(value) => onChoose("actionTarget", value, nth)}
        />
      </>
    );
  };
  const mayStand = (nth: number) =>
    Object.values(offered(nth)).some((cells) =>
      cells.some((cell) => !cell.greyed),
    );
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
          {kind === "wander" ? (
            <PickGrid
              label={FIELD_LABELS.actionTarget}
              cells={step.cells}
              describe={described ? describeDirection : null}
              onChoose={(value) => onChoose("actionTarget", value)}
            />
          ) : "kind" in action && isWalkTo(action) ? (
            <WalkFields
              things={walkThingPieces(action, show)}
              mayAdd={mayStand(walkThings(action).length)}
              onRemove={onRemoveThing}
            >
              {targets}
            </WalkFields>
          ) : (
            targets({ nth: 0, turn: 0 })
          )}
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
