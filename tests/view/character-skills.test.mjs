// The rows of the trees and the labels of the branches of the screen Postać (D-199) and the practice
// line of a map run (D-201).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import {
  branchCard,
  practiceText,
  rankValue,
  treeRow,
} from "../../dist/browser/view/character-skills.js";
import { createCharacterScreen } from "../../dist/browser/view/character-screen.js";
import { branchWords } from "./branch-words.mjs";

const character = (practice = 0, ranks = {}) => ({
  ...createCharacter(newGame(), "Ala").state.team.characters[0],
  skills: {
    exploration: { practice, ranks },
    smallItemGathering: { practice: 160, ranks: {} },
  },
});

// Catches a row that counts its practice within the level instead of against the threshold the
// numbers name, a bar that is not full after the last threshold, and points shown at zero.
test("a tree's row gives its level, its practice against the next threshold with the bar's share, and its points only where they wait; after the last threshold a full bar and „najwyższy”", () => {
  // decision: D-199 "Each known tree stands as a row in columns: its name, „poziom {p}”, a bar of its practice up to its next threshold with „{wprawa} / {próg}”, or after its last threshold a full bar with „najwyższy”, and „{k} pkt” only where it has points to spend"
  // decision: D-495 "The twenty-two character skills give a level and a point at each of these amounts of practice"
  assert.deepEqual(treeRow(character(), "exploration", {}), {
    name: "Eksploracja",
    level: "poziom 1",
    share: 0,
    amount: "0 / 15",
    points: null,
    waiting: null,
  });
  // 45 practice reaches the thresholds 15 and 45 of Eksploracja: level 3, two points, one spent on a
  // rank of Wprawny krok, and 45 of the 100 the next threshold asks.
  assert.deepEqual(
    treeRow(character(45, { practicedStep: 1 }), "exploration", {}),
    {
      name: "Eksploracja",
      level: "poziom 3",
      share: 0.45,
      amount: "45 / 100",
      points: "1 pkt",
      waiting: null,
    },
  );
  assert.deepEqual(
    treeRow(character(999, { longStep: 2 }), "exploration", {}),
    {
      name: "Eksploracja",
      level: "poziom 8",
      share: 1,
      amount: "najwyższy",
      points: "4 pkt",
      waiting: null,
    },
  );
});

// Catches a mark counted from the practice waiting alone, as if the tree stood at zero, from a level
// instead of the points it brings, and one shown where the waiting practice brings no new point.
test("„+{n} pkt czeka w pętli” stands where the practice waiting in the earning loop brings the tree new points, and nowhere where it brings none", () => {
  // decision: D-199 "Each known tree stands as a row in columns: its name, „poziom {p}”, a bar of its practice up to its next threshold with „{wprawa} / {próg}”, or after its last threshold a full bar with „najwyższy”, and „{k} pkt” only where it has points to spend; right after the name, in the role `text`, stands „+{n} pkt czeka w pętli” where the practice waiting in the character's earning loop, the practice „Odbierz” would pay at that moment, gives the tree {n} new points to spend"
  // 40 practice of Eksploracja waits at 45 / 100: 85 reaches no new threshold.
  assert.equal(
    treeRow(character(45), "exploration", { exploration: 40 }).waiting,
    null,
  );
  // 60 practice waits at 45: 105 passes the threshold 100, one new point.
  assert.equal(
    treeRow(character(45), "exploration", { exploration: 60 }).waiting,
    "+1 pkt czeka w pętli",
  );
  // 200 waits at 0: 200 passes 15, 45, 100 and 200, four new points.
  assert.equal(
    treeRow(character(0), "exploration", { exploration: 200 }).waiting,
    "+4 pkt czeka w pętli",
  );
  // Practice waiting in another tree brings this one nothing.
  assert.equal(
    treeRow(character(45), "exploration", { eating: 80 }).waiting,
    null,
  );
  // At the last level no practice brings a point.
  assert.equal(
    treeRow(character(999), "exploration", { exploration: 50 }).waiting,
    null,
  );
});

test("numeric branch shows its current and next effect and price, while maximum keeps only current effect", () => {
  // decision: D-199 "A numerical branch gives „teraz {wartość} → po kupnie {wartość}” and, on a line of its own, its price „cena {cena}”, while a branch whose data give no number gives the price and omits numerical before-and-after values"
  // decision: D-199 "A fully bought branch keeps its present value if numerical and omits the next value and price"
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  assert.equal(
    branchWords(character(200, { longStep: 1 }), "longStep"),
    "Długi krok 1/2 — Krótsze przejście między polami · teraz 2 min skrócenia → po kupnie 4 min skrócenia · cena 2",
  );
  assert.equal(
    branchWords(character(200, { longStep: 2 }), "longStep"),
    "Długi krok 2/2 — Krótsze przejście między polami · teraz 4 min skrócenia",
  );
  assert.equal(
    branchWords(character(), "scout"),
    "Zwiad 0/1 — Odkrywa również sąsiednie pola · cena 3",
  );
  assert.equal(
    branchWords(character(100, { scout: 1 }), "scout"),
    "Zwiad 1/1 — Odkrywa również sąsiednie pola",
  );
});

