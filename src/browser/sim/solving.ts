import type { MapDef } from "./data/maps.js";
import type { MapRun } from "./types.js";
import type { ItemId } from "./data/items.js";

/** The solving requirements of a map, in the order the condition is written (D-133). */
export type SolvingRequirementKind =
  "streak" | "defeatedAttacks" | "backpackItem";

/** What a requirement says of the map run: its count, the number the map requires, and whether it is met. */
type RequirementCount = {
  /** The map run's count: its current streak, its beaten attacks or the pieces in its backpack. */
  count: number;
  /** The number the map's solving condition requires. */
  required: number;
  met: boolean;
};

/**
 * One requirement of a map's solving condition, with the map run's count of it. The requirement of
 * pieces names its item.
 */
export type SolvingRequirement =
  | ({ kind: "streak" | "defeatedAttacks" } & RequirementCount)
  | ({ kind: "backpackItem"; item: ItemId } & RequirementCount);

/**
 * Each requirement present in the map's solving condition, streak first, beaten attacks second and
 * the pieces of an item in the backpack third, with the map run's count of it. The pieces counted are
 * those in the backpack as it stands, a piece in the gear counting for none (D-136, D-455). A
 * requirement the map's data leaves out is not given. It reads the map run as it stands, also after
 * its end. Inputs stay unchanged.
 */
export function solvingRequirements(
  run: MapRun,
  map: MapDef,
): SolvingRequirement[] {
  const { streak, defeatedAttacks, backpackItem } = map.solving;
  const requirements: SolvingRequirement[] = [];
  if (streak !== undefined)
    requirements.push({
      kind: "streak",
      count: run.streak,
      required: streak,
      met: run.streak >= streak,
    });
  if (defeatedAttacks !== undefined)
    requirements.push({
      kind: "defeatedAttacks",
      count: run.defeatedAttacks,
      required: defeatedAttacks,
      met: run.defeatedAttacks >= defeatedAttacks,
    });
  if (backpackItem !== undefined) {
    const pieces = run.character.backpack[backpackItem.item];
    requirements.push({
      kind: "backpackItem",
      item: backpackItem.item,
      count: pieces,
      required: backpackItem.count,
      met: pieces >= backpackItem.count,
    });
  }
  return requirements;
}

/**
 * Whether the map run meets every solving requirement the map data defines.
 */
export function meetsSolving(run: MapRun, map: MapDef): boolean {
  return solvingRequirements(run, map).every((requirement) => requirement.met);
}
