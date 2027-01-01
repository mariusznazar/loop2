// The reference programs: programs of the closed lists of conditions and actions that the tests of
// the simulation and the balance instrument run to see how a map is solved (D-427). Each is a
// `Program` of the game (src/browser/sim/types.ts), written in the short notation below, under an
// English identifier; REFERENCE_PROGRAMS holds them all by that identifier. A program is written
// here and nowhere else, and each carries the trip plan it is run with: what it takes from the
// chest and what it brings out. Beside each program the file names the map it is written for
// (REFERENCE_PROGRAM_MAPS) and the archetype (REFERENCE_PROGRAM_ARCHETYPES), and a program counts only
// for a character of that archetype (D-427). The group names are the game's own words, as the player sees them.

export const always = { kind: "always" };
export const temperatureBelow = (value) => ({
  kind: "temperatureBelow",
  value,
});
const temperatureAtLeast = (value) => ({
  ...temperatureBelow(value),
  opposite: true,
});
export const satietyBelow = (value) => ({ kind: "satietyBelow", value });
export const fedSatietyBelow = (value) => ({ kind: "fedSatietyBelow", value });
export const energyBelow = (value) => ({ kind: "natureEnergyBelow", value });
const energyAtLeast = (value) => ({ ...energyBelow(value), opposite: true });
export const staminaAtLeast = (value) => ({
  kind: "staminaBelow",
  value,
  opposite: true,
});
export const healthBelow = (value) => ({ kind: "healthBelow", value });
export const opponentBelow = (value) => ({
  kind: "opponentHealthBelow",
  value,
});
export const itemBelow = (item, value) => ({ kind: "itemBelow", item, value });
export const itemAtLeast = (item, value) => ({
  kind: "itemBelow",
  item,
  value,
  opposite: true,
});
export const hereBelow = (resource, value) => ({
  kind: "hereBelow",
  resource,
  value,
});
export const fireLeftBelow = (value) => ({
  kind: "campfireLeftBelow",
  value,
});
export const awayFromFire = { kind: "awayFromCampfire" };
const atFire = { ...awayFromFire, opposite: true };
const fireBurns = { ...fireLeftBelow(1), opposite: true };
export const emptyPlace = (place) => ({ kind: "emptyPlace", place });
/** „Przeciwnik szykuje”: whether the creature announced a move of this kind (D-1242). */
export const prepares = (move) => ({ kind: "opponentPrepares", move });
/** A list of two or more conditions that all have to hold, and one of which any has to. */
export const all = (...parts) => ({ connective: "all", parts });
export const any = (...parts) => ({ connective: "any", parts });

export const explore = { kind: "explore" };
export const wander = { kind: "wander" };
export const walkTo = (resource) => ({ kind: "walkTo", resource });
export const walkToFire = { kind: "walkToCampfire" };
export const gather = (resource) => ({ kind: "gather", resource });
export const chip = (resource) => ({ kind: "chip", resource });
export const patrol = (resource) => ({ kind: "patrol", resource });
export const craftFire = { kind: "craftCampfire" };
export const lightFire = { kind: "lightCampfire" };
export const flintFire = { kind: "flintCampfire" };
export const lanternFire = { kind: "lanternCampfire" };
// The three verbs with a target keep the item each acted on before: „Zapal” the stick, „Zasil” the
// stick and „Zjedz” the berry (D-443).
export const lightItem = { kind: "lightItem", item: "stick" };
export const feedFire = { kind: "feedCampfire", item: "stick" };
export const eat = { kind: "eat", item: "berry" };
export const eatItem = (item) => ({ kind: "eat", item });
export const cook = (dish) => ({ kind: "cookDish", item: dish });
export const feed = (item) => ({ kind: "feed", item });
export const walkToWanderers = { kind: "walkToWanderers" };
export const strike = { kind: "strike", item: "stick" };
export const strikeWith = (item) => ({ kind: "strike", item });
export const equip = (item) => ({ kind: "equip", item });
export const craft = (item) => ({ kind: "craft", item });
export const sharpen = (item) => ({ kind: "sharpen", item });
export const drop = (item) => ({ kind: "drop", item });
export const dress = (item) => ({ kind: "dress", item });
export const kick = { kind: "kick" };
export const dodge = { kind: "dodge" };
export const wrap = { kind: "wrap" };
export const spark = { kind: "spark" };
export const gust = { kind: "gust" };
export const ember = { kind: "ember" };
export const frost = { kind: "frost" };
export const tend = (item) => ({ kind: "tend", item });
export const pressure = (item) => ({ kind: "pressure", item });

/**
 * A program of the game from its notation. A rule is `[condition, action]`; a group is
 * `{ name, when, rules }`, its condition `always` where `when` is left out; `take` and `bring`
 * are lists of `[item, count]` of the trip plan. Groups and rules are numbered in order.
 */
export function program({ take = [], bring = [], groups }) {
  let ruleId = 1;
  const built = groups.map((group, index) => ({
    id: index + 1,
    name: group.name,
    condition: group.when ?? always,
    rules: group.rules.map(([condition, action]) => ({
      id: ruleId++,
      condition,
      action,
    })),
  }));
  return {
    tripPlan: {
      take: take.map(([item, count]) => ({ item, count })),
      bring: bring.map(([item, count]) => ({ item, count })),
    },
    groups: built,
    nextGroupId: built.length + 1,
    nextRuleId: ruleId,
  };
}

/** What a trip brings out: up to fifteen pieces of each kind a map holds. */
const ALL_OUT = [
  ["stick", 15],
  ["berry", 15],
  ["moss", 15],
  ["fiber", 15],
];

const STICKS_AND_BERRIES_OUT = [
  ["stick", 15],
  ["berry", 15],
];

/**
 * The program the acceptance test of Las ran before it ran the best program: 17 rules in one
 * group that keep the mage alive on a seed but do not solve Las, kept as a reference point.
 */
export const forestOldAcceptance = program({
  groups: [
    {
      name: "Program",
      rules: [
        [satietyBelow(35), eat],
        [temperatureBelow(36), lightFire],
        [temperatureBelow(36.5), feedFire],
        [temperatureBelow(35.2), walkToFire],
        [fireLeftBelow(1), craftFire],
        [itemBelow("berry", 1), gather("berry")],
        [itemBelow("berry", 1), walkTo("berry")],
        [hereBelow("berry", 1), explore],
        [itemBelow("berry", 1), wander],
        [itemBelow("stick", 8), gather("stick")],
        [itemBelow("stick", 8), walkTo("stick")],
        [temperatureBelow(36), lightItem],
        [always, explore],
        [awayFromFire, walkToFire],
        [always, gather("stick")],
        [always, gather("berry")],
        [always, wander],
      ],
    },
  ],
});

/**
 * Naive: the first thought of a new player. It explores, eats at the editor's default of 50 %,
 * lights and builds a campfire at 36.5 degrees, and gathers sticks up to 8 and berries always. It
 * never leaves the entrance tile, so it fails wherever the entrance holds little.
 */
export const forestNaive = program({
  groups: [
    {
      name: "Program",
      rules: [
        [always, explore],
        [satietyBelow(50), eat],
        [temperatureBelow(36.5), lightFire],
        [always, craftFire],
        [itemBelow("stick", 8), gather("stick")],
        [always, gather("berry")],
      ],
    },
  ],
});

/**
 * Decent: a player after a few deaths. One group of twelve rules with round numbers: it eats,
 * looks for a berry when hungry, walks back to the campfire when cold, and keeps eight sticks and
 * three berries.
 */
export const forestDecent = program({
  bring: ALL_OUT,
  groups: [
    {
      name: "Program",
      rules: [
        [satietyBelow(50), eat],
        [satietyBelow(50), gather("berry")],
        [satietyBelow(50), walkTo("berry")],
        [temperatureBelow(36), lightFire],
        [temperatureBelow(35.5), walkToFire],
        [fireLeftBelow(1), craftFire],
        [itemBelow("stick", 8), gather("stick")],
        [itemBelow("stick", 8), walkTo("stick")],
        [itemBelow("berry", 3), gather("berry")],
        [itemBelow("berry", 3), walkTo("berry")],
        [always, explore],
        [always, wander],
      ],
    },
  ],
});

// The rules of a fight (D-1263): „Odskocz” answers the creature's turn and stands on top; the others
// answer the character's turn, the first feasible one acting, so „Kopnij”, which costs nothing, is
// the last resort. No program of a map with a wolf kicks into its defence, which is back every round.

/** The nature energy a mage keeps for its fire: one „Otul”, or two campfires lit by a spell. */
const FIRE_RESERVE = 25;

/**
 * A rule of a fight of a mage that lives by the fire of its nature energy: it takes `action`, which
 * costs `price`, while the reserve stays whole, and below 50 health whatever stays.
 */
const sparing = (price, action) => [
  any(energyAtLeast(FIRE_RESERVE + price), healthBelow(50)),
  action,
];

const MAGE_DODGE = sparing(5, dodge);

/** What a mage strikes with where it casts no spell: a stick, else a kick. */
const MAGE_STRIKES = [sparing(4, strike), [always, kick]];

const FIGHT = { name: "Walka", rules: [MAGE_DODGE, ...MAGE_STRIKES] };

/** The strikes of a mage with no fire to keep energy for. */
const FIRELESS_STRIKES = [
  [always, strike],
  [always, kick],
];

const FIRELESS_FIGHT = {
  name: "Walka",
  rules: [[always, dodge], ...FIRELESS_STRIKES],
};

/**
 * What a character of stamina strikes with: a stick while its stamina reaches the strike and a dodge
 * after it, else a kick.
 */
const STAMINA_STRIKES = [
  [staminaAtLeast(50), strike],
  [always, kick],
];

const STAMINA_FIGHT = {
  name: "Walka",
  rules: [[always, dodge], ...STAMINA_STRIKES],
};

/**
 * The group of combat of a program that carries bandages: below 50 health it presses a bandage on
 * the wound before the strike, which takes one turn and gives back 25 health. The rule uses the action that the branch „Ucisk” opens.
 */
const FIGHT_WITH_BANDAGES = {
  name: "Walka",
  rules: [MAGE_DODGE, [healthBelow(50), pressure("bandage")], ...MAGE_STRIKES],
};

/**
 * The group of a program that carries bandages outside a fight: below 70 health it dresses with
 * one, the 25 it heals never going past full health.
 */
const DRESSING = dressingBelow(70);

/** The group of a program that dresses with a bandage below `health`. */
function dressingBelow(health) {
  return { name: "Opatrunek", rules: [[healthBelow(health), tend("bandage")]] };
}

/**
 * The group of a program that makes bandages: while it holds none it makes one from two pieces of
 * moss, gathers the moss, and walks to moss it knows.
 */
const MAKING_BANDAGES = {
  name: "Opatrunki",
  when: itemBelow("bandage", 1),
  rules: [
    [always, craft("bandage")],
    [itemBelow("moss", 2), gather("moss")],
    [itemBelow("moss", 2), walkTo("moss")],
  ],
};

/**
 * The groups of the roaming program: it builds its campfire where it stands and walks on for the
 * rest. Eats below 75 % satiety, looks for berries below 65 %, explores and wanders below 60 %,
 * lights the campfire below 36 degrees and keeps sticks and berries in stock.
 */
function roamingGroups({ fight }) {
  return [
    { name: "Jedzenie", rules: [[satietyBelow(75), eat]] },
    ...(fight ? [FIGHT] : []),
    {
      name: "Głód",
      when: satietyBelow(65),
      rules: [
        [itemBelow("berry", 1), gather("berry")],
        [itemBelow("berry", 1), walkTo("berry")],
      ],
    },
    {
      name: "Szukaj jedzenia",
      when: satietyBelow(60),
      rules: [
        [itemBelow("berry", 1), explore],
        [itemBelow("berry", 1), wander],
      ],
    },
    {
      name: "Zimno",
      when: temperatureBelow(36),
      rules: [
        [always, lightFire],
        [itemBelow("stick", 2), gather("stick")],
        [itemBelow("stick", 2), walkTo("stick")],
        [always, walkToFire],
        [always, craftFire],
        [itemBelow("stick", 6), gather("stick")],
        [itemBelow("stick", 6), walkTo("stick")],
      ],
    },
    {
      name: "Zapasy",
      rules: [
        [itemBelow("stick", 2), gather("stick")],
        [itemBelow("berry", 2), gather("berry")],
        [itemBelow("stick", 8), gather("stick")],
        [itemBelow("berry", 4), gather("berry")],
        [itemBelow("stick", 2), walkTo("stick")],
        [itemBelow("berry", 2), walkTo("berry")],
        [always, explore],
        [itemBelow("stick", 2), wander],
        [itemBelow("berry", 2), wander],
      ],
    },
  ];
}

/**
 * The groups of the settling program: it looks for a tile that holds both sticks and berries,
 * builds the campfire there and never leaves it. The group "Miejsce na ognisko" holds only while
 * the character stands away from a campfire: it walks back to a campfire if one stands somewhere,
 * else explores the tile, walks on where a resource is missing, and builds where both lie. The
 * thresholds are open: the stock of sticks and berries it gathers up to, and the temperature
 * below which it lights. So are the group of combat `fight`, none where false, the rules of eating, the action that lights and what is done by the
 * campfire before the stock is gathered, which another archetype does its own way.
 */
function settlingGroups({
  fight,
  berries,
  sticks = 8,
  coldAt = 36.4,
  bandages = false,
  eating = [[satietyBelow(75), eat]],
  light = lightFire,
  byFire = [],
}) {
  return [
    { name: "Jedzenie", rules: eating },
    ...(fight ? [fight] : []),
    ...(bandages ? [DRESSING] : []),
    {
      name: "Głód",
      when: satietyBelow(50),
      rules: [[itemBelow("berry", 1), gather("berry")]],
    },
    {
      name: "Miejsce na ognisko",
      when: awayFromFire,
      rules: [
        [always, walkToFire],
        [always, explore],
        [hereBelow("berry", 1), wander],
        [hereBelow("stick", 1), wander],
        [always, craftFire],
      ],
    },
    {
      name: "Zimno",
      when: temperatureBelow(coldAt),
      rules: [
        [always, light],
        [itemBelow("stick", 2), gather("stick")],
      ],
    },
    ...byFire,
    {
      name: "Zapasy",
      rules: [
        [itemBelow("berry", 2), gather("berry")],
        [itemBelow("stick", sticks), gather("stick")],
        [itemBelow("berry", berries), gather("berry")],
      ],
    },
  ];
}

/**
 * The best program found for Las with an empty backpack: the roaming program, 21 rules in 5
 * groups, with nothing taken from the chest. It lights its campfire with the spell of a mage, so
 * it pays nature energy for it.
 */
export const forestBest = program({
  bring: ALL_OUT,
  groups: roamingGroups({ fight: false }),
});

/** The settling program on Las with an empty backpack: worse there than the roaming one. */
export const forestSettled = program({
  bring: ALL_OUT,
  groups: settlingGroups({ fight: false, berries: 4 }),
});

