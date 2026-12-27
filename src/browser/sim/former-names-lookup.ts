import { ACTIONS } from "./data/actions.js";
import { CONDITIONS, CONNECTIVES } from "./data/conditions.js";
import {
  FORMER_NAMES,
  type FormerCatalogue,
  type FormerEntry,
} from "./data/former-names.js";
import { GEAR_PLACES } from "./data/gear.js";
import { ITEMS } from "./data/items.js";
import { MAPS } from "./data/maps.js";
import { ARCHETYPES } from "./data/archetypes.js";
import { CREATURES } from "./data/creatures.js";
import { BRANCHES, SKILLS } from "./data/skills.js";

/**
 * The tables the lookup reads: the identifiers the data holds today, per catalogue, and the former
 * names of each catalogue. The default is the game's own data; a caller may give made-up tables.
 */
export type FormerSource = {
  today: Readonly<Record<FormerCatalogue, object>>;
  former: Readonly<
    Record<FormerCatalogue, Readonly<Record<string, FormerEntry>>>
  >;
};

/**
 * The answer: today's identifier, or an identifier gone with the name the player read for it.
 * `opposite` says that the element holds in the second direction of today's identifier.
 */
export type FormerAnswer =
  | { kind: "today"; id: string; opposite?: true }
  | { kind: "gone"; name: string };

const CURRENT_SOURCE: FormerSource = {
  today: {
    actions: ACTIONS,
    conditions: CONDITIONS,
    connectives: CONNECTIVES,
    gearPlaces: GEAR_PLACES,
    items: ITEMS,
    skills: SKILLS,
    branches: BRANCHES,
    maps: MAPS,
    creatures: CREATURES,
    archetypes: ARCHETYPES,
  },
  former: FORMER_NAMES,
};

/**
 * Today's identifier for an identifier of a saved document, or the name of an identifier gone from
 * the data (D-549). A row `became` is followed entry after entry until it reaches today's data or a
 * removal, each row that names a direction turning the direction once; an identifier with no row answers itself as gone, with the raw identifier as its name. The
 * rows are looked up as own keys only. A chain that runs in a circle answers gone with the identifier
 * where the circle closes, so the walk always ends; the register in the tests fails such a chain.
 */
export function formerIdentifier(
  catalogue: FormerCatalogue,
  id: string,
  source: FormerSource = CURRENT_SOURCE,
): FormerAnswer {
  const seen = new Set<string>();
  let current = id;
  let opposite = false;
  for (;;) {
    if (Object.hasOwn(source.today[catalogue], current)) {
      return opposite
        ? { kind: "today", id: current, opposite }
        : { kind: "today", id: current };
    }
    const rows = source.former[catalogue];
    if (!Object.hasOwn(rows, current)) {
      return { kind: "gone", name: current };
    }
    const entry = rows[current];
    if ("removed" in entry) {
      return { kind: "gone", name: entry.removed };
    }
    if (seen.has(current)) {
      return { kind: "gone", name: current };
    }
    seen.add(current);
    opposite = opposite !== (entry.opposite === true);
    current = entry.became;
  }
}
