// The words and the lists of the screen Wiedza (D-416): the counters in the form their number takes,
// the things of the Understanding in the order of discovery with the campfire among the items,
// and the known skill trees in the order of the data with their branches and the price of each rank.
// Every expected value is written out here from the data the cases name, not computed by the code.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  branchesCounter,
  entryTab,
  knownTabs,
  knownTrees,
  stepsCounter,
  treesCounter,
} from "../../dist/browser/view/knowledge-lines.js";

/** An Understanding of the lists given, the others empty. */
const understanding = (lists = {}) => ({
  trees: [],
  actions: [],
  conditions: [],
  items: [],
  creatures: [],
  ...lists,
});

/** The counts the game state holds, all zero where the lists are not given (D-531). */
const seen = (counts = {}) => ({
  trees: 0,
  actions: 0,
  conditions: 0,
  items: 0,
  creatures: 0,
  ...counts,
});

// Catches the form of a count taken by the last digit alone: 12 to 14 take the genitive plural, as
// 5 does, and 22 takes the plural of 2; 1 and 21 differ, since only 1 takes the singular.
test("a counter takes the singular after 1, the few form after 2 to 4 and 22 to 24, and the many form after the rest, 12 to 14 and 21 included", () => {
  // decision: D-416 "The counters of the screen decline by the number, as in loop"
  const cases = [
    [0, "0 drzew", "0 gałęzi", "0 stopni"],
    [1, "1 drzewo", "1 gałąź", "1 stopień"],
    [2, "2 drzewa", "2 gałęzie", "2 stopnie"],
    [3, "3 drzewa", "3 gałęzie", "3 stopnie"],
    [4, "4 drzewa", "4 gałęzie", "4 stopnie"],
    [5, "5 drzew", "5 gałęzi", "5 stopni"],
    [8, "8 drzew", "8 gałęzi", "8 stopni"],
    [12, "12 drzew", "12 gałęzi", "12 stopni"],
    [13, "13 drzew", "13 gałęzi", "13 stopni"],
    [14, "14 drzew", "14 gałęzi", "14 stopni"],
    [21, "21 drzew", "21 gałęzi", "21 stopni"],
    [22, "22 drzewa", "22 gałęzie", "22 stopnie"],
  ];
  for (const [count, trees, branches, steps] of cases) {
    assert.equal(treesCounter(count), trees, `trees ${count}`);
    assert.equal(branchesCounter(count), branches, `branches ${count}`);
    assert.equal(stepsCounter(count), steps, `steps ${count}`);
  }
});

// Catches trees in the order of discovery and not of the data, a tree the player does not know, and a
// branch of another tree; the prices of the ranks written in turn, a one-rank branch with one price.
test("the known trees stand in the order of the data, each with its branches, their ranks and the price of each rank", () => {
  // decision: D-416 "The tab „Umiejętności” holds the trees the player knows in the order of the data"
  const trees = knownTrees(
    understanding({ trees: ["kicking", "smallItemGathering", "exploration"] }),
  );
  assert.deepEqual(
    trees.map((tree) => [tree.name, tree.branches]),
    [
      ["Eksploracja", "4 gałęzie"],
      ["Zbieranie małych przedmiotów", "5 gałęzi"],
      ["Kopanie", "2 gałęzie"],
    ],
  );
  assert.deepEqual(
    trees[1].branchList.map((branch) => [
      branch.name,
      branch.steps,
      branch.description,
      branch.costs,
    ]),
    [
      [
        "Wprawne oko",
        "3 stopnie",
        "Większa szansa zebrania przedmiotu",
        "1 · 1 · 1 pkt",
      ],
      [
        "Pełna garść",
        "1 stopień",
        "Więcej sztuk przy udanym zbieraniu",
        "3 pkt",
      ],
      [
        "Obchód",
        "1 stopień",
        "Zbiera do 12 sztuk bez losowania przez 40 minut",
        "3 pkt",
      ],
      [
        "Mocne plecy",
        "8 stopni",
        "Więcej miejsca w plecaku, a nosidło dodaje swoje osobno",
        "1 · 1 · 1 · 1 · 1 · 2 · 2 · 3 pkt",
      ],
      ["Zwinne palce", "2 stopnie", "Krótsze zbieranie", "1 · 1 pkt"],
    ],
  );
  assert.deepEqual(
    trees[0].branchList.map((branch) => [branch.name, branch.costs]),
    [
      ["Wprawny krok", "1 · 1 · 1 pkt"],
      ["Długi krok", "1 · 2 pkt"],
      ["Zwiad", "3 pkt"],
      ["Czujny krok", "1 pkt"],
    ],
  );
  assert.deepEqual(knownTrees(understanding()), []);
});

