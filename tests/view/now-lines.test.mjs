// The parts of the rows „Teraz” and „Potem” of the screen of a map run (D-334, D-335, D-291, D-292),
// from what `nowAndNext` names and the program of the copy. The input is written out by hand, so
// each case states the words it expects (D-73) and does not run the simulation; the function of the
// simulation has its own cases in tests/sim/rule-signs.test.mjs.
import assert from "node:assert/strict";
import { test } from "node:test";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { archetypeWords } from "../../dist/browser/view/archetype-words.js";
import { NEXT_LABEL, nowRows } from "../../dist/browser/view/now-lines.js";

const ALWAYS = { kind: "always" };
const STICK = { kind: "gather", resource: "stick" };
const EXPLORE = { kind: "explore" };
const KICK = { kind: "kick" };
const CRAFT_BANDAGE = { kind: "craft", item: "bandage" };
const TEND_BANDAGE = { kind: "tend", item: "bandage" };

/**
 * A program of two groups whose rule ids do not follow their places: rule 9 is the first of the
 * second group, rule 3 the third of the first.
 */
const PROGRAM = {
  groups: [
    {
      id: 1,
      name: "Pierwsza",
      condition: ALWAYS,
      rules: [
        { id: 5, condition: ALWAYS, action: EXPLORE },
        { id: 6, condition: ALWAYS, action: KICK },
        { id: 3, condition: ALWAYS, action: EXPLORE },
      ],
    },
    {
      id: 2,
      name: "Druga",
      condition: ALWAYS,
      rules: [
        { id: 9, condition: ALWAYS, action: STICK },
        { id: 10, condition: ALWAYS, action: CRAFT_BANDAGE },
        { id: 11, condition: ALWAYS, action: TEND_BANDAGE },
      ],
    },
  ],
  tripPlan: { take: [], bring: [] },
  nextGroupId: 3,
  nextRuleId: 12,
};

const NO_NEXT = { kind: "none" };
const NEXT_9 = { kind: "rule", ruleId: 9, action: STICK };

const MAGE = archetypeWords("elementalMage");
const nowOf = (now, next = NO_NEXT) =>
  nowRows({ now, next }, PROGRAM, false, MAGE).now;
const nextOf = (next, now = { kind: "wait" }) =>
  nowRows({ now, next }, PROGRAM, false, MAGE).next;

// Catches a number counted from the rule's id and not from its place in the program, the words of the
// header („Zbiera: patyk”) in place of the words of the rule's row, a missing icon, or minutes written
// without "z" the whole.
test("Teraz names an action under way with the icon of the action, the words of the rule's row and, at the right, the rule's number as the editor numbers it and the minutes", () => {
  // decision: D-334 "While the character carries out an action the row holds the icon of the action and the action as the row of its program rule writes it, such as „Zbierz — Patyk”, at its right the number of the program rule the action comes from and the minutes of the action"
  // decision: D-291 "Each action has one icon, which stands for it in a program rule's row, in its cell of the pick, over the character's head, in the rows „Teraz” and „Potem” under the scene and on the screen Wiedza, above its name on a tile and beside its name in its card; an action with a target shows the icon of the action, never one of its target"
  const row = nowOf({
    kind: "action",
    ruleId: 9,
    action: STICK,
    minutesLeft: 3,
    minutes: 5,
  });
  assert.deepEqual(row, {
    icon: { icon: "gather", plate: "move" },
    text: "Zbierz — Patyk",
    role: "text",
    right: "reguła 2.1 · zostało 3 z 5 min",
  });
  const third = nowOf({
    kind: "action",
    ruleId: 3,
    action: EXPLORE,
    minutesLeft: 20,
    minutes: 20,
  });
  assert.equal(third.right, "reguła 1.3 · zostało 20 z 20 min");
  assert.equal(third.text, "Eksploruj");
  assert.deepEqual(third.icon, { icon: "explore", plate: "move" });
});

// Catches a number or the minutes left out of the right-hand text, or the rule that is gone from the
// copy making the whole row fail: the copy can lose the rule while its action goes on.
test("Teraz keeps the minutes of an action whose rule the copy no longer holds, and names no rule", () => {
  // decision: D-334 "While the character carries out an action the row holds the icon of the action and the action as the row of its program rule writes it, such as „Zbierz — Patyk”, at its right the number of the program rule the action comes from and the minutes of the action"
  const row = nowOf({
    kind: "action",
    ruleId: 99,
    action: STICK,
    minutesLeft: 3,
    minutes: 5,
  });
  assert.equal(row.text, "Zbierz — Patyk");
  assert.equal(row.right, "zostało 3 z 5 min");
});

// Catches a wait with an icon, a rule or minutes beside it.
test("Teraz names a wait by the words of the game and nothing at its right", () => {
  // decision: D-334 "While the character waits the row reads „Czeka — żadna reguła nie pasuje”"
  assert.deepEqual(nowOf({ kind: "wait" }), {
    icon: null,
    text: "Czeka — żadna reguła nie pasuje",
    role: "text",
    right: null,
  });
});

