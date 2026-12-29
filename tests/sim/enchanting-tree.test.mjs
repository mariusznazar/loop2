// „Zaklinanie przedmiotów”, the mage's skill that the four actions „Zaklnij” grow (D-193, D-790), its
// discovery by the first crafting of a thing to enchant (D-121, D-195) and its five branches (D-793,
// D-497). Every number is written out by hand: an enchanting takes 60 game minutes and 40 nature
// energy, „płomyk” takes 4 damage off a blow and the warmth of clothing lasts 60 minutes without a
// branch; the thresholds of the skill are 1, 3, 6, 10, 16 and 24.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
} from "../../dist/browser/sim/game.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import { stepMinute } from "../../dist/browser/sim/run.js";
import { skillProgress } from "../../dist/browser/sim/skills.js";
import { buyBranch } from "../../dist/browser/sim/branch-ranks.js";
import { actionOutsideReason } from "../../dist/browser/sim/understanding.js";
import { laidRun } from "./order-fixture.mjs";
import { programFromRules } from "./program-fixture.mjs";
import { withEdgeSolved } from "./understanding-fixture.mjs";

const forest = MAPS.forest;
const FLAME = { kind: "enchantFlame", item: "club" };
const EMBER = { kind: "enchantEmber", item: "club" };
const FROST = { kind: "enchantFrost", item: "club" };
const WARM = { kind: "enchantWarmth", item: "fiberTunic" };
const always = (action) =>
  programFromRules({ condition: { kind: "always" }, action });
const club = (extra = {}) => ({
  kind: "club",
  numbers: { damage: 12, blows: 20 },
  wear: 0,
  ...extra,
});
const tunic = () => ({
  kind: "fiberTunic",
  numbers: { insulation: 20, minutes: 480 },
  wear: 0,
});

/**
 * A game whose craftsman makes `item` on Las from the materials in the chest, run to the end of the
 * crafting; the Understanding starts with no thing crafted.
 */
function craftedOnLas(item, materials, minutes) {
  let state = withEdgeSolved(newGame());
  state = {
    ...state,
    understanding: {
      ...state.understanding,
      actions: [...state.understanding.actions, "craft"],
      items: [...Object.keys(materials), item],
      archetypes: ["elementalMage", "craftsman"],
    },
  };
  state = createCharacter(state, "Ola", "craftsman").state;
  state = {
    ...state,
    programs: [
      {
        ...state.programs[0],
        program: {
          ...always({ kind: "craft", item }),
          tripPlan: {
            take: Object.entries(materials).map(([id, count]) => ({
              item: id,
              count,
            })),
            bring: [],
          },
        },
      },
    ],
    team: { ...state.team, chest: { pieces: materials } },
  };
  state = send(state, { mapId: "forest", characterId: 1 }, 0).state;
  state = advanceMinutes(state, minutes).state;
  assert.equal(
    state.run.character.backpack[item],
    1,
    "precondition: the thing is made",
  );
  return state.understanding;
}

const ENCHANTINGS = [
  "enchantFlame",
  "enchantEmber",
  "enchantFrost",
  "enchantWarmth",
];
const enchantingsOf = (understanding) =>
  understanding.actions.filter((kind) => ENCHANTINGS.includes(kind));

test("the first club crafted brings „Zaklnij płomykiem”, the tree and with it „żarem” and „szronem”, and not „ciepłem”", () => {
  // decision: D-121 "The first piece crafted of a weapon that can be enchanted (D-792), the club, the stone knife, the spear or the fang knife, brings „Zaklnij płomykiem”, and the first piece of clothing crafted brings „Zaklnij ciepłem”. Whichever of the two comes first brings their tree, „Zaklinanie przedmiotów” (D-195), and with the tree come „Zaklnij żarem” and „Zaklnij szronem”."
  const understanding = craftedOnLas(
    "club",
    { stone: 1, stick: 1, rope: 1 },
    15,
  );
  assert.deepEqual(enchantingsOf(understanding), [
    "enchantFlame",
    "enchantEmber",
    "enchantFrost",
  ]);
  assert.ok(understanding.trees.includes("enchanting"));
});

