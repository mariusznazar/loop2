// The one fault or none that each rule of a program has before and during a map run (D-305), and
// whether that fault is in sight in a map run.
import assert from "node:assert/strict";
import { test } from "node:test";
import { newGear } from "../../dist/browser/sim/character.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import {
  faultInSight,
  ruleFaults,
} from "../../dist/browser/sim/rule-faults.js";
import { reachOf } from "../../dist/browser/sim/understanding.js";
import { all, any } from "./reference-programs.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";
// The fox of this file, 24 health and bites of 3 and 8, is the one the fixture lays.
import "./small-fox-fixture.mjs";

const ALWAYS = { kind: "always" };
const stockBelow = (value, item = "stick") => ({
  kind: "itemBelow",
  item,
  value,
});
const atLeast = (value, item = "stick") => ({
  kind: "itemBelow",
  item,
  value,
  opposite: true,
});
const satietyBelow = (value) => ({ kind: "satietyBelow", value });

const EXPLORE = { kind: "explore" };
const WANDER = { kind: "wander" };
const GATHER = { kind: "gather", resource: "stick" };
const PATROL = { kind: "patrol", resource: "stick" };
const CAMPFIRE = { kind: "craftCampfire" };
const craft = (item) => ({ kind: "craft", item });
const equip = (item) => ({ kind: "equip", item });

const rule = (condition, action) => ({ condition, action });
const gather = (value) => rule(stockBelow(value), GATHER);
const campfire = (condition = ALWAYS) => rule(condition, CAMPFIRE);
const group = (condition, ...rules) => ({ condition, rules });

/** A program of the groups given, its rules numbered from 1 in the order they stand. */
function programOf(...groups) {
  let ruleId = 0;
  return {
    groups: groups.map((each, index) => ({
      id: index + 1,
      name: `Grupa ${index + 1}`,
      condition: each.condition,
      rules: each.rules.map((one) => ({ ...one, id: ++ruleId })),
    })),
    tripPlan: { take: [], bring: [] },
    nextGroupId: groups.length + 1,
    nextRuleId: ruleId + 1,
  };
}

const oneGroup = (...rules) => programOf(group(ALWAYS, ...rules));

/** The branches „Pełna garść” and „Obchód”, one rank each. */
const gathering = (...branches) => ({
  smallItemGathering: {
    practice: 0,
    ranks: Object.fromEntries(branches.map((id) => [id, 1])),
  },
});

/** The faults of a program with an empty backpack and gear on Skraj lasu, where nothing attacks. */
function faultsOf(program, given = {}) {
  const {
    skills = {},
    mapId = "forestEdge",
    stick = 0,
    held = {},
    take = [],
    bring = [],
    pack = {},
    archetypeId,
  } = given;
  const knowing = newKnowingGame();
  // Without an archetype the run's character is the one a new game creates.
  const state = archetypeId
    ? { ...knowing, team: { characters: [{ id: 0, archetypeId }] } }
    : knowing;
  const run = { mapId, character: { id: 0, skills } };
  const backpack = Object.fromEntries(
    Object.keys(ITEMS).map((item) => [
      item,
      item === "stick" ? stick : (pack[item] ?? 0),
    ]),
  );
  return ruleFaults({
    program: { ...program, tripPlan: { take, bring } },
    reach: reachOf({ ...state, run }),
    skills,
    mapId,
    backpack,
    gear: { ...newGear(), ...held },
  });
}

const threshold = (needed, below, gatherer = 1, neededBy = "action") => ({
  kind: "threshold",
  item: "stick",
  needed,
  neededBy,
  gatherer,
  below,
});

// decision: D-305 "The explanation names one reason, the first that holds of these three: the conditions of the rule and of its rule group can never hold together; one rule „Wędruj” above it, whose conditions hold whenever this rule's do, always wins, which is said of no rule that can start in combat; or the condition „Zapas co najmniej” or the action asks for more pieces of an item than the character has or can gather, every rule that gathers the item and can itself start stopping below that number by „Zapas poniżej”."
test("a campfire asks for 6 sticks, more than the gathering below a number gives", () => {
  for (const [value, expected] of [
    [4, threshold(6, 4)],
    [5, threshold(6, 5)],
    [6, undefined],
  ]) {
    const faults = faultsOf(oneGroup(gather(value), campfire()));
    assert.deepEqual(faults[2], expected, `below ${value}`);
    assert.equal(faults[1], undefined, `below ${value}: the gathering rule`);
  }
});

