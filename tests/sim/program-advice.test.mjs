// The advice that a program's layout invites (D-1190, D-1191): a long rule group, and the same rules in a second
// place. The expected values are written out by hand from the two decisions.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  longGroupAdvice,
  sameRulesAdvice,
} from "../../dist/browser/sim/program-advice.js";
import { assertSameCourse, course, twinNumbers } from "./program-course.mjs";
import {
  ALWAYS,
  EXPLORE,
  WANDER,
  below,
  functionOf,
  gameWith,
  programOf,
  rule,
  saved,
} from "./function-fixture.mjs";

const HUNGRY = below("satietyBelow", 30);
const eat = (item) => ({ kind: "eat", item });
const gather = (resource) => ({ kind: "gather", resource });
const few = (item, value) => ({ kind: "itemBelow", item, value });
const USE_4 = { use: 4 };

/** The three rules that stand in two places: the same conditions and actions, in the same order. */
const THREE = [
  rule(1, HUNGRY, eat("berry")),
  rule(2, ALWAYS, WANDER),
  rule(3, ALWAYS, EXPLORE),
];
/** The same three rules with other numbers: a copy made in another place. */
const THREE_COPY = [
  rule(21, HUNGRY, eat("berry")),
  rule(22, ALWAYS, WANDER),
  rule(23, ALWAYS, EXPLORE),
];
const OTHER = rule(9, ALWAYS, gather("stick"));

/** A list of rules of `count` rules with plain actions, numbered from `first`. */
function rulesFrom(first, count) {
  return Array.from({ length: count }, (_, index) =>
    rule(first + index, ALWAYS, index % 2 === 0 ? EXPLORE : WANDER),
  );
}

test("a rule group of seven rules gives no long-group advice, and of eight it gives it", () => {
  // decision: D-1190 "When an editing of a program rule or of a rule group closes (D-288) and a rule group of the program on the screen holds at least eight program rules"
  assert.equal(longGroupAdvice(programOf(rulesFrom(1, 7))), null);
  assert.deepEqual(longGroupAdvice(programOf(rulesFrom(1, 8))), {
    groupId: 1,
    count: 8,
  });
});

test("a use of a function counts as one rule of the long group", () => {
  // decision: D-1190 "When an editing of a program rule or of a rule group closes (D-288) and a rule group of the program on the screen holds at least eight program rules, a use of a function (D-1141) counted as one, a step of the tutorial (D-482) advises splitting that group so that the program acts as before: a new rule group with the same condition right below it, and the last rules moved there in the same order"
  const seven = rulesFrom(1, 7);
  const withUse = [...seven, rule(8, ALWAYS, USE_4)];
  assert.deepEqual(longGroupAdvice(programOf(withUse)), {
    groupId: 1,
    count: 8,
  });
  assert.equal(longGroupAdvice(programOf(seven)), null);
});

test("the long-group advice names the first long group from the top", () => {
  const program = programOf(rulesFrom(1, 3), rulesFrom(4, 9), rulesFrom(13, 8));
  assert.deepEqual(longGroupAdvice(program), { groupId: 2, count: 9 });
});

test("the same rules fill a whole group of the program shown and stand in another program of its kind: the advice names that program", () => {
  // decision: D-1191 "When an editing of a program rule or of a rule group closes (D-288) and all the program rules of a rule group of the program on the screen, at least three, stand in a second place too, directly one after another, in the same order, with the same conditions and actions"
  const shown = programOf(THREE);
  const other = saved(2, "Eksperymenty", programOf([OTHER], THREE_COPY));
  assert.deepEqual(sameRulesAdvice(shown, "map", [other]), {
    groupId: 1,
    count: 3,
    place: { kind: "program", programId: 2, name: "Eksperymenty" },
  });
});

test("a camp program is no second place of a map program", () => {
  // decision: D-1191 "The second place is any part of a rule group in another program of the player of the same kind (D-991)"
  const shown = programOf(THREE);
  const camp = saved(2, "Obóz", programOf([OTHER], THREE_COPY), "camp");
  assert.equal(sameRulesAdvice(shown, "map", [camp]), null);
});

