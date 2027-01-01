// The picks of the rule panel's editing as data (D-290, D-306): the named groups of the cells of a
// condition and of an action, the two steps of an action's pick, the note under each target of a map
// run, and the first target a kind of action picks. Tested without a browser, on the game's data.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { withConditionKind } from "../../dist/browser/view/condition-edits.js";
import {
  actionPickGroups,
  actionTargetStep,
  conditionPickGroups,
  PICK_REASONS,
  takesTargetFromBackpack,
} from "../../dist/browser/view/rule-picks.js";
import { usesBackpack } from "../../dist/browser/view/scene-gathering.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";
import { programFromRules } from "../sim/program-fixture.mjs";

/** The state of a knowing game with a map run of Las going on for its first character. */
function inForest() {
  const team = createCharacter(withEdgeSolved(newKnowingGame()), "Ola").state;
  return send(team, { mapId: "forest", characterId: 1 }, 0).state;
}

/** `state` with the backpack of its map run holding the given pieces more; `state` stays unchanged. */
function withBackpack(state, pieces) {
  const { character } = state.run;
  return {
    ...state,
    run: {
      ...state.run,
      character: {
        ...character,
        backpack: { ...character.backpack, ...pieces },
      },
    },
  };
}

/** The cell of a value in a list of groups, flat. */
function cellOf(groups, value) {
  return groups
    .flatMap((group) => group.cells)
    .find((cell) => cell.value === value);
}

/** The values of the cells of one group, in order. */
function valuesOf(groups, id) {
  return groups
    .find((group) => group.id === id)
    .cells.map((cell) => cell.value);
}

/** The cell of a value in a step of an action's pick, which lists its cells. */
function targetOf(step, value) {
  return step.cells.find((cell) => cell.value === value);
}

test("the conditions stand in four named groups, in the order of the data", () => {
  // decision: D-290 "The pick of a condition sets the conditions in four named groups:"
  // decision: D-290 "„Idź — piec” stands right after „Idź — ognisko” in Ruch, „Rozpal — piec”, „Dołóż do pieca” and „Rozdmuchaj — piec” in this order right after „Zasil” in Ogień, „Przekuj” in Wytwarzanie, and the conditions „Czas palenia pieca” and „Piec tutaj” right after those of the campfire in Teren."
  // decision: D-290 "„Przeciwnik szykuje” stands right after „Zdrowie przeciwnika” in Inne. „Wytrzymałość” stands right after „Energia natury” in Ciało."
  const groups = conditionPickGroups(newKnowingGame(), { kind: "always" });
  assert.deepEqual(
    groups.map((group) => [group.id, group.label]),
    [
      ["body", "Ciało"],
      ["backpack", "Plecak"],
      ["terrain", "Teren"],
      ["other", "Inne"],
    ],
  );
  assert.deepEqual(valuesOf(groups, "body"), [
    "temperatureBelow",
    "satietyBelow",
    "fedSatietyBelow",
    "healthBelow",
    "natureEnergyBelow",
    "staminaBelow",
    "emptyPlace",
    "dishBelow",
  ]);
  assert.deepEqual(valuesOf(groups, "backpack"), [
    "itemBelow",
    "backpackRoomBelow",
  ]);
  assert.deepEqual(valuesOf(groups, "terrain"), [
    "hereBelow",
    "campfireLeftBelow",
    "awayFromCampfire",
    "furnaceLeftBelow",
    "awayFromFurnace",
    "campDistanceBelow",
    "farthestBelow",
    "inLand",
  ]);
  assert.deepEqual(valuesOf(groups, "other"), [
    "always",
    "opponentHealthBelow",
    "opponentPrepares",
    "attackPossibleWithin",
  ]);
});

test("the group of the held condition is the one shown", () => {
  const groups = conditionPickGroups(newKnowingGame(), {
    kind: "hereBelow",
    resource: "stick",
    value: 1,
  });
  assert.deepEqual(
    groups.filter((group) => group.shown).map((group) => group.id),
    ["terrain"],
  );
});

