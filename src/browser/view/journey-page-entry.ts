/**
 * The entry of the page of a journey in the registry of screens (D-281; `#/mapy/podroz`): built on
 * entering it and taken down on leaving. Nothing here runs when the module is imported.
 */
import { pickProgram } from "../sim/programs.js";
import type { ViewerMemory } from "./card-pick.js";
import { createJourneyPage } from "./journey-page.js";
import type { ScreenEntry } from "./screen-registry.js";
import type { StateStore } from "./state-store.js";

export type JourneyPageEntryOptions = {
  readonly store: Pick<StateStore, "get" | "moment" | "act" | "startJourney">;
  /** The pick of the switch of Mapy, which the card ticks (D-325, D-1015). */
  readonly viewer: ViewerMemory;
};

/** Makes the entry of the page of a journey. */
export function createJourneyPageEntry({
  store,
  viewer,
}: JourneyPageEntryOptions): ScreenEntry {
  return {
    kinds: ["journeyPage"],
    lives: "while-shown",
    key: () => "journeyPage",
    build(port) {
      let acting = false;
      const props = () => ({ state: store.get(), nowMs: store.moment() });
      // The page is not drawn while its own act runs, whose reading of the clock would draw it
      // before the state holds what the click stands for.
      function draw(): void {
        if (!acting) page.update(props());
      }
      function pageAct(body: () => void): void {
        acting = true;
        try {
          body();
        } finally {
          acting = false;
        }
        draw();
      }
      const page = createJourneyPage({
        controls: {
          pick(characterId, programId) {
            pageAct(() =>
              store.act((take) =>
                take(pickProgram(store.get(), characterId, programId)),
              ),
            );
          },
          // „Wyrusz” leads to the screen of the journey, with a new entry of the history (D-281).
          setOff(characterId, programId) {
            pageAct(() => {
              if (store.get().journey) return;
              store.startJourney({ characterId, programId });
              const started = store.get().journey;
              if (started === undefined) return;
              port.show(
                { kind: "journey", characterId: started.character.id },
                "go",
              );
              port.focusShown();
            });
          },
        },
        viewer,
        props: props(),
      });
      return {
        element: page.element,
        drawResult: draw,
        drawReading: draw,
        dispose: () => page.dispose(),
      };
    },
  };
}