test("of several programs that fit, the first of the list is named", () => {
  // decision: D-1191 "Of several such places the step names the first program of the list that fits, and only where none fits the first group of the same program that does"
  const shown = programOf(THREE);
  const none = saved(2, "Puste", programOf([OTHER]));
  const first = saved(3, "Pierwszy", programOf([OTHER], THREE_COPY));
  const second = saved(4, "Drugi", programOf(THREE_COPY));
  assert.deepEqual(sameRulesAdvice(shown, "map", [none, first, second]).place, {
    kind: "program",
    programId: 3,
    name: "Pierwszy",
  });
  // Another group of the program shown fits too, and the program is still named.
  const twice = programOf(THREE, THREE_COPY);
  assert.equal(sameRulesAdvice(twice, "map", [first]).place.kind, "program");
});

test("the same rules may stand in the middle of a longer group of another program", () => {
  // decision: D-1191 "The second place is any part of a rule group in another program of the player of the same kind (D-991) or in another rule group of the same program, whatever the conditions of the two groups"
  const shown = programOf(THREE);
  const longer = [OTHER, ...THREE_COPY, rule(30, ALWAYS, WANDER)];
  const other = saved(2, "Eksperymenty", programOf(longer));
  assert.deepEqual(sameRulesAdvice(shown, "map", [other]).place, {
    kind: "program",
    programId: 2,
    name: "Eksperymenty",
  });
});

test("with no fitting program, the first other group of the same program is named, by its name", () => {
  // decision: D-1191 "Of several such places the step names the first program of the list that fits, and only where none fits the first group of the same program that does"
  const shown = programOf(THREE, THREE_COPY);
  assert.deepEqual(sameRulesAdvice(shown, "map", []), {
    groupId: 1,
    count: 3,
    place: { kind: "group", groupId: 2, name: "Grupa", number: 2 },
  });
  const third = THREE.map((each) => ({ ...each, id: each.id + 40 }));
  const thrice = programOf(THREE, THREE_COPY, third);
  assert.equal(sameRulesAdvice(thrice, "map", []).place.groupId, 2);
});

test("a group without a name is named by its number in the program", () => {
  // A group without a name is named by its number in the program.
  const second = { ...programOf(THREE, THREE_COPY).groups[1], name: "  " };
  const shown = {
    ...programOf(THREE),
    groups: [programOf(THREE).groups[0], second],
  };
  assert.deepEqual(sameRulesAdvice(shown, "map", []).place, {
    kind: "group",
    groupId: 2,
    name: "",
    number: 2,
  });
});

test("another order of the same rules, or one rule with another condition or action, makes no same-rules advice", () => {
  // decision: D-1191 "When an editing of a program rule or of a rule group closes (D-288) and all the program rules of a rule group of the program on the screen, at least three, stand in a second place too, directly one after another, in the same order, with the same conditions and actions"
  const shown = programOf(THREE);
  const reversed = saved(2, "Odwrotnie", programOf([...THREE_COPY].reverse()));
  const changed = saved(
    3,
    "Inny warunek",
    programOf([
      rule(21, HUNGRY, eat("berry")),
      rule(22, below("satietyBelow", 31), WANDER),
      rule(23, ALWAYS, EXPLORE),
    ]),
  );
  assert.equal(sameRulesAdvice(shown, "map", [reversed]), null);
  assert.equal(sameRulesAdvice(shown, "map", [changed]), null);
  const acting = saved(
    4,
    "Inna czynność",
    programOf([
      rule(21, HUNGRY, eat("berry")),
      rule(22, ALWAYS, WANDER),
      rule(23, ALWAYS, gather("stick")),
    ]),
  );
  assert.equal(sameRulesAdvice(shown, "map", [acting]), null);
});

test("two rules alike, or a group of four of which only three stand in another place, give no advice", () => {
  // decision: D-1191 "When an editing of a program rule or of a rule group closes (D-288) and all the program rules of a rule group of the program on the screen, at least three"
  const two = programOf(THREE.slice(0, 2));
  assert.equal(
    sameRulesAdvice(two, "map", [saved(2, "E", programOf(THREE_COPY))]),
    null,
  );
  const four = programOf([...THREE, rule(4, ALWAYS, gather("stick"))]);
  assert.equal(
    sameRulesAdvice(four, "map", [saved(2, "E", programOf(THREE_COPY))]),
    null,
  );
});

