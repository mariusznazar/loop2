// The camp programs on the screens (D-124, D-166, D-167, D-170, D-446, D-991, D-992) on jsdom through
// tests/view/page-document.mjs (D-264): the list of programs, the editor of a camp program and the two
// lists of the screen Postać, each act a real call of the simulation. The rules of the simulation are
// tests/sim/camp-programs.test.mjs's; rendering and real events are the browser check's (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import {
  buttonNamed,
  byClass,
  follow,
  heldClient,
  listLabelled,
  onPage,
  pickOn,
  programsScreenOf,
  reloadedAt,
  shown,
} from "./page-setup.mjs";
import { test } from "node:test";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { itemTargets } from "../../dist/browser/sim/action-targets.js";
import {
  createCharacter,
  end,
  newGame,
  send,
} from "../../dist/browser/sim/game.js";
import {
  createProgram,
  deleteProgram,
  editProgram,
  pickCampProgram,
  pickProgram,
} from "../../dist/browser/sim/programs.js";
import { suggestedBy } from "../../dist/browser/view/action-suggestion.js";
import { switchItems } from "../../dist/browser/view/program-editor.js";
import {
  createProgramPanel,
  nextShown,
} from "../../dist/browser/view/program-panel.js";
import {
  actionPickGroups,
  actionTargetStep,
  addedRuleAction,
  conditionPickGroups,
} from "../../dist/browser/view/rule-picks.js";
import { sharedConditionAdvice } from "../../dist/browser/view/shared-condition-words.js";
import { campProgramPositions } from "../../dist/browser/view/team-lines.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import {
  completeUnderstanding,
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const CLOCK_MS = 1_760_000_000_000;
const ALWAYS = { kind: "always" };
const NOT_YET =
  "Postacie jeszcze nie pracują w obozie. Program zacznie działać po jednej z następnych zmian gry.";
const ON_MAP = "Zmiany tutaj nie dotykają przejścia na mapie Las.";

/** The knowing game of Ala with program 1 of a map, camp program 2 „Obóz” and map program 3. */
function knowing() {
  const ready = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  return createProgram(createProgram(ready, "camp").state).state;
}

/** The same with Ala in a manual map run of Las. */
const running = () =>
  send(knowing(), { mapId: "forest", characterId: 1 }, CLOCK_MS).state;

/** The labels of the groups of a pick, each with the names of its cells and whether a cell stands greyed. */
const read = (groups) =>
  Object.fromEntries(
    groups.map(({ label, cells }) => [
      label,
      cells.map((cell) => (cell.greyed ? `(${cell.label})` : cell.label)),
    ]),
  );

/** The panel of Programy showing `programId` of `state`, each edit a call of the game. */
async function campPanel({ root }, state, programId = 2) {
  const game = { state };
  game.panel = createProgramPanel(
    {
      editProgram(id, program) {
        game.state = editProgram(game.state, id, program).state;
        game.panel.update(game.state, []);
      },
    },
    "programs",
  );
  game.root = game.panel.element;
  root.append(game.root);
  await inAct(() => {
    game.panel.update(state, []);
    game.panel.showProgram(programId);
  });
  game.rules = () =>
    game.state.programs.find(({ id }) => id === programId).program.groups[0]
      .rules;
  return game;
}

const text = (root, selector) => root.querySelector(selector)?.textContent;
const pillsOf = (root, label) =>
  [
    ...root.querySelectorAll(`[role="group"][aria-label="${label}"] button`),
  ].map((pill) => pill.textContent);

// --- the picks -------------------------------------------------------------------------------

