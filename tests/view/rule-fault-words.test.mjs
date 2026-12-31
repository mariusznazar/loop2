// The explanation of a rule's fault as the player reads it (D-305, D-530), tested without a browser. The
// fault comes from `rule-faults.ts`; each expected sentence is written out here, word for word.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  FAULT_MARK_GROUP,
  FAULT_MARK_RULE,
  ruleFaultWords,
} from "../../dist/browser/view/rule-fault-words.js";

const NAME = "Ala";
const ALWAYS = { kind: "always" };
const stickBelow = (value) => ({ kind: "itemBelow", item: "stick", value });
const stickAtLeast = (value) => ({ ...stickBelow(value), opposite: true });

/** A contradiction of the two sides, each a condition with the place it is written in. */
function contradiction(
  plain,
  opposite,
  plainPlace = "rule",
  oppositePlace = "rule",
) {
  return {
    kind: "contradictory",
    plain: { condition: plain, place: plainPlace },
    opposite: { condition: opposite, place: oppositePlace },
  };
}

/** A contradiction of sticks: the stock below `low` and at least `high` pieces. */
const stockContradiction = (low, high, lowPlace, highPlace) =>
  contradiction(stickBelow(low), stickAtLeast(high), lowPlace, highPlace);

// The rule's own action as the program data names it: campfire craft, a made item, mending.
const craftCampfire = { kind: "craftCampfire" };
const craftRope = { kind: "craft", item: "rope" };
const craftLeggings = { kind: "craft", item: "fiberLeggings" };

function thresholdByAction(needed, action, item = "stick", below = 4) {
  return {
    fault: {
      kind: "threshold",
      item,
      needed,
      neededBy: "action",
      gatherer: "gather",
      below,
    },
    context: { name: NAME, action },
  };
}

function thresholdByCondition(needed, neededBy, item = "stick", below = 4) {
  return {
    fault: {
      kind: "threshold",
      item,
      needed,
      neededBy,
      gatherer: "gather",
      below,
    },
    context: { name: NAME, action: { kind: "wander" } },
  };
}

// Threshold, the rule's own action. The subject is the thing made; the count and its genitive stand after it.
test("a threshold of the action names the thing made and the count of what it needs, then the stop of the gathering", () => {
  // decision: D-305 "At a program rule that surely will not start in the manual map run"
  const { fault, context } = thresholdByAction(6, craftCampfire);
  assert.equal(
    ruleFaultWords(fault, context),
    "Ta reguła nigdy nie ruszy. Ognisko wymaga 6 patyków, a Ala przestaje je zbierać, gdy ma 4.",
  );
});

test("a threshold of an action with no noun of its own takes the action's label as the subject", () => {
  // decision: D-305 "At a program rule that surely will not start in the manual map run"
  const { fault, context } = thresholdByAction(2, { kind: "strike" });
  assert.equal(
    ruleFaultWords(fault, context),
    "Ta reguła nigdy nie ruszy. Uderz wymaga 2 patyków, a Ala przestaje je zbierać, gdy ma 4.",
  );
});

test("a threshold of the action for a made item takes the item's name as the subject, with the count of its piece", () => {
  // decision: D-305 "At a program rule that surely will not start in the manual map run"
  const { fault, context } = thresholdByAction(3, craftRope, "fiber");
  assert.equal(
    ruleFaultWords(fault, context),
    "Ta reguła nigdy nie ruszy. Sznur wymaga 3 włókien, a Ala przestaje je zbierać, gdy ma 4.",
  );
});

test("a made item of the plural gender takes „wymagają” as its verb", () => {
  // decision: D-305 "At a program rule that surely will not start in the manual map run"
  const { fault, context } = thresholdByAction(6, craftLeggings, "fiber");
  assert.equal(
    ruleFaultWords(fault, context),
    "Ta reguła nigdy nie ruszy. Nogawice z włókna wymagają 6 włókien, a Ala przestaje je zbierać, gdy ma 4.",
  );
});

