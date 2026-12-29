// What a character at the camp starts next, and why its work stops where nothing starts (D-1004,
// D-1007, D-1008, D-560).
import {
  ALWAYS,
  campCharacter,
  campEntry,
  campStore,
  flint,
} from "./camp-fixture.mjs";
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  campPick,
  campPickReads,
  campProgramFor,
} from "../../dist/browser/sim/camp-pick.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { newKnowingGame } from "./understanding-fixture.mjs";
import { programWithRules } from "./program-fixture.mjs";
import { frozen } from "./frozen.mjs";

const EAT_BERRY = { kind: "eat", item: "berry" };
const LIGHT = { kind: "lightCampfire" };
const STRIKE = { kind: "flintCampfire" };
const FEED = { kind: "feedCampfire", item: "stick" };
const craft = (item) => ({ kind: "craft", item });

const HUNGER = (cause) => ({ kind: "hunger", cause });
const FIRE = (noEnergy) => ({ kind: "fire", noEnergy });
const LEAVE = (item) => ({ kind: "leave", item });
const MISSING = (item) => ({ kind: "missing", item });
const FULL = { kind: "full" };

/** One group under „Zawsze” with a rule under „Zawsze” for each action, in the order given. */
const doing = (...actions) =>
  programWithRules(actions.map((action) => ({ condition: ALWAYS, action })));

function pick(
  program,
  camp,
  { who = campCharacter(), satiety, natureEnergy } = {},
) {
  return campPick(camp, who, campEntry({ satiety, natureEnergy }), program);
}

const starts = (action, minutes) => ({ action, minutes });

function assigned(program, who, understanding) {
  const game = newKnowingGame();
  return {
    ...game,
    understanding: understanding ?? game.understanding,
    programs: [
      ...game.programs,
      { id: 9, name: "Obóz", kind: "camp", program, contentRevision: 1 },
    ],
    campPrograms: { [who.id]: 9 },
  };
}

const actionsOf = (program) =>
  program.groups.flatMap((group) => group.rules.map((rule) => rule.action));

// Catches a suggested program taken for one with none assigned, and a map program carried out.
test("a character with no camp program assigned has none", () => {
  const who = campCharacter();
  const game = assigned(doing(EAT_BERRY), who);
  assert.equal(campProgramFor({ ...game, campPrograms: {} }, who), null);
  assert.equal(
    campProgramFor({ ...game, campPrograms: { [who.id]: 1 } }, who),
    null,
  );
});

// Catches the program given uncut, and a cut through the wrong archetype or Understanding.
test("the camp program is cut to what the character can do and the player knows", () => {
  // decision: D-560 "The campfire of the camp is lit only by a character that has a skill of lighting it and what the lighting takes, the flint or the lantern being there one of the chest in place of the backpack."
  const program = doing(EAT_BERRY, LIGHT, STRIKE, craft("rope"));
  const mage = campCharacter("elementalMage");
  assert.deepEqual(actionsOf(campProgramFor(assigned(program, mage), mage)), [
    EAT_BERRY,
    LIGHT,
  ]);
  const craftsman = campCharacter("craftsman");
  assert.deepEqual(
    actionsOf(campProgramFor(assigned(program, craftsman), craftsman)),
    [EAT_BERRY, STRIKE, craft("rope")],
  );
  const { understanding } = newKnowingGame();
  const unaware = {
    ...understanding,
    actions: understanding.actions.filter((kind) => kind !== "eat"),
  };
  assert.deepEqual(
    actionsOf(campProgramFor(assigned(program, mage, unaware), mage)),
    [LIGHT],
  );
});

// Catches „Zasil” cut by the archetype, and the other actions of the campfire skill let in with it.
test("„Zasil” stays for a character whose archetype lacks the skill of the campfire", () => {
  // decision: D-560 "Every character may feed that campfire, the practice going to one that has the skill „Wytwarzanie ogniska”."
  const program = doing(FEED, craft("firewood"), EAT_BERRY);
  const who = campCharacter("craftsman");
  const { predispositions } = ARCHETYPES.craftsman;
  ARCHETYPES.craftsman.predispositions = predispositions.filter(
    (skill) => skill !== "campfireCrafting",
  );
  try {
    assert.deepEqual(actionsOf(campProgramFor(assigned(program, who), who)), [
      FEED,
      EAT_BERRY,
    ]);
  } finally {
    ARCHETYPES.craftsman.predispositions = predispositions;
  }
});

