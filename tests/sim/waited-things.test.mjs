// What a waiting loop lacks, who makes or brings each thing and whether the camp uses it (D-244).
import assert from "node:assert/strict";
import { test } from "node:test";
import { waitedThings } from "../../dist/browser/sim/waited-things.js";
import {
  campCharacter,
  campEntry,
  campProgramsOf,
  rule,
} from "./camp-fixture.mjs";
import { frozen } from "./frozen.mjs";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

const entry = (item, count) => ({ item, count });
const craft = (item) => rule({ kind: "craft", item });
const eat = (item) => rule({ kind: "eat", item });

/** The program of an earning loop: the list „Zabierz” with the switch, and the list „Wynieś”. */
const mapProgram = ({ take = [], bring = [] }) => ({
  ...programFromRules(),
  tripPlan: { take, bring, waitForAll: true },
});

/** A loop that waits, or one whose map run goes on, of which only that it is there is read. */
const waiting = (lists) => ({
  program: mapProgram(lists),
  run: null,
  waiting: { mapId: "forest", seed: 1, sinceMs: 0 },
});
const running = (lists) => ({ program: mapProgram(lists), run: {} });

/**
 * A team numbered from 1 in the order of `people`, each with an archetype, the rules of a camp
 * program, an entry of the camp and a loop as far as given.
 */
function team(people, { chest = {}, leave = {}, run = null } = {}) {
  const game = newKnowingGame();
  const characters = people.map(({ archetype = "craftsman" }, index) => ({
    ...campCharacter(archetype, people[index].ranks),
    id: index + 1,
  }));
  const { programs, campPrograms } = campProgramsOf(people);
  const loops = {};
  const entries = {};
  for (const [index, person] of people.entries()) {
    if (person.loop) loops[index + 1] = person.loop;
    if (person.camp) entries[index + 1] = campEntry(person.camp);
  }
  return frozen({
    ...game,
    programs: [...game.programs, ...programs],
    campPrograms,
    loops,
    run,
    camp: { ...game.camp, leaveAtLeast: leave, characters: entries },
    team: { ...game.team, characters, chest: { pieces: chest } },
  });
}

const WAITS = { take: [entry("flint", 1), entry("berry", 10)] };
const thing = (item, held, needed, rest = {}) => ({
  item,
  held,
  needed,
  makers: [],
  bringers: [],
  hintLeave: false,
  ...rest,
});

// Catches a maker or a bringer read from anything but the programs, and the wrong counts.
test("a flint nobody makes, one a character makes, and berries another loop brings", () => {
  const own = { ...WAITS, bring: [entry("flint", 1)] };
  const celina = { loop: running({ bring: [entry("berry", 10)] }) };
  const state = team([{ loop: waiting(own) }, {}, celina], {
    chest: { berry: 4 },
  });
  // A character with no camp program eats by itself, so the camp uses the berries too.
  const berries = thing("berry", 4, 10, {
    bringers: [{ characterId: 3, waits: false }],
    hintLeave: true,
  });
  assert.deepEqual(waitedThings(state, 1), [thing("flint", 0, 1), berries]);

  const made = team(
    [{ loop: waiting(own) }, { rules: [craft("flint")] }, celina],
    { chest: { berry: 4 } },
  );
  assert.deepEqual(waitedThings(made, 1), [
    thing("flint", 0, 1, { makers: [{ characterId: 2, stands: false }] }),
    berries,
  ]);
});

// Catches things listed for a loop that is on its map, or whose set is whole.
test("nothing is waited for by a loop on its map, with no loop, or with the set whole", () => {
  const lists = { take: [entry("flint", 1)] };
  assert.deepEqual(waitedThings(team([{ loop: running(lists) }]), 1), []);
  assert.deepEqual(waitedThings(team([{}]), 1), []);
  const whole = team([{ loop: waiting(lists) }], { chest: { flint: 1 } });
  assert.deepEqual(waitedThings(whole, 1), []);
});

// Catches the count of the list taken for the count of the set, and a thing the chest holds enough of.
test("the things are those of the set as the backpack cuts it, in the order of the list", () => {
  const take = [entry("stick", 2), entry("rope", 1), entry("berry", 30)];
  const state = team([{ loop: waiting({ take }) }], {
    chest: { rope: 1, berry: 3 },
  });
  // A backpack of 15 holds 2 sticks and the rope and so 12 of the 30 berries.
  assert.deepEqual(waitedThings(state, 1), [
    thing("stick", 0, 2),
    thing("berry", 3, 12, { hintLeave: true }),
  ]);
});

