/**
 * The rows of the dishes the cook cooks, in the place `items.ts` spreads them into the items'
 * data. They stand apart from the other rows for the size of one file (D-425), and `items.ts` alone
 * reads them: it checks them as it checks its own rows. A dish holds no number of its own beyond its
 * food and its `dish` (D-1025), and `dish` stands beside `recipe` and is not one (D-1023). A dish holds
 * one effect, named by its kind: it slows a need, it hastens a return, or it strengthens an action.
 */
export const DISH_ROWS = {
  berrySoup: {
    group: "food",
    name: "zupa jagodowa",
    gender: "feminine",
    accusative: "zupę jagodową",
    instrumental: "zupą jagodową",
    plural: { few: "zupy jagodowe", many: "zup jagodowych" },
    icon: "berry-soup",
    description: "Gęsta zupa z jagód, która długo syci.",
    revealedBy: { kind: "met", archetype: "cook" },
    keeping: "counted",
    // Starting values, which a change of data tunes (D-1023, D-18).
    food: { satiety: 50, minutes: 5 },
    dish: {
      of: [{ item: "berry", count: 3 }],
      effect: { kind: "slows", need: "satiety", percent: 50, minutes: 180 },
      note: "zupa",
    },
  },
  mossBrew: {
    group: "food",
    name: "gorący wywar z mchu",
    gender: "masculine",
    accusative: "gorący wywar z mchu",
    instrumental: "gorącym wywarem z mchu",
    plural: { few: "gorące wywary z mchu", many: "gorących wywarów z mchu" },
    icon: "moss-brew",
    description: "Gorący napar z mchu, który rozgrzewa ciało.",
    revealedBy: { kind: "met", archetype: "cook" },
    keeping: "counted",
    // Starting values, which a change of data tunes (D-1023, D-18).
    food: { satiety: 10, minutes: 5 },
    dish: {
      of: [{ item: "moss", count: 3 }],
      effect: { kind: "slows", need: "cooling", percent: 25, minutes: 240 },
      note: "wywar",
    },
  },
  mushroomsWithBerries: {
    group: "food",
    name: "grzyby z jagodami",
    gender: "plural",
    accusative: "grzyby z jagodami",
    instrumental: "grzybami z jagodami",
    plural: {
      one: "porcja grzybów z jagodami",
      oneAccusative: "porcję grzybów z jagodami",
      few: "porcje grzybów z jagodami",
      many: "porcji grzybów z jagodami",
    },
    icon: "mushrooms-with-berries",
    description:
      "Duszone grzyby z jagodami, po których szybciej wraca energia natury.",
    revealedBy: { kind: "recipeGiven", item: "mushroomsWithBerries" },
    keeping: "counted",
    // Starting values, which a change of data tunes (D-1023, D-18).
    food: { satiety: 45, minutes: 5 },
    dish: {
      of: [
        { item: "mushroom", count: 2 },
        { item: "berry", count: 1 },
      ],
      effect: {
        kind: "hastens",
        what: "natureEnergy",
        percent: 100,
        minutes: 180,
      },
      note: "grzyby",
    },
  },
  stew: {
    group: "food",
    name: "gulasz",
    gender: "masculine",
    accusative: "gulasz",
    instrumental: "gulaszem",
    plural: { few: "gulasze", many: "gulaszy" },
    icon: "stew",
    description: "Treściwy gulasz, po którym „Uderz” zadaje więcej obrażeń.",
    revealedBy: { kind: "recipeGiven", item: "stew" },
    keeping: "counted",
    // Starting values, which a change of data tunes (D-1023, D-18).
    food: { satiety: 60, minutes: 5 },
    dish: {
      of: [
        { item: "meat", count: 2 },
        { item: "mushroom", count: 1 },
      ],
      effect: {
        kind: "strengthens",
        action: "strike",
        damage: 4,
        minutes: 180,
      },
      note: "gulasz",
    },
  },
  pemmican: {
    group: "food",
    name: "pemikan",
    gender: "masculine",
    accusative: "pemikan",
    instrumental: "pemikanem",
    plural: { few: "pemikany", many: "pemikanów" },
    icon: "pemmican",
    description: "Mięso ubite z jagodami, które syci na bardzo długo.",
    revealedBy: { kind: "recipeGiven", item: "pemmican" },
    keeping: "counted",
    // Starting values, which a change of data tunes (D-1023, D-18).
    food: { satiety: 80, minutes: 5 },
    dish: {
      of: [
        { item: "meat", count: 2 },
        { item: "berry", count: 3 },
      ],
      effect: { kind: "slows", need: "satiety", percent: 75, minutes: 480 },
      note: "pemikan",
    },
  },
  herbBroth: {
    group: "food",
    name: "polewka ziołowa",
    gender: "feminine",
    accusative: "polewkę ziołową",
    instrumental: "polewką ziołową",
    plural: { few: "polewki ziołowe", many: "polewek ziołowych" },
    icon: "herb-broth",
    description: "Lekka polewka z ziół, po której szybciej wraca zdrowie.",
    revealedBy: { kind: "recipeGiven", item: "herbBroth" },
    keeping: "counted",
    // Starting values, which a change of data tunes (D-1023, D-18).
    food: { satiety: 30, minutes: 5 },
    dish: {
      of: [
        { item: "herb", count: 2 },
        { item: "mushroom", count: 1 },
      ],
      // Five times as fast is 400 % more.
      effect: { kind: "hastens", what: "health", percent: 400, minutes: 240 },
      note: "polewka",
    },
  },
} as const;