// Catches the last rule taken for the first, and a group or a rule whose condition is passed over.
test("the first rule in order whose conditions hold and that can start is picked", () => {
  const program = {
    ...doing(),
    groups: [
      {
        id: 1,
        name: "Nie",
        condition: { kind: "satietyBelow", value: 50 },
        rules: [{ id: 1, condition: ALWAYS, action: craft("rope") }],
      },
      {
        id: 2,
        name: "Tak",
        condition: ALWAYS,
        rules: [
          {
            id: 2,
            condition: { kind: "satietyBelow", value: 50 },
            action: craft("rope"),
          },
          { id: 3, condition: ALWAYS, action: craft("driedBerry") },
          { id: 4, condition: ALWAYS, action: EAT_BERRY },
          { id: 5, condition: ALWAYS, action: craft("rope") },
        ],
      },
    ],
  };
  assert.deepEqual(
    pick(program, campStore({ berry: 1, fiber: 3 }, { fire: 10 })),
    starts(EAT_BERRY, 5),
  );
});

// Catches a condition read from anything but the chest, the campfire of the camp and the entry.
test("conditions read the whole chest, the campfire of the camp and the satiety and energy of the entry", () => {
  // decision: D-992 "The stock of a camp program is the one of the chest: the condition reads „Zapas w skrzynce”, stands in the group „Skrzynka” and takes numbers from 0 to 60, which is as many pieces as the chest holds."
  // decision: D-992 "„Czas palenia ogniska” reads the campfire of the camp and takes from 0 to 1440 game minutes."
  const holding = (condition, options = {}) =>
    pick(
      programWithRules([{ condition, action: EAT_BERRY }]),
      campStore({ berry: 4 }, { fire: 7, leave: { berry: 3 } }),
      options,
    );
  const eats = starts(EAT_BERRY, 5);
  for (const [condition, options, expected] of [
    [{ kind: "itemBelow", item: "berry", value: 5 }, {}, eats],
    // The pieces the camp leaves count in the stock too.
    [{ kind: "itemBelow", item: "berry", value: 4 }, {}, null],
    [{ kind: "itemBelow", item: "stick", value: 1 }, {}, eats],
    [{ kind: "campfireLeftBelow", value: 8 }, {}, eats],
    [{ kind: "campfireLeftBelow", value: 7 }, {}, null],
    [{ kind: "satietyBelow", value: 51 }, { satiety: 50 }, eats],
    [{ kind: "satietyBelow", value: 50 }, { satiety: 50 }, null],
    [{ kind: "natureEnergyBelow", value: 41 }, { natureEnergy: 40 }, eats],
    [{ kind: "natureEnergyBelow", value: 40 }, { natureEnergy: 40 }, null],
    [
      { kind: "natureEnergyBelow", value: 41 },
      { who: campCharacter("craftsman"), natureEnergy: 40 },
      null,
    ],
  ])
    assert.deepEqual(
      holding(condition, options),
      expected,
      JSON.stringify(condition),
    );
});

// Catches a gone part read as holding, or carried out.
test("a gone part never holds and a gone action is never started", () => {
  const camp = campStore({ berry: 1 });
  const gone = { gone: "Dawne" };
  assert.equal(
    pick(programWithRules([{ condition: gone, action: EAT_BERRY }]), camp),
    null,
  );
  assert.equal(
    pick(programWithRules([{ condition: ALWAYS, action: gone }]), camp),
    null,
  );
  const group = doing(EAT_BERRY);
  group.groups[0].condition = gone;
  assert.equal(pick(group, camp), null);
});

// Catches a bound off by one, and too few pieces confused with the player's setting.
test("an action takes its pieces only while the chest keeps what the player leaves", () => {
  // decision: D-1008 "Work at the camp takes what it needs from the chest with no reserve, until the player sets at an item „Zostaw co najmniej” (D-503): the camp then leaves at least that many of the item in the chest."
  const program = doing(craft("driedBerry"));
  const rows = [
    [{ berry: 3 }, {}, starts(craft("driedBerry"), 5)],
    [{ berry: 4 }, { berry: 1 }, starts(craft("driedBerry"), 5)],
    [{ berry: 3 }, { berry: 1 }, LEAVE("berry")],
    [{ berry: 2 }, { berry: 1 }, MISSING("berry")],
    [{}, {}, MISSING("berry")],
  ];
  for (const [pieces, leave, expected] of rows)
    assert.deepEqual(
      pick(program, campStore(pieces, { fire: 10, leave })),
      expected,
      JSON.stringify([pieces, leave]),
    );
});