test("the actions stand in seven named groups, in the order of the data", () => {
  // decision: D-290 "The pick of an action sets the actions in seven named groups:"
  // decision: D-290 "„Idź — piec” stands right after „Idź — ognisko” in Ruch, „Rozpal — piec”, „Dołóż do pieca” and „Rozdmuchaj — piec” in this order right after „Zasil” in Ogień, „Przekuj” in Wytwarzanie, and the conditions „Czas palenia pieca” and „Piec tutaj” right after those of the campfire in Teren."
  const groups = actionPickGroups(newKnowingGame(), { kind: "explore" });
  assert.deepEqual(
    groups.map((group) => [group.id, group.label]),
    [
      ["move", "Ruch"],
      ["gather", "Zbieranie"],
      ["fire", "Ogień"],
      ["food", "Żywność"],
      ["combat", "Walka"],
      ["crafting", "Wytwarzanie"],
      ["spells", "Czary"],
    ],
  );
  // decision: D-290 "„Idź — obóz” stands right after „Idź — podopieczni” in Ruch."
  assert.deepEqual(valuesOf(groups, "move"), [
    "explore",
    "wander",
    "walkTo",
    "walkToCampfire",
    "walkToFurnace",
    "walkToWanderers",
    "walkToCamp",
  ]);
  assert.deepEqual(valuesOf(groups, "gather"), [
    "gather",
    "patrol",
    "chip",
    "split",
    "drop",
  ]);
  assert.deepEqual(valuesOf(groups, "fire"), [
    "craftCampfire",
    "lightCampfire",
    "lightItem",
    "flintCampfire",
    "flintItem",
    "lanternCampfire",
    "feedCampfire",
    "lightFurnace",
    "feedFurnace",
    "rekindleFurnace",
    "dismantleCampfire",
  ]);
  // decision: D-290 "„Ugotuj” and „Ugotuj w garnku” stand in this order right after „Zjedz” in Żywność, and the condition „Działanie potrawy” right after „Miejsce wyposażenia” in Ciało."
  // decision: D-290 "„Idź — podopieczni” stands right after „Idź — piec” in Ruch, „Opraw” and „Nakarm” in this order right after „Ugotuj w garnku” in Żywność, and the condition „Sytość podopiecznych” right after „Sytość” in Ciało."
  assert.deepEqual(valuesOf(groups, "food"), [
    "eat",
    "cookDish",
    "cookPot",
    "dress",
    "feed",
  ]);
  assert.deepEqual(valuesOf(groups, "combat"), [
    "strike",
    "throwWeapon",
    "kick",
    "dodge",
    "spark",
    "gust",
    "gale",
    "ember",
    "frost",
    "pressure",
    "tend",
    "equip",
  ]);
  assert.deepEqual(valuesOf(groups, "crafting"), [
    "craft",
    "repair",
    "sharpen",
    "patch",
    "reforge",
  ]);
  assert.deepEqual(valuesOf(groups, "spells"), [
    "wrap",
    "sense",
    "summon",
    "renew",
    "greatRenewal",
    "enchantFlame",
    "enchantEmber",
    "enchantFrost",
    "enchantWarmth",
  ]);
  assert.deepEqual(
    groups.filter((group) => group.shown).map((group) => group.id),
    ["move"],
  );
});

test("an action's cell carries its price in brackets and its time beside it", () => {
  const groups = actionPickGroups(newKnowingGame(), { kind: "explore" });
  // Written from the data: „Otul” costs 25 units of nature energy and no piece.
  assert.equal(cellOf(groups, "wrap").label, "Otul (25 energii natury)");
  assert.equal(cellOf(groups, "explore").label, "Eksploruj");
  assert.equal(cellOf(groups, "explore").time, "20 min");
  assert.equal(cellOf(groups, "gather").time, "10 min");
  assert.equal(cellOf(groups, "walkTo").time, null);
  assert.equal(cellOf(groups, "craft").time, null);
  assert.equal(cellOf(groups, "eat").time, null);
});

test("a kind of action that takes no target says so in the second step", () => {
  const state = newKnowingGame();
  assert.deepEqual(actionTargetStep(state, { kind: "explore" }), {
    takesTarget: false,
    sentence: "Ta czynność nie potrzebuje celu.",
  });
  const step = actionTargetStep(state, { kind: "walkTo", resource: "stick" });
  assert.equal(step.takesTarget, true);
  assert.equal(step.question, "Dokąd iść?");
});