test("the combat branches show their ranks from the data: Mocniejszy cios has four and Cięższy kop two, and a full branch ends at its last effect", () => {
  // decision: D-199 "A numerical branch gives „teraz {wartość} → po kupnie {wartość}” and, on a line of its own, its price „cena {cena}”, while a branch whose data give no number gives the price and omits numerical before-and-after values"
  // decision: D-199 "A fully bought branch keeps its present value if numerical and omits the next value and price"
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  const skilled = (id, practice, ranks) => ({
    ...createCharacter(newGame(), "Ala").state.team.characters[0],
    skills: { [id]: { practice, ranks } },
  });
  assert.equal(
    branchWords(
      skilled("oneHandedCombat", 300, { strongerStrike: 3 }),
      "strongerStrike",
    ),
    "Mocniejszy cios 3/4 — Większe obrażenia bronią · teraz 6 obrażeń więcej → po kupnie 8 obrażeń więcej · cena 1",
  );
  assert.equal(
    branchWords(
      skilled("oneHandedCombat", 300, { strongerStrike: 4 }),
      "strongerStrike",
    ),
    "Mocniejszy cios 4/4 — Większe obrażenia bronią · teraz 8 obrażeń więcej",
  );
  assert.equal(
    branchWords(skilled("kicking", 30, { heavierKick: 1 }), "heavierKick"),
    "Cięższy kop 1/2 — Większe obrażenia kopnięciem · teraz 4 obrażenia → po kupnie 5 obrażeń · cena 1",
  );
  assert.equal(
    branchWords(skilled("kicking", 30, { heavierKick: 2 }), "heavierKick"),
    "Cięższy kop 2/2 — Większe obrażenia kopnięciem · teraz 5 obrażeń",
  );
});

// Catches a unit that stays in one form whatever the number („4 ciosów”), the few form taken for 12 to
// 14 or for 0, 5 or 11, a form picked from the rank instead of the value shown, one picked from the value
// before the floor of the data is applied, and a unit that does not inflect („min”, „energii natury”)
// changed by the number. The expected texts are written out from the Polish rule of the forms, not
// computed.
test("a unit that inflects takes the form of the value shown: 1 the one form, 2 to 4 and 22 to 24 the few form, the rest the many form; a unit that does not inflect stays as it is", () => {
  // decision: D-199 "A unit after a number that inflects takes its Polish form by the value shown, „1 cios”, „4 ciosy”, „6 ciosów”, „3 obrażenia”, „5 obrażeń”, the forms standing in the data of the branch"
  const forms = { one: "cios", few: "ciosy", many: "ciosów" };
  const expected = [
    [0, "0 ciosów"],
    [1, "1 cios"],
    [2, "2 ciosy"],
    [4, "4 ciosy"],
    [5, "5 ciosów"],
    [11, "11 ciosów"],
    [12, "12 ciosów"],
    [14, "14 ciosów"],
    [21, "21 ciosów"],
    [22, "22 ciosy"],
    [25, "25 ciosów"],
  ];
  for (const [value, text] of expected)
    assert.equal(
      rankValue({ base: value, step: 0, unit: forms }, 0),
      text,
      String(value),
    );
  // The value counts the rank: base 0 and +1 a rank at rank 22 is 22.
  assert.equal(rankValue({ base: 0, step: 1, unit: forms }, 22), "22 ciosy");
  // The form follows the value after the floor: 3 − 1 × 2 is 1, and the floor of 2 holds it at 2.
  assert.equal(
    rankValue({ base: 3, step: -1, unit: forms, minimum: 2 }, 2),
    "2 ciosy",
  );
  // 5 − 2 × 2 is 1, above the floor of 1: the one form.
  assert.equal(
    rankValue({ base: 5, step: -2, unit: forms, minimum: 1 }, 2),
    "1 cios",
  );
  // A unit of one string takes no form from the number.
  for (const [value, text] of [
    [1, "1 min"],
    [2, "2 min"],
    [5, "5 min"],
  ])
    assert.equal(
      rankValue({ base: value, step: 0, unit: "min" }, 0),
      text,
      `min ${value}`,
    );
  assert.equal(
    rankValue({ base: 1, step: 0, unit: "energii natury" }, 0),
    "1 energii natury",
  );
});

// Catches a branch of the data whose unit stays in one form on the screen Postać: „Cięższy kop” from 3 to
// 5 damage reads „3 obrażenia”, „4 obrażenia”, „5 obrażeń”, and „Głębsza odnowa” at 4 blows „4 ciosy”.
test("the screen Postać writes the unit of a branch in the form of its value: 3 and 4 obrażenia, 5 obrażeń, 4 ciosy, 6 ciosów", () => {
  // decision: D-199 "A unit after a number that inflects takes its Polish form by the value shown, „1 cios”, „4 ciosy”, „6 ciosów”, „3 obrażenia”, „5 obrażeń”, the forms standing in the data of the branch"
  const skilled = (id, practice, ranks) => ({
    ...createCharacter(newGame(), "Ala").state.team.characters[0],
    skills: { [id]: { practice, ranks } },
  });
  assert.equal(
    branchWords(skilled("kicking", 30, {}), "heavierKick"),
    "Cięższy kop 0/2 — Większe obrażenia kopnięciem · teraz 3 obrażenia → po kupnie 4 obrażenia · cena 1",
  );
  assert.equal(
    branchWords(skilled("renewSpell", 35, {}), "deeperRenew"),
    "Głębsza odnowa 0/3 — Odnowa cofa więcej ciosów zużycia · teraz 4 ciosy → po kupnie 6 ciosów · cena 1",
  );
});

test("run practice omits zero values and disappears when nothing accrued", () => {
  // decision: D-201 "Below the body row the map-run view shows a line in the role `text`, „Wprawa w tym przejściu: {umiejętność} +{n} · …”, listing the skills with positive practice gathered in that run"
  // decision: D-201 "Zero-valued skills and the line at zero are absent, and the positive line remains after death and completion until „Restart” or „Zakończ”"
  assert.equal(practiceText({}, true), "");
  assert.equal(practiceText({ exploration: 0 }, true), "");
  assert.equal(
    practiceText({ eating: 2, exploration: 1 }, true),
    "Wprawa w tym przejściu: Eksploracja +1 · Jedzenie +2",
  );
});

