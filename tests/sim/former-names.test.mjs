// Invariant former-identifiers: every identifier that a catalogue of the game's data named in D-549
// has held since version 24 of the saved game state stands in that catalogue today or has an entry
// of its former name in src/browser/sim/data/former-names.ts.
//
// The register below writes out every identifier each catalogue has held since version 24, by hand,
// so that a removal shows here as a failure and not as a silent loss: a registered identifier that
// neither stands in the data nor has a row, an identifier of the data that the register lacks, a row
// for an identifier still in the data or missing from the register, and a chain of rows that runs in
// a circle or ends in neither the data nor a removal. The check is a pure function of its input, so
// the controls hand it made-up catalogues, one per case.
//
// Covers:
// - the real data, the register and the former names agree (the invariant, with the decision D-549);
// - each of the four cases fails on made-up catalogues, the removal without a row first;
// - the lookup in src/browser/sim/former-names-lookup.ts: today's identifier, a removal, a chain of
//   `became` rows, an identifier with no row, a chain that ends in an unknown identifier, a circle,
//   own keys only, the catalogues kept apart, and the direction a row names, alone and in a chain;
// - the former stock from a number up answers as „Zapas” in the second direction;
// - the removed branches answer with the names the player read;
// - a rule with the former action „Kopnij w łapę” is carried as „Kopnij”, in a program and in a
//   function.
//
// Does NOT cover: the full document of version 24, which is compared with the data in Slice 20.
import assert from "node:assert/strict";
import { test } from "node:test";
import { FORMER_NAMES } from "../../dist/browser/sim/data/former-names.js";
import { formerIdentifier } from "../../dist/browser/sim/former-names-lookup.js";
import {
  carriedFunctions,
  carriedPrograms,
} from "../../dist/browser/sim/carried-programs.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import {
  CONDITIONS,
  CONNECTIVES,
} from "../../dist/browser/sim/data/conditions.js";
import { GEAR_PLACES } from "../../dist/browser/sim/data/gear.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";