// Catches the flint taken for a tool the setting does not bind.
test("a flint counts as a piece: from the last ones the player leaves not one use is taken", () => {
  const who = campCharacter("craftsman");
  const camp = (count, leave) =>
    campStore(
      { stick: 2, flint: count },
      { leave: { flint: leave }, chestPieces: [flint(), flint()] },
    );
  const program = doing(STRIKE);
  assert.deepEqual(pick(program, camp(1, 1), { who }), FIRE(false));
  assert.deepEqual(pick(program, camp(2, 1), { who }), starts(STRIKE, 5));
});

// Catches a lighting at a burning fire, a wrong price and a stop made of a fire that burns.
test("a lighting is started only at an extinguished campfire and with all it takes", () => {
  // decision: D-560 "The campfire of the camp is lit only by a character that has a skill of lighting it and what the lighting takes, the flint or the lantern being there one of the chest in place of the backpack."
  // decision: D-1007 "Nature energy comes back at the camp as on a map, from 60 satiety (D-377), and where its lack stops the work, that lack is named as the reason of the stop (D-447, D-1009)."
  const craftsman = campCharacter("craftsman");
  const two = { stick: 2 };
  const withFlint = campStore(
    { stick: 2, flint: 1 },
    { chestPieces: [flint()] },
  );
  assert.deepEqual(pick(doing(LIGHT), campStore(two)), starts(LIGHT, 5));
  assert.equal(pick(doing(LIGHT), campStore(two, { fire: 1 })), null);
  assert.deepEqual(
    pick(
      doing(LIGHT, EAT_BERRY),
      campStore({ stick: 2, berry: 1 }, { fire: 1 }),
    ),
    starts(EAT_BERRY, 5),
  );
  assert.deepEqual(pick(doing(LIGHT), campStore({ stick: 1 })), FIRE(false));
  assert.deepEqual(
    pick(doing(LIGHT), campStore(two), { natureEnergy: 10 }),
    starts(LIGHT, 5),
  );
  assert.deepEqual(
    pick(doing(LIGHT), campStore(two), { natureEnergy: 9 }),
    FIRE(true),
  );
  assert.deepEqual(
    pick(doing(LIGHT), campStore({}), { natureEnergy: 9 }),
    FIRE(false),
  );
  assert.deepEqual(
    pick(doing(STRIKE), withFlint, { who: craftsman, natureEnergy: 0 }),
    starts(STRIKE, 5),
  );
  assert.deepEqual(
    pick(doing(STRIKE), campStore(two), { who: craftsman }),
    FIRE(false),
  );
  assert.deepEqual(
    pick(doing(STRIKE), campStore({ flint: 1 }, { chestPieces: [flint()] }), {
      who: craftsman,
    }),
    FIRE(false),
  );
});

// Catches the sticks asked of a lighting that uses none.
test("a lighting that a branch frees of sticks starts whatever the player leaves of them", () => {
  const mage = campCharacter("elementalMage", {
    flameSpell: { cleanFlame: 1 },
  });
  const craftsman = campCharacter("craftsman", {
    fireStriking: { dryTinder: 1 },
  });
  const camp = campStore(
    { stick: 1, flint: 1 },
    { leave: { stick: 5 }, chestPieces: [flint()] },
  );
  assert.deepEqual(pick(doing(LIGHT), camp, { who: mage }), starts(LIGHT, 5));
  assert.deepEqual(
    pick(doing(STRIKE), camp, { who: craftsman }),
    starts(STRIKE, 5),
  );
});

// Catches fuel put into a fire that does not burn.
test("„Zasil” takes one piece and only into a burning campfire", () => {
  assert.deepEqual(
    pick(doing(FEED), campStore({ stick: 1 }, { fire: 1 })),
    starts(FEED, 5),
  );
  assert.deepEqual(pick(doing(FEED), campStore({ stick: 1 })), FIRE(false));
  assert.deepEqual(
    pick(doing(FEED), campStore({}, { fire: 1 })),
    MISSING("stick"),
  );
});

