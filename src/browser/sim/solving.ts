import type { FedGroupDef } from "./data/fed-people.js";
import type { MadeHereDef, MapDef } from "./data/map-defs.js";
import type { MapRun } from "./types.js";
import type { ItemId, MadeHereKind } from "./data/items.js";
import { fedGroupOf } from "./fed.js";
import { countMadeHere } from "./made-here.js";

/** The solving requirements of a map, in the order the condition is written (D-133). */
export type SolvingRequirementKind =
  | "streak"
  | "fedStreak"
  | "defeatedAttacks"
  | "backpackItem"
  | "madeHere"
  | "extractedHere";

/** What a requirement says of the map run: its count, the number the map requires, and whether it is met. */
type RequirementCount = {
  /**
   * The map run's count: its current streak, the minutes those fed have stayed fed, its beaten attacks, the
   * pieces in its backpack or the pieces made or extracted on it.
   */
  count: number;
  /** The number the map's solving condition requires. */
  required: number;
  met: boolean;
};

/** One item of an order map with the pieces of it made here and the number the map asks. */
export type MadeHerePart = {
  item: MadeHereKind;
  count: number;
  required: number;
};

/**
 * One requirement of a map's solving condition, with the map run's count of it. The requirement of
 * pieces in the backpack and the one of pieces extracted here name their item; the one of pieces made
 * here, one for the whole order map, holds its parts and its kit; the one of those fed holds their group,
 * whose words differ from map to map.
 */
export type SolvingRequirement =
  | ({ kind: "streak" | "defeatedAttacks" } & RequirementCount)
  | ({ kind: "fedStreak"; group: FedGroupDef } & RequirementCount)
  | ({
      kind: "backpackItem" | "extractedHere";
      item: ItemId;
    } & RequirementCount)
  | ({
      kind: "madeHere";
      parts: MadeHerePart[];
      kit: MadeHereDef["kit"];
    } & RequirementCount);

/**
 * The requirement of an order map. For one item `count` is the pieces made, also above the number asked;
 * for a kit each part counts up to its number, so that a surplus of one part hides no lack of another.
 */
function madeHereRequirement(
  run: MapRun,
  { items, kit }: MadeHereDef,
): SolvingRequirement {
  const parts = items.map(({ item, count: required }) => ({
    item,
    count: countMadeHere(run.character, run.madeHereCounts, item),
    required,
  }));
  return {
    kind: "madeHere",
    parts,
    kit,
    count: parts.reduce(
      (sum, part) =>
        sum + (kit ? Math.min(part.count, part.required) : part.count),
      0,
    ),
    required: parts.reduce((sum, part) => sum + part.required, 0),
    met: parts.every((part) => part.count >= part.required),
  };
}

/**
 * Each requirement present in the map's solving condition, streak first, the count of those fed right after
 * it, then beaten attacks, the pieces of an item in the backpack, the pieces made here and the pieces
 * extracted here last, with the map run's count of it. The pieces in the backpack are those as it
 * stands, a piece in the gear counting for none (D-136, D-455); those made here count in the gear too.
 * A requirement the map's data leaves out is not given. It reads the map run as it stands, also after its end. Inputs stay unchanged.
 */
export function solvingRequirements(
  run: MapRun,
  map: MapDef,
): SolvingRequirement[] {
  const { streak, fedStreak, defeatedAttacks } = map.solving;
  const { backpackItem, madeHere, extractedHere } = map.solving;
  const requirements: SolvingRequirement[] = [];
  if (streak !== undefined)
    requirements.push({
      kind: "streak",
      count: run.streak,
      required: streak,
      met: run.streak >= streak,
    });
  if (fedStreak !== undefined)
    requirements.push({
      kind: "fedStreak",
      group: fedGroupOf(map)!,
      count: run.fedStreak,
      required: fedStreak,
      met: run.fedStreak >= fedStreak,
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
  if (madeHere !== undefined)
    requirements.push(madeHereRequirement(run, madeHere));
  if (extractedHere !== undefined) {
    const { item, count: required } = extractedHere;
    const count = countMadeHere(run.character, run.madeHereCounts, item);
    requirements.push({
      kind: "extractedHere",
      item,
      count,
      required,
      met: count >= required,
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