test("a gathering gives at once the pieces its branches and a patrol add", async (t) => {
  const patrol = rule(stockBelow(1), PATROL);
  const cases = [
    ["a full hand reaching 6", gather(5), ["fullHand"], undefined],
    ["a full hand reaching 5", gather(4), ["fullHand"], threshold(6, 4)],
    ["a patrol below 1 reaching 12", patrol, ["patrol"], undefined],
  ];
  for (const [name, gatherer, branches, expected] of cases)
    await t.test(name, () => {
      const faults = faultsOf(oneGroup(gatherer, campfire()), {
        skills: gathering(...branches),
      });
      assert.deepEqual(faults[2], expected);
    });
});

test("what the character holds counts among the most it can have", () => {
  const program = oneGroup(gather(4), campfire());
  assert.equal(faultsOf(program, { stick: 6 })[2], undefined);
  assert.deepEqual(faultsOf(program, { stick: 5 })[2], threshold(6, 4));
});

test("the fault names the rule with the highest bound, the first of equal ones, and its number", () => {
  const equal = oneGroup(gather(3), gather(4), gather(4), campfire());
  assert.deepEqual(faultsOf(equal)[4], threshold(6, 4, 2));
  const patrol = oneGroup(
    gather(5),
    rule(stockBelow(2), PATROL),
    campfire(atLeast(20)),
  );
  assert.deepEqual(
    faultsOf(patrol, { skills: gathering("patrol") })[3],
    threshold(20, 2, 2, "rule"),
  );
});

test("the numbers of a gathering rule and of its group bound it together", async (t) => {
  const bounded = (outer, own) =>
    programOf(group(outer, rule(own, GATHER)), group(ALWAYS, campfire()));
  const contradicted = all(atLeast(12), stockBelow(10));
  const cases = [
    ["a number of the group alone", bounded(stockBelow(4), ALWAYS), 4],
    ["the lower one of the group", bounded(stockBelow(4), stockBelow(8)), 4],
    ["the lower one of the rule", bounded(stockBelow(8), stockBelow(4)), 4],
    [
      "the lowest of „wszystkie”",
      bounded(ALWAYS, all(stockBelow(5), stockBelow(4))),
      4,
    ],
    [
      "the highest of „którykolwiek”",
      bounded(ALWAYS, any(stockBelow(3), stockBelow(5))),
      5,
    ],
    [
      "none where an alternative has none",
      bounded(ALWAYS, any(stockBelow(3), ALWAYS)),
      null,
    ],
    [
      "an alternative that contradicts itself left out",
      bounded(ALWAYS, any(stockBelow(5), contradicted)),
      5,
    ],
    ["no number at all", bounded(ALWAYS, ALWAYS), null],
    ["„Zapas co najmniej” is no number", bounded(ALWAYS, atLeast(1)), null],
  ];
  for (const [name, program, number] of cases)
    await t.test(name, () => {
      assert.deepEqual(
        faultsOf(program)[2],
        number === null ? undefined : threshold(6, number),
      );
    });
});

test("a gathering rule that cannot start gathers nothing, so the game is silent", async (t) => {
  const crafting = campfire();
  const contradicted = rule(all(stockBelow(4), atLeast(6)), GATHER);
  const cases = [
    ["switched off", oneGroup(crafting, gather(0))],
    ["contradictory", oneGroup(crafting, contradicted)],
    [
      "covered by a wandering above",
      oneGroup(crafting, rule(ALWAYS, WANDER), gather(4)),
    ],
    [
      "of a branch not bought",
      oneGroup(campfire(atLeast(20)), rule(stockBelow(4), PATROL)),
    ],
    ["not there", oneGroup(crafting)],
    [
      "one of them with no limit",
      oneGroup(crafting, gather(4), rule(ALWAYS, GATHER)),
    ],
  ];
  for (const [name, program] of cases)
    await t.test(name, () => {
      assert.equal(faultsOf(program)[1], undefined);
    });
  await t.test("another live one still bounds", () => {
    const program = oneGroup(crafting, gather(0), gather(4));
    assert.deepEqual(faultsOf(program)[1], threshold(6, 4, 3));
  });
  await t.test("an unbought patrol does not raise the bound", () => {
    const program = oneGroup(crafting, gather(4), rule(stockBelow(2), PATROL));
    assert.deepEqual(faultsOf(program)[1], threshold(6, 4, 2));
  });
});

