/**
 * The entry of the screen Siedziba in the registry of screens (D-280): the headquarters alone, built
 * once and hidden while another screen shows. Its acts go to the store, the reading of the clock
 * made first where the act depends on real time. The screen lives as long as the page does, so its
 * entering and its leaving come through the registry's hooks: `placed` tells it that Siedziba shows, and
 * where Siedziba did not show before, that is an entering, which opens the tab „Drużyna” (D-502) and
 * chooses the character of the camp picture anew; `leave` tells it that the player goes to another
 * screen, which closes what stands open and drops that choice (D-1691). Showing Siedziba again
 * on Siedziba is neither. Nothing here runs when the module is imported.
 */
import { discardCounted, discardPiece } from "../sim/chest-discard.js";
import { setLeaveAtLeast } from "../sim/chest-leave.js";
import { createCharacter } from "../sim/game.js";
import { closeAwayReport, stopLoop, takeLoopPractice } from "../sim/loop.js";
import { createHeadquarters } from "./headquarters.js";
import type { ScreenEntry } from "./screen-registry.js";
import type { StateStore } from "./state-store.js";

export type HeadquartersEntryOptions = {
  readonly store: Pick<
    StateStore,
    "get" | "moment" | "act" | "actWithoutCatchUp"
  >;
};

/** Makes the entry of Siedziba. */
export function createHeadquartersEntry(
  options: HeadquartersEntryOptions,
): ScreenEntry {
  const { store } = options;
  const props = () => ({ state: store.get(), nowMs: store.moment() });
  return {
    kinds: ["headquarters"],
    lives: "always",
    build() {
      const headquarters = createHeadquarters({
        controls: {
          create(name, archetype) {
            store.actWithoutCatchUp((take) =>
              take(createCharacter(store.get(), name, archetype)),
            );
          },
          stop(characterId) {
            store.act((take) => take(stopLoop(store.get(), characterId)));
          },
          closeReport() {
            store.act((take) => take(closeAwayReport(store.get())));
          },
          takePractice(characterId) {
            store.act((take) =>
              take(takeLoopPractice(store.get(), characterId)),
            );
          },
          // The time is passed first (D-409), so what an earning loop took meanwhile is gone already.
          discardCounted(item, count) {
            store.act((take) => take(discardCounted(store.get(), item, count)));
          },
          discardPiece(chosen) {
            store.act((take) => take(discardPiece(store.get(), chosen)));
          },
          setLeave(item, count) {
            store.act((take) =>
              take(setLeaveAtLeast(store.get(), item, count)),
            );
          },
        },
        props: props(),
      });
      const section = document.createElement("section");
      section.className = "screen headquarters-screen";
      section.tabIndex = -1;
      section.append(headquarters.element);
      /** Whether Siedziba is the screen that shows, as the registry last told this instance. */
      let shown = false;
      return {
        element: section,
        placed(screen) {
          if (screen.kind !== "headquarters") {
            shown = false;
            return;
          }
          if (shown) return;
          shown = true;
          headquarters.enter();
        },
        leave() {
          shown = false;
          headquarters.leave();
        },
        drawResult: () => headquarters.update(props()),
        // Real time passes with no change of the game state: the plaque of the resurrection and its
        // open explanation are rewritten at the moment read (D-217).
        drawReading(shown) {
          if (shown) headquarters.update(props());
        },
        dispose: () => headquarters.dispose(),
      };
    },
  };
}
