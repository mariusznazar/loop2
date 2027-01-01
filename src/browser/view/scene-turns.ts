/**
 * The turns in which the screen of a map run and that of a journey hold the one host of the scene
 * (D-407, D-1473). The screen of a map run lives as long as the game and stays in the page while it is
 * hidden, so without turns its place, its readings and its covering would reach the host while the
 * screen of a journey shows, and the scene would jump between the two. While a journey holds the
 * scene, what the screen of the map run tells is kept, and it is told to the host when the turn comes
 * back. Nothing here runs when the module is imported.
 */
import type { GameEvent } from "../sim/run.js";
import type { GameState } from "../sim/types.js";
import type { SceneHost } from "./scene-host.js";

/** Events of no simulation call: the effects of a reading kept for the turn are over by then. */
const NO_EVENTS: readonly GameEvent[] = [];

export type SceneTurns = {
  /** The host as the screen of a map run is given it. */
  readonly ofMapRun: SceneHost;
  /** The screen of a journey takes the scene; it then tells the page's host itself. */
  take(): void;
  /** That screen goes, and the scene is the map run's again. */
  giveBack(): void;
};

/** Makes the turns over the page's host; the first is the map run's. */
export function createSceneTurns(host: SceneHost): SceneTurns {
  let taken = false;
  let covered = false;
  let latest: GameState | null = null;
  let place: HTMLElement | null = null;
  let detach = (): void => {};
  return {
    ofMapRun: {
      ...host,
      cover(now) {
        covered = now;
        if (!taken) host.cover(now);
      },
      read(state, events) {
        latest = state;
        if (!taken) host.read(state, events);
      },
      attach(given) {
        place = given;
        if (!taken) detach = host.attach(given);
        return () => {
          if (place !== given) return;
          place = null;
          detach();
          detach = () => {};
        };
      },
      // The same value through a journey, so that the hidden screen is not drawn at each of its frames.
      elements: () => (taken ? null : host.elements()),
    },
    take() {
      taken = true;
      detach();
      detach = () => {};
    },
    giveBack() {
      if (!taken) return;
      taken = false;
      host.cover(covered);
      if (place !== null) detach = host.attach(place);
      if (latest !== null) host.read(latest, NO_EVENTS);
    },
  };
}