test("a „Zapas co najmniej” of the rule or of its group is named before the action", async (t) => {
  const explore = (condition) => oneGroup(gather(4), rule(condition, EXPLORE));
  const mossPatrol = { kind: "patrol", resource: "moss" };
  const unbought = oneGroup(gather(4), rule(atLeast(6), mossPatrol));
  const cases = [
    ["in the rule", explore(atLeast(6)), threshold(6, 4, 1, "rule")],
    [
      "in the group",
      programOf(
        group(ALWAYS, gather(4)),
        group(atLeast(6), rule(ALWAYS, EXPLORE)),
      ),
      threshold(6, 4, 1, "group"),
    ],
    [
      "beside an action that lacks too",
      oneGroup(gather(4), campfire(atLeast(7))),
      threshold(7, 4, 1, "rule"),
    ],
    [
      "in every alternative, the first one",
      explore(any(atLeast(6), atLeast(8))),
      threshold(6, 4, 1, "rule"),
    ],
    [
      "in one alternative only",
      explore(any(atLeast(6), satietyBelow(50))),
      undefined,
    ],
    ["within what the gathering gives", explore(atLeast(4)), undefined],
    [
      "of a rule switched off",
      explore(all(atLeast(6), satietyBelow(0))),
      undefined,
    ],
    ["of a rule with a reason of its own", unbought, undefined],
  ];
  for (const [name, program, expected] of cases)
    await t.test(name, () => {
      assert.deepEqual(faultsOf(program)[2], expected);
    });
  await t.test("of the same rule once its branch is bought", () => {
    const faults = faultsOf(unbought, { skills: gathering("patrol") });
    assert.deepEqual(faults[2], threshold(6, 4, 1, "rule"));
  });
});

/** Runs `body` with `key` of `row` set to `value`, a row of the game data as it may one day stand. */
function withData(row, key, value, body) {
  const kept = row[key];
  row[key] = value;
  try {
    body();
  } finally {
    if (kept === undefined) delete row[key];
    else row[key] = kept;
  }
}

/** Runs `body` while „Wytwórz — pochodnia”, a recipe of the mage, uses up the pieces of `uses`. */
function withTorchOf(uses, body) {
  const recipe = {
    uses: Object.entries(uses).map(([item, count]) => ({ item, count })),
    minutes: 5,
  };
  withData(ITEMS.torch, "recipe", recipe, body);
}

test("of the pieces of a recipe the first the program does not gather enough of is named", () => {
  const moss = { kind: "gather", resource: "moss" };
  const program = oneGroup(
    gather(3),
    rule(stockBelow(1, "moss"), moss),
    rule(ALWAYS, craft("torch")),
  );
  withTorchOf({ stick: 3, moss: 3 }, () => {
    assert.deepEqual(faultsOf(program)[3], {
      ...threshold(3, 1, 2),
      item: "moss",
    });
  });
  withTorchOf({ stick: 4, moss: 3 }, () => {
    assert.deepEqual(faultsOf(program)[3], threshold(4, 3));
  });
});

