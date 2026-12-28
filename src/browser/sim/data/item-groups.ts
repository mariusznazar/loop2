/**
 * The kinds of the items, in the order the pick of a thing in the rule panel names them (D-1016),
 * each with its name for the player. Each row of `ITEMS` names one.
 */
export const ITEM_GROUPS = {
  food: { label: "Jedzenie" },
  healing: { label: "Leczenie" },
  weapons: { label: "Broń" },
  tools: { label: "Narzędzia" },
  clothing: { label: "Ubrania i osłony" },
  materials: { label: "Materiały i opał" },
} as const;

export type ItemGroupId = keyof typeof ITEM_GROUPS;