test("the first clothing crafted brings „Zaklnij ciepłem” and the same tree", () => {
  const understanding = craftedOnLas("fiberCap", { fiber: 4 }, 10);
  assert.deepEqual(enchantingsOf(understanding), [
    "enchantEmber",
    "enchantFrost",
    "enchantWarmth",
  ]);
  assert.ok(understanding.trees.includes("enchanting"));
});

test("a hatchet and a flint crafted bring no enchanting and no tree", () => {
  for (const [item, materials, minutes] of [
    ["stoneHatchet", { stone: 1, stick: 1, rope: 1 }, 15],
    ["flint", { stone: 1, stick: 1 }, 10],
  ]) {
    const understanding = craftedOnLas(item, materials, minutes);
    assert.deepEqual(enchantingsOf(understanding), [], item);
    assert.ok(!understanding.trees.includes("enchanting"), item);
  }
});

/**
 * A map run whose wait ends in the next minute, with the ranks of „Zaklinanie przedmiotów” in
 * `ranks`, the club in the main hand and the tunic worn, 1 wolf's fang and `energy` nature energy.
 */
function mageAt({ ranks = {}, energy = 100, weapon = club() } = {}) {
  const run = laidRun({
    map: forest,
    gearPieces: { mainHand: weapon, torso: tunic() },
    items: { wolfFang: 1 },
    fields: {
      current: {
        activity: { kind: "wait" },
        startMinute: 0,
        endMinute: 1,
        stepTo: null,
      },
      natureEnergy: energy,
    },
  });
  return {
    ...run,
    character: {
      ...run.character,
      skills: {
        ...run.character.skills,
        enchanting: { practice: 24, ranks },
      },
    },
  };
}

/** The map run after the enchanting of `action` has ended: the pick at minute 1 and its 60 minutes. */
function enchantedBy(run, action) {
  let current = run;
  for (let minute = 0; minute < 61; minute += 1)
    current = stepMinute(current, forest, always(action)).run;
  return current;
}

test("each rank of „Mocniejszy płomyk” adds 1 damage to what the flame takes off, and each finished enchanting one practice", () => {
  // decision: D-793 "Each rank of a branch below gives the effect named, and the ranks of a branch cost the points listed, in order: „Mocniejszy płomyk” 1 more damage that „płomyk” takes off the creature's blow, prices 1, 1; „Dłuższe ciepło” 30 more minutes of the warmth of clothing, price 1."
  for (const [rank, value] of [
    [0, 4],
    [1, 5],
    [2, 6],
  ]) {
    const run = enchantedBy(
      mageAt({ ranks: { strongerWeaponFlame: rank } }),
      FLAME,
    );
    assert.deepEqual(run.character.gearPieces.mainHand.enchantment, {
      kind: "flame",
      value,
    });
    assert.equal(run.practice.enchanting, 1);
  }
});

test("„Dłuższe ciepło” makes the warmth last 90 minutes, and a rank bought later changes no piece", () => {
  const long = enchantedBy(
    mageAt({ ranks: { longerClothingWarmth: 1 } }),
    WARM,
  );
  assert.deepEqual(long.character.gearPieces.torso.enchantment, {
    kind: "warmth",
    value: 90,
  });
  const short = enchantedBy(mageAt(), WARM);
  const later = {
    ...short,
    character: {
      ...short.character,
      skills: {
        enchanting: { practice: 24, ranks: { longerClothingWarmth: 1 } },
      },
    },
  };
  assert.equal(
    stepMinute(later, forest, always(WARM)).run.character.gearPieces.torso
      .enchantment.value,
    60,
  );
});

test("an enchanting that takes the place of the flame gives its practice too", () => {
  const run = enchantedBy(
    mageAt({
      ranks: { weaponEmber: 1 },
      weapon: club({ enchantment: { kind: "flame", value: 4 } }),
    }),
    EMBER,
  );
  assert.equal(run.character.gearPieces.mainHand.enchantment.kind, "ember");
  assert.equal(run.practice.enchanting, 1);
});