// decision: D-305 "Where the game is not certain it shows no mark: where the missing pieces may come otherwise than by gathering, from crafting, „Przekuj — miecz”, „Rozbierz — ognisko”, „Przywołaj”, a creature of the map, a change of gear or the list „Zabierz”; where no rule of the program gathers the item"
test("a threshold is silent where the item can come another way", async (t) => {
  const program = oneGroup(gather(4), campfire());
  await t.test("the chest gives as many as needed", () => {
    const take = (count) => ({ take: [{ item: "stick", count }] });
    assert.equal(faultsOf(program, take(6))[2], undefined);
    assert.deepEqual(faultsOf(program, take(5))[2], threshold(6, 4));
  });
  await t.test("another rule makes it", () => {
    const made = (condition) =>
      oneGroup(gather(4), campfire(), rule(condition, craft("stick")));
    const recipe = { uses: [{ item: "moss", count: 1 }], minutes: 5 };
    withData(ITEMS.stick, "recipe", recipe, () => {
      assert.equal(faultsOf(made(ALWAYS))[2], undefined);
      assert.deepEqual(faultsOf(made(satietyBelow(0)))[2], threshold(6, 4));
    });
  });
  await t.test("„Rozbierz — ognisko” gives its sticks back", () => {
    const with_ = (condition, action = { kind: "dismantleCampfire" }) =>
      oneGroup(gather(4), campfire(), rule(condition, action));
    const skills = {
      campfireCrafting: { practice: 0, ranks: { dismantling: 1 } },
      renewSpell: { practice: 0, ranks: { greatRenewing: 1 } },
    };
    assert.equal(faultsOf(with_(ALWAYS), { skills })[2], undefined);
    // Its rule never starts, or its branch is not bought.
    const off = faultsOf(with_(satietyBelow(0)), { skills });
    assert.deepEqual(off[2], threshold(6, 4));
    assert.deepEqual(faultsOf(with_(ALWAYS))[2], threshold(6, 4));
    // An action that adds nothing leaves the mark.
    const renewing = with_(ALWAYS, { kind: "greatRenewal" });
    assert.deepEqual(faultsOf(renewing, { skills })[2], threshold(6, 4));
  });
  await t.test(
    "„Przywołaj” of the item brings it, and of another does not",
    () => {
      const berries = (resource) =>
        oneGroup(
          rule(stockBelow(2, "berry"), { kind: "gather", resource: "berry" }),
          rule(atLeast(5, "berry"), EXPLORE),
          rule(ALWAYS, { kind: "summon", resource }),
        );
      const skills = { senseSpell: { practice: 0, ranks: { summoning: 1 } } };
      assert.equal(faultsOf(berries("berry"), { skills })[2], undefined);
      const other = faultsOf(berries("mushroom"), { skills })[2];
      assert.deepEqual([other.kind, other.item], ["threshold", "berry"]);
    },
  );
  await t.test("a creature of the map leaves it", () => {
    const loot = [{ item: "stick", count: 1 }];
    withData(CREATURES.wolf, "loot", loot, () => {
      assert.equal(faultsOf(program, { mapId: "forestPack" })[2], undefined);
      assert.deepEqual(faultsOf(program)[2], threshold(6, 4));
    });
  });
  const held = { mainHand: "stick" };
  const swapping = (...more) =>
    oneGroup(gather(4), campfire(), rule(ALWAYS, equip("club")), ...more);
  await t.test("„Załóż” of another thing puts it back", () => {
    assert.equal(faultsOf(swapping(), { held })[2], undefined);
    assert.deepEqual(faultsOf(swapping())[2], threshold(6, 4));
  });
  await t.test("a rule first takes it where „Załóż” swaps it out", () => {
    for (const taking of [equip("stick"), { kind: "strike", item: "stick" }]) {
      const program_ = swapping(rule(ALWAYS, taking));
      assert.equal(faultsOf(program_)[2], undefined, taking.kind);
    }
  });
  await t.test("„Załóż” of the same thing does not", () => {
    const own = oneGroup(gather(4), campfire(), rule(ALWAYS, equip("stick")));
    assert.deepEqual(faultsOf(own, { held })[2], threshold(6, 4));
  });
});

/** A map run on Skraj lasu, its tiles revealed, with the backpack given. */
function runWith(backpack = {}, change = {}) {
  const state = newKnowingGame();
  const created = createCharacter(state, "Ala").state;
  const [character] = created.team.characters;
  const { run } = send(
    created,
    { mapId: "forestEdge", characterId: character.id },
    0,
  ).state;
  return {
    ...run,
    tiles: run.tiles.map((tile) => ({ ...tile, revealed: true })),
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, ...backpack },
    },
    ...change,
  };
}

/** Whether the fault of the rule `ruleId` of `program` is in sight in `run`. */
function inSight(program, ruleId, run) {
  const reach = reachOf(newKnowingGame());
  return faultInSight(run, program, reach, ruleId) !== null;
}

