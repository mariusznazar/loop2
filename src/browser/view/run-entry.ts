/**
 * The entry of the screen Przejście in the registry of screens (D-281, D-283, D-284, D-311, D-368):
 * the screen of a manual map run with its program panel, built once and hidden while another screen
 * shows. The entry carries out the acts of the screen against the store and gives the screen and
 * its panel the state of the screen (`run-screen-state.ts`), from which each reads the question
 * „Zapisać, odrzucić, wrócić?” and the end-of-run window itself (D-407). It moves the focus after a change, to the
 * question, to the window and to a button of the header, and carries out the focus owed to the
 * window. It tells the host of the scene, which outlives the game, when the player comes onto the
 * screen and leaves it. The screen takes its map run as a parameter and reads none by itself
 * (D-281). Of the still pictures of the kinds of place it hands the screen the one of the kind of
 * the run's map (D-551, D-552).
 *
 * The same entry serves the screen of a journey (`journey-entry.ts`, D-1473): what differs between the
 * two stands in the description of the outing it is given. Nothing here runs when the module is imported.
 */
import {
  end,
  restart,
  setPace,
  setPaused,
  type GameResult,
} from "../sim/game.js";
import { mapRunEnded } from "../sim/run-end.js";
import {
  copyHasUnsavedChanges,
  saveCopyAsNewProgram,
  saveCopyIntoProgram,
  suggestedProgramName,
} from "../sim/programs.js";
import { programById } from "../sim/program-lookup.js";
import { shownRun } from "../sim/outing.js";
import type { GameEvent } from "../sim/run.js";
import type { GameState, Pace, ShownRun } from "../sim/types.js";
import { MAPS } from "../sim/data/maps.js";
import type { Chronicle } from "./chronicle.js";
import type { OutingStore } from "./journey-store.js";
import { mapLandscape, sceneMapOf } from "./map-landscape.js";
import { createPageLayout } from "./page-layout.js";
import { playPickHeld } from "./pick-pause.js";
import {
  createProgramPanel,
  type Folding,
  type ProgramPanelControls,
} from "./program-panel.js";
import type { EndOpens, RunScreenState } from "./run-screen-state.js";
import {
  createRunScreen,
  noScene,
  type RunScreenControls,
  type RunScreenScene,
} from "./run-screen.js";
import type { Screen, ScreenEntry } from "./screen-registry.js";
import type { SceneHost } from "./scene-host.js";
import type { Take } from "./state-store.js";

/**
 * The scene as the page gives it to a game: its host and the still pictures of the kinds of place,
 * each address under the name of its file in the data. A picture left out leaves the place empty.
 */
export type PageScene = {
  readonly host: SceneHost;
  readonly stillPictures?: Readonly<Record<string, string>>;
};

export type RunEntryOptions = {
  readonly store: OutingStore;
  /** The state of the screen: the question, the window and the focus owed to it. */
  readonly screenState: RunScreenState;
  /** The acts of the program panel, shared with Programy. */
  readonly acts: ProgramPanelControls;
  /** The memory of the folding of rule groups, shared with Programy (D-295). */
  readonly folding: Folding;
  /** The chronicle memory of the map run (D-339). */
  readonly chronicle: Chronicle;
  /** The game's element, whose being in the page the focus owed to the window waits for. */
  readonly gameElement: HTMLElement;
  /** The scene of the page; left out, one that shows nothing. */
  readonly scene?: PageScene;
};

/** The outing a screen stands for: what the entry does differently on a map run and on a journey. */
export type Outing = {
  /** The kind of `Screen` the entry holds. */
  readonly kind: "run" | "journey";
  /** The class of the screen beside that of the screen of a map run; none for a map run. */
  readonly className?: string;
  /** The game state with this outing in the place of the map run, and the acts on it. */
  readonly store: OutingStore;
  /** The player comes onto the screen. */
  entered(): void;
  /** The player leaves it: an outing that goes on is paused as „Pauza” does (D-283). */
  left(): void;
  setPace(pace: Pace): void;
  /** „Restart”, inside the act `take` belongs to. */
  restart(take: Take): void;
  /** „Zakończ”, inside the act `take` belongs to, after `save` where the copy is to be saved first. */
  end(take: Take, save?: (state: GameState) => GameResult): void;
};

/** The outing of a map run over the store of the game. */
function mapRunOuting(store: OutingStore): Outing {
  return {
    kind: "run",
    store,
    entered() {},
    // A moment of saving (D-283, D-207); a paused or an ended map run is left as it is.
    left() {
      store.act((take) => {
        const state = store.get();
        if (state.run !== null && !mapRunEnded(state.run) && !state.paused)
          take(setPaused(state, true));
      });
    },
    // Real time elapsed before the click is passed at the old pace.
    setPace(pace) {
      store.act((take) => take(setPace(store.get(), pace)));
    },
    restart(take) {
      const state = store.get();
      if (state.run) take(restart(state));
    },
    end(take, save) {
      const saved = save?.(store.get());
      const ended = end(saved?.state ?? store.get());
      take({
        state: ended.state,
        events: [...(saved?.events ?? []), ...ended.events],
      });
    },
  };
}