test("outside a map run no target of an action carries a note", () => {
  const drop = actionTargetStep(newKnowingGame(), {
    kind: "drop",
    item: "stick",
  });
  assert.equal(targetOf(drop, "stick").note, null);
  assert.equal(targetOf(drop, "berry").note, null);
});

test("in a map run a target a seeking action may pick is noted as lying on the map", () => {
  // decision: D-306 "Of the actions that take a target, „Idź”, „Zbierz”, „Obchód”, „Odłup”, „Rozłup” and „Wyczuj” count as seeking theirs on the map"
  const step = actionTargetStep(inForest(), {
    kind: "walkTo",
    resource: "stick",
  });
  assert.equal(targetOf(step, "stick").note, "leży na tej mapie");
  // „stone” is no resource of the forest: greyed with its reason and no note.
  assert.equal(targetOf(step, "stone").greyed, true);
  assert.equal(targetOf(step, "stone").reason, "nie ma go na tej mapie");
  assert.equal(targetOf(step, "stone").note, null);
});

test("in a map run a target taken from the backpack is noted with the pieces held, or as waiting", () => {
  // decision: D-306 "In the second step of the pick of an action each target that may be picked stands with a note under its name"
  const state = withBackpack(inForest(), { stick: 3 });
  const drop = actionTargetStep(state, { kind: "drop", item: "stick" });
  assert.equal(targetOf(drop, "stick").note, "3 w plecaku");
  assert.equal(targetOf(drop, "berry").note, "brak w plecaku — reguła poczeka");
  const tend = actionTargetStep(withBackpack(inForest(), { bandage: 2 }), {
    kind: "tend",
    item: "bandage",
  });
  assert.equal(targetOf(tend, "bandage").note, "2 w plecaku");
  assert.equal(
    targetOf(tend, "poultice").note,
    "brak w plecaku — reguła poczeka",
  );
});

test("in a map run a target of „Nakarm — {jedzenie}” taken from the backpack is noted with the pieces held", () => {
  // decision: D-306 "„Nakarm” and „Opraw” count as „Zjedz”."
  // decision: D-1091 "„Nakarm — {jedzenie}” gives one portion of a thing that those fed on the map (D-1090) eat, a dish or raw meat included where they eat it, from the backpack"
  // decision: D-306 "Of the actions that take a target, „Idź”, „Zbierz”, „Obchód”, „Odłup”, „Rozłup” and „Wyczuj” count as seeking theirs on the map and „Wyrzuć”, „Zapal”, „Skrzesaj”, „Zasil”, „Dołóż do pieca”, „Zjedz”, „Opatrz” and „Załóż” as taking theirs from the backpack"
  const fed = actionTargetStep(withBackpack(inForest(), { berry: 2 }), {
    kind: "feed",
    item: "berry",
  });
  assert.equal(fed.takesTarget, true);
  assert.equal(targetOf(fed, "berry").note, "2 w plecaku");
  assert.equal(
    targetOf(fed, "mushroom").note,
    "brak w plecaku — reguła poczeka",
  );
});

test("in a map run a target of „Skrzesaj — {rzecz}” taken from the backpack is noted with the pieces held", () => {
  // decision: D-306 "Of the actions that take a target, „Idź”, „Zbierz”, „Obchód”, „Odłup”, „Rozłup” and „Wyczuj” count as seeking theirs on the map and „Wyrzuć”, „Zapal”, „Skrzesaj”, „Zasil”, „Dołóż do pieca”, „Zjedz”, „Opatrz” and „Załóż” as taking theirs from the backpack, while „Uderz”, „Napraw”, „Naostrz”, „Załataj”, „Odnów”, „Zaklnij płomykiem”, „Zaklnij żarem”, „Zaklnij szronem”, „Zaklnij ciepłem”, „Ucisk”, „Wytwórz” and „Przekuj” count as neither."
  // „Skrzesaj” is the craftsman's skill, so the run's character is a craftsman (D-289, D-560).
  const team = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ola",
    "craftsman",
  ).state;
  const craftsman = send(team, { mapId: "forest", characterId: 1 }, 0).state;
  const flint = actionTargetStep(withBackpack(craftsman, { stick: 3 }), {
    kind: "flintItem",
    item: "stick",
  });
  assert.equal(targetOf(flint, "stick").note, "3 w plecaku");
});

