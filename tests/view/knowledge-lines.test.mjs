// The words and the lists of the screen Wiedza (D-416): the counters in the form their number takes,
// the three groups of the Understanding in the order of discovery with the campfire among the items,
// and the known skill trees in the order of the data with their branches and the price of each rank.
// Every expected value is written out here from the data the cases name, not computed by the code.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  branchesCounter,
  knownGroups,
  knownThingCount,
  knownTrees,
  stepsCounter,
  thingsCounter,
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

// Catches the form of a count taken by the last digit alone: 12 to 14 take the genitive plural, as
// 5 does, and 22 takes the plural of 2; 1 and 21 differ, since only 1 takes the singular.
test("a counter takes the singular after 1, the few form after 2 to 4 and 22 to 24, and the many form after the rest, 12 to 14 and 21 included", () => {
  // decision: D-416 "The counters of the screen decline by the number, as in loop"
  const cases = [
    [0, "0 poznanych rzeczy", "0 drzew", "0 gałęzi", "0 stopni"],
    [1, "1 poznana rzecz", "1 drzewo", "1 gałąź", "1 stopień"],
    [2, "2 poznane rzeczy", "2 drzewa", "2 gałęzie", "2 stopnie"],
    [3, "3 poznane rzeczy", "3 drzewa", "3 gałęzie", "3 stopnie"],
    [4, "4 poznane rzeczy", "4 drzewa", "4 gałęzie", "4 stopnie"],
    [5, "5 poznanych rzeczy", "5 drzew", "5 gałęzi", "5 stopni"],
    [8, "8 poznanych rzeczy", "8 drzew", "8 gałęzi", "8 stopni"],
    [12, "12 poznanych rzeczy", "12 drzew", "12 gałęzi", "12 stopni"],
    [13, "13 poznanych rzeczy", "13 drzew", "13 gałęzi", "13 stopni"],
    [14, "14 poznanych rzeczy", "14 drzew", "14 gałęzi", "14 stopni"],
    [21, "21 poznanych rzeczy", "21 drzew", "21 gałęzi", "21 stopni"],
    [22, "22 poznane rzeczy", "22 drzewa", "22 gałęzie", "22 stopnie"],
  ];
  for (const [count, things, trees, branches, steps] of cases) {
    assert.equal(thingsCounter(count), things, `things ${count}`);
    assert.equal(treesCounter(count), trees, `trees ${count}`);
    assert.equal(branchesCounter(count), branches, `branches ${count}`);
    assert.equal(stepsCounter(count), steps, `steps ${count}`);
  }
});

// Catches a group that stands in the order of the data and not of the discovery, the campfire left
// out of the items or set apart, a condition counted among the things, and a group with no thing.
test("the groups list the actions, items and creatures in the order of discovery, the campfire among the items, and leave a group with no thing out", () => {
  // decision: D-416 "Its left area is as in the predecessor game, loop"
  const held = understanding({
    actions: ["wander", "explore"],
    conditions: ["always"],
    items: ["campfire", "stick"],
    creatures: ["wolf"],
  });
  // What each thing says under its name has cases of its own below; this one reads the lists.
  const listed = knownGroups(held).map(({ heading, things }) => ({
    heading,
    things: things.map(({ key, icon, name }) => ({ key, icon, name })),
  }));
  assert.deepEqual(listed, [
    {
      heading: "Czynności · 2",
      things: [
        { key: "wander", icon: "hiking", name: "Wędruj" },
        { key: "explore", icon: "binoculars", name: "Eksploruj" },
      ],
    },
    {
      heading: "Przedmioty · 2",
      things: [
        { key: "campfire", icon: "campfire", name: "ognisko" },
        { key: "stick", icon: "wood-stick", name: "patyk" },
      ],
    },
    {
      heading: "Stworzenia · 1",
      things: [{ key: "wolf", icon: "wolf-head", name: "wilk" }],
    },
  ]);
  assert.deepEqual(
    knownGroups(understanding({ items: ["berry"] })).map(
      (group) => group.heading,
    ),
    ["Przedmioty · 1"],
  );
  assert.deepEqual(knownGroups(understanding({ conditions: ["always"] })), []);
  assert.deepEqual(knownGroups(understanding()), []);
});