// Catches the line of a run that pays its practice standing on a run that pays none, which reads as a
// gain beside the sentence that the run pays no practice, and a line at zero on such a run.
test("the practice of a run that pays none says what it is and that it will not enter the skills", () => {
  // decision: D-201 "On a manual run of a map its character has already completed, which pays no practice (D-489), the line reads „Wprawa zebrana w tym przejściu, która nie wejdzie do umiejętności: {umiejętność} +{n} · …” in the role `text-secondary` instead"
  // decision: D-201 "Zero-valued skills and the line at zero are absent, and the positive line remains after death and completion until „Restart” or „Zakończ”"
  assert.equal(practiceText({ exploration: 0 }, false), "");
  assert.equal(
    practiceText({ eating: 2, exploration: 1 }, false),
    "Wprawa zebrana w tym przejściu, która nie wejdzie do umiejętności: Eksploracja +1 · Jedzenie +2",
  );
});

// Catches a numerical branch whose value reads the computer's rounding (0.15000000000000002) instead
// of the decimal comma the sentence of a rule takes, and a branch with no number that shows a
// before-and-after value it does not have.
test("the four branches of „Opatrywanie małych ran” read their words, values and prices at each rank", () => {
  // decision: D-199 "A numerical branch gives „teraz {wartość} → po kupnie {wartość}” and, on a line of its own, its price „cena {cena}”, while a branch whose data give no number gives the price and omits numerical before-and-after values."
  // decision: D-379 "Each rank of a branch of „Opatrywanie małych ran” gives the effect below, and the ranks of a branch cost the points listed, in order"
  const tended = (ranks) => ({
    ...createCharacter(newGame(), "Ala").state.team.characters[0],
    skills: { tending: { practice: 0, ranks } },
  });
  assert.equal(
    branchWords(tended({}), "strongerRoll"),
    "Mocniejszy zwój 0/3 — Leczenie przedmiotem leczy więcej. · teraz 0 dodatkowego zdrowia → po kupnie 5 dodatkowego zdrowia · cena 1",
  );
  assert.equal(
    branchWords(tended({ strongerRoll: 1 }), "strongerRoll"),
    "Mocniejszy zwój 1/3 — Leczenie przedmiotem leczy więcej. · teraz 5 dodatkowego zdrowia → po kupnie 10 dodatkowego zdrowia · cena 1",
  );
  assert.equal(
    branchWords(tended({ strongerRoll: 2 }), "strongerRoll"),
    "Mocniejszy zwój 2/3 — Leczenie przedmiotem leczy więcej. · teraz 10 dodatkowego zdrowia → po kupnie 15 dodatkowego zdrowia · cena 2",
  );
  assert.equal(
    branchWords(tended({ strongerRoll: 3 }), "strongerRoll"),
    "Mocniejszy zwój 3/3 — Leczenie przedmiotem leczy więcej. · teraz 15 dodatkowego zdrowia",
  );
  assert.equal(
    branchWords(tended({}), "deftHand"),
    "Wprawna dłoń 0/3 — Opatrujesz szybciej. · teraz 10 min → po kupnie 8 min · cena 1",
  );
  assert.equal(
    branchWords(tended({ deftHand: 1 }), "deftHand"),
    "Wprawna dłoń 1/3 — Opatrujesz szybciej. · teraz 8 min → po kupnie 6 min · cena 1",
  );
  assert.equal(
    branchWords(tended({ deftHand: 2 }), "deftHand"),
    "Wprawna dłoń 2/3 — Opatrujesz szybciej. · teraz 6 min → po kupnie 4 min · cena 2",
  );
  assert.equal(
    branchWords(tended({ deftHand: 3 }), "deftHand"),
    "Wprawna dłoń 3/3 — Opatrujesz szybciej. · teraz 4 min",
  );
  assert.equal(
    branchWords(tended({}), "quickHealing"),
    "Szybkie gojenie 0/2 — Rany schodzą same szybciej — cecha, działa zawsze. · teraz 0,05 zdrowia na minutę → po kupnie 0,1 zdrowia na minutę · cena 2",
  );
  assert.equal(
    branchWords(tended({ quickHealing: 1 }), "quickHealing"),
    "Szybkie gojenie 1/2 — Rany schodzą same szybciej — cecha, działa zawsze. · teraz 0,1 zdrowia na minutę → po kupnie 0,15 zdrowia na minutę · cena 3",
  );
  assert.equal(
    branchWords(tended({ quickHealing: 2 }), "quickHealing"),
    "Szybkie gojenie 2/2 — Rany schodzą same szybciej — cecha, działa zawsze. · teraz 0,15 zdrowia na minutę",
  );
  assert.equal(
    branchWords(tended({}), "pressure"),
    "Ucisk 0/1 — Opatrzenie w trakcie starcia, za turę zamiast za dziesięć minut. · cena 1",
  );
  assert.equal(
    branchWords(tended({ pressure: 1 }), "pressure"),
    "Ucisk 1/1 — Opatrzenie w trakcie starcia, za turę zamiast za dziesięć minut.",
  );
});

// Catches a change to the numerical branches outside „Opatrywanie małych ran” that alters how they
// read today: their words, their values and their prices as the data give them.
test("the numerical branches of the other trees read as they do today", () => {
  // decision: D-199 "A numerical branch gives „teraz {wartość} → po kupnie {wartość}” and, on a line of its own, its price „cena {cena}”, while a branch whose data give no number gives the price and omits numerical before-and-after values"
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  const skilled = (skill, practice, ranks) => ({
    ...createCharacter(newGame(), "Ala").state.team.characters[0],
    skills: { [skill]: { practice, ranks } },
  });
  assert.equal(
    branchWords(skilled("smallItemGathering", 0, {}), "keenEye"),
    "Wprawne oko 0/3 — Większa szansa zebrania przedmiotu · teraz 70 % → po kupnie 75 % · cena 1",
  );
  assert.equal(
    branchWords(skilled("smallItemGathering", 0, {}), "fullHand"),
    "Pełna garść 0/1 — Więcej sztuk przy udanym zbieraniu · teraz 1 szt. → po kupnie 2 szt. · cena 3",
  );
  assert.equal(
    branchWords(
      skilled("campfireCrafting", 0, { carefulFeeding: 1 }),
      "carefulFeeding",
    ),
    "Oszczędne dorzucanie 1/3 — Dłuższe palenie każdego dorzuconego opału · teraz 5 min dodatkowego palenia → po kupnie 10 min dodatkowego palenia · cena 1",
  );
  assert.equal(
    branchWords(skilled("dodging", 0, {}), "counter"),
    "Kontra 0/2 — Odskok przed mocnym ciosem, bez tarczy w ręce, rani stworzenie · teraz 0 obrażeń → po kupnie 2 obrażenia · cena 2",
  );
  // decision: D-498 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order: „Podcięcie” has one rank for 3 points, with which a creature that was preparing a defence at the announcement and was hit by „Kopnij” still deals the blow it announced and loses the next round, with no attack and no defence, while without it „Kopnij” throws nothing over;"
  assert.equal(
    branchWords(skilled("kicking", 30, {}), "legSweep"),
    "Podcięcie 0/1 — Stworzenie przewrócone kopnięciem traci więcej tur · teraz 1 tura → po kupnie 2 tury · cena 3",
  );
  assert.equal(
    branchWords(skilled("eating", 0, { quickMeal: 2 }), "quickMeal"),
    "Szybki posiłek 2/3 — Krótsze jedzenie · teraz do 2 min skrócenia → po kupnie do 3 min skrócenia · cena 1",
  );
});