// Breaks: an action or a condition of a map in the pick of a camp program, greyed or not, an empty group
// of a map left in the row of names, and the names of a map standing for the chest.
test("the picks of a camp program hold the closed lists of the camp alone, in the groups that hold any of them", () => {
  // decision: D-992 "Of these the player picks what the player has discovered, a map run going on narrowing nothing of it, in the groups of the pick (D-290) that hold any of them, and the rest of the game's actions and conditions does not stand in the pick, greyed or otherwise"
  // decision: D-992 "The stock of a camp program is the one of the chest: the condition reads „Zapas w skrzynce”, stands in the group „Skrzynka” and takes numbers from 0 to 60"
  // decision: D-992 "Besides the actions and conditions above, a camp program holds „Ugotuj — {potrawa}” and „Ugotuj w garnku — {potrawa}” with every dish, on its list of actions after „Wytwórz”, and the condition „Działanie potrawy” in the group „Ciało”"
  // decision: D-992 "It holds „Opraw — {tusza}” with every carcass too, last on that list, after the cookings"
  const state = knowing();
  const actions = read(actionPickGroups(state, { kind: "eat" }, "camp"));
  assert.deepEqual(Object.keys(actions), ["Ogień", "Żywność", "Wytwarzanie"]);
  assert.deepEqual(
    Object.values(actions).map((cells) =>
      cells.map((label) => label.replace(/ \(.*/, "")),
    ),
    [
      [
        "Zapal — ognisko",
        "Skrzesaj — ognisko",
        "Rozpal latarenką — ognisko",
        "Zasil",
      ],
      // "Ugotuj w garnku" stays greyed: no character of this game has bought "Duży garnek" (D-196).
      ["Zjedz", "Ugotuj", "(Ugotuj w garnku)", "Opraw"],
      ["Wytwórz"],
    ],
  );
  assert.deepEqual(read(conditionPickGroups(state, ALWAYS, "camp")), {
    Ciało: ["Sytość", "Energia natury", "Działanie potrawy"],
    Skrzynka: ["Zapas w skrzynce"],
    Teren: ["Czas palenia ogniska"],
    Inne: ["Zawsze"],
  });
  assert.ok(
    Object.values(read(conditionPickGroups(state, ALWAYS))).some((labels) =>
      labels.includes("Zapas"),
    ),
    "a map program keeps its own name of the stock",
  );
});

// Breaks: the sword, made at a furnace alone, offered by the pick of targets, by „+ reguła” or by a
// suggestion of a camp program.
test("no pick, „+ reguła” or suggestion of a camp program offers a thing that needs a furnace", () => {
  // decision: D-992 "A camp program (D-991) holds only the actions „Zjedz”, „Zapal — ognisko”, „Skrzesaj — ognisko”, „Rozpal latarenką — ognisko”, „Zasil” and „Wytwórz”, that one with every thing that needs no furnace, and only the conditions „Zawsze”, „Sytość”, „Energia natury”, the stock and „Czas palenia ogniska”, with their directions and joined as in a map program; the program check refuses every other"
  const state = knowing();
  const needsNone = (item) => !ITEMS[item].recipe.workplace;
  const offered = (kind) =>
    actionTargetStep(state, { kind: "craft", item: "rope" }, kind).cells.map(
      ({ value }) => value,
    );
  for (const item of ["sword", "breastplate", "ironPickaxe"]) {
    assert.ok(
      offered("map").includes(item),
      `precondition: a map offers ${item}`,
    );
    assert.ok(!offered("camp").includes(item), item);
  }
  assert.deepEqual(offered("camp"), offered("map").filter(needsNone));
  assert.deepEqual(
    switchItems(state, "craft", "camp"),
    switchItems(state, "craft").filter(needsNone),
  );
  assert.equal(
    suggestedBy(state, { kind: "itemBelow", item: "sword", value: 1 }, "camp")
      ?.write,
    undefined,
  );
  const onlySword = {
    ...state,
    understanding: completeUnderstanding({
      actions: ["craft"],
      conditions: ["always"],
      items: ["sword"],
    }),
  };
  assert.equal(addedRuleAction(onlySword, "camp"), null);
  assert.deepEqual(
    read(actionPickGroups(onlySword, { kind: "eat" }, "camp")).Wytwarzanie,
    ["(Wytwórz)"],
  );
});

test("only what is discovered stands in the pick of a camp program", () => {
  // decision: D-992 "Of these the player picks what the player has discovered"
  const state = {
    ...knowing(),
    understanding: completeUnderstanding({
      actions: ["explore", "eat"],
      conditions: ["always", "satietyBelow"],
      items: ["berry", "stick"],
    }),
  };
  assert.deepEqual(read(actionPickGroups(state, { kind: "eat" }, "camp")), {
    Ogień: [],
    Żywność: ["Zjedz"],
    Wytwarzanie: [],
  });
  assert.deepEqual(
    actionTargetStep(state, { kind: "eat", item: "berry" }).cells.map(
      ({ value }) => value,
    ),
    ["berry"],
  );
});

test("„+ reguła” of a camp program starts from the first discovered action of the camp, and from none where none is discovered", () => {
  // decision: D-992 "„+ reguła” writes „Zawsze” with the first discovered of these actions in the order above, standing inactive where none is discovered"
  const knowingOf = (lists) => ({
    ...knowing(),
    understanding: completeUnderstanding(lists),
  });
  const items = ["mushroom", "firewood", "stick"];
  assert.deepEqual(addedRuleAction(knowing(), "camp"), {
    kind: "eat",
    item: itemTargets("eat")[0],
  });
  assert.deepEqual(
    addedRuleAction(
      knowingOf({ actions: ["explore", "feedCampfire", "craft"], items }),
      "camp",
    ),
    {
      kind: "feedCampfire",
      item: itemTargets("feedCampfire").find((item) => items.includes(item)),
    },
  );
  assert.equal(
    addedRuleAction(knowingOf({ actions: ["explore"], items }), "camp"),
    null,
  );
  assert.equal(
    addedRuleAction(knowingOf({ actions: ["eat"], items: ["stick"] }), "camp"),
    null,
    "an action whose every target is unknown writes no rule",
  );
  assert.deepEqual(addedRuleAction(knowing(), "map"), { kind: "explore" });
});

test("a condition of a camp program suggests only actions of the camp", () => {
  // decision: D-992 "„+ reguła” writes „Zawsze” with the first discovered of these actions in the order above, standing inactive where none is discovered, and a condition suggests (D-988) only these actions"
  const state = knowing();
  const groups = ["fire", "food", "crafting"];
  const conditions = [
    { kind: "satietyBelow", value: 30 },
    { kind: "natureEnergyBelow", value: 30 },
    { kind: "campfireLeftBelow", value: 30 },
    ...Object.keys(ITEMS).map((item) => ({
      kind: "itemBelow",
      item,
      value: 8,
    })),
  ].flatMap((condition) => [condition, { ...condition, opposite: true }]);
  for (const condition of conditions) {
    const given = suggestedBy(state, condition, "camp");
    const where = JSON.stringify(condition);
    if (given === null) continue;
    assert.ok("open" in given, `${where} writes an action of a map`);
    assert.ok(groups.includes(given.open), `${where} opens ${given.open}`);
  }
  assert.deepEqual(
    suggestedBy(
      state,
      { kind: "itemBelow", item: "bandage", value: 8 },
      "camp",
    ),
    { open: "crafting" },
  );
  assert.equal(
    suggestedBy(state, { kind: "itemBelow", item: "stick", value: 8 }, "camp"),
    null,
    "a stock of a thing no action of the camp gives",
  );
});

test("the advice of a common condition names the stock of a camp program as its rules do", () => {
  const shared = {
    place: "whole",
    count: 3,
    condition: { kind: "itemBelow", item: "stick", value: 5 },
  };
  const words = HINTS.sharedCondition;
  assert.match(
    sharedConditionAdvice({ ...shared, programKind: "camp" }, words),
    /Zapas w skrzynce poniżej 5 szt\. · Patyk/,
  );
  assert.match(sharedConditionAdvice(shared, words), /Zapas poniżej 5 szt\./);
});

// --- the editor ------------------------------------------------------------------------------

// Breaks: a sentence of the camp or of a waiting map run above a camp program, a trip plan in its editor,
// the rule read in the words of a map, and a map run that closes picks or changes prices of the camp.
test("the editor of a camp program holds no sentence above it and no trip plan, also while a map run goes on", async () => {
  // decision: D-166 "No sentence stands above the editor of a camp program."
  // decision: D-182 "The program of a new game and a newly created map program have both trip lists empty, and a camp program has no trip plan"
  for (const [state, note] of [
    [knowing(), undefined],
    [running(), ON_MAP],
  ])
    await withPage(async (page) => {
      const camp = await campPanel(page, state);
      assert.equal(text(camp.root, ".program-title"), "Obóz");
      assert.equal(text(camp.root, ".program-run-note"), undefined);
      assert.equal(
        camp.root.textContent.includes(NOT_YET),
        false,
        "the sentence of the camp stands nowhere on the editor",
      );
      assert.equal(camp.root.querySelector(".trip-plan"), null);
      assert.equal(
        text(camp.root, ".rule-condition"),
        "Sytość poniżej 30 %",
        "the ready rule",
      );
      await inAct(() => camp.panel.showProgram(1));
      assert.equal(text(camp.root, ".program-run-note"), note);
      assert.ok(camp.root.querySelector(".trip-plan"));
    });
});

test("a rule of a camp program is written from the lists of the camp, with the numbers of the chest, also while a map run goes on", async () => {
  // decision: D-992 "Of these the player picks what the player has discovered, a map run going on narrowing nothing of it"
  await withPage(async (page) => {
    const camp = await campPanel(page, running());
    await press(buttonNamed(camp.root, "+ reguła"));
    assert.deepEqual(camp.rules()[1], {
      id: 2,
      condition: ALWAYS,
      action: { kind: "eat", item: itemTargets("eat")[0] },
    });
    assert.deepEqual(pillsOf(camp.root, "Grupy warunków"), [
      "Ciało",
      "Skrzynka",
      "Teren",
      "Inne",
    ]);
    await press(buttonNamed(camp.root, "Skrzynka"));
    await press(camp.root.querySelector('[aria-label="Warunek"] .pick-cell'));
    assert.equal(camp.rules()[1].condition.kind, "itemBelow");
    assert.match(text(camp.root, ".rule-panel-sentence"), /zapas w skrzynce/);
    assert.equal(camp.root.querySelector(".rule-panel-number input").max, "60");
    await press(camp.root.querySelector(".rule-panel-action-row > .button"));
    assert.deepEqual(pillsOf(camp.root, "Grupy czynności"), [
      "Ogień",
      "Żywność",
      "Wytwarzanie",
    ]);
    assert.equal(
      camp.root.querySelectorAll(".rule-panel-action-open .pick-cell-note")
        .length,
      0,
      "no note of the backpack of the map run",
    );
  });
});

// Breaks: the rule panel of a camp program drawing the targets of a map, the sword among them.
test("the targets of „Wytwórz” in the rule panel of a camp program hold no sword", async () => {
  // decision: D-992 "A camp program (D-991) holds only the actions „Zjedz”, „Zapal — ognisko”, „Skrzesaj — ognisko”, „Rozpal latarenką — ognisko”, „Zasil” and „Wytwórz”, that one with every thing that needs no furnace, and only the conditions „Zawsze”, „Sytość”, „Energia natury”, the stock and „Czas palenia ogniska”, with their directions and joined as in a map program; the program check refuses every other"
  await withPage(async (page) => {
    const camp = await campPanel(page, knowing());
    await press(buttonNamed(camp.root, "+ reguła"));
    await press(camp.root.querySelector(".rule-panel-action-row > .button"));
    await press(buttonNamed(camp.root, "Wytwarzanie"));
    await press(camp.root.querySelector(".rule-panel-action-open .pick-cell"));
    assert.equal(camp.rules()[1].action.kind, "craft", "precondition");
    const cells = [
      ...camp.root.querySelectorAll(".rule-panel-action-open .pick-cell"),
    ].map((cell) => cell.textContent);
    assert.ok(cells.some((cell) => cell.startsWith("Sznur")));
    assert.ok(!cells.some((cell) => cell.startsWith("Miecz")));
  });
});

test("„+ reguła” of a camp program stands inactive where no action of the camp is discovered", async () => {
  // decision: D-992 "„+ reguła” writes „Zawsze” with the first discovered of these actions in the order above, standing inactive where none is discovered"
  await withPage(async (page) => {
    const state = { ...knowing(), understanding: newGame().understanding };
    const camp = await campPanel(page, state);
    assert.equal(buttonNamed(camp.root, "+ reguła").disabled, true);
    await inAct(() => camp.panel.showProgram(1));
    assert.equal(buttonNamed(camp.root, "+ reguła").disabled, false);
  });
});

// --- the screens -----------------------------------------------------------------------------

const itemsOf = (root) =>
  byClass(programsScreenOf(root), "program-list-item").map(
    (item) => item.textContent,
  );
const pick = (list, value) => inAct(() => pickOn(list, value));
const optionsOf = (list) =>
  [...list.options].map((option) => option.textContent);

test("„Nowy program obozowy” stands right after „Nowy program” once an action of the camp is discovered, and opens the new camp program with its mark", async () => {
  // decision: D-166 "No sentence stands above the editor of a camp program."
  // decision: D-167 "The list of programs offers „Nowy program”, right after it „Nowy program obozowy” once the player has discovered an action of a camp program (D-992)"
  // decision: D-991 "Both kinds stand on one list in the order in which they were made, with the mark „obóz” beside the name of a camp program"
  const first = createCharacter(newGame(), "Ala").state;
  await onPage(async ({ root }) => {
    await reloadedAt(heldClient(), "#/programy", first);
    assert.equal(buttonNamed(root, "Nowy program obozowy"), undefined);
  });
  await onPage(async ({ root }) => {
    const understanding = completeUnderstanding({
      actions: ["explore", "eat"],
    });
    await reloadedAt(heldClient(), "#/programy", { ...first, understanding });
    assert.ok(
      buttonNamed(root, "Nowy program obozowy"),
      "one action of the camp is enough",
    );
  });
  await onPage(async ({ root }) => {
    await reloadedAt(heldClient(), "#/programy", knowing());
    const screen = programsScreenOf(root);
    const acts = [
      ...byClass(screen, "program-list-view")[0].querySelectorAll(
        ".program-actions button",
      ),
    ].map((button) => button.textContent);
    assert.deepEqual(acts.slice(0, 3), [
      "Nowy program",
      "Nowy program obozowy",
      "Kopiuj",
    ]);
    assert.deepEqual(itemsOf(root), ["Program", "Obóz obóz", "Program 2"]);
    await press(buttonNamed(screen, "Nowy program obozowy"));
    assert.deepEqual(itemsOf(root), [
      "Program",
      "Obóz obóz",
      "Program 2",
      "Obóz 2 obóz",
    ]);
    assert.equal(text(screen, ".program-title"), "Obóz 2");
    assert.equal(text(screen, ".program-run-note"), undefined);
    assert.equal(
      screen.textContent.includes(NOT_YET),
      false,
      "no sentence of the camp stands on the screen",
    );
  });
});

// Breaks: the panel of a map run opening a camp program, which its list does not hold, once the first
// map program is gone and a camp program stands first on the list.
test("the panel of a map run gives way to the first map program, never to a camp program before it", () => {
  // decision: D-384 "Where the program the program panel shows is gone from the player's list, or the number asked for names no program, the panel shows the first program of the list, and on the screen of a map run its first map program"
  const first = { kind: "saved", programId: 3 };
  const sent = running();
  const deleted = deleteProgram(sent, 1).state;
  assert.equal(deleted.programs[0].kind, "camp", "precondition");
  const shownFirst = { kind: "saved", programId: 1 };
  assert.deepEqual(nextShown(shownFirst, sent, deleted, []), first, "„Usuń”");
  const ended = end(deleted).state;
  assert.equal(ended.run, null);
  const copy = { kind: "copy" };
  assert.deepEqual(nextShown(copy, deleted, ended, []), first, "„Zakończ”");
  assert.deepEqual(nextShown(copy, ended, ended, []), first, "no map run");
});

test("„Usuń” takes a camp program and leaves the last map program", async () => {
  // decision: D-167 "The last map program stays on the list, „Usuń” leaving it in place, while the list may hold no camp program at all."
  const state = createProgram(
    createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state,
    "camp",
  ).state;
  await onPage(async ({ root }) => {
    const address = await reloadedAt(heldClient(), "#/programy/1", state);
    const screen = programsScreenOf(root);
    assert.equal(buttonNamed(screen, "Usuń").disabled, true);
    await follow(address, "#/programy/2");
    assert.equal(buttonNamed(screen, "Usuń").disabled, false);
    await press(buttonNamed(screen, "Usuń"));
    assert.deepEqual(itemsOf(root), ["Program"]);
  });
});

test("the lists of a map hold the map programs alone: „Program:” of a map run and „Program” of the card of a sending", async () => {
  // decision: D-991 "A camp program enters no manual map run and no earning loop, is judged on no seeds (D-439) and is no program to switch the character to during a map run"
  // decision: D-166 "On the screen of a map run the program panel shows the copy, and its select list holds at its top the program the copy belongs to, under its name, or as „{program name} — niezapisane zmiany” while the copy has unsaved changes, and below it the player's other map programs in the order of their list"
  await onPage(async ({ root }) => {
    await reloadedAt(heldClient(), "#/postac/1/przejscie", running());
    const list = listLabelled(byClass(root, "run-screen")[0], "Program:");
    assert.deepEqual(optionsOf(list), ["Program", "Program 2"]);
  });
  await onPage(async ({ root }) => {
    await reloadedAt(heldClient(), "#/mapy/forest", knowing());
    assert.deepEqual(optionsOf(listLabelled(root, "Program: Ala")), [
      "Program",
      "Program 2",
    ]);
  });
});

// Breaks: a list missing from the card of the character or standing apart from its other, a sentence
// standing under a list, „bez programu” missing or not shown first, a pick that does not reach the game,
// and the list of the card „Wyślij na wyprawę” showing another assignment.
test("the header card of Postać ends with the lists of the two programs, and the map one is the list of the card of a sending", async () => {
  // decision: D-446 "No sentence stands under either list."
  // decision: D-170 "A character has two programs assigned to it, a map program and a camp program (D-991), and the player assigns both on the screen Postać, on the select lists „Program na mapę” and „Program w obozie” of its header card (D-446)"
  // decision: D-170 "The map program is the one the character enters a map with, and the select list under the label „Program” in the card „Wyślij na wyprawę” of the page of a map shows and changes the same assignment for the character picked there (D-329)"
  // decision: D-170 "„Program w obozie” holds „bez programu” first, which stands there until the player picks a camp program and again once that program is deleted."
  // decision: D-446 "At the bottom of the header card stand the select lists „Program na mapę” and „Program w obozie” (D-170), side by side in the computer layout and one under the other in the phone layout."
  await onPage(async ({ root }) => {
    const address = await reloadedAt(heldClient(), "#/postac/1", knowing());
    const card = byClass(root, "character-header")[0];
    const programs = card.lastElementChild;
    assert.equal(programs.className, "character-programs");
    assert.deepEqual(
      [...programs.children].map(
        (field) => field.firstElementChild.textContent,
      ),
      ["Program na mapę", "Program w obozie"],
    );
    assert.equal(
      card.textContent.includes(NOT_YET),
      false,
      "no sentence stands under the lists",
    );
    const lists = () => ({
      map: listLabelled(root, "Program na mapę: Ala"),
      camp: listLabelled(root, "Program w obozie: Ala"),
    });
    assert.deepEqual(optionsOf(lists().map), ["Program", "Program 2"]);
    assert.deepEqual(optionsOf(lists().camp), ["bez programu", "Obóz"]);
    assert.equal(lists().map.value, "1", "the suggested program");
    assert.equal(lists().camp.selectedOptions[0].textContent, "bez programu");

    await pick(lists().map, "3");
    await pick(lists().camp, "2");
    assert.equal(lists().map.value, "3");
    assert.equal(lists().camp.value, "2");

    await follow(address, "#/mapy/forest");
    const sending = listLabelled(root, "Program: Ala");
    assert.equal(sending.value, "3", "the assignment made on Postać");
    await pick(sending, "1");
    await follow(address, "#/postac/1");
    assert.equal(lists().map.value, "1", "the assignment made at the map");
    assert.equal(lists().camp.value, "2", "the camp program untouched");

    await follow(address, "#/programy/2");
    await press(buttonNamed(programsScreenOf(root), "Usuń"));
    await follow(address, "#/postac/1");
    assert.equal(lists().camp.selectedOptions[0].textContent, "bez programu");
  });
});

test("both lists of Postać act while the character is in a map run, whose copy goes on, and „bez programu” takes the camp program away", async () => {
  // decision: D-170 "A character has two programs assigned to it, a map program and a camp program (D-991), and the player assigns both on the screen Postać, on the select lists „Program na mapę” and „Program w obozie” of its header card (D-446), also while the character is in a map run or an earning loop, which goes on with its own copy"
  const state = pickCampProgram(running(), 1, 2).state;
  await onPage(async ({ root }) => {
    await reloadedAt(heldClient(), "#/postac/1", state);
    const map = () => listLabelled(root, "Program na mapę: Ala");
    const camp = () => listLabelled(root, "Program w obozie: Ala");
    assert.ok(shown(map()) && !map().disabled && !camp().disabled);
    await pick(map(), "3");
    await pick(camp(), "");
    assert.equal(map().value, "3");
    assert.equal(camp().value, "");
    const list = listLabelled(byClass(root, "run-screen")[0], "Program:");
    assert.equal(
      optionsOf(list)[0],
      "Program",
      "the copy of program 1 goes on",
    );
  });
});

test("the positions of „Program w obozie” are the camp programs in the order of the list after „bez programu”", () => {
  const { programs } = createProgram(
    pickProgram(knowing(), 1, 3).state,
    "camp",
  ).state;
  assert.deepEqual(campProgramPositions(programs, undefined), {
    options: [
      ["", "bez programu"],
      ["2", "Obóz"],
      ["4", "Obóz 2"],
    ],
    value: "",
  });
  assert.equal(campProgramPositions(programs, programs[3]).value, "4");
});
