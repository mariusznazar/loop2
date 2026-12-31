// The spell trees of the mage on the screen Postać (D-199) and in the screen Wiedza (D-416): the
// rows of the trees, the words, values and prices of their branches, and the line of steps of each
// numeric branch. Every expected value is written out here from the decisions and the task's text,
// not computed by the code under test.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import {
  branchCard,
  treeRow,
} from "../../dist/browser/view/character-skills.js";
import { branchWords } from "./branch-words.mjs";
import { knownTrees } from "../../dist/browser/view/knowledge-lines.js";

/** A character of a new game holding the practice and ranks of one skill alone. */
const skilled = (skill, practice = 0, ranks = {}) => ({
  ...createCharacter(newGame(), "Ala").state.team.characters[0],
  skills: { [skill]: { practice, ranks } },
});

/** An Understanding holding the trees given, the others empty. */
const understanding = (trees) => ({
  trees,
  actions: [],
  conditions: [],
  items: [],
  creatures: [],
});

// Catches a spell tree missing from the screen Postać, a first threshold read from anywhere but the
// data, and a row that shows points or a waiting mark at practice 0.
test("each of the five spell trees from „Otulina” to „Odnowa” stands on the screen Postać as a row at level 1 with its first threshold", () => {
  // decision: D-199 "Each known tree stands as a row in columns: its name, „poziom {p}”, a bar of its practice up to its next threshold with „{wprawa} / {próg}”"
  // decision: D-495 "The twenty-two character skills give a level and a point at each of these amounts of practice"
  assert.deepEqual(treeRow(skilled("wrapSpell"), "wrapSpell", {}), {
    name: "Rzucanie czaru Otulina",
    level: "poziom 1",
    share: 0,
    amount: "0 / 5",
    points: null,
    waiting: null,
  });
  assert.deepEqual(treeRow(skilled("sparkSpell"), "sparkSpell", {}), {
    name: "Rzucanie czaru Iskra",
    level: "poziom 1",
    share: 0,
    amount: "0 / 10",
    points: null,
    waiting: null,
  });
  assert.deepEqual(treeRow(skilled("gustSpell"), "gustSpell", {}), {
    name: "Rzucanie czaru Podmuch",
    level: "poziom 1",
    share: 0,
    amount: "0 / 5",
    points: null,
    waiting: null,
  });
  assert.deepEqual(treeRow(skilled("senseSpell"), "senseSpell", {}), {
    name: "Rzucanie czaru Wyczucie",
    level: "poziom 1",
    share: 0,
    amount: "0 / 10",
    points: null,
    waiting: null,
  });
  assert.deepEqual(treeRow(skilled("renewSpell"), "renewSpell", {}), {
    name: "Rzucanie czaru Odnowa",
    level: "poziom 1",
    share: 0,
    amount: "0 / 5",
    points: null,
    waiting: null,
  });
});

// Catches a level or a point counted from the practice alone rather than from the thresholds the data
// name, and a bar that is not full, or still shows a next threshold, after the last one.
test("a spell tree's row counts one level and one point for each threshold reached, and after the last threshold a full bar with „najwyższy”", () => {
  // decision: D-199 "Each known tree stands as a row in columns: its name, „poziom {p}”, a bar of its practice up to its next threshold with „{wprawa} / {próg}”, or after its last threshold a full bar with „najwyższy”"
  // decision: D-495 "The twenty-two character skills give a level and a point at each of these amounts of practice"
  // 15 practice of Podmuch reaches the thresholds 5 and 15: level 3 and two points, and 15 of the 30 the next asks.
  assert.deepEqual(treeRow(skilled("gustSpell", 15), "gustSpell", {}), {
    name: "Rzucanie czaru Podmuch",
    level: "poziom 3",
    share: 0.5,
    amount: "15 / 30",
    points: "2 pkt",
    waiting: null,
  });
  // 35 practice of Otulina reaches the third of its six thresholds: level 4, three points, and 35 of
  // the 80 the next threshold asks.
  assert.deepEqual(treeRow(skilled("wrapSpell", 35), "wrapSpell", {}), {
    name: "Rzucanie czaru Otulina",
    level: "poziom 4",
    share: 0.4375,
    amount: "35 / 80",
    points: "3 pkt",
    waiting: null,
  });
});