// Catches a preview of „Szybki posiłek” that reads a bare number of minutes, which the eating of a food
// of few minutes does not lose in full, and „do” written before the value of no bought rank.
test("the preview of „Szybki posiłek” reads „do ” before each value above 0 and „0 min skrócenia” with no rank bought", () => {
  // decision: D-199 "The preview of „Szybki posiłek” and of „Wprawne krzesanie” writes „do ” before a value above 0, as „do 3 min skrócenia”, and the value with no rank bought as „0 min skrócenia”."
  const eating = (ranks) => ({
    ...createCharacter(newGame(), "Ala").state.team.characters[0],
    skills: { eating: { practice: 0, ranks } },
  });
  assert.deepEqual(
    [0, 1, 2, 3].map((rank) =>
      branchWords(eating({ quickMeal: rank }), "quickMeal"),
    ),
    [
      "Szybki posiłek 0/3 — Krótsze jedzenie · teraz 0 min skrócenia → po kupnie do 1 min skrócenia · cena 1",
      "Szybki posiłek 1/3 — Krótsze jedzenie · teraz do 1 min skrócenia → po kupnie do 2 min skrócenia · cena 1",
      "Szybki posiłek 2/3 — Krótsze jedzenie · teraz do 2 min skrócenia → po kupnie do 3 min skrócenia · cena 1",
      "Szybki posiłek 3/3 — Krótsze jedzenie · teraz do 3 min skrócenia",
    ],
  );
});

// Catches the words of the two numerical branches of the tree of weapons, their numbers at each rank and
// their prices: 1 · 1 · 2 for the bound weapon's blows, 1 · 2 for the hands of the making of weapons.
test("the two numerical branches of „Wytwarzanie broni” read their words, values and prices at each rank", () => {
  // decision: D-199 "A numerical branch gives „teraz {wartość} → po kupnie {wartość}” and, on a line of its own, its price „cena {cena}”, while a branch whose data give no number gives the price and omits numerical before-and-after values"
  // decision: D-562 "Each rank of a branch of „Wytwarzanie broni” gives the effect below, and the ranks of a branch cost the points listed, in order: „Mocne wiązanie” +5 blows that a weapon the game's data mark for binding withstands, prices 1, 1, 2"
  // decision: D-562 "„Sprawne ręce” stands in each of the trees of weapons, of tools and of clothing and takes 2 minutes off the making of an item whose making the game's data count to that tree, prices 1, 2."
  const made = (ranks) => ({
    ...createCharacter(newGame(), "Ala").state.team.characters[0],
    skills: { weaponCrafting: { practice: 0, ranks } },
  });
  assert.deepEqual(
    [0, 1, 2, 3].map((rank) =>
      branchWords(made({ strongBinding: rank }), "strongBinding"),
    ),
    [
      "Mocne wiązanie 0/3 — Wiązana broń znosi więcej ciosów — stopień dodaje je przy wytworzeniu · teraz 0 dodatkowych ciosów → po kupnie 5 dodatkowych ciosów · cena 1",
      "Mocne wiązanie 1/3 — Wiązana broń znosi więcej ciosów — stopień dodaje je przy wytworzeniu · teraz 5 dodatkowych ciosów → po kupnie 10 dodatkowych ciosów · cena 1",
      "Mocne wiązanie 2/3 — Wiązana broń znosi więcej ciosów — stopień dodaje je przy wytworzeniu · teraz 10 dodatkowych ciosów → po kupnie 15 dodatkowych ciosów · cena 2",
      "Mocne wiązanie 3/3 — Wiązana broń znosi więcej ciosów — stopień dodaje je przy wytworzeniu · teraz 15 dodatkowych ciosów",
    ],
  );
  assert.deepEqual(
    [0, 1, 2].map((rank) =>
      branchWords(made({ weaponNimbleHands: rank }), "weaponNimbleHands"),
    ),
    [
      "Sprawne ręce 0/2 — Krótsze wytwarzanie broni · teraz 0 min skrócenia → po kupnie 2 min skrócenia · cena 1",
      "Sprawne ręce 1/2 — Krótsze wytwarzanie broni · teraz 2 min skrócenia → po kupnie 4 min skrócenia · cena 2",
      "Sprawne ręce 2/2 — Krótsze wytwarzanie broni · teraz 4 min skrócenia",
    ],
  );
});

