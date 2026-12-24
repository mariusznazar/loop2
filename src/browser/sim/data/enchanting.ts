/**
 * The powers a mage can put into one piece of an item (D-791), by their identifiers, with their base
 * numbers. `into` names the property of an item's row that a kind kept piece by piece has where the
 * power goes into it: a weapon or a piece of clothing. `value` is the number a piece keeps: for
 * `flame` the damage taken off the creature's nearest blow, for `ember` the damage of the burn a turn,
 * for `frost` the turns of the slowing, for `warmth` the minutes of a map run it lasts.
 */
export const ENCHANTMENTS = {
  flame: { into: "weapon", value: 4 },
  ember: { into: "weapon", value: 5, turns: 4 },
  frost: { into: "weapon", value: 1 },
  warmth: { into: "clothing", value: 60, degreesPerMinute: 0.1 },
} as const satisfies Record<
  string,
  {
    into: "weapon" | "clothing";
    value: number;
    turns?: number;
    degreesPerMinute?: number;
  }
>;

export type EnchantmentKind = keyof typeof ENCHANTMENTS;

/** What each enchanting uses up from the backpack, the same for every power and target (D-792). */
export const ENCHANTING_PIECE = { item: "wolfFang", count: 1 } as const;
