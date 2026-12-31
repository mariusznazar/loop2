import { backpackCap, backpackCount } from "../sim/character.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import type { SkillId } from "../sim/data/skills.js";
import type { RunCharacter } from "../sim/types.js";
import type { ItemBadge } from "./controls/react-item-badge.js";

/** The heading of the backpack, „Plecak {places}/{cap}”, the cap being its height (D-64). */
function backpackHeading(
  character: RunCharacter,
  suppressed: readonly SkillId[],
): string {
  return `Plecak ${backpackCount(character.backpack)}/${backpackCap(character, suppressed)}`;
}

/** The items the backpack holds a piece of, in the items' order in the data. */
function heldItems(character: RunCharacter): ItemId[] {
  return (Object.keys(ITEMS) as ItemId[]).filter(
    (id) => character.backpack[id] > 0,
  );
}

/** The heading of the backpack and its badges, one for each kind held (D-311). */
export type BackpackBadges = { heading: string; badges: ItemBadge[] };

/**
 * The backpack as the screen of a map run shows it (D-311): the heading „Plecak {places}/{cap}” and
 * a badge for each kind it holds a piece of, in the items' order in the data, „{n} × {nazwa}” with
 * the icon of the item, „1 × patyk” too. The pieces of a kind kept piece by piece count as one kind.
 * The gear is no part of it (D-455). Pure.
 */
export function backpackBadges(
  character: RunCharacter,
  suppressed: readonly SkillId[],
): BackpackBadges {
  return {
    heading: backpackHeading(character, suppressed),
    badges: heldItems(character).map((id) => ({
      icon: ITEMS[id].icon,
      text: `${character.backpack[id]} × ${ITEMS[id].name}`,
    })),
  };
}