test("„Naprawa” gives its description and price alone, with no before-and-after value", () => {
  // decision: D-199 "A numerical branch gives „teraz {wartość} → po kupnie {wartość}” and, on a line of its own, its price „cena {cena}”, while a branch whose data give no number gives the price and omits numerical before-and-after values."
  const made = (ranks) => ({
    ...createCharacter(newGame(), "Ala").state.team.characters[0],
    skills: { weaponCrafting: { practice: 35, ranks } },
  });
  assert.equal(
    branchWords(made({}), "repair"),
    "Naprawa 0/1 — Sznur cofa 10 ciosów zużycia tłuka albo włóczni. · cena 3",
  );
  assert.equal(
    branchWords(made({ repair: 1 }), "repair"),
    "Naprawa 1/1 — Sznur cofa 10 ciosów zużycia tłuka albo włóczni.",
  );
});

// Catches a value of „Ostra krawędź” read from the number of ranks instead of its effect, a plural
// of its unit that the value does not take, and a price left off the one rank the tree lets buy.
test("„Ostra krawędź” gives its two extra damage of the next rank and its price 2", () => {
  // The expected values are written out from the task's plan for the tree of weapons: „Ostra krawędź”
  // from the sixth level (40 practice), price 2, its preview 0 → 2 dodatkowe obrażenia.
  assert.equal(
    branchWords(
      {
        ...createCharacter(newGame(), "Ala").state.team.characters[0],
        skills: { weaponCrafting: { practice: 40, ranks: {} } },
      },
      "keenEdge",
    ),
    "Ostra krawędź 0/1 — Wytwarzana broń zadaje większe obrażenia — stopień dodaje je przy wytworzeniu · teraz 0 dodatkowych obrażeń → po kupnie 2 dodatkowe obrażenia · cena 2",
  );
});

const skilledBy = (skill, practice, ranks) => ({
  ...createCharacter(newGame(), "Ala").state.team.characters[0],
  skills: { [skill]: { practice, ranks } },
});

// Catches the words of the numerical branches of the tree of tools, their numbers at each rank and their
// prices: 1 · 2 for the hands of the making of tools, 1 · 1 · 2 for the uses, 2 · 2 for the shortening.
test("the numerical branches of „Wytwarzanie narzędzi” read their words, values and prices at each rank", () => {
  // decision: D-199 "A numerical branch gives „teraz {wartość} → po kupnie {wartość}” and, on a line of its own, its price „cena {cena}”, while a branch whose data give no number gives the price and omits numerical before-and-after values"
  // decision: D-562 "„Sprawne ręce” stands in each of the trees of weapons, of tools and of clothing and takes 2 minutes off the making of an item whose making the game's data count to that tree, prices 1, 2."
  // decision: D-562 "Each rank of a branch of „Wytwarzanie narzędzi” gives: „Wytrzymałe narzędzia” +5 uses that a hatchet, a flint or a pickaxe withstands, prices 1, 1, 2; „Ostrzenie”, which opens „Naostrz — {narzędzie}” (D-561), price 3; „Ostrzejsze narzędzia” +1 minute by which a hatchet or a flint shortens its action, prices 2, 2. „Ostrzejsze narzędzia” does nothing to a pickaxe, which shortens no action, and none of these branches changes the sharpenings of a whetstone (D-955)."
  const made = (ranks) => skilledBy("toolCrafting", 0, ranks);
  assert.deepEqual(
    [0, 1, 2].map((rank) =>
      branchWords(made({ toolNimbleHands: rank }), "toolNimbleHands"),
    ),
    [
      "Sprawne ręce 0/2 — Krótsze wytwarzanie narzędzi · teraz 0 min skrócenia → po kupnie 2 min skrócenia · cena 1",
      "Sprawne ręce 1/2 — Krótsze wytwarzanie narzędzi · teraz 2 min skrócenia → po kupnie 4 min skrócenia · cena 2",
      "Sprawne ręce 2/2 — Krótsze wytwarzanie narzędzi · teraz 4 min skrócenia",
    ],
  );
  assert.deepEqual(
    [0, 1, 2, 3].map((rank) =>
      branchWords(made({ sturdyTools: rank }), "sturdyTools"),
    ),
    [
      "Wytrzymałe narzędzia 0/3 — Wytwarzane narzędzie znosi więcej użyć — stopień dodaje je przy wytworzeniu · teraz 0 dodatkowych użyć → po kupnie 5 dodatkowych użyć · cena 1",
      "Wytrzymałe narzędzia 1/3 — Wytwarzane narzędzie znosi więcej użyć — stopień dodaje je przy wytworzeniu · teraz 5 dodatkowych użyć → po kupnie 10 dodatkowych użyć · cena 1",
      "Wytrzymałe narzędzia 2/3 — Wytwarzane narzędzie znosi więcej użyć — stopień dodaje je przy wytworzeniu · teraz 10 dodatkowych użyć → po kupnie 15 dodatkowych użyć · cena 2",
      "Wytrzymałe narzędzia 3/3 — Wytwarzane narzędzie znosi więcej użyć — stopień dodaje je przy wytworzeniu · teraz 15 dodatkowych użyć",
    ],
  );
  assert.deepEqual(
    [0, 1, 2].map((rank) =>
      branchWords(made({ sharperTools: rank }), "sharperTools"),
    ),
    [
      "Ostrzejsze narzędzia 0/2 — Wytwarzane narzędzie bardziej skraca swoją czynność · teraz 0 min szybciej → po kupnie 1 min szybciej · cena 2",
      "Ostrzejsze narzędzia 1/2 — Wytwarzane narzędzie bardziej skraca swoją czynność · teraz 1 min szybciej → po kupnie 2 min szybciej · cena 2",
      "Ostrzejsze narzędzia 2/2 — Wytwarzane narzędzie bardziej skraca swoją czynność · teraz 2 min szybciej",
    ],
  );
});