/**
 * The settling program as a program of the earning loop on Las: it takes eight sticks from the
 * chest, so the campfire burns before the first chill, lights below 35.6 degrees and gathers up to
 * eleven sticks, which leaves more to bring out of a solved map run.
 */
export const forestLoopWithStock = program({
  take: [["stick", 8]],
  bring: ALL_OUT,
  groups: settlingGroups({
    fight: false,
    berries: 4,
    sticks: 11,
    coldAt: 35.6,
  }),
});

/**
 * The first version of the loop program: as many sticks brought out as taken, the rest in
 * berries.
 */
export const forestLoopWithStockV1 = program({
  take: [["stick", 8]],
  bring: ALL_OUT,
  groups: settlingGroups({ fight: false, berries: 7 }),
});

/** Naive on Las - głębiej: the decent program of Las with the rules of a fight added, nothing taken along. */
export const forestDeepNaive = program({
  bring: ALL_OUT,
  groups: [
    {
      name: "Program",
      rules: [
        ...FIGHT.rules,
        [satietyBelow(50), eat],
        [satietyBelow(50), gather("berry")],
        [satietyBelow(50), walkTo("berry")],
        [temperatureBelow(36), lightFire],
        [temperatureBelow(35.5), walkToFire],
        [fireLeftBelow(1), craftFire],
        [itemBelow("stick", 8), gather("stick")],
        [itemBelow("stick", 8), walkTo("stick")],
        [itemBelow("berry", 3), gather("berry")],
        [itemBelow("berry", 3), walkTo("berry")],
        [always, explore],
        [always, wander],
      ],
    },
  ],
});

/**
 * Decent on Las - głębiej: the roaming program with the group "Walka", and twelve sticks and
 * three berries taken from the chest.
 */
export const forestDeepDecent = program({
  take: [
    ["stick", 12],
    ["berry", 3],
  ],
  bring: ALL_OUT,
  groups: roamingGroups({ fight: true }),
});

/**
 * The best program found for Las - głębiej: the settling program with the group "Walka", eight
 * sticks and seven berries taken from the chest.
 */
export const forestDeepBest = program({
  take: [
    ["stick", 8],
    ["berry", 7],
  ],
  bring: ALL_OUT,
  groups: settlingGroups({ fight: FIGHT, berries: 4 }),
});

/** The same rules with nothing taken from the chest: what the best program is worth without it. */
export const forestDeepBestNoStock = program({
  bring: ALL_OUT,
  groups: settlingGroups({ fight: FIGHT, berries: 4 }),
});

/**
 * The groups of the settling program written for the branch "Obchód", where one round takes up to
 * twelve pieces without a draw in 40 minutes: the gathering of the settling program becomes
 * patrols. A character needs the branch to run it.
 */
function patrolGroups() {
  return [
    { name: "Jedzenie", rules: [[satietyBelow(75), eat]] },
    FIGHT,
    {
      name: "Miejsce na ognisko",
      when: awayFromFire,
      rules: [
        [always, walkToFire],
        [always, explore],
        [hereBelow("berry", 1), wander],
        [hereBelow("stick", 1), wander],
        [always, craftFire],
        [itemBelow("stick", 6), patrol("stick")],
      ],
    },
    {
      name: "Zimno",
      when: temperatureBelow(36.4),
      rules: [
        [always, lightFire],
        [itemBelow("stick", 2), patrol("stick")],
      ],
    },
    {
      name: "Zapasy",
      rules: [
        [itemBelow("berry", 2), patrol("berry")],
        [itemBelow("stick", 2), patrol("stick")],
      ],
    },
  ];
}

/** The patrol program on Las with an empty backpack. */
export const forestSettledPatrol = program({
  bring: ALL_OUT,
  groups: patrolGroups(),
});

/** The patrol program on Las - głębiej, with eight sticks and seven berries taken along. */
export const forestDeepSettledPatrol = program({
  take: [
    ["stick", 8],
    ["berry", 7],
  ],
  bring: ALL_OUT,
  groups: patrolGroups(),
});

/** A measuring program, not a player's: explores, gathers sticks, builds and lights, nothing else. */
export const measureFireOnly = program({
  groups: [
    {
      name: "Program",
      rules: [
        [always, lightFire],
        [always, craftFire],
        [always, explore],
        [always, gather("stick")],
      ],
    },
  ],
});

/** The same measuring program with eight sticks taken from the chest. */
export const measureFireOnlyWithSticks = program({
  take: [["stick", 8]],
  groups: [
    {
      name: "Program",
      rules: [
        [always, lightFire],
        [always, craftFire],
        [always, explore],
        [always, gather("stick")],
      ],
    },
  ],
});

/** The empty program: the character only waits. */
export const emptyProgram = program({
  groups: [{ name: "Program", rules: [] }],
});

/**
 * The settling program with five numbers open, as one of a family of threshold variants: when it
 * eats, below what satiety it looks for a berry, below what temperature it lights, and how many
 * sticks and berries it gathers up to. It takes eight sticks from the chest where `take` is set.
 */
function settledVariant({ eatAt, hungryAt, coldAt, sticks, berries, take }) {
  return program({
    take: take ? [["stick", 8]] : [],
    bring: STICKS_AND_BERRIES_OUT,
    groups: [
      { name: "Jedzenie", rules: [[satietyBelow(eatAt), eat]] },
      {
        name: "Głód",
        when: satietyBelow(hungryAt),
        rules: [[itemBelow("berry", 1), gather("berry")]],
      },
      {
        name: "Miejsce na ognisko",
        when: awayFromFire,
        rules: [
          [always, walkToFire],
          [always, explore],
          [hereBelow("berry", 1), wander],
          [hereBelow("stick", 1), wander],
          [always, craftFire],
        ],
      },
      {
        name: "Zimno",
        when: temperatureBelow(coldAt),
        rules: [
          [always, lightFire],
          [itemBelow("stick", 2), gather("stick")],
        ],
      },
      {
        name: "Zapasy",
        rules: [
          [itemBelow("berry", 2), gather("berry")],
          [itemBelow("stick", sticks), gather("stick")],
          [itemBelow("berry", berries), gather("berry")],
        ],
      },
    ],
  });
}

/** One variant of that family, as a sample of its shape. */
export const forestSettledVariantExample = settledVariant({
  eatAt: 60,
  hungryAt: 50,
  coldAt: 36,
  sticks: 8,
  berries: 5,
  take: true,
});

/**
 * A working program for Las: the settling loop program with eight sticks taken along, which
 * gathers moss and fiber once its needs are met. Its numbers are how many of each it gathers up
 * to; `campAtMoss` builds the campfire only on a tile with moss.
 */
function workingProgram({ sticks, berries, moss, fiber, campAtMoss }) {
  return program({
    take: [["stick", 8]],
    bring: ALL_OUT,
    groups: [
      { name: "Jedzenie", rules: [[satietyBelow(75), eat]] },
      {
        name: "Głód",
        when: satietyBelow(50),
        rules: [[itemBelow("berry", 1), gather("berry")]],
      },
      {
        name: "Miejsce na ognisko",
        when: awayFromFire,
        rules: [
          [always, walkToFire],
          [always, explore],
          [hereBelow("berry", 1), wander],
          [hereBelow("stick", 1), wander],
          ...(campAtMoss ? [[hereBelow("moss", 1), wander]] : []),
          [always, craftFire],
        ],
      },
      {
        name: "Zimno",
        when: temperatureBelow(35.6),
        rules: [
          [always, lightFire],
          [itemBelow("stick", 2), gather("stick")],
        ],
      },
      {
        name: "Zapasy",
        rules: [
          [itemBelow("berry", 2), gather("berry")],
          [itemBelow("stick", sticks), gather("stick")],
          [itemBelow("berry", berries), gather("berry")],
          [itemBelow("moss", moss), gather("moss")],
          [itemBelow("fiber", fiber), gather("fiber")],
        ],
      },
    ],
  });
}

/** The four working programs, named by the sticks, berries, moss and fiber they gather up to. */
export const forestWorkingS6B3M3F3 = workingProgram({
  sticks: 6,
  berries: 3,
  moss: 3,
  fiber: 3,
});
export const forestWorkingS5B3M6F0 = workingProgram({
  sticks: 5,
  berries: 3,
  moss: 6,
  fiber: 0,
});
export const forestWorkingS5B3M6F0CampAtMoss = workingProgram({
  sticks: 5,
  berries: 3,
  moss: 6,
  fiber: 0,
  campAtMoss: true,
});
export const forestWorkingS4B2M4F4 = workingProgram({
  sticks: 4,
  berries: 2,
  moss: 4,
  fiber: 4,
});

/**
 * For a map of cold and attackers where a mage has no campfire to rely on: eleven rules, no
 * campfire, no spell, nothing taken along. It eats below 60 %, fights, and keeps sticks and
 * berries in stock.
 */
export const deadZoneNoFire = program({
  groups: [
    { name: "Jedzenie", rules: [[satietyBelow(60), eat]] },
    FIRELESS_FIGHT,
    {
      name: "Zapasy",
      rules: [
        [always, explore],
        [itemBelow("stick", 2), gather("stick")],
        [itemBelow("berry", 4), gather("berry")],
        [itemBelow("stick", 2), walkTo("stick")],
        [itemBelow("berry", 4), walkTo("berry")],
        [itemBelow("stick", 2), wander],
        [itemBelow("berry", 4), wander],
      ],
    },
  ],
});

/**
 * For a map where a mage with the branch "Czysty płomień" lives on its nature energy: it takes
 * six sticks and four berries, builds one campfire on a tile with berries and relights it with
 * nature energy alone.
 */
export const wastelandCleanFlame = program({
  take: [
    ["stick", 6],
    ["berry", 4],
  ],
  groups: [
    { name: "Jedzenie", rules: [[satietyBelow(75), eat]] },
    {
      name: "Miejsce na ognisko",
      when: awayFromFire,
      rules: [
        [always, walkToFire],
        [always, explore],
        [hereBelow("berry", 1), wander],
        [always, craftFire],
      ],
    },
    {
      name: "Zimno",
      when: temperatureBelow(36.4),
      rules: [[always, lightFire]],
    },
    { name: "Zapasy", rules: [[itemBelow("berry", 6), gather("berry")]] },
  ],
});

/**
 * The best program found for Las - głębiej, written to bring bandages from the chest: the same
 * settling program with the group "Walka", that presses a bandage on the wound before the strike
 * below 50 health, and the group "Opatrunek", that dresses with one outside a fight below 70 health.
 * The list of what it takes holds the bandages first, then eight sticks and seven berries; the
 * backpack has 15 places, taken in the order of the list, so the berries give way to the bandages
 * and three of them come. It depends on the branch „Ucisk”: a character without it does nothing with
 * the rule of combat, and a bandage in a pocket of the gear is used up by that rule before one of the
 * backpack.
 */
export const forestBandages = program({
  take: [
    ["bandage", 4],
    ["stick", 8],
    ["berry", 7],
  ],
  bring: ALL_OUT,
  groups: settlingGroups({
    fight: FIGHT_WITH_BANDAGES,
    berries: 4,
    bandages: true,
  }),
});

/**
 * For Zbocze, which is solved with ten stones in the backpack at the completion: a program that
 * gathers stone wherever it stands away from its campfire, walks from the campfire to a stone it
 * knows, or wanders to look for one, until the backpack holds ten, and keeps them to the end. The cold
 * comes before the stone: below 36 degrees it walks back to its campfire, lights it or feeds it, and
 * where it has none it builds one on the tile it stands on, since the sticks and berries of Zbocze lie
 * too sparse to look for a tile that holds both. With ten stones the backpack has five places left
 * besides, so it keeps three sticks and two berries, and fetches them from the tiles it knows. It
 * takes eight sticks and seven berries from the chest and brings stone out. The stone of the maps
 * after Zbocze comes from the runs of the best program of Zbocze, `slopeStoneCarrier`, not from it.
 */
export const slopeStoneKeeper = program({
  take: [
    ["stick", 8],
    ["berry", 7],
  ],
  bring: [["stone", 15], ...STICKS_AND_BERRIES_OUT],
  groups: [
    { name: "Jedzenie", rules: [[satietyBelow(75), eat]] },
    FIGHT,
    {
      name: "Zimno",
      when: temperatureBelow(36),
      rules: [
        [always, lightFire],
        [itemBelow("stick", 2), gather("stick")],
        [always, walkToFire],
        [always, feedFire],
        [always, explore],
        [always, craftFire],
      ],
    },
    {
      name: "Głód",
      when: satietyBelow(50),
      rules: [
        [itemBelow("berry", 1), gather("berry")],
        [itemBelow("berry", 1), walkTo("berry")],
      ],
    },
    {
      name: "Z dala od ogniska",
      when: awayFromFire,
      rules: [
        [itemBelow("stone", 10), gather("stone")],
        [itemBelow("berry", 2), gather("berry")],
        [itemBelow("stick", 3), gather("stick")],
        [always, explore],
        [always, walkToFire],
        [always, craftFire],
      ],
    },
    {
      name: "Zapasy",
      rules: [
        [itemBelow("berry", 2), gather("berry")],
        [itemBelow("stick", 3), gather("stick")],
        [itemBelow("stone", 10), walkTo("stone")],
        [itemBelow("stick", 3), walkTo("stick")],
        [itemBelow("berry", 2), walkTo("berry")],
        [itemBelow("stone", 10), wander],
      ],
    },
  ],
});

/**
 * For Las — jar: the settling program with a group "Walka" that puts the club on before it strikes
 * with it, strikes with a stick where it holds no club, and kicks where it holds neither. It takes two
 * clubs and five berries from the chest, and no stick, which it gathers on the map: the runs that bring
 * out the stock of its clubs do not bring out the sticks of a longer list (D-477). It makes nothing: it
 * gathers fibre away from its campfire while it stands warm, above 36.6 degrees, and walks from the
 * campfire to fibre it knows, and the fibre it brings out is for the maps after it. Where the chest holds
 * no club, it fights with sticks.
 */
export const ravineClub = program({
  take: [
    ["club", 2],
    ["berry", 5],
  ],
  bring: ALL_OUT,
  groups: [
    { name: "Jedzenie", rules: [[satietyBelow(75), eat]] },
    {
      name: "Walka",
      rules: [
        MAGE_DODGE,
        [always, equip("club")],
        sparing(4, strikeWith("club")),
        ...MAGE_STRIKES,
      ],
    },
    {
      name: "Głód",
      when: satietyBelow(50),
      rules: [[itemBelow("berry", 1), gather("berry")]],
    },
    {
      name: "Miejsce na ognisko",
      when: awayFromFire,
      rules: [
        [temperatureBelow(36.6), walkToFire],
        [itemBelow("fiber", 3), gather("fiber")],
        [always, walkToFire],
        [always, explore],
        [hereBelow("berry", 1), wander],
        [hereBelow("stick", 1), wander],
        [always, craftFire],
      ],
    },
    {
      name: "Zimno",
      when: temperatureBelow(36.4),
      rules: [
        [always, lightFire],
        [itemBelow("stick", 2), gather("stick")],
      ],
    },
    {
      name: "Zapasy",
      rules: [
        [itemBelow("berry", 2), gather("berry")],
        [itemBelow("stick", 6), gather("stick")],
        [itemBelow("fiber", 3), gather("fiber")],
        [itemBelow("fiber", 3), walkTo("fiber")],
        [itemBelow("berry", 4), gather("berry")],
      ],
    },
  ],
});