// Catches a waiting mark counted from the practice alone, as if the tree stood at zero, and one shown
// for a practice that brings the tree no new threshold.
test("„+{n} pkt czeka w pętli” stands on a spell tree where its practice waiting in the earning loop reaches a threshold, and nowhere else", () => {
  // decision: D-199 "Each known tree stands as a row in columns: its name, „poziom {p}”, a bar of its practice up to its next threshold with „{wprawa} / {próg}”, or after its last threshold a full bar with „najwyższy”, and „{k} pkt” only where it has points to spend; right after the name, in the role `text`, stands „+{n} pkt czeka w pętli”"
  // 5 practice waiting in Odnowa at 0 reaches its first threshold, 5: one new point.
  assert.equal(
    treeRow(skilled("renewSpell"), "renewSpell", { renewSpell: 5 }).waiting,
    "+1 pkt czeka w pętli",
  );
  // 4 practice waiting in Odnowa at 0 reaches no threshold.
  assert.equal(
    treeRow(skilled("renewSpell"), "renewSpell", { renewSpell: 4 }).waiting,
    null,
  );
});

// Catches a numeric branch whose unit, value or price differs from the data of D-379 and Q8 at any
// rank, a before-and-after value beside a fully bought branch, and the price of a branch without a
// number shown with a before-and-after value it does not have.
test("the numeric branches of the spell trees read their name, rank, description, value before and after the purchase, and price at each rank", () => {
  // decision: D-199 "A numerical branch gives „teraz {wartość} → po kupnie {wartość}” and, on a line of its own, its price „cena {cena}”, while a branch whose data give no number gives the price and omits numerical before-and-after values"
  // decision: D-199 "A fully bought branch keeps its present value if numerical and omits the next value and price"
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Wprawne oko” +5 percentage points of the chance of a gathering, prices 1, 1, 1; „Pełna garść” 2 pieces in place of 1 from a successful gathering, price 3; „Obchód” 40 minutes and 12 pieces, price 3; „Oszczędne dorzucanie” +5 minutes of burning from a piece fed to a campfire, prices 1, 1, 2; „Zgrabna konstrukcja” −5 minutes of making a campfire, prices 1, 2, 2; „Szybka ręka” −1 minute of „Zapal — ognisko” and of every „Zapal — {rzecz}”, prices 1, 1, 1; „Czysty płomień”, price 3; „Wprawny krok” −3 minutes of exploring, prices 1, 1, 1; „Długi krok” −2 minutes of each step between tiles, prices 1, 2; „Zwiad”, price 3; „Mocniejszy cios” +2 damage of a blow with any weapon, prices 1, 1, 1, 1; „Cięższy kop” +1 damage of a kick, prices 1, 1; „Szybki posiłek” −1 minute of „Zjedz” with every food, prices 1, 1, 1; „Dłuższa otulina” +20 minutes of Otulina, prices 1, 1; „Tańsza otulina” −5 nature energy of „Otul”, prices 1, 1; „Mocniejsza iskra” +2 damage of „Iskra”, prices 1, 1, 1; „Dalsze wyczucie” +1 step of the radius, prices 1, 2; „Szersze wyczucie” +1 tile revealed at once, prices 1, 2; „Głębsza odnowa” +2 blows given back, prices 1, 1, 1; „Druga skóra”, „Rozbłysk” and „Zawierucha”, price 3 each. These numbers stand in the data of the character skills (D-18)."
  // decision: D-144 "„Iskra” deals 12 damage, 2 more for each bought rank of „Mocniejsza iskra”"
  assert.equal(
    branchWords(skilled("wrapSpell"), "longerWrap"),
    "Dłuższa otulina 0/2 — Otulina trwa dłużej niż zwykłe 60 min · teraz 0 min dłużej → po kupnie 20 min dłużej · cena 1",
  );
  assert.equal(
    branchWords(skilled("wrapSpell", 0, { longerWrap: 1 }), "longerWrap"),
    "Dłuższa otulina 1/2 — Otulina trwa dłużej niż zwykłe 60 min · teraz 20 min dłużej → po kupnie 40 min dłużej · cena 1",
  );
  assert.equal(
    branchWords(skilled("wrapSpell", 0, { longerWrap: 2 }), "longerWrap"),
    "Dłuższa otulina 2/2 — Otulina trwa dłużej niż zwykłe 60 min · teraz 40 min dłużej",
  );
  assert.equal(
    branchWords(skilled("wrapSpell"), "cheaperWrap"),
    "Tańsza otulina 0/2 — Otul kosztuje mniej energii natury · teraz 25 energii natury → po kupnie 20 energii natury · cena 1",
  );
  assert.equal(
    branchWords(skilled("wrapSpell", 0, { cheaperWrap: 1 }), "cheaperWrap"),
    "Tańsza otulina 1/2 — Otul kosztuje mniej energii natury · teraz 20 energii natury → po kupnie 15 energii natury · cena 1",
  );
  assert.equal(
    branchWords(skilled("wrapSpell", 0, { cheaperWrap: 2 }), "cheaperWrap"),
    "Tańsza otulina 2/2 — Otul kosztuje mniej energii natury · teraz 15 energii natury",
  );
  assert.equal(
    branchWords(skilled("sparkSpell"), "strongerSpark"),
    "Mocniejsza iskra 0/3 — Większe obrażenia Iskrą · teraz 12 obrażeń → po kupnie 14 obrażeń · cena 1",
  );
  assert.equal(
    branchWords(
      skilled("sparkSpell", 0, { strongerSpark: 1 }),
      "strongerSpark",
    ),
    "Mocniejsza iskra 1/3 — Większe obrażenia Iskrą · teraz 14 obrażeń → po kupnie 16 obrażeń · cena 1",
  );
  assert.equal(
    branchWords(
      skilled("sparkSpell", 0, { strongerSpark: 2 }),
      "strongerSpark",
    ),
    "Mocniejsza iskra 2/3 — Większe obrażenia Iskrą · teraz 16 obrażeń → po kupnie 18 obrażeń · cena 1",
  );
  assert.equal(
    branchWords(
      skilled("sparkSpell", 0, { strongerSpark: 3 }),
      "strongerSpark",
    ),
    "Mocniejsza iskra 3/3 — Większe obrażenia Iskrą · teraz 18 obrażeń",
  );
  assert.equal(
    branchWords(skilled("senseSpell"), "furtherSense"),
    "Dalsze wyczucie 0/2 — Wyczucie sięga dalej · teraz 2 kroki → po kupnie 3 kroki · cena 1",
  );
  assert.equal(
    branchWords(skilled("senseSpell", 0, { furtherSense: 1 }), "furtherSense"),
    "Dalsze wyczucie 1/2 — Wyczucie sięga dalej · teraz 3 kroki → po kupnie 4 kroki · cena 2",
  );
  assert.equal(
    branchWords(skilled("senseSpell", 0, { furtherSense: 2 }), "furtherSense"),
    "Dalsze wyczucie 2/2 — Wyczucie sięga dalej · teraz 4 kroki",
  );
  assert.equal(
    branchWords(skilled("senseSpell"), "widerSense"),
    "Szersze wyczucie 0/2 — Więcej pól odsłoniętych jednym Wyczuciem · teraz 1 szt. → po kupnie 2 szt. · cena 1",
  );
  assert.equal(
    branchWords(skilled("senseSpell", 0, { widerSense: 1 }), "widerSense"),
    "Szersze wyczucie 1/2 — Więcej pól odsłoniętych jednym Wyczuciem · teraz 2 szt. → po kupnie 3 szt. · cena 2",
  );
  assert.equal(
    branchWords(skilled("senseSpell", 0, { widerSense: 2 }), "widerSense"),
    "Szersze wyczucie 2/2 — Więcej pól odsłoniętych jednym Wyczuciem · teraz 3 szt.",
  );
  assert.equal(
    branchWords(skilled("renewSpell"), "deeperRenew"),
    "Głębsza odnowa 0/3 — Odnowa cofa więcej ciosów zużycia · teraz 4 ciosy → po kupnie 6 ciosów · cena 1",
  );
  assert.equal(
    branchWords(skilled("renewSpell", 0, { deeperRenew: 1 }), "deeperRenew"),
    "Głębsza odnowa 1/3 — Odnowa cofa więcej ciosów zużycia · teraz 6 ciosów → po kupnie 8 ciosów · cena 1",
  );
  assert.equal(
    branchWords(skilled("renewSpell", 0, { deeperRenew: 2 }), "deeperRenew"),
    "Głębsza odnowa 2/3 — Odnowa cofa więcej ciosów zużycia · teraz 8 ciosów → po kupnie 10 ciosów · cena 1",
  );
  assert.equal(
    branchWords(skilled("renewSpell", 0, { deeperRenew: 3 }), "deeperRenew"),
    "Głębsza odnowa 3/3 — Odnowa cofa więcej ciosów zużycia · teraz 10 ciosów",
  );
});

