/**
 * The list „Zmienne” of the page of a function (D-1148, D-1204): each variable with its name and „rzecz”
 * or „liczba”, and „⋯” with „Zmień nazwę” and „Usuń”, which stands off while a rule of the function holds
 * the variable. A change goes to the screen as a change of the content of the function. Nothing runs when
 * the module is imported.
 */
import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import type { FunctionContent } from "../sim/program-check.js";
import type {
  FunctionVariable,
  ProgramFunction,
  VariableId,
} from "../sim/types.js";
import {
  variableDeleteRefusal,
  variableName,
  withoutVariable,
  withVariableRenamed,
} from "../sim/variable-edits.js";
import {
  ReactMoreMenu,
  type MoreMenuItem,
} from "./controls/react-more-menu.js";
import { heldContent } from "./function-editing.js";
import { NameField } from "./program-head.js";
import { VARIABLE_NAME_MESSAGES } from "./variable-choice.js";

const KIND_WORDS = { thing: "rzecz", number: "liczba" } as const;

const USED_REASON = "Nie usuniesz: używa jej reguła funkcji.";

/**
 * The variables of `held`; nothing where it has none. After the deletion of the last one the focus goes to
 * `fallback`.
 */
export function VariableList({
  held,
  fallback,
  onChange,
}: {
  held: ProgramFunction;
  fallback: RefObject<HTMLElement | null>;
  onChange: (content: FunctionContent) => void;
}) {
  const [naming, setNaming] = useState<{
    id: VariableId;
    text: string;
  } | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const input = useRef<HTMLInputElement>(null);
  // Set by „Zmień nazwę”, so the commit that shows the field moves focus into it.
  const focusName = useRef(false);
  // The place in the list whose „⋯” takes the focus once the list is drawn again.
  const refocus = useRef<number | null>(null);
  const variables = held.variables ?? [];
  const content = heldContent(held);

  useLayoutEffect(() => {
    if (focusName.current) {
      focusName.current = false;
      input.current?.focus();
    }
    const at = refocus.current;
    if (at === null) return;
    refocus.current = null;
    const buttons = list.current?.querySelectorAll<HTMLElement>(
      ".more-menu > button",
    );
    (buttons?.[at] ?? buttons?.[at - 1] ?? fallback.current)?.focus();
  });

  if (variables.length === 0) return null;

  const checked =
    naming === null ? null : variableName(content, naming.id, naming.text);
  const error =
    checked !== null && !checked.ok
      ? VARIABLE_NAME_MESSAGES[checked.reason]
      : null;

  function save(): void {
    if (naming === null || error !== null) return;
    refocus.current = variables.findIndex(({ id }) => id === naming.id);
    setNaming(null);
    onChange(withVariableRenamed(content, naming.id, naming.text));
  }

  function items({ id, name }: FunctionVariable, at: number): MoreMenuItem[] {
    const used = variableDeleteRefusal(content, id) !== null;
    return [
      {
        kind: "action",
        key: "rename",
        text: "Zmień nazwę",
        takesFocus: true,
        onPick: () => {
          focusName.current = true;
          setNaming({ id, text: name });
        },
      },
      {
        kind: "action",
        key: "delete",
        text: "Usuń",
        destructive: true,
        disabled: used,
        ...(used && { reason: USED_REASON }),
        onPick: () => {
          refocus.current = at;
          setNaming(null);
          onChange(withoutVariable(content, id));
        },
      },
    ];
  }

  return (
    <div className="function-variables">
      <h3 className="group-heading">Zmienne</h3>
      <ul className="function-variable-list" aria-label="Zmienne" ref={list}>
        {variables.map((each, at) => (
          <li className="function-variable" key={each.id}>
            <span className="rule-variable-name">{each.name}</span>
            <span>{KIND_WORDS[each.kind]}</span>
            <ReactMoreMenu
              label={`Więcej: ${each.name}`}
              items={items(each, at)}
            />
          </li>
        ))}
      </ul>
      {naming === null ? null : (
        <NameField
          label="Nazwa zmiennej"
          error={error}
          value={naming.text}
          input={input}
          small
          onChange={(text) => setNaming({ ...naming, text })}
          onSave={save}
        />
      )}
    </div>
  );
}