/**
 * The settling program with the spell of Otulina: after its eating, below 36 degrees it casts
 * „Otul”, so the body warms while the camp is kept. The spell is refused while Otulina lasts and
 * while the nature energy does not reach its price; then the rules below it go on.
 */
function withWrapWhenCold(groups) {
  const [eating, ...rest] = groups;
  return [
    eating,
    {
      name: "Otul",
      when: temperatureBelow(36),
      rules: [[always, wrap]],
    },
    ...rest,
  ];
}

/** The nature energy each spell of a fight costs. */
const SPELL_PRICES = new Map([
  [spark, 10],
  [gust, 20],
  [ember, 15],
  [frost, 25],
]);

/**
 * The rules of a fight with `spells`, in their order, above the strikes. With `bear` the program
 * kicks into its defence, which takes its stamina and provokes no counterattack, before it would
 * strike.
 */
function spellFight(spells, { bear = false } = {}) {
  return [
    MAGE_DODGE,
    ...spells.map((action) => sparing(SPELL_PRICES.get(action), action)),
    ...(bear ? [[prepares("guard"), kick]] : []),
    ...MAGE_STRIKES,
  ];
}

/**
 * The settling program with spells in combat: its group "Walka" casts `spells` as `spellFight` orders
 * them, each while the game lets it be cast and the reserve of the fire allows.
 */
function withSpellsInCombat(groups, spells) {
  return groups.map((group) =>
    group.name === "Walka" ? { ...group, rules: spellFight(spells) } : group,
  );
}

/**
 * The settling program, which keeps its camp, with the spell of Otulina below 36 degrees. Nothing
 * taken from the chest, as the settling program on Las.
 */
export const forestSettledWrap = program({
  bring: ALL_OUT,
  groups: withWrapWhenCold(settlingGroups({ fight: false, berries: 4 })),
});

/**
 * The settling program with the group "Walka" that casts `spells`, with eight sticks and seven
 * berries taken from the chest.
 */
function settledSpellProgram(spells) {
  return program({
    take: [
      ["stick", 8],
      ["berry", 7],
    ],
    bring: ALL_OUT,
    groups: withSpellsInCombat(
      settlingGroups({ fight: FIGHT, berries: 4 }),
      spells,
    ),
  });
}

/**
 * The settling program with the group "Walka" on Las - głębiej, with eight sticks and seven berries
 * taken from the chest, as the program of the same fight; its group "Walka" casts „Iskra” before the
 * strike, as `sparing` gives.
 */
export const forestDeepSparkBest = settledSpellProgram([spark]);

/**
 * For Las — jar: `forestDeepSparkBest` whose group "Walka" casts „Szron” and „Żar” above „Iskra”. A
 * spell is refused while its effect lasts, so the program then takes a rule below it.
 */
export const ravineFrostEmber = settledSpellProgram([frost, ember, spark]);

/**
 * For Martwa strefa, which lays no stone and where a mage lights no fire: the program that fights with a club and
 * dresses with bandages, set against the programs without them on that map (D-428). It is
 * `deadZoneNoFire` with the club: it takes two clubs from the chest and strikes with the first, the
 * group of combat having the strike with the club first. The groups of combat and dressing are those of
 * `forestBandages`. It makes a bandage from the moss of the map while it holds fewer than two, and
 * dresses below 70 health. What takes time from survival, which is dressing outside a fight and making
 * a bandage, with the gathering of moss for it, stands below every group of `deadZoneNoFire`; in a
 * fight, where the thing is itself survival, the pressure of a bandage and the club stand above the
 * strikes of that program. Its fibre it gathers and brings out, and makes no rope. Its thresholds are
 * written once and are not tuned to a result.
 */
export const deadZoneClubAndBandages = program({
  take: [["club", 2]],
  bring: ALL_OUT,
  groups: [
    { name: "Jedzenie", rules: [[satietyBelow(60), eat]] },
    {
      name: "Walka",
      rules: [
        [always, dodge],
        [healthBelow(50), pressure("bandage")],
        [always, equip("club")],
        [always, strikeWith("club")],
        ...FIRELESS_STRIKES,
      ],
    },
    {
      name: "Zapasy",
      rules: [
        [always, explore],
        [itemBelow("stick", 2), gather("stick")],
        [itemBelow("berry", 4), gather("berry")],
        [itemBelow("stick", 2), walkTo("stick")],
        [itemBelow("berry", 4), walkTo("berry")],
        [itemBelow("stick", 2), wander],
        [itemBelow("berry", 4), wander],
      ],
    },
    DRESSING,
    {
      name: "Opatrunki",
      when: itemBelow("bandage", 2),
      rules: [
        [itemBelow("moss", 2), gather("moss")],
        [itemBelow("moss", 2), walkTo("moss")],
        [always, craft("bandage")],
      ],
    },
    {
      name: "Narzędzia",
      rules: [
        [itemBelow("fiber", 3), gather("fiber")],
        [itemBelow("fiber", 3), walkTo("fiber")],
      ],
    },
  ],
});

/**
 * For Zbocze, which lays stone: the program of `slopeStoneKeeper` that takes a toporek from the chest and
 * gathers sticks with it. Its group "Pas", under the group of combat, puts the toporek on with „Załóż —
 * Toporek”: into the first empty pocket while no pocket holds one, and refused otherwise, so a spare
 * waits in the backpack. It makes nothing. It takes one toporek, eight sticks and four berries from the
 * chest. Its thresholds are those of `slopeStoneKeeper`, written once and not tuned to a result.
 */
export const slopeToporekKeeper = program({
  take: [
    ["stoneHatchet", 1],
    ["stick", 8],
    ["berry", 4],
  ],
  bring: [["stone", 15], ...STICKS_AND_BERRIES_OUT],
  groups: [
    { name: "Jedzenie", rules: [[satietyBelow(75), eat]] },
    FIGHT,
    { name: "Pas", rules: [[always, equip("stoneHatchet")]] },
    {
      name: "Zimno",
      when: temperatureBelow(36),
      rules: [
        [always, lightFire],
        [itemBelow("stick", 2), gather("stick")],
        [always, walkToFire],
        [always, feedFire],
        [always, explore],
        [always, craftFire],
      ],
    },
    {
      name: "Głód",
      when: satietyBelow(50),
      rules: [
        [itemBelow("berry", 1), gather("berry")],
        [itemBelow("berry", 1), walkTo("berry")],
      ],
    },
    {
      name: "Z dala od ogniska",
      when: awayFromFire,
      rules: [
        [itemBelow("stone", 10), gather("stone")],
        [itemBelow("berry", 2), gather("berry")],
        [itemBelow("stick", 3), gather("stick")],
        [always, explore],
        [always, walkToFire],
        [always, craftFire],
      ],
    },
    {
      name: "Zapasy",
      rules: [
        [itemBelow("berry", 2), gather("berry")],
        [itemBelow("stick", 3), gather("stick")],
        [itemBelow("stone", 10), walkTo("stone")],
        [itemBelow("stick", 3), walkTo("stick")],
        [itemBelow("berry", 2), walkTo("berry")],
        [itemBelow("stone", 10), wander],
      ],
    },
  ],
});

/**
 * The groups of the two programs of Las — wyręb, whose fields do not renew: the settling program
 * with the group "Walka" that casts „Iskra” before the strike and the spell of Otulina below 36
 * degrees.
 */
function clearcutGroups() {
  return withSpellsInCombat(
    withWrapWhenCold(settlingGroups({ fight: FIGHT, berries: 4 })),
    [spark],
  );
}

/**
 * For Las — wyręb: the program that stays at its field, as `clearcutGroups` gives, with eight sticks
 * and seven berries taken from the chest.
 */
export const forestClearcutStay = program({
  take: [
    ["stick", 8],
    ["berry", 7],
  ],
  bring: ALL_OUT,
  groups: clearcutGroups(),
});

/**
 * The settling program that goes further when its field empties. Away from its campfire, before it
 * walks back, it gathers up to four berries and four sticks, explores the tile it stands on while it
 * holds fewer than four berries, and walks to berries and sticks it knows; below its other rules of
 * stores it walks to berries and sticks, and wanders for them, while it holds fewer than four of
 * either.
 */
function withForaging(groups) {
  const further = {
    "Miejsce na ognisko": (rules) => [
      [itemBelow("berry", 4), gather("berry")],
      [itemBelow("stick", 4), gather("stick")],
      [itemBelow("berry", 4), explore],
      [itemBelow("berry", 4), walkTo("berry")],
      [itemBelow("stick", 4), walkTo("stick")],
      ...rules,
    ],
    Zapasy: (rules) => [
      ...rules,
      [itemBelow("berry", 4), walkTo("berry")],
      [itemBelow("stick", 4), walkTo("stick")],
      [itemBelow("berry", 4), wander],
      [itemBelow("stick", 4), wander],
    ],
  };
  return groups.map((group) =>
    further[group.name]
      ? { ...group, rules: further[group.name](group.rules) }
      : group,
  );
}

/**
 * For Las — wyręb: `forestClearcutStay` that goes further when its field empties, as `withForaging`
 * gives, with the same take list.
 */
export const forestClearcutRoam = program({
  take: [
    ["stick", 8],
    ["berry", 7],
  ],
  bring: ALL_OUT,
  groups: withForaging(clearcutGroups()),
});

/**
 * The groups of the program of Pustkowie that lives with „Otul” and no campfire: it eats below 75 %,
 * casts „Otul” below 36.5 degrees, and explores, gathers berries up to four, walks to berries it
 * knows and wanders for more. Where `fight` is given, its rules stand in a group "Walka" below the
 * eating.
 */
function wrapGroups({ fight } = {}) {
  return [
    { name: "Jedzenie", rules: [[satietyBelow(75), eat]] },
    ...(fight ? [{ name: "Walka", rules: fight }] : []),
    {
      name: "Otul",
      when: temperatureBelow(36.5),
      rules: [[always, wrap]],
    },
    {
      name: "Zapasy",
      rules: [
        [always, explore],
        [itemBelow("berry", 4), gather("berry")],
        [itemBelow("berry", 4), walkTo("berry")],
        [itemBelow("berry", 4), wander],
      ],
    },
  ];
}

/** For Pustkowie, a map of frost with no stick: the program that lives with „Otul” alone. */
export const wastelandWrap = program({
  take: [["berry", 4]],
  groups: wrapGroups(),
});

/** What a mage fights a wolf with where it strikes with no club. */
const SPARK_FIGHT = spellFight([spark]);

/** A fight of Pustkowie — legowisko with `spells`, against the bear. */
const denFight = (...spells) => spellFight(spells, { bear: true });

/**
 * A program of Pustkowie — legowisko: that of Pustkowie with „Otul” that fights the bear by the rules
 * `fight`. It takes four berries and two sticks.
 */
function denProgram(fight) {
  return program({
    take: [
      ["berry", 4],
      ["stick", 2],
    ],
    groups: wrapGroups({ fight }),
  });
}

/**
 * For Pustkowie — legowisko, the program without „Podmuch”: it fights the bear with „Iskra”, kicks
 * into its defence where it casts none, else strikes with a stick, and kicks where it has no energy
 * to spare for any of them.
 */
export const wastelandDenFight = denProgram(denFight(spark));

/**
 * For Pustkowie — legowisko, `wastelandDenFight` that ends each encounter with „Podmuch” while its
 * nature energy allows, before it would strike.
 */
export const wastelandDenGust = denProgram(denFight(gust, spark));

/** For Pustkowie — legowisko, `wastelandDenFight` that casts „Żar” before „Iskra”. */
export const wastelandDenEmber = denProgram(denFight(ember, spark));

/** For Pustkowie — legowisko, `wastelandDenFight` that casts „Szron” before „Iskra”. */
export const wastelandDenFrost = denProgram(denFight(frost, spark));

/**
 * For Las — wyręb: the program that beats the wolves and brings out four of their raw hides, two for the
 * carrier and two for the tunic that the maps after it wear, and one of their fangs, which the stock keeps
 * for the enchantment of that tunic on Zbocze — grań (D-794). It makes neither; the balance instrument
 * makes both from these hides (D-477). It lives with „Otul” and no campfire
 * and fights with „Iskra”, else with a stick. It keeps one fang of the wolves and throws out the rest, which
 * keeps room in the backpack. It takes eight berries and two sticks, gathers up to as many of each and up
 * to three fibres, and wears nothing.
 */
export const forestClearcutMaker = program({
  take: [
    ["berry", 8],
    ["stick", 2],
  ],
  bring: [["wolfHide", 4], ["wolfFang", 1], ...ALL_OUT],
  groups: clearcutMakerGroups(),
});

/**
 * The groups of the maker of Las — wyręb. Where `bandages` is given, the group of dressing and the group
 * of making a bandage stand below the loot and above the gathering of stock. The loot keeps one fang of
 * the wolves, the one that the program brings out, and throws out each further fang.
 */
function clearcutMakerGroups({ bandages = false } = {}) {
  return [
    { name: "Jedzenie", rules: [[satietyBelow(75), eat]] },
    { name: "Walka", rules: SPARK_FIGHT },
    {
      name: "Otul",
      when: temperatureBelow(36.5),
      rules: [[always, wrap]],
    },
    { name: "Łup", rules: [[itemAtLeast("wolfFang", 2), drop("wolfFang")]] },
    ...(bandages ? [DRESSING, MAKING_BANDAGES] : []),
    {
      name: "Zapasy",
      rules: [
        [always, explore],
        [itemBelow("berry", 8), gather("berry")],
        [itemBelow("stick", 2), gather("stick")],
        [itemBelow("fiber", 3), gather("fiber")],
        [itemBelow("berry", 8), walkTo("berry")],
        [itemBelow("fiber", 3), walkTo("fiber")],
        [itemBelow("berry", 8), wander],
        [itemBelow("fiber", 3), wander],
      ],
    },
  ];
}

/**
 * For Las — wyręb II: `forestClearcutMaker` that dresses below 70 health with a bandage and, while it
 * holds none, makes one from the moss of the map, gathering the moss and walking to moss it knows. It
 * brings four wolf hides, one wolf fang and up to three bandages out. Its dressing and its making of bandages grow
 * „Opatrywanie małych ran”, whose practice the balance instrument pays into the character of the maps
 * after it, and its bandages reach the pockets of the program of Las — matecznik through the stock (D-438).
 * It takes one stick from the chest and leaves the other sticks there for the club of the maps after it.
 * Las — wyręb II and Las — wyręb are about equally hard: the balance instrument's check that the second
 * is harder than the first passes through the choice of this list. The one stick is that choice of the
 * reference program and no requirement of the game: a player may take none or two.
 */