test("„Tańsze zaklinanie” takes 5 nature energy off each of the four enchantings for each rank", () => {
  // decision: D-497 "„Tańsze zaklinanie” lowers in the same way, by 5 for each rank, the nature energy of each of the four actions „Zaklnij” (D-792), prices 1, 1."
  for (const [rank, price] of [
    [1, 35],
    [2, 30],
  ]) {
    // „Tańsze zaklinanie” lowers the price of an action open to the mage alone (D-497).
    const ranks = { cheaperEnchanting: rank, weaponEmber: 1, weaponFrost: 1 };
    for (const action of [FLAME, EMBER, FROST, WARM]) {
      const name = `${action.kind} at rank ${rank}`;
      assert.equal(
        actionRefusal(mageAt({ ranks, energy: price }), action),
        null,
        name,
      );
      assert.equal(
        actionRefusal(mageAt({ ranks, energy: price - 1 }), action),
        `brak energii natury: ${price - 1} z ${price}`,
        name,
      );
    }
  }
});

test("„Żar w broni” and „Szron w broni” open their actions, to the mage alone", () => {
  const outside = (run, action, archetype = "elementalMage") => {
    const state = createCharacter(
      {
        ...newGame(),
        understanding: {
          ...newGame().understanding,
          actions: ENCHANTINGS,
          items: ["club"],
          archetypes: ["elementalMage", "craftsman"],
        },
      },
      "Ala",
      archetype,
    ).state;
    return actionOutsideReason({ ...state, run }, action);
  };
  const manual = (ranks) => ({ ...mageAt({ ranks }), mapId: "forest" });
  assert.equal(outside(manual({}), FLAME), null);
  assert.equal(outside(manual({}), EMBER), "gałąź niewykupiona");
  assert.equal(outside(manual({}), FROST), "gałąź niewykupiona");
  assert.equal(outside(manual({ weaponEmber: 1 }), EMBER), null);
  assert.equal(
    outside(manual({ weaponEmber: 1 }), FROST),
    "gałąź niewykupiona",
  );
  assert.equal(outside(manual({ weaponFrost: 1 }), FROST), null);
  assert.equal(outside(manual({}), FLAME, "craftsman"), "robi to mag");
});

test("the practice of the whole tree buys 6 of its 9 points, at the tiers of its branches", () => {
  const start = createCharacter(
    {
      ...newGame(),
      understanding: { ...newGame().understanding, trees: ["enchanting"] },
    },
    "Ala",
  ).state;
  const withPractice = (state, practice) => ({
    ...state,
    team: {
      ...state.team,
      characters: state.team.characters.map((character) => ({
        ...character,
        skills: {
          ...character.skills,
          enchanting: { practice, ranks: {} },
        },
      })),
    },
  });
  const ranksAfter = (state, branches) => {
    let current = state;
    for (const branch of branches)
      current = buyBranch(current, 1, branch).state;
    return current.team.characters[0].skills.enchanting.ranks;
  };
  const levelAt = (practice) =>
    skillProgress({ enchanting: { practice, ranks: {} } }, "enchanting").level;
  for (const [threshold, level] of [
    [1, 2],
    [3, 3],
    [6, 4],
    [10, 5],
    [16, 6],
    [24, 7],
  ]) {
    assert.equal(levelAt(threshold - 1), level - 1, `before ${threshold}`);
    assert.equal(levelAt(threshold), level, `at ${threshold}`);
  }
  // 1 practice: level 2, one point; the branch of tier 3 stays closed with its points to come.
  assert.deepEqual(ranksAfter(withPractice(start, 1), ["weaponEmber"]), {});
  assert.deepEqual(
    ranksAfter(withPractice(start, 1), ["longerClothingWarmth"]),
    { longerClothingWarmth: 1 },
  );
  const whole = withPractice(start, 24);
  assert.equal(
    skillProgress(whole.team.characters[0].skills, "enchanting").points,
    6,
  );
  // The prices 1 + 1, 1, 2, 2 and 1 + 1 make 9: after 6 points the others are out of reach.
  assert.deepEqual(
    ranksAfter(whole, [
      "strongerWeaponFlame",
      "strongerWeaponFlame",
      "longerClothingWarmth",
      "weaponEmber",
      "cheaperEnchanting",
      "weaponFrost",
      "cheaperEnchanting",
    ]),
    {
      strongerWeaponFlame: 2,
      longerClothingWarmth: 1,
      weaponEmber: 1,
      cheaperEnchanting: 1,
    },
  );
});
