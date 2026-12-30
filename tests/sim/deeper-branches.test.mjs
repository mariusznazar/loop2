// The six new branches of the deeper trees outside combat (D-379, D-495, D-496), and the new kind of
// effect „nourishment” (D-379). Every number below is written out by hand from the decisions: the tier
// of each branch from D-496, the prices, the amount and the preview from D-379's second paragraph.
import assert from "node:assert/strict";
import { test } from "node:test";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { castWrap, wrapMost } from "../../dist/browser/sim/spells.js";
import { actionMinutes, skillBonus } from "../../dist/browser/sim/skills.js";
import {
  newMapRun,
  pickActivity,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";

const NEW_BRANCHES = [
  {
    id: "waryStep",
    skill: "exploration",
    tier: 7,
    name: "Czujny krok",
    costs: [1],
    description: "Jeszcze krótsza eksploracja",
    effect: { kind: "duration", actions: ["explore"], amount: 4 },
    preview: { base: 0, step: 4, unit: "min skrócenia" },
  },
  {
    id: "nimbleFingers",
    skill: "smallItemGathering",
    tier: 6,
    name: "Zwinne palce",
    costs: [1, 1],
    description: "Krótsze zbieranie",
    effect: { kind: "duration", actions: ["gather"], amount: 2 },
    preview: { base: 10, step: -2, unit: "min", minimum: 1 },
  },
  {
    id: "quickFeeding",
    skill: "campfireCrafting",
    tier: 6,
    name: "Szybkie dorzucanie",
    costs: [1, 1],
    description: "Krótsze dorzucanie do ogniska",
    effect: { kind: "duration", actions: ["feedCampfire"], amount: 2 },
    preview: { base: 5, step: -2, unit: "min", minimum: 1 },
  },
  {
    id: "nourishingMeal",
    skill: "eating",
    tier: 4,
    name: "Pożywny posiłek",
    costs: [2, 2],
    description: "Jedzenie syci bardziej",
    effect: { kind: "nourishment", actions: ["eat"], amount: 5 },
    preview: { base: 0, step: 5, unit: "% sytości więcej" },
  },
  {
    id: "enduringWrap",
    skill: "wrapSpell",
    tier: 6,
    name: "Trwała otulina",
    costs: [2],
    description: "Otulina trwa jeszcze dłużej",
    effect: { kind: "wrapMinutes", amount: 30 },
    preview: { base: 0, step: 30, unit: "min dłużej" },
  },
  {
    id: "quickRenew",
    skill: "renewSpell",
    tier: 5,
    name: "Szybka odnowa",
    costs: [2, 3],
    description: "Krótsze rzucanie Odnowy",
    effect: { kind: "duration", actions: ["renew"], amount: 3 },
    preview: { base: 10, step: -3, unit: "min", minimum: 1 },
  },
];

test("the six branches stand in their trees with the tier, prices, description, effect and preview of D-379 and D-496", () => {
  // decision: D-496 "Each branch stands in the tier of the level of its character skill given after its name"
  // decision: D-379 "Each of the branches below gives the effect named too, and its ranks cost the points listed, in order"
  for (const expected of NEW_BRANCHES) {
    const branch = BRANCHES[expected.id];
    assert.ok(branch, `${expected.id} is in the data`);
    assert.equal(branch.skill, expected.skill, expected.id);
    assert.equal(branch.tier, expected.tier, expected.id);
    assert.equal(branch.name, expected.name, expected.id);
    assert.deepEqual(branch.costs, expected.costs, expected.id);
    assert.equal(branch.description, expected.description, expected.id);
    assert.deepEqual(branch.effect, expected.effect, expected.id);
    assert.deepEqual(branch.preview, expected.preview, expected.id);
  }
});

test("each new branch stands after the branches of its tree, in the order of the data", () => {
  // decision: D-496 "Each branch stands in the tier of the level of its character skill given after its name"
  const orderOf = (skill) =>
    Object.keys(BRANCHES).filter((id) => BRANCHES[id].skill === skill);
  assert.deepEqual(orderOf("exploration"), [
    "practicedStep",
    "longStep",
    "scout",
    "waryStep",
  ]);
  assert.deepEqual(orderOf("smallItemGathering"), [
    "keenEye",
    "fullHand",
    "patrol",
    "strongBack",
    "nimbleFingers",
  ]);
  assert.deepEqual(orderOf("oneHandedCombat"), [
    "strongerStrike",
    "weaponThrow",
    "parry",
  ]);
  assert.deepEqual(orderOf("kicking"), ["heavierKick", "legSweep", "pawKick"]);
  assert.deepEqual(orderOf("dodging"), ["agileDodge", "counter", "vigilance"]);
  assert.deepEqual(orderOf("campfireCrafting"), [
    "carefulFeeding",
    "neatConstruction",
    "dismantling",
    "quickFeeding",
  ]);
  assert.deepEqual(orderOf("eating"), [
    "quickMeal",
    "nourishingMeal",
    "warmMeal",
  ]);
  assert.deepEqual(orderOf("wrapSpell"), [
    "longerWrap",
    "cheaperWrap",
    "secondSkin",
    "enduringWrap",
  ]);
  assert.deepEqual(orderOf("senseSpell"), [
    "furtherSense",
    "widerSense",
    "summoning",
    "cheaperSense",
  ]);
  assert.deepEqual(orderOf("renewSpell"), [
    "deeperRenew",
    "greatRenewing",
    "quickRenew",
  ]);
});

const ranked = (skill, practice, ranks) => ({
  [skill]: { practice, ranks },
});

test("„Czujny krok” takes 4 minutes off „Eksploracja” from 20 to 16 minutes, and no further than the floor of one minute", () => {
  // decision: D-379 "Each of the branches below gives the effect named too, and its ranks cost the points listed, in order"
  // decision: D-374 "An action shortened by bought branches or by a tool lasts at least one game minute."
  assert.equal(actionMinutes(20, "explore", {}), 20, "no rank: 20 minutes");
  assert.equal(
    actionMinutes(20, "explore", ranked("exploration", 540, { waryStep: 1 })),
    16,
    "one rank: 16 minutes",
  );
  assert.equal(
    actionMinutes(3, "explore", ranked("exploration", 540, { waryStep: 1 })),
    1,
    "a shortening past zero stops at the floor of one minute",
  );
});

test("„Zwinne palce” takes 2 minutes off „Zbierz” a rank: 10, 8 and 6 minutes", () => {
  // decision: D-379 "Each of the branches below gives the effect named too, and its ranks cost the points listed, in order"
  const skills = (ranks) => ranked("smallItemGathering", 450, ranks);
  assert.equal(actionMinutes(10, "gather", skills({})), 10);
  assert.equal(
    actionMinutes(10, "gather", skills({ nimbleFingers: 1 })),
    8,
    "one rank: 8",
  );
  assert.equal(
    actionMinutes(10, "gather", skills({ nimbleFingers: 2 })),
    6,
    "two ranks: 6",
  );
});

test("„Szybkie dorzucanie” takes 2 minutes off „Zasil” a rank: 5, 3 and 1 minute", () => {
  // decision: D-379 "Each of the branches below gives the effect named too, and its ranks cost the points listed, in order"
  const skills = (ranks) => ranked("campfireCrafting", 300, ranks);
  assert.equal(actionMinutes(5, "feedCampfire", skills({})), 5);
  assert.equal(
    actionMinutes(5, "feedCampfire", skills({ quickFeeding: 1 })),
    3,
    "one rank: 3",
  );
  assert.equal(
    actionMinutes(5, "feedCampfire", skills({ quickFeeding: 2 })),
    1,
    "two ranks: 1",
  );
});

test("„Szybka odnowa” takes 3 minutes off „Odnów” a rank: 10, 7 and 4 minutes", () => {
  // decision: D-379 "Each of the branches below gives the effect named too, and its ranks cost the points listed, in order"
  const skills = (ranks) => ranked("renewSpell", 80, ranks);
  assert.equal(actionMinutes(10, "renew", skills({})), 10);
  assert.equal(
    actionMinutes(10, "renew", skills({ quickRenew: 1 })),
    7,
    "one rank: 7",
  );
  assert.equal(
    actionMinutes(10, "renew", skills({ quickRenew: 2 })),
    4,
    "two ranks: 4",
  );
});

test("„Trwała otulina” adds 30 minutes of Otulina, and nothing under „Druga skóra”", () => {
  // decision: D-379 "Each of the branches below gives the effect named too, and its ranks cost the points listed, in order"
  assert.equal(
    wrapMost(ranked("wrapSpell", 140, { enduringWrap: 1 })).minutes,
    90,
    "60 minutes of the data and 30 more",
  );
  const withSkin = ranked("wrapSpell", 140, { secondSkin: 1 });
  const bothSkin = ranked("wrapSpell", 140, {
    secondSkin: 1,
    enduringWrap: 1,
  });
  assert.deepEqual(
    castWrap(bothSkin),
    castWrap(withSkin),
    "under Druga skóra the Otulina is the same with or without Trwała otulina",
  );
});

test("„Pożywny posiłek” adds 5 satiety for each rank to every food, read by „Zjedz”", () => {
  // decision: D-379 "Each of the branches below gives the effect named too, and its ranks cost the points listed, in order"
  assert.equal(skillBonus(ranked("eating", 80, {}), "nourishment", "eat"), 0);
  assert.equal(
    skillBonus(
      ranked("eating", 80, { nourishingMeal: 1 }),
      "nourishment",
      "eat",
    ),
    5,
  );
  assert.equal(
    skillBonus(
      ranked("eating", 80, { nourishingMeal: 2 }),
      "nourishment",
      "eat",
    ),
    10,
  );
});

const EAT = { kind: "eat", item: "berry" };
const eatProgram = programFromRules({
  condition: { kind: "always" },
  action: EAT,
});

/** The satiety a character has when its berry is eaten to the end of the eating, from `satiety`. */
function satietyAfterEating(satiety, skills) {
  const { run } = newMapRun(
    MAPS.forest,
    1,
    programFromRules(),
    {
      mapId: "forest",
      characterId: 1,
    },
    { skills },
  );
  const holding = {
    ...run,
    body: { ...run.body, satiety },
    tiles: run.tiles.map((tile) => ({ ...tile, revealed: true })),
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, berry: 1 },
    },
  };
  const picked = pickActivity(holding, eatProgram);
  assert.deepEqual(picked.run.current.activity.action, EAT);
  const minutes = picked.run.current.endMinute - picked.run.current.startMinute;
  let eaten = picked.run;
  for (let minute = 0; minute < minutes; minute += 1)
    eaten = stepMinute(eaten, MAPS.forest, eatProgram).run;
  return eaten.body.satiety;
}

test("a berry eaten with „Pożywny posiłek” gives 5 satiety more for each rank, and never above the starting satiety", () => {
  // decision: D-379 "Each of the branches below gives the effect named too, and its ranks cost the points listed, in order"
  // decision: D-59 "Warming raises a character's body temperature up to its starting body temperature, and eating raises its satiety up to its starting satiety."
  const plain = satietyAfterEating(40, {});
  assert.equal(
    satietyAfterEating(40, ranked("eating", 80, { nourishingMeal: 2 })) - plain,
    10,
    "two ranks: 10 satiety more",
  );
  assert.equal(
    satietyAfterEating(90, ranked("eating", 80, { nourishingMeal: 2 })),
    satietyAfterEating(90, {}),
    "a full character gains no more than the starting satiety",
  );
});