export const forestClearcut2Bandages = program({
  take: [
    ["berry", 8],
    ["stick", 1],
  ],
  bring: [["wolfHide", 4], ["wolfFang", 1], ["bandage", 3], ...ALL_OUT],
  groups: clearcutMakerGroups({ bandages: true }),
});

/**
 * For Zbocze, with „nosidło ze skóry” on „Plecy”, which raises the height of the backpack (D-64): the
 * program that lives with „Otul” and no campfire, fights with „Iskra”, else with a stick, dresses below 90
 * health with a bandage, so after each bite of a wolf, and gathers stone up to ten, keeping them to the
 * end. While it holds fewer than ten stones it throws the loot of a wolf out with „Wyrzuć — skóra wilka”
 * and „Wyrzuć — kieł wilka”, so that the loot leaves room for the stones. It makes nothing and brings no
 * club out. It takes five berries, two sticks and three bandages from the chest, the bandages those that
 * the program of Las — wyręb II brings out, keeps five berries and brings stone out. Its dressing grows
 * „Opatrywanie małych ran”, whose practice the balance instrument pays into the character of the maps
 * after it, which buys „Ucisk” for Las — matecznik, and its stock takes the bandages from the runs of
 * Las — wyręb II, so that a fed attempt of Zbocze II brings stone and bandages together (D-438, D-477).
 */
export const slopeStoneCarrier = stoneCarrier();

/**
 * The program of Zbocze that carries stone, written once for `slopeStoneCarrier` and for the program of
 * Zbocze II.
 */
function stoneCarrier() {
  return program({
    take: [
      ["berry", 5],
      ["stick", 2],
      ["bandage", 3],
    ],
    bring: [["stone", 15]],
    groups: [
      { name: "Jedzenie", rules: [[satietyBelow(75), eat]] },
      { name: "Walka", rules: SPARK_FIGHT },
      dressingBelow(90),
      {
        name: "Otul",
        when: temperatureBelow(36.5),
        rules: [[always, wrap]],
      },
      {
        name: "Miejsce na kamień",
        when: itemBelow("stone", 10),
        rules: [
          [always, drop("wolfHide")],
          [always, drop("wolfFang")],
        ],
      },
      {
        name: "Zapasy",
        rules: [
          [itemBelow("berry", 5), gather("berry")],
          [itemBelow("stone", 10), gather("stone")],
          [always, explore],
          [itemBelow("berry", 5), walkTo("berry")],
          [itemBelow("stone", 10), walkTo("stone")],
          [itemBelow("berry", 5), wander],
          [itemBelow("stone", 10), wander],
        ],
      },
    ],
  });
}

/**
 * For Zbocze II: the same rules as `slopeStoneCarrier`, under the identifier the program of Zbocze II
 * holds in the measurement.
 */
export const slopeBandages = stoneCarrier();

/**
 * For Zbocze — grań, a map of deep frost with few sticks: the program that lives with „Otul” and,
 * once its body falls below 35.6 degrees, lights a campfire, walks back to one it knows or builds one,
 * and gathers sticks up to eight for it. It fights with „Iskra”, else with a stick, takes seven berries
 * and two sticks, and keeps seven berries and four sticks.
 */
function ridgeProgram() {
  return program({
    take: [
      ["stick", 2],
      ["berry", 7],
    ],
    groups: [
      { name: "Jedzenie", rules: [[satietyBelow(75), eat]] },
      { name: "Walka", rules: SPARK_FIGHT },
      {
        name: "Otul",
        when: temperatureBelow(36.5),
        rules: [[always, wrap]],
      },
      {
        name: "Zimno",
        when: temperatureBelow(35.6),
        rules: [
          [always, lightFire],
          [always, walkToFire],
          [always, craftFire],
          [itemBelow("stick", 8), gather("stick")],
          [itemBelow("stick", 8), walkTo("stick")],
        ],
      },
      {
        name: "Zapasy",
        rules: [
          [always, explore],
          [itemBelow("berry", 7), gather("berry")],
          [itemBelow("stick", 4), gather("stick")],
          [itemBelow("berry", 7), walkTo("berry")],
          [itemBelow("stick", 4), walkTo("stick")],
          [itemBelow("berry", 7), wander],
          [itemBelow("stick", 4), wander],
        ],
      },
    ],
  });
}

/** `ridgeProgram` with no clothing: the program of Zbocze — grań without the thing the wall asks for. */
export const slopeRidgeFire = ridgeProgram();

/** `ridgeProgram` that wears „kaftan ze skóry”, as its needs below name. */
export const slopeRidgeTunic = ridgeProgram();

/**
 * `ridgeProgram` that wears „kaftan ze skóry” enchanted with „ciepło”, and no „Druga skóra”, as its needs
 * below name (D-794): with „Druga skóra” the warmth would add nothing, since „Otul” then does not pass
 * with time.
 */
export const slopeRidgeWarmTunic = ridgeProgram();

/**
 * For Las — matecznik, whose entry cap is 0: the program that goes in with „tłuk” in the hand and a
 * bandage in each of the three pockets, as its needs below name, kicks into the defence of the bear,
 * and else strikes it with the club first, with „Iskra” where it cannot strike with the club, with a
 * stick where it has no energy for the spell, and with a kick where it has none to spare. Below 50 health it presses a bandage of a pocket on the
 * wound in a fight, with a rule that acts only for a character that bought „Ucisk”, which the practice
 * of dressing that the programs of Las — wyręb II and of Zbocze II pay into it buys. Outside a fight it
 * dresses below 70 health with a bandage of the backpack, which it makes from the moss of the map
 * while it holds none. The bandages of its pockets come to its stock from the runs of the program of
 * Las — wyręb II, which brings them out. It lives with „Otul” and no
 * campfire, and keeps eight berries and two sticks. Its list of what it takes names one stone, which
 * the entry cap keeps out of Las — matecznik. The club it wears is made by no program: the balance
 * instrument makes it from the ingredients of the stock, by the recipes, since no map lays the club
 * (D-477).
 */
export const forestLairClub = lairClubProgram();

/**
 * `forestLairClub` with its club enchanted by „płomyk”, as its needs below name (D-794): the same rules and
 * the same list of what it takes, written once in `lairClubProgram`.
 */
export const forestLairFlameClub = lairClubProgram();

/** The rules and the trip plan of the programs of Las — matecznik that wear a club. */
function lairClubProgram() {
  return program({
    take: [["stone", 1]],
    bring: ALL_OUT,
    groups: [
      { name: "Jedzenie", rules: [[satietyBelow(75), eat]] },
      {
        name: "Walka",
        rules: [
          MAGE_DODGE,
          [healthBelow(50), pressure("bandage")],
          [prepares("guard"), kick],
          sparing(4, strikeWith("club")),
          sparing(10, spark),
          ...MAGE_STRIKES,
        ],
      },
      {
        name: "Otul",
        when: temperatureBelow(36.5),
        rules: [[always, wrap]],
      },
      DRESSING,
      {
        name: "Opatrunki",
        when: itemBelow("bandage", 1),
        rules: [
          [always, craft("bandage")],
          [itemBelow("moss", 2), gather("moss")],
          [itemBelow("moss", 2), walkTo("moss")],
        ],
      },
      {
        name: "Zapasy",
        rules: [
          [always, explore],
          [itemBelow("berry", 8), gather("berry")],
          [itemBelow("stick", 2), gather("stick")],
          [itemBelow("berry", 8), walkTo("berry")],
          [itemBelow("stick", 2), walkTo("stick")],
          [itemBelow("berry", 8), wander],
          [itemBelow("stick", 2), wander],
        ],
      },
    ],
  });
}

/**
 * For Zbocze, the first map measured with the craftsman (D-438): he has no „Otul”, so he lives by a
 * campfire that a flint lights, and wears nothing. He takes one stone and nine sticks, which are a
 * flint, a campfire and its first fire, and five berries. The first fire waits for a tile that has
 * sticks and berries; until then the cold takes less health than a fire on a poor tile would cost him.
 * At the fire he keeps two sticks for the next one and eats before his satiety takes health, gathers
 * stones to the ten the map asks for and sticks up to eight, so that he can build the next campfire
 * where the stones are. He leaves the hide and the fang of a wolf, whose places the stones need, and
 * brings the stones out.
 */
export const slopeFlintCamp = program({
  take: [
    ["stone", 1],
    ["stick", 9],
    ["berry", 5],
  ],
  bring: [["stone", 15]],
  groups: [
    {
      name: "Jedzenie",
      when: satietyBelow(70),
      rules: [
        [always, eatItem("mushroom")],
        [always, eat],
      ],
    },
    STAMINA_FIGHT,
    { name: "Krzesiwo", rules: [[itemBelow("flint", 1), craft("flint")]] },
    {
      name: "Miejsce na kamień",
      rules: [
        [always, drop("wolfHide")],
        [always, drop("wolfFang")],
      ],
    },
    {
      name: "Zimno",
      when: temperatureBelow(36),
      rules: [
        [always, flintFire],
        [itemBelow("stick", 2), gather("stick")],
        [temperatureBelow(35.6), walkToFire],
      ],
    },
    {
      name: "Miejsce na ognisko",
      when: all(itemAtLeast("stick", 8), awayFromFire),
      rules: [
        [always, explore],
        [hereBelow("stick", 1), wander],
        [hereBelow("berry", 1), wander],
        [always, craftFire],
      ],
    },
    {
      name: "Głód",
      when: all(
        satietyBelow(70),
        itemBelow("berry", 1),
        itemBelow("mushroom", 1),
      ),
      rules: [
        [always, gather("berry")],
        [always, gather("mushroom")],
        [itemBelow("stick", 2), gather("stick")],
        [always, walkTo("berry")],
        [always, walkTo("mushroom")],
        [always, explore],
        [always, wander],
      ],
    },
    {
      name: "Zapasy",
      rules: [
        [itemBelow("stick", 2), gather("stick")],
        [itemBelow("berry", 2), gather("berry")],
        [itemBelow("stone", 10), gather("stone")],
        [itemBelow("stick", 8), gather("stick")],
      ],
    },
    {
      name: "Droga",
      when: any(itemBelow("stone", 10), itemBelow("stick", 2)),
      rules: [
        [always, explore],
        [itemBelow("stick", 2), walkTo("stick")],
        [always, walkTo("stone")],
        [always, wander],
      ],
    },
    { name: "Obóz", rules: [[always, walkToFire]] },
  ],
});

/**
 * The craftsman's program for an order map: he lives naked by a campfire that a flint lights and makes
 * the pieces the map asks for. The first fire waits for a tile that holds everything of `site`, so that
 * he seldom leaves it later; a character who settles where the material is missing only survives. Fuel
 * and food take most of his time, so he keeps few of both and gathers the material in what is left.
 * Dried berries wait for a time with no fresh ones, since one fills him as three do and takes one place.
 *
 * `left` holds while the order is not made, `make` are the rules of making, and `material` lists
 * `[condition, resource]`: what he takes and walks to while the condition holds, `takes` being the
 * action that takes it. `makeWhen` is given where the rules of making act beyond the order. `weapon` is a
 * weapon he strikes with before the rules of `fight`, and `leaves` lists the things of a beaten wolf he
 * throws away. `dish` is a dish he brings: he eats it before anything else, and while one is left he
 * neither seeks berries nor picks them. `dries` is false for a map no berry goes into from the chest: he
 * never holds the four berries the drying asks for there.
 */
function orderCamp({
  take,
  site,
  left,
  make,
  material = [],
  takes = gather,
  makeWhen = left,
  bring,
  weapon,
  fight = STAMINA_STRIKES,
  leaves = ["wolfHide", "wolfFang"],
  dish,
  dries = true,
}) {
  const noDish = dish ? [itemBelow(dish, 1)] : [];
  const noFood = all(
    itemBelow("berry", 1),
    ...(dries ? [itemBelow("driedBerry", 1)] : []),
    ...noDish,
  );
  const berriesBelow = (count) =>
    dish
      ? all(itemBelow("berry", count), ...noDish)
      : itemBelow("berry", count);
  return program({
    take,
    bring,
    groups: [
      {
        name: "Jedzenie",
        rules: [
          ...(dish ? [[satietyBelow(45), eatItem(dish)]] : []),
          ...(dries ? [[satietyBelow(35), eatItem("driedBerry")]] : []),
          [satietyBelow(60), eat],
        ],
      },
      {
        name: "Walka",
        rules: [
          [always, dodge],
          ...(weapon ? [[staminaAtLeast(50), strikeWith(weapon)]] : []),
          ...fight,
        ],
      },
      {
        name: "Miejsce w plecaku",
        rules: leaves.map((item) => [always, drop(item)]),
      },
      {
        name: "Miejsce na ognisko",
        when: all(itemAtLeast("stick", 8), awayFromFire),
        rules: [
          [always, explore],
          ...site.map((resource) => [hereBelow(resource, 1), wander]),
          [always, craftFire],
        ],
      },
      {
        name: "Zimno",
        when: temperatureBelow(36),
        rules: [
          [always, flintFire],
          [itemBelow("stick", 2), gather("stick")],
          [temperatureBelow(35.5), walkToFire],
        ],
      },
      {
        name: "Bez ognia",
        when: all(temperatureBelow(36), fireLeftBelow(1)),
        rules: [
          [itemAtLeast("stick", 8), craftFire],
          [itemBelow("stick", 8), gather("stick")],
          [always, walkToFire],
          [itemBelow("stick", 8), walkTo("stick")],
          [always, explore],
          [itemBelow("stick", 8), wander],
        ],
      },
      {
        name: "Głód",
        when: all(satietyBelow(50), noFood),
        rules: [
          [always, gather("berry")],
          [itemBelow("stick", 2), gather("stick")],
          [always, walkTo("berry")],
          [always, explore],
          [always, wander],
        ],
      },
      { name: "Zamówienie", when: makeWhen, rules: make },
      {
        name: "Suszenie",
        when: all(itemAtLeast("berry", 4), itemBelow("driedBerry", 2)),
        rules: dries ? [[always, craft("driedBerry")]] : [],
      },
      {
        name: "Najpierw",
        rules: [
          [itemBelow("stick", 2), gather("stick")],
          [berriesBelow(1), gather("berry")],
        ],
      },
      {
        name: "Materiał",
        when: left,
        rules: material.map(([lacks, resource]) => [lacks, takes(resource)]),
      },
      {
        name: "Zapasy",
        rules: [
          [itemBelow("stick", 3), gather("stick")],
          [berriesBelow(3), gather("berry")],
        ],
      },
      {
        name: "Droga",
        when: any(left, itemBelow("stick", 2)),
        rules: [
          [always, explore],
          [itemBelow("stick", 2), walkTo("stick")],
          [berriesBelow(1), walkTo("berry")],
          ...material.map(([lacks, resource]) => [lacks, walkTo(resource)]),
          [
            any(
              itemBelow("stick", 2),
              berriesBelow(1),
              ...material.map(([lacks]) => lacks),
            ),
            wander,
          ],
        ],
      },
      { name: "Obóz", rules: [[always, walkToFire]] },
    ].filter(({ rules }) => rules.length > 0),
  });
}

