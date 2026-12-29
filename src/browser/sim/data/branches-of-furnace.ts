import { EXTRA_BLOW_OR_USE_UNIT } from "./branch-effects.js";

/**
 * The branches of the tree of the work at a furnace, „Praca przy piecu”. `BRANCHES` in `skills.ts`
 * spreads them in its place, so their order there is the order on the screen Wiedza.
 */
export const BRANCHES_OF_FURNACE = {
  // By tier (D-496).
  deftForging: {
    skill: "furnaceWork",
    tier: 1,
    name: "Wprawne kucie",
    description:
      "Krótsze wytwarzanie i przekuwanie miecza, żelaznego kilofa i napierśnika",
    costs: [1, 1, 2],
    effect: {
      kind: "grownDuration",
      actions: ["craft", "reforge"],
      amount: 4,
    },
    preview: { base: 0, step: 4, unit: "min skrócenia" },
  },
  thriftyFire: {
    skill: "furnaceWork",
    tier: 1,
    name: "Oszczędny ogień",
    description: "Dłuższe palenie każdego opału dołożonego do pieca",
    costs: [1, 1],
    // A kind of its own, so that the branch of the campfire's fuel does not reach the furnace.
    effect: { kind: "furnaceFuel", amount: 5 },
    preview: { base: 0, step: 5, unit: "min dodatkowego palenia" },
  },
  embersUnderAsh: {
    skill: "furnaceWork",
    tier: 3,
    name: "Żar pod popiołem",
    description: "Rozpalanie wygasłego pieca od żaru, bez krzesiwa",
    costs: [2],
    effect: { kind: "action", action: "rekindleFurnace" },
  },
  tempering: {
    skill: "furnaceWork",
    tier: 4,
    name: "Hartowanie",
    description:
      "Miecz, żelazny kilof i napierśnik wytrzymują więcej — stopień dodaje ciosy albo użycia przy wytworzeniu",
    costs: [1, 2],
    effect: {
      kind: "pieceNumber",
      number: "blows",
      otherNumber: "uses",
      amount: 5,
    },
    preview: { base: 0, step: 5, unit: EXTRA_BLOW_OR_USE_UNIT },
  },
  reforging: {
    skill: "furnaceWork",
    tier: 5,
    name: "Przekucie",
    description:
      "Przekuwanie mocno zużytego miecza, żelaznego kilofa albo napierśnika z plecaka z powrotem w rudę",
    costs: [3],
    effect: { kind: "action", action: "reforge" },
  },
} as const;