/** The line of steps of the branch `id` of the known tree `tree`. */
const stepsOf = (tree, id) =>
  knownTrees(understanding({ trees: [tree] }))[0].branchList.find(
    (branch) => branch.id === id,
  ).values;

// Catches a number with the computer's rounding or a decimal point („0,15”), a step left out or one too many,
// the prices in another order than the steps, a numeral that does not count the steps, and a line of
// numbers for a branch whose data give none.
test("a branch with a number gives its value with no step bought and each step in turn with its value and price, and a branch without one gives none", () => {
  // decision: D-416 "An open tree shows each branch with its name, „{n} stopni”, its description from the data and the prices of all its steps in turn, and under the description"
  // decision: D-416 "A branch whose data give no number"
  // Wprawne oko: 70 % and +5 a step, prices 1 · 1 · 1.
  assert.deepEqual(stepsOf("smallItemGathering", "keenEye"), {
    without: "70 %",
    steps: [
      { numeral: "I", value: "75 %", price: "1 pkt" },
      { numeral: "II", value: "80 %", price: "1 pkt" },
      { numeral: "III", value: "85 %", price: "1 pkt" },
    ],
  });
  // decision: D-199 "„Długi krok”, „Wprawny krok”, „Mocniejszy cios” and „Dłuższa otulina” preview the change alone, as „teraz 0 obrażeń więcej → po kupnie 2 obrażenia więcej”, since the final number depends on the map, the weapon or another branch."
  // Długi krok: 2 min off a step for each rank, prices 1 · 2.
  assert.deepEqual(stepsOf("exploration", "longStep"), {
    without: "0 min skrócenia",
    steps: [
      { numeral: "I", value: "2 min skrócenia", price: "1 pkt" },
      { numeral: "II", value: "4 min skrócenia", price: "2 pkt" },
    ],
  });
  // Wprawny krok: 3 min off the exploring for each rank.
  assert.deepEqual(stepsOf("exploration", "practicedStep"), {
    without: "0 min skrócenia",
    steps: [
      { numeral: "I", value: "3 min skrócenia", price: "1 pkt" },
      { numeral: "II", value: "6 min skrócenia", price: "1 pkt" },
      { numeral: "III", value: "9 min skrócenia", price: "1 pkt" },
    ],
  });
  // Mocniejszy cios: 2 damage more for each rank, four steps at 1 each.
  assert.deepEqual(stepsOf("oneHandedCombat", "strongerStrike"), {
    without: "0 obrażeń więcej",
    steps: [
      { numeral: "I", value: "2 obrażenia więcej", price: "1 pkt" },
      { numeral: "II", value: "4 obrażenia więcej", price: "1 pkt" },
      { numeral: "III", value: "6 obrażeń więcej", price: "1 pkt" },
      { numeral: "IV", value: "8 obrażeń więcej", price: "1 pkt" },
    ],
  });
  // Dłuższa otulina: 20 min more for each rank; Wiedza knows no character, so „Druga skóra” changes
  // nothing here.
  assert.deepEqual(stepsOf("wrapSpell", "longerWrap"), {
    without: "0 min dłużej",
    steps: [
      { numeral: "I", value: "20 min dłużej", price: "1 pkt" },
      { numeral: "II", value: "40 min dłużej", price: "1 pkt" },
    ],
  });
  // Cięższy kop: 3 and +1 a step, so the unit takes the few form at 3 and 4 and the many form at 5.
  // decision: D-416 "The unit of each value of the steps of a branch declines by that value as on the screen Postać (D-199)."
  assert.deepEqual(stepsOf("kicking", "heavierKick"), {
    without: "3 obrażenia",
    steps: [
      { numeral: "I", value: "4 obrażenia", price: "1 pkt" },
      { numeral: "II", value: "5 obrażeń", price: "1 pkt" },
    ],
  });
  // decision: D-498 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Podcięcie” has one rank for 3 points, with which a creature that was preparing a defence at the announcement and was hit by „Kopnij” still deals the blow it announced and loses the next round, with no attack and no defence, while without it „Kopnij” throws nothing over;"
  assert.deepEqual(stepsOf("kicking", "legSweep"), {
    without: "1 tura",
    steps: [{ numeral: "I", value: "2 tury", price: "3 pkt" }],
  });
  // Szybkie gojenie: 0.05 and +0.05 a step, prices 2 · 3.
  assert.deepEqual(stepsOf("tending", "quickHealing"), {
    without: "0,05 zdrowia na minutę",
    steps: [
      { numeral: "I", value: "0,1 zdrowia na minutę", price: "2 pkt" },
      { numeral: "II", value: "0,15 zdrowia na minutę", price: "3 pkt" },
    ],
  });
  for (const [tree, id] of [
    ["smallItemGathering", "patrol"],
    ["flameSpell", "cleanFlame"],
    ["exploration", "scout"],
    ["tending", "pressure"],
    ["weaponCrafting", "repair"],
  ])
    assert.equal(stepsOf(tree, id), null, `${id} has no line of steps`);
});