/**
 * A map run of Las for a craftsman, whose skills, backpack and flint pieces are the given ones, and
 * whose Understanding lacks the tools „Naostrz” sharpens, the hatchet and the pickaxe, when
 * `sharpenedKnown` is false. `state` stays unchanged.
 */
function craftsmanRun({
  skills = {},
  backpack = {},
  pieces = [],
  sharpenedKnown = true,
} = {}) {
  const team = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ola",
    "craftsman",
  ).state;
  const state = send(team, { mapId: "forest", characterId: 1 }, 0).state;
  const { character } = state.run;
  const items = state.understanding.items.filter(
    (id) =>
      sharpenedKnown ||
      !["stoneHatchet", "pickaxe", "ironPickaxe"].includes(id),
  );
  return {
    ...state,
    understanding: { ...state.understanding, items },
    run: {
      ...state.run,
      character: {
        ...character,
        skills,
        backpack: { ...character.backpack, ...backpack },
        backpackPieces: pieces,
      },
    },
  };
}

/** The cell of an action in the pick of actions, flat over the seven groups. */
function actionCellOf(state, kind) {
  return actionPickGroups(state, { kind: "explore" })
    .flatMap((group) => group.cells)
    .find((cell) => cell.value === kind);
}

/** The label of a target of an action in its second step. */
function targetLabel(state, action, value) {
  return targetOf(actionTargetStep(state, action), value).label;
}

test("the pick of an action names „Skrzesaj” and the two „Naostrz” and „Załataj” with their prices, and the bare cells with none", () => {
  // decision: D-363 "An action whose price its target gives, „Wytwórz” and „Opatrz” with an item as the target, shows no price at its cell of the pick of actions"
  const plain = craftsmanRun();
  assert.equal(
    actionCellOf(plain, "flintCampfire").label,
    "Skrzesaj — ognisko (2 patyki, 1 użycie krzesiwa)",
  );
  assert.equal(actionCellOf(plain, "flintItem").label, "Skrzesaj");
  assert.equal(actionCellOf(plain, "sharpen").label, "Naostrz");
  assert.equal(actionCellOf(plain, "patch").label, "Załataj");
  assert.equal(actionCellOf(plain, "lightItem").label, "Zapal");
  assert.equal(actionCellOf(plain, "repair").label, "Napraw");
  // The targets carry the prices of their own actions, and „Zbierz — Patyk” none.
  assert.equal(
    targetLabel(plain, { kind: "flintItem", item: "stick" }, "stick"),
    "Patyk (1 patyk, 1 użycie krzesiwa)",
  );
  assert.equal(
    targetLabel(
      plain,
      { kind: "sharpen", item: "stoneHatchet" },
      "stoneHatchet",
    ),
    "Toporek (1 kamień)",
  );
  assert.equal(
    targetLabel(plain, { kind: "patch", item: "fiberTunic" }, "fiberTunic"),
    "Kaftan z włókna (2 włókna)",
  );
  assert.equal(
    targetLabel(plain, { kind: "gather", resource: "stick" }, "stick"),
    "Patyk",
  );
  assert.equal(actionCellOf(plain, "gather").label, "Zbierz");
});

test("the price of „Skrzesaj — ognisko” falls to one use of the flint with „Sucha hubka”, and „Oszczędne krzesanie” leaves it as it is", () => {
  const dry = craftsmanRun({
    skills: { fireStriking: { practice: 0, ranks: { dryTinder: 1 } } },
  });
  assert.equal(
    actionCellOf(dry, "flintCampfire").label,
    "Skrzesaj — ognisko (1 użycie krzesiwa)",
  );
  // The target „Skrzesaj — {rzecz}” takes the stick its own price, which „Sucha hubka” does not change.
  assert.equal(
    targetLabel(dry, { kind: "flintItem", item: "stick" }, "stick"),
    "Patyk (1 patyk, 1 użycie krzesiwa)",
  );
  const spare = craftsmanRun({
    skills: { fireStriking: { practice: 0, ranks: { slowFlint: 1 } } },
  });
  assert.equal(
    actionCellOf(spare, "flintCampfire").label,
    "Skrzesaj — ognisko (2 patyki, 1 użycie krzesiwa)",
  );
});

