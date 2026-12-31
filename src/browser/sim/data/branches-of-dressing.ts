/**
 * The branches of the tree of the cook, „Oprawianie” (D-1312). `BRANCHES` in `skills.ts` spreads them in
 * its place, so their order there is the order on the screen Wiedza.
 */
export const BRANCHES_OF_DRESSING = {
  // By tier (D-496).
  quickDressing: {
    skill: "dressing",
    tier: 1,
    name: "Szybkie oprawianie",
    description: "Krótsze każde oprawianie tuszy",
    costs: [1, 1, 1],
    effect: {
      kind: "grownDuration",
      actions: ["dress"],
      amount: 4,
    },
    preview: { base: 0, step: 4, unit: "min skrócenia" },
  },
  carefulCutting: {
    skill: "dressing",
    tier: 2,
    name: "Dokładne cięcie",
    description:
      "Szansa na jedną sztukę mięsa więcej przy każdym oprawieniu; sztuka, na którą nie ma miejsca, przepada",
    costs: [1, 2],
    effect: { kind: "extraPiece", amount: 0.15 },
    preview: { base: 0, step: 15, unit: "%" },
  },
} as const;