// Catches the set cut by the backpack of another character than the waiting one.
test("the set of a waiting character is cut by its own backpack, wherever it stands in the team", () => {
  const take = [entry("berry", 30)];
  const state = team([{}, { loop: waiting({ take }) }]);
  const [first, second] = state.team.characters;
  const worn = {
    ...state,
    team: {
      ...state.team,
      characters: [
        first,
        { ...second, gear: { ...second.gear, back: "hideCarrier" } },
      ],
    },
  };
  // A backpack of 15, raised by 5 by the carrier the second character wears.
  assert.deepEqual(waitedThings(worn, 2), [
    thing("berry", 0, 20, { hintLeave: true }),
  ]);
});

// Catches the wrong order of names, a name said twice, a flag left out and the waiting one passed over.
test("makers then bringers stand in the order of the team, each once, with who stands or waits", () => {
  const brings = { bring: [entry("flint", 1)] };
  const state = team([
    { loop: running(brings) },
    { loop: waiting({ ...WAITS, ...brings }), rules: [craft("flint")] },
    { loop: waiting(brings) },
    { rules: [craft("flint")], camp: { stop: { kind: "full" } } },
    { loop: waiting(brings), rules: [craft("flint")] },
    { loop: running(brings) },
  ]);
  const [flint] = waitedThings(state, 2);
  assert.deepEqual(flint.makers, [
    { characterId: 2, stands: false },
    { characterId: 4, stands: true },
    { characterId: 5, stands: false },
  ]);
  assert.deepEqual(flint.bringers, [
    { characterId: 1, waits: false },
    { characterId: 3, waits: true },
    { characterId: 6, waits: false },
  ]);
});

// Catches a character away from the camp, or one that cannot make the thing, counted at the camp.
test("only a character at the camp that can carry out the rule makes a thing or uses it", () => {
  // Making rope takes fiber, so the lists ask for both.
  const take = [entry("flint", 1), entry("stone", 1)];
  const rules = [craft("flint")];
  const state = team(
    [
      { loop: waiting({ take }) },
      // The mage has no skill of making a flint.
      { archetype: "elementalMage", rules },
      { loop: running({}), rules },
      { rules },
    ],
    { run: { character: { id: 4 } } },
  );
  assert.deepEqual(waitedThings(state, 1), [
    thing("flint", 0, 1),
    thing("stone", 0, 1),
  ]);
});

// Catches a kind of taking left out, and the sticks asked of a lighting that uses none.
test("the camp uses what a rule takes from the chest or wears out", () => {
  // decision: D-244 "The camp uses a thing that a rule of a character at the camp takes from the chest or wears out"
  const rows = [
    [eat("berry"), "berry"],
    [rule({ kind: "feedCampfire", item: "stick" }), "stick"],
    [craft("rope"), "fiber"],
    [rule({ kind: "flintCampfire" }), "flint"],
    [rule({ kind: "flintCampfire" }), "stick"],
    [rule({ kind: "lanternCampfire" }), "lantern"],
    [rule({ kind: "lanternCampfire" }), "stick"],
  ];
  for (const [used, item] of rows) {
    const take = [entry(item, 2)];
    const state = team([{ loop: waiting({ take }) }, { rules: [used] }]);
    assert.equal(
      waitedThings(state, 1)[0].hintLeave,
      true,
      `${used.action.kind} ${item}`,
    );
  }
  // A rule that names another thing uses none of this one; no camp program forges a sword.
  for (const [used, item] of [
    [craft("rope"), "stick"],
    [craft("sword"), "ore"],
  ]) {
    const take = [entry(item, 1)];
    const state = team([{ loop: waiting({ take }) }, { rules: [used] }]);
    assert.equal(waitedThings(state, 1)[0].hintLeave, false, item);
  }
  const mage = team([
    { loop: waiting({ take: [entry("stick", 1)] }) },
    {
      archetype: "elementalMage",
      rules: [rule({ kind: "lightCampfire" })],
    },
  ]);
  assert.equal(waitedThings(mage, 1)[0].hintLeave, true);
  const clean = {
    ...mage,
    team: {
      ...mage.team,
      characters: mage.team.characters.map((character) => ({
        ...character,
        skills: {
          ...character.skills,
          flameSpell: { practice: 0, ranks: { cleanFlame: 1 } },
        },
      })),
    },
  };
  assert.equal(waitedThings(clean, 1)[0].hintLeave, false);
});

// Catches food of a character with no camp program passed over, or any other thing counted for it.
test("a character at the camp with no camp program uses food alone", () => {
  const take = [entry("berry", 2), entry("stick", 1)];
  const state = team([{ loop: waiting({ take }), rules: [] }, {}]);
  assert.deepEqual(
    waitedThings(state, 1).map(({ hintLeave }) => hintLeave),
    [true, false],
  );
  const away = team([{ loop: waiting({ take }), rules: [] }, {}], {
    run: { character: { id: 2 } },
  });
  assert.equal(waitedThings(away, 1)[0].hintLeave, false);
});

