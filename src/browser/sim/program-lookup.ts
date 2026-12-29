import type { ProgramId, SavedProgram } from "./types.js";

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

/** Deep equality of plain data: the same keys with equal values, arrays in order. */
export function sameData(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (!isObject(a) || !isObject(b) || Array.isArray(a) !== Array.isArray(b))
    return false;
  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every((key) => Object.hasOwn(b, key) && sameData(a[key], b[key]))
  );
}

/** The program of the list numbered `id`, or undefined where none is, such as after a deletion. */
export function programById(
  programs: readonly SavedProgram[],
  id: ProgramId | null | undefined,
): SavedProgram | undefined {
  return id === null || id === undefined
    ? undefined
    : programs.find((saved) => saved.id === id);
}