// Catches a branch of a higher tier with no word of its level, a branch of the first tier given one,
// a level taken from the character instead of the tier of the data, and a level off by one.
test("a branch of a tier above the first gives its level as „od poziomu {n}”, and a branch of the first tier gives none", () => {
  // decision: D-416 "A branch of a tier above the first (D-496) also gives „od poziomu {n}”, the level of its tier from the game's data and not of the character."
  const tiersOf = (tree) =>
    knownTrees(understanding({ trees: [tree] }))[0].branchList.map((branch) => [
      branch.name,
      branch.tier,
    ]);
  assert.deepEqual(tiersOf("exploration"), [
    ["Wprawny krok", null],
    ["Długi krok", "od poziomu 2"],
    ["Zwiad", "od poziomu 5"],
    ["Czujny krok", "od poziomu 7"],
  ]);
  assert.deepEqual(tiersOf("smallItemGathering"), [
    ["Wprawne oko", null],
    ["Pełna garść", "od poziomu 4"],
    ["Obchód", "od poziomu 4"],
    ["Mocne plecy", "od poziomu 5"],
    ["Zwinne palce", "od poziomu 6"],
  ]);
  // decision: D-496 "Each branch stands in the tier of the level of its character skill given after its name:"
  assert.deepEqual(tiersOf("dodging"), [
    ["Kontra", null],
    ["Czujność", "od poziomu 4"],
  ]);
});

// Catches a line of steps of „Szybki posiłek” that gives a bare number of minutes where the screen Postać
// writes „do ” before it, and „do” before the value with no step bought.
test("the line of steps of „Szybki posiłek” reads „do ” before the value of each step and „0 min skrócenia” with no step bought", () => {
  // decision: D-416 "The steps of „Szybki posiłek” and „Wprawne krzesanie” write „do ” before each value above 0, as the screen Postać does (D-199)."
  assert.deepEqual(stepsOf("eating", "quickMeal"), {
    without: "0 min skrócenia",
    steps: [
      { numeral: "I", value: "do 1 min skrócenia", price: "1 pkt" },
      { numeral: "II", value: "do 2 min skrócenia", price: "1 pkt" },
      { numeral: "III", value: "do 3 min skrócenia", price: "1 pkt" },
    ],
  });
});

// Catches tabs in another order than the bar, a tab with nothing to show standing, a counter that is
// not the number of the tab's things, and a tree counter that does not decline.
test("the tabs stand in the order of the bar, a tab with nothing to show is left out, and each counter is its number of things, the trees declined", () => {
  // decision: D-416 "The screen Wiedza shows the actions, items and creatures in the Understanding and the skill trees to read"
  // decision: D-416 "Under the name of each tab stands its counter, the number of its things or „{n} drzew”"
  const tabs = knownTabs(
    understanding({
      trees: ["kicking"],
      actions: ["wander", "explore"],
      items: ["stick"],
      creatures: ["wolf"],
    }),
    seen(),
  );
  assert.deepEqual(
    tabs.map(({ kind, name, counter }) => [kind, name, counter]),
    [
      ["actions", "Czynności", "2"],
      ["items", "Przedmioty", "1"],
      ["creatures", "Stworzenia", "1"],
      ["trees", "Umiejętności", "1 drzewo"],
    ],
  );
  // The campfire is one of the items, so it counts in the tab of items.
  assert.deepEqual(
    knownTabs(
      understanding({
        items: ["stick", "campfire", "berry"],
        trees: ["kicking", "exploration"],
      }),
      seen(),
    ).map(({ kind, counter }) => [kind, counter]),
    [
      ["items", "3"],
      ["trees", "2 drzewa"],
    ],
  );
  assert.deepEqual(
    knownTabs(understanding({ conditions: ["always"] }), seen()),
    [],
  );
});