// Catches a count of the things that adds the conditions or the trees, or leaves a list out.
test("the number of things counts the actions, items and creatures, with no condition and no tree", () => {
  // decision: D-416 "The counter „{n} poznanych rzeczy” counts the actions, items and creatures together, with no condition and no tree"
  assert.equal(knownThingCount(understanding()), 0);
  assert.equal(
    knownThingCount(
      understanding({
        trees: ["exploration", "kicking"],
        conditions: ["always", "temperatureBelow"],
        actions: ["explore", "wander", "walkTo"],
        items: ["campfire", "stick"],
        creatures: ["wolf"],
      }),
    ),
    6,
  );
});

// Catches trees in the order of discovery and not of the data, a tree the player does not know, and a
// branch of another tree; the prices of the ranks written in turn, a one-rank branch with one price.
test("the known trees stand in the order of the data, each with its branches, their ranks and the price of each rank", () => {
  // decision: D-416 "Its right area has the heading „Umiejętności” with the counter „{n} drzew”, the trees the player knows in the order of the data"
  const trees = knownTrees(
    understanding({ trees: ["kicking", "smallItemGathering", "exploration"] }),
  );
  assert.deepEqual(
    trees.map((tree) => [tree.name, tree.branches]),
    [
      ["Eksploracja", "4 gałęzie"],
      ["Zbieranie małych przedmiotów", "4 gałęzie"],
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
      ["Zwinne palce", "2 stopnie", "Krótsze zbieranie", "1 · 1 pkt"],
    ],
  );
  assert.deepEqual(
    trees[0].branchList.map((branch) => [branch.name, branch.costs]),
    [
      ["Wprawny krok", "1 · 1 · 1 pkt"],
      ["Długi krok", "1 · 1 · 2 pkt"],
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

// Catches a step whose number leaves out the floor of the data („Długi krok” below one minute), a
// number with the computer's rounding or a decimal point („0,15”), a step left out or one too many,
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
  // Długi krok: 5 min and −2 a step, never below 1 min, prices 1 · 1 · 2.
  assert.deepEqual(stepsOf("exploration", "longStep"), {
    without: "5 min",
    steps: [
      { numeral: "I", value: "3 min", price: "1 pkt" },
      { numeral: "II", value: "1 min", price: "1 pkt" },
      { numeral: "III", value: "1 min", price: "2 pkt" },
    ],
  });
  // Mocniejszy cios: 6 and +2 a step, four steps at 1 each.
  assert.deepEqual(stepsOf("oneHandedCombat", "strongerStrike"), {
    without: "6 obrażeń",
    steps: [
      { numeral: "I", value: "8 obrażeń", price: "1 pkt" },
      { numeral: "II", value: "10 obrażeń", price: "1 pkt" },
      { numeral: "III", value: "12 obrażeń", price: "1 pkt" },
      { numeral: "IV", value: "14 obrażeń", price: "1 pkt" },
    ],
  });
  // Cięższy kop: 3 and +1 a step, so the unit takes the few form at 3 and 4 and the many form at 5.
  // decision: D-416 "The unit of each value of the line of steps declines by that value as on the screen Postać (D-199)."
  assert.deepEqual(stepsOf("kicking", "heavierKick"), {
    without: "3 obrażenia",
    steps: [
      { numeral: "I", value: "4 obrażenia", price: "1 pkt" },
      { numeral: "II", value: "5 obrażeń", price: "1 pkt" },
    ],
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
    ["Zwinne palce", "od poziomu 6"],
  ]);
});

// Catches a line of steps of „Szybki posiłek” that gives a bare number of minutes where the screen Postać
// writes „do ” before it, and „do” before the value with no step bought.
test("the line of steps of „Szybki posiłek” reads „do ” before the value of each step and „0 min skrócenia” with no step bought", () => {
  // decision: D-416 "The line of steps of „Szybki posiłek” writes „do ” before each value above 0, as the screen Postać does (D-199)."
  assert.deepEqual(stepsOf("eating", "quickMeal"), {
    without: "0 min skrócenia",
    steps: [
      { numeral: "I", value: "do 1 min skrócenia", price: "1 pkt" },
      { numeral: "II", value: "do 2 min skrócenia", price: "1 pkt" },
      { numeral: "III", value: "do 3 min skrócenia", price: "1 pkt" },
    ],
  });
});