// Catches a branch without a number that shows a before-and-after value it does not have, a missing
// price, and a description other than the one the task gives for the screens.
test("the branches with no number of the spell trees give their description and price alone, with no before-and-after value", () => {
  // decision: D-199 "A numerical branch gives „teraz {wartość} → po kupnie {wartość}” and, on a line of its own, its price „cena {cena}”, while a branch whose data give no number gives the price and omits numerical before-and-after values."
  assert.equal(
    branchWords(skilled("wrapSpell"), "secondSkin"),
    "Druga skóra 0/1 — Otulina nie mija z czasem, pęka po 3 ciosach · cena 3",
  );
  assert.equal(
    branchWords(skilled("wrapSpell", 0, { secondSkin: 1 }), "secondSkin"),
    "Druga skóra 1/1 — Otulina nie mija z czasem, pęka po 3 ciosach",
  );
  assert.equal(
    branchWords(skilled("sparkSpell"), "firstBlow"),
    "Rozbłysk 0/1 — Iskra zabiera stworzeniu siły na obronę, jak kopnięcie · cena 3",
  );
  assert.equal(
    branchWords(skilled("gustSpell"), "galeOpening"),
    "Zawierucha 0/1 — Odbiera stworzeniu dwie następne tury, a starcie trwa · cena 3",
  );
});