/** Every identifier each catalogue has held since version 24, written out by hand. */
const REGISTER = {
  actions: [
    "explore",
    "wander",
    "walkTo",
    "walkToCampfire",
    "gather",
    "patrol",
    "drop",
    "craftCampfire",
    "lightCampfire",
    "lightItem",
    "flintCampfire",
    "flintItem",
    "lanternCampfire",
    "feedCampfire",
    "eat",
    "cookDish",
    "cookPot",
    "tend",
    "strike",
    "kick",
    "dodge",
    "spark",
    "gust",
    "gale",
    "ember",
    "frost",
    "pressure",
    "equip",
    "craft",
    "repair",
    "sharpen",
    "patch",
    "wrap",
    "sense",
    "renew",
    "dismantleCampfire",
    "throwWeapon",
    "kickPaw",
    "summon",
    "greatRenewal",
    "enchantFlame",
    "enchantEmber",
    "enchantFrost",
    "enchantWarmth",
    "chip",
    "split",
    "walkToFurnace",
    "walkToWanderers",
    "lightFurnace",
    "feedFurnace",
    "rekindleFurnace",
    "reforge",
    "feed",
    "dress",
    "walkToCamp",
  ],
  conditions: [
    "always",
    "hereBelow",
    "temperatureBelow",
    "satietyBelow",
    "fedSatietyBelow",
    "natureEnergyBelow",
    "staminaBelow",
    "itemBelow",
    "backpackRoomBelow",
    "itemAtLeast",
    "campfireLeftBelow",
    "healthBelow",
    "opponentHealthBelow",
    "awayFromCampfire",
    "emptyPlace",
    "attackPossibleWithin",
    "furnaceLeftBelow",
    "awayFromFurnace",
    "dishBelow",
    "opponentPrepares",
    "campDistanceBelow",
    "farthestBelow",
    "inLand",
  ],
  connectives: ["all", "any"],
  gearPlaces: [
    "mainHand",
    "secondHand",
    "head",
    "torso",
    "legs",
    "pocket",
    "back",
  ],
  items: [
    "stick",
    "berry",
    "moss",
    "fiber",
    "stone",
    "rope",
    "club",
    "bandage",
    "driedBerry",
    "mushroom",
    "berrySoup",
    "mossBrew",
    "mushroomsWithBerries",
    "stew",
    "pemmican",
    "herbBroth",
    "firewood",
    "torch",
    "herb",
    "poultice",
    "wolfHide",
    "wolfFang",
    "bearFur",
    "wolfCarcass",
    "bearCarcass",
    "meat",
    "driedMeat",
    "stoneKnife",
    "spear",
    "fangKnife",
    "sword",
    "fiberCap",
    "fiberTunic",
    "fiberLeggings",
    "leatherTunic",
    "furTunic",
    "hideShield",
    "stoneHatchet",
    "flint",
    "lantern",
    "hideCarrier",
    "ore",
    "pickaxe",
    "whetstone",
    "ironPickaxe",
    "breastplate",
  ],
  skills: [
    "exploration",
    "smallItemGathering",
    "campfireCrafting",
    "eating",
    "flameSpell",
    "oneHandedCombat",
    "kicking",
    "dodging",
    "tending",
    "toolmaking",
    "weaponCrafting",
    "toolCrafting",
    "clothingCrafting",
    "fireStriking",
    "wrapSpell",
    "sparkSpell",
    "gustSpell",
    "senseSpell",
    "renewSpell",
    "emberSpell",
    "frostSpell",
    "enchanting",
    "extraction",
    "furnaceWork",
    "cooking",
    "dressing",
  ],
  branches: [
    "keenEye",
    "fullHand",
    "patrol",
    "strongBack",
    "nimbleFingers",
    "carefulFeeding",
    "neatConstruction",
    "quickFeeding",
    "quickHand",
    "cleanFlame",
    "cheaperFlame",
    "practicedStep",
    "longStep",
    "scout",
    "waryStep",
    "strongerStrike",
    "parry",
    "heavierKick",
    "legSweep",
    "agileDodge",
    "counter",
    "quickMeal",
    "nourishingMeal",
    "strongerRoll",
    "deftHand",
    "pressure",
    "quickHealing",
    "strongBinding",
    "nimbleHands",
    "repair",
    "weaponNimbleHands",
    "keenEdge",
    "toolNimbleHands",
    "sturdyTools",
    "sharpening",
    "sharperTools",
    "clothingNimbleHands",
    "warmWeave",
    "durableSeams",
    "patching",
    "strongShield",
    "quickFlint",
    "slowFlint",
    "dryTinder",
    "longerWrap",
    "cheaperWrap",
    "secondSkin",
    "enduringWrap",
    "strongerSpark",
    "cheaperSpark",
    "firstBlow",
    "cheaperGust",
    "galeOpening",
    "cheaperGale",
    "furtherSense",
    "widerSense",
    "cheaperSense",
    "deeperRenew",
    "quickRenew",
    "strongerEmber",
    "longerEmber",
    "emberFeeding",
    "cheaperFrost",
    "longerFrost",
    "brittleIce",
    "dismantling",
    "weaponThrow",
    "pawKick",
    "vigilance",
    "warmMeal",
    "summoning",
    "greatRenewing",
    "strongerWeaponFlame",
    "longerClothingWarmth",
    "weaponEmber",
    "weaponFrost",
    "cheaperEnchanting",
    "sureBlow",
    "quickBlow",
    "lightHand",
    "splitting",
    "richVein",
    "deftForging",
    "thriftyFire",
    "tempering",
    "embersUnderAsh",
    "reforging",
    "quickCooking",
    "extraPortion",
    "bigPot",
    "embersCooking",
    "quickDressing",
    "carefulCutting",
  ],
  maps: [
    "forestEdge",
    "forest",
    "forestDeep",
    "forestPack",
    "forestDeep2",
    "forestDeep3",
    "forestDeep4",
    "forestClearcut",
    "forestClearcut2",
    "wasteland",
    "wastelandDen",
    "wastelandDen2",
    "wasteland2",
    "wasteland3",
    "slope",
    "slopeRidge",
    "slopeRidge2",
    "slopeRidge3",
    "slope2",
    "slope3",
    "forestCrossroads",
    "slopeHut",
    "wastelandWreck",
    "forestGlade",
    "forestGlade2",
    "forestSaplings",
    "slopeScree",
    "slopeScree2",
    "slopePass",
    "slopePass2",
    "forestWolfTrail",
    "forestWolfTrail2",
    "slopeGully",
    "slopeGully2",
    "slopeAlp",
    "slopeFurnace",
    "slopeLong",
    "slopeForge",
    "forestLair",
    "forestRavine",
    "deadZone",
    "deadZone2",
    "deadZone3",
    "forestRavine2",
    "forestRavine3",
    "forestPack2",
    "forestPack3",
    "forestUprooted",
    "forestHunt",
    "forestThreeBears",
    "wastelandHush",
    "forestHides",
    "slopeBlizzard",
  ],
  creatures: ["wolf", "bear", "fox"],
  archetypes: ["elementalMage", "craftsman", "cook"],
};