// Catches a thing new by its place among the things of the screen and not of its list, a campfire
// left out of the newness of the items, and a count of one kind read for another.
test("a thing is new where its place in its list lies beyond the count held for its kind, the campfire among the items", () => {
  // decision: D-531 "A discovery adds a thing after the last thing of its kind in the Understanding, and nothing else changes the order of the things of a kind there"
  // decision: D-531 "Through the whole visit the screen shows as new each thing that lies beyond the counts the game state held before that entering"
  const [actions, items, creatures] = knownTabs(
    understanding({
      actions: ["wander", "explore"],
      items: ["stick", "campfire", "berry"],
      creatures: ["wolf"],
    }),
    seen({ actions: 1, items: 1, creatures: 0 }),
  );
  assert.deepEqual(
    actions.things.map(({ key, isNew }) => [key, isNew]),
    [
      ["wander", false],
      ["explore", true],
    ],
  );
  assert.deepEqual(
    items.things.map(({ key, isNew }) => [key, isNew]),
    [
      ["stick", false],
      ["campfire", true],
      ["berry", true],
    ],
  );
  assert.deepEqual(
    creatures.things.map(({ key, isNew }) => [key, isNew]),
    [["wolf", true]],
  );
  assert.deepEqual(
    [actions.hasNew, items.hasNew, creatures.hasNew],
    [true, true, true],
  );
});

// Catches a tree new by its place in the data's order and not in the Understanding, and a tab that
// holds a new tree left without its mark.
test("a tree is new where its place in the Understanding lies beyond the count, whatever order the screen shows the trees in", () => {
  // decision: D-531 "The game state holds, for each of five kinds of things the Understanding records"
  const tabs = knownTabs(
    understanding({ trees: ["kicking", "smallItemGathering", "exploration"] }),
    seen({ trees: 1 }),
  );
  assert.equal(tabs.length, 1);
  assert.equal(tabs[0].kind, "trees");
  assert.equal(tabs[0].hasNew, true);
  // The trees stand in the order of the data: Eksploracja, Zbieranie małych przedmiotów, Kopanie.
  assert.deepEqual(
    tabs[0].trees.map(({ name, isNew }) => [name, isNew]),
    [
      ["Eksploracja", true],
      ["Zbieranie małych przedmiotów", true],
      ["Kopanie", false],
    ],
  );
});

// Catches the tab opened where nothing new waits, a tab taken out of the bar's order, and the tab of
// trees taken ahead of the others.
test("the tab that stands at an entering is the first in the bar's order where something new waits, else Czynności", () => {
  // decision: D-534 "At each entering of the screen the tab that stands is the first, in the order of the bar of tabs, in which something new waits, and „Czynności” where nothing new waits."
  const held = understanding({
    actions: ["wander", "explore"],
    items: ["stick"],
    creatures: ["wolf"],
    trees: ["kicking"],
  });
  assert.equal(
    entryTab(
      knownTabs(held, seen({ actions: 2, items: 1, creatures: 1, trees: 1 })),
    ),
    "actions",
  );
  assert.equal(
    entryTab(
      knownTabs(held, seen({ actions: 2, items: 1, creatures: 1, trees: 0 })),
    ),
    "trees",
  );
  assert.equal(
    entryTab(
      knownTabs(held, seen({ actions: 2, items: 0, creatures: 1, trees: 0 })),
    ),
    "items",
  );
  assert.equal(
    entryTab(
      knownTabs(held, seen({ actions: 2, items: 1, creatures: 0, trees: 0 })),
    ),
    "creatures",
  );
  assert.equal(
    entryTab(
      knownTabs(held, seen({ actions: 1, items: 0, creatures: 0, trees: 0 })),
    ),
    "actions",
  );
  assert.equal(entryTab([]), "actions");
});

// Catches the flint and the flint's two actions left out of the mark of new things, which a new thing gets
// from its place beyond the count, as the campfire does, with no kind of its own.
test("the flint and the two actions of the flint are new where they lie beyond the count, as every new thing is", () => {
  // decision: D-531 "A discovery adds a thing after the last thing of its kind in the Understanding, and nothing else changes the order of the things of a kind there"
  // decision: D-531 "Through the whole visit the screen shows as new each thing that lies beyond the counts the game state held before that entering"
  const [actions, items] = knownTabs(
    understanding({
      actions: ["wander", "explore", "flintCampfire", "flintItem"],
      items: ["stick", "campfire", "flint"],
    }),
    seen({ actions: 2, items: 2 }),
  );
  assert.deepEqual(
    actions.things.map(({ key, isNew }) => [key, isNew]),
    [
      ["wander", false],
      ["explore", false],
      ["flintCampfire", true],
      ["flintItem", true],
    ],
  );
  assert.deepEqual(
    items.things.map(({ key, isNew }) => [key, isNew]),
    [
      ["stick", false],
      ["campfire", false],
      ["flint", true],
    ],
  );
});
