/**
 * The entry of the screen Wiedza in the registry of screens (D-416, D-408, D-531): built on entering
 * `#/wiedza` and taken down on leaving, so each entering builds the screen anew and starts it with
 * its skill trees folded. At each entering the entry reads the counts the game state holds, which the
 * screen keeps for the visit, then passes the entering to `enterKnowledge` through the store, so the
 * counts the game holds are set and saved where a list grew (D-207). The screen only reads the game
 * state, so a drawing again passes nothing. Nothing here runs when the module is imported.
 */
import { enterKnowledge } from "../sim/knowledge-seen.js";
import { createKnowledgeScreen } from "./knowledge-screen.js";
import type { ScreenEntry, ScreenInstance } from "./screen-registry.js";
import type { StateStore } from "./state-store.js";

export type KnowledgeEntryOptions = {
  readonly store: Pick<StateStore, "get" | "act">;
};

/** Makes the entry of Wiedza. */
export function createKnowledgeEntry(
  options: KnowledgeEntryOptions,
): ScreenEntry {
  const { store } = options;
  return {
    kinds: ["knowledge"],
    lives: "while-shown",
    key: () => "knowledge",
    build() {
      // The counts before this entering: what is new on the screen is what lies beyond them (D-531).
      const seen = store.get().knowledgeSeen;
      store.act((take) =>
        take({ state: enterKnowledge(store.get()), events: [] }),
      );
      const props = () => ({ state: store.get() });
      const knowledge = createKnowledgeScreen({ props: props(), seen });
      const instance = {
        element: knowledge.element,
        // The counts the screen was given for this visit, for the tests of the entering.
        seen: knowledge.seen,
        drawResult: () => knowledge.update(props()),
        // The Understanding changes with no reading of the clock, so a reading draws nothing.
        drawReading() {},
        dispose: () => knowledge.dispose(),
      };
      return instance satisfies ScreenInstance;
    },
  };
}
