// The picks of the rule panel's editing as data (D-290, D-306): the named groups of the cells of a
// condition and of an action, the two steps of an action's pick, the note under each target of a map
// run, and the first target a kind of action picks. Tested without a browser, on the game's data.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import {
  actionPickGroups,
  actionTargetStep,
  conditionPickGroups,
} from "../../dist/browser/view/rule-picks.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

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
    "healthBelow",
    "natureEnergyBelow",
    "emptyPlace",
  ]);
  assert.deepEqual(valuesOf(groups, "backpack"), ["itemBelow", "itemAtLeast"]);
  assert.deepEqual(valuesOf(groups, "terrain"), [
    "hereBelow",
    "campfireLeftBelow",
    "awayFromCampfire",
  ]);
  assert.deepEqual(valuesOf(groups, "other"), [
    "always",
    "opponentHealthBelow",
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

test("the actions stand in six named groups, in the order of the data", () => {
  // decision: D-290 "The pick of an action sets the actions in six named groups:"
  const groups = actionPickGroups(newKnowingGame(), { kind: "explore" });
  assert.deepEqual(
    groups.map((group) => [group.id, group.label]),
    [
      ["move", "Ruch"],
      ["gather", "Zbieranie"],
      ["fire", "Ogień"],
      ["foodAndCombat", "Żywność i walka"],
      ["crafting", "Wytwarzanie"],
      ["spells", "Czary"],
    ],
  );
  assert.deepEqual(valuesOf(groups, "move"), [
    "explore",
    "wander",
    "walkTo",
    "walkToCampfire",
  ]);
  assert.deepEqual(valuesOf(groups, "gather"), ["gather", "patrol", "drop"]);
  assert.deepEqual(valuesOf(groups, "fire"), [
    "craftCampfire",
    "lightCampfire",
    "lightItem",
    "flintCampfire",
    "flintItem",
    "feedCampfire",
  ]);
  assert.deepEqual(valuesOf(groups, "foodAndCombat"), [
    "eat",
    "tend",
    "strike",
    "kick",
    "dodge",
    "spark",
    "gust",
    "gale",
    "pressure",
    "equip",
  ]);
  assert.deepEqual(valuesOf(groups, "crafting"), [
    "craft",
    "repair",
    "sharpen",
    "patch",
  ]);
  assert.deepEqual(valuesOf(groups, "spells"), ["wrap", "sense", "renew"]);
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
  // decision: D-306 "Of the actions that take a target, „Idź”, „Zbierz”, „Obchód” and „Wyczuj” count as seeking theirs on the map"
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

test("in a map run a target of „Skrzesaj — {rzecz}” taken from the backpack is noted with the pieces held", () => {
  // decision: D-306 "Of the actions that take a target, „Idź”, „Zbierz”, „Obchód” and „Wyczuj” count as seeking theirs on the map and „Wyrzuć”, „Zapal”, „Skrzesaj”, „Zasil”, „Zjedz”, „Opatrz” and „Załóż” as taking theirs from the backpack, while „Uderz”, „Napraw”, „Naostrz”, „Załataj”, „Odnów”, „Ucisk” and „Wytwórz” count as neither, so their targets take no note."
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

test("a target of a striking action or a crafting action carries no note in a map run", () => {
  // decision: D-306 "While the game holds no map run, and at a target of any other action, a target stands with no note"
  const strike = actionTargetStep(withBackpack(inForest(), { stick: 3 }), {
    kind: "strike",
    item: "stick",
  });
  assert.equal(targetOf(strike, "stick").note, null);
  const craft = actionTargetStep(inForest(), { kind: "craft", item: "rope" });
  assert.equal(targetOf(craft, "rope").note, null);
  // Written from the data: „Wytwórz” takes the minutes of the recipe of its target, 10 for the rope.
  assert.equal(targetOf(craft, "rope").time, "10 min");
});
