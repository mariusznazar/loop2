// The skill trees a carried character keeps (D-545): a tree stays bought whole only where the data
// still let every bought rank be held, and otherwise goes back empty and is named with its character.
import assert from "node:assert/strict";
import { test } from "node:test";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { keptTrees } from "../../dist/browser/sim/carried-trees.js";
import { skillProgress } from "../../dist/browser/sim/skills.js";
import { DOCUMENT_OF_44 } from "./carried-document-44.mjs";
import { DOCUMENT_OF_45 } from "./carried-document-45.mjs";
import { DOCUMENT_OF_46 } from "./carried-document-46.mjs";

const EMPTY = {
  actions: {},
  conditions: {},
  connectives: {},
  gearPlaces: {},
  items: {},
  skills: {},
  branches: {},
  maps: {},
  creatures: {},
  archetypes: {},
};

/** A former-name source whose today's branches are the made-up ones given, and whose rows are `rows`. */
const formerSource = (branches, rows = {}) => ({
  today: { ...EMPTY, branches },
  former: { ...EMPTY, branches: rows },
});

// Made-up data: a skill with thresholds 10, 20 and 30 (earned points: the thresholds practice reaches),
// and two branches of it, one cheap and one dear, plus a tier-3 branch, a branch of another skill.
const SKILLS_DATA = {
  fishing: {
    name: "Łowienie",
    grownBy: [{ action: "gather" }],
    thresholds: [10, 20, 30],
  },
  hunting: {
    name: "Polowanie",
    grownBy: [{ action: "patrol" }],
    thresholds: [10],
  },
};
const BRANCHES_DATA = {
  cheap: { skill: "fishing", tier: 1, name: "Tani", costs: [1, 1] },
  dear: { skill: "fishing", tier: 1, name: "Drogi", costs: [2] },
  high: { skill: "fishing", tier: 3, name: "Wysoki", costs: [1] },
  beast: { skill: "hunting", tier: 1, name: "Zwierzyna", costs: [1] },
};
const SOURCE = {
  branches: BRANCHES_DATA,
  skills: SKILLS_DATA,
  former: formerSource(BRANCHES_DATA),
};

/** A character of the made-up data, holding one tree of the skill `fishing` with the given practice. */
const character = (practice, ranks, skill = "fishing") => ({
  id: 7,
  name: "Ada",
  skills: { [skill]: { practice, ranks } },
});

test("a tree whose ranks cost no more points than the practice earned is kept whole", () => {
  // Practice 20 reaches the thresholds 10 and 20: two points earned; `cheap` twice costs 1 + 1 = 2.
  const kept = keptTrees(character(20, { cheap: 2 }), SOURCE);
  assert.deepEqual(kept.skills, {
    fishing: { practice: 20, ranks: { cheap: 2 } },
  });
  assert.deepEqual(kept.emptied, []);
});

test("a tree whose ranks cost more points than the practice earned comes back empty and named", () => {
  // decision: D-545 "The tree of a skill of a carried character (D-206) comes back empty, its points given back, only where today's data no longer allow every rank the character bought in it: a bought branch is not in the data or belongs to another skill, holds more ranks than the data give it, or belongs to a tier the character's practice does not reach, or all the ranks bought in the tree cost more points than that practice has earned."
  // Practice 10 earns one point; `cheap` twice costs 2, so the tree goes back empty with its character.
  const kept = keptTrees(character(10, { cheap: 2 }), SOURCE);
  assert.deepEqual(kept.skills, { fishing: { practice: 10, ranks: {} } });
  assert.deepEqual(kept.emptied, [
    {
      characterId: 7,
      characterName: "Ada",
      skill: "fishing",
      skillName: "Łowienie",
    },
  ]);
});

test("a tree that costs exactly the points earned is kept, and one point more empties it", () => {
  // Earned: practice 10 gives one point. `cheap` once costs 1 (kept); `dear` once costs 2 (emptied).
  assert.deepEqual(keptTrees(character(10, { cheap: 1 }), SOURCE).emptied, []);
  assert.equal(keptTrees(character(10, { dear: 1 }), SOURCE).emptied.length, 1);
});