test("a group that „Zrób z tego funkcję” makes no function of, since it holds a use, gets no advice", () => {
  // decision: D-1191 "A group of which „Zrób z tego funkcję” makes no function, since it holds a use of a function or an element that does not work in this version (D-547), brings no such advice."
  const withUse = [rule(1, ALWAYS, USE_4), THREE_COPY[1], THREE_COPY[2]];
  const shown = programOf(withUse);
  const other = saved(
    2,
    "E",
    programOf(withUse.map((each) => ({ ...each, id: each.id + 20 }))),
  );
  assert.equal(sameRulesAdvice(shown, "map", [other]), null);
});

test("the program shown is no second place of its own rules", () => {
  // decision: D-1191 "The second place is any part of a rule group in another program of the player of the same kind (D-991) or in another rule group of the same program, whatever the conditions of the two groups, and the saved program from which the copy on the screen comes is no other program"
  const shown = programOf(THREE);
  const same = saved(2, "Ten sam", shown);
  assert.equal(sameRulesAdvice(shown, "map", [same]), null);
});

// The course of a program split as the long-group advice says, and with a function put in as the same-rules advice
// says: the same course each time, minute by minute (D-1190, D-1191).
const MINUTES = 90;

/** Fails where a rule of `ids` never starts in `played`, since a course says nothing of a rule that never acts. */
function assertActed(played, ids) {
  const counts = new Map(played.at(-1).counts);
  for (const id of ids) assert.ok(counts.get(id) > 0, `rule ${id} acts`);
}

/**
 * Eight rules of which the first six have conditions that fail part of the time, so the last two act too: the
 * seventh, while the character is not full, stands above the eighth, which holds always.
 */
const EIGHT_ACTING = [
  rule(1, HUNGRY, eat("berry")),
  rule(2, few("stick", 2), gather("stick")),
  rule(3, few("berry", 2), gather("berry")),
  rule(4, below("satietyBelow", 60), eat("berry")),
  rule(5, few("stick", 4), gather("stick")),
  rule(6, few("berry", 4), gather("berry")),
  rule(7, below("satietyBelow", 99), EXPLORE),
  rule(8, ALWAYS, WANDER),
];

test("a long group split as the advice says plays the same course as before the split", () => {
  // decision: D-1190 "When an editing of a program rule or of a rule group closes (D-288) and a rule group of the program on the screen holds at least eight program rules, a use of a function (D-1141) counted as one, a step of the tutorial (D-482) advises splitting that group so that the program acts as before: a new rule group with the same condition right below it, and the last rules moved there in the same order"
  const whole = programOf(EIGHT_ACTING);
  const split = programOf(EIGHT_ACTING.slice(0, 6), EIGHT_ACTING.slice(6));
  for (const seedMs of [1000, 2000]) {
    const asked = { mapId: "forest", seedMs, minutes: MINUTES };
    const before = course(gameWith([saved(1, "Las", whole)]), asked);
    const after = course(gameWith([saved(1, "Las", split)]), asked);
    assertActed(before, [7, 8]);
    assertSameCourse(after, before, `split, seed ${seedMs}`);
  }
});

test("rules that stand in two places play the same course with a function put in one of them as the advice says", () => {
  // decision: D-1191 "When an editing of a program rule or of a rule group closes (D-288) and all the program rules of a rule group of the program on the screen, at least three, stand in a second place too, directly one after another, in the same order, with the same conditions and actions, a step of the tutorial (D-482) advises making a function of them by „Zrób z tego funkcję” (D-1142) and putting it in the second place instead of those rules"
  const group = [
    rule(1, few("stick", 2), gather("stick")),
    rule(2, below("satietyBelow", 99), EXPLORE),
    rule(3, ALWAYS, WANDER),
  ];
  const twin = programOf(group, [OTHER]);
  const functionUsed = programOf([rule(1, ALWAYS, USE_4)], [OTHER]);
  const functions = [functionOf(4, "Funkcja", group)];
  const twins = { "1/1": 1, "1/2": 2, "1/3": 3, 9: 9 };
  for (const seedMs of [1000, 2000]) {
    const asked = { mapId: "forest", seedMs, minutes: MINUTES };
    const plain = course(gameWith([saved(1, "Eksperymenty", twin)]), asked);
    const used = course(
      gameWith([saved(1, "Eksperymenty", functionUsed)], functions),
      {
        ...asked,
        named: twinNumbers(twins),
      },
    );
    assertActed(plain, [1, 2, 3]);
    assertSameCourse(used, plain, `function, seed ${seedMs}`);
  }
});