// Catches the words of the numerical branches of the tree of clothing, their numbers at each rank and their
// prices: 1 · 2 for the hands of the making of clothing, 1 · 1 · 2 for the insulation, 1 · 2 for the
// minutes of wear, 2 for the shield's blows.
test("the numerical branches of „Wytwarzanie ubrań” read their words, values and prices at each rank", () => {
  // decision: D-199 "A numerical branch gives „teraz {wartość} → po kupnie {wartość}” and, on a line of its own, its price „cena {cena}”, while a branch whose data give no number gives the price and omits numerical before-and-after values"
  // decision: D-562 "„Sprawne ręce” stands in each of the trees of weapons, of tools and of clothing and takes 2 minutes off the making of an item whose making the game's data count to that tree, prices 1, 2."
  // decision: D-562 "Each rank of a branch of „Wytwarzanie ubrań” gives: „Ciepły splot” +2 percentage points of the insulation of a piece of clothing, prices 1, 1, 2; „Trwałe szwy” +120 minutes that a piece of clothing is worn before it breaks, prices 1, 2; „Łatanie”, which opens „Załataj — {ubranie}” (D-561), price 3; „Mocna tarcza” +5 blows that a shield withstands, price 2."
  const made = (ranks) => skilledBy("clothingCrafting", 0, ranks);
  assert.deepEqual(
    [0, 1, 2].map((rank) =>
      branchWords(made({ clothingNimbleHands: rank }), "clothingNimbleHands"),
    ),
    [
      "Sprawne ręce 0/2 — Krótsze wytwarzanie ubrań i tarczy · teraz 0 min skrócenia → po kupnie 2 min skrócenia · cena 1",
      "Sprawne ręce 1/2 — Krótsze wytwarzanie ubrań i tarczy · teraz 2 min skrócenia → po kupnie 4 min skrócenia · cena 2",
      "Sprawne ręce 2/2 — Krótsze wytwarzanie ubrań i tarczy · teraz 4 min skrócenia",
    ],
  );
  assert.deepEqual(
    [0, 1, 2, 3].map((rank) =>
      branchWords(made({ warmWeave: rank }), "warmWeave"),
    ),
    [
      "Ciepły splot 0/3 — Wytwarzane ubranie lepiej chroni przed chłodem — stopień dodaje to przy wytworzeniu · teraz 0 % ocieplenia więcej → po kupnie 2 % ocieplenia więcej · cena 1",
      "Ciepły splot 1/3 — Wytwarzane ubranie lepiej chroni przed chłodem — stopień dodaje to przy wytworzeniu · teraz 2 % ocieplenia więcej → po kupnie 4 % ocieplenia więcej · cena 1",
      "Ciepły splot 2/3 — Wytwarzane ubranie lepiej chroni przed chłodem — stopień dodaje to przy wytworzeniu · teraz 4 % ocieplenia więcej → po kupnie 6 % ocieplenia więcej · cena 2",
      "Ciepły splot 3/3 — Wytwarzane ubranie lepiej chroni przed chłodem — stopień dodaje to przy wytworzeniu · teraz 6 % ocieplenia więcej",
    ],
  );
  assert.deepEqual(
    [0, 1, 2].map((rank) =>
      branchWords(made({ durableSeams: rank }), "durableSeams"),
    ),
    [
      "Trwałe szwy 0/2 — Wytwarzane ubranie dłużej się nie niszczy — stopień dodaje to przy wytworzeniu · teraz 0 min dłużej → po kupnie 120 min dłużej · cena 1",
      "Trwałe szwy 1/2 — Wytwarzane ubranie dłużej się nie niszczy — stopień dodaje to przy wytworzeniu · teraz 120 min dłużej → po kupnie 240 min dłużej · cena 2",
      "Trwałe szwy 2/2 — Wytwarzane ubranie dłużej się nie niszczy — stopień dodaje to przy wytworzeniu · teraz 240 min dłużej",
    ],
  );
  assert.deepEqual(
    [0, 1].map((rank) =>
      branchWords(made({ strongShield: rank }), "strongShield"),
    ),
    [
      "Mocna tarcza 0/1 — Wytwarzana tarcza znosi więcej ciosów · teraz 0 dodatkowych ciosów → po kupnie 5 dodatkowych ciosów · cena 2",
      "Mocna tarcza 1/1 — Wytwarzana tarcza znosi więcej ciosów · teraz 5 dodatkowych ciosów",
    ],
  );
});

// Catches a tile whose dots count the wrong ranks, a before-and-after value at a full branch or at a
// branch with no number, a price left on a full branch, and a tier heading or reach taken from the
// character's level instead of the tier of the data. The expected values are written out from the data
// of the branches: the costs of „Długi krok” are 1, 2 and those of „Zwiad” one rank at 3.
test("a tile gives its name, the ranks bought and not bought as dots, its description, the value before and after the purchase, the price of the next rank and the heading of its tier", () => {
  // decision: D-199 "The branches of an open tree stand as tiles in tiers, one tier after another from the lowest, each under the heading „od poziomu {n}” with the level of the tier (D-496), and a tier that the character's level of the skill does not reach is greyed with that heading as its reason, the „Kup” of its branches disabled (D-494)."
  // decision: D-199 "Within a tier the tiles stand side by side, as many as the area holds, and one under another in the phone layout, and a tile gives the branch's name, its ranks bought and not bought as dots, such as ●●○, its description from data, „teraz → po kupnie” at a numerical branch, its price, „Kup”, disabled also where points are insufficient, all ranks are bought or the game refuses a purchase (D-200), and „Cofnij”."
  // decision: D-199 "A fully bought branch keeps its present value if numerical and omits the next value and price"
  // A numerical branch part-bought: the value before and after and the price of the next rank.
  assert.deepEqual(branchCard(character(200, { longStep: 1 }), "longStep"), {
    name: "Długi krok",
    rank: 1,
    maxRank: 2,
    dots: "●○",
    description: "Krótsze przejście między polami",
    value: "teraz 2 min skrócenia → po kupnie 4 min skrócenia",
    price: 2,
    tier: "od poziomu 2",
    tierReached: true,
  });
  // Fully bought: the present value alone and no price.
  assert.deepEqual(branchCard(character(200, { longStep: 2 }), "longStep"), {
    name: "Długi krok",
    rank: 2,
    maxRank: 2,
    dots: "●●",
    description: "Krótsze przejście między polami",
    value: "teraz 4 min skrócenia",
    price: null,
    tier: "od poziomu 2",
    tierReached: true,
  });
  // A branch with no number, at level 4 of Eksploracja, one short of its tier of level 5.
  assert.deepEqual(branchCard(character(100), "scout"), {
    name: "Zwiad",
    rank: 0,
    maxRank: 1,
    dots: "○",
    description: "Odkrywa również sąsiednie pola",
    value: null,
    price: 3,
    tier: "od poziomu 5",
    tierReached: false,
  });
  // A numerical branch not bought, with a tier of level 1 that any character reaches.
  assert.deepEqual(branchCard(skilledBy("kicking", 30, {}), "heavierKick"), {
    name: "Cięższy kop",
    rank: 0,
    maxRank: 2,
    dots: "○○",
    description: "Większe obrażenia kopnięciem",
    value: "teraz 3 obrażenia → po kupnie 4 obrażenia",
    price: 1,
    tier: "od poziomu 1",
    tierReached: true,
  });
  // Three of four ranks bought: not full, so the next value and its price stand.
  assert.deepEqual(
    branchCard(
      skilledBy("oneHandedCombat", 300, { strongerStrike: 3 }),
      "strongerStrike",
    ),
    {
      name: "Mocniejszy cios",
      rank: 3,
      maxRank: 4,
      dots: "●●●○",
      description: "Większe obrażenia bronią",
      value: "teraz 6 obrażeń więcej → po kupnie 8 obrażeń więcej",
      price: 1,
      tier: "od poziomu 1",
      tierReached: true,
    },
  );
});

