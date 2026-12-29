/**
 * The branches of the tree of the cook, „Gotowanie” (D-1026). `BRANCHES` in `skills.ts` spreads them in
 * its place, so their order there is the order on the screen Wiedza.
 */
export const BRANCHES_OF_COOKING = {
  // By tier (D-496).
  quickCooking: {
    skill: "cooking",
    tier: 1,
    name: "Szybkie gotowanie",
    description: "Krótsze każde gotowanie potrawy",
    costs: [1, 1, 1],
    effect: {
      kind: "grownDuration",
      actions: ["cookDish", "cookPot"],
      amount: 2,
    },
    preview: { base: 0, step: 2, unit: "min skrócenia" },
  },
  extraPortion: {
    skill: "cooking",
    tier: 2,
    name: "Dodatkowa porcja",
    description:
      "Szansa na jedną porcję więcej przy każdym gotowaniu; porcja, na którą nie ma miejsca, przepada",
    costs: [1, 2],
    effect: { kind: "extraPortion", amount: 0.15 },
    preview: { base: 0, step: 15, unit: "%" },
  },
  bigPot: {
    skill: "cooking",
    tier: 4,
    name: "Duży garnek",
    description:
      "Otwiera „Ugotuj w garnku”, które gotuje trzy porcje w dużym garnku",
    costs: [3],
    effect: { kind: "action", action: "cookPot" },
  },
  embersCooking: {
    skill: "cooking",
    tier: 5,
    name: "Gotowanie na żarze",
    description:
      "Pozwala zacząć jedno gotowanie w ciągu godziny po zgaśnięciu ogniska",
    costs: [3],
    effect: { kind: "embers" },
  },
} as const;