// Catches the five trees listed out of the order of the data, a branch of another tree in a row, a
// line of steps given to a branch with no number, and a line of steps missing from a numeric branch
// or its values or prices written wrongly.
test("the five spell trees from „Otulina” to „Odnowa” stand in the screen Wiedza in the order of the data, each with its branches, and each numeric branch with its line of steps", () => {
  // decision: D-416 "An open tree shows each branch with its name, „{n} stopni”, its description from the data and the prices of all its steps in turn"
  // decision: D-416 "A branch whose data give no number shows its description and its prices with no steps as tiles."
  // decision: D-416 "An open tree shows each branch with its name, „{n} stopni”, its description from the data and the prices of all its steps in turn, and under the description, in both layouts, its steps as tiles: first the value with no step of the branch bought, then each step in turn with its price and the value it gives"
  // The trees are given in a different order than the data's, to show that the screen takes the data's.
  const trees = knownTrees(
    understanding([
      "renewSpell",
      "senseSpell",
      "gustSpell",
      "sparkSpell",
      "wrapSpell",
    ]),
  );
  assert.deepEqual(
    trees.map((tree) => [tree.name, tree.branches]),
    [
      ["Rzucanie czaru Otulina", "4 gałęzie"],
      ["Rzucanie czaru Iskra", "3 gałęzie"],
      ["Rzucanie czaru Podmuch", "3 gałęzie"],
      ["Rzucanie czaru Wyczucie", "4 gałęzie"],
      ["Rzucanie czaru Odnowa", "3 gałęzie"],
    ],
  );
  assert.deepEqual(
    trees.map((tree) =>
      tree.branchList.map((branch) => [
        branch.name,
        branch.steps,
        branch.costs,
        branch.values,
      ]),
    ),
    [
      [
        [
          "Dłuższa otulina",
          "2 stopnie",
          "1 · 1 pkt",
          {
            without: "0 min dłużej",
            steps: [
              { numeral: "I", value: "20 min dłużej", price: "1 pkt" },
              { numeral: "II", value: "40 min dłużej", price: "1 pkt" },
            ],
          },
        ],
        [
          "Tańsza otulina",
          "2 stopnie",
          "1 · 1 pkt",
          {
            without: "25 energii natury",
            steps: [
              { numeral: "I", value: "20 energii natury", price: "1 pkt" },
              { numeral: "II", value: "15 energii natury", price: "1 pkt" },
            ],
          },
        ],
        ["Druga skóra", "1 stopień", "3 pkt", null],
        [
          "Trwała otulina",
          "1 stopień",
          "2 pkt",
          {
            without: "0 min dłużej",
            steps: [{ numeral: "I", value: "30 min dłużej", price: "2 pkt" }],
          },
        ],
      ],
      [
        [
          "Mocniejsza iskra",
          "3 stopnie",
          "1 · 1 · 1 pkt",
          {
            without: "12 obrażeń",
            steps: [
              { numeral: "I", value: "14 obrażeń", price: "1 pkt" },
              { numeral: "II", value: "16 obrażeń", price: "1 pkt" },
              { numeral: "III", value: "18 obrażeń", price: "1 pkt" },
            ],
          },
        ],
        [
          "Tańsza iskra",
          "2 stopnie",
          "1 · 1 pkt",
          {
            without: "10 energii natury",
            steps: [
              { numeral: "I", value: "7 energii natury", price: "1 pkt" },
              { numeral: "II", value: "4 energii natury", price: "1 pkt" },
            ],
          },
        ],
        ["Rozbłysk", "1 stopień", "3 pkt", null],
      ],
      [
        [
          "Tańszy podmuch",
          "2 stopnie",
          "1 · 1 pkt",
          {
            without: "20 energii natury",
            steps: [
              { numeral: "I", value: "15 energii natury", price: "1 pkt" },
              { numeral: "II", value: "10 energii natury", price: "1 pkt" },
            ],
          },
        ],
        ["Zawierucha", "1 stopień", "3 pkt", null],
        [
          "Tańsza zawierucha",
          "2 stopnie",
          "1 · 2 pkt",
          {
            without: "30 energii natury",
            steps: [
              { numeral: "I", value: "25 energii natury", price: "1 pkt" },
              { numeral: "II", value: "20 energii natury", price: "2 pkt" },
            ],
          },
        ],
      ],
      [
        [
          "Dalsze wyczucie",
          "2 stopnie",
          "1 · 2 pkt",
          {
            without: "2 kroki",
            steps: [
              { numeral: "I", value: "3 kroki", price: "1 pkt" },
              { numeral: "II", value: "4 kroki", price: "2 pkt" },
            ],
          },
        ],
        [
          "Szersze wyczucie",
          "2 stopnie",
          "1 · 2 pkt",
          {
            without: "1 szt.",
            steps: [
              { numeral: "I", value: "2 szt.", price: "1 pkt" },
              { numeral: "II", value: "3 szt.", price: "2 pkt" },
            ],
          },
        ],
        ["Przywołanie", "1 stopień", "3 pkt", null],
        [
          "Tańsze wyczucie",
          "2 stopnie",
          "1 · 2 pkt",
          {
            without: "10 energii natury",
            steps: [
              { numeral: "I", value: "7 energii natury", price: "1 pkt" },
              { numeral: "II", value: "4 energii natury", price: "2 pkt" },
            ],
          },
        ],
      ],
      [
        [
          "Głębsza odnowa",
          "3 stopnie",
          "1 · 1 · 1 pkt",
          {
            without: "4 ciosy",
            steps: [
              { numeral: "I", value: "6 ciosów", price: "1 pkt" },
              { numeral: "II", value: "8 ciosów", price: "1 pkt" },
              { numeral: "III", value: "10 ciosów", price: "1 pkt" },
            ],
          },
        ],
        ["Wielka odnowa", "1 stopień", "3 pkt", null],
        [
          "Szybka odnowa",
          "2 stopnie",
          "2 · 3 pkt",
          {
            without: "10 min",
            steps: [
              { numeral: "I", value: "7 min", price: "2 pkt" },
              { numeral: "II", value: "4 min", price: "3 pkt" },
            ],
          },
        ],
      ],
    ],
  );
});