// Catches a tier reached one level short of its tier: the boundary of Zwiad, tier 5, is the level 5,
// which the practice of 200 gives Eksploracja and 199 does not (thresholds 15, 45, 100 and 200).
// Catches „Kontra” left in a tier that a character new to its skill does not reach.
test("„Kontra” stands in the tier of level 1, which a character with no practice reaches", () => {
  // decision: D-496 "Each branch stands in the tier of the level of its character skill given after its name:"
  const card = branchCard(skilledBy("dodging", 0, {}), "counter");
  assert.deepEqual([card.tier, card.tierReached], ["od poziomu 1", true]);
});

test("a tier is reached at the level of its tier and not one below it", () => {
  // decision: D-494 "A character buys a rank of a branch only while its level of the branch's character skill reaches the level of the branch's tier, which D-496 gives"
  assert.equal(branchCard(character(199), "scout").tierReached, false);
  assert.equal(branchCard(character(200), "scout").tierReached, true);
});

/** A character with `practice` in the tree `tree` and the ranks `ranks` of its branches. */
const skilledIn = (tree, practice, ranks) => ({
  ...createCharacter(newGame(), "Ala").state.team.characters[0],
  skills: { [tree]: { practice, ranks } },
});

// Catches a preview of a final number that the map, the weapon or another branch changes, where the
// branch gives only its own change.
test("„Długi krok”, „Wprawny krok”, „Mocniejszy cios” and „Dłuższa otulina” preview the change alone at their first rank", () => {
  // decision: D-199 "„Długi krok”, „Wprawny krok”, „Mocniejszy cios” and „Dłuższa otulina” preview the change alone, as „teraz 0 obrażeń więcej → po kupnie 2 obrażenia więcej”, since the final number depends on the map, the weapon or another branch."
  const first = (tree, id) => branchCard(skilledIn(tree, 0, {}), id).value;
  assert.equal(
    first("exploration", "longStep"),
    "teraz 0 min skrócenia → po kupnie 2 min skrócenia",
  );
  assert.equal(
    first("exploration", "practicedStep"),
    "teraz 0 min skrócenia → po kupnie 3 min skrócenia",
  );
  assert.equal(
    first("oneHandedCombat", "strongerStrike"),
    "teraz 0 obrażeń więcej → po kupnie 2 obrażenia więcej",
  );
  assert.equal(
    first("wrapSpell", "longerWrap"),
    "teraz 0 min dłużej → po kupnie 20 min dłużej",
  );
  // The forms of the unit that the ranks of the data do not reach at 1.
  const { unit } = BRANCHES.strongerStrike.preview;
  assert.deepEqual(
    [1, 5].map((value) => rankValue({ base: value, step: 0, unit }, 0)),
    ["1 obrażenie więcej", "5 obrażeń więcej"],
  );
});

// Catches the minutes promised to a character whose „Druga skóra” holds the Otulina by its blows, a
// sentence shown only while the branch is not full, and one shown to a character without „Druga skóra”.
test("with „Druga skóra” bought, „Dłuższa otulina” and „Trwała otulina” say at every rank that they add nothing, and keep their price", () => {
  // decision: D-199 "With „Druga skóra” bought, the tiles of „Dłuższa otulina” and „Trwała otulina” give at every rank „Nic nie dodaje przy „Drugiej skórze”” in place of „teraz → po kupnie”."
  const note = "Nic nie dodaje przy „Drugiej skórze”";
  for (const [id, ranks, price] of [
    ["longerWrap", { longerWrap: 0 }, 1],
    ["longerWrap", { longerWrap: 1 }, 1],
    ["longerWrap", { longerWrap: 2 }, null],
    ["enduringWrap", { enduringWrap: 0 }, 2],
    ["enduringWrap", { enduringWrap: 1 }, null],
  ]) {
    const card = branchCard(
      skilledIn("wrapSpell", 220, { ...ranks, secondSkin: 1 }),
      id,
    );
    assert.equal(card.value, note, `${id} ${JSON.stringify(ranks)}`);
    assert.equal(card.price, price, `${id} ${JSON.stringify(ranks)}`);
  }
  const plain = branchCard(skilledIn("wrapSpell", 220, {}), "enduringWrap");
  assert.equal(plain.value, "teraz 0 min dłużej → po kupnie 30 min dłużej");
  const cheaper = branchCard(
    skilledIn("wrapSpell", 220, { secondSkin: 1 }),
    "cheaperWrap",
  );
  assert.equal(
    cheaper.value,
    "teraz 25 energii natury → po kupnie 20 energii natury",
  );
});