const CATALOGUES = Object.keys(REGISTER);

/** The identifiers the data holds today, read from the built data. */
function dataIdentifiers() {
  return {
    actions: Object.keys(ACTIONS),
    conditions: Object.keys(CONDITIONS),
    connectives: Object.keys(CONNECTIVES),
    gearPlaces: Object.keys(GEAR_PLACES),
    items: Object.keys(ITEMS),
    skills: Object.keys(SKILLS),
    branches: Object.keys(BRANCHES),
    maps: Object.keys(MAPS),
    creatures: Object.keys(CREATURES),
    archetypes: Object.keys(ARCHETYPES),
  };
}

/**
 * The first chain of rows from `start` that ends in neither the data nor a removal, or runs in a
 * circle, as a message; null where the chain ends in the data or in a removal.
 */
function chainProblem(catalogue, start, rows, held) {
  const seen = new Set();
  let current = start;
  for (;;) {
    if (held.has(current)) return null;
    if (!Object.hasOwn(rows, current)) {
      return `${catalogue} ${start}: the chain of former names ends at ${current}, which is neither in the data nor a row; write a row for ${current} as removed, or fix the row that points to it`;
    }
    const entry = rows[current];
    if ("removed" in entry) return null;
    if (seen.has(current)) {
      return `${catalogue} ${start}: the chain of former names runs in a circle at ${current}; fix one of its rows`;
    }
    seen.add(current);
    current = entry.became;
  }
}

/**
 * What the register, the data and the former names disagree on, one message per disagreement, each
 * naming the catalogue, the identifier and what to write. Empty where they agree.
 */
function problemsOf({ register, data, former }) {
  const problems = [];
  for (const catalogue of CATALOGUES) {
    const listed = new Set(register[catalogue] ?? []);
    const held = new Set(data[catalogue] ?? []);
    const rows = former[catalogue] ?? {};
    for (const id of listed) {
      if (!held.has(id) && !Object.hasOwn(rows, id)) {
        problems.push(
          `${catalogue} ${id}: registered, but neither in the data nor in former-names.ts; write a row for it there, removed with its name as the player read it, or became with the identifier that took its place`,
        );
      }
    }
    for (const id of held) {
      if (!listed.has(id)) {
        problems.push(
          `${catalogue} ${id}: in the data but not in the register; add it to the register in tests/sim/former-names.test.mjs`,
        );
      }
    }
    for (const id of Object.keys(rows)) {
      if (held.has(id) || !listed.has(id)) {
        problems.push(
          `${catalogue} ${id}: a row for it, but it is still in the data or the register lacks it; remove the row, or add ${id} to the register`,
        );
      }
      const problem = chainProblem(catalogue, id, rows, held);
      if (problem !== null) problems.push(problem);
    }
  }
  return problems;
}

