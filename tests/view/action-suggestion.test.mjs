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

for (const mode of SCREENS) {
  // Breaks: two edits for one pick, a suggestion that stays with the first pick, one that writes nothing
  // into the copy of a map run, and an action row that unfolds by itself.
  test(`in a rule just added each pick in the condition writes its action in the same edit, and the pick of the action stays folded (${mode})`, async () => {
    // decision: D-988 "A condition suggests an action only in a rule just added by „+ reguła” (D-124), while its editing stays open: each change of a condition's kind, direction or thing writes an action into the rule in the same edit, or opens a group of the pick of an action (D-290), as the game's data give for that condition and direction, and of several conditions the one changed last decides."
    await withPage(async (page) => {
      const at = await editorIn(page, mode);
      await at.press("+ reguła");
      assert.equal(at.game.edits, 1);
      const steps = [
        [() => at.condition("Plecak", "Zapas"), gather("stick")],
        [() => at.pick("Cel warunku", "Jagoda"), gather("berry")],
        // A condition that only opens a group leaves the action as it stands.
        [() => at.press("co najmniej"), gather("berry")],
        [() => at.press("poniżej"), gather("berry")],
        [
          () => at.condition("Teren", "Tu leży"),
          { kind: "walkTo", resource: "stick" },
        ],
        [() => at.press("co najmniej"), gather("stick")],
      ];
      for (const [at_, [step, action]] of steps.entries()) {
        await step();
        assert.deepEqual(at.rules()[1].action, action, `step ${at_ + 1}`);
        assert.equal(at.game.edits, at_ + 2, "one edit each");
        assert.equal(
          at.actionOpen(),
          false,
          "the pick of the action is folded",
        );
      }
      assert.deepEqual(at.rules()[0].action, EXPLORE, "the other rule stays");
    });
  });
}

// Breaks: the group of the action the rule holds in place of the one the condition opens, a condition
// with no suggestion that throws the group away, and one that opens a group and changes the action.
test("the pick of the action opens on the group the condition suggests, and a condition that suggests nothing leaves it", async () => {
  await withPage(async (page) => {
    const at = await editorIn(page, "programs");
    await at.press("+ reguła");
    for (const [group, name, direction, opened] of [
      ["Ciało", "Sytość", "poniżej", "Żywność"],
      ["Ciało", "Temperatura", "poniżej", "Ogień"],
      ["Ciało", "Zdrowie", "poniżej", "Walka"],
      ["Ciało", "Energia natury", "co najmniej", "Czary"],
      ["Plecak", "Wolne miejsca w plecaku", "co najmniej", "Zbieranie"],
      ["Inne", "Zdrowie przeciwnika", "co najmniej", "Walka"],
      ["Ciało", "Temperatura", "poniżej", "Ogień"],
      ["Ciało", "Zdrowie", "co najmniej", "Walka"],
      ["Inne", "Zawsze", null, "Walka"],
    ]) {
      await at.condition(group, name);
      if (direction !== null) await at.press(direction);
      await at.toggleAction();
      assert.equal(at.group(), opened, `${name} ${direction}`);
      await at.openRow("");
    }
    assert.deepEqual(at.rules()[1].action, EXPLORE, "nothing is written");
  });
});

// Breaks: an action the player clicks that starts from the first thing of its list, one started from
// a thing it does not take, a second click that has lost the thing, and a suggestion that goes on
// changing the action the player picked.
test("an action the player picks starts from the thing of the condition, and no later pick in the condition changes it", async () => {
  // decision: D-306 "In a rule just added a pick in the condition may change the action too (D-988), and until its editing closes each action clicked, the one held included, starts from the thing of the condition changed last where it may take it, even after another was picked."
  // decision: D-988 "The writing and the opening end once the player picks an action or its target, the one the rule holds included, and a rule opened again, an old, moved or copied one and the condition of a rule group take no suggestion."
  await withPage(async (page) => {
    const at = await editorIn(page, "programs");
    await at.press("+ reguła");
    await at.condition("Plecak", "Zapas");
    await at.pick("Cel warunku", "Opatrunek");
    assert.deepEqual(at.rules()[1].action, gather("stick"), "none written");
    await at.toggleAction();
    assert.equal(at.group(), "Wytwarzanie");
    const before = at.game.edits;
    await at.pick("Czynność", "Wytwórz");
    assert.deepEqual(at.rules()[1].action, { kind: "craft", item: "bandage" });
    assert.equal(at.game.edits, before + 1, "one edit");
    await at.press("Zbieranie");
    await at.pick("Czynność", "Zbierz");
    assert.deepEqual(at.rules()[1].action, gather("stick"), "no bandage");
    await at.press("Wytwarzanie");
    await at.pick("Czynność", "Wytwórz");
    assert.deepEqual(at.rules()[1].action, { kind: "craft", item: "bandage" });

    await at.openRow("");
    await at.pick("Cel warunku", "Jagoda");
    assert.deepEqual(at.rules()[1].action, { kind: "craft", item: "bandage" });
    await at.toggleAction();
    assert.equal(at.group(), "Wytwarzanie", "the group of the rule's action");
    await at.press("Zbieranie");
    await at.pick("Czynność", "Zbierz");
    assert.deepEqual(at.rules()[1].action, gather("berry"));
  });
});