// Catches the room read before the ingredients are taken off, or without the result.
test("a making needs a fire, every ingredient and room for its result", () => {
  // decision: D-1004 "The ingredients of a thing made at the camp leave the chest only when the making ends, and a making starts only where its result fits in the chest."
  const rope = craft("rope");
  const program = doing(rope);
  const fire = { fire: 1 };
  assert.deepEqual(
    pick(program, campStore({ fiber: 3 }, fire)),
    starts(rope, 10),
  );
  assert.deepEqual(pick(program, campStore({ fiber: 3 })), FIRE(false));
  assert.deepEqual(
    pick(program, campStore({ fiber: 2 }, fire)),
    MISSING("fiber"),
  );
  // 62 pieces less 3 and the rope fill the 60 places; 63 leave no room.
  assert.deepEqual(
    pick(program, campStore({ fiber: 3, stone: 59 }, fire)),
    starts(rope, 10),
  );
  assert.deepEqual(
    pick(program, campStore({ fiber: 3, stone: 60 }, fire)),
    FULL,
  );
  // Every ingredient of a club is checked, not the first alone.
  assert.deepEqual(
    pick(doing(craft("club")), campStore({ stick: 9 }, fire)),
    MISSING("stone"),
  );
  assert.deepEqual(
    pick(doing(craft("club")), campStore({ stone: 1 }, fire)),
    MISSING("stick"),
  );
});

// Catches a sword begun at the camp, which has no furnace, or a stop told for a rule that never can start.
test("the making of a thing that needs a furnace gives way to the next rule and stops nothing", () => {
  const rope = craft("rope");
  const pieces = { ore: 6, rope: 1, fiber: 3 };
  const camp = campStore(pieces, { fire: 100 });
  assert.deepEqual(pick(doing(craft("sword"), rope), camp), starts(rope, 10));
  assert.equal(pick(doing(craft("sword")), camp), null);
  assert.equal(pick(doing(craft("sword")), campStore(pieces)), null);
  // The reason told is that of the next rule.
  assert.deepEqual(
    pick(doing(craft("sword"), rope), campStore({ ore: 6 }, { fire: 100 })),
    MISSING("fiber"),
  );
});

// Catches work going on below 30 satiety or at an extinguished campfire.
test("below 30 satiety and at an extinguished campfire only the work that brings food and fire back starts", () => {
  // decision: D-1004 "Where it has nothing to eat, or the common campfire of the camp does not burn, its work stops until there is food and fire again, save the work that brings them back: lighting and feeding the campfire."
  const pieces = { fiber: 3, stick: 2, berry: 1 };
  const burning = campStore(pieces, { fire: 1 });
  const out = campStore(pieces);
  const rope = craft("rope");
  const hungry = { satiety: 29 };
  assert.deepEqual(
    pick(doing(rope), burning, { satiety: 30 }),
    starts(rope, 10),
  );
  assert.deepEqual(pick(doing(rope), burning, hungry), HUNGER("noRule"));
  for (const [action, camp] of [
    [EAT_BERRY, burning],
    [EAT_BERRY, out],
    [FEED, burning],
    [LIGHT, out],
  ])
    assert.deepEqual(
      pick(doing(action), camp, hungry),
      starts(action, 5),
      action.kind,
    );
  assert.deepEqual(pick(doing(rope, FEED), out), FIRE(false));
});

// Catches a stop where no rule held, or where only the burning fire refused.
test("where nothing starts for no other cause than a burning fire, or no rule holds, there is no stop", () => {
  const never = {
    condition: { kind: "satietyBelow", value: 1 },
    action: EAT_BERRY,
  };
  assert.equal(pick(programWithRules([never]), campStore({})), null);
  assert.equal(
    pick(programWithRules([never]), campStore({}), { satiety: 10 }),
    null,
  );
  assert.equal(pick(doing(), campStore({}), { satiety: 10 }), null);
  assert.equal(
    pick(doing(LIGHT, STRIKE), campStore({}, { fire: 1 }), { satiety: 10 }),
    null,
  );
});