/** A made-up catalogue: every catalogue of the check, empty unless the case gives it content. */
function madeUp({ register = {}, today = {}, former = {} }) {
  const fill = (table, empty) =>
    Object.fromEntries(CATALOGUES.map((c) => [c, table[c] ?? empty()]));
  return {
    register: fill(register, () => []),
    data: fill(today, () => []),
    former: fill(former, () => ({})),
  };
}

/** The lookup's source of made-up tables: today's identifiers and the former names. */
function madeUpSource({ today = {}, former = {} }) {
  const fill = (table) =>
    Object.fromEntries(CATALOGUES.map((c) => [c, table[c] ?? {}]));
  return { today: fill(today), former: fill(former) };
}

test("the register, the data and the former names agree", () => {
  // invariant: former-identifiers
  // decision: D-549 "A register in the tests lists every identifier each of those catalogues has held since version 24 of the saved game state, and the tests fail for a listed identifier that stands neither in the data nor in an entry, for an identifier of the data that is not listed, for an entry of an identifier that is still in the data or is not listed, and for a chain of entries that runs in a circle or ends in neither the data nor a removal."
  assert.deepEqual(
    problemsOf({
      register: REGISTER,
      data: dataIdentifiers(),
      former: FORMER_NAMES,
    }),
    [],
  );
});

test("the register holds every identifier of the data, and each of them answers itself", () => {
  const today = dataIdentifiers();
  for (const catalogue of CATALOGUES) {
    for (const id of REGISTER[catalogue]) {
      if (!today[catalogue].includes(id)) continue;
      assert.deepEqual(
        formerIdentifier(catalogue, id),
        { kind: "today", id },
        `${catalogue} ${id} does not answer itself`,
      );
    }
  }
});

test("the removed tree of simple tools and its branch answer with the names the player read", () => {
  assert.deepEqual(formerIdentifier("skills", "toolmaking"), {
    kind: "gone",
    name: "Wytwarzanie prostych narzędzi",
  });
  assert.deepEqual(formerIdentifier("branches", "nimbleHands"), {
    kind: "gone",
    name: "Sprawne ręce",
  });
});

test("the three removed branches answer with the names the player read", () => {
  // decision: D-498 "The game has no branch „Parowanie”, „Kop w łapę” or „Zwinny odskok”, and nothing stands in their place."
  for (const [id, name] of [
    ["parry", "Parowanie"],
    ["pawKick", "Kop w łapę"],
    ["agileDodge", "Zwinny odskok"],
  ]) {
    assert.deepEqual(formerIdentifier("branches", id), { kind: "gone", name });
    assert.equal(Object.hasOwn(BRANCHES, id), false, id);
  }
});

test("a rule with „Kopnij w łapę” is carried as „Kopnij”, in a program and in a function", () => {
  // decision: D-1244 "A game carried from before that fight holds „Kopnij” wherever its programs held „Kopnij w łapę”."
  const always = { kind: "always" };
  const rules = [{ id: 1, condition: always, action: { kind: "kickPaw" } }];
  const functions = carriedFunctions(
    [{ id: 1, name: "Łapa", kind: "map", rules, nextRuleId: 2 }],
    2,
    undefined,
    (_taken, name) => name,
  );
  const program = {
    tripPlan: { take: [], bring: [] },
    groups: [{ id: 1, name: "Walka", condition: always, rules }],
    nextGroupId: 2,
    nextRuleId: 2,
  };
  const carried = carriedPrograms(
    [{ id: 1, name: "Las", program }],
    2,
    undefined,
    functions,
  );
  const carriedKick = [{ id: 1, condition: always, action: { kind: "kick" } }];
  assert.deepEqual(carried.programs[0].program.groups[0].rules, carriedKick);
  assert.deepEqual(functions.list.functions[0].rules, carriedKick);
});

