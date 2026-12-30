/**
 * The words of an element's name as the player reads it, composed from pieces: a label, a number
 * with its unit, a target, the word of a direction. Pure and free of the view: a reader names an element the data no longer
 * hold whole from the pieces it has, so the simulation holds the composition beside the data.
 */
import type { ConditionDef } from "./data/conditions.js";

/** A resource's, an item's or a gear place's name in the player's words: its data name, capitalised. */
export function targetName(name: string): string {
  return name.charAt(0).toLocaleUpperCase("pl") + name.slice(1);
}

/**
 * A number cut down to tenths, with a decimal comma: 36.976 as „36,9”. The body row writes the
 * temperature so, and the sentence of a rule the number of a condition that takes tenths.
 */
export function tenths(value: number): string {
  // The body's numbers keep six decimal places, so value * 10 lies far from a whole number
  // unless the value is one tenth exactly, and the cut never falls a tenth short.
  return (Math.floor(value * 10) / 10).toFixed(1).replace(".", ",");
}

/** A whole number as it is, any other cut down to tenths with a decimal comma: 8 as „8”, 36.5 as „36,5”. */
export function numberText(value: number): string {
  return Number.isInteger(value) ? `${value}` : tenths(value);
}

/**
 * The pieces of a condition's name: its label, the word of its direction with the mark that joins it
 * to the label, where one does, its number and the unit that stands after the number,
 * and its target with the joint that stands before it — „·” for a resource or an item, „—” for a gear
 * place, as the sentences of the program editor write them.
 */
export type ConditionPieces = {
  label: string;
  direction?: { word: string; joint?: ":" };
  value?: number;
  unit?: string;
  target?: { name: string; joint: "·" | "—" };
};

/** The word of the direction a condition holds in, none for a condition of one direction. */
export function directionPiece(
  { directions }: ConditionDef,
  opposite: boolean,
): ConditionPieces["direction"] {
  if (directions === undefined) return undefined;
  return {
    word: opposite ? directions.opposite : directions.plain,
    joint: directions.joint,
  };
}

/**
 * A condition's name from its pieces: „Zapas co najmniej 3 szt. · Patyk”, „Ognisko tutaj: nie ma”,
 * „Miejsce wyposażenia puste — Głowa”. A piece left out leaves out its own separator and space too,
 * so no dangling „:”, „·” or „—” stays behind.
 */
export function conditionName({
  label,
  direction,
  value,
  unit,
  target,
}: ConditionPieces): string {
  const way =
    direction === undefined ? "" : `${direction.joint ?? ""} ${direction.word}`;
  const number =
    value === undefined
      ? ""
      : ` ${numberText(value)}${unit === undefined ? "" : ` ${unit}`}`;
  const head = `${label}${way}${number}`;
  return target === undefined ? head : `${head} ${target.joint} ${target.name}`;
}

/** What stands before the name at `at` of `count` names in a row: „a”, „a i b”, „a, b i c”. */
export function joint(at: number, count: number): "" | ", " | " i " {
  if (at === 0) return "";
  return at === count - 1 ? " i " : ", ";
}

/** Names in a row, as the game lists the things of „Idź”: „patyk, jagoda i mech”. */
export function namesInRow(names: readonly string[]): string {
  return names.map((name, at) => joint(at, names.length) + name).join("");
}

/** The pieces of an action's name: its label and the target it names, already in the player's words. */
export type ActionPieces = { label: string; target?: string };

/** An action's name from its pieces: „Wytwórz — Opatrunek”, or the label alone for an action with no target. */
export function actionName({ label, target }: ActionPieces): string {
  return target === undefined ? label : `${label} — ${target}`;
}