// Catches one cause of hunger taken for another.
test("a hungry character's stop says whether its program eats and whether the chest has its food", () => {
  // decision: D-1004 "A character with a camp program eats by the rule of that program, and one with none eats by itself."
  const at = { satiety: 10 };
  assert.deepEqual(
    pick(doing(FEED), campStore({ berry: 1 }), at),
    HUNGER("noRule"),
  );
  assert.deepEqual(
    pick(doing(EAT_BERRY), campStore({ mushroom: 5 }), at),
    HUNGER("noFood"),
  );
  // Berries left in the chest give hunger, not „zostaw co najmniej”.
  assert.deepEqual(
    pick(
      doing(EAT_BERRY),
      campStore({ berry: 2 }, { leave: { berry: 2 } }),
      at,
    ),
    HUNGER("noFood"),
  );
  // One of the foods the program names is enough for the chest to hold its food.
  const two = programWithRules([
    {
      condition: { kind: "satietyBelow", value: 5 },
      action: { kind: "eat", item: "mushroom" },
    },
    { condition: { kind: "satietyBelow", value: 5 }, action: EAT_BERRY },
    { condition: ALWAYS, action: FEED },
  ]);
  assert.deepEqual(pick(two, campStore({ berry: 1 }), at), HUNGER("other"));
  // The chest holds the berry the rule names, but its condition does not hold.
  const later = programWithRules([
    { condition: { kind: "satietyBelow", value: 5 }, action: EAT_BERRY },
    { condition: ALWAYS, action: FEED },
  ]);
  assert.deepEqual(pick(later, campStore({ berry: 1 }), at), HUNGER("other"));
});

// Catches two reasons named in the wrong order, whatever the order of the rules.
test("of several reasons the first of hunger, fire, the player's setting, a full chest and a lack is named", () => {
  const rope = craft("rope");
  const dried = craft("driedBerry");
  const club = craft("club");
  const full = { fiber: 3, stone: 60 };
  const leave = { fire: 1, leave: { berry: 1 } };
  const rows = [
    // Hunger before fire, the setting, the full chest and a lack.
    [doing(LIGHT), campStore({}), 10, HUNGER("noRule")],
    [doing(dried, FEED), campStore({ berry: 3 }, leave), 10, HUNGER("noRule")],
    [doing(rope), campStore(full, { fire: 1 }), 10, HUNGER("noRule")],
    // Fire before the setting, a full chest and a lack.
    [
      doing(EAT_BERRY, FEED),
      campStore({ berry: 1, stick: 1 }, { leave: { berry: 1 } }),
      100,
      FIRE(false),
    ],
    [doing(EAT_BERRY, rope), campStore(full), 100, FIRE(false)],
    // The setting before a full chest and a lack.
    [
      doing(rope, dried),
      campStore({ ...full, berry: 3 }, leave),
      100,
      LEAVE("berry"),
    ],
    [doing(rope, dried), campStore({ berry: 3 }, leave), 100, LEAVE("berry")],
    // A full chest before a lack.
    [doing(FEED, rope), campStore(full, { fire: 1 }), 100, FULL],
    // Within one making too.
    [
      doing(club),
      campStore({ stick: 1 }, { fire: 1, leave: { stick: 1 } }),
      100,
      LEAVE("stick"),
    ],
    [doing(club), campStore({ stone: 70 }, { fire: 1 }), 100, FULL],
    // The order of the rules does not move the order of the reasons.
    [
      doing(FEED, EAT_BERRY),
      campStore({ berry: 1, stick: 1 }, { leave: { berry: 1 } }),
      100,
      FIRE(false),
    ],
    [
      doing(dried, rope),
      campStore({ ...full, berry: 3 }, leave),
      100,
      LEAVE("berry"),
    ],
    // Of two reasons of one rank, that of the earlier rule.
    [doing(rope, dried), campStore({}, { fire: 1 }), 100, MISSING("fiber")],
  ];
  for (const [index, [program, camp, satiety, expected]] of rows.entries())
    assert.deepEqual(
      pick(program, camp, { satiety }),
      expected,
      `row ${index}`,
    );
});

// Catches the energy lost behind a later lighting, or behind a feeding.
test("a lighting that lacks only nature energy is named beside the extinguished fire", () => {
  const camp = campStore({ stick: 2 });
  const low = { natureEnergy: 0 };
  assert.deepEqual(pick(doing(LIGHT, STRIKE), camp, low), FIRE(true));
  assert.deepEqual(pick(doing(STRIKE, LIGHT), camp, low), FIRE(true));
  assert.deepEqual(pick(doing(FEED, LIGHT), camp, low), FIRE(true));
});

