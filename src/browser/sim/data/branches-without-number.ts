/**
 * The branches of the trees of character skills that are no number (D-770, D-772). `BRANCHES` in
 * `skills.ts` takes each of them in the place of its tier, so their order there is the order on the
 * screen Wiedza.
 */
export const BRANCHES_WITHOUT_NUMBER = {
  dismantling: {
    skill: "campfireCrafting",
    tier: 4,
    name: "Rozbiórka",
    description: "Wygasłe ognisko da się rozebrać, a z niego wracają 3 patyki",
    costs: [3],
    effect: { kind: "action", action: "dismantleCampfire" },
  },
} as const;
