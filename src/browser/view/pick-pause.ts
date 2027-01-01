/**
 * The pause a screen makes for what it shows, apart from the player's „Pauza”, and the going on after it:
 * the play of the animation of the pick held in the pause (D-518), the one act shared by the button „▶ Jak {imię}
 * wybiera” in the header of the program (`run-entry.ts`) and by the step of the animation of the tutorial
 * (`tutorial-layer.tsx`). Nothing runs when the module is imported.
 */
import { setPaused } from "../sim/game.js";
import { mapRunEnded } from "../sim/run-end.js";
import type { RunScreenState } from "./run-screen-state.js";
import type { StateStore } from "./state-store.js";

/**
 * Plays the animation of the pick from the top and holds a map run that goes on in the same pause as after
 * „Pauza”, which lasts until „Wznów”; a map run that has ended has none to hold, and one already paused stays so.
 */
export function playPickHeld(
  store: Pick<StateStore, "get" | "act">,
  pick: Pick<RunScreenState, "playPick">,
): void {
  store.act((take) => {
    if (!pick.playPick()) return;
    const state = store.get();
    if (state.run !== null && !mapRunEnded(state.run) && !state.paused)
      take(setPaused(state, true));
  });
}

/** Sets a paused outing going again; one that has ended, and one that goes on, stay as they are. */
export function resumeHeld(store: Pick<StateStore, "get" | "act">): void {
  store.act((take) => {
    const state = store.get();
    if (state.run !== null && !mapRunEnded(state.run) && state.paused)
      take(setPaused(state, false));
  });
}