/**
 * For a map that asks for `count` ropes and keeps fiber out: the craftsman settles where sticks,
 * berries and fiber lie and twists each rope as soon as he has its three pieces of fiber.
 */
const ropesCamp = (count, { food = ["berry", 6], sticks = 8, ...camp } = {}) =>
  orderCamp({
    take: [["flint", 1], ["stick", sticks], ...(food ? [food] : [])],
    site: ["stick", "berry", "fiber"],
    left: itemBelow("rope", count),
    make: [[itemAtLeast("fiber", 3), craft("rope")]],
    material: [[itemBelow("fiber", 3), "fiber"]],
    ...camp,
  });

/** For „Las — polana”, which asks for eight ropes. */
export const forestGladeRopes = ropesCamp(8);

/** For „Las — polana II”, which asks for nine ropes. */
export const forestGladeNineRopes = ropesCamp(9);

/**
 * For „Las — młodnik”, which asks for six ropes, keeps out every food but dishes and grows no stick
 * back: he fills the backpack with sticks and lives on the berries of the map.
 */
export const forestSaplingsRopes = ropesCamp(6, {
  food: null,
  sticks: 14,
  dries: false,
});

/**
 * For „Las — młodnik” too, with four soups in place of four of the sticks: he settles without looking
 * at berries, and the time he would spend on them goes to the fire and the ropes.
 */
export const forestSaplingsSoups = ropesCamp(6, {
  food: ["berrySoup", 4],
  sticks: 10,
  site: ["stick", "fiber"],
  dish: "berrySoup",
  dries: false,
});

/**
 * For a map that asks for `count` hatchets and keeps out stone, sticks, rope and fiber: he brings no
 * fuel, so the sticks of the first campfire come before everything, and the flint and six berries
 * leave exactly their eight places in the backpack. A hatchet waits for a third stick, two being the
 * next fire. One of the hatchets hangs at his belt, where it shortens the gathering of sticks.
 */
const hatchetsCamp = (count) =>
  orderCamp({
    take: [
      ["flint", 1],
      ["berry", 6],
    ],
    site: ["stick", "berry"],
    left: itemBelow("stoneHatchet", count - 1),
    make: [
      [emptyPlace("pocket"), equip("stoneHatchet")],
      [itemAtLeast("stick", 3), craft("stoneHatchet")],
      [all(itemAtLeast("fiber", 3), itemBelow("rope", 1)), craft("rope")],
    ],
    material: [
      [itemBelow("stone", 1), "stone"],
      [all(itemBelow("fiber", 3), itemBelow("rope", 1)), "fiber"],
    ],
  });

/** For „Zbocze — rumowisko”, which asks for four hatchets. */
export const slopeScreeHatchets = hatchetsCamp(4);

/** For „Zbocze — rumowisko II”, which asks for five hatchets. */
export const slopeScreeFiveHatchets = hatchetsCamp(5);

/**
 * For „Zbocze — przełęcz”, which asks for a cap, a tunic and leggings of fiber: he puts each on as
 * soon as it is made, the smallest first, so that the next one is made in less cold. A place left
 * empty is a piece still to be made.
 */
export const slopePassClothes = orderCamp({
  take: [
    ["flint", 1],
    ["stick", 8],
    ["berry", 6],
  ],
  site: ["stick", "berry", "fiber"],
  left: any(emptyPlace("head"), emptyPlace("torso"), emptyPlace("legs")),
  make: [
    [always, equip("fiberTunic")],
    [always, equip("fiberLeggings")],
    [always, equip("fiberCap")],
    [emptyPlace("head"), craft("fiberCap")],
    [emptyPlace("legs"), craft("fiberLeggings")],
    [emptyPlace("torso"), craft("fiberTunic")],
  ],
  material: [[itemBelow("fiber", 8), "fiber"]],
});

/**
 * For a map that asks for `count` knives of wolf fang: the wolves come to him, so he keeps his fire,
 * his berries and his health, makes a knife of each fang and strikes with the first.
 */
const knivesCamp = (count) =>
  orderCamp({
    take: [
      ["flint", 1],
      ["stick", 8],
      ["berry", 6],
    ],
    site: ["stick", "berry"],
    left: itemBelow("fangKnife", count - 1),
    make: [
      [always, craft("fangKnife")],
      [emptyPlace("mainHand"), equip("fangKnife")],
    ],
    weapon: "fangKnife",
    leaves: ["wolfHide"],
  });

/** For „Las — wilczy trop”, which asks for five knives. */
export const forestWolfTrailKnives = knivesCamp(5);

/** For „Las — wilczy trop II”, which asks for six knives. */
export const forestWolfTrailSixKnives = knivesCamp(6);

/**
 * The strikes of a craftsman who holds a tool: a stick strikes only from an empty hand, so he takes one
 * in place of the tool.
 */
const TOOL_STRIKES = [
  [staminaAtLeast(50), strike],
  // „Załóż” acts outside a fight too, where nothing has health, so this condition holds it to a fight.
  [
    all(staminaAtLeast(50), opponentBelow(100), itemAtLeast("stick", 1)),
    equip("stick"),
  ],
  [always, kick],
];
const TOOL_FIGHT = [[always, dodge], ...TOOL_STRIKES];

/**
 * For a map of ore that lays no stone and keeps out ore and a spare pickaxe, and asks for `count` pieces
 * of it: he goes in with the pickaxe in his hand and `whet`, what he sharpens it with. While that lasts he
 * sharpens the pickaxe as soon as it has borne what one sharpening gives back, before it can break; with
 * an empty hand, as an earning loop may start him after one broke (D-460), he makes a new one of two
 * stones and his rope. A stick strikes only from an empty hand, so in a fight he takes one in place of
 * the pickaxe and puts the pickaxe on again after it. He brings the ore out for a whetstone.
 */
const oreCamp = (count, whet) =>
  orderCamp({
    take: [["flint", 1], ...whet, ["rope", 1], ["stick", 8], ["berry", 4]],
    bring: [["ore", 15]],
    site: ["stick", "berry", "ore"],
    left: itemBelow("ore", count),
    makeWhen: always,
    make: [
      [itemAtLeast("pickaxe", 1), equip("pickaxe")],
      [emptyPlace("mainHand"), craft("pickaxe")],
      [always, sharpen("pickaxe")],
    ],
    material: [[itemBelow("ore", count), "ore"]],
    takes: chip,
    fight: TOOL_STRIKES,
  });

/**
 * For „Zbocze — żleb”, which asks for eight: he sharpens with six stones, whose places a hide carrier on
 * his back gives, since no map before this one gives the ore of a whetstone.
 */
export const slopeGullyOre = oreCamp(8, [["stone", 6]]);

/** For „Zbocze — żleb II”, which asks for nine, with the list of „Zbocze — żleb”. */
export const slopeGullyNineOre = oreCamp(9, [["stone", 6]]);

const walkToFurnace = { kind: "walkToFurnace" };
const awayFromFurnace = { kind: "awayFromFurnace" };
const furnaceLeftBelow = (value) => ({ kind: "furnaceLeftBelow", value });
const lightFurnace = { kind: "lightFurnace" };
const feedFurnace = { kind: "feedFurnace", item: "stick" };

/** The rules that look for sticks while `lacks` holds: on the tile, on the nearest known one, else further on. */
const sticksWhile = (lacks) =>
  [gather("stick"), walkTo("stick"), explore, wander].map((action) => [
    lacks,
    action,
  ]);

/** The group that throws away each of `items`, so that they take no place in the backpack. */
const dropping = (...items) => ({
  name: "Miejsce w plecaku",
  rules: items.map((item) => [always, drop(item)]),
});

/**
 * The groups of a character who lives at a furnace: he warms at it, looks for berries when hungry, picks
 * the berries he passes, and keeps the furnace burning, since lighting it only when cold or when the
 * material is there solves fewer map runs.
 */
const FURNACE_CAMP = [
  {
    name: "Zimno",
    when: temperatureBelow(36),
    rules: [
      [all(awayFromFurnace, itemAtLeast("stick", 2)), walkToFurnace],
      [all(furnaceLeftBelow(1), itemAtLeast("stick", 2)), lightFurnace],
      [all(furnaceLeftBelow(11), itemAtLeast("stick", 1)), feedFurnace],
      ...sticksWhile(all(furnaceLeftBelow(11), itemBelow("stick", 3))),
      [awayFromFurnace, walkToFurnace],
    ],
  },
  {
    name: "Głód",
    when: all(satietyBelow(40), itemBelow("berry", 1)),
    rules: [gather("berry"), walkTo("berry"), explore, wander].map((action) => [
      always,
      action,
    ]),
  },
  {
    name: "Jagody",
    when: all(satietyBelow(70), itemBelow("berry", 3)),
    rules: [[always, gather("berry")]],
  },
  {
    name: "Piec",
    when: all(furnaceLeftBelow(11), itemAtLeast("stick", 3)),
    rules: [
      [awayFromFurnace, walkToFurnace],
      [furnaceLeftBelow(1), lightFurnace],
      [always, feedFurnace],
    ],
  },
];

/** The group that makes `item` at the furnace while `when` holds, once it burns long enough for the work. */
const forging = (name, item, when) => ({
  name,
  when,
  rules: [
    ...sticksWhile(all(furnaceLeftBelow(40), itemBelow("stick", 2))),
    [awayFromFurnace, walkToFurnace],
    [furnaceLeftBelow(1), lightFurnace],
    [furnaceLeftBelow(40), feedFurnace],
    [always, craft(item)],
  ],
});

/**
 * For „Zbocze — stary piec”, which asks for a sword made at its furnace: he goes in with the pickaxe,
 * stones to sharpen it with and the rope of the sword. He keeps enough sticks to light the furnace. He
 * extracts the six pieces of ore before he gathers stock, sharpening the pickaxe as soon as it has borne
 * what one sharpening gives back, and makes the sword once the furnace burns long enough for the work.
 */
export const slopeFurnaceSword = program({
  take: [
    ["flint", 1],
    ["stone", 4],
    ["rope", 1],
    ["stick", 8],
    ["berry", 6],
  ],
  groups: [
    { name: "Jedzenie", rules: [[satietyBelow(70), eat]] },
    { name: "Walka", rules: TOOL_FIGHT },
    dropping("wolfHide", "wolfFang"),
    ...FURNACE_CAMP,
    forging(
      "Miecz",
      "sword",
      all(itemBelow("sword", 1), itemAtLeast("ore", 6)),
    ),
    {
      name: "Ruda",
      when: all(itemBelow("sword", 1), itemBelow("ore", 6)),
      rules: [
        [itemAtLeast("pickaxe", 1), equip("pickaxe")],
        [always, sharpen("pickaxe")],
        [always, chip("ore")],
        [itemBelow("stick", 3), walkTo("stick")],
        [itemBelow("berry", 1), walkTo("berry")],
        [always, walkTo("ore")],
      ],
    },
    {
      name: "Zapasy",
      rules: [
        [itemBelow("stick", 4), gather("stick")],
        [itemBelow("berry", 3), gather("berry")],
      ],
    },
    {
      name: "Droga",
      rules: [
        [always, explore],
        [itemBelow("stick", 4), walkTo("stick")],
        [itemBelow("berry", 3), walkTo("berry")],
        [all(itemBelow("sword", 1), itemBelow("ore", 6)), wander],
        [any(itemBelow("stick", 4), itemBelow("berry", 3)), wander],
        [awayFromFurnace, walkToFurnace],
      ],
    },
  ],
});

/**
 * For „Zbocze — długi stok”, which asks for two swords of an ore that lies far from the furnace: he goes in
 * with `pickaxe` in his hand and five stones for it, the ropes of the swords, a club and the sticks of one
 * campfire. He sets that campfire where ore lies and goes back to it when cold, since the furnace is too
 * far for that: „Sucha hubka” lights it with no stick, and a berry eaten by it gives the warm meal. He
 * extracts only with a stone in the backpack, so that the pickaxe never breaks, and takes the six pieces
 * of one sword to the furnace at a time, since the way with twelve solves far fewer map runs.
 *
 * With `remakes` it is the program that sharpening is compared with (D-959): the places of the stones hold
 * ropes and a berry, and he makes a new pickaxe whenever he has none left, gathering its stone and stick.
 */
const longSlopeSwords = (pickaxe, { remakes = false } = {}) => {
  const lacksSword = itemBelow("sword", 2);
  const forgeUnfuelled = all(furnaceLeftBelow(40), itemBelow("stick", 2));
  const tools = [...new Set([pickaxe, ...(remakes ? ["pickaxe"] : [])])];
  // No tool of extraction and no club to hand, so a new pickaxe is due.
  const handless = all(
    any(emptyPlace("mainHand"), itemBelow("club", 1)),
    itemBelow("pickaxe", 1),
    itemBelow("ironPickaxe", 1),
  );
  // The ropes the swords still need stay.
  const ropeSpare = any(
    itemAtLeast("rope", 3),
    all(itemAtLeast("sword", 1), itemAtLeast("rope", 2)),
  );
  return program({
    take: [
      ["flint", 1],
      ["rope", remakes ? 6 : 2],
      ["club", 1],
      ...(remakes ? [] : [["stone", 5]]),
      ["stick", 6],
      ["berry", remakes ? 6 : 5],
    ],
    groups: [
      {
        name: "Walka",
        rules: [
          [always, dodge],
          [staminaAtLeast(50), strikeWith("club")],
          [opponentBelow(100), equip("club")],
          ...TOOL_STRIKES,
        ],
      },
      {
        name: "Jedzenie",
        rules: [
          [satietyBelow(45), eat],
          [all(satietyBelow(80), atFire, fireBurns), eat],
        ],
      },
      dropping("wolfHide", "wolfFang"),
      {
        name: "Kilof",
        when: lacksSword,
        rules: [
          ...tools.map((tool) => [itemAtLeast(tool, 1), equip(tool)]),
          remakes
            ? [all(handless, ropeSpare), craft("pickaxe")]
            : [always, sharpen(pickaxe)],
        ],
      },
      {
        name: "Miejsce na ognisko",
        when: all(itemAtLeast("stick", 6), awayFromFire, fireLeftBelow(1)),
        rules: [
          [always, explore],
          [all(hereBelow("ore", 1), temperatureAtLeast(36.2)), wander],
          [always, craftFire],
        ],
      },
      {
        name: "Zimno",
        when: temperatureBelow(36.2),
        rules: [
          [always, flintFire],
          [temperatureBelow(35.9), walkToFire],
        ],
      },
      {
        name: "Głód",
        when: all(satietyBelow(60), itemBelow("berry", 1)),
        rules: [gather("berry"), walkTo("berry"), explore, wander].map(
          (action) => [always, action],
        ),
      },
      {
        name: "Miecz",
        when: all(lacksSword, itemAtLeast("ore", 6)),
        rules: [
          ...sticksWhile(forgeUnfuelled),
          [always, walkToFurnace],
          [always, lightFurnace],
          [furnaceLeftBelow(40), feedFurnace],
          [always, craft("sword")],
        ],
      },
      { name: "Jagody", rules: [[itemBelow("berry", 4), gather("berry")]] },
      {
        name: "Ruda",
        when: all(lacksSword, itemBelow("ore", 6)),
        rules: [
          [itemBelow("stone", 2), gather("stone")],
          [remakes ? always : itemAtLeast("stone", 1), chip("ore")],
          [always, explore],
          ...(remakes
            ? [
                [all(handless, itemBelow("stick", 1)), gather("stick")],
                [all(handless, itemBelow("stone", 2)), walkTo("stone")],
                [all(handless, itemBelow("stick", 1)), walkTo("stick")],
                [handless, wander],
              ]
            : [
                [itemBelow("stone", 1), walkTo("stone")],
                [itemBelow("stone", 1), wander],
              ]),
          [always, walkTo("ore")],
          [always, wander],
        ],
      },
      {
        name: "Obóz",
        rules: [
          [itemBelow("berry", 2), walkTo("berry")],
          [always, explore],
          [itemBelow("berry", 2), wander],
          [always, walkToFire],
        ],
      },
    ],
  });
};

