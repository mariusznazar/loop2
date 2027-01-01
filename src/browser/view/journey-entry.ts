/**
 * The entry of the screen of a journey in the registry of screens (D-281, D-1473, D-1474;
 * `#/postac/{n}/podroz`): the screen of Przejście made for a journey (`run-entry.ts`), built on entering
 * it and taken down on leaving. What outlives the screen is given to the entry: the state of the
 * screen, the chronicle and the folds of the copy. While the screen stands it holds the scene of the
 * page, which the hidden screen of a map run gets back after it (`scene-turns.ts`). Nothing here runs
 * when the module is imported.
 */
import type { JourneyPace } from "../sim/types.js";
import type { JourneyStore } from "./journey-store.js";
import { resumeHeld } from "./pick-pause.js";
import { buildOuting, type Outing, type RunEntryOptions } from "./run-entry.js";
import type { RunScreenState } from "./run-screen-state.js";
import type { SceneTurns } from "./scene-turns.js";
import type { ScreenEntry } from "./screen-registry.js";

export type JourneyEntryOptions = Omit<RunEntryOptions, "store"> & {
  readonly store: JourneyStore;
  readonly turns: Pick<SceneTurns, "take" | "giveBack">;
};

/** The outing of a journey over its store, which carries the acts back onto the journey. */
function journeyOuting(
  store: JourneyStore,
  screenState: Pick<RunScreenState, "holdsOuting">,
): Outing {
  return {
    kind: "journey",
    className: "journey-screen",
    store,
    entered: () => store.entered(),
    // The question and the animation go with the screen, and the pause they made goes with them, so that
    // no journey stays behind standing that the player did not pause (D-283).
    left() {
      if (screenState.holdsOuting()) resumeHeld(store);
      store.left();
    },
    // The switch of a journey offers its own paces alone.
    setPace: (pace) => store.setPace(pace as JourneyPace),
    restart: () => store.restart(),
    end(take, save) {
      if (save) take(save(store.get()));
      store.end();
    },
  };
}

/** Makes the entry of the screen of a journey. */
export function createJourneyEntry(options: JourneyEntryOptions): ScreenEntry {
  const { turns } = options;
  const build = buildOuting(
    journeyOuting(options.store, options.screenState),
    options,
  );
  return {
    kinds: ["journey"],
    lives: "while-shown",
    key: () => "journey",
    build(port, screen) {
      turns.take();
      const instance = build(port, screen);
      // No result comes at the entry, so the screen draws what stands before the page shows it.
      instance.drawResult([]);
      return {
        ...instance,
        dispose() {
          instance.dispose();
          instance.element.remove();
          turns.giveBack();
        },
      };
    },
  };
}