test("in a map run the time of „Skrzesaj” counts the bought ranks and the minutes of the first flint of the backpack, outside one it is the data's", () => {
  assert.equal(actionCellOf(craftsmanRun(), "flintCampfire").time, "5 min");
  assert.equal(actionCellOf(newKnowingGame(), "flintCampfire").time, "5 min");
  assert.equal(actionCellOf(newKnowingGame(), "flintItem").time, "5 min");
  assert.equal(actionCellOf(craftsmanRun(), "flintItem").time, "5 min");
  const flint = (shortening) => [
    { kind: "flint", numbers: { shortening, uses: 20 }, wear: 0 },
  ];
  const ranked = { fireStriking: { practice: 0, ranks: { quickFlint: 1 } } };
  // Five minutes, one off by the bought „Wprawne krzesanie” and one off by the flint's shortening.
  const shorter = craftsmanRun({ skills: ranked, pieces: flint(1) });
  assert.equal(actionCellOf(shorter, "flintCampfire").time, "3 min");
  assert.equal(actionCellOf(shorter, "flintItem").time, "3 min");
  assert.equal(
    actionCellOf(craftsmanRun({ pieces: flint(1) }), "flintItem").time,
    "4 min",
  );
  // No action lasts under one game minute.
  assert.equal(
    actionCellOf(
      craftsmanRun({ skills: ranked, pieces: flint(10) }),
      "flintItem",
    ).time,
    "1 min",
  );
});

test("„Naostrz” and „Załataj” stand greyed with the branch's reason until the branch is bought, then with „nie znasz jeszcze celu” while no tool to sharpen is known; „Napraw” stands greyed with its branch's reason", () => {
  const cell = (state, kind) => {
    const { greyed, reason } = actionCellOf(state, kind);
    return [greyed, reason];
  };
  const unbought = craftsmanRun({ sharpenedKnown: false });
  assert.deepEqual(cell(unbought, "sharpen"), [
    true,
    PICK_REASONS.branchNotBought,
  ]);
  assert.deepEqual(cell(unbought, "patch"), [
    true,
    PICK_REASONS.branchNotBought,
  ]);
  assert.deepEqual(cell(unbought, "repair"), [
    true,
    PICK_REASONS.branchNotBought,
  ]);
  const bought = {
    toolCrafting: { practice: 0, ranks: { sharpening: 1 } },
    clothingCrafting: { practice: 0, ranks: { patching: 1 } },
  };
  assert.deepEqual(
    cell(craftsmanRun({ skills: bought, sharpenedKnown: false }), "sharpen"),
    [true, PICK_REASONS.noTarget],
  );
  assert.deepEqual(cell(craftsmanRun({ skills: bought }), "sharpen"), [
    false,
    null,
  ]);
});

test("the note under a target of „Skrzesaj — {rzecz}” reads the backpack, and „Naostrz” and „Załataj” targets carry no note", () => {
  // decision: D-306 "Of the actions that take a target, „Idź”, „Zbierz”, „Obchód”, „Odłup”, „Rozłup” and „Wyczuj” count as seeking theirs on the map and „Wyrzuć”, „Zapal”, „Skrzesaj”, „Zasil”, „Dołóż do pieca”, „Zjedz”, „Opatrz” and „Załóż” as taking theirs from the backpack, while „Uderz”, „Napraw”, „Naostrz”, „Załataj”, „Odnów”, „Zaklnij płomykiem”, „Zaklnij żarem”, „Zaklnij szronem”, „Zaklnij ciepłem”, „Ucisk”, „Wytwórz” and „Przekuj” count as neither."
  const empty = actionTargetStep(craftsmanRun(), {
    kind: "flintItem",
    item: "stick",
  });
  assert.equal(
    targetOf(empty, "stick").note,
    "brak w plecaku — reguła poczeka",
  );
  const bought = {
    toolCrafting: { practice: 0, ranks: { sharpening: 1 } },
    clothingCrafting: { practice: 0, ranks: { patching: 1 } },
  };
  const held = craftsmanRun({
    skills: bought,
    backpack: { stoneHatchet: 1, fiberTunic: 1 },
  });
  assert.equal(
    targetOf(
      actionTargetStep(held, { kind: "sharpen", item: "stoneHatchet" }),
      "stoneHatchet",
    ).note,
    null,
  );
  assert.equal(
    targetOf(
      actionTargetStep(held, { kind: "patch", item: "fiberTunic" }),
      "fiberTunic",
    ).note,
    null,
  );
  assert.equal(
    targetOf(
      actionTargetStep(craftsmanRun(), { kind: "reforge", item: "sword" }),
      "sword",
    ).note,
    null,
  );
});