// Catches the hint said where the player already leaves enough.
test("the camp's use is said only while „zostaw co najmniej” is below the number of the set", () => {
  const take = [entry("berry", 10)];
  const hint = (left) =>
    waitedThings(
      team([{ loop: waiting({ take }) }, { rules: [eat("berry")] }], {
        leave: { berry: left },
      }),
      1,
    )[0].hintLeave;
  assert.equal(hint(9), true);
  assert.equal(hint(10), false);
});

const cookDish = (item) => rule({ kind: "cookDish", item });
const cookPot = (item) => rule({ kind: "cookPot", item });

// Catches the ingredients of a cooking left out of the camp's use, or counted for a character that cannot cook.
test("the camp uses the pieces that „Ugotuj” and „Ugotuj w garnku” of a cook take from the chest", () => {
  // decision: D-244 "The camp uses a thing that a rule of a character at the camp takes from the chest or wears out"
  const pot = { cooking: { bigPot: 1 } };
  const rows = [
    [cookDish("berrySoup"), "berry", { archetype: "cook" }, true],
    [cookDish("mossBrew"), "moss", { archetype: "cook" }, true],
    [cookPot("mossBrew"), "moss", { archetype: "cook", ranks: pot }, true],
    [cookPot("mossBrew"), "moss", { archetype: "cook" }, false],
    [cookDish("mossBrew"), "moss", { archetype: "craftsman" }, false],
    [cookDish("berrySoup"), "moss", { archetype: "cook" }, false],
  ];
  for (const [used, item, person, hint] of rows) {
    const take = [entry(item, 2)];
    const state = team([
      { loop: waiting({ take }) },
      { ...person, rules: [used] },
    ]);
    assert.equal(
      waitedThings(state, 1)[0].hintLeave,
      hint,
      `${used.action.kind} ${used.action.item} ${person.archetype} ${item}`,
    );
  }
});

// Catches a dish cooked at the camp said to be made by nobody, or made by one who cannot cook it.
test("a cook whose camp program cooks a waited dish makes it", () => {
  // decision: D-244 "Who makes or brings a thing the game reads from the programs, never from the action of the moment: a character at the camp makes it whose camp program holds a rule „Wytwórz”, „Ugotuj” or „Ugotuj w garnku” of it, or „Opraw” of a carcass that gives it, that the character can carry out"
  const take = [entry("berrySoup", 1), entry("mossBrew", 1)];
  const state = team([
    { loop: waiting({ take }) },
    { archetype: "cook", rules: [cookDish("berrySoup")] },
    { archetype: "cook", rules: [cookPot("mossBrew")] },
    {
      archetype: "cook",
      ranks: { cooking: { bigPot: 1 } },
      rules: [cookPot("mossBrew")],
    },
    { rules: [cookDish("berrySoup")] },
  ]);
  assert.deepEqual(
    waitedThings(state, 1).map(({ item, makers }) => [
      item,
      makers.map(({ characterId }) => characterId),
    ]),
    [
      ["berrySoup", [2]],
      ["mossBrew", [4]],
    ],
  );
});

// Catches any rule that names the thing, or any rule of making, taken for the making of the thing.
test("a character at the camp makes a thing only by the rule that makes that very thing", () => {
  // decision: D-244 "Who makes or brings a thing the game reads from the programs, never from the action of the moment: a character at the camp makes it whose camp program holds a rule „Wytwórz”, „Ugotuj” or „Ugotuj w garnku” of it, or „Opraw” of a carcass that gives it, that the character can carry out"
  const take = [entry("stick", 2), entry("berry", 10)];
  const rules = [
    eat("berry"),
    rule({ kind: "feedCampfire", item: "stick" }),
    craft("rope"),
  ];
  const state = team([{ loop: waiting({ take }) }, { rules }]);
  assert.deepEqual(
    waitedThings(state, 1).map(({ item, makers }) => [item, makers]),
    [
      ["stick", []],
      ["berry", []],
    ],
  );
});

// Catches the rule of eating passed over where nobody at the camp eats by itself.
test("a rule of eating of a camp program uses the food it names", () => {
  // decision: D-244 "The camp uses a thing that a rule of a character at the camp takes from the chest or wears out"
  const take = [entry("berry", 10)];
  const hint = (rules) =>
    waitedThings(
      team([{ loop: waiting({ take }), rules: [craft("rope")] }, { rules }]),
      1,
    )[0].hintLeave;
  assert.equal(hint([craft("rope")]), false, "precondition");
  assert.equal(hint([eat("berry")]), true);
});