/**
 * „Zapisz” of the question: the copy goes into its program, or, its program gone, into a new program
 * under the first free name (D-173, D-171, D-172).
 */
function saveCopy(state: GameState): GameResult {
  return programById(state.programs, shownRun(state)?.copy.programId) ===
    undefined
    ? saveCopyAsNewProgram(state, suggestedProgramName(state.programs))
    : saveCopyIntoProgram(state);
}

/** Events of no result of the outing of a screen. */
const NO_EVENTS: readonly GameEvent[] = [];

/**
 * The scene the screen is given: the page's host and the address of the still picture of the kind of
 * the map of the scene of the run in `store`, empty where no run stands.
 */
function sceneOfRun(given: PageScene, store: OutingStore): RunScreenScene {
  // The screen is built once and outlives its map runs, so the address is found at each drawing,
  // for the map of the run that stands then.
  return {
    host: given.host,
    get stillPicture() {
      const run = shownRun(store.get());
      if (run === null) return "";
      const { kind } = mapLandscape(MAPS[sceneMapOf(run)]);
      return given.stillPictures?.[kind.still] ?? "";
    },
  };
}

/** Makes the entry of Przejście. */
export function createRunEntry(options: RunEntryOptions): ScreenEntry {
  return {
    kinds: ["run"],
    lives: "always",
    build: buildOuting(mapRunOuting(options.store), options),
  };
}

