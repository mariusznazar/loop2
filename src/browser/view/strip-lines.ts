// Stub until the strip's lines are written: the test of the strip stands failing on its assertions.
import type { MapId } from "../sim/types.js";

export type StripLayout = "computer" | "phone";

export function stripLines(_solved: readonly MapId[], _layout: StripLayout) {
  return { regions: [], counters: { krainy: null, postep: "" } };
}

export function countBeyondRightEdge(
  _circles: readonly unknown[],
  _scrolledTo: number,
  _width: number,
): number {
  return 0;
}