test("the points are compared as earned and spent, across branches of one tree", () => {
  // Practice 20 earns two points; `cheap` once (1) and `dear` once (2) together spend three.
  const kept = keptTrees(character(20, { cheap: 1, dear: 1 }), SOURCE);
  assert.equal(kept.emptied.length, 1);
  assert.deepEqual(kept.skills.fishing, { practice: 20, ranks: {} });
});

test("a bought branch that is gone from the data empties the tree", () => {
  const kept = keptTrees(character(20, { vanished: 1 }), SOURCE);
  assert.deepEqual(kept.skills.fishing, { practice: 20, ranks: {} });
  assert.equal(kept.emptied[0].skill, "fishing");
});

test("a bought branch that belongs to another skill empties the tree", () => {
  const kept = keptTrees(character(20, { beast: 1 }), SOURCE);
  assert.equal(kept.emptied.length, 1);
  assert.deepEqual(kept.skills.fishing.ranks, {});
});

test("ranks more than the data give a branch empty the tree", () => {
  // `cheap` has two costs, so three ranks are more than the data give it.
  const kept = keptTrees(character(30, { cheap: 3 }), SOURCE);
  assert.equal(kept.emptied.length, 1);
});

test("a branch whose tier the practice does not reach empties the tree", () => {
  // `high` needs tier 3; practice 10 reaches level 2 only, while practice 20 reaches level 3.
  assert.equal(keptTrees(character(10, { high: 1 }), SOURCE).emptied.length, 1);
  assert.equal(keptTrees(character(20, { high: 1 }), SOURCE).emptied.length, 0);
});

test("a branch that a former name points at stays bought under its new identifier", () => {
  // decision: D-545 "The practice is counted with what the carrying pays (D-546), a branch that only took another identifier stays bought (D-549), and the notice names each emptied tree with its character (D-96)."
  const source = {
    ...SOURCE,
    former: formerSource(BRANCHES_DATA, { oldCheap: { became: "cheap" } }),
  };
  const kept = keptTrees(character(20, { oldCheap: 1 }), source);
  assert.deepEqual(kept.skills, {
    fishing: { practice: 20, ranks: { cheap: 1 } },
  });
  assert.deepEqual(kept.emptied, []);
});

test("a branch whose former name says it was removed empties the tree", () => {
  const source = {
    ...SOURCE,
    former: formerSource(BRANCHES_DATA, { gone: { removed: "Dawny" } }),
  };
  assert.equal(keptTrees(character(20, { gone: 1 }), source).emptied.length, 1);
});

test("a tree of a skill the data lack empties with the skill's identifier as its name", () => {
  const kept = keptTrees(character(20, { cheap: 1 }, "lost"), SOURCE);
  assert.deepEqual(kept.emptied, [
    { characterId: 7, characterName: "Ada", skill: "lost", skillName: "lost" },
  ]);
});

test("a tree with no bought rank is kept as it is, and the character is not changed", () => {
  const before = character(20, { cheap: 0 });
  const snapshot = structuredClone(before);
  const kept = keptTrees(before, SOURCE);
  assert.deepEqual(kept.skills, { fishing: { practice: 20, ranks: {} } });
  assert.deepEqual(kept.emptied, []);
  assert.deepEqual(before, snapshot);
});

test("today's data keep a bought branch of today's tree within the points earned", () => {
  // Today's keenEye: one tier-1 branch of three costs of 1 each; practice 30 reaches the first threshold
  // of Zbieranie małych przedmiotów (30), so one point is earned and one rank costs one.
  const kept = keptTrees({
    id: 1,
    name: "Ola",
    skills: { smallItemGathering: { practice: 30, ranks: { keenEye: 1 } } },
  });
  assert.deepEqual(kept.skills.smallItemGathering, {
    practice: 30,
    ranks: { keenEye: 1 },
  });
  assert.deepEqual(kept.emptied, []);
});

