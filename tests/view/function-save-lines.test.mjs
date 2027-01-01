// What a save says of the functions (D-164, D-172, D-1145) beside the save buttons of a map run and in the
// question of „Zakończ”, and what the window „Zacznij od nowa” (D-1150) and the card and the bar of the page
// of a map (D-1020) say of them, on jsdom through tests/view/page-document.mjs (D-264). The game states are
// made by real simulation calls; the colours and the layout are the browser walk's (D-88).
import { assert, inAct, withPage } from "./page-document.mjs";
import { mountPage, propsOf } from "./map-page-setup.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import {
  editFunction,
  editFunctionInCopy,
  makeFunctionInCopy,
} from "../../dist/browser/sim/function-acts.js";
import {
  deleteProgram,
  saveCopyIntoProgram,
} from "../../dist/browser/sim/programs.js";
import { EndQuestion } from "../../dist/browser/view/end-question.js";
import { functionSaveLines } from "../../dist/browser/view/function-save-lines.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";
import { START_ANEW_FIELDS } from "../../dist/browser/view/start-anew-lines.js";
import { withLaidMap } from "../sim/laid-map.mjs";
import {
  ALWAYS,
  EXPLORE,
  WANDER,
  functionOf,
  gameWith,
  programOf,
  rule,
  saved,
  thing,
  thingVariable,
  withVariables,
} from "../sim/function-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const use = (id) => ({ use: id });
const GATHER = functionOf(5, "Zdobądź", [rule(1, ALWAYS, EXPLORE)]);
const CHANGED = { rules: [rule(1, ALWAYS, WANDER)], nextRuleId: 2 };
const TWICE = {
  rules: [rule(1, ALWAYS, WANDER), rule(2, ALWAYS, WANDER)],
  nextRuleId: 3,
};

/** Ala in a map run with program 1 „A”, which uses GATHER, as the programs of `others` do. */
function sent(...others) {
  const state = gameWith(
    [
      saved(1, "A", programOf([rule(1, ALWAYS, use(5))])),
      ...others.map((name, at) =>
        saved(2 + at, name, programOf([rule(1, ALWAYS, use(5))])),
      ),
    ],
    [GATHER],
  );
  return send(state, { mapId: "forest", characterId: 1 }, 1760000000000).state;
}

const changedInRun = (state, content = CHANGED) =>
  editFunctionInCopy(state, 5, content).state;
const changedOnList = (state, content = TWICE) =>
  editFunction(state, 5, content).state;
/** The copy's program with the use replaced by a rule of its own. */
const withoutUse = (state) =>
  setProgram(state, {
    ...state.run.copy.program,
    groups: programOf([rule(1, ALWAYS, EXPLORE)]).groups,
  }).state;

const texts = (state) => functionSaveLines(state).map(({ text }) => text);
const warnings = (state) =>
  functionSaveLines(state).map(({ warning }) => warning);

test("a change of a function says which other programs the save changes, and nothing where there are none", () => {
  assert.deepEqual(texts(sent("B")), [], "nothing changed yet");
  assert.deepEqual(texts(changedInRun(sent())), []);
  assert.deepEqual(texts(changedInRun(sent("B"))), [
    "Zapis w programie zmieni też program B.",
  ]);
  assert.deepEqual(texts(changedInRun(sent("B", "C"))), [
    "Zapis w programie zmieni też programy: B, C.",
  ]);
  assert.deepEqual(warnings(changedInRun(sent("B"))), [false]);
});

test("a fix of a function the program no longer uses is said to be lost, and no other program to change", () => {
  const state = withoutUse(changedInRun(sent("B")));
  assert.deepEqual(texts(state), [
    "Poprawka funkcji Zdobądź przepadnie przy zapisie: program już jej nie używa.",
  ]);
  assert.deepEqual(warnings(state), [true]);
});