test("contradicting conditions are in sight at once, and a rule with no fault never", () => {
  const program = oneGroup(
    rule(all(stockBelow(4), atLeast(6)), EXPLORE),
    rule(ALWAYS, EXPLORE),
  );
  assert.equal(inSight(program, 1, runWith()), true);
  assert.equal(inSight(program, 2, runWith()), false);
});

test("a covered rule is in sight while it could start and the wandering above wins", () => {
  const program = oneGroup(rule(ALWAYS, WANDER), rule(ALWAYS, CAMPFIRE));
  assert.equal(inSight(program, 2, runWith({ stick: 6 })), true);
  assert.equal(inSight(program, 2, runWith({ stick: 5 })), false);
  const eaten = oneGroup(
    rule(ALWAYS, { kind: "eat", item: "berry" }),
    rule(ALWAYS, WANDER),
    rule(ALWAYS, CAMPFIRE),
  );
  assert.equal(inSight(eaten, 3, runWith({ stick: 6, berry: 1 })), false);
});

test("a threshold is in sight once no rule gathers the item and only those pieces lack", async (t) => {
  const program = oneGroup(gather(4), campfire(stockBelow(5)));
  await t.test("the gathering still goes on", () => {
    assert.equal(inSight(program, 2, runWith({ stick: 3 })), false);
  });
  await t.test("the gathering has stopped", () => {
    assert.equal(inSight(program, 2, runWith({ stick: 4 })), true);
  });
  await t.test("every gathering rule of the item has to stop", () => {
    const two = oneGroup(gather(2), gather(4), campfire());
    assert.equal(inSight(two, 3, runWith({ stick: 3 })), false);
    assert.equal(inSight(two, 3, runWith({ stick: 4 })), true);
  });
  await t.test("„Zapas poniżej” of its group does not stop it either", () => {
    const grouped = programOf(
      group(ALWAYS, gather(4)),
      group(stockBelow(5), campfire()),
    );
    assert.equal(inSight(grouped, 2, runWith({ stick: 4 })), true);
  });
  await t.test("its condition does not hold", () => {
    const hungry = oneGroup(gather(4), campfire(satietyBelow(1)));
    assert.equal(inSight(hungry, 2, runWith({ stick: 4 })), false);
  });
  await t.test("something else lacks too", () => {
    const torch = oneGroup(gather(2), rule(ALWAYS, craft("torch")));
    withTorchOf({ stick: 3, wolfHide: 1 }, () => {
      assert.equal(inSight(torch, 2, runWith({ stick: 2 })), false);
      assert.equal(inSight(torch, 2, runWith({ stick: 2, wolfHide: 1 })), true);
    });
  });
  await t.test("another lacking item is still gathered", () => {
    const moss = { kind: "gather", resource: "moss" };
    const torch = oneGroup(
      gather(3),
      rule(stockBelow(3, "moss"), moss),
      rule(ALWAYS, craft("torch")),
    );
    withTorchOf({ stick: 6, moss: 6 }, () => {
      assert.equal(inSight(torch, 3, runWith({ stick: 3, moss: 1 })), false);
      assert.equal(inSight(torch, 3, runWith({ stick: 3, moss: 3 })), true);
    });
  });
});

test("a threshold of a thing of the furnace is in sight only where the furnace would let it be made", () => {
  const program = oneGroup(gather(4), rule(ALWAYS, craft("sword")));
  const recipe = {
    uses: [{ item: "stick", count: 6 }],
    minutes: 40,
    workplace: "furnace",
  };
  const atFurnace = (minutesLeft) => {
    const run = runWith({ stick: 4 });
    const { at } = run.character;
    return { ...run, furnace: { at, minutesLeft, emberMinutesLeft: 0 } };
  };
  withData(ITEMS.sword, "recipe", recipe, () => {
    assert.equal(inSight(program, 2, atFurnace(40)), true);
    assert.equal(inSight(program, 2, atFurnace(39)), false);
    assert.equal(inSight(program, 2, atFurnace(0)), false);
  });
});

