// The program panel of a test of the functions (function-make.test.mjs, function-editing.test.mjs) over
// the acts the game gives both program panels, so each button changes the game state as in the game.
import { inAct } from "./page-document.mjs";
import { createProgramPanelActs } from "../../dist/browser/view/program-panel-acts.js";
import { createProgramPanel } from "../../dist/browser/view/program-panel.js";

/**
 * The panel of `mode` over `start`, with the acts the game gives both panels; `panel.showFunction` opens a
 * function on its own, whose own name and deletion act on nothing.
 */
export async function wired({ root }, start, mode) {
  const held = { state: start };
  const store = {
    get: () => held.state,
    act: (body) =>
      body((result) => {
        held.state = result.state;
        held.panel.update(held.state, result.events);
      }),
    hints: { report() {} },
  };
  held.panel = createProgramPanel(
    createProgramPanelActs(store, {
      on: () => false,
      set() {},
      subscribe: () => () => {},
    }),
    mode,
    undefined,
    null,
    { rename() {}, remove() {} },
  );
  held.root = held.panel.element;
  root.append(held.root);
  await inAct(() => held.panel.update(held.state, []));
  return held;
}

/** The button of `scope` that reads `text`. */
export const button = (scope, text) =>
  [...scope.querySelectorAll("button")].find(
    (each) => each.textContent === text,
  );
