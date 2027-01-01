// The picks of the editing of a rule (D-306, D-290, D-124) on jsdom through tests/view/page-document.mjs
// (D-264): the editing opens with no pick open, a click on the row of a condition or of the action
// unfolds its pick under it, the pick shows the names of its groups over the cells of one group, each
// pick changes the rule at once and moves to no other field, one pick stands open at a time, and the
// notes, times, prices and reasons stand at the cells. The contract they hold the code to, beside the
// classes that stand today (`.condition-open`
// under the open row of a condition, `.pick-cell`, `.rule-panel-pick[aria-label]`, `.rule-panel-time`):
//   - the row of the action is a button whose accessible name begins „Czynność”, pressed while its pick
//     is open; the rows of the conditions are pressed while their pick is open;
//   - a group of a pick is a button, not a cell, whose text is the group's name, pressed while shown;
//   - „Gotowe z warunkiem” and „Gotowe z czynnością” are buttons;
//   - the grid of the first step of an action is `.rule-panel-pick[aria-label="Czynność"]`, that of
//     the second `.rule-panel-pick[aria-label="Cel czynności"]`, and the number field and the target of
//     a condition stand in `.condition-open` with the labels „Liczba” and „Cel warunku”;
//   - the note under a target is `.pick-cell-note` inside its cell, after its description.
// The columns and the look are the browser check's (D-88).
import { assert, inAct, press, typeInto, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { inEveryKind, showKindOf } from "./thing-kinds.mjs";
import { createElement } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { editProgram } from "../../dist/browser/sim/programs.js";
import { openDescriptionsSetting } from "../../dist/browser/view/descriptions-setting.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { RulePanelView } from "../../dist/browser/view/rule-panel.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const GATHER_STICK = { kind: "gather", resource: "stick" };
const COLD = { kind: "temperatureBelow", value: 36.5 };
const FIRE_LOW = { kind: "campfireLeftBelow", value: 20 };
const ONE_STICK = {
  kind: "itemBelow",
  item: "stick",
  value: 1,
  opposite: true,
};
const STICKS_BELOW_8 = { kind: "itemBelow", item: "stick", value: 8 };
const COLD_OR_FIRE_AND_STICK = {
  connective: "all",
  parts: [{ connective: "any", parts: [COLD, FIRE_LOW] }, ONE_STICK],
};
const CONDITION_GROUPS = ["Ciało", "Plecak", "Teren", "Inne"];
const ACTION_GROUPS = [
  "Ruch",
  "Zbieranie",
  "Ogień",
  "Żywność",
  "Walka",
  "Wytwarzanie",
  "Czary",
];
const NOTE_ON_MAP = "leży na tej mapie";
const NOTE_MISSING = "brak w plecaku — reguła poczeka";

/** One group „Pierwsza” holding rule 1 „`condition` → `action`” and rule 2 „Zawsze → Eksploruj”. */
function programWith(condition, action) {
  return {
    groups: [
      {
        id: 1,
        name: "Pierwsza",
        condition: ALWAYS,
        rules: [
          { id: 1, condition, action },
          { id: 2, condition: ALWAYS, action: EXPLORE },
        ],
      },
    ],
    tripPlan: { take: [], bring: [] },
    nextGroupId: 2,
    nextRuleId: 3,
  };
}

/** A game in a map run of Las whose Understanding holds everything. */
function runningGame() {
  return send(
    createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state,
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
}

/** `state` with the backpack of its map run holding the given pieces; the pieces not named stay. */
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

/**
 * The panel drawn in a root of its own and opened on `open`, with a page that takes each program it
 * hands over and draws it again with that program; `shown.program` is the program now, `shown.commits`
 * the programs handed over in order and `shown.closed` the number of asks to close.
 */
async function mountPanel(
  { root },
  program,
  open = { groupId: 1, ruleId: 1 },
  { state = newKnowingGame(), descriptions } = {},
) {
  const shown = { program, commits: [], closed: 0 };
  const element = root.ownerDocument.createElement("div");
  const reactRoot = createRoot(element);
  const draw = (target) =>
    flushSync(() =>
      reactRoot.render(
        createElement(RulePanelView, {
          state,
          program: shown.program,
          open: target,
          copy: false,
          descriptions,
          onCommit(next) {
            shown.commits.push(next);
            shown.program = next;
            draw(open);
          },
          onClose() {
            shown.closed += 1;
          },
        }),
      ),
    );
  await inAct(() => {
    draw(null);
    root.append(element);
  });
  await inAct(() => draw(open));
  return shown;
}

function key(target, name) {
  assert.ok(target, "what the case presses a key on stands");
  const { Event } = target.ownerDocument.defaultView;
  const event = new Event("keydown", { bubbles: true, cancelable: true });
  Object.defineProperty(event, "key", { value: name });
  return inAct(() => target.dispatchEvent(event));
}

const panelOf = (root) => root.querySelector(".rule-panel");
const rowsOf = (root) => [
  ...panelOf(root).querySelectorAll(".condition-body > .button"),
];
const rowNamed = (root, text) =>
  rowsOf(root).find((row) => row.textContent === text);
const openRows = (root) =>
  rowsOf(root).filter((row) => row.getAttribute("aria-pressed") === "true");
const conditionOpen = (root) => panelOf(root).querySelector(".condition-open");
const actionRowOf = (root) =>
  panelOf(root).querySelector('button[aria-label^="Czynność"]');
const gridOf = (root, label) =>
  panelOf(root).querySelector(`.rule-panel-pick[aria-label="${label}"]`);
const cellsIn = (element) => [...element.querySelectorAll(".pick-cell")];
const nameOf = (cell) => cell.querySelector(".pick-cell-name").textContent;
/** The name of a cell without its price in brackets. */
const bareNameOf = (cell) => nameOf(cell).replace(/ \(.*\)$/, "");
const cellNamed = (element, name) =>
  cellsIn(element).find((cell) => nameOf(cell) === name);
const numberIn = (element) => element.querySelector('input[type="number"]');
const labelsIn = (element) =>
  [...element.querySelectorAll(".rule-panel-label")].map(
    (label) => label.textContent,
  );
const noteOf = (cell) =>
  cell.querySelector(".pick-cell-note")?.textContent ?? null;
const reasonOf = (cell) =>
  cell.querySelector(".pick-cell-reason")?.textContent ?? null;
const timeAt = (cell) =>
  cell.parentElement.querySelector(".rule-panel-time")?.textContent ?? null;
const isGreyed = (cell) => cell.getAttribute("aria-disabled") === "true";
const squashed = (element) => element.textContent.replace(/\s+/g, "");
const buttonNamed = (root, text) =>
  [...panelOf(root).querySelectorAll("button")].find(
    (button) => button.textContent === text,
  );
/** The buttons of the groups of a pick named in `labels`, in the order they stand. */
const pillsOf = (root, labels) =>
  [...panelOf(root).querySelectorAll("button")].filter(
    (button) =>
      !button.matches(".pick-cell") && labels.includes(button.textContent),
  );
const pill = (root, label) =>
  pillsOf(root, [label]).find((button) => button.textContent === label);
const shownPills = (root, labels) =>
  pillsOf(root, labels)
    .filter((button) => button.getAttribute("aria-pressed") === "true")
    .map((button) => button.textContent);
const conditionOf = (shown) => shown.program.groups[0].rules[0].condition;
const actionOf = (shown) => shown.program.groups[0].rules[0].action;

/** Opens the pick of the row of the action by a click on it, as the player does. */
const openAction = (page) => press(actionRowOf(page.root));

// Breaks: an editing that opens with the first row of the condition already unfolded, or with the pick
// of the action; a pick standing in the editing of a group; the action row drawn pressed.
test("the editing of a rule and of a group opens with no pick open", async () => {
  // decision: D-306 "A click with no movement anywhere on a program rule's row, on its text and on its empty strip alike, opens the editing of the rule (D-288) with no pick open and moves no rule."
  const closed = (page) => {
    assert.equal(conditionOpen(page.root), null, "no pick of a condition");
    assert.equal(gridOf(page.root, "Czynność"), null, "no pick of the action");
    assert.equal(gridOf(page.root, "Cel czynności"), null);
    assert.equal(cellsIn(panelOf(page.root)).length, 0, "no cell stands");
    assert.equal(numberIn(panelOf(page.root)), null, "no number field");
    assert.deepEqual(openRows(page.root), []);
    assert.deepEqual(
      pillsOf(page.root, [...CONDITION_GROUPS, ...ACTION_GROUPS]),
      [],
      "no group of a pick",
    );
  };
  await withPage(async (page) => {
    await mountPanel(page, programWith(COLD_OR_FIRE_AND_STICK, GATHER_STICK));
    closed(page);
    assert.equal(actionRowOf(page.root).getAttribute("aria-pressed"), "false");
    assert.match(
      actionRowOf(page.root).getAttribute("aria-label"),
      /^Czynność: Zbierz — Patyk/,
      "the row of the action reads the action with its target",
    );
  });
  await withPage(async (page) => {
    await mountPanel(page, programWith(COLD, EXPLORE), {
      groupId: 1,
      ruleId: null,
    });
    closed(page);
  });
});

// Breaks: a pick that shows every cell at once, shows the group of the first condition whatever the
// rule holds, lacks the number or the target where the condition has them, shows them where it has
// none, or lacks „Gotowe z warunkiem”; the pick drawn away from the row it was opened from.
test("a click on the row of a condition unfolds under it the names of the four groups over the cells of the group the rule holds, its number and target where it has them, and „Gotowe z warunkiem”", async () => {
  // decision: D-306 "A click on a row of a condition opens under it the pick of that condition"
  // decision: D-290 "Each pick shows the names of its groups in a row over the cells of one group at a time, the group of the value the rule holds shown when the pick opens"
  for (const [held, group, cells, labels] of [
    [
      STICKS_BELOW_8,
      "Plecak",
      ["Zapas", "Wolne miejsca w plecaku"],
      ["Kiedy spełniony", "Liczba", "Cel warunku"],
    ],
    [
      COLD,
      "Ciało",
      [
        "Temperatura",
        "Sytość",
        "Sytość podopiecznych",
        "Zdrowie",
        "Energia natury",
        "Wytrzymałość",
        "Miejsce wyposażenia",
        "Działanie potrawy",
      ],
      ["Kiedy spełniony", "Liczba"],
    ],
    [
      { kind: "dishBelow", value: 1 },
      "Ciało",
      [
        "Temperatura",
        "Sytość",
        "Sytość podopiecznych",
        "Zdrowie",
        "Energia natury",
        "Wytrzymałość",
        "Miejsce wyposażenia",
        "Działanie potrawy",
      ],
      ["Kiedy spełniony", "Liczba"],
    ],
    [
      { kind: "hereBelow", resource: "stick", value: 1 },
      "Teren",
      [
        "Tu leży",
        "Czas palenia ogniska",
        "Ognisko tutaj",
        "Czas palenia pieca",
        "Piec tutaj",
        "Odległość od obozu",
        "Najdalej w tej podróży",
        "Jestem w",
      ],
      ["Kiedy spełniony", "Liczba", "Cel warunku"],
    ],
    [
      ALWAYS,
      "Inne",
      [
        "Zawsze",
        "Zdrowie przeciwnika",
        "Przeciwnik szykuje",
        "Czas do możliwej napaści",
      ],
      [],
    ],
  ]) {
    await withPage(async (page) => {
      await mountPanel(page, programWith(held, EXPLORE));
      await press(rowsOf(page.root)[0]);
      const open = conditionOpen(page.root);
      assert.ok(open, "the pick stands open");
      assert.equal(
        open.previousElementSibling,
        rowsOf(page.root)[0],
        "right under the row",
      );
      assert.deepEqual(
        openRows(page.root).map((row) => row.textContent),
        [rowsOf(page.root)[0].textContent],
        "the row is open",
      );
      const pills = pillsOf(page.root, CONDITION_GROUPS);
      assert.deepEqual(
        pills.map((button) => button.textContent),
        CONDITION_GROUPS,
      );
      assert.equal(
        new Set(pills.map((button) => button.parentElement)).size,
        1,
        "the names stand in one row",
      );
      assert.deepEqual(shownPills(page.root, CONDITION_GROUPS), [group]);
      assert.deepEqual(
        cellsIn(gridOf(page.root, "Warunek")).map(nameOf),
        cells,
        `the cells of ${group}`,
      );
      assert.ok(
        pills[0].compareDocumentPosition(cellsIn(open)[0]) & 4,
        "the names stand over the cells",
      );
      assert.deepEqual(labelsIn(open), labels);
      assert.ok(
        buttonNamed(page.root, "Gotowe z warunkiem"),
        "„Gotowe z warunkiem” stands",
      );
    });
  }
  await withPage(async (page) => {
    await mountPanel(page, programWith(STICKS_BELOW_8, EXPLORE));
    await press(rowsOf(page.root)[0]);
    assert.equal(numberIn(conditionOpen(page.root)).value, "8");
    assert.equal(
      nameOf(
        cellsIn(gridOf(page.root, "Cel warunku")).find(
          (cell) => cell.getAttribute("aria-pressed") === "true",
        ),
      ),
      "Patyk",
    );
  });
  // decision: D-1242 "The condition „Przeciwnik szykuje” asks for the kind of the blow the creature announced in the round, an ordinary blow or a strong blow, or for „obronę”"
  await withPage(async (page) => {
    await mountPanel(
      page,
      programWith({ kind: "opponentPrepares", move: "blow" }, EXPLORE),
    );
    await press(rowsOf(page.root)[0]);
    assert.deepEqual(cellsIn(gridOf(page.root, "Cel warunku")).map(nameOf), [
      "zwykły cios",
      "mocny cios",
      "obronę",
    ]);
  });
});

// Breaks: a name of a group that changes the rule, a group that does not change the cells, or a group
// pick that moves the pick to the number field; a pick in another group that leaves the row on the old
// kind or moves on to the number.
// Breaks: a search field or a row „ostatnio” put above the cells of the conditions, or a value
// such as „teraz 3” put beside a condition, in its row or in the open pick, outside a map run.
test("the open pick of conditions holds no field over the conditions, no row „ostatnio” and no current value", async () => {
  // decision: D-299 "The pick of a thing in the rule panel holds a search field where it shows more than eight things, the greyed ones counted, and none where it shows eight or fewer; the picks of an action and of a condition hold none, and no pick of the rule panel holds a row of recent picks."
  // decision: D-300 "No current value, such as „teraz 3”, stands beside a condition"
  for (const held of [STICKS_BELOW_8, COLD, ALWAYS]) {
    await withPage(async (page) => {
      await mountPanel(page, programWith(held, EXPLORE));
      await press(rowsOf(page.root)[0]);
      assert.ok(conditionOpen(page.root), "the pick stands open");
      assert.deepEqual(
        [...panelOf(page.root).querySelectorAll("input")].map(
          (input) => input.type,
        ),
        { [STICKS_BELOW_8.kind]: ["number", "text"], [COLD.kind]: ["number"] }[
          held.kind
        ] ?? [],
        "the number of the condition and the search of its things are the only fields",
      );
      assert.doesNotMatch(panelOf(page.root).textContent, /ostatnio|teraz/);
    });
  }
});

test("a click on the name of a group shows its cells and changes no rule, and a pick of a cell changes the rule at once and moves to no other field", async () => {
  // decision: D-290 "Each pick shows the names of its groups in a row over the cells of one group at a time"
  // decision: D-306 "Each pick changes the rule at once, while a pick of the value already picked changes nothing, Enter or leaving the number field confirms the number, and in the grid of a pick the arrow keys move between the cells, a greyed one included so that its reason can be read, Enter picking and doing nothing on a greyed cell."
  await withPage(async (page) => {
    const shown = await mountPanel(page, programWith(STICKS_BELOW_8, EXPLORE));
    await press(rowsOf(page.root)[0]);
    await press(pill(page.root, "Teren"));
    assert.deepEqual(shownPills(page.root, CONDITION_GROUPS), ["Teren"]);
    assert.deepEqual(cellsIn(gridOf(page.root, "Warunek")).map(nameOf), [
      "Tu leży",
      "Czas palenia ogniska",
      "Ognisko tutaj",
      "Czas palenia pieca",
      "Piec tutaj",
      "Odległość od obozu",
      "Najdalej w tej podróży",
      "Jestem w",
    ]);
    assert.equal(shown.commits.length, 0, "a name of a group changes no rule");
    assert.deepEqual(conditionOf(shown), STICKS_BELOW_8);

    await press(
      cellNamed(gridOf(page.root, "Warunek"), "Czas palenia ogniska"),
    );
    assert.equal(shown.commits.length, 1, "the pick changed the rule at once");
    assert.equal(conditionOf(shown).kind, "campfireLeftBelow");
    assert.equal(typeof conditionOf(shown).value, "number");
    assert.deepEqual(
      openRows(page.root).map((row) => row.textContent.split(" ")[0]),
      ["Czas"],
      "the row stays open, now reading the new condition",
    );
    assert.ok(conditionOpen(page.root), "the pick stays open");
    const number = numberIn(conditionOpen(page.root));
    assert.ok(number, "the number of the new kind stands");
    assert.notEqual(
      page.document.activeElement,
      number,
      "the pick did not move on to the number",
    );
    assert.equal(actionRowOf(page.root).getAttribute("aria-pressed"), "false");
    assert.deepEqual(shownPills(page.root, CONDITION_GROUPS), ["Teren"]);
  });
});

// Breaks: a pick of an action that stands as one step, a step „2” for an action that takes no target,
// the sentence missing, the question of the data missing, the cells of every group at once, or no
// „Gotowe z czynnością”.
test("a click on the row of the action unfolds under it step „1 Czynność” with the names of the seven groups over the cells of the group of the action, and step „2” under the question of the data only where the action takes a target", async () => {
  // decision: D-306 "A click on a row of a condition opens under it the pick of that condition — the groups of conditions, their cells, and the number field and the target where the condition has them — and a click on the row of the action opens under it the pick of the action in two steps, „1 Czynność” and, where the action takes a target, „2” under the question its data give, such as „Co zebrać?”; one pick stands open at a time, and „Gotowe z warunkiem”, „Gotowe z czynnością” or a click on the row it stands under folds it."
  // decision: D-290 "Each pick shows the names of its groups in a row over the cells of one group at a time"
  await withPage(async (page) => {
    await mountPanel(page, programWith(ALWAYS, GATHER_STICK));
    await openAction(page);
    assert.equal(actionRowOf(page.root).getAttribute("aria-pressed"), "true");
    const pills = pillsOf(page.root, ACTION_GROUPS);
    assert.deepEqual(
      pills.map((button) => button.textContent),
      ACTION_GROUPS,
    );
    assert.equal(new Set(pills.map((button) => button.parentElement)).size, 1);
    assert.deepEqual(shownPills(page.root, ACTION_GROUPS), ["Zbieranie"]);
    assert.deepEqual(cellsIn(gridOf(page.root, "Czynność")).map(bareNameOf), [
      "Zbierz",
      "Obchód",
      "Odłup",
      "Rozłup",
      "Wyrzuć",
    ]);
    const text = squashed(panelOf(page.root));
    assert.ok(text.includes("1Czynność"), "step 1 is named");
    assert.ok(text.includes("2Cozebrać?"), "step 2 stands under the question");
    assert.ok(text.indexOf("1Czynność") < text.indexOf("2Cozebrać?"));
    assert.ok(
      gridOf(page.root, "Czynność").compareDocumentPosition(
        gridOf(page.root, "Cel czynności"),
      ) & 4,
      "the target stands after the action",
    );
    assert.equal(
      nameOf(
        cellsIn(gridOf(page.root, "Cel czynności")).find(
          (cell) => cell.getAttribute("aria-pressed") === "true",
        ),
      ),
      "Patyk",
    );
    assert.ok(buttonNamed(page.root, "Gotowe z czynnością"));
    assert.ok(
      actionRowOf(page.root).compareDocumentPosition(
        gridOf(page.root, "Czynność"),
      ) & 4,
      "the pick stands under the row of the action",
    );
  });
  await withPage(async (page) => {
    await mountPanel(page, programWith(ALWAYS, EXPLORE));
    await openAction(page);
    assert.deepEqual(shownPills(page.root, ACTION_GROUPS), ["Ruch"]);
    assert.deepEqual(cellsIn(gridOf(page.root, "Czynność")).map(bareNameOf), [
      "Eksploruj",
      "Wędruj",
      "Idź",
      "Idź — ognisko",
      "Idź — piec",
      "Idź — podopieczni",
      "Idź — obóz",
    ]);
    assert.equal(gridOf(page.root, "Cel czynności"), null, "no step 2");
    const text = squashed(panelOf(page.root));
    assert.ok(text.includes("1Czynność"));
    assert.ok(text.includes("Taczynnośćniepotrzebujecelu."));
    assert.equal(
      cellsIn(panelOf(page.root)).length,
      7,
      "no cell of a target stands",
    );
    assert.ok(buttonNamed(page.root, "Gotowe z czynnością"));
  });
});

// Breaks: the actions of a group named wrong or in another order, a group missing its cells, a price
// at a cell whose price its target gives, none at a spell, a time beside the cell of „Opatrz”.
test("the seven groups of the pick of an action hold the actions of D-290 in its order, with the price in brackets at the cells whose price the action has, and the time beside the cell", async () => {
  // decision: D-290 "The pick of an action sets the actions in seven named groups:"
  // decision: D-363 "The rule panel shows beside an action what it costs, read from the game's data, in brackets after the action's name"
  // decision: D-293 "Beside a program rule's action, in its row and in the rule panel, stands the time one carrying out of the action takes"
  // decision: D-290 "„Idź — piec” stands right after „Idź — ognisko” in Ruch, „Rozpal — piec”, „Dołóż do pieca” and „Rozdmuchaj — piec” in this order right after „Zasil” in Ogień, „Przekuj” in Wytwarzanie, and the conditions „Czas palenia pieca” and „Piec tutaj” right after those of the campfire in Teren."
  await withPage(async (page) => {
    await mountPanel(page, programWith(ALWAYS, EXPLORE));
    await openAction(page);
    const names = async (group) => {
      await press(pill(page.root, group));
      return cellsIn(gridOf(page.root, "Czynność")).map(nameOf);
    };
    assert.deepEqual(await names("Zbieranie"), [
      "Zbierz",
      "Obchód",
      "Odłup",
      "Rozłup",
      "Wyrzuć",
    ]);
    assert.deepEqual(await names("Ogień"), [
      "Wytwórz — ognisko (6 patyków)",
      "Zapal — ognisko (2 patyki, 10 energii natury)",
      "Zapal",
      "Skrzesaj — ognisko (2 patyki, 1 użycie krzesiwa)",
      "Skrzesaj",
      "Rozpal latarenką — ognisko (2 patyki, 1 użycie latarenki)",
      "Zasil",
      "Rozpal — piec (2 patyki, 1 użycie krzesiwa)",
      "Dołóż do pieca",
      "Rozdmuchaj — piec (2 patyki)",
      "Rozbierz — ognisko",
    ]);
    assert.deepEqual(
      (await names("Walka")).map((name) => name.replace(/ \(.*\)$/, "")),
      [
        "Uderz",
        "Rzuć",
        "Kopnij",
        "Odskocz",
        "Iskra",
        "Podmuch",
        "Zawierucha",
        "Żar",
        "Szron",
        "Ucisk",
        "Opatrz",
        "Załóż",
      ],
    );
    assert.deepEqual(await names("Wytwarzanie"), [
      "Wytwórz",
      "Napraw",
      "Naostrz",
      "Załataj",
      "Przekuj",
    ]);
    assert.deepEqual(
      (await names("Żywność")).map((name) => name.replace(/ \(.*\)$/, "")),
      ["Zjedz", "Ugotuj", "Ugotuj w garnku", "Opraw", "Nakarm"],
    );
    assert.deepEqual(await names("Czary"), [
      "Otul (25 energii natury)",
      "Wyczuj (10 energii natury)",
      "Przywołaj (35 energii natury)",
      "Odnów (15 energii natury)",
      "Wielka odnowa (30 energii natury)",
      "Zaklnij płomykiem (1 kieł wilka, 40 energii natury)",
      "Zaklnij żarem (1 kieł wilka, 40 energii natury)",
      "Zaklnij szronem (1 kieł wilka, 40 energii natury)",
      "Zaklnij ciepłem (1 kieł wilka, 40 energii natury)",
    ]);
    assert.equal(shownPills(page.root, ACTION_GROUPS).join(), "Czary");
    await press(pill(page.root, "Ruch"));
    const move = cellsIn(gridOf(page.root, "Czynność"));
    assert.equal(timeAt(move[0]), "20 min", "Eksploruj");
    assert.equal(timeAt(cellNamed(panelOf(page.root), "Idź")), null);
    await press(pill(page.root, "Zbieranie"));
    assert.equal(timeAt(cellNamed(panelOf(page.root), "Zbierz")), "10 min");
  });
});

// Breaks: a pick of a kind of action that sets no target, sets one that cannot be picked, drops the
// step „2” that now stands, closes the pick or moves on to the target; a pick that opens the sentence
// of an action with no target wrong.
test("a pick of an action sets its first target at once, step „2” appears under it and the focus moves to no other field", async () => {
  // decision: D-306 "Each pick changes the rule at once, while a pick of the value already picked changes nothing, Enter or leaving the number field confirms the number, and in the grid of a pick the arrow keys move between the cells, a greyed one included so that its reason can be read, Enter picking and doing nothing on a greyed cell."
  await withPage(async (page) => {
    const shown = await mountPanel(
      page,
      programWith(ALWAYS, EXPLORE),
      undefined,
      {
        state: runningGame(),
      },
    );
    await openAction(page);
    await press(pill(page.root, "Zbieranie"));
    assert.equal(shown.commits.length, 0, "a name of a group changes no rule");
    await press(cellNamed(gridOf(page.root, "Czynność"), "Zbierz"));
    assert.deepEqual(
      actionOf(shown),
      GATHER_STICK,
      "the first target that can be picked",
    );
    assert.equal(shown.commits.length, 1);
    assert.ok(gridOf(page.root, "Cel czynności"), "step 2 appears");
    assert.ok(squashed(panelOf(page.root)).includes("2Cozebrać?"));
    assert.equal(actionRowOf(page.root).getAttribute("aria-pressed"), "true");
    assert.ok(
      !gridOf(page.root, "Cel czynności").contains(page.document.activeElement),
      "the focus did not move to the target",
    );

    await press(cellNamed(gridOf(page.root, "Cel czynności"), "Jagoda"));
    assert.deepEqual(actionOf(shown), { kind: "gather", resource: "berry" });
    assert.ok(gridOf(page.root, "Czynność"), "the pick stays open");

    await press(pill(page.root, "Ruch"));
    await press(cellNamed(gridOf(page.root, "Czynność"), "Eksploruj"));
    assert.deepEqual(actionOf(shown), EXPLORE);
    assert.equal(gridOf(page.root, "Cel czynności"), null, "step 2 goes");
    assert.ok(
      squashed(panelOf(page.root)).includes("Taczynnośćniepotrzebujecelu."),
    );
    assert.equal(shown.commits.length, 3);
  });
});

// Breaks: two picks open at once, a second click on a row that opens it again, „Gotowe z …” that folds
// nothing or closes the editing, a pick that stays after the player opens another row.
test("one pick stands open at a time, and a second click on its row, „Gotowe z warunkiem” or „Gotowe z czynnością” folds it", async () => {
  // decision: D-306 "A click on a row of a condition opens under it the pick of that condition — the groups of conditions, their cells, and the number field and the target where the condition has them — and a click on the row of the action opens under it the pick of the action in two steps, „1 Czynność” and, where the action takes a target, „2” under the question its data give, such as „Co zebrać?”; one pick stands open at a time, and „Gotowe z warunkiem”, „Gotowe z czynnością” or a click on the row it stands under folds it."
  await withPage(async (page) => {
    const shown = await mountPanel(
      page,
      programWith(COLD_OR_FIRE_AND_STICK, GATHER_STICK),
    );
    const COLD_ROW = "Temperatura poniżej 36,5 °C";
    const FIRE_ROW = "Czas palenia ogniska poniżej 20 min";
    const STICK_ROW = "Zapas co najmniej 1 szt. · Patyk";
    const opened = () => openRows(page.root).map((row) => row.textContent);
    await press(rowNamed(page.root, COLD_ROW));
    assert.deepEqual(opened(), [COLD_ROW]);
    await press(rowNamed(page.root, FIRE_ROW));
    assert.deepEqual(
      opened(),
      [FIRE_ROW],
      "the other row opens, the first folds",
    );
    assert.equal(
      panelOf(page.root).querySelectorAll(".condition-open").length,
      1,
    );
    await openAction(page);
    assert.deepEqual(
      opened(),
      [],
      "the pick of the action folds the condition's",
    );
    assert.equal(conditionOpen(page.root), null);
    assert.ok(gridOf(page.root, "Czynność"));
    await press(rowNamed(page.root, STICK_ROW));
    assert.equal(
      gridOf(page.root, "Czynność"),
      null,
      "a condition's pick folds the action's",
    );
    assert.equal(gridOf(page.root, "Cel czynności"), null);
    assert.equal(actionRowOf(page.root).getAttribute("aria-pressed"), "false");
    assert.deepEqual(opened(), [STICK_ROW]);

    await press(rowNamed(page.root, STICK_ROW));
    assert.equal(conditionOpen(page.root), null, "a second click folds it");
    assert.deepEqual(opened(), []);
    await press(rowNamed(page.root, COLD_ROW));
    await press(buttonNamed(page.root, "Gotowe z warunkiem"));
    assert.equal(
      conditionOpen(page.root),
      null,
      "„Gotowe z warunkiem” folds it",
    );
    assert.deepEqual(opened(), []);
    await openAction(page);
    await openAction(page);
    assert.equal(
      gridOf(page.root, "Czynność"),
      null,
      "a second click on the action row folds it",
    );
    await openAction(page);
    await press(buttonNamed(page.root, "Gotowe z czynnością"));
    assert.equal(
      gridOf(page.root, "Czynność"),
      null,
      "„Gotowe z czynnością” folds it",
    );
    assert.ok(panelOf(page.root), "the editing stays open");
    assert.equal(shown.closed, 0);
    assert.equal(shown.commits.length, 0, "folding changes no rule");
  });
});

// Breaks: a pick of the value held that moves the pick on to the number or the target, opens another
// pick, closes this one or changes the rule.
test("a pick of the value the rule holds commits nothing and moves to no other field", async () => {
  // decision: D-306 "Each pick changes the rule at once, while a pick of the value already picked changes nothing, Enter or leaving the number field confirms the number, and in the grid of a pick the arrow keys move between the cells, a greyed one included so that its reason can be read, Enter picking and doing nothing on a greyed cell."
  await withPage(async (page) => {
    const shown = await mountPanel(
      page,
      programWith(STICKS_BELOW_8, GATHER_STICK),
    );
    await press(rowsOf(page.root)[0]);
    await press(cellNamed(gridOf(page.root, "Warunek"), "Zapas"));
    await press(cellNamed(gridOf(page.root, "Cel warunku"), "Patyk"));
    assert.equal(
      shown.commits.length,
      0,
      "a pick of the held value commits nothing",
    );
    assert.deepEqual(conditionOf(shown), STICKS_BELOW_8);
    assert.ok(conditionOpen(page.root), "the pick stays open");
    assert.notEqual(
      page.document.activeElement,
      numberIn(conditionOpen(page.root)),
    );
    assert.equal(
      gridOf(page.root, "Czynność"),
      null,
      "no pick of the action opened",
    );

    await openAction(page);
    await press(cellNamed(gridOf(page.root, "Czynność"), "Zbierz"));
    await press(cellNamed(gridOf(page.root, "Cel czynności"), "Patyk"));
    assert.equal(shown.commits.length, 0, "nor does one of the action");
    assert.deepEqual(actionOf(shown), GATHER_STICK);
    assert.ok(gridOf(page.root, "Czynność"), "the pick stays open");
    assert.equal(
      conditionOpen(page.root),
      null,
      "no pick of a condition opened",
    );
  });
});

// Breaks: a number that Enter drops or that moves the pick on, a number left with no Enter that is
// dropped, Escape that closes the editing with the typed number lost.
test("Enter or leaving the field confirms the number, Escape in it confirms it before the editing closes, and none of them moves to another field", async () => {
  // decision: D-306 "Each pick changes the rule at once, while a pick of the value already picked changes nothing, Enter or leaving the number field confirms the number, and in the grid of a pick the arrow keys move between the cells, a greyed one included so that its reason can be read, Enter picking and doing nothing on a greyed cell."
  // decision: D-306 "„Gotowe”, „← Program” and Escape close the editing and bring back the list of the program, as „Usuń regułę” does once it has deleted the rule, and closing confirms a number typed as leaving its field does."
  await withPage(async (page) => {
    const shown = await mountPanel(page, programWith(COLD, GATHER_STICK));
    await press(rowsOf(page.root)[0]);
    const number = () => numberIn(conditionOpen(page.root));
    await inAct(() => number().focus());
    await typeInto(number(), "35");
    assert.equal(shown.commits.length, 0, "a typed number waits");
    await key(number(), "Enter");
    assert.deepEqual(conditionOf(shown), {
      kind: "temperatureBelow",
      value: 35,
    });
    assert.ok(conditionOpen(page.root), "the pick stays open");
    assert.equal(
      gridOf(page.root, "Czynność"),
      null,
      "no pick of the action opened",
    );

    await inAct(() => number().focus());
    await typeInto(number(), "34");
    await inAct(() => number().blur());
    assert.deepEqual(conditionOf(shown), {
      kind: "temperatureBelow",
      value: 34,
    });
    assert.ok(conditionOpen(page.root), "leaving the field changes no pick");

    await inAct(() => number().focus());
    await typeInto(number(), "33");
    await key(number(), "Escape");
    assert.deepEqual(conditionOf(shown), {
      kind: "temperatureBelow",
      value: 33,
    });
    assert.equal(shown.closed, 1, "Escape asks to close");
  });
});

// Breaks: arrows that skip a greyed cell, an Enter on a greyed cell that picks it, a click on it that
// picks it, a keyboard that cannot reach the cell whose reason is read.
test("the arrow keys go over the cells of a grid, a greyed one included, and Enter and a click on a greyed cell do nothing", async () => {
  // decision: D-306 "Each pick changes the rule at once, while a pick of the value already picked changes nothing, Enter or leaving the number field confirms the number, and in the grid of a pick the arrow keys move between the cells, a greyed one included so that its reason can be read, Enter picking and doing nothing on a greyed cell."
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason"
  await withPage(async (page) => {
    const shown = await mountPanel(
      page,
      programWith(ALWAYS, { kind: "walkTo", resource: "stick" }),
      undefined,
      { state: runningGame() },
    );
    await openAction(page);
    const cells = cellsIn(gridOf(page.root, "Cel czynności"));
    const greyed = cells.filter(isGreyed);
    assert.ok(
      greyed.length > 0,
      "precondition: a target the map lacks stands greyed",
    );
    assert.ok(
      cells.length > greyed.length + 1,
      "precondition: cells that may be picked",
    );
    await inAct(() => cells[0].focus());
    for (let at = 1; at < cells.length; at += 1) {
      await key(page.document.activeElement, "ArrowRight");
      assert.equal(
        page.document.activeElement,
        cells[at],
        `ArrowRight reaches cell ${at}`,
      );
    }
    await key(page.document.activeElement, "ArrowLeft");
    assert.equal(page.document.activeElement, cells.at(-2));

    for (const cell of greyed) {
      await inAct(() => cell.focus());
      await key(cell, "Enter");
      await press(cell);
    }
    assert.equal(shown.commits.length, 0, "no greyed cell picks");
    assert.deepEqual(actionOf(shown), { kind: "walkTo", resource: "stick" });

    const free = cells.find(
      (cell) => !isGreyed(cell) && nameOf(cell) !== "Patyk",
    );
    await inAct(() => free.focus());
    await key(free, "Enter");
    assert.equal(
      shown.commits.length,
      1,
      "Enter picks a cell that may be picked",
    );
    assert.equal(actionOf(shown).kind, "walkTo");
    assert.notEqual(actionOf(shown).resource, "stick");
  });
  await withPage(async (page) => {
    await mountPanel(page, programWith(STICKS_BELOW_8, EXPLORE));
    await press(rowsOf(page.root)[0]);
    const cells = cellsIn(gridOf(page.root, "Warunek"));
    await inAct(() => cells[0].focus());
    await key(cells[0], "ArrowRight");
    assert.equal(page.document.activeElement, cells[1]);
    await key(cells[1], "ArrowLeft");
    assert.equal(page.document.activeElement, cells[0]);
  });
});

/** The cells of the second step of `action` in a map run holding `pieces`, each as its name and its note. */
async function targetsOf(page, action, pieces, options = {}) {
  const state = withBackpack(runningGame(), pieces);
  await mountPanel(page, programWith(ALWAYS, action), undefined, {
    state,
    ...options,
  });
  await openAction(page);
  return cellsIn(gridOf(page.root, "Cel czynności"));
}

// Breaks: the note missing at a target the map holds, standing at a greyed one, the note of the
// backpack at a seeking action, the note of the map at an action taking from the backpack, a count
// that is not the backpack's, or a note at „Uderz”, „Napraw”, „Odnów”, „Ucisk” or „Wytwórz”.
test("in a map run the targets of „Idź”, „Zbierz”, „Obchód” and „Wyczuj” that may be picked carry „leży na tej mapie”, a greyed one none", async () => {
  // decision: D-306 "Of the actions that take a target, „Idź”, „Zbierz”, „Obchód”, „Odłup”, „Rozłup” and „Wyczuj” count as seeking theirs on the map"
  for (const action of [
    { kind: "walkTo", resource: "stick" },
    GATHER_STICK,
    { kind: "patrol", resource: "stick" },
    { kind: "sense", resource: "stick" },
  ]) {
    await withPage(async (page) => {
      const cells = await targetsOf(page, action, {});
      assert.ok(
        cells.some((cell) => !isGreyed(cell)),
        action.kind,
      );
      for (const cell of cells)
        assert.equal(
          noteOf(cell),
          isGreyed(cell) ? null : NOTE_ON_MAP,
          `${action.kind}: ${nameOf(cell)}`,
        );
    });
  }
  await withPage(async (page) => {
    const cells = await targetsOf(
      page,
      { kind: "walkTo", resource: "stick" },
      {},
    );
    const stone = cells.find((cell) => nameOf(cell) === "Kamień");
    assert.ok(isGreyed(stone), "precondition: the stone lies on no map of Las");
    assert.equal(reasonOf(stone), "nie ma go na tej mapie");
    assert.equal(noteOf(stone), null);
  });
});

// Breaks: a count of pieces that is not the backpack's, „brak w plecaku” at a target the backpack
// holds, no note at „Załóż”, or a note at „Uderz”, „Napraw”, „Odnów”, „Zaklnij”, „Ucisk” or „Wytwórz”.
test("in a map run the targets of „Wyrzuć”, „Zapal”, „Zasil”, „Zjedz”, „Opatrz” and „Załóż” carry the pieces the backpack holds or „brak w plecaku — reguła poczeka”, and those of „Uderz”, „Napraw”, „Odnów”, „Zaklnij płomykiem”, „Zaklnij żarem”, „Zaklnij szronem”, „Zaklnij ciepłem”, „Ucisk” and „Wytwórz” none", async () => {
  // decision: D-306 "Of the actions that take a target, „Idź”, „Zbierz”, „Obchód”, „Odłup”, „Rozłup” and „Wyczuj” count as seeking theirs on the map and „Wyrzuć”, „Zapal”, „Skrzesaj”, „Zasil”, „Dołóż do pieca”, „Zjedz”, „Opatrz” and „Załóż” as taking theirs from the backpack, while „Uderz”, „Napraw”, „Naostrz”, „Załataj”, „Odnów”, „Zaklnij płomykiem”, „Zaklnij żarem”, „Zaklnij szronem”, „Zaklnij ciepłem”, „Ucisk”, „Wytwórz” and „Przekuj” count as neither."
  const pieces = {
    stick: 3,
    berry: 0,
    driedBerry: 2,
    bandage: 2,
    poultice: 0,
    club: 0,
  };
  for (const [action, expected] of [
    [
      { kind: "drop", item: "stick" },
      [
        ["Patyk", "3 w plecaku"],
        ["Jagoda", NOTE_MISSING],
      ],
    ],
    [{ kind: "lightItem", item: "stick" }, [["Patyk", "3 w plecaku"]]],
    [{ kind: "feedCampfire", item: "stick" }, [["Patyk", "3 w plecaku"]]],
    [
      { kind: "eat", item: "berry" },
      [
        ["Jagoda", NOTE_MISSING],
        ["Suszona jagoda", "2 w plecaku"],
      ],
    ],
    [
      { kind: "tend", item: "bandage" },
      [
        ["Opatrunek", "2 w plecaku"],
        ["Okład z ziół", NOTE_MISSING],
      ],
    ],
    [
      { kind: "equip", item: "stick" },
      [
        ["Patyk", "3 w plecaku"],
        ["Tłuk", NOTE_MISSING],
      ],
    ],
  ]) {
    await withPage(async (page) => {
      await targetsOf(page, action, pieces);
      const cells = () => cellsIn(gridOf(page.root, "Cel czynności"));
      for (const [name, note] of expected) {
        await showKindOf(panelOf(page.root), name);
        const cell = cells().find((each) => bareNameOf(each) === name);
        assert.ok(cell, `${action.kind}: the cell of ${name}`);
        assert.equal(noteOf(cell), note, `${action.kind}: ${name}`);
      }
      await inEveryKind(panelOf(page.root), () => {
        for (const cell of cells())
          if (isGreyed(cell)) assert.equal(noteOf(cell), null, nameOf(cell));
      });
    });
  }
  for (const action of [
    { kind: "strike", item: "stick" },
    { kind: "repair", item: "club" },
    { kind: "renew", item: "club" },
    { kind: "enchantFlame", item: "club" },
    { kind: "enchantEmber", item: "club" },
    { kind: "enchantFrost", item: "club" },
    { kind: "enchantWarmth", item: "fiberTunic" },
    { kind: "pressure", item: "bandage" },
    { kind: "craft", item: "rope" },
  ]) {
    await withPage(async (page) => {
      const cells = await targetsOf(page, action, pieces);
      assert.ok(cells.length > 0, `${action.kind}: targets stand`);
      await inEveryKind(panelOf(page.root), () => {
        for (const cell of cellsIn(gridOf(page.root, "Cel czynności")))
          assert.equal(noteOf(cell), null, `${action.kind}: ${nameOf(cell)}`);
      });
    });
  }
});

// Breaks: a note outside a map run, or one that depends on the switch „Objaśnienia”; the note standing
// above the description, or the description missing where the switch is on.
test("outside a map run no target carries a note, and in a map run the notes stand with the switch „Objaśnienia” on and off, under the description where it stands", async () => {
  // decision: D-306 "In the second step of the pick of an action each target that may be picked stands with a note under its name of what the map run holds of it, whether „Objaśnienia” (D-486) is on or off"
  // decision: D-306 "While the game holds no map run, and at a target of any other action, a target stands with no note, and a target that may not be picked stands greyed with its reason (D-289)."
  await withPage(async (page) => {
    await mountPanel(
      page,
      programWith(ALWAYS, { kind: "drop", item: "stick" }),
    );
    await openAction(page);
    const cells = cellsIn(gridOf(page.root, "Cel czynności"));
    assert.ok(cells.length > 0);
    for (const cell of cells) assert.equal(noteOf(cell), null, nameOf(cell));
  });
  await withPage(async (page) => {
    const descriptions = openDescriptionsSetting(null);
    const cells = await targetsOf(
      page,
      { kind: "drop", item: "stick" },
      { stick: 3 },
      {
        descriptions,
      },
    );
    const stick = cells.find((cell) => bareNameOf(cell) === "Patyk");
    assert.equal(noteOf(stick), "3 w plecaku");
    const description = stick.querySelector(".pick-cell-description");
    assert.ok(description, "the description stands while the switch is on");
    assert.ok(
      description.compareDocumentPosition(
        stick.querySelector(".pick-cell-note"),
      ) & 4,
      "the note stands under the description",
    );
    assert.ok(
      stick
        .querySelector(".pick-cell-name")
        .compareDocumentPosition(description) & 4,
    );
    await inAct(() => descriptions.set(false));
    const off = cellsIn(gridOf(page.root, "Cel czynności")).find(
      (cell) => bareNameOf(cell) === "Patyk",
    );
    assert.equal(off.querySelector(".pick-cell-description"), null);
    assert.equal(
      noteOf(off),
      "3 w plecaku",
      "the note stands with the switch off",
    );
  });
});

// Breaks: a reason that is lost where a cell is greyed in the new pick, a greyed cell with a note, a
// reason of the run on the screen with no run or the other way round.
test("a cell that may not be picked stands greyed with its reason: „robi to rzemieślnik” in a map run of a mage, „wybierzesz w przejściu postaci, która ją kupiła” outside one", async () => {
  // decision: D-289 "The pick of the rule panel holds nothing undiscovered, and what is discovered but may not be picked stands greyed with its reason"
  // „Napraw” is the craftsman's, so the mage's run names the craftsman rather than the branch.
  for (const [state, reason] of [
    [runningGame(), "robi to rzemieślnik"],
    [newKnowingGame(), "wybierzesz w przejściu postaci, która ją kupiła"],
  ]) {
    await withPage(async (page) => {
      await mountPanel(
        page,
        programWith(ALWAYS, { kind: "craft", item: "rope" }),
        undefined,
        { state },
      );
      await openAction(page);
      const repair = cellNamed(gridOf(page.root, "Czynność"), "Napraw");
      assert.ok(repair, "the cell of „Napraw” stands in „Wytwarzanie”");
      assert.equal(isGreyed(repair), true);
      assert.equal(reasonOf(repair), reason);
      assert.equal(noteOf(repair), null);
    });
  }
});

const ALWAYS_EXPLORE = { condition: ALWAYS, action: EXPLORE };

/** The panel of Programy over a game whose program holds „Zawsze → Eksploruj”, wired to the simulation. */
async function wiredPrograms({ root }) {
  const game = {
    state: createCharacter(
      setProgram(
        withEdgeSolved(newKnowingGame()),
        programFromRules(ALWAYS_EXPLORE),
      ).state,
      "Ala",
    ).state,
    panel: null,
  };
  const noop = () => {};
  game.panel = createProgramPanel(
    {
      editCopy: noop,
      editProgram(programId, program) {
        const result = editProgram(game.state, programId, program);
        game.state = result.state;
        game.panel.update(game.state, result.events);
      },
      createProgram: noop,
      renameProgram: noop,
      deleteProgram: noop,
      saveCopy: noop,
      saveCopyAsNew: noop,
      discardCopy: noop,
      switchProgram: noop,
    },
    "programs",
  );
  game.root = game.panel.element;
  root.append(game.panel.element);
  await inAct(() => game.panel.update(game.state, []));
  return game;
}

/** Clicks inside act, as a browser clicks it. */
const click = (target) => inAct(() => target.click());

// Breaks: „+ reguła” that opens the editing with no pick open, with the pick of the action open, or
// that leaves the list in sight.
test("„+ reguła” opens the editing of the new rule with the pick of its condition open, „Zawsze” standing there", async () => {
  // decision: D-124 "„+ reguła” adds a program rule at the end of its rule group and opens the editing of the rule (D-288) with the pick of its condition open"
  await withPage(async (page) => {
    const game = await wiredPrograms(page);
    await click(
      [...game.root.querySelectorAll("button")].find(
        (button) => button.textContent === "+ reguła",
      ),
    );
    assert.equal(game.state.programs[0].program.groups[0].rules.length, 2);
    assert.ok(
      game.root.querySelector(".rule-panel"),
      "the editing of the new rule opened",
    );
    const open = conditionOpen(game.root);
    assert.ok(open, "the pick of its condition stands open");
    assert.equal(
      open.previousElementSibling.textContent,
      "Zawsze",
      "right under the row „Zawsze”",
    );
    const cell = cellsIn(open).find(
      (each) => each.getAttribute("aria-pressed") === "true",
    );
    assert.equal(nameOf(cell), "Zawsze");
    assert.equal(
      actionRowOf(game.root).getAttribute("aria-pressed"),
      "false",
      "the pick of the action stays folded",
    );
  });
});

// Breaks: a click on the row of a rule that opens its editing with a pick open.
test("a click on the row of a rule opens its editing with no pick open", async () => {
  // decision: D-306 "A click with no movement anywhere on a program rule's row, on its text and on its empty strip alike, opens the editing of the rule (D-288) with no pick open and moves no rule."
  await withPage(async (page) => {
    const game = await wiredPrograms(page);
    await click(game.root.querySelector('[data-rule="1"] .rule-condition'));
    assert.ok(game.root.querySelector(".rule-panel"), "the editing opened");
    assert.equal(conditionOpen(game.root), null, "with no pick open");
    assert.equal(gridOf(game.root, "Czynność"), null);
  });
});

const journeysOpened = () => ({
  ...newKnowingGame(),
  solvedMaps: ["forestDeep"],
});

test("a pick of a land writes it into the condition „Jestem w” of the rule", async () => {
  // decision: D-306 "Each pick changes the rule at once"
  await withPage(async (page) => {
    const shown = await mountPanel(
      page,
      programWith({ kind: "inLand", land: "forest" }, EXPLORE),
      undefined,
      { state: journeysOpened() },
    );
    await press(rowsOf(page.root)[0]);
    await press(cellNamed(conditionOpen(page.root), "Pustkowie"));
    assert.deepEqual(conditionOf(shown), {
      kind: "inLand",
      land: "wasteland",
    });
  });
});

test("a pick of a direction of „Wędruj” changes the rule, and the field of the action reads it", async () => {
  // decision: D-443 "A rule with „Wędruj” names no thing and says where it goes"
  // decision: D-443 "The rule, the chronicle and „Teraz” write the first as „Wędruj” alone and the second as „Wędruj — dalej od obozu”."
  await withPage(async (page) => {
    const shown = await mountPanel(
      page,
      programWith(ALWAYS, { kind: "wander" }),
      undefined,
      { state: journeysOpened() },
    );
    const field = () => actionRowOf(page.root).textContent;
    await openAction(page);
    await press(cellNamed(panelOf(page.root), "Dalej od obozu"));
    assert.deepEqual(actionOf(shown), { kind: "wander", away: true });
    assert.match(field(), /Wędruj — dalej od obozu/);
    await press(cellNamed(panelOf(page.root), "Gdziekolwiek"));
    assert.deepEqual(actionOf(shown), { kind: "wander" });
    assert.doesNotMatch(field(), /dalej od obozu/);
  });
});
