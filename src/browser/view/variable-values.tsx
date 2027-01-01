/**
 * The part „Zmienne” of the editing of a rule that uses a function with variables (D-1206): under the
 * action each variable with its name and its value, which the player changes here. A thing opens the
 * pick of things under its value, one pick standing open in the editing at a time (D-306); a number has
 * the unit, the range and the step of its condition (D-1205) and is confirmed as the number of a condition
 * is. Nothing runs when the module is imported.
 */
import { useLayoutEffect, useRef } from "react";
import { programConditionDef } from "../sim/camp-programs.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { targetName } from "../sim/element-words.js";
import { valueInUse } from "../sim/function-variables.js";
import { goneWords, isGonePart } from "../sim/gone-parts.js";
import { isFunctionUse } from "../sim/program-functions.js";
import { conditionNumber } from "../sim/program.js";
import type {
  FunctionVariable,
  ProgramFunction,
  RuleAction,
  ShownRun,
  VariableId,
  VariableValue,
} from "../sim/types.js";
import { ReactButton } from "./controls/react-button.js";
import { ReactNumberField } from "./controls/react-number-field.js";
import { variableThingCells } from "./function-picks.js";
import { readNumberField } from "./program-editor.js";
import { useProgramKind } from "./program-kind.js";
import { RuleEditingSection } from "./rule-editing.js";
import type { OpenPick } from "./rule-panel-edits.js";
import { ThingPick } from "./thing-pick.js";

type NumberVariable = Extract<FunctionVariable, { kind: "number" }>;

/** The number of a variable, with the unit of its condition beside it. */
function NumberValue({
  variable,
  value,
  onChoose,
}: {
  variable: NumberVariable;
  value: number;
  onChoose: (value: number) => void;
}) {
  const programKind = useProgramKind();
  const number = conditionNumber(variable.condition, programKind);
  if (number === null) return null;
  const { unit } = programConditionDef(programKind, variable.condition);
  return (
    <span className="rule-panel-value">
      <span className="rule-panel-number">
        <ReactNumberField
          label={variable.name}
          number={number}
          value={value}
          rule={(text, held) => readNumberField(text, held, number)}
          onCommit={onChoose}
        />
      </span>
      {unit === undefined ? null : (
        <span className="rule-panel-unit">{unit}</span>
      )}
    </span>
  );
}

/** The thing of a variable: the control with its value and, while `open`, the pick of things under it. */
function ThingValue({
  used,
  variable,
  value,
  items,
  run,
  open,
  described,
  onToggle,
  onChoose,
}: {
  used: ProgramFunction;
  variable: FunctionVariable;
  value: VariableValue;
  items: readonly string[];
  run: ShownRun | null;
  open: boolean;
  described: boolean;
  onToggle: () => void;
  onChoose: (value: ItemId) => void;
}) {
  const own = useRef<HTMLDivElement>(null);
  /** The player has just opened the pick, so the focus goes to it once it stands. */
  const opening = useRef(false);
  useLayoutEffect(() => {
    if (!open || !opening.current) return;
    opening.current = false;
    own.current
      ?.querySelector<HTMLElement>('.pick-cell[tabindex="0"]')
      ?.focus();
  });
  const gone = isGonePart(value);
  const words = gone
    ? goneWords(value.gone)
    : targetName(ITEMS[value as ItemId].name);
  return (
    <>
      <div className={gone ? "variable-value variable-gone" : "variable-value"}>
        <ReactButton
          text={`${words} ${open ? "▴" : "▾"}`}
          label={`${variable.name}: ${words}`}
          selected={open}
          expanded={open}
          onClick={() => {
            opening.current = !open;
            onToggle();
          }}
        />
      </div>
      {open ? (
        <div className="variable-pick" ref={own}>
          <ThingPick
            label={variable.name}
            cells={variableThingCells(used, variable.id, value, items, run)}
            describe={
              described ? (thing) => ITEMS[thing as ItemId].description : null
            }
            onChoose={(thing) => onChoose(thing as ItemId)}
          />
        </div>
      ) : null}
    </>
  );
}

/**
 * The part „Zmienne” of a rule with the action `action`; nothing where it uses no function, `used`, with
 * a variable.
 */
export function VariableValues({
  used,
  action,
  items,
  run,
  described,
  active,
  onShow,
  onChoose,
}: {
  used: ProgramFunction | null;
  action: RuleAction | null;
  /** The things the player has discovered. */
  items: readonly string[];
  /** The run whose copy is edited, whose map or revealed world narrows what may be picked; null on Programy. */
  run: ShownRun | null;
  described: boolean;
  /** The pick that stands open in the editing. */
  active: OpenPick | null;
  onShow: (pick: OpenPick | null) => void;
  onChoose: (id: VariableId, value: VariableValue) => void;
}) {
  const variables = used?.variables ?? [];
  if (used === null || action === null || !isFunctionUse(action)) return null;
  if (variables.length === 0) return null;
  return (
    <RuleEditingSection heading="Zmienne">
      <div className="variable-values">
        {variables.map((variable) => {
          const value = valueInUse(variable, action);
          const pick = `variable:${variable.id}` as const;
          return (
            <div className="variable-row" key={variable.id}>
              <span className="variable-name">{variable.name}</span>
              {variable.kind === "number" ? (
                <NumberValue
                  variable={variable}
                  value={value as number}
                  onChoose={(number) => onChoose(variable.id, number)}
                />
              ) : (
                <ThingValue
                  used={used}
                  variable={variable}
                  value={value}
                  items={items}
                  run={run}
                  open={active === pick}
                  described={described}
                  onToggle={() => onShow(active === pick ? null : pick)}
                  onChoose={(thing) => onChoose(variable.id, thing)}
                />
              )}
            </div>
          );
        })}
      </div>
    </RuleEditingSection>
  );
}