test("the stock from a number up answers as „Zapas” in the direction „co najmniej”", () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it: „Temperatura” from 30.0 to 37.0 °C in steps of 0.1, with 36.5 at first; „Sytość” from 0 to 100 %, with 50; „Zapas” and „Tu leży” from 0 to 50 pieces, with 8 and 1; „Czas palenia ogniska” from 0 to 120 minutes, with 20; „Energia natury” from 0 to 100 points, with 30; „Wolne miejsca w plecaku” from 0 to 50 places, with 1; each of these but the first in steps of 1; holding below is the direction „poniżej”, „mniej niż” at „Tu leży”, and in „co najmniej” each condition with a number holds from the number up, with the same range, step and first number."
  assert.deepEqual(formerIdentifier("conditions", "itemAtLeast"), {
    kind: "today",
    id: "itemBelow",
    opposite: true,
  });
});

test("control: a removal with no row fails, naming the identifier", () => {
  // invariant: former-identifiers
  const found = problemsOf(
    madeUp({
      register: { items: ["pebble"] },
      today: {},
      former: {},
    }),
  );
  assert.equal(found.length, 1);
  assert.match(found[0], /^items pebble: registered, but neither/);
});

test("control: an identifier of the data that the register lacks fails", () => {
  // invariant: former-identifiers
  const found = problemsOf(
    madeUp({ register: { items: [] }, today: { items: ["stone"] } }),
  );
  assert.equal(found.length, 1);
  assert.match(found[0], /^items stone: in the data but not in the register/);
});

test("control: a row for an identifier still in the data, or missing from the register, fails", () => {
  // invariant: former-identifiers
  const stillHeld = problemsOf(
    madeUp({
      register: { items: ["stone"] },
      today: { items: ["stone"] },
      former: { items: { stone: { removed: "kamień" } } },
    }),
  );
  assert.equal(stillHeld.length, 1);
  assert.match(stillHeld[0], /^items stone: a row for it/);
  const unlisted = problemsOf(
    madeUp({
      former: { items: { flint: { removed: "krzemień" } } },
    }),
  );
  assert.equal(unlisted.length, 1);
  assert.match(unlisted[0], /^items flint: a row for it/);
});

test("control: a chain of rows that runs in a circle, or ends in neither the data nor a removal, fails", () => {
  // invariant: former-identifiers
  const circle = problemsOf(
    madeUp({
      register: { items: ["a", "b"] },
      former: {
        items: { a: { became: "b" }, b: { became: "a" } },
      },
    }),
  );
  assert.ok(
    circle.some((message) => /runs in a circle/.test(message)),
    "a circle of became rows goes unseen",
  );
  const endsNowhere = problemsOf(
    madeUp({
      register: { items: ["a"] },
      former: { items: { a: { became: "c" } } },
    }),
  );
  assert.equal(endsNowhere.length, 1);
  assert.match(endsNowhere[0], /ends at c, which is neither/);
});

test("control: a chain that ends in the data or in a removal passes", () => {
  // invariant: former-identifiers
  assert.deepEqual(
    problemsOf(
      madeUp({
        register: { items: ["a", "b", "c"] },
        today: { items: ["c"] },
        former: { items: { a: { became: "b" }, b: { became: "c" } } },
      }),
    ),
    [],
  );
  assert.deepEqual(
    problemsOf(
      madeUp({
        register: { items: ["a", "b"] },
        former: { items: { a: { became: "b" }, b: { removed: "Bee" } } },
      }),
    ),
    [],
  );
});