// Catches an icon, a rule's number or minutes beside the fight, or the creature in the wrong case.
test("Teraz in the minutes of an attack says the fight alone, with the creature in the case of „z”", () => {
  // decision: D-147 "„Teraz” reads „Walczy z wilkiem” from the minute of an attack through the minute before its resolution, and from the resolution minute it says what the character does, as in every other minute, while death or completion takes precedence and combat death reads „{archetyp} zginął w walce”, {archetyp} being the word of the character's archetype as D-334 gives it"
  // decision: D-334 "In the minutes of an attack before the minute of its resolution the row holds „Walczy z wilkiem” alone"
  assert.deepEqual(nowOf({ kind: "combat", creatureId: "wolf" }), {
    icon: null,
    text: "Walczy z wilkiem",
    role: "text",
    right: null,
  });
});

// Catches the bear's name read by the rule of the ending „k” (its name ends in „ź”, so that rule gives
// „niedźwiedź”), or a bear's form written into the view in place of the creature's data.
test("Teraz in the minutes of an attack by a bear says „Walczy z niedźwiedziem”, the form of its data", () => {
  // decision: D-147 "„Teraz” reads „Walczy z wilkiem” from the minute of an attack through the minute before its resolution, and from the resolution minute it says what the character does, as in every other minute, while death or completion takes precedence and combat death reads „{archetyp} zginął w walce”, {archetyp} being the word of the character's archetype as D-334 gives it"
  // decision: D-334 "In the minutes of an attack before the minute of its resolution the row holds „Walczy z wilkiem” alone"
  assert.deepEqual(nowOf({ kind: "combat", creatureId: "bear" }), {
    icon: null,
    text: "Walczy z niedźwiedziem",
    role: "text",
    right: null,
  });
});

// Catches the fox's name read in the nominative or built by the view's own rule in place of the
// field of its data.
test("„Teraz” in the minutes of an attack by the fox says „Walczy z lisem”", () => {
  // decision: D-147 "„Teraz” reads „Walczy z wilkiem” from the minute of an attack through the minute before its resolution, and from the resolution minute it says what the character does, as in every other minute, while death or completion takes precedence and combat death reads „{archetyp} zginął w walce”, {archetyp} being the word of the character's archetype as D-334 gives it"
  // decision: D-334 "In the minutes of an attack before the minute of its resolution the row holds „Walczy z wilkiem” alone"
  assert.deepEqual(nowOf({ kind: "combat", creatureId: "fox" }), {
    icon: null,
    text: "Walczy z lisem",
    role: "text",
    right: null,
  });
});

// Catches a view that keeps the form of the case in its own table, or a rule of the name's ending, in
// place of the field of the creature's data: the made-up form on the wolf's entry must reach the row,
// and the entry is put back as it was after the case, also when the row fails.
test("Teraz in the minutes of an attack takes the form of „z” from the field of the creature's data", () => {
  // decision: D-147 "„Teraz” reads „Walczy z wilkiem” from the minute of an attack through the minute before its resolution, and from the resolution minute it says what the character does, as in every other minute, while death or completion takes precedence and combat death reads „{archetyp} zginął w walce”, {archetyp} being the word of the character's archetype as D-334 gives it"
  const before = CREATURES.wolf.nameWith;
  CREATURES.wolf.nameWith = "zmyślonym";
  try {
    assert.equal(
      nowOf({ kind: "combat", creatureId: "wolf" }).text,
      "Walczy z zmyślonym",
    );
  } finally {
    CREATURES.wolf.nameWith = before;
  }
  assert.equal(
    nowOf({ kind: "combat", creatureId: "wolf" }).text,
    "Walczy z wilkiem",
  );
});

// Catches a cause worded alike for two deaths, or a cause in a signal role (D-334: not `danger`).
test("Teraz after a death says its cause in the role text, for each of the three causes", () => {
  // decision: D-147 "„Teraz” reads „Walczy z wilkiem” from the minute of an attack through the minute before its resolution, and from the resolution minute it says what the character does, as in every other minute, while death or completion takes precedence and combat death reads „{archetyp} zginął w walce”, {archetyp} being the word of the character's archetype as D-334 gives it"
  // decision: D-334 "After the end of the map run it holds no bar either: after a completion it reads the completion text D-132 gives, and after a character's death the cause of the death in the role `text`"
  const said = ["cold", "hunger", "combat"].map((cause) => {
    const row = nowOf({ kind: "death", cause });
    assert.equal(row.role, "text", cause);
    assert.equal(row.icon, null, cause);
    assert.equal(row.right, null, cause);
    return row.text;
  });
  assert.deepEqual(said, [
    "Mag zamarzł",
    "Mag umarł z głodu",
    "Mag zginął w walce",
  ]);
});