/** `longSlopeSwords` with the pickaxe. */
export const slopeLongSwords = longSlopeSwords("pickaxe");

/** `longSlopeSwords` with the iron pickaxe, which only lasts longer (D-953). */
export const slopeLongIronSwords = longSlopeSwords("ironPickaxe");

/** The program that makes new pickaxes in place of sharpening `pickaxe`, for the comparison of D-959. */
export const slopeLongNewPickaxes = (pickaxe) =>
  longSlopeSwords(pickaxe, { remakes: true });

/**
 * For „Zbocze — kuźnia pod granią”, which asks for a sword and a breastplate made at its furnace and holds
 * no ore: he brings the twelve pieces of ore and the rope from home. He makes the sword at once and the
 * breastplate as soon as two wolves have left their hides, which he keeps until then. He strikes with a
 * club, so that no blow wears the sword, and keeps his leather tunic on in the frost, since the breastplate
 * would take its place and warms only weakly (D-1021).
 */
export const slopeForgeArms = program({
  take: [
    ["flint", 1],
    ["ore", 12],
    ["rope", 1],
    ["stick", 3],
    ["berry", 3],
  ],
  groups: [
    {
      name: "Walka",
      rules: [
        [always, dodge],
        [staminaAtLeast(50), strikeWith("club")],
        ...STAMINA_STRIKES,
      ],
    },
    { name: "Jedzenie", rules: [[satietyBelow(70), eat]] },
    {
      name: "Miejsce w plecaku",
      rules: [
        [always, drop("wolfFang")],
        [itemAtLeast("breastplate", 1), drop("wolfHide")],
      ],
    },
    ...FURNACE_CAMP,
    forging(
      "Napierśnik",
      "breastplate",
      all(
        itemBelow("breastplate", 1),
        itemAtLeast("wolfHide", 2),
        itemAtLeast("ore", 6),
      ),
    ),
    forging(
      "Miecz",
      "sword",
      all(itemBelow("sword", 1), itemAtLeast("ore", 6)),
    ),
    {
      name: "Zapasy",
      rules: [
        [itemBelow("stick", 4), gather("stick")],
        [itemBelow("berry", 3), gather("berry")],
      ],
    },
    {
      name: "Droga",
      rules: [
        [always, explore],
        [itemBelow("stick", 4), walkTo("stick")],
        [itemBelow("berry", 3), walkTo("berry")],
        [any(itemBelow("stick", 3), itemBelow("berry", 3)), wander],
        [awayFromFurnace, walkToFurnace],
      ],
    },
  ],
});

/**
 * For Martwa strefa, which asks for bandages in the backpack and lets no bandage, poultice, moss or herb in
 * from the chest: a mage who strikes with a club, makes bandages from the moss of the map and holds up to
 * `full` of them. He dresses before he gathers stock: below 70 health while he holds the full number, so
 * that the bandage leaves him one fewer, and below 35 health always. Where `presses`, in a fight, below
 * 50 health, he presses a bandage however few he holds, one of a pocket first and then one of the
 * backpack, also one put by for the goal; „Ucisk” opens with a branch that the character built for the
 * first map of the dead zone cannot buy yet (D-488). His pockets hold three bandages and he carries a
 * hide shield, as his needs below name.
 */
const bandageGoalCamp = (full, { presses }) =>
  program({
    take: [
      ["berry", 7],
      ["stick", 3],
    ],
    bring: ALL_OUT,
    groups: [
      { name: "Jedzenie", rules: [[satietyBelow(75), eat]] },
      {
        name: "Walka",
        rules: [
          [always, dodge],
          ...(presses ? [[healthBelow(50), pressure("bandage")]] : []),
          [always, strikeWith("club")],
          ...FIRELESS_STRIKES,
        ],
      },
      {
        name: "Opatrunek",
        rules: [
          [all(healthBelow(70), itemAtLeast("bandage", full)), tend("bandage")],
          [healthBelow(35), tend("bandage")],
        ],
      },
      {
        name: "Łup",
        rules: [
          [itemAtLeast("wolfHide", 1), drop("wolfHide")],
          [itemAtLeast("wolfFang", 1), drop("wolfFang")],
        ],
      },
      {
        name: "Głód",
        when: satietyBelow(50),
        rules: [
          [itemBelow("berry", 1), gather("berry")],
          [itemBelow("berry", 1), walkTo("berry")],
        ],
      },
      {
        name: "Opatrunki",
        when: itemBelow("bandage", full),
        rules: [
          [itemAtLeast("moss", 2), craft("bandage")],
          [itemBelow("moss", 2), gather("moss")],
        ],
      },
      {
        name: "Zapasy",
        rules: [
          [always, explore],
          [itemBelow("berry", 6), gather("berry")],
          [itemBelow("stick", 2), gather("stick")],
          [itemBelow("berry", 3), walkTo("berry")],
          [itemBelow("bandage", full), walkTo("moss")],
          [itemBelow("bandage", full), wander],
          [itemBelow("berry", 3), wander],
        ],
      },
    ],
  });

/** `bandageGoalCamp` that holds up to seven bandages. */
export const deadZoneSevenBandages = bandageGoalCamp(7, { presses: false });

/** `bandageGoalCamp` that holds up to ten bandages. */
export const deadZoneTenBandages = bandageGoalCamp(10, { presses: true });

/**
 * For „Las — głębiej” with a cook: the settling program with the group "Walka", which lights with the
 * lantern and keeps one soup cooked by its fire. The soup is eaten earlier than a berry, since it fills
 * for twice as long, and every raw berry eaten sooner is one fewer for the pot.
 */
export const forestDeepSoup = soupCamp({ bring: ALL_OUT });

/**
 * For „Las — wataha” with a cook: the camp of `forestDeepSoup`, whose fight holds the wolves of this map
 * too. It carries out the hides and the fangs they leave, because the knife, the shield and the clothes of
 * `forestUprootedMeat` are made of them.
 */
export const forestPackCook = soupCamp({
  bring: [...ALL_OUT, ["wolfHide", 15], ["wolfFang", 15]],
});

/** The camp of a cook who keeps one soup by his fire, with what its trip brings out. */
function soupCamp({ bring }) {
  return program({
    take: [
      ["lantern", 1],
      ["stick", 10],
      ["berry", 4],
    ],
    bring,
    groups: settlingGroups({
      fight: STAMINA_FIGHT,
      berries: 6,
      eating: [
        [satietyBelow(65), eatItem("berrySoup")],
        [satietyBelow(50), eat],
      ],
      light: lanternFire,
      byFire: [
        {
          name: "Zupa",
          when: itemBelow("berrySoup", 1),
          rules: [[always, cook("berrySoup")]],
        },
      ],
    }),
  });
}

/** What the cook of „Las — rozstaje” brings the wanderers at once, and what one of them being hungry says. */
const SOUPS = 7;
const fedHungry = fedSatietyBelow(30);
/** The wanderers are fed already and one of them will need a portion before long. */
const fedSoonHungry = all(
  { ...fedHungry, opposite: true },
  fedSatietyBelow(45),
);

/**
 * For „Las — rozstaje”, which keeps every food out: the cook cannot gather for three mouths as fast as
 * they eat, so he lets the wanderers go hungry first. He lives by a campfire where berries and sticks lie
 * and stores soups, each of which takes one place for three berries. With seven he goes to them and gives
 * each two, after which they last the most of the 240 minutes, and he comes back with a soup whenever one
 * of them falls below 45 satiety. The first soup of a round needs the whole store, so that a cook who has
 * a few does not feed one wanderer and leave the other hungry. He lights only when cold, since a fire lit
 * for the pot alone uses up the lanterns, of which he takes two: with one he mostly runs out of light first.
 */
export const forestCrossroadsSoups = program({
  take: [
    ["lantern", 2],
    ["stick", 10],
  ],
  groups: [
    {
      name: "Wędrowcy",
      rules: [
        [
          any(
            all(fedHungry, itemAtLeast("berrySoup", SOUPS - 1)),
            fedSoonHungry,
          ),
          feed("berrySoup"),
        ],
        [all(fedHungry, itemAtLeast("berrySoup", SOUPS)), walkToWanderers],
        [all(fedSoonHungry, itemAtLeast("berrySoup", 2)), walkToWanderers],
      ],
    },
    {
      name: "Jedzenie",
      rules: [
        [satietyBelow(45), eatItem("berrySoup")],
        [satietyBelow(45), eat],
      ],
    },
    {
      name: "Zimno",
      when: temperatureBelow(36),
      rules: [
        [always, lanternFire],
        [itemBelow("stick", 2), gather("stick")],
        [temperatureBelow(35.8), walkToFire],
      ],
    },
    {
      name: "Miejsce na ognisko",
      when: all(awayFromFire, fireLeftBelow(1), itemAtLeast("stick", 8)),
      rules: [
        [always, walkToFire],
        [always, explore],
        [hereBelow("berry", 1), wander],
        [hereBelow("stick", 1), wander],
        [always, craftFire],
      ],
    },
    {
      name: "Zupa",
      when: itemBelow("berrySoup", SOUPS),
      rules: [[always, cook("berrySoup")]],
    },
    {
      name: "Zapasy",
      rules: [
        [itemBelow("stick", 2), gather("stick")],
        [itemBelow("berry", 5), gather("berry")],
        [itemBelow("stick", 4), gather("stick")],
      ],
    },
    {
      name: "Droga",
      rules: [
        [always, explore],
        [itemBelow("stick", 2), walkTo("stick")],
        [itemBelow("berry", 3), walkTo("berry")],
        [any(itemBelow("stick", 2), itemBelow("berry", 3)), wander],
        [always, walkToFire],
      ],
    },
  ],
});

/** What the cook of „Zbocze — chata” holds of each dish before he goes to the residents. */
const HUT_SOUPS = 4;
const HUT_MUSHROOMS = 3;

/**
 * For „Zbocze — chata”, which keeps every food out and has too few berries for soups alone: the cook
 * lives by a campfire below the hut and stores two dishes, „zupa jagodowa” of berries alone and „grzyby z
 * jagodami” of mushrooms with a berry. He lets the three residents go hungry meanwhile, as the cook of
 * „Las — rozstaje” does, and goes to them with four soups and three portions of mushrooms. Each gets the
 * mushrooms first and a soup after them, which stands longer, so that the three last their 120 minutes
 * together. He himself eats the mushrooms raw, and a soup only where he has fallen below half. His
 * campfire stands where sticks and mushrooms both lie, since he needs those two every hour and can walk
 * for the berries; a cook whom the cold and hunger have brought to half his health makes it where he
 * stands, and the tunic warmed by „Ciepło” gives him the time to look. He goes to the residents only with
 * the two sticks that light the fire again when he is back.
 */
export const slopeHutTwoDishes = program({
  take: [
    ["lantern", 2],
    ["stick", 12],
  ],
  groups: [
    {
      name: "Podopieczni",
      rules: [
        [
          all(
            fedHungry,
            itemAtLeast("mushroomsWithBerries", 1),
            itemAtLeast("berrySoup", HUT_SOUPS - 1),
          ),
          feed("mushroomsWithBerries"),
        ],
        [
          any(
            all(fedHungry, itemAtLeast("berrySoup", HUT_SOUPS - 2)),
            fedSatietyBelow(75),
          ),
          feed("berrySoup"),
        ],
        [
          all(
            fedHungry,
            itemAtLeast("berrySoup", HUT_SOUPS),
            itemAtLeast("mushroomsWithBerries", HUT_MUSHROOMS),
            itemAtLeast("stick", 2),
          ),
          walkToWanderers,
        ],
        [all(fedSoonHungry, itemAtLeast("berrySoup", 2)), walkToWanderers],
      ],
    },
    {
      name: "Jedzenie",
      rules: [
        [satietyBelow(70), eatItem("mushroom")],
        [satietyBelow(50), eatItem("berrySoup")],
        [satietyBelow(40), eat],
      ],
    },
    {
      name: "Zimno",
      when: temperatureBelow(35.9),
      rules: [
        [always, lanternFire],
        [itemBelow("stick", 2), gather("stick")],
        [temperatureBelow(35.8), walkToFire],
      ],
    },
    {
      name: "Miejsce na ognisko",
      when: all(awayFromFire, fireLeftBelow(1), itemAtLeast("stick", 8)),
      rules: [
        [always, walkToFire],
        [healthBelow(50), craftFire],
        [always, explore],
        [any(hereBelow("stick", 1), hereBelow("mushroom", 1)), wander],
        [always, craftFire],
      ],
    },
    {
      name: "Dwie potrawy",
      rules: [
        [
          itemBelow("mushroomsWithBerries", HUT_MUSHROOMS),
          cook("mushroomsWithBerries"),
        ],
        [itemBelow("berrySoup", HUT_SOUPS), cook("berrySoup")],
      ],
    },
    {
      name: "Zapasy",
      rules: [
        [itemBelow("stick", 2), gather("stick")],
        [itemBelow("berry", 3), gather("berry")],
        [itemBelow("mushroom", 4), gather("mushroom")],
        [itemBelow("stick", 4), gather("stick")],
      ],
    },
    {
      name: "Droga",
      rules: [
        [always, explore],
        [itemBelow("stick", 4), walkTo("stick")],
        [itemBelow("berry", 3), walkTo("berry")],
        [itemBelow("mushroom", 2), walkTo("mushroom")],
        [
          any(
            itemBelow("stick", 2),
            itemBelow("mushroom", 2),
            itemBelow("berry", 3),
          ),
          wander,
        ],
        [always, walkToFire],
      ],
    },
  ],
});

/**
 * For „Pustkowie — rozbity wóz”, where no stick grows: the fifteen places of the backpack hold the lantern,
 * two portions of „pemikan” and twelve sticks, which are one campfire and three lightings. Each trader gets
 * one portion before he goes hungry, and its 80 satiety, which falls four times slower for hours, lasts him
 * to the end of the 360 minutes. So the way to them is made once, and the cook does not fight the cold for
 * it again. He lives on the berries of the wasteland and not on the „pemikan”: a third portion would take
 * the place of the stick his last lighting needs. His tunic warmed by „Ciepło” holds the cold off for the
 * first hour, and he makes the campfire in it, on a tile with berries where he finds one, and lights it
 * only when he grows cold.
 */