test("lighting a campfire names the lighting as the subject, with the count of sticks it uses", () => {
  // decision: D-305 "At a program rule that surely will not start in the manual map run"
  const { fault, context } = thresholdByAction(
    2,
    { kind: "lightCampfire" },
    "stick",
    2,
  );
  assert.equal(
    ruleFaultWords(fault, context),
    "Ta reguła nigdy nie ruszy. Zapalenie ogniska wymaga 2 patyków, a Ala przestaje je zbierać, gdy ma 2.",
  );
});

test("a threshold of a condition names the count in the form of its number: „czeka na 6 patyków”, „czeka na 3 patyki”", () => {
  // decision: D-305 "At a program rule that surely will not start in the manual map run"
  const six = thresholdByCondition(6, "rule");
  assert.equal(
    ruleFaultWords(six.fault, six.context),
    "Ta reguła nigdy nie ruszy. Czeka na 6 patyków, a Ala przestaje je zbierać, gdy ma 4.",
  );
  const three = thresholdByCondition(3, "rule");
  assert.equal(
    ruleFaultWords(three.fault, three.context),
    "Ta reguła nigdy nie ruszy. Czeka na 3 patyki, a Ala przestaje je zbierać, gdy ma 4.",
  );
});

// Catches a dish counted by its name instead of its portion word in the accusative, and the portion word
// taken in the nominative where the sentence asks for the accusative after „na”.
test("a threshold of a dish counts its portions in the accusative: „czeka na 1 porcję”, „2 porcje”, „5 porcji”", () => {
  // decision: D-305 "At a program rule that surely will not start in the manual map run"
  const one = thresholdByCondition(1, "rule", "mushroomsWithBerries");
  assert.equal(
    ruleFaultWords(one.fault, one.context),
    "Ta reguła nigdy nie ruszy. Czeka na 1 porcję grzybów z jagodami, a Ala przestaje je zbierać, gdy ma 4.",
  );
  const two = thresholdByCondition(2, "rule", "mushroomsWithBerries");
  assert.equal(
    ruleFaultWords(two.fault, two.context),
    "Ta reguła nigdy nie ruszy. Czeka na 2 porcje grzybów z jagodami, a Ala przestaje je zbierać, gdy ma 4.",
  );
  const five = thresholdByCondition(5, "group", "mushroomsWithBerries");
  assert.equal(
    ruleFaultWords(five.fault, five.context),
    "Ta reguła nigdy nie ruszy. Jej grupa czeka na 5 porcji grzybów z jagodami, a Ala przestaje je zbierać, gdy ma 4.",
  );
});

test("a threshold of a condition that the group holds names the group: „Jej grupa czeka na 6 patyków”", () => {
  // decision: D-305 "At a program rule that surely will not start in the manual map run"
  const { fault, context } = thresholdByCondition(6, "group");
  assert.equal(
    ruleFaultWords(fault, context),
    "Ta reguła nigdy nie ruszy. Jej grupa czeka na 6 patyków, a Ala przestaje je zbierać, gdy ma 4.",
  );
});

test("a covering rule that says „Zawsze → Wędruj” is quoted, and the wandering that can nearly always go on is named", () => {
  // decision: D-305 "At a program rule that surely will not start in the manual map run"
  const fault = { kind: "covered", by: "wander" };
  const covering = {
    condition: ALWAYS,
    groupCondition: ALWAYS,
    action: { kind: "wander" },
  };
  assert.equal(
    ruleFaultWords(fault, {
      name: NAME,
      action: { kind: "explore" },
      covering,
    }),
    "Do tej reguły postać nie dojdzie. Wyżej stoi „Zawsze → Wędruj”, a wędrować można prawie zawsze.",
  );
});

test("a covering rule with a condition of its own quotes that condition and says the covering one wins when this one could go", () => {
  // decision: D-305 "At a program rule that surely will not start in the manual map run"
  const fault = { kind: "covered", by: "wander" };
  const covering = {
    condition: stickBelow(8),
    groupCondition: ALWAYS,
    action: { kind: "wander" },
  };
  assert.equal(
    ruleFaultWords(fault, {
      name: NAME,
      action: { kind: "explore" },
      covering,
    }),
    "Do tej reguły postać nie dojdzie. Wyżej stoi „Zapas poniżej 8 szt. · Patyk → Wędruj”. Zawsze, gdy ta reguła mogłaby ruszyć, wygrywa tamta.",
  );
});

