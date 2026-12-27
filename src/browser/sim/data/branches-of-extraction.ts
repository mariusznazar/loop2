/**
 * The branches of the tree of extraction, „Wydobycie”. `BRANCHES` in `skills.ts` spreads them in
 * its place, so their order there is the order on the screen Wiedza.
 */
export const BRANCHES_OF_EXTRACTION = {
  // The numbers of the preview are those the player sees before the purchase: what the ore asks
  // (items.ts) with no branch, changed by the ranks (D-954). The effects give only the change per
  // rank.
  sureBlow: {
    skill: "extraction",
    tier: 1,
    name: "Pewny cios",
    description: "Większa szansa odłupania",
    costs: [1, 1, 2],
    effect: { kind: "extractionChance", amount: 0.05 },
    preview: { base: 70, step: 5, unit: "%" },
  },
  quickBlow: {
    skill: "extraction",
    tier: 1,
    name: "Szybki cios",
    description: "Krótsze odłupywanie i rozłupywanie",
    costs: [1, 1],
    effect: { kind: "duration", actions: ["chip", "split"], amount: 2 },
    preview: { base: 15, step: -2, unit: "min", minimum: 1 },
  },
  lightHand: {
    skill: "extraction",
    tier: 3,
    name: "Lekka ręka",
    description: "Odłupywanie mniej zużywa kilof",
    costs: [1, 2],
    effect: { kind: "extractionUses", amount: 2 },
    preview: {
      base: 10,
      step: -2,
      unit: { one: "użycie", few: "użycia", many: "użyć" },
    },
  },
  splitting: {
    skill: "extraction",
    tier: 4,
    name: "Rozłupanie",
    description: "Więcej sztuk naraz, a kilof przy tym pęka",
    costs: [2],
    effect: { kind: "action", action: "split" },
  },
  richVein: {
    skill: "extraction",
    tier: 6,
    name: "Bogata żyła",
    description: "Więcej sztuk przy udanym odłupaniu",
    costs: [3],
    effect: { kind: "extractionAmount", amount: 1 },
    preview: { base: 1, step: 1, unit: "szt." },
  },
} as const;
