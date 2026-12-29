// What „Restart” says and does while the program of the map run's copy holds „Czekaj na komplet” and the
// chest is short of its whole set, in the header of the map run, its menu „⋯” of the phone and the window
// of its end (D-179), on jsdom through tests/view/page-document.mjs (D-264). What the set is and what is
// missing of it is the simulation's; where the lines lie in a real window is the browser check's (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import {
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import { EndWindow } from "../../dist/browser/view/end-window.js";
import { RunHeader } from "../../dist/browser/view/run-header.js";
import { createRunScreen } from "../../dist/browser/view/run-screen.js";
import { programFromRules } from "../sim/program-fixture.mjs";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

const SET = { flint: 1, berry: 6 };
const MISSING = "Brakuje do kompletu: krzesiwo 1, jagoda 6.";

/** A game with a map run of Ala whose program waits for the things of `take`, which the send took. */
function sent(take = SET) {
  const rules = programFromRules({
    condition: { kind: "always" },
    action: { kind: "explore" },
  });
  const program = setProgram(withEdgeSolved(newKnowingGame()), {
    ...rules,
    tripPlan: {
      take: Object.entries(take).map(([item, count]) => ({ item, count })),
      bring: [],
      waitForAll: true,
    },
  }).state;
  const made = createCharacter(program, "Ala").state;
  const state = send(
    holding(made, take),
    { mapId: "forest", characterId: 1 },
    1760000000000,
  ).state;
  assert.ok(state.run, "precondition: the map run started");
  return state;
}

/** The same game with the chest holding `pieces`. */
function holding(state, pieces) {
  return { ...state, team: { ...state.team, chest: { pieces } } };
}

/** The same game with the trip plan of the map run's copy holding the fields given. */
function withCopyPlan(state, fields) {
  const { copy } = state.run;
  const program = {
    ...copy.program,
    tripPlan: { ...copy.program.tripPlan, ...fields },
  };
  return { ...state, run: { ...state.run, copy: { ...copy, program } } };
}

/** The same game with its map run ended in a completion. */
function completed(state) {
  return {
    ...state,
    run: { ...state.run, minute: 480, completion: { minute: 480 } },
  };
}

const CONTROLS = {
  togglePause() {},
  setPace() {},
  restart() {},
  end() {},
  openWindow() {},
  close() {},
  openMap() {},
};

/** Draws `component` in a root of its own; `show(state)` draws it anew from another state. */
async function draw(document, component, state, props = {}) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  const show = (next) =>
    inAct(() =>
      root.render(
        createElement(component, {
          state: next,
          controls: CONTROLS,
          windowOpen: false,
          lastMinutes: [],
          ...props,
        }),
      ),
    );
  await show(state);
  return { container, show };
}

const buttonNamed = (container, name) =>
  [...container.querySelectorAll("button")].find(
    (button) => button.textContent === name,
  );

/** „Restart” and the element that describes it, or null. */
function restartOf(container) {
  const button = buttonNamed(container, "Restart");
  const id = button.getAttribute("aria-describedby");
  const described =
    id === null ? null : button.ownerDocument.getElementById(id);
  return { button, described };
}

/** „Restart” off, described by `sentence`, which stands right after it. */
function assertOff(container, sentence = MISSING) {
  const { button, described } = restartOf(container);
  assert.equal(button.disabled, true);
  assert.equal(described?.textContent, sentence);
  assert.equal(button.nextElementSibling === described, true);
}

function assertOpen(container) {
  const { button, described } = restartOf(container);
  assert.equal(button.disabled, false);
  assert.equal(described, null);
  assert.doesNotMatch(container.textContent, /Brakuje do kompletu/);
}

// Catches „Restart” left on while the things the send took are not back, and held off once they are.
test("„Restart” of the header is off with its sentence, and works once the thing is in the chest", async () => {
  await withPage(async ({ document }) => {
    const state = sent();
    const { container, show } = await draw(document, RunHeader, state);
    assertOff(container);
    await show(holding(state, { flint: 1, berry: 2 }));
    assertOff(container, "Brakuje do kompletu: jagoda 4.");
    await show(holding(state, SET));
    assertOpen(container);
  });
});