test("where the covering rule is „Zawsze” and its group is not, the quote takes the group's condition", () => {
  // decision: D-305 "At a program rule that surely will not start in the manual map run"
  const fault = { kind: "covered", by: "wander" };
  const covering = {
    condition: ALWAYS,
    groupCondition: stickBelow(8),
    action: { kind: "wander" },
  };
  assert.equal(
    ruleFaultWords(fault, {
      name: NAME,
      action: { kind: "explore" },
      covering,
    }),
    "Do tej reguły postać nie dojdzie. Wyżej stoi „Zapas poniżej 8 szt. · Patyk → Wędruj”. Zawsze, gdy ta reguła mogłaby ruszyć, wygrywa tamta.",
  );
});

test("where the rule and its group both have a condition, the quote joins them with „i”", () => {
  // decision: D-305 "At a program rule that surely will not start in the manual map run"
  const fault = { kind: "covered", by: "wander" };
  const covering = {
    condition: stickAtLeast(2),
    groupCondition: stickBelow(8),
    action: { kind: "wander" },
  };
  assert.equal(
    ruleFaultWords(fault, {
      name: NAME,
      action: { kind: "explore" },
      covering,
    }),
    "Do tej reguły postać nie dojdzie. Wyżej stoi „Zapas poniżej 8 szt. · Patyk i Zapas co najmniej 2 szt. · Patyk → Wędruj”. Zawsze, gdy ta reguła mogłaby ruszyć, wygrywa tamta.",
  );
});

test("a group condition that is a list joined with „lub” is quoted in round brackets, as the row writes it", () => {
  const fault = { kind: "covered", by: "wander" };
  const covering = {
    condition: stickAtLeast(3),
    groupCondition: {
      connective: "any",
      parts: [stickBelow(8), stickAtLeast(2)],
    },
    action: { kind: "wander" },
  };
  assert.equal(
    ruleFaultWords(fault, {
      name: NAME,
      action: { kind: "explore" },
      covering,
    }),
    "Do tej reguły postać nie dojdzie. Wyżej stoi „(Zapas poniżej 8 szt. · Patyk lub Zapas co najmniej 2 szt. · Patyk) i Zapas co najmniej 3 szt. · Patyk → Wędruj”. Zawsze, gdy ta reguła mogłaby ruszyć, wygrywa tamta.",
  );
});

test("a single condition joined with „lub” is quoted with no brackets, as the row writes it", () => {
  // decision: D-288 "The row of a rule and the header of a rule group show a condition of several as one sentence that wraps with the width"
  const any = {
    connective: "any",
    parts: [stickBelow(8), stickAtLeast(2)],
  };
  const quote =
    "Do tej reguły postać nie dojdzie. Wyżej stoi „Zapas poniżej 8 szt. · Patyk lub Zapas co najmniej 2 szt. · Patyk → Wędruj”. Zawsze, gdy ta reguła mogłaby ruszyć, wygrywa tamta.";
  for (const [condition, groupCondition] of [
    [any, ALWAYS],
    [ALWAYS, any],
  ]) {
    const covering = { condition, groupCondition, action: { kind: "wander" } };
    assert.equal(
      ruleFaultWords(
        { kind: "covered", by: "wander" },
        { name: NAME, action: { kind: "explore" }, covering },
      ),
      quote,
    );
  }
});

test("a contradiction inside the rule names both numbers, the lower one first", () => {
  // decision: D-305 "At a program rule that surely will not start in the manual map run"
  const fault = stockContradiction(4, 6);
  assert.equal(
    ruleFaultWords(fault, { name: NAME, action: { kind: "wander" } }),
    "Ta reguła nigdy nie ruszy. Zapas patyków nie może być naraz poniżej 4 i co najmniej 6.",
  );
});

test("a contradiction between the group's condition and the rule's: the group works below 4, the rule waits for at least 6", () => {
  // decision: D-305 "At a program rule that surely will not start in the manual map run"
  const fault = stockContradiction(4, 6, "group", "rule");
  assert.equal(
    ruleFaultWords(fault, { name: NAME, action: { kind: "wander" } }),
    "Ta reguła nigdy nie ruszy. Jej grupa działa przy zapasie patyków poniżej 4, a reguła czeka na co najmniej 6.",
  );
});

