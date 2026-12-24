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
  weaponThrow: {
    skill: "oneHandedCombat",
    tier: 4,
    name: "Rzut bronią",
    description: "Zrobioną bronią da się rzucić: rani dużo mocniej i przepada",
    costs: [3],
    effect: { kind: "action", action: "throwWeapon" },
  },
  pawKick: {
    skill: "kicking",
    tier: 4,
    name: "Kop w łapę",
    description:
      "Kop bez obrażeń, po którym stworzenie do końca walki bije słabiej",
    costs: [3],
    effect: { kind: "action", action: "kickPaw" },
  },
  vigilance: {
    skill: "dodging",
    tier: 4,
    name: "Czujność",
    description: "Program może pytać, czy zbliża się pora napaści",
    costs: [3],
    effect: { kind: "condition", condition: "attackPossibleWithin" },
  },
  warmMeal: {
    skill: "eating",
    tier: 4,
    name: "Ciepły posiłek",
    description:
      "Posiłek zjedzony przy płonącym ognisku na godzinę spowalnia stygnięcie",
    costs: [3],
    effect: { kind: "warmMeal", percent: 50, minutes: 60 },
  },
  summoning: {
    skill: "senseSpell",
    tier: 4,
    name: "Przywołanie",
    description: "Jedzenie ze znanego kafelka w pobliżu przylatuje do plecaka",
    costs: [3],
    effect: { kind: "action", action: "summon" },
  },
  greatRenewing: {
    skill: "renewSpell",
    tier: 4,
    name: "Wielka odnowa",
    description:
      "Jeden długi czar naprawia naraz broń i tarczę, najwyżej do połowy zużycia",
    costs: [3],
    effect: { kind: "action", action: "greatRenewal" },
  },
} as const;