// Catches „Wprawne krzesanie” without „do ” before its values above 0, a before-and-after value on
// „Oszczędne krzesanie” at a rank that gives none, and a branch with no number given a before-and-after
// value or a price left out.
test("the tree of lighting a fire reads „Wprawne krzesanie” with „do ”, „Oszczędne krzesanie” as its chance, and „Ostrzenie”, „Łatanie” and „Sucha hubka” with their prices alone", () => {
  // decision: D-199 "The preview of „Szybki posiłek” and of „Wprawne krzesanie” writes „do ” before a value above 0, as „do 3 min skrócenia”, and the value with no rank bought as „0 min skrócenia”."
  // decision: D-199 "A numerical branch gives „teraz {wartość} → po kupnie {wartość}” and, on a line of its own, its price „cena {cena}”, while a branch whose data give no number gives the price and omits numerical before-and-after values"
  // decision: D-562 "Each rank of a branch of „Krzesanie ognia” gives: „Wprawne krzesanie” −1 minute of „Skrzesaj — ognisko” and of every „Skrzesaj — {rzecz}”, never below one game minute, prices 1, 1, 1; „Oszczędne krzesanie” +25 percentage points of the chance that a finished „Skrzesaj” takes no use of the flint (D-561), prices 1, 1; „Sucha hubka”, with which „Skrzesaj — ognisko” uses up no sticks, price 3."
  assert.deepEqual(
    [0, 1, 2, 3].map((rank) =>
      branchWords(
        skilledIn("fireStriking", 999, { quickFlint: rank }),
        "quickFlint",
      ),
    ),
    [
      "Wprawne krzesanie 0/3 — Krótsze krzesanie ognia · teraz 0 min skrócenia → po kupnie do 1 min skrócenia · cena 1",
      "Wprawne krzesanie 1/3 — Krótsze krzesanie ognia · teraz do 1 min skrócenia → po kupnie do 2 min skrócenia · cena 1",
      "Wprawne krzesanie 2/3 — Krótsze krzesanie ognia · teraz do 2 min skrócenia → po kupnie do 3 min skrócenia · cena 1",
      "Wprawne krzesanie 3/3 — Krótsze krzesanie ognia · teraz do 3 min skrócenia",
    ],
  );
  assert.deepEqual(
    [0, 1, 2].map((rank) =>
      branchWords(
        skilledIn("fireStriking", 999, { slowFlint: rank }),
        "slowFlint",
      ),
    ),
    [
      "Oszczędne krzesanie 0/2 — Krzesiwo zużywa się wolniej · teraz 0 % szansy → po kupnie 25 % szansy · cena 1",
      "Oszczędne krzesanie 1/2 — Krzesiwo zużywa się wolniej · teraz 25 % szansy → po kupnie 50 % szansy · cena 1",
      "Oszczędne krzesanie 2/2 — Krzesiwo zużywa się wolniej · teraz 50 % szansy",
    ],
  );
  assert.equal(
    branchWords(skilledIn("toolCrafting", 999, {}), "sharpening"),
    "Ostrzenie 0/1 — Kamień lub użycie osełki cofa 10 użyć zużycia toporka, 20 kilofa i żelaznego kilofa. · cena 3",
  );
  assert.equal(
    branchWords(skilledIn("clothingCrafting", 999, {}), "patching"),
    "Łatanie 0/1 — Włókno cofa 120 minut zużycia noszonego ubrania. · cena 3",
  );
  assert.equal(
    branchWords(skilledIn("fireStriking", 999, {}), "dryTinder"),
    "Sucha hubka 0/1 — Rozpala ognisko krzesiwem bez zużywania patyków · cena 3",
  );
});

// Catches the tree of enchanting missing from a mage's screen Postać or standing anywhere but last.
test("the tree „Zaklinanie przedmiotów” stands last among a mage's rows in the tab „Umiejętności”", async () => {
  // decision: D-199 "Each known tree stands as a row in columns"
  const state = createCharacter(newGame(), "Ala").state;
  const knowing = {
    ...state,
    understanding: {
      ...state.understanding,
      trees: ["enchanting", "frostSpell", "kicking"],
    },
  };
  await withPage(async (page) => {
    await inAct(() => {
      const screen = createCharacterScreen({
        onBuy: () => {},
        onStop: () => {},
        onTakeBack: () => {},
        props: { state: knowing, nowMs: 1_800_000_000_000, characterId: 1 },
      });
      page.root.append(screen.element);
    });
    const tab = [...page.root.querySelectorAll("button")].find((button) =>
      button.textContent.startsWith("Umiejętności"),
    );
    await press(tab);
    assert.deepEqual(
      [...page.root.querySelectorAll(".character-tree-name")].map(
        (name) => name.textContent,
      ),
      ["Kopanie", "Rzucanie czaru Szron", "Zaklinanie przedmiotów"],
    );
  });
});

// Catches a tile of „Mocne plecy” that gives the gain alone, in place of the whole backpack, or one
// form of the word for every number.
test("„Mocne plecy” shows the whole backpack before and after the purchase, its word declined", () => {
  const card = (strongBack) =>
    branchCard(
      skilledIn("smallItemGathering", 7800, { strongBack }),
      "strongBack",
    );
  assert.equal(card(0).value, "teraz 15 miejsc → po kupnie 16 miejsc");
  assert.equal(card(2).value, "teraz 17 miejsc → po kupnie 18 miejsc");
  assert.equal(card(6).value, "teraz 21 miejsc → po kupnie 22 miejsca");
  assert.equal(card(7).value, "teraz 22 miejsca → po kupnie 23 miejsca");
  assert.equal(card(8).value, "teraz 23 miejsca");
  assert.equal(
    card(0).description,
    "Więcej miejsca w plecaku, a nosidło dodaje swoje osobno",
  );
});