test("a contradiction between the group's condition and the rule's: the group waits for at least 6, the rule works below 4", () => {
  // decision: D-305 "At a program rule that surely will not start in the manual map run"
  const fault = stockContradiction(4, 6, "rule", "group");
  assert.equal(
    ruleFaultWords(fault, { name: NAME, action: { kind: "wander" } }),
    "Ta reguła nigdy nie ruszy. Jej grupa czeka na co najmniej 6 patyków, a reguła działa przy zapasie poniżej 4.",
  );
});

test("a contradiction inside the group's condition names the condition of the group", () => {
  // decision: D-305 "At a program rule that surely will not start in the manual map run"
  const fault = stockContradiction(4, 6, "group", "group");
  assert.equal(
    ruleFaultWords(fault, { name: NAME, action: { kind: "wander" } }),
    "Ta reguła nigdy nie ruszy. W warunku jej grupy zapas patyków nie może być naraz poniżej 4 i co najmniej 6.",
  );
});

const NEVER = "Ta reguła nigdy nie ruszy.";
const below = (kind, value, rest = {}) => ({ kind, ...rest, value });
const from = (kind, value, rest = {}) => ({
  ...below(kind, value, rest),
  opposite: true,
});
const empty = (place) => ({ kind: "emptyPlace", place });
const taken = (place) => ({ ...empty(place), opposite: true });
const AWAY = { kind: "awayFromCampfire" };
const HERE = { kind: "awayFromCampfire", opposite: true };

const wordsOf = (fault) =>
  ruleFaultWords(fault, { name: NAME, action: { kind: "wander" } });

// decision: D-305 "Conditions can never hold together also where a condition stands with its own opposite and no value fulfils both, at every condition that has two directions"
test("a condition with a number and its opposite are named by the condition and both numbers", async (t) => {
  const cases = [
    ["healthBelow", "Zdrowie", 30, 50, "30", "50"],
    ["temperatureBelow", "Temperatura", 35, 36.5, "35", "36,5"],
    ["satietyBelow", "Sytość", 30, 50, "30", "50"],
    ["natureEnergyBelow", "Energia natury", 30, 50, "30", "50"],
    ["opponentHealthBelow", "Zdrowie przeciwnika", 30, 50, "30", "50"],
    ["campfireLeftBelow", "Czas palenia ogniska", 30, 50, "30", "50"],
    ["attackPossibleWithin", "Czas do możliwej napaści", 30, 50, "30", "50"],
  ];
  for (const [kind, label, low, high, lowText, highText] of cases)
    await t.test(kind, () => {
      const rest = `nie może być naraz poniżej ${lowText} i co najmniej ${highText}.`;
      const [plain, opposite] = [below(kind, low), from(kind, high)];
      assert.equal(
        wordsOf(contradiction(plain, opposite)),
        `${NEVER} ${label} ${rest}`,
      );
      assert.equal(
        wordsOf(contradiction(plain, opposite, "group", "group")),
        `${NEVER} W warunku jej grupy ${label.toLowerCase()} ${rest}`,
      );
    });
});

test("the free places, a resource on the tile, the gear and a campfire have sentences of their own", async (t) => {
  const stickHere = { resource: "stick" };
  const cases = [
    [
      "free places",
      [below("backpackRoomBelow", 1), from("backpackRoomBelow", 3)],
      "Wolnych miejsc w plecaku nie może być naraz poniżej 1 i co najmniej 3.",
      "wolnych miejsc w plecaku nie może być naraz poniżej 1 i co najmniej 3.",
    ],
    [
      "a resource on the tile",
      [below("hereBelow", 1, stickHere), from("hereBelow", 3, stickHere)],
      "Patyk: na kafelku postaci nie może leżeć naraz mniej niż 1 szt. i co najmniej 3 szt.",
      "patyk: na kafelku postaci nie może leżeć naraz mniej niż 1 szt. i co najmniej 3 szt.",
    ],
    [
      "a feminine place",
      [empty("pocket"), taken("pocket")],
      "Kieszeń nie może być naraz pusta i zajęta.",
      "kieszeń nie może być naraz pusta i zajęta.",
    ],
    [
      "a masculine place",
      [empty("torso"), taken("torso")],
      "Tułów nie może być naraz pusty i zajęty.",
      "tułów nie może być naraz pusty i zajęty.",
    ],
    [
      "the legs",
      [empty("legs"), taken("legs")],
      "Nogi nie mogą być naraz puste i zajęte.",
      "nogi nie mogą być naraz puste i zajęte.",
    ],
    [
      "the back",
      [empty("back"), taken("back")],
      "Plecy nie mogą być naraz puste i zajęte.",
      "plecy nie mogą być naraz puste i zajęte.",
    ],
    [
      "a campfire here",
      [AWAY, HERE],
      "Ognisko nie może naraz tutaj być i nie być.",
      "ognisko nie może naraz tutaj być i nie być.",
    ],
  ];
  for (const [name, [plain, opposite], alone, grouped] of cases)
    await t.test(name, () => {
      assert.equal(
        wordsOf(contradiction(plain, opposite)),
        `${NEVER} ${alone}`,
      );
      assert.equal(
        wordsOf(contradiction(plain, opposite, "group", "group")),
        `${NEVER} W warunku jej grupy ${grouped}`,
      );
    });
});