test("a function made in the map run and no longer used is said to be lost as a whole", () => {
  const plain = gameWith([
    saved(1, "A", programOf([rule(1, ALWAYS, EXPLORE)])),
  ]);
  const run = send(plain, { mapId: "forest", characterId: 1 }, 0).state;
  const made = makeFunctionInCopy(run, 1);
  assert.deepEqual(texts(withoutUse(made.state)), [
    "Funkcja Grupa przepadnie przy zapisie: program jej nie używa.",
  ]);
});

test("a function changed outside the map run is named, with the promise to replace only where the run changed it too", () => {
  const outside = changedOnList(sent());
  assert.deepEqual(texts(outside), [
    "Zapisana funkcja Zdobądź ma zmiany, których nie ma w tym przejściu.",
  ]);
  assert.deepEqual(warnings(outside), [true]);
  assert.deepEqual(texts(changedOnList(changedInRun(sent()))), [
    "Zapisana funkcja Zdobądź ma zmiany, których nie ma w tym przejściu — zapis w programie je zastąpi.",
  ]);
});

// Catches lines that speak of „Zapisz w programie” where the program is gone and no such button stands.
test("with the program deleted no line speaks of a save into it", () => {
  const state = changedOnList(changedInRun(sent("B")));
  assert.deepEqual(texts(deleteProgram(state, 1).state), []);
  assert.deepEqual(texts(deleteProgram(withoutUse(state), 1).state), [
    "Poprawka funkcji Zdobądź przepadnie przy zapisie: program już jej nie używa.",
  ]);
});

const linesOf = (root, selector) =>
  [...root.querySelectorAll(selector)].map((each) => each.textContent);

test("the lines stand beside the save buttons of the panel", async () =>
  withPage(async ({ root }) => {
    const state = changedInRun(sent("B"));
    const refused = () => {
      throw new Error("the case calls no control");
    };
    const panel = createProgramPanel(
      {
        editCopy: refused,
        editProgram: refused,
        createProgram: refused,
        renameProgram: refused,
        deleteProgram: refused,
        saveCopy: refused,
        saveCopyAsNew: refused,
        discardCopy: refused,
        switchProgram: refused,
      },
      "run",
    );
    root.append(panel.element);
    await inAct(() => panel.update(state, []));
    assert.deepEqual(linesOf(root, ".copy-save p"), [
      "Zapis w programie zmieni też program B.",
    ]);
  }));

test("the lines stand in the question of „Zakończ”", async () =>
  withPage(async ({ root, document }) => {
    const host = document.createElement("div");
    root.append(host);
    const drawn = createRoot(host);
    await inAct(() =>
      drawn.render(
        createElement(EndQuestion, {
          state: changedOnList(changedInRun(sent("B"))),
          controls: {},
        }),
      ),
    );
    assert.deepEqual(linesOf(host, ".end-question p").slice(1), [
      "Zapis w programie zmieni też program B.",
      "Zapisana funkcja Zdobądź ma zmiany, których nie ma w tym przejściu — zapis w programie je zastąpi.",
    ]);
    await inAct(() => drawn.unmount());
  }));

test("the window „Zacznij od nowa” says that „Programy” takes the functions and the run keeps its copies", () => {
  // decision: D-1150 "„Programy” of „Zacznij od nowa” (D-402) removes the functions with the programs, the window says so, and the map run and the earning loops go on with their copies"
  assert.equal(
    START_ANEW_FIELDS.find(({ key }) => key === "programs").explanation,
    "Zostaje jeden pusty program na start, a funkcje znikają razem z programami. Trwająca wyprawa, podróż i pętle idą dalej ze swoją kopią programu i funkcji.",
  );
});

