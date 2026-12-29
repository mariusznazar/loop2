import { EXTRA_BLOW_UNIT } from "./branch-effects.js";

/**
 * The branches of the three trees of making: weapons, tools and clothing. `BRANCHES` in `skills.ts`
 * spreads them in its place, so their order there is the order on the screen Wiedza.
 */
export const BRANCHES_OF_MAKING = {
  // The branches of the three trees of making, tree by tree and within a tree by tier (D-496, D-562).
  strongBinding: {
    skill: "weaponCrafting",
    tier: 1,
    name: "Mocne wiązanie",
    description:
      "Wiązana broń znosi więcej ciosów — stopień dodaje je przy wytworzeniu",
    costs: [1, 1, 2],
    // The blows more go to each weapon whose row carries the mark of binding (items.ts), added to a
    // piece of it at its making, from the ranks its maker holds then (D-473).
    effect: { kind: "bindingBlows", amount: 5 },
    preview: { base: 0, step: 5, unit: EXTRA_BLOW_UNIT },
  },
  weaponNimbleHands: {
    skill: "weaponCrafting",
    tier: 1,
    name: "Sprawne ręce",
    description: "Krótsze wytwarzanie broni",
    costs: [1, 2],
    effect: { kind: "grownDuration", actions: ["craft"], amount: 2 },
    preview: { base: 0, step: 2, unit: "min skrócenia" },
  },
  repair: {
    skill: "weaponCrafting",
    tier: 4,
    name: "Naprawa",
    description: "Sznur cofa 10 ciosów zużycia tłuka albo włóczni.",
    costs: [3],
    effect: { kind: "action", action: "repair" },
  },
  keenEdge: {
    skill: "weaponCrafting",
    tier: 6,
    name: "Ostra krawędź",
    description:
      "Wytwarzana broń zadaje większe obrażenia — stopień dodaje je przy wytworzeniu",
    costs: [2],
    effect: { kind: "pieceNumber", number: "damage", amount: 2 },
    preview: {
      base: 0,
      step: 2,
      unit: {
        one: "dodatkowe obrażenie",
        few: "dodatkowe obrażenia",
        many: "dodatkowych obrażeń",
      },
    },
  },
  toolNimbleHands: {
    skill: "toolCrafting",
    tier: 1,
    name: "Sprawne ręce",
    description: "Krótsze wytwarzanie narzędzi",
    costs: [1, 2],
    effect: { kind: "grownDuration", actions: ["craft"], amount: 2 },
    preview: { base: 0, step: 2, unit: "min skrócenia" },
  },
  sturdyTools: {
    skill: "toolCrafting",
    tier: 3,
    name: "Wytrzymałe narzędzia",
    description:
      "Wytwarzane narzędzie znosi więcej użyć — stopień dodaje je przy wytworzeniu",
    costs: [1, 1, 2],
    effect: { kind: "pieceNumber", number: "uses", amount: 5 },
    preview: {
      base: 0,
      step: 5,
      unit: {
        one: "dodatkowe użycie",
        few: "dodatkowe użycia",
        many: "dodatkowych użyć",
      },
    },
  },
  sharpening: {
    skill: "toolCrafting",
    tier: 4,
    name: "Ostrzenie",
    description:
      "Kamień lub użycie osełki cofa 10 użyć zużycia toporka, 20 kilofa i żelaznego kilofa.",
    costs: [3],
    effect: { kind: "action", action: "sharpen" },
  },
  sharperTools: {
    skill: "toolCrafting",
    tier: 5,
    name: "Ostrzejsze narzędzia",
    description: "Wytwarzane narzędzie bardziej skraca swoją czynność",
    costs: [2, 2],
    effect: { kind: "pieceNumber", number: "shortening", amount: 1 },
    preview: { base: 0, step: 1, unit: "min szybciej" },
  },
  clothingNimbleHands: {
    skill: "clothingCrafting",
    tier: 1,
    name: "Sprawne ręce",
    description: "Krótsze wytwarzanie ubrań i tarczy",
    costs: [1, 2],
    effect: { kind: "grownDuration", actions: ["craft"], amount: 2 },
    preview: { base: 0, step: 2, unit: "min skrócenia" },
  },
  warmWeave: {
    skill: "clothingCrafting",
    tier: 2,
    name: "Ciepły splot",
    description:
      "Wytwarzane ubranie lepiej chroni przed chłodem — stopień dodaje to przy wytworzeniu",
    costs: [1, 1, 2],
    effect: { kind: "pieceNumber", number: "insulation", amount: 2 },
    preview: { base: 0, step: 2, unit: "% ocieplenia więcej" },
  },
  durableSeams: {
    skill: "clothingCrafting",
    tier: 4,
    name: "Trwałe szwy",
    description:
      "Wytwarzane ubranie dłużej się nie niszczy — stopień dodaje to przy wytworzeniu",
    costs: [1, 2],
    effect: { kind: "pieceNumber", number: "minutes", amount: 120 },
    preview: { base: 0, step: 120, unit: "min dłużej" },
  },
  patching: {
    skill: "clothingCrafting",
    tier: 5,
    name: "Łatanie",
    description: "Włókno cofa 120 minut zużycia noszonego ubrania.",
    costs: [3],
    effect: { kind: "action", action: "patch" },
  },
  strongShield: {
    skill: "clothingCrafting",
    tier: 6,
    name: "Mocna tarcza",
    description: "Wytwarzana tarcza znosi więcej ciosów",
    costs: [2],
    // The clothing draws no blows, so the raise reaches the shield alone.
    effect: { kind: "pieceNumber", number: "blows", amount: 5 },
    preview: { base: 0, step: 5, unit: EXTRA_BLOW_UNIT },
  },
} as const;
