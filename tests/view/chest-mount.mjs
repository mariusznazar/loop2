// The screen Siedziba on the tab „Skrzynka”, built by its entry of the registry over a store that
// stands for the game's: its `act` first passes the time and then runs the act (D-409).
import { inAct, press } from "./page-document.mjs";
import { createHeadquartersEntry } from "../../dist/browser/view/headquarters-entry.js";

const NOW = 1_800_000_000_000;

/**
 * The entry of Siedziba on the tab „Skrzynka” over `start`; `passTime` is what the time that goes by
 * before an act does to the state.
 */
export async function mountChest(
  { root, document },
  start,
  passTime = (state) => state,
) {
  let state = start;
  let view = null;
  const store = {
    get: () => state,
    moment: () => NOW,
    act(body) {
      state = passTime(state);
      body((result) => {
        state = result.state;
        view.drawResult();
      });
    },
    actWithoutCatchUp() {},
  };
  await inAct(() => {
    view = createHeadquartersEntry({ store }).build();
    root.append(view.element);
  });
  const screen = {
    state: () => state,
    tab: () =>
      [...root.querySelectorAll(".tabs button")].find((tab) =>
        tab.textContent.startsWith("Skrzynka "),
      ),
    tiles: () => [...root.querySelectorAll(".chest-grid > li > button")],
    details: () => document.querySelector(".over-screen"),
    /** Changes the state from outside the screen, as a reading of the clock does. */
    async change(next) {
      state = next(state);
      await inAct(() => view.drawResult());
    },
  };
  await press(screen.tab());
  return screen;
}