export const wastelandWreckPemmican = program({
  take: [
    ["lantern", 1],
    ["pemmican", 2],
    ["stick", 12],
  ],
  groups: [
    {
      name: "Handlarze",
      rules: [
        [fedSatietyBelow(80), feed("pemmican")],
        [
          all(
            fedSatietyBelow(80),
            itemAtLeast("pemmican", 1),
            itemBelow("stick", 8),
          ),
          walkToWanderers,
        ],
        [all(fedSatietyBelow(55), itemAtLeast("pemmican", 1)), walkToWanderers],
      ],
    },
    {
      name: "Zimno",
      when: temperatureBelow(35.7),
      rules: [
        [always, lanternFire],
        [always, walkToFire],
      ],
    },
    {
      name: "Jedzenie",
      rules: [[satietyBelow(50), eat]],
    },
    {
      name: "Miejsce na ognisko",
      when: all(awayFromFire, itemAtLeast("stick", 8)),
      rules: [
        [always, explore],
        [
          all(hereBelow("berry", 1), {
            ...fedSatietyBelow(60),
            opposite: true,
          }),
          wander,
        ],
        [always, craftFire],
      ],
    },
    {
      name: "Zapasy",
      rules: [
        [itemBelow("berry", 3), gather("berry")],
        [itemBelow("berry", 2), walkTo("berry")],
        [always, explore],
        [itemBelow("berry", 2), wander],
        [always, walkToFire],
      ],
    },
  ],
});

const warmerThan = (value) => ({ ...temperatureBelow(value), opposite: true });
const fedNotHungry = { ...fedHungry, opposite: true };

/**
 * For „Las — wykrot”, which keeps every food out and where nothing but the wolves gives meat for the two
 * lynxes. The carcass of a wolf stands on the list „Wynieś”, without which the wolf leaves none, and the
 * program dresses it while it holds fewer than five pieces of meat; the hide and the fang go out after
 * each dressing and the stock of sticks and berries stays small, so that the five places of the next
 * carcass are free. The frost kills as often as the wolves, so a cook below 35.5 °C warms himself before he goes to
 * the lynxes, and he takes eighteen sticks, which give the first campfire before he has gathered any. He
 * feeds the lynxes early, below 70 satiety, because the way to them and back is the time he has no fire
 * for, and once they are hungry he goes only with four pieces, two rounds for both. He dries a piece for
 * himself alone: the berries of the map do not feed him, and the lynxes eat the meat raw.
 */
export const forestUprootedMeat = program({
  take: [
    ["lantern", 1],
    ["stick", 18],
  ],
  bring: [["wolfCarcass", 1]],
  groups: [
    {
      name: "Walka",
      rules: [
        [always, dodge],
        [staminaAtLeast(50), strikeWith("fangKnife")],
        ...STAMINA_STRIKES,
      ],
    },
    {
      name: "Jedzenie",
      rules: [
        [satietyBelow(55), eatItem("berrySoup")],
        [satietyBelow(45), eat],
        [satietyBelow(45), eatItem("driedMeat")],
        [
          all(
            satietyBelow(55),
            itemBelow("driedMeat", 1),
            itemBelow("berrySoup", 1),
          ),
          craft("driedMeat"),
        ],
      ],
    },
    {
      name: "Zimno",
      when: temperatureBelow(36.5),
      rules: [
        [always, lanternFire],
        [all(temperatureBelow(35.9), itemAtLeast("stick", 2)), walkToFire],
        [temperatureBelow(36.1), craftFire],
        [itemBelow("stick", 2), gather("stick")],
        [all(temperatureBelow(35.9), itemBelow("stick", 2)), walkTo("stick")],
      ],
    },
    {
      name: "Tusza",
      when: warmerThan(35.1),
      rules: [
        [itemBelow("meat", 5), dress("wolfCarcass")],
        [always, drop("wolfHide")],
        [always, drop("wolfFang")],
      ],
    },
    {
      name: "Rysie",
      when: warmerThan(35.5),
      rules: [
        [fedSatietyBelow(70), feed("meat")],
        [all(fedHungry, itemAtLeast("meat", 4)), walkToWanderers],
        [
          all(fedNotHungry, fedSatietyBelow(70), itemAtLeast("meat", 1)),
          walkToWanderers,
        ],
      ],
    },
    {
      name: "Ognisko",
      when: itemAtLeast("stick", 8),
      rules: [
        [always, walkToFire],
        [always, explore],
        [hereBelow("berry", 1), wander],
        [awayFromFire, craftFire],
      ],
    },
    {
      name: "Zupa",
      when: itemBelow("berrySoup", 1),
      rules: [[always, cook("berrySoup")]],
    },
    {
      name: "Zapasy",
      rules: [
        [itemBelow("stick", 8), gather("stick")],
        [itemBelow("berry", 3), gather("berry")],
      ],
    },
    {
      name: "Droga",
      rules: [
        [always, explore],
        [itemBelow("stick", 6), walkTo("stick")],
        [itemBelow("berry", 3), walkTo("berry")],
        [any(itemBelow("stick", 6), itemBelow("berry", 3)), wander],
        [always, walkToFire],
      ],
    },
  ],
});

/**
 * For „Zbocze — hala”, which asks for five lanterns, keeps out every food but dishes and grows no berry
 * back: the mage in no clothes, warm by „Otul” alone, makes each lantern as soon as he holds its six
 * sticks and two pieces of fiber. Without a dish he keeps a store of berries. With four soups, `dish`,
 * he eats one below 50 satiety and seeks no berry while one is left, so the search goes to the lanterns.
 */
function lanternsProgram(dish = null) {
  const making = itemBelow("lantern", 5);
  const lacksFiber = itemBelow("fiber", 2);
  const lacksSticks = itemBelow("stick", 6);
  const noDish = dish ? [itemBelow(dish, 1)] : [];
  const lacksStore = dish
    ? all(itemBelow("berry", 6), ...noDish)
    : itemBelow("berry", 6);
  return program({
    take: dish ? [[dish, 4]] : [],
    groups: [
      {
        name: "Jedzenie",
        rules: [
          ...(dish ? [[satietyBelow(50), eatItem(dish)]] : []),
          [satietyBelow(75), eat],
        ],
      },
      {
        name: "Otul",
        when: temperatureBelow(36.5),
        rules: [[always, wrap]],
      },
      {
        name: "Latarenki",
        when: making,
        rules: [[always, craft("lantern")]],
      },
      {
        name: "Głód",
        when: all(satietyBelow(75), itemBelow("berry", 1), ...noDish),
        rules: [
          [always, gather("berry")],
          [always, walkTo("berry")],
          [always, explore],
          [always, wander],
        ],
      },
      {
        name: "Materiał",
        when: making,
        rules: [
          [lacksFiber, gather("fiber")],
          [lacksSticks, gather("stick")],
        ],
      },
      {
        name: "Zapasy",
        rules: [
          [always, explore],
          [lacksStore, gather("berry")],
        ],
      },
      {
        name: "Droga",
        when: making,
        rules: [
          [lacksFiber, walkTo("fiber")],
          [lacksSticks, walkTo("stick")],
          [any(lacksFiber, lacksSticks), wander],
        ],
      },
      {
        name: "Jagody",
        rules: [
          [lacksStore, walkTo("berry")],
          [lacksStore, wander],
        ],
      },
    ],
  });
}

/** For „Zbocze — hala” with nothing from the chest. */
export const slopeAlpLanterns = lanternsProgram();

/** For „Zbocze — hala” with four berry soups. */
export const slopeAlpSoups = lanternsProgram("berrySoup");

/** The things of the craftsman a mage fights with on the maps of `swordCamp`, with the bandages of its pockets. */
const SWORD_GEAR = [
  "sword",
  "hideShield",
  "breastplate",
  "bandage",
  "bandage",
  "bandage",
];

/**
 * The rules of a fight with „miecz” of a mage whose shield and breastplate take most of a common blow: it
 * dodges the strong blow alone, and below 40 health each one, which saves the nature energy for
 * „Otul”; below 60 health it presses a bandage of a pocket on the wound; then it strikes with the sword,
 * with a stick where the sword has worn out, and else kicks. It strikes into the defence of a bear too and
 * takes the blow that answers, which keeps one fight for every creature; a rule that dodges while the bear
 * prepares its defence would solve a few more map runs of Las — trzy niedźwiedzie.
 */
const SWORD_FIGHT = [
  [any(prepares("strongBlow"), healthBelow(40)), dodge],
  [healthBelow(60), pressure("bandage")],
  [always, strikeWith("sword")],
  ...FIRELESS_STRIKES,
];

/** What the loot of the creatures is thrown out by, one rule for each of `items`, so that food has room. */
const throwingOut = (...items) => ({
  name: "Łup",
  rules: items.map((item) => [itemAtLeast(item, 1), drop(item)]),
});

/**
 * The program of a mage with „miecz” that lives with „Otul” and no campfire: it eats below 75 %, fights by
 * `SWORD_FIGHT`, casts „Otul” below 36 degrees, dresses below 70 health, throws out the loot `loses` and gathers
 * up to `berries` berries and `sticks` sticks. With `makesBandages` it makes a bandage from the moss of the
 * map while it holds none.
 */
function swordCamp({ take, loses, berries, sticks, makesBandages = true }) {
  const sticksBy = (action) =>
    sticks > 0 ? [[itemBelow("stick", sticks), action("stick")]] : [];
  return program({
    take,
    bring: ALL_OUT,
    groups: [
      { name: "Jedzenie", rules: [[satietyBelow(75), eat]] },
      { name: "Walka", rules: SWORD_FIGHT },
      { name: "Otul", when: temperatureBelow(36), rules: [[always, wrap]] },
      DRESSING,
      throwingOut(...loses),
      ...(makesBandages ? [MAKING_BANDAGES] : []),
      {
        name: "Zapasy",
        rules: [
          [always, explore],
          [itemBelow("berry", berries), gather("berry")],
          ...sticksBy(gather),
          [itemBelow("berry", berries), walkTo("berry")],
          ...sticksBy(walkTo),
          [itemBelow("berry", berries), wander],
        ],
      },
    ],
  });
}

/**
 * For Las — naganka, whose wolves come without a break: `swordCamp` with the things its needs below name,
 * the sword enchanted with „płomyk” (D-794). A strike with the sword costs less nature energy than a
 * spell, so what comes back between two wolves pays for the fight and for „Otul”. It takes seven berries
 * and two sticks and throws out all the loot.
 */
export const forestHuntSword = swordCamp({
  take: [
    ["berry", 7],
    ["stick", 2],
  ],
  loses: ["wolfHide", "wolfFang"],
  berries: 7,
  sticks: 2,
});

/** For Las — trzy niedźwiedzie: `forestHuntSword` that throws out the fur of the bears instead. */
export const forestThreeBearsSword = swordCamp({
  take: [
    ["berry", 7],
    ["stick", 2],
  ],
  loses: ["bearFur"],
  berries: 7,
  sticks: 2,
});

/**
 * For Pustkowie — głusza, which silences the spells of a fight and holds no stick and no moss:
 * `swordCamp` that takes ten berries, as many as the entry cap lets in, and makes nothing.
 */
export const wastelandHushSword = swordCamp({
  take: [["berry", 10]],
  loses: ["wolfHide", "wolfFang"],
  berries: 7,
  sticks: 0,
  makesBandages: false,
});

/**
 * For Las — łowisko, which asks for the hides of its wolves: `swordCamp` that keeps every hide, throws out
 * the fangs and keeps three berries and no stick beside the hides. It wears „nosidło ze skóry”, which
 * raises the height of the backpack (D-64).
 */
export const forestHidesCarrier = swordCamp({
  take: [["berry", 7]],
  loses: ["wolfFang"],
  berries: 3,
  sticks: 0,
});

/**
 * For Zbocze — zamieć, which silences „Otul” and holds few sticks: the settling program that lights its
 * campfire below 36 degrees, fights with „Iskra”, and takes eight sticks and seven berries. It wears
 * „kaftan ze skóry” enchanted with „ciepło” (D-794), „czapka z włókna”, „nogawice z włókna” and „nosidło
 * ze skóry”, as its needs below name.
 */
export const slopeBlizzardCamp = program({
  take: [
    ["stick", 8],
    ["berry", 7],
  ],
  bring: ALL_OUT,
  groups: settlingGroups({
    fight: { name: "Walka", rules: SPARK_FIGHT },
    berries: 7,
    coldAt: 36,
  }),
});

/** Every reference program by its identifier. */
export const REFERENCE_PROGRAMS = {
  forestOldAcceptance,
  forestNaive,
  forestDecent,
  forestBest,
  forestSettled,
  forestLoopWithStock,
  forestLoopWithStockV1,
  forestDeepNaive,
  forestDeepDecent,
  forestDeepBest,
  forestDeepBestNoStock,
  forestSettledPatrol,
  forestDeepSettledPatrol,
  measureFireOnly,
  measureFireOnlyWithSticks,
  emptyProgram,
  forestWorkingS6B3M3F3,
  forestWorkingS5B3M6F0,
  forestWorkingS5B3M6F0CampAtMoss,
  forestWorkingS4B2M4F4,
  deadZoneNoFire,
  wastelandCleanFlame,
  forestSettledVariantExample,
  forestBandages,
  slopeStoneKeeper,
  ravineClub,
  forestSettledWrap,
  forestDeepSparkBest,
  deadZoneClubAndBandages,
  slopeToporekKeeper,
  forestClearcutStay,
  forestClearcutRoam,
  wastelandWrap,
  wastelandDenFight,
  wastelandDenGust,
  forestClearcutMaker,
  slopeStoneCarrier,
  slopeRidgeFire,
  slopeRidgeTunic,
  slopeRidgeWarmTunic,
  forestLairClub,
  forestLairFlameClub,
  forestClearcut2Bandages,
  slopeBandages,
  wastelandDenEmber,
  wastelandDenFrost,
  ravineFrostEmber,
  slopeFlintCamp,
  forestGladeRopes,
  slopeScreeHatchets,
  slopePassClothes,
  forestWolfTrailKnives,
  forestGladeNineRopes,
  slopeScreeFiveHatchets,
  forestWolfTrailSixKnives,
  slopeGullyOre,
  slopeGullyNineOre,
  slopeFurnaceSword,
  slopeLongSwords,
  slopeLongIronSwords,
  slopeForgeArms,
  deadZoneSevenBandages,
  deadZoneTenBandages,
  forestDeepSoup,
  forestPackCook,
  forestCrossroadsSoups,
  slopeHutTwoDishes,
  wastelandWreckPemmican,
  forestUprootedMeat,
  forestSaplingsRopes,
  forestSaplingsSoups,
  slopeAlpLanterns,
  slopeAlpSoups,
  forestHuntSword,
  forestThreeBearsSword,
  wastelandHushSword,
  forestHidesCarrier,
  slopeBlizzardCamp,
};

