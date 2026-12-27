// The actions a condition suggests in a rule just added (D-988, D-989, D-306): what each condition writes
// or opens, read thing by thing, then the editing of the program panel on both screens, where each edit
// is a call of the game. The rows of the data are pinned in tests/sim/data.test.mjs.
import { assert, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { suggestedBy } from "../../dist/browser/view/action-suggestion.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";
import {
  SCREENS,
  buttonNamed,
  editingOf,
  pressed,
  wiredPanel,
} from "./wired-program-panel.mjs";

const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const gather = (resource) => ({ kind: "gather", resource });

/** A game that knows everything, with no map run, where every action may be picked. */
const knowing = () =>
  createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
/** The same on Las, whose map holds no stone, mushroom, herb or ore. */
const onForest = () =>
  send(knowing(), { mapId: "forest", characterId: 1 }, 1760000000000).state;

/** What `condition` suggests for each item of the game, those of one answer together. */
function answers(state, condition) {
  const read = {};
  for (const item of Object.keys(ITEMS)) {
    const given = suggestedBy(state, condition(item));
    const word =
      given === null
        ? "nothing"
        : "open" in given
          ? given.open
          : given.write.kind;
    if (given !== null && "write" in given)
      assert.equal(given.write.resource, item, "on the thing it names");
    (read[word] ??= []).push(item);
  }
  return read;
}
const WEARABLE = [
  "stoneKnife",
  "spear",
  "fangKnife",
  "fiberCap",
  "fiberTunic",
  "fiberLeggings",
  "leatherTunic",
  "furTunic",
  "hideShield",
  "stoneHatchet",
];
const FROM_TILE = [
  "stick",
  "berry",
  "moss",
  "fiber",
  "stone",
  "mushroom",
  "herb",
];

// Breaks: a thing whose stock runs low that opens or writes the wrong action, a recipe written into the
// rule, and a stock at hand that writes an action using it up.
test("„Zapas” writes the gathering of a thing of the ground and otherwise opens the group that fits the thing", () => {
  // decision: D-989 "A condition writes into a rule just added (D-988) only „Zbierz”, „Odłup” or „Idź”, on the thing it names"
  // decision: D-989 "Where an action that uses up things of the backpack answers it, such as „Zjedz”, „Opatrz” or „Wytwórz”, it only opens the group of the pick that fits."
  assert.deepEqual(
    answers(knowing(), (item) => ({ kind: "itemBelow", item, value: 8 })),
    {
      gather: FROM_TILE,
      chip: ["ore"],
      crafting: [
        "rope",
        "club",
        "bandage",
        "driedBerry",
        "firewood",
        "torch",
        "poultice",
        ...WEARABLE,
        "flint",
        "pickaxe",
        "whetstone",
        "hideCarrier",
      ],
      combat: ["wolfHide", "wolfFang", "bearFur"],
    },
  );
  assert.deepEqual(
    answers(knowing(), (item) => ({
      kind: "itemBelow",
      opposite: true,
      item,
      value: 8,
    })),
    {
      food: ["berry", "driedBerry", "mushroom"],
      fire: ["stick", "firewood", "torch"],
      combat: [
        "club",
        "bandage",
        "poultice",
        ...WEARABLE,
        "pickaxe",
        "hideCarrier",
      ],
      crafting: [
        "moss",
        "fiber",
        "stone",
        "rope",
        "herb",
        "wolfHide",
        "wolfFang",
        "bearFur",
        "flint",
        "ore",
        "whetstone",
      ],
    },
  );
});

// Breaks: an action written on a thing the map of the run does not hold, and no group in its place.
test("an action the player could not pick now is not written and its group opens", () => {
  // decision: D-988 "An action that may not be picked now with the thing (D-289) is not written, and its group opens in its place; a condition that suggests nothing and the deletion of a condition leave the action and the group as they stand; and the pick of an action unfolds only at the player's click."
  const below = (item) => ({ kind: "itemBelow", item, value: 8 });
  const here = (resource, rest = {}) => ({
    kind: "hereBelow",
    ...rest,
    resource,
    value: 1,
  });
  const atLeast = { opposite: true };
  for (const [state, condition, suggested] of [
    [knowing(), below("ore"), { write: { kind: "chip", resource: "ore" } }],
    [onForest(), below("ore"), { open: "gather" }],
    [onForest(), below("stick"), { write: gather("stick") }],
    [
      knowing(),
      here("stone"),
      { write: { kind: "walkTo", resource: "stone" } },
    ],
    [onForest(), here("stone"), { open: "move" }],
    [
      knowing(),
      here("ore", atLeast),
      { write: { kind: "chip", resource: "ore" } },
    ],
    [onForest(), here("ore", atLeast), { open: "gather" }],
    [knowing(), here("stone", atLeast), { write: gather("stone") }],
  ])
    assert.deepEqual(suggestedBy(state, condition), suggested);
});

/** One group „Pierwsza” with the rule 1, „Zawsze → Eksploruj”, as „+ reguła” adds its own. */
const oneRule = () => [
  {
    id: 1,
    name: "Pierwsza",
    condition: ALWAYS,
    rules: [{ id: 1, condition: ALWAYS, action: EXPLORE }],
  },
];

/** The panel with what a player presses in its editing. */
async function editorIn(page, mode) {
  const game = await wiredPanel(page, mode, oneRule());
  const { root } = game;
  const cells = (field) => [
    ...root.querySelectorAll(
      `.rule-panel-pick[aria-label="${field}"] .pick-cell`,
    ),
  ];
  const pick = (field, name) =>
    pressed(
      cells(field).find((cell) => cell.textContent === name),
      `the cell „${name}” of „${field}”`,
    );
  const actionRow = () =>
    root.querySelector(".rule-panel-action-row > .button");
  return {
    game,
    root,
    pick,
    rules: () => game.program().groups[0].rules,
    press: (name) => pressed(buttonNamed(root, name), `„${name}”`),
    /** A condition of the group of conditions `group`, picked in the open row. */
    async condition(group, name) {
      await pressed(buttonNamed(root, group), `the group „${group}”`);
      await pick("Warunek", name);
    },
    toggleAction: () => pressed(actionRow(), "the row of the action"),
    actionOpen: () => root.querySelector(".rule-panel-action-open") !== null,
    /** The group of the pick of an action that stands selected. */
    group: () =>
      [
        ...root.querySelectorAll('[aria-label="Grupy czynności"] .button'),
      ].filter((pill) => pill.getAttribute("aria-pressed") === "true")[0]
        ?.textContent,
    openRow: (path) =>
      pressed(
        root.querySelector(
          `.condition-item[data-path="${path}"] > .condition-body > .button`,
        ),
        `the row ${path} of the condition`,
      ),
  };
}


test("PROBE held action starts from the condition's thing; and after another thing was picked", async () => {
  await withPage(async (page) => {
    const at = await editorIn(page, "programs");
    await at.press("+ reguła");
    await at.condition("Plecak", "Zapas");
    await at.toggleAction();
    await at.pick("Cel czynności", "Jagoda");
    assert.deepEqual(at.rules()[1].action, gather("berry"));
    await at.pick("Czynność", "Zbierz");
    assert.deepEqual(at.rules()[1].action, gather("stick"), "the held action clicked");
    await at.pick("Cel czynności", "Jagoda");
    await at.press("Ruch");
    await at.pick("Czynność", "Idź");
    assert.equal(at.rules()[1].action.resource, "stick", "another action clicked");
  });
});
test("PROBE a change of a copied group's rule leaves the original", async () => {
  await withPage(async (page) => {
    const at = await editorIn(page, "programs");
    await pressed(at.root.querySelector(".rule-list-header"), "header");
    await at.press("Kopiuj z regułami");
    const before = structuredClone(at.game.program().groups[0]);
    await pressed(at.root.querySelector('[data-group="' + at.game.program().groups[1].id + '"] [data-rule]'), "the copied rule");
    await at.openRow("");
    await at.condition("Plecak", "Zapas");
    assert.equal(at.game.program().groups[1].rules[0].condition.kind, "itemBelow");
    assert.deepEqual(at.game.program().groups[0], before);
  });
});
