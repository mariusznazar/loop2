// The program panel of a journey (D-164, D-171, D-172, D-302, D-1144) on jsdom through
// tests/view/page-document.mjs: the panel draws the state a journey is shown in (`outing.ts`), and each
// edit goes back through `inJourney`, as a control of the screen of a journey does. The sentences of
// Programy stand on the whole game state, which holds the journey beside the map run.
import { assert, inAct, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { send, setProgram } from "../../dist/browser/sim/game.js";
import {
  editFunction,
  editFunctionInCopy,
} from "../../dist/browser/sim/function-acts.js";
import {
  advanceJourney,
  endJourney,
  restartJourney,
} from "../../dist/browser/sim/journey.js";
import { inJourney, journeyShown } from "../../dist/browser/sim/outing.js";
import { editProgram } from "../../dist/browser/sim/programs.js";
import { EndQuestion } from "../../dist/browser/view/end-question.js";
import {
  createFolding,
  createProgramPanel,
} from "../../dist/browser/view/program-panel.js";
import {
  ALWAYS,
  EXPLORE,
  WANDER,
  functionOf,
  gameWith,
  programOf,
  rule,
  saved,
} from "../sim/function-fixture.mjs";
import { setOff, T, withJourney } from "../sim/journey-fixture.mjs";

const use = { use: 5 };
const GATHER = functionOf(5, "Zdobądź", [rule(1, ALWAYS, EXPLORE)]);
const PLAIN = programOf([rule(1, ALWAYS, EXPLORE)]);
const OTHER = programOf([rule(1, ALWAYS, WANDER)]);
const USES = programOf([rule(1, ALWAYS, use)]);

const NO_STREAK = "Zmiana zeruje passę tego przejścia.";

/** Ala at the camp, every map solved, with program 1 „A” of `program` and the function „Zdobądź”. */
function atCamp(program = PLAIN) {
  const state = gameWith([saved(1, "A", program)], [GATHER]);
  return { ...state, solvedMaps: ["forestEdge", "forest", "forestDeep"] };
}

const away = (program) => setOff(atCamp(program));
const sent = (state) =>
  send(state, { mapId: "forest", characterId: 1 }, T).state;

const buttonNamed = (root, text) =>
  [...root.querySelectorAll("button")].find(
    (button) => button.textContent === text,
  );
const linesOf = (root, selector) =>
  [...root.querySelectorAll(selector)].map((each) => each.textContent);
const click = (target) => {
  assert.ok(target, "what the case clicks stands");
  return inAct(() => target.click());
};

/** The panel of the screen of a journey, with the events of the start handed to its first update. */
async function journeyPanel(root, state, folding = createFolding()) {
  const game = { state, folding };
  const take = (result) => {
    game.state = result.state;
    game.panel.update(journeyShown(game.state), result.events);
  };
  game.take = (result) => inAct(() => take(result));
  game.panel = createProgramPanel(
    {
      editCopy: (program) =>
        take(inJourney(game.state, (shown) => setProgram(shown, program))),
    },
    "run",
    folding,
  );
  root.append(game.panel.element);
  game.root = game.panel.element;
  await inAct(() => game.panel.update(journeyShown(state), []));
  return game;
}

/** The state whose journey's copy differs from program 1, which changed on Programy too. */
function changedBoth() {
  const edited = inJourney(away(), (shown) => setProgram(shown, OTHER)).state;
  return editProgram(edited, 1, programOf([rule(1, ALWAYS, use)])).state;
}

// decision: D-172 "In a journey these lines say „w tej podróży” where on a map run they say „w tym przejściu”."
test("the panel shows the copy of a journey with its counts, unsaved changes and what it lacks", () =>
  withPage(async ({ root }) => {
    // A „Wędruj” above covers the second rule, which gets its mark in a journey as on a map.
    const covered = programOf([
      rule(1, ALWAYS, WANDER),
      rule(2, ALWAYS, EXPLORE),
    ]);
    // Minutes enough for the mark to show.
    const passed = advanceJourney(away(covered), 30).state;
    const game = await journeyPanel(root, passed);
    assert.equal(game.root.querySelector(".copy-heading").textContent, "A");
    const row = (id) => game.root.querySelector(`[data-rule="${id}"]`);
    assert.match(row(1).textContent, /Wykonano [1-9]\d*×/);
    assert.ok(buttonNamed(row(2), "!"), "the covered rule bears its mark");
    assert.deepEqual(linesOf(game.root, ".copy-line"), []);

    await game.take({ state: changedBoth(), events: [] });
    assert.deepEqual(linesOf(game.root, ".copy-line"), [
      "Niezapisane zmiany.",
      "Zapisany program A ma zmiany, których nie ma w tej podróży — zapis w programie je zastąpi.",
    ]);
  }));

// decision: D-172 "In a journey these lines say „w tej podróży” where on a map run they say „w tym przejściu”."
test("the question of „Zakończ” in a journey names the journey", () =>
  withPage(async ({ root }) => {
    const host = createRoot(root);
    await inAct(() =>
      host.render(
        createElement(EndQuestion, {
          state: journeyShown(changedBoth()),
          controls: {},
        }),
      ),
    );
    assert.equal(
      root.querySelector(".end-question-note").textContent,
      "Zapisany program A ma zmiany, których nie ma w tej podróży — zapis w programie je zastąpi.",
    );
    await inAct(() => host.unmount());
  }));

// decision: D-172 "In a journey these lines say „w tej podróży” where on a map run they say „w tym przejściu”."
test("a line of a function changed outside names the journey", () =>
  withPage(async ({ root }) => {
    const changed = editFunction(away(USES), 5, {
      rules: [rule(1, ALWAYS, WANDER)],
      nextRuleId: 2,
    }).state;
    const game = await journeyPanel(root, changed);
    assert.ok(
      linesOf(game.root, ".copy-line").includes(
        "Zapisana funkcja Zdobądź ma zmiany, których nie ma w tej podróży.",
      ),
    );
    const both = inJourney(changed, (shown) =>
      editFunctionInCopy(shown, 5, {
        rules: [rule(1, ALWAYS, EXPLORE), rule(2, ALWAYS, WANDER)],
        nextRuleId: 3,
      }),
    ).state;
    await game.take({ state: both, events: [] });
    assert.ok(
      linesOf(game.root, ".copy-line").includes(
        "Zapisana funkcja Zdobądź ma zmiany, których nie ma w tej podróży — zapis w programie je zastąpi.",
      ),
    );
  }));

// Catches the note of the streak carried over to a journey, which has none; the map run keeps it.
test("the editing of a rule of a journey says nothing of a streak", () =>
  withPage(async ({ root }) => {
    const game = await journeyPanel(root, away());
    await click(game.root.querySelector('[data-rule="1"] .rule-condition'));
    assert.ok(game.root.querySelector(".rule-panel"), "the editing stands");
    assert.ok(!game.root.textContent.includes(NO_STREAK));

    const onMap = createProgramPanel({}, "run");
    root.append(onMap.element);
    await inAct(() => onMap.update(sent(atCamp()), []));
    await click(onMap.element.querySelector('[data-rule="1"] .rule-condition'));
    assert.ok(onMap.element.textContent.includes(NO_STREAK));
  }));

// Catches a start of a journey that keeps the folds of the journey before, or takes those of the map
// run's copy, and a restart that drops the folds of the copy it carries on.
test("a start of a journey begins its own copy, and a restart carries it on", () =>
  withPage(async ({ root }) => {
    const folding = createFolding();
    folding.set("copy", [1]);
    const game = await journeyPanel(root, away(), folding);
    const collapser = () =>
      game.root.querySelector('[data-group="1"] button[aria-expanded]');
    assert.equal(collapser().getAttribute("aria-expanded"), "true");
    await click(collapser());
    assert.equal(collapser().getAttribute("aria-expanded"), "false");

    await game.take(restartJourney(game.state, T + 1000));
    assert.equal(collapser().getAttribute("aria-expanded"), "false");

    const ended = endJourney(game.state).state;
    const again = setOff(ended, T + 2000);
    await inAct(() =>
      game.panel.update(journeyShown(again), [
        { kind: "journeyStarted", seed: 1 },
      ]),
    );
    assert.equal(collapser().getAttribute("aria-expanded"), "true");
    assert.deepEqual(folding.snapshot().get("copy"), [1]);
  }));

test("a start of a journey shows its copy in place of another saved program shown", () =>
  withPage(async ({ root }) => {
    const base = atCamp();
    const camped = {
      ...base,
      programs: [...base.programs, saved(2, "B", OTHER)],
    };
    const game = await journeyPanel(root, setOff(camped));
    const list = () => game.root.querySelector("select");
    await inAct(() => game.panel.update(camped, []));
    await inAct(() => game.panel.showProgram(2));
    assert.equal(list().value, "2");
    await inAct(() =>
      game.panel.update(journeyShown(setOff(camped)), [
        { kind: "journeyStarted", seed: 1 },
      ]),
    );
    assert.equal(list().value, "copy");
  }));

/** The panel of Programy over the whole game state, with the acts of a function. */
async function programsPanel(root, state) {
  const panel = createProgramPanel({}, "programs", createFolding(), null, {});
  root.append(panel.element);
  await inAct(() => panel.update(state, []));
  return panel;
}

const OF_MAP = "Zmiany tutaj nie dotykają przejścia na mapie Las.";
const OF_JOURNEY = "Zmiany tutaj nie dotykają podróży.";

// decision: D-166 "While the game state holds a journey, „Zmiany tutaj nie dotykają podróży.” stands above the editor of a map program, under the sentence of a map run where both stand."
test("Programy says that a change touches neither the map run nor the journey, each on its own", () =>
  withPage(async ({ root }) => {
    const camp = saved(2, "Obóz", programOf([]), "camp");
    const base = atCamp();
    const both = {
      ...base,
      programs: [...base.programs, camp],
      team: {
        ...base.team,
        characters: [
          ...base.team.characters,
          { ...base.team.characters[0], id: 2, name: "Ola" },
        ],
      },
    };
    const journey = setOff(both, T, 2);
    const cases = [
      [both, []],
      [sent(both), [OF_MAP]],
      [journey, [OF_JOURNEY]],
      [sent(journey), [OF_MAP, OF_JOURNEY]],
    ];
    const panel = await programsPanel(root, both);
    for (const [state, notes] of cases) {
      await inAct(() => panel.update(state, []));
      assert.deepEqual(linesOf(panel.element, ".program-run-note"), notes);
      await inAct(() => panel.showFunction(5));
      assert.deepEqual(linesOf(panel.element, ".program-run-note"), notes);
      await inAct(() => panel.showProgram(2));
      assert.deepEqual(linesOf(panel.element, ".program-run-note"), []);
      await inAct(() => panel.showProgram(1));
    }
  }));

// decision: D-1144 "A journey holds a function as a map run does: one going on through its copy, counted among the programs, and one that ended until „Zakończ”"
test("a function an ended journey alone holds is refused in the words of the journey", () =>
  withPage(async ({ root }) => {
    const state = withJourney(away(USES), {
      death: { minute: 1 },
    });
    const panel = await programsPanel(root, {
      ...state,
      programs: [saved(1, "A", programOf([]))],
    });
    await inAct(() => panel.showFunction(5));
    assert.equal(buttonNamed(panel.element, "Usuń").disabled, true);
    assert.equal(
      panel.element.querySelector(".function-refusal").textContent,
      "Nie usuniesz: używa jej zakończona podróż. Zrób „Zakończ”.",
    );
  }));
