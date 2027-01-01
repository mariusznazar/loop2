// What the pick judges of a program rule and rule group: the bar, the reason and the winner, from
// the one function that picks the rule (D-308, D-309, D-310 and D-380). The reasons are those of
// D-380 and D-309, the bars those of D-308.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { sameHex } from "../../dist/browser/sim/hex.js";
import {
  advanceMinutes,
  createCharacter,
  programOf,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { nowAndNext, ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import { readPick } from "../../dist/browser/sim/pick-reading.js";
import { innerRuleId } from "../../dist/browser/sim/program-functions.js";
import {
  actionFeasible,
  actionRefusal,
  chooseActivity,
  judgeProgram,
} from "../../dist/browser/sim/program.js";
import { turnOfRule } from "../../dist/browser/sim/combat-rules.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import {
  editorRepertoire,
  knownRepertoire,
  newUnderstanding,
} from "../../dist/browser/sim/understanding.js";
import { functionOf, rule as numbered } from "./function-fixture.mjs";
import { programFromRules } from "./program-fixture.mjs";
import {
  fullUnderstanding,
  newKnowingGame,
  withEdgeSolved,
} from "./understanding-fixture.mjs";
// The fox of this file, 24 health and bites of 3 and 8, is the one the fixture lays.
import "./small-fox-fixture.mjs";

const map = MAPS.forest;
const T0 = 1_760_000_000_000;
const SENT = { mapId: "forest", characterId: 1 };
const ALWAYS = { kind: "always" };
const NEVER = { kind: "hereBelow", resource: "stick", value: 0 };
const act = (kind) => ({ kind });
const EAT = { kind: "eat", item: "berry" };
const LIGHT_STICK = { kind: "lightItem", item: "stick" };
const FEED_STICK = { kind: "feedCampfire", item: "stick" };
const resourceAction = (kind, resource) => ({ kind, resource });
const rule = (id, condition, action) => ({ id, condition, action });
const group = (id, condition, rules) => ({
  id,
  name: `Group ${id}`,
  condition,
  rules,
});
const program = (...groups) => ({
  tripPlan: { take: [], bring: [] },
  nextGroupId: 100,
  nextRuleId: 1000,
  groups,
});

/** A fresh map run of the forest at minute 0, the character on a tile not yet revealed. */
function freshRun() {
  return newMapRun(map, 3, programFromRules(), {
    mapId: "forest",
    characterId: 1,
  }).run;
}

/** The run with the character's tile replaced by `change(tile)`. */
function withHere(run, change) {
  return {
    ...run,
    tiles: run.tiles.map((tile) =>
      sameHex(tile.at, run.character.at) ? change({ ...tile }) : tile,
    ),
  };
}

const revealedHere = (run, stock = {}) =>
  withHere(run, (tile) => ({ ...tile, revealed: true, stock }));

const carrying = (run, pieces) => ({
  ...run,
  character: {
    ...run.character,
    backpack: { ...run.character.backpack, ...pieces },
  },
});

const campfireHere = (run, minutesLeft) => ({
  ...run,
  campfires: [{ at: { ...run.character.at }, minutesLeft }],
});

const refusalOf = (run, action) => actionRefusal(run, action);

// What refuses the action, and the words of the reason (D-380). Each case writes the state out.
test("each refusal of an action gives the reason of its row", () => {
  // decision: D-394 "The simulation keeps `actionFeasible`, the function that tells whether an action can start now"
  // decision: D-394 "A clean-up does not remove it because the game has no caller of it"
  // decision: D-140 "Combat verbs can be carried out only in combat, and only they can be carried out in it"
  // decision: D-310 "The reason names the thing refused as the game writes it, in lower case and without a dot before the name"
  // decision: D-309 "Outside those minutes a combat rule whose condition holds is amber with the reason „tylko w walce”"
  const here = revealedHere(freshRun(), { stick: 3 });
  const bare = revealedHere(freshRun());
  const alone = { ...freshRun(), tiles: [freshRun().tiles[0]] };
  const aloneAtIt = {
    ...alone,
    character: { ...alone.character, at: alone.tiles[0].at },
  };
  const cases = [
    ["explore on a revealed tile", bare, act("explore"), "kafelek już odkryty"],
    ["wander with no neighbour", aloneAtIt, act("wander"), "nie ma dokąd iść"],
    [
      "walk to a thing no revealed tile holds",
      bare,
      resourceAction("walkTo", "stick"),
      "nie znasz miejsca, gdzie leży patyk",
    ],
    [
      "walk to a thing lying on the character's tile",
      here,
      resourceAction("walkTo", "stick"),
      "patyk leży już tutaj",
    ],
    [
      "walk to a campfire where there is none",
      bare,
      act("walkToCampfire"),
      "nie ma ogniska",
    ],
    [
      "walk to a campfire the character stands at",
      campfireHere(bare, 10),
      act("walkToCampfire"),
      "już przy ognisku",
    ],
    [
      "gather what does not lie here",
      bare,
      resourceAction("gather", "moss"),
      "tu nie leży mech",
    ],
    [
      "patrol what does not lie here",
      bare,
      resourceAction("patrol", "berry"),
      "tu nie leży jagoda",
    ],
    [
      "gather into a full backpack",
      carrying(here, { berry: 60 }),
      resourceAction("gather", "stick"),
      "plecak pełny",
    ],
    [
      "patrol into a full backpack",
      carrying(revealedHere(freshRun(), { berry: 3 }), { berry: 60 }),
      resourceAction("patrol", "berry"),
      "plecak pełny",
    ],
    [
      "craft a campfire on an unrevealed tile",
      carrying(freshRun(), { stick: 6 }),
      act("craftCampfire"),
      "kafelek nieodkryty",
    ],
    [
      "craft a campfire where one stands",
      carrying(campfireHere(bare, 0), { stick: 6 }),
      act("craftCampfire"),
      "tu już stoi ognisko",
    ],
    [
      "craft a campfire short of sticks",
      carrying(bare, { stick: 2 }),
      act("craftCampfire"),
      "brakuje 4 × patyk",
    ],
    [
      "light a campfire where none stands",
      carrying(bare, { stick: 2 }),
      act("lightCampfire"),
      "tu nie stoi ognisko",
    ],
    [
      "light a campfire that burns",
      carrying(campfireHere(bare, 12), { stick: 2 }),
      act("lightCampfire"),
      "ognisko już płonie",
    ],
    [
      "light a campfire short of sticks",
      carrying(campfireHere(bare, 0), { stick: 1 }),
      act("lightCampfire"),
      "brakuje 1 × patyk",
    ],
    [
      "light a campfire short of nature energy",
      { ...carrying(campfireHere(bare, 0), { stick: 2 }), natureEnergy: 7 },
      act("lightCampfire"),
      "brak energii natury: 7 z 10",
    ],
    [
      "light a stick on an unrevealed tile",
      carrying(freshRun(), { stick: 1 }),
      LIGHT_STICK,
      "kafelek nieodkryty",
    ],
    [
      "light a stick with none in the backpack",
      bare,
      LIGHT_STICK,
      "brakuje 1 × patyk",
    ],
    [
      "feed a campfire that does not burn",
      carrying(campfireHere(bare, 0), { stick: 1 }),
      FEED_STICK,
      "tu nie płonie ognisko",
    ],
    [
      "feed a campfire with no stick",
      campfireHere(bare, 12),
      FEED_STICK,
      "brakuje 1 × patyk",
    ],
    ["eat with no berry", bare, EAT, "brakuje 1 × jagoda"],
    ["a combat action outside combat", bare, act("kick"), "tylko w walce"],
    [
      "a combat action with a stick outside combat",
      carrying(bare, { stick: 1 }),
      { kind: "strike", item: "stick" },
      "tylko w walce",
    ],
  ];
  for (const [name, run, action, reason] of cases) {
    assert.equal(refusalOf(run, action), reason, name);
    assert.equal(actionFeasible(run, action), false, name);
  }
});

/**
 * Runs `body` with a second food, fuel and thing to light laid on the built `ITEMS`, one the data of
 * the game never hold, and takes it off again after it.
 */
function withSecondUse(body) {
  assert.ok(!Object.hasOwn(ITEMS, "probe"), "precondition: no item probe");
  ITEMS.probe = {
    name: "próbka",
    plural: { few: "próbki", many: "próbek" },
    icon: "eat",
    revealedBy: { kind: "gathered", item: "moss" },
    keeping: "counted",
    food: { satiety: 10 },
    fuel: { burnMinutes: 10 },
    lightable: { burnMinutes: 10, warmth: 0.1 },
  };
  try {
    return body();
  } finally {
    delete ITEMS.probe;
  }
}

test("„Zjedz”, „Zasil” and „Zapal” short of their target name it, though another thing of the same use is carried, after the reason of the tile or the campfire and before the nature energy", () => {
  // decision: D-380 "Among the reasons of the world and the backpack that refuse the action of a program rule, one about the state of things stands before one about a lack in the backpack."
  // decision: D-310 "A program rule whose condition holds and whose action cannot be carried out names one reason"
  // decision: D-72 "Every thing to light is lit on a revealed tile alone, as the stick is"
  // decision: D-177 "A mage carries out a spell while its nature energy reaches the spell's price in the game's data"
  withSecondUse(() => {
    const others = { stick: 3, berry: 3, probe: 0 };
    const bare = carrying(revealedHere(freshRun()), others);
    const burning = campfireHere(bare, 12);
    const eat = { kind: "eat", item: "probe" };
    const feed = { kind: "feedCampfire", item: "probe" };
    const light = { kind: "lightItem", item: "probe" };
    const cases = [
      ["eat", bare, eat, "brakuje 1 × próbka"],
      ["feed", burning, feed, "brakuje 1 × próbka"],
      ["light", bare, light, "brakuje 1 × próbka"],
      ["feed with no campfire", bare, feed, "tu nie płonie ognisko"],
      [
        "feed a campfire burnt out",
        campfireHere(bare, 0),
        feed,
        "tu nie płonie ognisko",
      ],
      [
        "light on an unrevealed tile",
        carrying(freshRun(), others),
        light,
        "kafelek nieodkryty",
      ],
      [
        "light short of the target and of energy",
        { ...bare, natureEnergy: 0 },
        light,
        "brakuje 1 × próbka",
      ],
      [
        "light with the target and no energy",
        carrying({ ...bare, natureEnergy: 0 }, { probe: 1 }),
        light,
        "brak energii natury: 0 z 10",
      ],
    ];
    for (const [name, run, action, reason] of cases)
      assert.equal(refusalOf(run, action), reason, name);
    for (const [run, action] of [
      [bare, eat],
      [burning, feed],
      [bare, light],
    ])
      assert.equal(
        refusalOf(carrying(run, { probe: 1 }), action),
        null,
        action.kind,
      );
  });
});

test("an action that can start gives no reason", () => {
  const run = carrying(revealedHere(freshRun(), { stick: 3 }), {
    stick: 6,
    berry: 1,
  });
  for (const [state, action] of [
    [run, act("wander")],
    [run, resourceAction("gather", "stick")],
    [run, act("craftCampfire")],
    [run, LIGHT_STICK],
    [campfireHere(run, 12), FEED_STICK],
    [run, EAT],
  ])
    assert.equal(refusalOf(state, action), null, action.kind);
  assert.equal(refusalOf(freshRun(), act("explore")), null);
});

test("a spell short of nature energy gives the energy the character has, rounded down, of what it costs", () => {
  // decision: D-310 "The reason names the thing refused as the game writes it, in lower case and without a dot before the name"
  const ready = carrying(revealedHere(freshRun()), { stick: 1 });
  const tired = { ...ready, natureEnergy: 9.5 };
  assert.equal(refusalOf(tired, LIGHT_STICK), "brak energii natury: 9 z 10");
  assert.equal(refusalOf({ ...ready, natureEnergy: 10 }, LIGHT_STICK), null);
});

test("the reason of the world comes before the nature energy, which is the reason where the world and the backpack allow", () => {
  // decision: D-310 "A program rule whose condition holds and whose action cannot be carried out names one reason"
  const drained = { ...revealedHere(freshRun()), natureEnergy: 0 };
  assert.equal(
    refusalOf(drained, act("lightCampfire")),
    "tu nie stoi ognisko",
    "the energy is not the reason while the world refuses",
  );
  assert.equal(
    refusalOf(carrying(drained, { stick: 1 }), LIGHT_STICK),
    "brak energii natury: 0 z 10",
  );
});

test("the bar of every rule is judged, below the winning rule too", () => {
  // decision: D-308 "A rule whose condition holds and whose action cannot be carried out names the reason, such as „tu nie leży mech”, and a bar at each program rule and rule group of the copy, below the winning rule too"
  const judged = judgeProgram(
    freshRun(),
    program(
      group(1, ALWAYS, [
        rule(11, ALWAYS, act("explore")),
        rule(12, ALWAYS, act("wander")),
        rule(13, NEVER, act("wander")),
        rule(14, ALWAYS, EAT),
      ]),
    ),
  );
  assert.equal(judged.winner?.id, 11);
  assert.deepEqual(judged.rules[11], { bar: "go", reason: null });
  assert.deepEqual(
    judged.rules[12],
    { bar: "go", reason: null },
    "a rule below the winner that could start is green too",
  );
  assert.deepEqual(judged.rules[13], { bar: "unmet", reason: null });
  assert.deepEqual(judged.rules[14], {
    bar: "blocked",
    reason: "brakuje 1 × jagoda",
  });
});

test("the winner is the first green rule of the first group that holds", () => {
  const judged = judgeProgram(
    freshRun(),
    program(
      group(1, NEVER, [rule(11, ALWAYS, act("explore"))]),
      group(2, ALWAYS, [
        rule(21, ALWAYS, EAT),
        rule(22, ALWAYS, act("wander")),
        rule(23, ALWAYS, act("explore")),
      ]),
    ),
  );
  assert.equal(judged.winner?.id, 22);
});

test("no rule goes: no winner", () => {
  const judged = judgeProgram(
    freshRun(),
    program(group(1, ALWAYS, [rule(11, ALWAYS, EAT)])),
  );
  assert.equal(judged.winner, null);
});

test("every rule of a group whose condition does not hold shows dark with no reason, whatever the rule would say", () => {
  // decision: D-308 "A rule whose condition holds and whose action cannot be carried out names the reason, such as „tu nie leży mech”, and a bar at each program rule and rule group of the copy, below the winning rule too"
  // decision: D-308 "A rule outside the character's repertoire shows amber with that reason whether or not its condition holds, unless the condition of its rule group does not hold"
  const judged = judgeProgram(
    freshRun(),
    program(
      group(1, NEVER, [
        rule(11, ALWAYS, act("explore")),
        rule(12, ALWAYS, EAT),
      ]),
    ),
  );
  assert.equal(judged.groups[1], "unmet");
  assert.deepEqual(judged.rules[11], { bar: "unmet", reason: null });
  assert.deepEqual(judged.rules[12], { bar: "unmet", reason: null });
});

test("the bar of a group is green when one of its rules can start, amber when none can, and amber when it holds no rule", () => {
  // decision: D-308 "A rule whose condition holds and whose action cannot be carried out names the reason, such as „tu nie leży mech”, and a bar at each program rule and rule group of the copy, below the winning rule too"
  const judged = judgeProgram(
    freshRun(),
    program(
      group(1, ALWAYS, [
        rule(11, ALWAYS, EAT),
        rule(12, NEVER, act("explore")),
      ]),
      group(2, ALWAYS, []),
      group(3, ALWAYS, [
        rule(31, ALWAYS, EAT),
        rule(32, ALWAYS, act("explore")),
      ]),
      group(4, NEVER, [rule(41, ALWAYS, act("explore"))]),
    ),
  );
  assert.deepEqual(judged.groups, {
    1: "blocked",
    2: "blocked",
    3: "go",
    4: "unmet",
  });
});

test("a combat rule outside combat is amber with „tylko w walce” when its condition holds, dark when it does not", () => {
  // decision: D-140 "Combat verbs can be carried out only in combat, and only they can be carried out in it"
  // decision: D-309 "Outside those minutes a combat rule whose condition holds is amber with the reason „tylko w walce”"
  // decision: D-308 "A rule whose condition holds and whose action cannot be carried out names the reason, such as „tu nie leży mech”, and a bar at each program rule and rule group of the copy, below the winning rule too"
  const judged = judgeProgram(
    freshRun(),
    program(
      group(1, ALWAYS, [
        rule(11, ALWAYS, act("kick")),
        rule(12, NEVER, act("kick")),
      ]),
    ),
  );
  assert.deepEqual(judged.rules[11], {
    bar: "blocked",
    reason: "tylko w walce",
  });
  assert.deepEqual(judged.rules[12], { bar: "unmet", reason: null });
  assert.equal(judged.winner, null);
});

test("in combat the rule the first turn would choose wins, an ordinary rule is amber with „trwa walka”, and a combat action short of its stick says what it lacks", () => {
  // decision: D-140 "Combat verbs can be carried out only in combat, and only they can be carried out in it"
  // decision: D-144 "The character uses „Uderz — {rzecz}”, whose targets are the items the game's data describe as a weapon, the stick, the club, the stone knife, the spear and the fang knife, which requires the weapon it names in the main hand of its gear, taken there from the backpack where the hand is empty (D-457), is not carried out while another weapon stands in the hand, and deals the damage"
  // decision: D-309 "In the minutes of an attack, from the minute of the attack to the resolving of its turns, the signs of the copy show what the first combat turn would choose now"
  // decision: D-308 "A rule whose condition holds and whose action cannot be carried out names the reason, such as „tu nie leży mech”, and a bar at each program rule and rule group of the copy, below the winning rule too"
  const judged = judgeProgram(
    freshRun(),
    program(
      group(1, ALWAYS, [
        rule(11, ALWAYS, act("explore")),
        rule(12, ALWAYS, { kind: "strike", item: "stick" }),
        rule(13, ALWAYS, act("kick")),
        rule(14, ALWAYS, act("dodge")),
        rule(15, NEVER, act("kick")),
      ]),
    ),
    { combat: { health: 100, opponentHealth: 24 } },
  );
  assert.equal(judged.winner?.id, 13);
  assert.deepEqual(judged.rules[11], { bar: "blocked", reason: "trwa walka" });
  assert.deepEqual(judged.rules[12], {
    bar: "blocked",
    reason: "brakuje 1 × patyk",
  });
  assert.deepEqual(judged.rules[13], { bar: "go", reason: null });
  assert.deepEqual(
    judged.rules[14],
    { bar: "blocked", reason: null },
    "a rule that defends is passed over in the character's turn",
  );
  assert.deepEqual(judged.rules[15], { bar: "unmet", reason: null });
});

test("combat conditions read the health of the two sides given", () => {
  // decision: D-151 "The condition „Zdrowie” compares the acting side’s current health points, and „Zdrowie przeciwnika” compares its opponent’s current health points, with strict less-than comparison in the direction „poniżej” and from the number up in „co najmniej”; both offer 0–100 in steps of 1, with defaults 50 and 10 respectively"
  // decision: D-309 "In the minutes of an attack, from the minute of the attack to the resolving of its turns, the signs of the copy show what the first combat turn would choose now"
  const rules = program(
    group(1, ALWAYS, [
      rule(11, { kind: "healthBelow", value: 50 }, act("kick")),
      rule(12, { kind: "opponentHealthBelow", value: 25 }, act("dodge")),
    ]),
  );
  const at = (health, opponentHealth, turn) =>
    judgeProgram(freshRun(), rules, {
      combat: { health, opponentHealth, turn },
    }).rules;
  assert.equal(at(49, 24)[11].bar, "go");
  assert.equal(at(50, 25)[11].bar, "unmet");
  assert.equal(at(50, 24, "creature")[12].bar, "go");
  assert.equal(at(50, 25, "creature")[12].bar, "unmet");
});

test("stopping at the winner leaves the rules below it unjudged", () => {
  const rules = program(
    group(1, ALWAYS, [
      rule(11, ALWAYS, act("explore")),
      rule(12, ALWAYS, act("wander")),
    ]),
    group(2, ALWAYS, [rule(21, ALWAYS, act("wander"))]),
  );
  const judged = judgeProgram(freshRun(), rules, { throughWinner: true });
  assert.equal(judged.winner?.id, 11);
  assert.deepEqual(Object.keys(judged.rules), ["11"]);
  assert.equal(chooseActivity(freshRun(), rules).ruleId, 11);
});

/** The state of a map run of the forest for a character that knows everything, program `groups`. */
function sentWith(groups, understanding = fullUnderstanding()) {
  const created = createCharacter(
    { ...withEdgeSolved(newKnowingGame()), understanding },
    "Ala",
  ).state;
  const set = setProgram(created, program(...groups)).state;
  return send(set, SENT, T0).state;
}

test("a rule outside the repertoire is amber with its reason, whether or not its own condition holds", () => {
  // decision: D-308 "A rule outside the character's repertoire shows amber with that reason whether or not its condition holds, unless the condition of its rule group does not hold"
  // decision: D-310 "The reason names the thing refused as the game writes it, in lower case and without a dot before the name"
  // „Obchód” is of a branch the mage did not buy; fibre is a thing the Understanding lacks.
  const understanding = {
    ...fullUnderstanding(),
    items: fullUnderstanding().items.filter((item) => item !== "fiber"),
  };
  const state = sentWith(
    [
      group(1, ALWAYS, [
        rule(11, ALWAYS, resourceAction("patrol", "stick")),
        rule(12, NEVER, resourceAction("patrol", "stick")),
        rule(13, ALWAYS, resourceAction("gather", "fiber")),
        rule(
          14,
          { kind: "itemBelow", item: "fiber", value: 3 },
          act("explore"),
        ),
        rule(15, ALWAYS, act("explore")),
      ]),
    ],
    understanding,
  );
  const { judgement } = ruleSigns(state);
  assert.deepEqual(judgement.rules[11], {
    bar: "blocked",
    reason: "gałąź niewykupiona",
  });
  assert.deepEqual(judgement.rules[12], {
    bar: "blocked",
    reason: "gałąź niewykupiona",
  });
  assert.deepEqual(judgement.rules[13], {
    bar: "blocked",
    reason: "jeszcze nieodkryte: włókno",
  });
  assert.deepEqual(judgement.rules[14], {
    bar: "blocked",
    reason: "jeszcze nieodkryte: włókno",
  });
  assert.deepEqual(judgement.rules[15], { bar: "go", reason: null });
  assert.equal(judgement.winner?.id, 15);
});

test("an undiscovered condition or action is named by its label", () => {
  // decision: D-310 "The reason names the thing refused as the game writes it, in lower case and without a dot before the name"
  const known = fullUnderstanding();
  const state = sentWith(
    [
      group(1, ALWAYS, [
        rule(11, { kind: "satietyBelow", value: 50 }, act("explore")),
        rule(12, ALWAYS, EAT),
      ]),
    ],
    {
      ...known,
      conditions: known.conditions.filter((kind) => kind !== "satietyBelow"),
      actions: known.actions.filter((kind) => kind !== "eat"),
    },
  );
  const { judgement } = ruleSigns(state);
  assert.equal(judgement.rules[11].reason, "jeszcze nieodkryte: Sytość");
  assert.equal(judgement.rules[12].reason, "jeszcze nieodkryte: Zjedz");
});

test("a group whose condition lies outside the repertoire shows dark with its rules, which give no reason though they lie outside it", () => {
  // decision: D-308 "A rule outside the character's repertoire shows amber with that reason whether or not its condition holds, unless the condition of its rule group does not hold"
  const known = fullUnderstanding();
  const cold = { kind: "temperatureBelow", value: 36 };
  const sent = sentWith(
    [
      group(1, cold, [
        rule(11, ALWAYS, act("explore")),
        rule(12, ALWAYS, resourceAction("patrol", "stick")),
      ]),
      group(2, ALWAYS, [rule(21, ALWAYS, act("wander"))]),
    ],
    {
      ...known,
      conditions: known.conditions.filter(
        (kind) => kind !== "temperatureBelow",
      ),
      actions: known.actions.filter((kind) => kind !== "explore"),
    },
  );
  // The body stands at 34 degrees, so the condition of group 1 holds: only the repertoire can
  // make the group dark.
  const state = {
    ...sent,
    run: { ...sent.run, body: { ...sent.run.body, temperature: 34 } },
  };
  assert.equal(
    judgeProgram(state.run, state.run.copy.program).groups[1],
    "go",
    "precondition: without the repertoire the group goes",
  );
  const { judgement } = ruleSigns(state);
  assert.equal(judgement.groups[1], "unmet");
  assert.deepEqual(judgement.rules[11], { bar: "unmet", reason: null });
  assert.deepEqual(judgement.rules[12], { bar: "unmet", reason: null });
  assert.equal(judgement.groups[2], "go");
  assert.equal(judgement.winner?.id, 21);
});

test("the repertoire is checked before the condition, so a rule outside it never wins", () => {
  // decision: D-308 "A rule outside the character's repertoire shows amber with that reason whether or not its condition holds, unless the condition of its rule group does not hold"
  const known = fullUnderstanding();
  const rules = program(
    group(1, ALWAYS, [
      rule(11, ALWAYS, act("explore")),
      rule(12, ALWAYS, act("wander")),
    ]),
  );
  const state = sentWith(rules.groups, {
    ...known,
    actions: known.actions.filter((kind) => kind !== "explore"),
  });
  assert.equal(ruleSigns(state).judgement.winner.id, 12);
});

test("the winner the signs show is the rule the pick takes, minute after minute, over the program as the character can use it", () => {
  const known = fullUnderstanding();
  const state = sentWith(
    [
      group(1, ALWAYS, [
        rule(11, ALWAYS, resourceAction("patrol", "stick")),
        rule(12, { kind: "satietyBelow", value: 95 }, EAT),
        rule(13, ALWAYS, resourceAction("gather", "stick")),
        rule(14, ALWAYS, act("explore")),
        rule(15, ALWAYS, act("wander")),
      ]),
    ],
    { ...known, items: known.items.filter((item) => item !== "berry") },
  );
  let current = state;
  for (let minute = 0; minute < 60; minute += 1) {
    const run = current.run;
    const reduced = programOf(
      current,
      run.copy.program,
      run.character.id,
      run.character.skills,
    );
    const picked = chooseActivity(run, reduced);
    assert.equal(
      ruleSigns(current).judgement.winner?.id,
      picked.kind === "rule" ? picked.ruleId : undefined,
      `minute ${run.minute}`,
    );
    current = advanceMinutes(current, 1).state;
  }
});

test("the repertoire the signs read is the editor's, and the knowledge is what the Understanding holds of the archetype with every branch bought", () => {
  // decision: D-196 "During a map run, a manual map run that waits in a pause and one that has ended and waits for „Restart” or „Zakończ” included, both the copy editor and the saved-program editor of Programy use the repertoire of the map run's character, including the branches it had bought at the start of that map run"
  const state = sentWith([group(1, ALWAYS, [])]);
  assert.equal(editorRepertoire(state).actions.includes("patrol"), false);
  assert.equal(knownRepertoire(state).actions.includes("patrol"), true);
});

// What the player sees as running, on top of the winner.
const EXPLORE_RULE = rule(7, ALWAYS, act("explore"));
const WANDER_RULE = rule(8, ALWAYS, act("wander"));

test("the rule whose action goes on stands as running when another rule wins now, and not when it is the winner", () => {
  // decision: D-308 "During a manual map run and on its screen after its end, until „Restart” or „Zakończ”, the rule of the copy that wins now stands on the background `rule-winning`"
  const started = sentWith([group(1, ALWAYS, [EXPLORE_RULE])]);
  assert.equal(started.run.current.activity.ruleId, 7, "precondition");
  assert.equal(ruleSigns(started).running, null, "it is the winner");
  const edited = setProgram(
    started,
    program(group(1, ALWAYS, [WANDER_RULE, EXPLORE_RULE])),
  ).state;
  const signs = ruleSigns(edited);
  assert.equal(signs.judgement.winner.id, 8);
  assert.equal(signs.running, 7);
});

test("a fix of the copy shows at once: a rule that could not start turns green", () => {
  // decision: D-308 "A rule whose condition holds and whose action cannot be carried out names the reason, such as „tu nie leży mech”, and a bar at each program rule and rule group of the copy, below the winning rule too"
  const started = sentWith([group(1, ALWAYS, [EXPLORE_RULE])]);
  const before = setProgram(
    started,
    program(group(1, ALWAYS, [rule(9, ALWAYS, EAT), EXPLORE_RULE])),
  ).state;
  assert.equal(ruleSigns(before).judgement.rules[9].bar, "blocked");
  const fixed = {
    ...before,
    run: {
      ...before.run,
      character: {
        ...before.run.character,
        backpack: { ...before.run.character.backpack, berry: 1 },
      },
    },
  };
  assert.equal(ruleSigns(fixed).judgement.rules[9].bar, "go");
});

test("no map run, no signs", () => {
  assert.equal(ruleSigns(newKnowingGame()), null);
});

/** The map run after a death of cold in the next game minute, the activity of the death still on. */
function diedOfCold() {
  const started = sentWith([group(1, ALWAYS, [EXPLORE_RULE])]);
  const dying = {
    ...started,
    run: {
      ...started.run,
      body: { temperature: 34, satiety: 100, health: 0.1 },
    },
  };
  const fallen = advanceMinutes(dying, 1).state;
  assert.equal(fallen.run.death?.cause, "cold", "precondition");
  return fallen;
}

test("after a death of cold the rule whose action was going on stands as running, on the stopped minute", () => {
  // decision: D-308 "During a manual map run and on its screen after its end, until „Restart” or „Zakończ”, the rule of the copy that wins now stands on the background `rule-winning`"
  const fallen = diedOfCold();
  const edited = setProgram(
    fallen,
    program(group(1, ALWAYS, [WANDER_RULE, EXPLORE_RULE])),
  ).state;
  const signs = ruleSigns(edited);
  assert.equal(signs.judgement.winner.id, 8);
  assert.equal(signs.running, 7);
});

test("after a completion a finished action is no longer running, one still going is", () => {
  // decision: D-308 "During a manual map run and on its screen after its end, until „Restart” or „Zakończ”, the rule of the copy that wins now stands on the background `rule-winning`"
  const started = sentWith([group(1, ALWAYS, [WANDER_RULE, EXPLORE_RULE])]);
  const completed = (endMinute) => ({
    ...started,
    run: {
      ...started.run,
      minute: 50,
      completion: { minute: 50 },
      current: {
        activity: { kind: "rule", ruleId: 7, action: act("explore") },
        startMinute: 30,
        endMinute,
        stepTo: null,
      },
    },
  });
  assert.equal(ruleSigns(completed(50)).running, null);
  assert.equal(ruleSigns(completed(60)).running, 7);
});

// Catches a death in the game minute its action would have ended read as an action that landed: the
// death cuts the action short before it lands (D-71), so its rule stands as running.
test("after a death in the minute its action would have ended, that action stands as running", () => {
  // decision: D-308 "During a manual map run and on its screen after its end, until „Restart” or „Zakończ”, the rule of the copy that wins now stands on the background `rule-winning`"
  // decision: D-71 "Outside combat a game minute takes effect in this order: the character's body cools by the ambient temperature (D-58) and warms by what burns on its tile and by Otulina wherever the character stands, a minute of Otulina with no „Druga skóra” passing in that step, satiety falls, the nature energy of a well-fed mage comes back, up to its cap, health changes for cold and hunger or recovers, and the streak follows D-136; health at zero ends the map run in death at that point, otherwise burning loses a minute, tiles renew, the ending action takes effect"
  const started = sentWith([group(1, ALWAYS, [WANDER_RULE, EXPLORE_RULE])]);
  const fallen = {
    ...started,
    run: {
      ...started.run,
      minute: 50,
      death: { minute: 50, cause: "cold" },
      current: {
        activity: { kind: "rule", ruleId: 7, action: act("explore") },
        startMinute: 30,
        endMinute: 50,
        stepTo: null,
      },
    },
  };
  const signs = ruleSigns(fallen);
  assert.equal(signs.judgement.winner.id, 8, "precondition: another rule wins");
  assert.equal(signs.running, 7);
});

// The minutes of an attack: the first turn's pick, no action going on.
const WOLF_HEALTH = 24;
function fighting(groups) {
  const started = sentWith(groups);
  const activeCombat = {
    creatureId: "wolf",
    attackMinute: 181,
    resolveMinute: 186,
  };
  return {
    ...started,
    run: {
      ...started.run,
      minute: 181,
      current: null,
      activeCombat,
      lastCombat: { ...activeCombat, result: null },
    },
  };
}

test("in the minutes of an attack the signs show the first turn's pick at the health of the mage and of the wolf, and no action is running", () => {
  // decision: D-140 "Combat verbs can be carried out only in combat, and only they can be carried out in it"
  // decision: D-151 "The condition „Zdrowie” compares the acting side’s current health points, and „Zdrowie przeciwnika” compares its opponent’s current health points, with strict less-than comparison in the direction „poniżej” and from the number up in „co najmniej”; both offer 0–100 in steps of 1, with defaults 50 and 10 respectively"
  // decision: D-309 "In the minutes of an attack, from the minute of the attack to the resolving of its turns, the signs of the copy show what the first combat turn would choose now"
  // decision: D-308 "A rule whose condition holds and whose action cannot be carried out names the reason, such as „tu nie leży mech”, and a bar at each program rule and rule group of the copy, below the winning rule too"
  const state = fighting([
    group(1, ALWAYS, [
      rule(11, ALWAYS, act("explore")),
      rule(
        12,
        { kind: "opponentHealthBelow", value: WOLF_HEALTH },
        act("kick"),
      ),
      rule(
        13,
        { kind: "opponentHealthBelow", value: WOLF_HEALTH + 1 },
        act("kick"),
      ),
      rule(14, ALWAYS, act("kick")),
    ]),
  ]);
  const signs = ruleSigns(state);
  assert.equal(signs.running, null);
  assert.deepEqual(signs.judgement.rules[11], {
    bar: "blocked",
    reason: "trwa walka",
  });
  assert.equal(
    signs.judgement.rules[12].bar,
    "unmet",
    "the wolf has 24, which is not below 24",
  );
  assert.equal(signs.judgement.winner.id, 13);
  assert.equal(signs.judgement.rules[14].bar, "go");
});

test("after a death in combat no action is running", () => {
  // decision: D-140 "Combat verbs can be carried out only in combat, and only they can be carried out in it"
  // decision: D-309 "Outside those minutes a combat rule whose condition holds is amber with the reason „tylko w walce”"
  // decision: D-308 "During a manual map run and on its screen after its end, until „Restart” or „Zakończ”, the rule of the copy that wins now stands on the background `rule-winning`"
  const state = fighting([group(1, ALWAYS, [rule(11, ALWAYS, act("kick"))])]);
  const dying = {
    ...state,
    run: {
      ...state.run,
      minute: 185,
      body: { temperature: 37, satiety: 100, health: 5 },
    },
  };
  const fallen = advanceMinutes(dying, 1).state;
  assert.equal(fallen.run.death?.cause, "combat", "precondition");
  const signs = ruleSigns(fallen);
  assert.equal(signs.running, null);
  assert.equal(signs.judgement.rules[11].bar, "blocked");
  assert.equal(signs.judgement.rules[11].reason, "tylko w walce");
});

// The two winners of the minutes of an attack (D-309, D-1263). The fox does not defend and has 24
// health points; a kick takes 3 of them.
const FOX_HEALTH = 24;
const WOUNDED = { kind: "opponentHealthBelow", value: FOX_HEALTH };
const DODGE = act("dodge");
const KICK = act("kick");

/** `state`, in the minutes of an attack, with the fox in place of the wolf. */
function againstFox(state) {
  const activeCombat = { ...state.run.activeCombat, creatureId: "fox" };
  return { ...state, run: { ...state.run, activeCombat } };
}
const foxFight = (rules) => againstFox(fighting([group(1, ALWAYS, rules)]));
const asMage = (state, natureEnergy) => ({
  ...state,
  run: { ...state.run, hasNatureEnergy: true, natureEnergy },
});
const winners = ({ judgement, defence }) => [
  judgement.winner?.id ?? null,
  defence?.id ?? null,
];

/** `state` with a club in the main hand that beats a creature at one strike. */
function withDeadlyClub(state) {
  const club = pieceOfKind("club");
  const { character } = state.run;
  return {
    ...state,
    run: {
      ...state.run,
      character: {
        ...character,
        gear: { ...character.gear, mainHand: "club" },
        gearPieces: {
          ...character.gearPieces,
          mainHand: { ...club, numbers: { ...club.numbers, damage: 100 } },
        },
      },
    },
  };
}

test("in the minutes of an attack two rules win: that of the character's turn and that of its defence, read on the state the turn leaves", () => {
  // decision: D-309 "The combat rule that the defence of the character would choose after that turn, on the state the turn leaves, stands on `rule-winning` too (D-1263)."
  const signs = ruleSigns(
    foxFight([rule(11, WOUNDED, DODGE), rule(12, ALWAYS, KICK)]),
  );
  assert.deepEqual(winners(signs), [12, 11]);
  // The fox is at 24 at the attack, so only the state after the kick makes the condition hold.
  assert.deepEqual(signs.judgement.rules[11], { bar: "go", reason: null });
  assert.equal(signs.judgement.marks.rules[11], true);
  assert.deepEqual(signs.judgement.rules[12], { bar: "go", reason: null });
  assert.equal(signs.judgement.groups[1], "go");
});

test("a dodge below „Zawsze → Kopnij” wins and does not stand in its shade, after a change of the program in the fight too", () => {
  // decision: D-1263 "A program is one list of rules: in the character's turn the first feasible rule with an action other than „Odskocz” acts, and in the creature's turn the first feasible rule with „Odskocz”, its condition read on the state after the character's turn."
  const state = foxFight([rule(11, ALWAYS, KICK)]);
  assert.deepEqual(winners(ruleSigns(state)), [11, null]);
  const rules = [rule(11, ALWAYS, KICK), rule(12, ALWAYS, DODGE)];
  const edited = setProgram(state, program(group(1, ALWAYS, rules))).state;
  const signs = ruleSigns(edited);
  assert.deepEqual(winners(signs), [11, 12]);
  assert.deepEqual(signs.judgement.rules[12], { bar: "go", reason: null });
});

test("the defence that wins inside a function is named by its composed number", () => {
  // decision: D-309 "The signs of a rule of a function show in the same way what the first combat turn would choose now."
  const state = foxFight([]);
  const answers = functionOf(1, "Odpowiedź", [
    numbered(1, ALWAYS, KICK),
    numbered(2, WOUNDED, DODGE),
  ]);
  const copy = {
    ...state.run.copy,
    program: program(group(1, ALWAYS, [rule(11, ALWAYS, { use: 1 })])),
    functions: [answers],
  };
  const signs = ruleSigns({ ...state, run: { ...state.run, copy } });
  const inner = (id) => innerRuleId({ user: 11, inner: id });
  assert.deepEqual(winners(signs), [inner(1), inner(2)]);
  assert.equal(signs.judgement.rules[inner(2)].bar, "go");
});

test("a group whose condition holds only after the character's turn shows as going by its defence", () => {
  // decision: D-309 "The combat rule that the defence of the character would choose after that turn, on the state the turn leaves, stands on `rule-winning` too (D-1263)."
  const signs = ruleSigns(
    againstFox(
      fighting([
        group(1, WOUNDED, [rule(11, ALWAYS, DODGE)]),
        group(2, ALWAYS, [rule(21, ALWAYS, KICK)]),
      ]),
    ),
  );
  assert.deepEqual(winners(signs), [21, 11]);
  assert.equal(signs.judgement.groups[1], "go");
  assert.equal(signs.judgement.marks.groups[1], true);
});

test("no defence wins where nothing holds or the resource does not suffice", () => {
  // decision: D-1263 "A program is one list of rules: in the character's turn the first feasible rule with an action other than „Odskocz” acts, and in the creature's turn the first feasible rule with „Odskocz”, its condition read on the state after the character's turn."
  const unmet = ruleSigns(
    foxFight([rule(11, NEVER, DODGE), rule(12, ALWAYS, KICK)]),
  );
  assert.deepEqual(winners(unmet), [12, null]);
  assert.deepEqual(unmet.judgement.rules[11], { bar: "unmet", reason: null });
  // A mage pays 5 nature energy for „Odskocz” and nothing for „Kopnij”.
  const spent = ruleSigns(
    asMage(foxFight([rule(11, ALWAYS, DODGE), rule(12, ALWAYS, KICK)]), 4),
  );
  assert.deepEqual(winners(spent), [12, null]);
  assert.deepEqual(spent.judgement.rules[11], {
    bar: "blocked",
    reason: "brak energii natury: 4 z 5",
  });
});

test("no defence wins where the character's turn beats the creature", () => {
  // decision: D-309 "The combat rule that the defence of the character would choose after that turn, on the state the turn leaves, stands on `rule-winning` too (D-1263)."
  const state = foxFight([
    rule(11, ALWAYS, DODGE),
    rule(12, ALWAYS, { kind: "strike", item: "club" }),
  ]);
  assert.deepEqual(winners(ruleSigns(withDeadlyClub(state))), [12, null]);
});

test("a rule of „Odskocz” still shows the judging of the state the turn leaves where the creature does not get to strike", () => {
  // decision: D-309 "In the minutes of an attack, from the minute of the attack to the resolving of its turns, the signs of the copy show what the first combat turn would choose now"
  // The club beats the fox in the character's turn, and only then is the fox below 24.
  const state = foxFight([
    rule(11, WOUNDED, DODGE),
    rule(12, ALWAYS, { kind: "strike", item: "club" }),
  ]);
  const signs = ruleSigns(withDeadlyClub(state));
  assert.deepEqual(winners(signs), [12, null]);
  assert.deepEqual(signs.judgement.rules[11], { bar: "go", reason: null });
  assert.equal(signs.judgement.marks.rules[11], true);
  assert.equal(signs.judgement.groups[1], "go");
});

test("no defence wins where the character flees by „Podmuch” in its turn", () => {
  // decision: D-309 "The combat rule that the defence of the character would choose after that turn, on the state the turn leaves, stands on `rule-winning` too (D-1263)."
  const state = foxFight([
    rule(11, ALWAYS, DODGE),
    rule(12, ALWAYS, act("gust")),
  ]);
  assert.deepEqual(winners(ruleSigns(asMage(state, 100))), [12, null]);
});

test("no defence wins where the fire beats the creature before its blow", () => {
  // decision: D-309 "The combat rule that the defence of the character would choose after that turn, on the state the turn leaves, stands on `rule-winning` too (D-1263)."
  const mage = asMage(
    foxFight([rule(11, ALWAYS, DODGE), rule(12, ALWAYS, act("ember"))]),
    100,
  );
  assert.deepEqual(winners(ruleSigns(mage)), [12, 11], "precondition");
  // „Żar” takes 3 health points right before the blow, so a fox of 3 burns down.
  const { health } = CREATURES.fox;
  CREATURES.fox.health = 3;
  try {
    assert.deepEqual(winners(ruleSigns({ ...mage })), [12, null]);
  } finally {
    CREATURES.fox.health = health;
  }
});

test("outside a fight no defence wins and a rule with „Odskocz” is amber with „tylko w walce”", () => {
  // decision: D-309 "Outside those minutes a combat rule whose condition holds is amber with the reason „tylko w walce”"
  const signs = ruleSigns(
    sentWith([group(1, ALWAYS, [rule(11, ALWAYS, DODGE), EXPLORE_RULE])]),
  );
  assert.equal(signs.defence, null);
  assert.deepEqual(signs.judgement.rules[11], {
    bar: "blocked",
    reason: "tylko w walce",
  });
});

test("the reading of the pick in a fight goes to the rule of the character's turn and reads the defence above it as one that cannot start", () => {
  // decision: D-1263 "A program is one list of rules: in the character's turn the first feasible rule with an action other than „Odskocz” acts, and in the creature's turn the first feasible rule with „Odskocz”, its condition read on the state after the character's turn."
  const state = foxFight([rule(11, ALWAYS, DODGE), rule(12, ALWAYS, KICK)]);
  assert.deepEqual(readPick(state), [
    { kind: "group", id: 1, found: "holds" },
    { kind: "rule", id: 11, found: "cannotStart" },
    { kind: "rule", id: 12, found: "wins" },
  ]);
  assert.equal(nowAndNext(state).next.ruleId, 12);
});

test("a rule of a fight works in the character's turn or the creature's, any other in neither", () => {
  // decision: D-1263 "A rule of a fight carries a caption that says whose turn it works in, „Twoja tura” or „tura zwierzęcia”."
  const turns = [
    [DODGE, "creature"],
    [KICK, "character"],
    [{ kind: "strike", item: "stick" }, "character"],
    [act("spark"), "character"],
    [{ kind: "equip", item: "stick" }, null],
    [act("explore"), null],
    [{ use: 1 }, null],
  ];
  for (const [action, turn] of turns)
    assert.equal(
      turnOfRule(rule(1, ALWAYS, action)),
      turn,
      JSON.stringify(action),
    );
});

// What „Teraz” and „Potem” name (D-334, D-335, D-147): the one function beside `ruleSigns`. The
// expected values are written out from the examples of those decisions and from the data (the
// explore action takes 20 game minutes).
const NOW_WOLF = { kind: "combat", creatureId: "wolf" };

/** The state of a rule's action in its sixth game minute: 5 of 5 minutes at the start, 3 at minute 12. */
function underWay(overrides = {}) {
  const started = sentWith([group(1, ALWAYS, [EXPLORE_RULE])]);
  return {
    ...started,
    ...overrides,
    run: {
      ...started.run,
      minute: 12,
      current: {
        activity: { kind: "rule", ruleId: 7, action: act("explore") },
        startMinute: 10,
        endMinute: 15,
        stepTo: null,
      },
    },
  };
}

/** The state after a death of hunger in the next game minute, the activity of the death still on. */
function diedOfHunger() {
  const started = sentWith([group(1, ALWAYS, [EXPLORE_RULE])]);
  const starving = {
    ...started,
    run: {
      ...started.run,
      body: { temperature: 37, satiety: 20, health: 0.1 },
    },
  };
  const fallen = advanceMinutes(starving, 1).state;
  assert.equal(fallen.run.death?.cause, "hunger", "precondition");
  return fallen;
}

const KICK_OR_WANDER = [
  group(1, ALWAYS, [
    rule(11, ALWAYS, act("kick")),
    rule(12, ALWAYS, act("wander")),
  ]),
];

test("no map run, nothing for Teraz and Potem to name", () => {
  assert.equal(nowAndNext(newKnowingGame()), null);
});

test("Teraz names the action under way with its rule, the minutes left and the minutes in all, as at the start of a map run", () => {
  // decision: D-334 "While the character carries out an action the row holds the icon of the action and the action as the row of its program rule writes it, such as „Zbierz — Patyk”, at its right the number of the program rule the action comes from and the minutes of the action"
  const started = sentWith([group(1, ALWAYS, [EXPLORE_RULE])]);
  assert.deepEqual(nowAndNext(started).now, {
    kind: "action",
    ruleId: 7,
    action: act("explore"),
    minutesLeft: 20,
    minutes: 20,
  });
  const later = advanceMinutes(started, 2).state;
  assert.equal(later.run.minute, 2, "precondition");
  assert.deepEqual(nowAndNext(later).now, {
    kind: "action",
    ruleId: 7,
    action: act("explore"),
    minutesLeft: 18,
    minutes: 20,
  });
});

test("Teraz reads 3 of 5 minutes at game minute 12 of an action from 10 to 15, paused or not", () => {
  // decision: D-334 "While the character carries out an action the row holds the icon of the action and the action as the row of its program rule writes it, such as „Zbierz — Patyk”, at its right the number of the program rule the action comes from and the minutes of the action"
  const expected = {
    kind: "action",
    ruleId: 7,
    action: act("explore"),
    minutesLeft: 3,
    minutes: 5,
  };
  assert.deepEqual(nowAndNext(underWay()).now, expected);
  assert.deepEqual(nowAndNext(underWay({ paused: true })).now, expected);
});

test("an action picked in the minute the last one ended has all its minutes left, and one fewer a minute later", () => {
  // decision: D-334 "While the character carries out an action the row holds the icon of the action and the action as the row of its program rule writes it, such as „Zbierz — Patyk”, at its right the number of the program rule the action comes from and the minutes of the action"
  // Explore takes 20 game minutes and reveals the tile, which turns the rule below it, wander, on.
  const started = sentWith([group(1, ALWAYS, [EXPLORE_RULE, WANDER_RULE])]);
  const picked = advanceMinutes(started, 20).state;
  assert.equal(picked.run.minute, 20, "precondition");
  assert.equal(picked.run.current.startMinute, 20, "precondition");
  const now = nowAndNext(picked).now;
  assert.equal(now.kind, "action");
  assert.equal(now.ruleId, 8);
  assert.equal(now.minutesLeft, now.minutes);
  const next = nowAndNext(advanceMinutes(picked, 1).state).now;
  assert.equal(next.ruleId, 8);
  assert.equal(next.minutesLeft, now.minutes - 1);
  assert.equal(next.minutes, now.minutes);
});

test("Teraz names a wait without a rule or minutes, and Potem names no rule", () => {
  // decision: D-334 "While the character waits the row reads „Czeka — żadna reguła nie pasuje”"
  // decision: D-335 "Where no rule is picked, the row reads „żadna reguła nie pasuje — postać stanie” in the role `warning`"
  const waiting = sentWith([
    group(1, ALWAYS, [rule(7, NEVER, act("explore"))]),
  ]);
  assert.equal(waiting.run.current.activity.kind, "wait", "precondition");
  assert.deepEqual(nowAndNext(waiting), {
    now: { kind: "wait" },
    next: { kind: "none" },
  });
});

test("Teraz names the creature fought from the minute of an attack through the minute before its resolution, and from the resolution minute the action started in it", () => {
  // decision: D-147 "„Teraz” reads „Walczy z wilkiem” from the minute of an attack through the minute before its resolution, and from the resolution minute it says what the character does, as in every other minute, while death or completion takes precedence and combat death reads „{archetyp} zginął w walce”, {archetyp} being the word of the character's archetype as D-334 gives it"
  // decision: D-334 "In the minutes of an attack before the minute of its resolution the row holds „Walczy z wilkiem” alone"
  let state = fighting(KICK_OR_WANDER);
  assert.equal(state.run.minute, 181, "precondition: the minute of the attack");
  for (let minute = 181; minute <= 185; minute += 1) {
    assert.equal(state.run.minute, minute);
    assert.deepEqual(nowAndNext(state).now, NOW_WOLF, `minute ${minute}`);
    state = advanceMinutes(state, 1).state;
  }
  assert.equal(state.run.minute, 186, "precondition: the resolution minute");
  assert.equal(state.run.activeCombat, null, "precondition");
  assert.equal(state.run.death, null, "precondition");
  assert.equal(state.run.current.startMinute, 186, "precondition");
  assert.equal(state.run.current.activity.ruleId, 12, "precondition");
  assert.equal(state.run.current.endMinute, 191, "precondition");
  assert.deepEqual(nowAndNext(state).now, {
    kind: "action",
    ruleId: 12,
    action: act("wander"),
    minutesLeft: 5,
    minutes: 5,
  });
  assert.deepEqual(nowAndNext(state).next, {
    kind: "rule",
    ruleId: 12,
    action: act("wander"),
  });
  const after = advanceMinutes(state, 1).state;
  assert.equal(after.run.minute, 187);
  assert.deepEqual(nowAndNext(after).now, {
    kind: "action",
    ruleId: 12,
    action: act("wander"),
    minutesLeft: 4,
    minutes: 5,
  });
});

test("in the minute an attack resolves with no rule that can start, Teraz reads the wait and Potem names none", () => {
  // decision: D-147 "„Teraz” reads „Walczy z wilkiem” from the minute of an attack through the minute before its resolution, and from the resolution minute it says what the character does, as in every other minute, while death or completion takes precedence and combat death reads „{archetyp} zginął w walce”, {archetyp} being the word of the character's archetype as D-334 gives it"
  // decision: D-334 "In the minutes of an attack before the minute of its resolution the row holds „Walczy z wilkiem” alone"
  const resolved = advanceMinutes(
    fighting([group(1, ALWAYS, [rule(11, ALWAYS, act("kick"))])]),
    5,
  ).state;
  assert.equal(resolved.run.minute, 186, "precondition: the resolution minute");
  assert.equal(resolved.run.activeCombat, null, "precondition");
  assert.equal(resolved.run.current.activity.kind, "wait", "precondition");
  assert.deepEqual(nowAndNext(resolved), {
    now: { kind: "wait" },
    next: { kind: "none" },
  });
});

test("Teraz names the cause of a death of cold, of hunger and in combat", () => {
  // decision: D-147 "„Teraz” reads „Walczy z wilkiem” from the minute of an attack through the minute before its resolution, and from the resolution minute it says what the character does, as in every other minute, while death or completion takes precedence and combat death reads „{archetyp} zginął w walce”, {archetyp} being the word of the character's archetype as D-334 gives it"
  // decision: D-334 "After the end of the map run it holds no bar either: after a completion it reads the completion text D-132 gives, and after a character's death the cause of the death in the role `text`"
  assert.deepEqual(nowAndNext(diedOfCold()).now, {
    kind: "death",
    cause: "cold",
  });
  assert.deepEqual(nowAndNext(diedOfHunger()).now, {
    kind: "death",
    cause: "hunger",
  });
  const state = fighting([group(1, ALWAYS, [rule(11, ALWAYS, act("kick"))])]);
  const fallen = advanceMinutes(
    {
      ...state,
      run: {
        ...state.run,
        minute: 184,
        body: { temperature: 37, satiety: 100, health: 5 },
      },
    },
    2,
  ).state;
  assert.equal(fallen.run.death?.cause, "combat", "precondition");
  assert.equal(fallen.run.lastCombat.resolveMinute, 186, "precondition");
  assert.equal(
    fallen.run.minute,
    fallen.run.lastCombat.resolveMinute,
    "precondition: the death is in the resolution minute",
  );
  assert.deepEqual(nowAndNext(fallen).now, { kind: "death", cause: "combat" });
});

test("a death after an encounter names its cause, not the fight", () => {
  // decision: D-147 "„Teraz” reads „Walczy z wilkiem” from the minute of an attack through the minute before its resolution, and from the resolution minute it says what the character does, as in every other minute, while death or completion takes precedence and combat death reads „{archetyp} zginął w walce”, {archetyp} being the word of the character's archetype as D-334 gives it"
  // decision: D-334 "After the end of the map run it holds no bar either: after a completion it reads the completion text D-132 gives, and after a character's death the cause of the death in the role `text`"
  const state = fighting(KICK_OR_WANDER);
  const resolved = advanceMinutes(state, 5).state;
  const later = {
    ...advanceMinutes(resolved, 1).state,
  };
  const dying = {
    ...later,
    run: {
      ...later.run,
      body: { temperature: 34, satiety: 100, health: 0.1 },
    },
  };
  const fallen = advanceMinutes(dying, 1).state;
  assert.equal(fallen.run.death?.cause, "cold", "precondition");
  assert.notEqual(fallen.run.lastCombat, null, "precondition");
  assert.deepEqual(nowAndNext(fallen).now, { kind: "death", cause: "cold" });
});

test("Teraz names the completion with the text of the map, also while an action goes on and in a resolution minute", () => {
  // decision: D-132 "After a completion the screen stays on the state of the game minute of the completion and time stands still for that map run, and „Teraz” reads the map's completion text, in Las „Las rozwiązany” and in Las — głębiej „Las — głębiej rozwiązany”, in the role `positive`"
  // decision: D-147 "„Teraz” reads „Walczy z wilkiem” from the minute of an attack through the minute before its resolution, and from the resolution minute it says what the character does, as in every other minute, while death or completion takes precedence and combat death reads „{archetyp} zginął w walce”, {archetyp} being the word of the character's archetype as D-334 gives it"
  // decision: D-334 "In the minutes of an attack before the minute of its resolution the row holds „Walczy z wilkiem” alone"
  const started = sentWith([group(1, ALWAYS, [WANDER_RULE, EXPLORE_RULE])]);
  const completed = {
    ...started,
    run: {
      ...started.run,
      minute: 50,
      completion: { minute: 50 },
      current: {
        activity: { kind: "rule", ruleId: 7, action: act("explore") },
        startMinute: 30,
        endMinute: 60,
        stepTo: null,
      },
    },
  };
  assert.deepEqual(nowAndNext(completed).now, {
    kind: "completion",
    text: "Las rozwiązany",
  });
  // The resolution minute of an attack on the second map, the map run complete in it.
  const deep = send(
    {
      ...setProgram(
        createCharacter({ ...newKnowingGame(), solvedMaps: ["forest"] }, "Ala")
          .state,
        program(...KICK_OR_WANDER),
      ).state,
    },
    { mapId: "forestDeep", characterId: 1 },
    T0,
  ).state;
  const activeCombat = {
    creatureId: "wolf",
    attackMinute: 181,
    resolveMinute: 186,
  };
  const fought = advanceMinutes(
    {
      ...deep,
      run: {
        ...deep.run,
        minute: 181,
        current: null,
        activeCombat,
        lastCombat: { ...activeCombat, result: null },
      },
    },
    5,
  ).state;
  assert.equal(fought.run.lastCombat.resolveMinute, fought.run.minute);
  assert.deepEqual(
    nowAndNext({
      ...fought,
      run: { ...fought.run, completion: { minute: 186 } },
    }).now,
    { kind: "completion", text: "Las — głębiej rozwiązany" },
  );
});

test("Potem names the rule the pick takes when the action under way ends, which differs from the rule that wins now", () => {
  // decision: D-335 "Under „Teraz”, in the frame „Teraz / Potem” (D-334), the row „Potem” holds the word „Potem” in the role `positive`, the icon and the action of the program rule that the game picks when the action under way ends"
  // Explore takes 20 game minutes and reveals the tile, which turns the rule below it, wander, on: the
  // rule that wins now is explore, the rule the pick takes at minute 20 is wander.
  const started = sentWith([group(1, ALWAYS, [EXPLORE_RULE, WANDER_RULE])]);
  assert.equal(ruleSigns(started).judgement.winner.id, 7, "precondition");
  assert.deepEqual(nowAndNext(started), {
    now: {
      kind: "action",
      ruleId: 7,
      action: act("explore"),
      minutesLeft: 20,
      minutes: 20,
    },
    next: { kind: "rule", ruleId: 8, action: act("wander") },
  });
});

test("Potem names no rule where the pick at the end of the action finds none, while Teraz names the action under way", () => {
  // decision: D-335 "Where no rule is picked, the row reads „żadna reguła nie pasuje — postać stanie” in the role `warning`"
  // Once explore has revealed the tile, no rule of the copy can start: the pick at minute 20 waits.
  const started = sentWith([group(1, ALWAYS, [EXPLORE_RULE])]);
  assert.equal(ruleSigns(started).judgement.winner.id, 7, "precondition");
  assert.equal(nowAndNext(started).now.ruleId, 7);
  assert.deepEqual(nowAndNext(started).next, { kind: "none" });
});

test("a change of the program during the action changes Potem at once, and Teraz stays with the rule that started", () => {
  // decision: D-335 "Under „Teraz”, in the frame „Teraz / Potem” (D-334), the row „Potem” holds the word „Potem” in the role `positive`, the icon and the action of the program rule that the game picks when the action under way ends"
  const started = sentWith([group(1, ALWAYS, [EXPLORE_RULE])]);
  assert.deepEqual(nowAndNext(started).next, { kind: "none" }, "precondition");
  const edited = setProgram(
    started,
    program(group(1, ALWAYS, [WANDER_RULE, EXPLORE_RULE])),
  ).state;
  const named = nowAndNext(edited);
  assert.equal(named.now.ruleId, 7, "Teraz stays with the rule that started");
  assert.deepEqual(named.next, {
    kind: "rule",
    ruleId: 8,
    action: act("wander"),
  });
});

// The explore under way stays the current action after a death or a completion, since no pick follows
// them; the program is then changed so that wander wins now. A forecast that did not stop at the death
// or the completion would name the explore under way, so these tests tell the two apart.
test("a death of cold before the end of the action gives the rule that wins now, which the pick would not take", () => {
  // decision: D-335 "Where an attack, a discovery, the death of the character or the completion of the map falls in the minutes up to that end, the end minute included"
  const started = sentWith([group(1, ALWAYS, [EXPLORE_RULE])]);
  const edited = setProgram(
    started,
    program(group(1, ALWAYS, [WANDER_RULE, EXPLORE_RULE])),
  ).state;
  const dying = {
    ...edited,
    run: {
      ...edited.run,
      body: { temperature: 34, satiety: 100, health: 0.1 },
    },
  };
  assert.equal(
    advanceMinutes(dying, 1).state.run.death?.cause,
    "cold",
    "precondition",
  );
  assert.equal(ruleSigns(dying).judgement.winner.id, 8, "precondition");
  assert.equal(dying.run.current.activity.ruleId, 7, "precondition");
  assert.deepEqual(nowAndNext(dying).next, {
    kind: "rule",
    ruleId: 8,
    action: act("wander"),
  });
});

test("a completion before the end of the action gives the rule that wins now, which the pick would not take", () => {
  // decision: D-335 "Where an attack, a discovery, the death of the character or the completion of the map falls in the minutes up to that end, the end minute included"
  const started = sentWith([group(1, ALWAYS, [EXPLORE_RULE])]);
  const edited = setProgram(
    started,
    program(group(1, ALWAYS, [WANDER_RULE, EXPLORE_RULE])),
  ).state;
  const nearly = { ...edited, run: { ...edited.run, streak: 479 } };
  const completed = advanceMinutes(nearly, 1).state;
  assert.notEqual(completed.run.completion, null, "precondition");
  assert.equal(ruleSigns(nearly).judgement.winner.id, 8, "precondition");
  assert.equal(nearly.run.current.activity.ruleId, 7, "precondition");
  assert.deepEqual(nowAndNext(nearly).next, {
    kind: "rule",
    ruleId: 8,
    action: act("wander"),
  });
});

test("a death after the end of the action leaves the forecast in force, counted from a later minute of the action", () => {
  // decision: D-335 "The rule is counted on a copy of the state rewound to the minute the action ends"
  // The explore runs from minute 0 to 20; at minute 12 the forecast spans the 8 minutes left. A death
  // at a minute from 21 to 32 lies outside that span, so the forecast names the wander, while a span
  // counted as the end of the action plus the minute now (32 minutes) would fall back.
  const started = sentWith([group(1, ALWAYS, [EXPLORE_RULE, WANDER_RULE])]);
  const later = advanceMinutes(started, 12).state;
  assert.equal(later.run.minute, 12, "precondition");
  assert.equal(later.run.current.endMinute, 20, "precondition");
  // At 34 degrees the health sets when the cold kills; the search takes the first health, in tenths
  // from 1.0 up, whose cold death falls in that span.
  const chilled = (health) => ({
    ...later,
    run: { ...later.run, body: { temperature: 34, satiety: 100, health } },
  });
  let found = null;
  for (let tenths = 10; tenths <= 100 && found === null; tenths += 1) {
    const death = advanceMinutes(chilled(tenths / 10), 32).state.run.death;
    if (death !== null && death.minute > 20 && death.minute <= 32)
      found = tenths / 10;
  }
  assert.notEqual(found, null, "precondition: a death after minute 20");
  assert.deepEqual(nowAndNext(chilled(found)).next, {
    kind: "rule",
    ruleId: 8,
    action: act("wander"),
  });
});

test("a wait names the pick of the next minute, which differs from the rule that wins now", () => {
  // decision: D-335 "Where no rule is picked, the row reads „żadna reguła nie pasuje — postać stanie” in the role `warning`"
  // A rule holds once the body is below 36.5 degrees; at 37 degrees none holds now, and one minute of
  // cooling brings the body under it, so the next minute's pick names the rule.
  const waiting = sentWith([
    group(1, ALWAYS, [
      rule(7, { kind: "temperatureBelow", value: 36.5 }, act("explore")),
    ]),
  ]);
  // The search takes the first temperature, in hundredths of a degree from 36.50 up, that the next
  // minute's cooling takes under 36.5: none holds now, the rule holds one minute on.
  let cold = null;
  for (
    let hundredths = 3650;
    hundredths <= 3700 && cold === null;
    hundredths += 1
  ) {
    const candidate = {
      ...waiting,
      run: {
        ...waiting.run,
        body: { ...waiting.run.body, temperature: hundredths / 100 },
      },
    };
    if (advanceMinutes(candidate, 1).state.run.body.temperature < 36.5)
      cold = candidate;
  }
  assert.notEqual(
    cold,
    null,
    "precondition: a cooling under 36.5 in one minute",
  );
  assert.equal(cold.run.current.activity.kind, "wait", "precondition");
  assert.equal(ruleSigns(cold).judgement.winner, null, "precondition");
  assert.deepEqual(nowAndNext(cold).next, {
    kind: "rule",
    ruleId: 7,
    action: act("explore"),
  });
});

test("after a won fight an action that starts later names the rule the pick takes when it ends, not the action itself", () => {
  // decision: D-335 "The rule is counted on a copy of the state rewound to the minute the action ends"
  // The fight's result stays in the map run after its resolution minute (D-147). In the minute 206 the
  // explore that started at 186 has ended and the wander starts; the row must name what the pick takes
  // when that wander ends, the explore on the tile the wander reached, and not the wander itself.
  let state = fighting([
    group(1, ALWAYS, [
      rule(11, ALWAYS, act("kick")),
      EXPLORE_RULE,
      WANDER_RULE,
    ]),
  ]);
  state = advanceMinutes(state, 25).state;
  assert.equal(state.run.minute, 206, "precondition: a later minute");
  assert.equal(state.run.death, null, "precondition");
  assert.equal(state.run.activeCombat, null, "precondition");
  assert.notEqual(
    state.run.lastCombat.result,
    null,
    "precondition: a fight with a result lies behind",
  );
  assert.equal(state.run.lastCombat.resolveMinute, 186, "precondition");
  assert.equal(
    state.run.current.startMinute,
    206,
    "precondition: an action starts in this minute",
  );
  assert.equal(state.run.current.activity.ruleId, 8, "precondition");
  assert.equal(ruleSigns(state).judgement.winner.id, 8, "precondition");
  const wanderEnd = state.run.current.endMinute;
  const afterWander = advanceMinutes(state, wanderEnd - 206).state;
  assert.equal(
    afterWander.run.current.activity.ruleId,
    7,
    "precondition: the pick at the end of the wander",
  );
  assert.deepEqual(nowAndNext(state).next, {
    kind: "rule",
    ruleId: 7,
    action: act("explore"),
  });
});

test("in the minute an attack resolves, Potem names the rule the pick takes when the action started in it ends", () => {
  // decision: D-335 "The rule is counted on a copy of the state rewound to the minute the action ends"
  // The explore that starts at the resolution minute, minute 186, ends in 20 minutes; the wander the
  // pick takes then is not the rule the action at 186 carries.
  let state = fighting([
    group(1, ALWAYS, [
      rule(11, ALWAYS, act("kick")),
      EXPLORE_RULE,
      WANDER_RULE,
    ]),
  ]);
  state = advanceMinutes(state, 5).state;
  assert.equal(state.run.minute, 186, "precondition: the resolution minute");
  assert.equal(state.run.activeCombat, null, "precondition");
  assert.equal(state.run.current.startMinute, 186, "precondition");
  assert.equal(state.run.current.activity.ruleId, 7, "precondition");
  assert.deepEqual(nowAndNext(state), {
    now: {
      kind: "action",
      ruleId: 7,
      action: act("explore"),
      minutesLeft: 20,
      minutes: 20,
    },
    next: { kind: "rule", ruleId: 8, action: act("wander") },
  });
});

test("a discovery in the minute the action ends gives the rule that wins now, the end minute included", () => {
  // decision: D-335 "Where an attack, a discovery, the death of the character or the completion of the map falls in the minutes up to that end, the end minute included"
  // With nothing yet in the Understanding, explore discovers the tile's contents at its last minute.
  const started = sentWith(
    [group(1, ALWAYS, [EXPLORE_RULE, WANDER_RULE])],
    newUnderstanding(),
  );
  const span = advanceMinutes(started, 20);
  assert.ok(
    span.events.some(
      (event) => event.kind === "discovered" && event.minute === 20,
    ),
    "precondition: a discovery at the end minute",
  );
  assert.deepEqual(nowAndNext(started).next, {
    kind: "rule",
    ruleId: 7,
    action: act("explore"),
  });
});

test("an attack drawn from the generator before the end of the action gives the rule that wins now", () => {
  // decision: D-335 "Where an attack, a discovery, the death of the character or the completion of the map falls in the minutes up to that end, the end minute included"
  // The attack is a draw of the generator the state holds; the seeds are tried in order, the first that
  // attacks within the explore's 20 minutes is taken, so the test does not depend on one fixed number.
  const deep = send(
    {
      ...setProgram(
        createCharacter({ ...newKnowingGame(), solvedMaps: ["forest"] }, "Ala")
          .state,
        program(group(1, ALWAYS, [EXPLORE_RULE, WANDER_RULE])),
      ).state,
    },
    { mapId: "forestDeep", characterId: 1 },
    T0,
  ).state;
  let attacking = null;
  for (let seed = 1; seed < 400 && attacking === null; seed += 1) {
    const candidate = {
      ...deep,
      run: {
        ...deep.run,
        attackRandom: seed * 7919 + 1,
        attackCooldownStart: -1000,
      },
    };
    if (
      advanceMinutes(candidate, 20).events.some(
        (event) => event.kind === "attacked",
      )
    )
      attacking = candidate;
  }
  assert.notEqual(
    attacking,
    null,
    "precondition: an attack within the explore",
  );
  assert.equal(ruleSigns(attacking).judgement.winner.id, 7, "precondition");
  assert.deepEqual(nowAndNext(attacking).next, {
    kind: "rule",
    ruleId: 7,
    action: act("explore"),
  });
});

test("Potem names no rule where none wins, in the minutes of an attack too", () => {
  // decision: D-147 "„Teraz” reads „Walczy z wilkiem” from the minute of an attack through the minute before its resolution, and from the resolution minute it says what the character does, as in every other minute, while death or completion takes precedence and combat death reads „{archetyp} zginął w walce”, {archetyp} being the word of the character's archetype as D-334 gives it"
  // decision: D-335 "Where no rule is picked, the row reads „żadna reguła nie pasuje — postać stanie” in the role `warning`"
  const idle = sentWith([group(1, ALWAYS, [rule(7, NEVER, act("explore"))])]);
  assert.deepEqual(nowAndNext(idle).next, { kind: "none" });
  const fight = fighting([group(1, ALWAYS, [rule(7, ALWAYS, act("explore"))])]);
  const named = nowAndNext(fight);
  assert.deepEqual(named.now, NOW_WOLF);
  assert.deepEqual(named.next, { kind: "none" });
});

test("in the minutes of an attack Potem names the combat rule the turn would choose, not the rule an ordinary pick would take", () => {
  // decision: D-147 "„Teraz” reads „Walczy z wilkiem” from the minute of an attack through the minute before its resolution, and from the resolution minute it says what the character does, as in every other minute, while death or completion takes precedence and combat death reads „{archetyp} zginął w walce”, {archetyp} being the word of the character's archetype as D-334 gives it"
  // decision: D-335 "In the minutes of an attack the row names the combat rule the turn would choose"
  const state = fighting([
    group(1, ALWAYS, [
      rule(11, ALWAYS, act("explore")),
      rule(
        12,
        { kind: "opponentHealthBelow", value: WOLF_HEALTH },
        act("dodge"),
      ),
      rule(13, ALWAYS, act("kick")),
    ]),
  ]);
  assert.equal(
    chooseActivity(state.run, state.run.copy.program).ruleId,
    11,
    "precondition: an ordinary pick takes the first rule",
  );
  const named = nowAndNext(state);
  assert.deepEqual(named.now, NOW_WOLF);
  assert.deepEqual(named.next, {
    kind: "rule",
    ruleId: 13,
    action: act("kick"),
  });
  assert.equal(named.next.ruleId, ruleSigns(state).judgement.winner.id);
});

test("after a death Potem names the rule that wins at the stopped minute", () => {
  // decision: D-335 "On the screen after the end of a map run it names the rule that wins at the stopped game minute"
  const fallen = diedOfCold();
  const edited = setProgram(
    fallen,
    program(group(1, ALWAYS, [WANDER_RULE, EXPLORE_RULE])),
  ).state;
  const named = nowAndNext(edited);
  assert.deepEqual(named.now, { kind: "death", cause: "cold" });
  assert.deepEqual(named.next, {
    kind: "rule",
    ruleId: 8,
    action: act("wander"),
  });
  assert.equal(named.next.ruleId, ruleSigns(edited).judgement.winner.id);
});

test("Teraz and Potem change nothing in the state they read", () => {
  for (const state of [underWay(), fighting(KICK_OR_WANDER), diedOfCold()]) {
    const before = structuredClone(state);
    nowAndNext(state);
    assert.deepEqual(state, before);
  }
});

// Breaks: a forecast run again for each reader of one state, which the screen's rows „Teraz” and „Potem”
// and the plaques of the program, both reading one state, would pay for twice at every reading of the
// clock; and a forecast kept past the state it was run on.
test("Teraz and Potem of one state are run once, and the next state is run anew", () => {
  const state = underWay();
  assert.equal(nowAndNext(state), nowAndNext(state));
  const later = advanceMinutes(state, 1).state;
  assert.notEqual(nowAndNext(later), nowAndNext(state));
  assert.deepEqual(nowAndNext(later), nowAndNext(structuredClone(later)));
});