/**
 * The map each reference program is written for, by its identifier (D-427): the first map, in the order
 * of the rows of the game maps' data, that it was written or needed for. The balance instrument's mode
 * `progression` counts a program, where it chooses the best reference program of a map, only on that
 * map and on the maps after it in that order (D-438), so a program written for a later map, with what
 * that map's place in the ladder gives, never makes an earlier map look easy.
 */
export const REFERENCE_PROGRAM_MAPS = {
  forestOldAcceptance: "forest",
  forestNaive: "forestEdge",
  forestDecent: "forestEdge",
  forestBest: "forestEdge",
  forestSettled: "forest",
  forestLoopWithStock: "forest",
  forestLoopWithStockV1: "forest",
  forestDeepNaive: "forestDeep",
  forestDeepDecent: "forestDeep",
  forestDeepBest: "forestDeep",
  forestDeepBestNoStock: "forestDeep",
  forestSettledPatrol: "forest",
  forestDeepSettledPatrol: "forestDeep",
  measureFireOnly: "forest",
  measureFireOnlyWithSticks: "forest",
  emptyProgram: "forestEdge",
  forestWorkingS6B3M3F3: "forest",
  forestWorkingS5B3M6F0: "forest",
  forestWorkingS5B3M6F0CampAtMoss: "forest",
  forestWorkingS4B2M4F4: "forest",
  deadZoneNoFire: "deadZone",
  wastelandCleanFlame: "wasteland",
  forestSettledVariantExample: "forest",
  forestBandages: "forestDeep",
  slopeStoneKeeper: "slope",
  ravineClub: "forestRavine",
  forestSettledWrap: "forestDeep",
  forestDeepSparkBest: "forestDeep",
  deadZoneClubAndBandages: "deadZone",
  slopeToporekKeeper: "slope",
  forestClearcutStay: "forestClearcut",
  forestClearcutRoam: "forestClearcut",
  wastelandWrap: "wasteland",
  wastelandDenFight: "wastelandDen",
  wastelandDenGust: "wastelandDen",
  forestClearcutMaker: "forestClearcut",
  forestClearcut2Bandages: "forestClearcut2",
  slopeBandages: "slope2",
  slopeStoneCarrier: "slope",
  slopeRidgeFire: "slopeRidge",
  slopeRidgeTunic: "slopeRidge",
  slopeRidgeWarmTunic: "slopeRidge",
  forestLairClub: "forestLair",
  forestLairFlameClub: "forestLair",
  wastelandDenEmber: "wastelandDen",
  wastelandDenFrost: "wastelandDen",
  ravineFrostEmber: "forestRavine",
  slopeFlintCamp: "slope",
  forestGladeRopes: "forestGlade",
  slopeScreeHatchets: "slopeScree",
  slopePassClothes: "slopePass",
  forestWolfTrailKnives: "forestWolfTrail",
  forestGladeNineRopes: "forestGlade2",
  slopeScreeFiveHatchets: "slopeScree2",
  forestWolfTrailSixKnives: "forestWolfTrail2",
  slopeGullyOre: "slopeGully",
  slopeGullyNineOre: "slopeGully2",
  slopeFurnaceSword: "slopeFurnace",
  slopeLongSwords: "slopeLong",
  slopeLongIronSwords: "slopeLong",
  slopeForgeArms: "slopeForge",
  deadZoneSevenBandages: "deadZone",
  deadZoneTenBandages: "deadZone",
  forestDeepSoup: "forestDeep",
  forestPackCook: "forestPack",
  forestCrossroadsSoups: "forestCrossroads",
  slopeHutTwoDishes: "slopeHut",
  wastelandWreckPemmican: "wastelandWreck",
  forestUprootedMeat: "forestUprooted",
  forestSaplingsRopes: "forestSaplings",
  forestSaplingsSoups: "forestSaplings",
  slopeAlpLanterns: "slopeAlp",
  slopeAlpSoups: "slopeAlp",
  forestHuntSword: "forestHunt",
  forestThreeBearsSword: "forestThreeBears",
  wastelandHushSword: "wastelandHush",
  forestHidesCarrier: "forestHides",
  slopeBlizzardCamp: "slopeBlizzard",
};

/**
 * The archetype each reference program is written for, by its identifier (D-427): the balance
 * instrument counts a program only for a character of that archetype.
 */
export const REFERENCE_PROGRAM_ARCHETYPES = {
  forestOldAcceptance: "elementalMage",
  forestNaive: "elementalMage",
  forestDecent: "elementalMage",
  forestBest: "elementalMage",
  forestSettled: "elementalMage",
  forestLoopWithStock: "elementalMage",
  forestLoopWithStockV1: "elementalMage",
  forestDeepNaive: "elementalMage",
  forestDeepDecent: "elementalMage",
  forestDeepBest: "elementalMage",
  forestDeepBestNoStock: "elementalMage",
  forestSettledPatrol: "elementalMage",
  forestDeepSettledPatrol: "elementalMage",
  measureFireOnly: "elementalMage",
  measureFireOnlyWithSticks: "elementalMage",
  emptyProgram: "elementalMage",
  forestWorkingS6B3M3F3: "elementalMage",
  forestWorkingS5B3M6F0: "elementalMage",
  forestWorkingS5B3M6F0CampAtMoss: "elementalMage",
  forestWorkingS4B2M4F4: "elementalMage",
  deadZoneNoFire: "elementalMage",
  wastelandCleanFlame: "elementalMage",
  forestSettledVariantExample: "elementalMage",
  forestBandages: "elementalMage",
  slopeStoneKeeper: "elementalMage",
  ravineClub: "elementalMage",
  forestSettledWrap: "elementalMage",
  forestDeepSparkBest: "elementalMage",
  deadZoneClubAndBandages: "elementalMage",
  slopeToporekKeeper: "elementalMage",
  forestClearcutStay: "elementalMage",
  forestClearcutRoam: "elementalMage",
  wastelandWrap: "elementalMage",
  wastelandDenFight: "elementalMage",
  wastelandDenGust: "elementalMage",
  forestClearcutMaker: "elementalMage",
  slopeStoneCarrier: "elementalMage",
  slopeRidgeFire: "elementalMage",
  slopeRidgeTunic: "elementalMage",
  slopeRidgeWarmTunic: "elementalMage",
  forestLairClub: "elementalMage",
  forestLairFlameClub: "elementalMage",
  forestClearcut2Bandages: "elementalMage",
  slopeBandages: "elementalMage",
  wastelandDenEmber: "elementalMage",
  wastelandDenFrost: "elementalMage",
  ravineFrostEmber: "elementalMage",
  slopeFlintCamp: "craftsman",
  forestGladeRopes: "craftsman",
  slopeScreeHatchets: "craftsman",
  slopePassClothes: "craftsman",
  forestWolfTrailKnives: "craftsman",
  forestGladeNineRopes: "craftsman",
  slopeScreeFiveHatchets: "craftsman",
  forestWolfTrailSixKnives: "craftsman",
  slopeGullyOre: "craftsman",
  slopeGullyNineOre: "craftsman",
  slopeFurnaceSword: "craftsman",
  slopeLongSwords: "craftsman",
  slopeLongIronSwords: "craftsman",
  slopeForgeArms: "craftsman",
  deadZoneSevenBandages: "elementalMage",
  deadZoneTenBandages: "elementalMage",
  forestDeepSoup: "cook",
  forestPackCook: "cook",
  forestCrossroadsSoups: "cook",
  slopeHutTwoDishes: "cook",
  wastelandWreckPemmican: "cook",
  forestUprootedMeat: "cook",
  forestSaplingsRopes: "craftsman",
  forestSaplingsSoups: "craftsman",
  slopeAlpLanterns: "elementalMage",
  slopeAlpSoups: "elementalMage",
  forestHuntSword: "elementalMage",
  forestThreeBearsSword: "elementalMage",
  wastelandHushSword: "elementalMage",
  forestHidesCarrier: "elementalMage",
  slopeBlizzardCamp: "elementalMage",
};

/** What both programs of „Zbocze — długi stok” need, with the pickaxe each holds. */
const longSlopeNeeds = (pickaxe) => ({
  branches: [
    "longStep",
    "keenEye",
    "fullHand",
    "warmMeal",
    "strongerStrike",
    "slowFlint",
    "dryTinder",
  ],
  gear: [pickaxe, "hideCarrier", "leatherTunic", "fiberCap", "fiberLeggings"],
});

/** The branches both programs of „Zbocze — hala” need. */
const LANTERN_BRANCHES = [
  "secondSkin",
  "keenEye",
  "fullHand",
  "quickMeal",
  "nourishingMeal",
  "practicedStep",
  "longStep",
];

/** What the programs of `swordCamp` need, with the things each wears beside those of `SWORD_GEAR`. */
const swordNeeds = (...things) => ({
  branches: ["cheaperWrap", "longerWrap", "strongerStrike"],
  gear: [...SWORD_GEAR, ...things],
  enchanted: { sword: "flame" },
});

/**
 * What a reference program needs beside its rules and its trip plan, by its identifier (D-438):
 * `branches`, the identifiers of the passive branches it needs, those that open no action, `gear`,
 * the items it wears, and `enchanted`, the power put into each of those items it wears enchanted, by
 * item (D-794). A program that needs none of the three has no entry, and each may be left out. The
 * balance instrument's mode `progression` buys the branches from the character's practice, puts the
 * gear on from the stock it brings out for the program and enchants it with a fang of that stock
 * (`balance/character.mjs`).
 */
export const REFERENCE_PROGRAM_NEEDS = {
  wastelandCleanFlame: { branches: ["cleanFlame"] },
  forestClearcutStay: { branches: ["strongerSpark"] },
  forestClearcutRoam: { branches: ["strongerSpark"] },
  wastelandWrap: { branches: ["longerWrap", "cheaperWrap"] },
  wastelandDenFight: { branches: ["strongerSpark"] },
  wastelandDenGust: { branches: ["strongerSpark"] },
  forestClearcutMaker: { branches: ["secondSkin", "strongerSpark"] },
  forestClearcut2Bandages: { branches: ["secondSkin", "strongerSpark"] },
  slopeStoneCarrier: {
    branches: ["secondSkin", "strongerSpark"],
    gear: ["hideCarrier"],
  },
  slopeBandages: {
    branches: ["secondSkin", "strongerSpark"],
    gear: ["hideCarrier"],
  },
  slopeRidgeFire: { branches: ["secondSkin", "strongerSpark"] },
  slopeRidgeTunic: {
    branches: ["secondSkin", "strongerSpark"],
    gear: ["leatherTunic"],
  },
  slopeRidgeWarmTunic: {
    branches: ["strongerSpark"],
    gear: ["leatherTunic"],
    enchanted: { leatherTunic: "warmth" },
  },
  forestLairClub: {
    branches: ["secondSkin", "strongerSpark"],
    gear: ["club", "bandage", "bandage", "bandage"],
  },
  forestLairFlameClub: {
    branches: ["secondSkin", "strongerSpark"],
    gear: ["club", "bandage", "bandage", "bandage"],
    enchanted: { club: "flame" },
  },
  wastelandDenEmber: { branches: ["strongerSpark"] },
  wastelandDenFrost: { branches: ["strongerSpark"] },
  ravineFrostEmber: { branches: ["strongerSpark"] },
  forestGladeRopes: { branches: ["keenEye", "quickMeal", "quickFlint"] },
  slopeScreeHatchets: { branches: ["keenEye", "quickMeal", "quickFlint"] },
  slopePassClothes: { branches: ["keenEye", "quickMeal", "quickFlint"] },
  forestWolfTrailKnives: { branches: ["keenEye", "quickMeal", "quickFlint"] },
  forestGladeNineRopes: { branches: ["keenEye", "quickMeal", "quickFlint"] },
  slopeScreeFiveHatchets: { branches: ["keenEye", "quickMeal", "quickFlint"] },
  forestWolfTrailSixKnives: {
    branches: ["keenEye", "quickMeal", "quickFlint"],
  },
  slopeGullyOre: {
    branches: ["keenEye", "quickMeal", "quickFlint"],
    gear: ["pickaxe", "hideCarrier"],
  },
  slopeGullyNineOre: {
    branches: ["keenEye", "quickMeal", "quickFlint"],
    gear: ["pickaxe", "hideCarrier"],
  },
  slopeFurnaceSword: {
    branches: ["keenEye", "quickMeal", "quickFlint"],
    gear: [
      "pickaxe",
      "hideCarrier",
      "leatherTunic",
      "fiberCap",
      "fiberLeggings",
    ],
  },
  slopeLongSwords: longSlopeNeeds("pickaxe"),
  slopeLongIronSwords: longSlopeNeeds("ironPickaxe"),
  slopeForgeArms: {
    branches: [
      "longStep",
      "keenEye",
      "fullHand",
      "quickMeal",
      "strongerStrike",
    ],
    gear: [
      "club",
      "hideShield",
      "hideCarrier",
      "leatherTunic",
      "fiberCap",
      "fiberLeggings",
    ],
  },
  deadZoneSevenBandages: {
    branches: ["strongerStrike", "quickMeal"],
    gear: ["club", "hideShield", "bandage", "bandage", "bandage"],
  },
  deadZoneTenBandages: {
    branches: ["strongerStrike", "quickMeal"],
    gear: ["club", "hideShield", "bandage", "bandage", "bandage"],
  },
  forestPackCook: { branches: ["strongerStrike", "counter"] },
  forestCrossroadsSoups: {
    branches: ["keenEye", "quickCooking"],
    gear: ["fiberCap", "fiberLeggings"],
  },
  slopeHutTwoDishes: {
    branches: ["keenEye", "quickMeal", "extraPortion", "neatConstruction"],
    gear: ["fiberCap", "leatherTunic", "fiberLeggings"],
    enchanted: { leatherTunic: "warmth" },
  },
  wastelandWreckPemmican: {
    branches: ["keenEye", "quickMeal"],
    gear: ["leatherTunic"],
    enchanted: { leatherTunic: "warmth" },
  },
  forestUprootedMeat: {
    branches: ["quickMeal", "keenEye", "strongerStrike"],
    gear: [
      "fangKnife",
      "hideShield",
      "hideCarrier",
      "leatherTunic",
      "fiberCap",
      "fiberLeggings",
    ],
  },
  forestSaplingsRopes: { branches: ["keenEye", "quickMeal", "quickFlint"] },
  forestSaplingsSoups: { branches: ["keenEye", "quickMeal", "quickFlint"] },
  slopeAlpLanterns: { branches: LANTERN_BRANCHES },
  slopeAlpSoups: { branches: LANTERN_BRANCHES },
  forestHuntSword: swordNeeds(),
  forestThreeBearsSword: swordNeeds(),
  wastelandHushSword: swordNeeds(),
  forestHidesCarrier: swordNeeds("hideCarrier"),
  slopeBlizzardCamp: {
    branches: ["strongerSpark"],
    gear: ["leatherTunic", "fiberCap", "fiberLeggings", "hideCarrier"],
    enchanted: { leatherTunic: "warmth" },
  },
};
