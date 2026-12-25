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
const stickAtLeast = (value) => ({ kind: "itemAtLeast", item: "stick", value });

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
    "Do tej reguły postać nie dojdzie. Wyżej stoi „Zapas poniżej 8 szt. · Patyk i Mam co najmniej 2 szt. · Patyk → Wędruj”. Zawsze, gdy ta reguła mogłaby ruszyć, wygrywa tamta.",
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
    "Do tej reguły postać nie dojdzie. Wyżej stoi „(Zapas poniżej 8 szt. · Patyk lub Mam co najmniej 2 szt. · Patyk) i Mam co najmniej 3 szt. · Patyk → Wędruj”. Zawsze, gdy ta reguła mogłaby ruszyć, wygrywa tamta.",
  );
});

test("a single condition joined with „lub” is quoted with no brackets, as the row writes it", () => {
  // decision: D-288 "The row of a rule and the header of a rule group show a condition of several as one sentence that wraps with the width"
  const any = {
    connective: "any",
    parts: [stickBelow(8), stickAtLeast(2)],
  };
  const quote =
    "Do tej reguły postać nie dojdzie. Wyżej stoi „Zapas poniżej 8 szt. · Patyk lub Mam co najmniej 2 szt. · Patyk → Wędruj”. Zawsze, gdy ta reguła mogłaby ruszyć, wygrywa tamta.";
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
  const fault = {
    kind: "contradictory",
    item: "stick",
    below: { value: 4, place: "rule" },
    atLeast: { value: 6, place: "rule" },
  };
  assert.equal(
    ruleFaultWords(fault, { name: NAME, action: { kind: "wander" } }),
    "Ta reguła nigdy nie ruszy. Zapas patyków nie może być naraz poniżej 4 i co najmniej 6.",
  );
});

test("a contradiction between the group's condition and the rule's: the group works below 4, the rule waits for at least 6", () => {
  // decision: D-305 "At a program rule that surely will not start in the manual map run"
  const fault = {
    kind: "contradictory",
    item: "stick",
    below: { value: 4, place: "group" },
    atLeast: { value: 6, place: "rule" },
  };
  assert.equal(
    ruleFaultWords(fault, { name: NAME, action: { kind: "wander" } }),
    "Ta reguła nigdy nie ruszy. Jej grupa działa przy zapasie patyków poniżej 4, a reguła czeka na co najmniej 6.",
  );
});

test("a contradiction between the group's condition and the rule's: the group waits for at least 6, the rule works below 4", () => {
  // decision: D-305 "At a program rule that surely will not start in the manual map run"
  const fault = {
    kind: "contradictory",
    item: "stick",
    below: { value: 4, place: "rule" },
    atLeast: { value: 6, place: "group" },
  };
  assert.equal(
    ruleFaultWords(fault, { name: NAME, action: { kind: "wander" } }),
    "Ta reguła nigdy nie ruszy. Jej grupa czeka na co najmniej 6 patyków, a reguła działa przy zapasie poniżej 4.",
  );
});

test("a contradiction inside the group's condition names the condition of the group", () => {
  // decision: D-305 "At a program rule that surely will not start in the manual map run"
  const fault = {
    kind: "contradictory",
    item: "stick",
    below: { value: 4, place: "group" },
    atLeast: { value: 6, place: "group" },
  };
  assert.equal(
    ruleFaultWords(fault, { name: NAME, action: { kind: "wander" } }),
    "Ta reguła nigdy nie ruszy. W warunku jej grupy zapas patyków nie może być naraz poniżej 4 i co najmniej 6.",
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