test("in the minutes of an attack a threshold is judged as a turn of combat", () => {
  const program = oneGroup(
    gather(4),
    rule(atLeast(6), equip("stick")),
    campfire(),
  );
  const attacked = runWith(
    { stick: 4 },
    { activeCombat: { creatureId: "wolf" } },
  );
  assert.equal(inSight(program, 2, attacked), true);
  assert.equal(inSight(program, 3, attacked), false);
  assert.equal(inSight(program, 3, runWith({ stick: 4 })), true);
});

test("in the minutes of an attack a threshold of a rule that defends is judged in the creature's turn", () => {
  // decision: D-1263 "A program is one list of rules: in the character's turn the first feasible rule with an action other than „Odskocz” acts, and in the creature's turn the first feasible rule with „Odskocz”, its condition read on the state after the character's turn."
  const attacked = runWith(
    { stick: 4 },
    { activeCombat: { creatureId: "fox" } },
  );
  // The fox has 24 health points, so only the state after the kick is below 24.
  const wounded = { kind: "opponentHealthBelow", value: 24 };
  const dodge = rule(all(atLeast(6), wounded), { kind: "dodge" });
  const kicking = oneGroup(gather(4), dodge, rule(ALWAYS, { kind: "kick" }));
  assert.equal(inSight(kicking, 2, attacked), true);
  assert.equal(inSight(oneGroup(gather(4), dodge), 2, attacked), false);
  assert.equal(inSight(kicking, 2, runWith({ stick: 4 })), false);
});

test("a threshold of a rule that defends is not in sight where the creature does not get to strike", () => {
  // decision: D-1263 "A program is one list of rules: in the character's turn the first feasible rule with an action other than „Odskocz” acts, and in the creature's turn the first feasible rule with „Odskocz”, its condition read on the state after the character's turn."
  const dodge = rule(atLeast(6), { kind: "dodge" });
  const strike = rule(ALWAYS, { kind: "strike", item: "club" });
  const program = oneGroup(gather(4), dodge, strike);
  const attacked = runWith(
    { stick: 4 },
    { activeCombat: { creatureId: "fox" } },
  );
  const club = pieceOfKind("club");
  const armedWith = (damage) => ({
    ...attacked,
    character: {
      ...attacked.character,
      gear: { ...attacked.character.gear, mainHand: "club" },
      gearPieces: {
        ...attacked.character.gearPieces,
        mainHand: { ...club, numbers: { ...club.numbers, damage } },
      },
    },
  });
  // The fox has 24 health points: it survives a blow of 1 and not one of 100.
  assert.equal(inSight(program, 2, armedWith(1)), true, "precondition");
  assert.equal(inSight(program, 2, armedWith(100)), false);
});

// decision: D-1315 "In a manual map run the mark of D-305 stands also at a rule „Opraw — {tusza}” whose carcass neither „Wynieś” nor „Zabierz” of the program that the map run carries out names, while the backpack holds none, though a creature of the map leaves such a carcass."
test("a dressing whose carcass no list names and the backpack lacks has a fault", async (t) => {
  const program = oneGroup(
    rule(ALWAYS, { kind: "dress", item: "wolfCarcass" }),
  );
  const listed = [{ item: "wolfCarcass", count: 1 }];
  const notBrought = { kind: "notBrought" };
  const cases = [
    ["neither list", {}, notBrought],
    ["„Wynieś” names it", { bring: listed }, undefined],
    ["„Zabierz” names it", { take: listed }, undefined],
    ["the backpack holds it", { pack: { wolfCarcass: 1 } }, undefined],
    [
      "„Wynieś” names the other carcass",
      { bring: [{ item: "bearCarcass", count: 1 }] },
      notBrought,
    ],
    ["no creature of the map leaves it", { mapId: "forestEdge" }, undefined],
  ];
  for (const [name, given, expected] of cases)
    await t.test(name, () => {
      const faults = faultsOf(program, {
        mapId: "forestPack",
        archetypeId: "cook",
        ...given,
      });
      assert.deepEqual(faults[1], expected);
    });
  await t.test("no creature of the map leaves that carcass", () => {
    const bear = oneGroup(rule(ALWAYS, { kind: "dress", item: "bearCarcass" }));
    const faults = faultsOf(bear, {
      mapId: "forestPack",
      archetypeId: "cook",
    });
    assert.equal(faults[1], undefined);
  });
});