test("the lookup answers today's identifier, as the data holds it", () => {
  assert.deepEqual(formerIdentifier("items", "stick"), {
    kind: "today",
    id: "stick",
  });
});

test("the lookup answers a removed identifier with its former name", () => {
  const source = madeUpSource({
    former: { items: { pebble: { removed: "otoczak" } } },
  });
  assert.deepEqual(formerIdentifier("items", "pebble", source), {
    kind: "gone",
    name: "otoczak",
  });
});

test("the lookup follows became rows to today's identifier, through a chain", () => {
  const source = madeUpSource({
    today: { items: { stone: {} } },
    former: {
      items: { flint: { became: "knapped" }, knapped: { became: "stone" } },
    },
  });
  assert.deepEqual(formerIdentifier("items", "flint", source), {
    kind: "today",
    id: "stone",
  });
});

test("the lookup answers a successor with the direction its row names", () => {
  // decision: D-549 "A successor of a condition may name a direction beside the identifier that took its place, and the reader then takes the element as that condition in that direction."
  const source = madeUpSource({
    today: { conditions: { itemBelow: {} } },
    former: {
      conditions: { stockAtLeast: { became: "itemBelow", opposite: true } },
    },
  });
  assert.deepEqual(formerIdentifier("conditions", "stockAtLeast", source), {
    kind: "today",
    id: "itemBelow",
    opposite: true,
  });
});

test("the lookup combines the directions of a chain of became rows", () => {
  const source = madeUpSource({
    today: { conditions: { itemBelow: {} } },
    former: {
      conditions: {
        renamed: { became: "stockAtLeast" },
        stockAtLeast: { became: "itemBelow", opposite: true },
        stockShort: { became: "stockAtLeast", opposite: true },
      },
    },
  });
  assert.deepEqual(formerIdentifier("conditions", "renamed", source), {
    kind: "today",
    id: "itemBelow",
    opposite: true,
  });
  // Turned twice, the condition holds in the direction of today's identifier.
  assert.deepEqual(formerIdentifier("conditions", "stockShort", source), {
    kind: "today",
    id: "itemBelow",
  });
});

test("the lookup answers the former name of a removal that a became row points to", () => {
  const source = madeUpSource({
    former: {
      items: {
        flint: { became: "pebble" },
        pebble: { removed: "otoczak" },
      },
    },
  });
  assert.deepEqual(formerIdentifier("items", "flint", source), {
    kind: "gone",
    name: "otoczak",
  });
});

test("the lookup answers an identifier with no row with the raw identifier as the name", () => {
  assert.deepEqual(formerIdentifier("items", "pebble", madeUpSource({})), {
    kind: "gone",
    name: "pebble",
  });
});

test("the lookup answers an unknown identifier that a became row points to with that identifier", () => {
  const source = madeUpSource({
    former: { items: { flint: { became: "ghost" } } },
  });
  assert.deepEqual(formerIdentifier("items", "flint", source), {
    kind: "gone",
    name: "ghost",
  });
});

test("the lookup ends on a circle of became rows", () => {
  const source = madeUpSource({
    former: { items: { a: { became: "b" }, b: { became: "a" } } },
  });
  assert.deepEqual(formerIdentifier("items", "a", source), {
    kind: "gone",
    name: "a",
  });
});

test("the lookup reads own keys only, so an inherited name is no identifier", () => {
  for (const id of ["constructor", "toString", "__proto__"]) {
    assert.deepEqual(formerIdentifier("items", id, madeUpSource({})), {
      kind: "gone",
      name: id,
    });
  }
});

test("the lookup keeps the catalogues apart", () => {
  const source = madeUpSource({
    former: { actions: { pebble: { removed: "krok" } } },
  });
  assert.deepEqual(formerIdentifier("items", "pebble", source), {
    kind: "gone",
    name: "pebble",
  });
  assert.deepEqual(formerIdentifier("actions", "pebble", source), {
    kind: "gone",
    name: "krok",
  });
});