// Catches minutes read without the skills or the tool of the chest.
test("the minutes are those of the action with the character's branches and the tool of the chest", () => {
  const eater = campCharacter("elementalMage", { eating: { quickMeal: 1 } });
  assert.deepEqual(
    pick(doing(EAT_BERRY), campStore({ berry: 1 }), { who: eater }),
    starts(EAT_BERRY, 4),
  );
  const striker = campStore(
    { stick: 2, flint: 1 },
    { chestPieces: [flint({ shortening: 2 })] },
  );
  assert.deepEqual(
    pick(doing(STRIKE), striker, { who: campCharacter("craftsman") }),
    starts(STRIKE, 3),
  );
});

// Catches a character without a program that starves beside food, or eats the wrong one.
test("a character with no camp program eats below 30 satiety the food the chest holds most of", () => {
  // decision: D-1004 "A character with a camp program eats by the rule of that program, and one with none eats by itself."
  const eats = (item) =>
    starts({ kind: "eat", item }, item === "mushroom" ? 3 : 5);
  const at = { satiety: 29 };
  const rows = [
    [{ berry: 2, mushroom: 3 }, {}, eats("mushroom")],
    // At a tie the first in the order of the item data.
    [{ mushroom: 2, berry: 2 }, {}, eats("berry")],
    [{ mushroom: 2, driedBerry: 2 }, {}, eats("driedBerry")],
    // The count is that of the whole chest, among the foods the setting lets go.
    [{ berry: 5, mushroom: 3 }, { berry: 4 }, eats("berry")],
    [{ berry: 5, mushroom: 3 }, { berry: 5 }, eats("mushroom")],
    [{ stick: 9 }, {}, HUNGER("noFood")],
    [{ berry: 1 }, { berry: 1 }, HUNGER("noFood")],
  ];
  for (const [pieces, leave, expected] of rows)
    assert.deepEqual(
      pick(null, campStore(pieces, { leave }), at),
      expected,
      JSON.stringify([pieces, leave]),
    );
  assert.equal(pick(null, campStore({ berry: 1 }), { satiety: 30 }), null);
});

// Catches a pick that writes into what it is given.
test("the pick changes nothing given", () => {
  const who = frozen(campCharacter("craftsman"));
  const camp = frozen(
    campStore({ stick: 2, flint: 1 }, { chestPieces: [flint()] }),
  );
  const program = frozen(doing(STRIKE));
  assert.deepEqual(
    campPick(camp, who, frozen(campEntry()), program),
    starts(STRIKE, 5),
  );
});

// Catches a number the pick compares with that a later pick would not wake for.
test("the reads are every number the pick compares satiety, nature energy and the fire with", () => {
  const program = programWithRules([
    {
      condition: {
        connective: "any",
        parts: [
          { kind: "satietyBelow", value: 70, opposite: true },
          {
            connective: "all",
            parts: [
              { kind: "natureEnergyBelow", value: 55 },
              { kind: "campfireLeftBelow", value: 90 },
              { kind: "itemBelow", item: "berry", value: 12 },
            ],
          },
        ],
      },
      action: LIGHT,
    },
    { condition: ALWAYS, action: STRIKE },
    { condition: { gone: "Dawne" }, action: { gone: "Dawne" } },
  ]);
  program.groups[0].condition = {
    kind: "campfireLeftBelow",
    value: 15,
    opposite: true,
  };
  const sorted = (reads) =>
    Object.fromEntries(
      Object.entries(reads).map(([name, numbers]) => [
        name,
        [...new Set(numbers)].sort((a, b) => a - b),
      ]),
    );
  const cheaper = campCharacter("elementalMage", {
    flameSpell: { cheaperFlame: 1 },
  });
  assert.deepEqual(sorted(campPickReads(program, cheaper)), {
    satiety: [30, 70],
    natureEnergy: [7, 55],
    campfireMinutes: [1, 15, 90],
    dishMinutes: [],
  });
  assert.deepEqual(sorted(campPickReads(null, cheaper)), {
    satiety: [30],
    natureEnergy: [],
    campfireMinutes: [1],
    dishMinutes: [],
  });
});