// Catches a completion text of the code and not of the map, or a completion not in `positive`.
test("Teraz after a completion says the text of the map in the role positive", () => {
  // decision: D-132 "After a completion the screen stays on the state of the game minute of the completion and time stands still for that map run, and „Teraz” reads the map's completion text, in Las „Las rozwiązany” and in Las — głębiej „Las — głębiej rozwiązany”, in the role `positive`"
  // decision: D-334 "In the minutes of an attack before the minute of its resolution the row holds „Walczy z wilkiem” alone"
  assert.deepEqual(
    nowOf({ kind: "completion", text: "Las — głębiej rozwiązany" }),
    {
      icon: null,
      text: "Las — głębiej rozwiązany",
      role: "positive",
      right: null,
    },
  );
});

// Catches a label other than „Potem”, an icon of the target in place of the action, or a number that
// does not follow the editor's.
test("Potem names the rule with its icon, the words of its row and, at the right, its number", () => {
  // decision: D-335 "Under „Teraz”, in the frame „Teraz / Potem” (D-334), the row „Potem” holds the word „Potem” in the role `positive`, the icon and the action of the program rule that the game picks when the action under way ends"
  // decision: D-291 "Each action has one icon, which stands for it in a program rule's row, in its cell of the pick, over the character's head, in the rows „Teraz” and „Potem” under the scene and on the screen Wiedza, above its name on a tile and beside its name in its card; an action with a target shows the icon of the action, never one of its target"
  assert.equal(NEXT_LABEL, "Potem");
  assert.deepEqual(nextOf(NEXT_9), {
    icon: { icon: "gather", plate: "move" },
    text: "Zbierz — Patyk",
    role: "text",
    right: "reguła 2.1",
  });
  assert.deepEqual(nextOf({ kind: "rule", ruleId: 6, action: KICK }), {
    icon: { icon: "kick", plate: "combat" },
    text: "Kopnij",
    role: "text",
    right: "reguła 1.2",
  });
});

// Catches the line of no winner in a role other than `warning` (D-335: not `danger`), or with an
// icon or a number.
test("Potem with no winning rule says the character will stand, in the role warning", () => {
  // decision: D-335 "Where no rule is picked, the row reads „żadna reguła nie pasuje — postać stanie” in the role `warning`"
  assert.deepEqual(nextOf(NO_NEXT), {
    icon: null,
    text: "żadna reguła nie pasuje — postać stanie",
    role: "warning",
    right: null,
  });
});

// Catches a Potem that follows Teraz, or goes empty, after an end: it is drawn from its own part.
test("Potem does not depend on what Teraz says: after a death it still names the winning rule", () => {
  // decision: D-335 "On the screen after the end of a map run it names the rule that wins at the stopped game minute"
  const rows = nowRows(
    { now: { kind: "death", cause: "cold" }, next: NEXT_9 },
    PROGRAM,
    false,
    MAGE,
  );
  assert.equal(rows.now.text, "Mag zamarzł");
  assert.equal(rows.next.text, "Zbierz — Patyk");
  assert.equal(rows.next.right, "reguła 2.1");
});

// Catches the verb alone („Wytwórz”) or the target's words of the data's key („bandage”) in the rows,
// a price in brackets in them, or the icon of the target in place of the icon of the verb.
test("Teraz and Potem name „Wytwórz” and „Opatrz” with their target in the words of the rule's row, with the icon of the verb and no price", () => {
  // decision: D-334 "While the character carries out an action the row holds the icon of the action and the action as the row of its program rule writes it, such as „Zbierz — Patyk”, at its right the number of the program rule the action comes from and the minutes of the action"
  // decision: D-335 "Under „Teraz”, in the frame „Teraz / Potem” (D-334), the row „Potem” holds the word „Potem” in the role `positive`, the icon and the action of the program rule that the game picks when the action under way ends"
  // decision: D-291 "Each action has one icon, which stands for it in a program rule's row, in its cell of the pick, over the character's head, in the rows „Teraz” and „Potem” under the scene and on the screen Wiedza, above its name on a tile and beside its name in its card; an action with a target shows the icon of the action, never one of its target"
  assert.deepEqual(
    nowOf({
      kind: "action",
      ruleId: 10,
      action: CRAFT_BANDAGE,
      minutesLeft: 4,
      minutes: 10,
    }),
    {
      icon: { icon: "craft", plate: "crafting" },
      text: "Wytwórz — Opatrunek",
      role: "text",
      right: "reguła 2.2 · zostało 4 z 10 min",
    },
  );
  assert.deepEqual(
    nowOf({
      kind: "action",
      ruleId: 11,
      action: TEND_BANDAGE,
      minutesLeft: 10,
      minutes: 10,
    }),
    {
      icon: { icon: "tend", plate: "combat" },
      text: "Opatrz — Opatrunek",
      role: "text",
      right: "reguła 2.3 · zostało 10 z 10 min",
    },
  );
  assert.deepEqual(nextOf({ kind: "rule", ruleId: 11, action: TEND_BANDAGE }), {
    icon: { icon: "tend", plate: "combat" },
    text: "Opatrz — Opatrunek",
    role: "text",
    right: "reguła 2.3",
  });
  assert.equal(
    nextOf({ kind: "rule", ruleId: 10, action: CRAFT_BANDAGE }).text,
    "Wytwórz — Opatrunek",
  );
});