test("a target of a striking action or a crafting action carries no note in a map run", () => {
  // decision: D-306 "While the game holds no map run, and at a target of any other action, a target stands with no note"
  const strike = actionTargetStep(withBackpack(inForest(), { stick: 3 }), {
    kind: "strike",
    item: "stick",
  });
  assert.equal(targetOf(strike, "stick").note, null);
  for (const [kind, item] of [
    ["enchantFlame", "club"],
    ["enchantEmber", "club"],
    ["enchantFrost", "club"],
    ["enchantWarmth", "fiberTunic"],
  ]) {
    const held = withBackpack(inForest(), { club: 2, fiberTunic: 2 });
    const step = actionTargetStep(held, { kind, item });
    assert.ok(step.cells.length > 0, `${kind}: targets stand`);
    for (const cell of step.cells) assert.equal(cell.note, null, kind);
  }
  const craft = actionTargetStep(inForest(), { kind: "craft", item: "rope" });
  assert.equal(targetOf(craft, "rope").note, null);
  // Written from the data: „Wytwórz” takes the minutes of the recipe of its target, 10 for the rope.
  assert.equal(targetOf(craft, "rope").time, "10 min");
});

test("a condition freshly picked as „Sytość podopiecznych” holds 50", () => {
  // decision: D-1095 "„Sytość podopiecznych” reads the lowest satiety among those fed on the map (D-1090) and takes the range, the step and the first number of „Sytość”, from 0 to 100 % in steps of 1 with 50 at first"
  const program = withConditionKind(
    programFromRules({
      condition: { kind: "always" },
      action: { kind: "explore" },
    }),
    1,
    0,
    "fedSatietyBelow",
    [],
    [],
  );
  assert.deepEqual(program.groups[0].rules[0].condition, {
    kind: "fedSatietyBelow",
    value: 50,
  });
});

/** The kinds of action of the data that `holds` accepts, in alphabetical order. */
function kindsThat(holds) {
  return Object.keys(ACTIONS)
    .filter((kind) => holds(kind))
    .sort();
}

test("the actions that take their target from the backpack are read from their prices and data", () => {
  // decision: D-306 "Of the actions that take a target, „Idź”, „Zbierz”, „Obchód”, „Odłup”, „Rozłup” and „Wyczuj” count as seeking theirs on the map and „Wyrzuć”, „Zapal”, „Skrzesaj”, „Zasil”, „Dołóż do pieca”, „Zjedz”, „Opatrz” and „Załóż” as taking theirs from the backpack, while „Uderz”, „Napraw”, „Naostrz”, „Załataj”, „Odnów”, „Zaklnij płomykiem”, „Zaklnij żarem”, „Zaklnij szronem”, „Zaklnij ciepłem”, „Ucisk”, „Wytwórz” and „Przekuj” count as neither."
  // decision: D-306 "„Nakarm” and „Opraw” count as „Zjedz”."
  assert.deepEqual(kindsThat(takesTargetFromBackpack), [
    "dress",
    "drop",
    "eat",
    "equip",
    "feed",
    "feedCampfire",
    "feedFurnace",
    "flintItem",
    "lightItem",
    "tend",
  ]);
});

test("the scene keeps the backpack for every action that takes from it or adds to it, a gathering aside", () => {
  assert.deepEqual(kindsThat(usesBackpack), [
    "cookDish",
    "cookPot",
    "craft",
    "craftCampfire",
    "dismantleCampfire",
    "dress",
    "drop",
    "eat",
    "enchantEmber",
    "enchantFlame",
    "enchantFrost",
    "enchantWarmth",
    "equip",
    "feed",
    "feedCampfire",
    "feedFurnace",
    "flintCampfire",
    "flintItem",
    "lanternCampfire",
    "lightCampfire",
    "lightFurnace",
    "lightItem",
    "patch",
    "reforge",
    "rekindleFurnace",
    "repair",
    "sharpen",
    "tend",
  ]);
});