// Catches a tile of a spell branch with no number that shows a value, a price left out, a tier heading
// taken from the level instead of the data, and a full numeric tile that keeps a price.
test("the tiles of the spell trees give their dots, their tier heading and reach, and a full numeric tile its value alone", () => {
  // decision: D-199 "Within a tier the tiles stand side by side, as many as the area holds, and one under another in the phone layout, and a tile gives the branch's name, its ranks bought and not bought as dots, such as ●●○, its description from data, „teraz → po kupnie” at a numerical branch, its price, „Kup”, disabled also where points are insufficient, all ranks are bought or the game refuses a purchase (D-200), and „Cofnij”."
  // decision: D-199 "The branches of an open tree stand as tiles in tiers, one tier after another from the lowest, each under the heading „od poziomu {n}” with the level of the tier (D-496), and a tier that the character's level of the skill does not reach is greyed with that heading as its reason, the „Kup” of its branches disabled (D-494)."
  // decision: D-199 "A fully bought branch keeps its present value if numerical and omits the next value and price"
  // „Druga skóra” is tier 4 and the spell Otulina stands at level 1 with no practice, so it is not reached.
  assert.deepEqual(branchCard(skilled("wrapSpell"), "secondSkin"), {
    name: "Druga skóra",
    rank: 0,
    maxRank: 1,
    dots: "○",
    description: "Otulina nie mija z czasem, pęka po 3 ciosach",
    value: null,
    price: 3,
    tier: "od poziomu 4",
    tierReached: false,
  });
  // „Dłuższa otulina” is tier 1 and fully bought at two ranks: its value alone.
  assert.deepEqual(
    branchCard(skilled("wrapSpell", 0, { longerWrap: 2 }), "longerWrap"),
    {
      name: "Dłuższa otulina",
      rank: 2,
      maxRank: 2,
      dots: "●●",
      description: "Otulina trwa dłużej niż zwykłe 60 min",
      value: "teraz 40 min dłużej",
      price: null,
      tier: "od poziomu 1",
      tierReached: true,
    },
  );
});