// Breaks: a click on the action the rule already holds that leaves another thing in it, and another thing
// picked in step „2” that takes the place of the condition's at the next click.
test("the action the rule holds starts from the thing of the condition too, and so does an action clicked after another thing was picked", async () => {
  // decision: D-306 "In a rule just added a pick in the condition may change the action too (D-988), and until its editing closes each action clicked, the one held included, starts from the thing of the condition changed last where it may take it, even after another was picked."
  await withPage(async (page) => {
    const at = await editorIn(page, "programs");
    await at.press("+ reguła");
    await at.condition("Plecak", "Zapas");
    await at.toggleAction();
    await at.pick("Cel czynności", "Jagoda");
    assert.deepEqual(at.rules()[1].action, gather("berry"));
    await at.pick("Czynność", "Zbierz");
    assert.deepEqual(at.rules()[1].action, gather("stick"), "the one held");
    await at.pick("Cel czynności", "Jagoda");
    await at.press("Ruch");
    await at.pick("Czynność", "Idź");
    assert.deepEqual(
      at.rules()[1].action,
      { kind: "walkTo", resource: "stick" },
      "another one",
    );
  });
});

// Breaks: a click on the action the rule holds that the game takes for no pick, and one on the thing of the
// action, so that the next condition overwrites what the player confirmed.
test("a pick of the action the rule already holds, or of its thing, ends the suggestions too", async () => {
  // decision: D-988 "The writing and the opening end once the player picks an action or its target, the one the rule holds included"
  for (const [field, cell] of [
    ["Czynność", "Zbierz"],
    ["Cel czynności", "Patyk"],
  ])
    await withPage(async (page) => {
      const at = await editorIn(page, "programs");
      await at.press("+ reguła");
      await at.condition("Plecak", "Zapas");
      assert.deepEqual(at.rules()[1].action, gather("stick"));
      await at.toggleAction();
      const before = at.game.edits;
      await at.pick(field, cell);
      assert.equal(at.game.edits, before, "the pick changes nothing");
      await at.openRow("");
      await at.pick("Cel warunku", "Jagoda");
      assert.deepEqual(at.rules()[1].action, gather("stick"), field);
    });
});

// Breaks: a list of conditions whose first one decides, and a deletion that takes the action or the group of
// the condition left or loses those of the one deleted.
test("of several conditions the one changed last decides, and the deletion of one changes neither the action nor the group", async () => {
  await withPage(async (page) => {
    const at = await editorIn(page, "programs");
    await at.press("+ reguła");
    await at.condition("Plecak", "Zapas");
    await at.press("+ warunek");
    await at.condition("Plecak", "Zapas");
    await at.pick("Cel warunku", "Mech");
    assert.deepEqual(at.rules()[1].action, gather("moss"));
    await at.openRow("0");
    await at.pick("Cel warunku", "Włókno");
    assert.deepEqual(at.rules()[1].action, gather("fiber"));
    await at.openRow("1");
    await at.condition("Ciało", "Sytość");
    assert.deepEqual(at.rules()[1].action, gather("fiber"));
    await pressed(
      at.root.querySelector(
        '[data-path="1"] button[aria-label^="Działania warunku"]',
      ),
      "„⋯” of the row",
    );
    await at.press("Usuń warunek");
    assert.equal(at.rules()[1].condition.kind, "itemBelow", "one is left");
    assert.deepEqual(at.rules()[1].action, gather("fiber"));
    await at.toggleAction();
    assert.equal(at.group(), "Żywność");
  });
});

// Breaks: a suggestion that lives on after „Gotowe”, reaches an old or a copied rule, or is taken from
// the condition of a group.
test("a rule opened again, an old one, a copied one and the condition of a group take no suggestion", async () => {
  // decision: D-988 "The writing and the opening end once the player picks an action or its target, the one the rule holds included, and a rule opened again, an old, moved or copied one and the condition of a rule group take no suggestion."
  await withPage(async (page) => {
    const at = await editorIn(page, "programs");
    const row = (id) => at.root.querySelector(`[data-rule="${id}"]`);
    const untouched = async (index, what) => {
      await at.condition("Plecak", "Zapas");
      await at.pick("Cel warunku", "Jagoda");
      assert.equal(at.rules()[index].condition.item, "berry", what);
      assert.deepEqual(at.rules()[index].action, EXPLORE, what);
      await at.toggleAction();
      assert.equal(at.group(), "Ruch", what);
    };
    await pressed(row(1), "the old rule");
    await at.openRow("");
    await untouched(0, "an old rule");
    await at.press("Gotowe");

    await at.press("+ reguła");
    await at.press("Gotowe");
    await pressed(row(2), "the rule added and closed");
    await at.openRow("");
    await untouched(1, "a rule opened again");
    await at.press("Gotowe");

    await at.press("+ reguła");
    await at.press("Kopiuj regułę");
    await at.openRow("");
    await untouched(3, "the copy of a rule just added");
    await at.press("Gotowe");

    await pressed(
      at.root.querySelector(".rule-list-header"),
      "the header of the group",
    );
    await at.openRow("");
    await at.condition("Plecak", "Zapas");
    assert.equal(at.game.program().groups[0].condition.kind, "itemBelow");
    assert.deepEqual(
      at.rules().map((rule) => rule.action),
      [EXPLORE, EXPLORE, EXPLORE, EXPLORE],
      "the condition of the group",
    );
    assert.ok(editingOf(at.root));
  });
});
