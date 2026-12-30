/**
 * The words of the variables of a function in the rows of a program, on the page of the function and in the
 * sentence of the editing (D-1147, D-1208): the value a use puts in the place of a variable, or the name of
 * the variable. The list of the rules of a function, and the editing of one of them, say through
 * `ShownVariablesContext` which of the two their rows show, so no sentence elsewhere changes. Nothing draws
 * here.
 */
import { createContext, useContext } from "react";
import { programConditionDef } from "../sim/camp-programs.js";
import { ITEMS } from "../sim/data/items.js";
import { numberText, targetName } from "../sim/element-words.js";
import { valueInUse } from "../sim/function-variables.js";
import { goneWords, isGonePart } from "../sim/gone-parts.js";
import type {
  Condition,
  FunctionUse,
  FunctionVariable,
  ProgramFunction,
  ProgramKind,
} from "../sim/types.js";
import { useProgramKind } from "./program-kind.js";
import type { SentencePiece, ShowVariable } from "./rule-sentence.js";

/** The function whose rules the list draws, and the use whose values its rows show; no use on its own page. */
export type ShownVariables = {
  held: ProgramFunction;
  use: FunctionUse | null;
};

export const ShownVariablesContext = createContext<ShownVariables | null>(null);

/** What the list round the part shows in the places of variables; null outside the rules of a function. */
export function useShownVariables(): ShownVariables | null {
  return useContext(ShownVariablesContext);
}

/** A number with the unit of the condition it stands in, apart from it, „3” and „ szt.”; none without one. */
export function numberWords(
  number: number,
  condition: Condition["kind"] | undefined,
  programKind: ProgramKind,
): { value: string; unit: string } {
  const unit =
    condition === undefined
      ? undefined
      : programConditionDef(programKind, condition).unit;
  return {
    value: numberText(number),
    unit: unit === undefined ? "" : ` ${unit}`,
  };
}

/** What `use` puts in the place of `variable`: „Patyk”, „3 szt.” or the words of a thing the game no longer has. */
function valueWords(
  variable: FunctionVariable,
  use: FunctionUse,
  programKind: ProgramKind,
): SentencePiece {
  const value = valueInUse(variable, use);
  if (isGonePart(value)) return { text: goneWords(value.gone), gone: true };
  if (typeof value !== "number")
    return { text: targetName(ITEMS[value].name), gone: false };
  const words = numberWords(
    value,
    variable.kind === "number" ? variable.condition : undefined,
    programKind,
  );
  return { text: words.value + words.unit, gone: false };
}

/** The pieces a sentence of a rule of the function takes in the places of its variables. */
export function showVariable(
  { held, use }: ShownVariables,
  programKind: ProgramKind,
): ShowVariable {
  return (id) => {
    const variable = held.variables?.find((each) => each.id === id);
    if (variable === undefined) return undefined;
    return use === null
      ? { text: variable.name, gone: false, variable: "name" }
      : { ...valueWords(variable, use, programKind), variable: "value" };
  };
}

/** What the sentences round the part show in the places of variables; null for none. */
export function useVariableWords(): ShowVariable | null {
  const shown = useShownVariables();
  const programKind = useProgramKind();
  return shown === null ? null : showVariable(shown, programKind);
}

/** How many values the folded row of a use gives before it counts the rest (D-1147). */
const FOLDED_VALUES = 3;

/**
 * What the row of a use says after the name of the function: its values in the order of the variables,
 * the folded row the first three and how many more, the unfolded one all with their names; the sentence of
 * the editing takes `all` with no names. Nothing for a function with no variable.
 */
export function valuePieces(
  held: ProgramFunction,
  use: FunctionUse,
  programKind: ProgramKind,
  unfolded: boolean,
  all = unfolded,
): SentencePiece[] {
  const variables = held.variables ?? [];
  const shown = all ? variables : variables.slice(0, FOLDED_VALUES);
  const pieces = shown.flatMap((variable, index): SentencePiece[] => [
    { text: index === 0 ? " — " : " · ", gone: false },
    ...(unfolded ? [{ text: `${variable.name}: `, gone: false }] : []),
    valueWords(variable, use, programKind),
  ]);
  const more = variables.length - shown.length;
  return more > 0
    ? [...pieces, { text: ` · + ${more} więcej`, gone: false }]
    : pieces;
}

/** What a use says in one string, as the chronicle gives it: the name of the function and all its values. */
export function useText(
  held: ProgramFunction,
  use: FunctionUse,
  programKind: ProgramKind,
): string {
  const values = valuePieces(held, use, programKind, false, true);
  return held.name + values.map(({ text }) => text).join("");
}