// Catches a unit of turns in one form for every number, a number of a branch other than the task's, and
// a branch with no number that shows a value or a line of steps.
test("the branches of „Żar” and „Szron” read their values and prices on the screen Postać, the two with no number a price alone", () => {
  // decision: D-199 "A numerical branch gives „teraz {wartość} → po kupnie {wartość}” and, on a line of its own, its price „cena {cena}”, while a branch whose data give no number gives the price and omits numerical before-and-after values."
  const ember = skilled("emberSpell");
  const frost = skilled("frostSpell");
  assert.deepEqual(
    [
      branchWords(ember, "strongerEmber"),
      branchWords(ember, "longerEmber"),
      branchWords(ember, "emberFeeding"),
      branchWords(frost, "cheaperFrost"),
      branchWords(frost, "longerFrost"),
      branchWords(frost, "brittleIce"),
    ],
    [
      "Mocniejszy żar 0/2 — Żar parzy mocniej · teraz 3 obrażenia → po kupnie 4 obrażenia · cena 1",
      "Dłuższy żar 0/2 — Żar tli się dłużej · teraz 4 tury → po kupnie 5 tur · cena 1",
      "Podsycenie 0/1 — Iskra podsyca żar · cena 3",
      "Tańszy szron 0/2 — Szron kosztuje mniej energii natury · teraz 25 energii natury → po kupnie 20 energii natury · cena 1",
      "Dłuższy szron 0/2 — Szron odbiera stworzeniu więcej tur · teraz 1 tura → po kupnie 2 tury · cena 1",
      "Kruchy lód 0/1 — Iskra mocniej rani stworzenie, które traci tury · cena 3",
    ],
  );
});

test("the trees of „Żar” and „Szron” stand in the screen Wiedza with tiles of steps at their numeric branches alone", () => {
  // decision: D-416 "A branch whose data give no number shows its description and its prices with no steps as tiles."
  const trees = knownTrees(understanding(["frostSpell", "emberSpell"]));
  assert.deepEqual(
    trees.map((tree) => [
      tree.name,
      tree.branchList.map((branch) => [
        branch.name,
        branch.costs,
        branch.values?.steps.map((step) => step.value) ?? null,
      ]),
    ]),
    [
      [
        "Rzucanie czaru Żar",
        [
          ["Mocniejszy żar", "1 · 1 pkt", ["4 obrażenia", "5 obrażeń"]],
          ["Dłuższy żar", "1 · 2 pkt", ["5 tur", "6 tur"]],
          ["Podsycenie", "3 pkt", null],
        ],
      ],
      [
        "Rzucanie czaru Szron",
        [
          [
            "Tańszy szron",
            "1 · 1 pkt",
            ["20 energii natury", "15 energii natury"],
          ],
          ["Dłuższy szron", "1 · 2 pkt", ["2 tury", "3 tury"]],
          ["Kruchy lód", "3 pkt", null],
        ],
      ],
    ],
  );
});