test("one side in the group and one in the rule quote both conditions, the group's first", () => {
  const plain = below("healthBelow", 30);
  const opposite = from("healthBelow", 50);
  assert.equal(
    wordsOf(contradiction(plain, opposite, "group", "rule")),
    `${NEVER} Jej grupa działa przy warunku „Zdrowie poniżej 30 pkt”, a reguła przy warunku „Zdrowie co najmniej 50 pkt”.`,
  );
  assert.equal(
    wordsOf(contradiction(plain, opposite, "rule", "group")),
    `${NEVER} Jej grupa działa przy warunku „Zdrowie co najmniej 50 pkt”, a reguła przy warunku „Zdrowie poniżej 30 pkt”.`,
  );
});

test("„Zapas” from a number up takes the sentences of the stock", () => {
  const opposite = from("itemBelow", 6, { item: "stick" });
  assert.equal(
    wordsOf(contradiction(stickBelow(4), opposite)),
    `${NEVER} Zapas patyków nie może być naraz poniżej 4 i co najmniej 6.`,
  );
});

test("the mark of a rule and the mark of a folded group carry their own words", () => {
  // decision: D-305 "At a program rule that surely will not start in the manual map run"
  assert.equal(FAULT_MARK_RULE, "Dlaczego ta reguła nie ruszy");
  assert.equal(FAULT_MARK_GROUP, "Dlaczego reguła tej grupy nie ruszy");
});

test("the name of the character enters the threshold sentences as it is, in the nominative, and no word follows a sex", () => {
  // decision: D-530 "The character's name enters a text of the tutorial (D-482) only in the nominative, and the text holds no word that changes with the sex of the character or of the player"
  const { fault } = thresholdByCondition(6, "rule");
  assert.equal(
    ruleFaultWords(fault, { name: "Ewa", action: { kind: "wander" } }),
    "Ta reguła nigdy nie ruszy. Czeka na 6 patyków, a Ewa przestaje je zbierać, gdy ma 4.",
  );
});

// Catches a rule „Opraw” with no carcass on the lists explained without the list to write on, or without
// saying when the writing takes effect.
test("a carcass on neither list is explained by the list „Wynieś” and the next map run", () => {
  // decision: D-1315 "Its explanation says that the carcass has to be written on the list „Wynieś” and that this works from the next map run."
  for (const [item, carcass] of [
    ["wolfCarcass", "tuszę wilka"],
    ["bearCarcass", "tuszę niedźwiedzia"],
  ])
    assert.equal(
      ruleFaultWords(
        { kind: "notBrought" },
        { name: NAME, action: { kind: "dress", item } },
      ),
      `Ta reguła nigdy nie ruszy. Trzeba wpisać ${carcass} na listę „Wynieś”. Zadziała to od następnego przejścia.`,
    );
});

// Catches a fault of a kind with no words of its own explained by the sentence of another kind.
test("a fault of a kind with no words is refused", () => {
  assert.throws(
    () =>
      ruleFaultWords(
        { kind: "unheardOf" },
        { name: NAME, action: { kind: "wander" } },
      ),
    /unheardOf/,
  );
});