test("„Restart” of the window of the end is off with its sentence, and works once the things are in the chest", async () => {
  await withPage(async ({ document }) => {
    const state = completed(sent());
    const { container, show } = await draw(document, EndWindow, state);
    assertOff(container);
    await show(holding(state, SET));
    assertOpen(container);
  });
});

test("in the menu „⋯” of the phone „Restart” is off and the sentence is the line right after it", async () => {
  await withPage(async ({ document }) => {
    const state = sent();
    const { container, show } = await draw(document, RunHeader, state, {
      phone: true,
    });
    await press(container.querySelector(".more-menu > button"));
    assertOff(container);
    await show(holding(state, SET));
    assertOpen(container);
  });
});

// Catches the switch or the list read from the saved program in place of the copy's.
test("without the switch in the copy „Restart” works whatever the chest holds, and a change of the copy's list counts at once", async () => {
  await withPage(async ({ document }) => {
    const state = sent();
    const { container, show } = await draw(document, RunHeader, state);
    await show(withCopyPlan(state, { waitForAll: undefined }));
    assertOpen(container);
    await show(withCopyPlan(state, { take: [{ item: "flint", count: 2 }] }));
    assertOff(container, "Brakuje do kompletu: krzesiwo 2.");
  });
});

// Catches the backpack measured by the gear of the map run's character, which the restart does not
// take: after the end the character starts anew with the gear it wears at the camp.
test("after the end the set is cut to the backpack of the gear the character wears at the camp", async () => {
  await withPage(async ({ document }) => {
    const state = holding(completed(sent({ berry: 18 })), { berry: 15 });
    const { container, show } = await draw(document, EndWindow, state);
    assertOpen(container);
    const [ala] = state.team.characters;
    await show({
      ...state,
      team: {
        ...state.team,
        characters: [{ ...ala, gear: { ...ala.gear, back: "hideCarrier" } }],
      },
    });
    assertOff(container, "Brakuje do kompletu: jagoda 3.");
  });
});

// Catches the focus falling to the page where the button that holds it goes off.
test("the focus of a „Restart” that goes off passes to „Pauza”, and from the open menu to „⋯”", async () => {
  await withPage(async ({ document }) => {
    const state = sent();
    const full = holding(state, SET);
    const header = await draw(document, RunHeader, full);
    buttonNamed(header.container, "Restart").focus();
    await header.show(state);
    assert.equal(
      document.activeElement === header.container.querySelector("button.main"),
      true,
    );

    const menu = await draw(document, RunHeader, full, { phone: true });
    const more = menu.container.querySelector(".more-menu > button");
    await press(more);
    buttonNamed(menu.container, "Restart").focus();
    await menu.show(state);
    assert.equal(document.activeElement === more, true);
  });
});

test("the focus of a „Restart” of the window that goes off stays in the window", async () => {
  await withPage(async ({ document }) => {
    const state = completed(sent());
    const { container, show } = await draw(
      document,
      EndWindow,
      holding(state, SET),
    );
    buttonNamed(container, "Restart").focus();
    await show(state);
    assert.equal(
      document.activeElement === container.querySelector(".end-window"),
      true,
    );
  });
});

// The screen gives the focus back to „Restart” after the window's one; the run it started took the set.
test("the focus the screen gives a „Restart” that stands off goes to „Pauza”", async () => {
  await withPage(async ({ document }) => {
    const state = sent();
    const panel = {
      element: document.createElement("div"),
      update() {},
      scrollToRule() {},
    };
    let screen;
    await inAct(() => {
      screen = createRunScreen(panel, CONTROLS, createChronicle(state));
      document.body.append(screen.element);
      screen.update(state, state.run, []);
    });
    screen.focusHeaderButton("Restart");
    assert.equal(
      document.activeElement === screen.element.querySelector("button.main"),
      true,
    );
    await inAct(() => screen.dispose());
  });
});

test("the sentence of what is missing stands in text-secondary in the header, the window and the menu", () => {
  const styles = gameStylesheetText();
  for (const name of ["restart-missing", "more-menu-reason"])
    assert.match(
      styles,
      new RegExp(
        `\\.${name}\\b[^{}]*\\{[^}]*color:\\s*var\\(--text-secondary\\)`,
      ),
      name,
    );
});