// Catches the tree of enchanting standing before another tree on Wiedza, a branch of it missing or out
// of order, a number other than the data's at a tile of its steps, and tiles under a branch with no
// number.
test("the tree „Zaklinanie przedmiotów” stands last in the screen Wiedza with its five branches, the two with no number with no tiles of steps", () => {
  // decision: D-416 "The tab „Umiejętności” holds the trees the player knows in the order of the data"
  // decision: D-416 "A branch whose data give no number shows its description and its prices with no steps as tiles."
  const trees = knownTrees(understanding(["enchanting", "frostSpell"]));
  assert.deepEqual(
    trees.map((tree) => [tree.name, tree.branches]),
    [
      ["Rzucanie czaru Szron", "3 gałęzie"],
      ["Zaklinanie przedmiotów", "5 gałęzi"],
    ],
  );
  assert.deepEqual(
    trees[1].branchList.map((branch) => [
      branch.name,
      branch.costs,
      branch.values && [
        branch.values.without,
        ...branch.values.steps.map((step) => step.value),
      ],
    ]),
    [
      [
        "Mocniejszy płomyk",
        "1 · 1 pkt",
        ["4 obrażenia mniej", "5 obrażeń mniej", "6 obrażeń mniej"],
      ],
      ["Dłuższe ciepło", "1 pkt", ["60 min", "90 min"]],
      ["Żar w broni", "2 pkt", null],
      ["Szron w broni", "2 pkt", null],
      [
        "Tańsze zaklinanie",
        "1 · 1 pkt",
        ["40 energii natury", "35 energii natury", "30 energii natury"],
      ],
    ],
  );
});

// Catches a first threshold of the enchanting other than 1, a value or a price of its branches other
// than the data's, and a before-and-after value at a branch with no number.
test("the tree „Zaklinanie przedmiotów” reads its row on the screen Postać and its five branches, the two with no number a price alone", () => {
  // decision: D-495 "The twenty-two character skills give a level and a point at each of these amounts of practice"
  // decision: D-199 "A numerical branch gives „teraz {wartość} → po kupnie {wartość}” and, on a line of its own, its price „cena {cena}”, while a branch whose data give no number gives the price and omits numerical before-and-after values."
  const mage = skilled("enchanting");
  assert.deepEqual(treeRow(mage, "enchanting", {}), {
    name: "Zaklinanie przedmiotów",
    level: "poziom 1",
    share: 0,
    amount: "0 / 1",
    points: null,
    waiting: null,
  });
  assert.deepEqual(
    [
      branchWords(mage, "strongerWeaponFlame"),
      branchWords(mage, "longerClothingWarmth"),
      branchWords(mage, "weaponEmber"),
      branchWords(mage, "weaponFrost"),
      branchWords(mage, "cheaperEnchanting"),
    ],
    [
      "Mocniejszy płomyk 0/2 — Płomyk w broni mocniej osłabia cios stworzenia · teraz 4 obrażenia mniej → po kupnie 5 obrażeń mniej · cena 1",
      "Dłuższe ciepło 0/1 — Ciepło w ubraniu trwa dłużej · teraz 60 min → po kupnie 90 min · cena 1",
      "Żar w broni 0/1 — Pozwala zakląć broń żarem, który podpala stworzenie · cena 2",
      "Szron w broni 0/1 — Pozwala zakląć broń szronem, który odbiera stworzeniu turę · cena 2",
      "Tańsze zaklinanie 0/2 — Zaklinanie kosztuje mniej energii natury · teraz 40 energii natury → po kupnie 35 energii natury · cena 1",
    ],
  );
});