test("today's data empty a tree whose rank costs more points than its practice earned", () => {
  // Practice 0 earns no point, so one rank of keenEye (cost 1) is more than the points earned.
  const kept = keptTrees({
    id: 1,
    name: "Ola",
    skills: { smallItemGathering: { practice: 0, ranks: { keenEye: 1 } } },
  });
  assert.deepEqual(kept.emptied, [
    {
      characterId: 1,
      characterName: "Ola",
      skill: "smallItemGathering",
      skillName: "Zbieranie małych przedmiotów",
    },
  ]);
});

/**
 * Trees of Ewa in a game from before the fight with announced moves. „Walka bronią jednoręczną” had eight
 * thresholds, the last two 1270 and 1760, and has six; „Kopanie” had six, the last two 170 and 260, and
 * has four. „Mocniejszy cios” costs 1 a rank and „Rzut bronią” 3; „Cięższy kop” costs 1 a rank and
 * „Podcięcie” 3 in its one rank, which was two ranks of 2 each.
 */
const TREES_OF_BEFORE = [
  {
    name: "seven points spent, where six are earned today",
    skill: "oneHandedCombat",
    tree: { practice: 1270, ranks: { strongerStrike: 4, weaponThrow: 1 } },
    emptied: "Walka bronią jednoręczną",
    points: 6,
  },
  {
    name: "six points spent of the eight earned before",
    skill: "oneHandedCombat",
    tree: { practice: 1760, ranks: { strongerStrike: 3, weaponThrow: 1 } },
    points: 0,
  },
  {
    name: "„Cięższy kop” and „Podcięcie”, five points today where four are earned",
    skill: "kicking",
    tree: { practice: 260, ranks: { heavierKick: 2, legSweep: 1 } },
    emptied: "Kopanie",
    points: 4,
  },
  {
    name: "the second rank of „Podcięcie”",
    skill: "kicking",
    tree: { practice: 105, ranks: { legSweep: 2 } },
    emptied: "Kopanie",
    points: 4,
  },
  {
    name: "a removed branch",
    skill: "kicking",
    tree: { practice: 170, ranks: { pawKick: 1 } },
    emptied: "Kopanie",
    points: 4,
  },
  {
    name: "„Cięższy kop” within the points of today",
    skill: "kicking",
    tree: { practice: 260, ranks: { heavierKick: 2 } },
    points: 2,
  },
  {
    // Ranks 1 to 8 cost 1, 1, 1, 1, 1, 2, 2 and 3, so 12 of the 15 points of the fifteen thresholds.
    name: "every rank of „Mocne plecy”",
    skill: "smallItemGathering",
    tree: { practice: 7800, ranks: { strongBack: 8 } },
    points: 3,
  },
];

for (const older of [DOCUMENT_OF_44, DOCUMENT_OF_45, DOCUMENT_OF_46])
  test(`a character of version ${older.version} keeps its practice above the levels of today, and a tree whose ranks no longer fit comes back empty with every point and named`, () => {
    // invariant: saved-game-reader
    // decision: D-545 "The tree of a skill of a carried character (D-206) comes back empty, its points given back, only where today's data no longer allow every rank the character bought in it: a bought branch is not in the data or belongs to another skill, holds more ranks than the data give it, or belongs to a tier the character's practice does not reach, or all the ranks bought in the tree cost more points than that practice has earned."
    for (const { name, skill, tree, emptied, points } of TREES_OF_BEFORE) {
      const document = structuredClone(older);
      const ewa = document.game.team.characters[2];
      assert.equal(ewa.name, "Ewa", "precondition");
      ewa.skills[skill] = structuredClone(tree);
      const { state, report } = carriedSave(document, 1_760_000_100_000);
      const { skills } = state.team.characters[2];
      const kept = emptied ? { ...tree, ranks: {} } : tree;
      assert.deepEqual(skills[skill], kept, name);
      assert.equal(skillProgress(skills, skill).points, points, name);
      assert.deepEqual(
        report.emptiedTrees
          .filter(({ characterName }) => characterName === "Ewa")
          .map(({ skillName }) => skillName),
        emptied ? [emptied] : [],
        name,
      );
    }
  });