// Catches a card and a bar that read the program as written, where a use of a function is one rule that asks
// nothing of the character.
test("the card and the bar count and name the rules of a function the character will not carry out", async () => {
  // decision: D-1141 "Whatever the game reads from the program rules of a program, it reads from the rules of the functions the program uses too, such as a judging, the sentences of the card that sends a character on the rules it will not carry out and the things an earning loop waits for."
  const kit = functionOf(5, "Zestaw", [
    rule(1, ALWAYS, { kind: "spark" }),
    rule(2, ALWAYS, EXPLORE),
  ]);
  await withLaidMap("forest", { keepsOut: ["stone"] }, () =>
    withPage(async (page) => {
      const state = createCharacter(
        withEdgeSolved(newKnowingGame()),
        "Ala",
        "craftsman",
      ).state;
      const [first] = state.programs;
      await mountPage(page, {
        ...propsOf("forest"),
        state: {
          ...state,
          programs: [
            { ...first, program: programOf([rule(1, ALWAYS, use(5))]) },
          ],
          functions: [kit],
          nextFunctionId: 6,
        },
      });
      assert.deepEqual(linesOf(page.root, ".send-card-unusable p"), [
        "Ala nie wykona 1 z 2 reguł tego programu:",
      ]);
      assert.deepEqual(linesOf(page.root, ".send-card-unusable li"), [
        "Iskra — robi to mag",
      ]);
      assert.deepEqual(linesOf(page.root, ".maps-phone-bar-unusable"), [
        "nie wykona 1 z 2 reguł",
      ]);
    }),
  );
});

test("a save says where a rule of the changed function will not work in another program", () => {
  // decision: D-1202 "A change of a function that brings this about goes through, and the sentence that names the uses of the function points to each such use (D-1148)."
  // decision: D-1148 "In a map run the sentence beside „Zapisz w programie” that names the other programs a save changes says the same of them."
  const eaten = withVariables(
    functionOf(5, "Zjedz", [rule(1, ALWAYS, EXPLORE)]),
    thingVariable(1, "stick"),
  );
  const uses = { use: 5, values: { 1: "stick" } };
  const start = send(
    gameWith(
      [
        saved(1, "A", programOf([rule(1, ALWAYS, uses)])),
        saved(2, "B", programOf([rule(1, ALWAYS, uses)])),
      ],
      [eaten],
    ),
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
  const state = changedInRun(start, {
    rules: [rule(1, ALWAYS, thing(1, { kind: "eat", item: "berry" }))],
    nextRuleId: 2,
  });
  assert.deepEqual(texts(state), [
    "Zapis w programie zmieni też program B.",
    "Nie zadziała: reguła 1 w programie B (reguła 1.1) — patyk tu nie pasuje.",
  ]);
  assert.deepEqual(warnings(state), [false, true]);
});

// Catches a sentence that narrows the values by the map of the run, which the save does not.
test("a save foretells the values it writes, also where the map lacks the thing", () => {
  // decision: D-1204 "At a change of its function a use keeps the value of a variable of the same number, kind, kind of condition and initial value, and in every other variable it begins as a new use does (D-1201), except that a save from a map run passes by no thing for the map."
  const plain = saved(2, "B", programOf([rule(1, ALWAYS, use(5))]));
  const start = send(
    gameWith(
      [saved(1, "A", programOf([rule(1, ALWAYS, use(5))])), plain],
      [GATHER],
    ),
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
  // Of the things that can be both gathered and eaten the player knows the mushroom, which the forest lacks.
  const known = {
    ...start,
    understanding: { ...start.understanding, items: ["stick", "mushroom"] },
  };
  const state = editFunctionInCopy(known, 5, {
    rules: [
      rule(1, ALWAYS, thing(1, { kind: "gather", resource: "berry" })),
      rule(2, ALWAYS, thing(1, { kind: "eat", item: "berry" })),
    ],
    nextRuleId: 3,
    variables: [thingVariable(1, "stick")],
    nextVariableId: 2,
  }).state;
  assert.deepEqual(texts(state), ["Zapis w programie zmieni też program B."]);
  const kept = saveCopyIntoProgram(state).state;
  assert.deepEqual(kept.programs[1].program.groups[0].rules[0].action.values, {
    1: "mushroom",
  });
});
