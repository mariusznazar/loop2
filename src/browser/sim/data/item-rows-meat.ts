/**
 * The rows of the carcasses, the meat and the dried meat, in the place `items.ts` spreads them into the
 * items' data. They stand apart from the other rows for the size of one file (D-425), and `items.ts`
 * alone reads them: it checks them as it checks its own rows. No character eats raw meat, and there is one
 * kind of it for every animal (D-1310, D-1311).
 */

/** Meat and dried meat come with the first beaten animal of either kind. */
const BEATEN_ANIMAL = [
  { kind: "beaten", creature: "wolf" },
  { kind: "beaten", creature: "bear" },
] as const;

export const MEAT_ROWS = {
  wolfCarcass: {
    group: "materials",
    name: "tusza wilka",
    gender: "feminine",
    accusative: "tuszę wilka",
    instrumental: "tuszą wilka",
    plural: { few: "tusze wilka", many: "tusz wilka" },
    icon: "wolf-carcass",
    description:
      "Tusza na mięso, którą trzeba wpisać na listę „Wynieś”, żeby postać ją zabrała.",
    revealedBy: { kind: "beaten", creature: "wolf" },
    keeping: "counted",
    places: 5,
    // The pieces of meat are a starting value, which a change of data tunes (D-1311, D-18).
    dressing: { item: "meat", count: 3 },
  },
  bearCarcass: {
    group: "materials",
    name: "tusza niedźwiedzia",
    gender: "feminine",
    accusative: "tuszę niedźwiedzia",
    instrumental: "tuszą niedźwiedzia",
    plural: { few: "tusze niedźwiedzia", many: "tusz niedźwiedzia" },
    icon: "bear-carcass",
    description:
      "Wielka tusza na mięso, którą trzeba wpisać na listę „Wynieś”, żeby postać ją zabrała.",
    revealedBy: { kind: "beaten", creature: "bear" },
    keeping: "counted",
    places: 5,
    dressing: { item: "meat", count: 5 },
  },
  meat: {
    group: "materials",
    name: "mięso",
    gender: "neuter",
    accusative: "mięso",
    instrumental: "mięsem",
    plural: { few: "mięsa", many: "mięs" },
    mass: true,
    icon: "meat",
    description: "Surowe mięso, które nadaje się do ususzenia.",
    revealedBy: BEATEN_ANIMAL,
    keeping: "counted",
    animalFood: true,
  },
  driedMeat: {
    group: "food",
    name: "suszone mięso",
    gender: "neuter",
    accusative: "suszone mięso",
    instrumental: "suszonym mięsem",
    plural: { few: "suszone mięsa", many: "suszonych mięs" },
    mass: true,
    icon: "dried-meat",
    description: "Sycący zapas na dłuższą wyprawę.",
    revealedBy: BEATEN_ANIMAL,
    keeping: "counted",
    // Starting values, which a change of data tunes (D-18).
    food: { satiety: 50, minutes: 5 },
    recipe: {
      uses: [{ item: "meat", count: 1 }],
      minutes: 5,
      despiteHunger: true,
    },
  },
} as const;
