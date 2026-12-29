/**
 * The rows of the two dishes the cook cooks, in the place `items.ts` spreads them into the items'
 * data. They stand apart from the other rows for the size of one file (D-425), and `items.ts` alone
 * reads them: it checks them as it checks its own rows. A dish holds no number of its own beyond its
 * food and its `dish` (D-1024), and `dish` stands beside `recipe` and is not one (D-1022).
 */
export const DISH_ROWS = {
  berrySoup: {
    group: "food",
    name: "zupa jagodowa",
    gender: "feminine",
    accusative: "zupę jagodową",
    instrumental: "zupą jagodową",
    plural: { few: "zupy jagodowe", many: "zup jagodowych" },
    icon: "cauldron",
    iconTitle: "Cauldron icon",
    description: "Gęsta zupa z jagód, która długo syci.",
    revealedBy: { kind: "met", archetype: "cook" },
    keeping: "counted",
    // Starting values, which a change of data tunes (D-1022, D-18).
    food: { satiety: 50, minutes: 5 },
    dish: {
      of: { item: "berry", count: 3 },
      slows: { need: "satiety", percent: 50, minutes: 180 },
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
    icon: "teapot-leaves",
    iconTitle: "Teapot leaves icon",
    description: "Gorący napar z mchu, który rozgrzewa ciało.",
    revealedBy: { kind: "met", archetype: "cook" },
    keeping: "counted",
    // Starting values, which a change of data tunes (D-1022, D-18).
    food: { satiety: 10, minutes: 5 },
    dish: {
      of: { item: "moss", count: 3 },
      slows: { need: "cooling", percent: 25, minutes: 240 },
      note: "wywar",
    },
  },
} as const;