/** The build of the screen of `outing`, shared by Przejście and the screen of a journey. */
export function buildOuting(
  outing: Outing,
  options: Omit<RunEntryOptions, "store">,
): ScreenEntry["build"] {
  const { store, kind } = outing;
  const { screenState } = options;
  const scene = sceneOfRun(options.scene ?? noScene(), store);
  return (port) => {
    /**
     * Closes the question without a word to the map run: „Wznów”, „Restart”, the leaving of the
     * screen and the end of the map run each do their own act after it. Nothing after `halt()`.
     */
    function closeQuestion(): void {
      screenState.closeQuestion();
    }

    /**
     * Ends the map run, after `save` where one is given, inside the act `take` belongs to. Returns
     * the screen it leads to, Postać of its character or, where `opens` names a map or the page of a
     * journey, that page of Mapy, with a new entry (D-53, D-62, D-132, D-173); null where no map run
     * stands.
     */
    function endRun(
      take: Take,
      opens: EndOpens,
      save?: (state: GameState) => GameResult,
    ): Screen | null {
      const { run } = store.get();
      if (run === null) return null;
      const characterId = run.character.id;
      screenState.forgetQuestion();
      outing.end(take, save);
      if (opens === null) return { kind: "character", characterId };
      return opens === "journeyPage"
        ? { kind: "journeyPage" }
        : { kind: "map", mapId: opens };
    }

    /** Leads to the screen the end of the map run chose, with a new entry of the history. */
    function leadTo(target: Screen | null): void {
      if (target === null) return;
      port.show(target, "go");
      port.focusShown();
    }

    /**
     * „Zakończ” (`opens` null) or an „Otwarte: … →” of the header or the window: the map run
     * ends at once where the copy holds no unsaved changes, and otherwise the question is asked,
     * which closes the window and remembers which button asked it (D-173, D-53). A second ask
     * leaves the question.
     */
    function askToEnd(opens: EndOpens): void {
      let target: Screen | null = null;
      store.act((take) => {
        const state = store.get();
        if (state.run === null) return;
        if (!copyHasUnsavedChanges(state)) {
          target = endRun(take, opens);
          return;
        }
        const asked = screenState.ask(opens);
        if (asked === null) return;
        // A map run that goes on stops as „Pauza” stops it; „Wróć” sets it going again.
        if (asked.resume) take(setPaused(store.get(), true));
        runScreen.focusQuestion();
      });
      leadTo(target);
    }

    const controls: RunScreenControls = {
      // „Wznów” ends the animation of the pick with the pause it held (D-518).
      togglePause() {
        store.act((take) => {
          closeQuestion();
          const state = store.get();
          if (state.paused) screenState.stopPick();
          take(setPaused(state, !state.paused));
        });
      },
      // „▶ Jak {imię} wybiera”: the animation plays from the top, and a map run that goes on stands in
      // the same pause as after „Pauza”; one that has ended has none to hold (D-518).
      playPick() {
        playPickHeld(store, screenState);
      },
      setPace(pace) {
        outing.setPace(pace);
      },
      // „Restart” of the window closes it with the map run it covers; the focus then goes where
      // the header's „Restart” leaves it, on that button, or on „⋯” where the menu holds it (D-62,
      // D-368, D-515). Where the header's „Restart” then stands off, the set of the new run being
      // taken, it goes to „Pauza” or „Wznów” instead (D-179).
      restart() {
        store.act((take) => {
          const fromWindow = screenState.windowShown();
          closeQuestion();
          outing.restart(take);
          if (fromWindow && !store.halted())
            runScreen.focusHeaderButton("Restart");
        });
      },
      // „Zakończ” leads to the screen Postać of the character, with a new entry (D-53, D-62,
      // D-132); with unsaved changes in the copy it asks first (D-173). A second click leaves the
      // question.
      end() {
        askToEnd(null);
      },
      // „Otwarte: {mapa} →” of the window ends the map run as „Zakończ” does and leads to the
      // screen Mapy at the page of the map it opened (D-53, D-173).
      openMap(mapId) {
        askToEnd(mapId);
      },
      // „Otwarte: podróż →” does the same and leads to the page of a journey.
      openJourney() {
        askToEnd("journeyPage");
      },
      // „Koniec przejścia” of the header opens the window; a question standing goes as „Wróć”
      // closes it, since the window and the question do not show together (D-311), except after
      // `halt()`, when the question stays and the window waits behind it (D-323).
      openWindow() {
        screenState.openWindow();
      },
      // „✕” and Escape of the window; the screen moves the focus to „Koniec przejścia” (D-368).
      closeWindow() {
        screenState.closeWindow();
      },
      // The scene's effect of a death or a completion has ended, or the scene was hidden while it
      // ran: the window that waited for it stands now (D-322).
      effectEnded() {
        screenState.effectEnded();
      },
      // „Zapisz”: the copy is saved and the map run ends (D-173).
      saveAndEnd() {
        const asked = screenState.question();
        if (store.halted() || asked === null) return;
        const { opens } = asked;
        let target: Screen | null = null;
        store.act((take) => {
          const state = store.get();
          if (state.run === null || !copyHasUnsavedChanges(state)) return;
          target = endRun(take, opens, saveCopy);
        });
        leadTo(target);
      },
      // „Odrzuć”: the map run ends and the copy's unsaved changes go with it (D-173).
      discardAndEnd() {
        const asked = screenState.question();
        if (store.halted() || asked === null) return;
        const { opens } = asked;
        let target: Screen | null = null;
        store.act((take) => {
          target = endRun(take, opens);
        });
        leadTo(target);
      },
      // „Wróć”: the map run stays as it was before „Zakończ” (D-173).
      back() {
        const asked = screenState.question();
        if (store.halted() || asked === null) return;
        closeQuestion();
        if (asked.resume)
          store.act((take) => {
            const state = store.get();
            if (state.run !== null && !mapRunEnded(state.run) && state.paused)
              take(setPaused(state, false));
          });
        port.focusIfLost();
      },
    };
    // The panel of Przejście stands in the program's area of its screen, under the band of a
    // discovery; it and the screen read the question and the window from the state of the screen.
    const panel = createProgramPanel(options.acts, "run", options.folding, {
      state: screenState,
      answers: controls,
    });
    const runScreen = createRunScreen(
      panel,
      controls,
      options.chronicle,
      screenState,
      createPageLayout(),
      scene,
    );
    if (outing.className !== undefined)
      runScreen.element.classList.add(outing.className);
    /** Tells the outing, the state of the screen and the host of the scene that the player is on it. */
    function entered(): void {
      outing.entered();
      screenState.entered();
      scene.host.enter();
    }
    // The screen of a journey is not in the page yet, where its window could take the focus: its
    // placing tells.
    if (kind === "run" && port.current().kind === kind) entered();
    /** The map run the screen drew last, a journey included. */
    let drawn: ShownRun | null = null;
    /** Whether the player is on this screen: set when it is placed, cleared when it is left. */
    let here = false;

    return {
      element: runScreen.element,
      // The window of the large map, which stands over the page and not in the screen, closes
      // (D-1100).
      leave() {
        closeQuestion();
        outing.left();
        screenState.left();
        runScreen.leave();
        scene.host.leave();
        here = false;
      },
      // The window opens at every entering of the screen of an ended map run (D-368), which
      // the state of the screen holds and the screen reads, so that the window takes the focus
      // on a screen that is there to take it. At each entering the page goes to its top, so the
      // menu bar stands in sight above the screen, whatever the screen left was scrolled to.
      placed(screen) {
        if (screen.kind !== kind) return;
        if (!here) document.documentElement.scrollTop = 0;
        here = true;
        entered();
      },
      // Przejście, its program panel included, is given the state's map run while the state holds
      // one (D-281); without one it keeps what it showed, hidden, until the next send. Events that
      // came with no change of the map run are another outing's, whose start or effect this screen
      // is not to show as its own.
      drawResult(events) {
        const state = store.get();
        const run = shownRun(state);
        if (run === null) return;
        const own = run === drawn ? NO_EVENTS : events;
        drawn = run;
        runScreen.update(state, run, own);
      },
      // The window opened before the page placed the game takes the focus at the first reading
      // after the game stands in the page, where the focus is lost.
      drawReading() {
        if (!screenState.takeOwedFocus(options.gameElement.isConnected)) return;
        const active = document.activeElement;
        if (active === null || active === document.body)
          runScreen.focusWindow();
      },
      dispose() {
        runScreen.dispose();
        // The host outlives the game, so a game taken down on this screen leaves it too.
        scene.host.leave();
        panel.dispose();
      },
    };
  };
}
