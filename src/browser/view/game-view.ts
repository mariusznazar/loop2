import type { AccountClient, AccountRole } from "../account-api.js";
import type { GameEvent } from "../sim/run.js";
import type { ResetScope } from "../sim/reset-scope.js";
import type { GameState } from "../sim/types.js";
import { createAccountsEntry } from "./accounts-entry.js";
import { createViewerMemory } from "./card-pick.js";
import { createCatchingUp, type CatchingUp } from "./catching-up.js";
import { createChronicle } from "./chronicle.js";
import { createCharacterEntry } from "./character-entry.js";
import { openDescriptionsSetting } from "./descriptions-setting.js";
import {
  readConfirmationToken,
  type PageAddress,
} from "./email-confirmation.js";
import type { LogoutSave } from "./game-saver.js";
import { createSaveRow } from "./header-rows.js";
import { createHeadquartersEntry } from "./headquarters-entry.js";
import { createJourneyEntry } from "./journey-entry.js";
import { createJourneyPageEntry } from "./journey-page-entry.js";
import { lastingStorageOf, openJudgingCache } from "./judging-cache.js";
import { createKnowledgeEntry } from "./knowledge-entry.js";
import { createMapsEntry } from "./maps-entry.js";
import { readResetToken } from "./password-reset.js";
import {
  createFolding,
  forgetCopyFolds,
  startsNewCopy,
} from "./program-panel.js";
import { createProgramPanelActs } from "./program-panel-acts.js";
import { createProgramsEntry } from "./programs-entry.js";
import { createRunEntry, type PageScene } from "./run-entry.js";
import { noScene } from "./run-screen.js";
import { createRunScreenState } from "./run-screen-state.js";
import { createSceneTurns } from "./scene-turns.js";
import { createScreenRegistry, type ScreenPlace } from "./screen-registry.js";
import {
  readScreenAddress,
  resolveScreen,
  screenAddress,
  type Screen,
} from "./screen-address.js";
import {
  createStateStore,
  type KeptGame,
  type StateStore,
} from "./state-store.js";
import { createTutorialLayer } from "./tutorial-layer.js";

export type { KeptGame, ScreenPlace };

/**
 * How the page came to build the game, which picks its first screen (D-96, D-212, D-225, D-281):
 * `sign-in` — the sign-in form or a registration; `link` — an emailed link, a confirmation or the
 * form „Ustaw nowe hasło” ended by „Anuluj” or a refused link; `address` — the page opened or built
 * again at its address: a reload, a retry of the session check, a game built again after a conflict.
 */
export type GameEntry = "sign-in" | "link" | "address";

export type GameViewOptions = {
  /**
   * The account client the game's saver saves through. The screen of the list of accounts (D-411)
   * takes its five requests from the same client and is built only for an account with the owner role.
   */
  readonly client: Pick<
    AccountClient,
    | "saveGame"
    | "loadSavedGame"
    | "listAccounts"
    | "blockAccount"
    | "unblockAccount"
    | "grantPreviousSave"
    | "revokePreviousSave"
  >;
  /**
   * The identifier the server gives the signed-in account, never its email address: the judgings the
   * browser remembers are kept under it (D-441).
   */
  readonly accountId: string;
  /**
   * The role of the account the page names (D-410); left out, it is `player`. Only an account with
   * the role `owner` reaches the screen of the list of accounts at its address (D-281).
   */
  readonly role?: AccountRole;
  /**
   * The page's act of a confirmed „Zacznij od nowa” (D-402): the game calls it once for each
   * confirmation, with the scope of the reset, and sends no request of its own for it. Left out,
   * the game shows no reset control, so that no page that gives none offers the reset. The page gives
   * it only to an account that may start anew (`previous-save-access.ts`, D-400).
   */
  readonly onReset?: (scope: ResetScope) => void;
  /**
   * The page's act of a confirmed restore of the previous save (D-544), given to the screens under the
   * same condition as `onReset`; left out, the game offers no restore.
   */
  readonly onRestore?: () => void;
  /** The game state the game starts from: a new game, or the state a load returned. */
  readonly state: GameState;
  /** The revision of the saved game state `state` came from; 0 when the server held none. */
  readonly revision: number;
  /**
   * The game was built from the server's save after a conflict (D-209), which removes the judgings
   * this browser remembers for the game (D-441).
   */
  readonly afterConflict?: boolean;
  /**
   * The game was built after a refused load (D-206), so its saves carry the mark until one is answered
   * saved or found on the server (D-209); the mark stays pending through a kept state (`keep`).
   */
  readonly afterRefusedLoad?: boolean;
  /** The save times of the saves of unknown outcome that came with a kept state (D-211). */
  readonly unansweredSaves?: readonly number[];
  /** A reset of unknown outcome came with a kept state (D-661). */
  readonly unknownReset?: boolean;
  /** The page's address, which the view reads its screen from and writes it to (D-281). */
  readonly address: PageAddress;
  /** How the page came to build the game. */
  readonly entry: GameEntry;
  /**
   * The scene of the page, whose host game views built one after another share (D-407); left out, one
   * that shows nothing.
   */
  readonly scene?: PageScene;
  /** The screen the view shows and its way back to the map run, at the first screen and each change. */
  onScreen(place: ScreenPlace): void;
  /** Another browser saved first: the page drops this game and loads the server's save. */
  onConflict(): void;
  /** The server holds a newer version: the saver has stopped for good; the game stays. */
  onOutdated(): void;
  /** No session: the page keeps the current state for the same account and removes the game. */
  onSignedOut(): void;
};

export type GameView = {
  /** The game with its screens, one shown at a time, for the page to place. */
  element: HTMLElement;
  /** The host of the row of saving, for the page to place under the menu bar (D-208). */
  saveLine: HTMLElement;
  /** A moment of saving the page calls itself: the current state goes at once. */
  saveNow(): void;
  /** The save before logout and its outcome (D-97). */
  saveBeforeLogout(): Promise<LogoutSave>;
  /** The save of the present game for a swap of games, which holds it still (D-207). */
  saveAndStandStill: StateStore["saveAndStandStill"];
  /** Lets a game held still go on. */
  goOn: StateStore["goOn"];
  /** Whether the outcome of a reset of the whole game is unknown (D-661). */
  unknownReset: StateStore["unknownReset"];
  rememberUnknownReset: StateStore["rememberUnknownReset"];
  /** The current game state, real time passed first, as a document to keep in the page (D-211). */
  keep(): KeptGame;
  /**
   * Brings every hint of the tutorial back (D-280, D-482): the hints that counted as shown count
   * no more, and the tracker of the hints hears of it, so that a moment that lasts stands at once
   * and an entry that goes on waits for the next (D-528). A moment of saving, as any act of the
   * player (D-207).
   */
  restoreHints(): void;
  /**
   * The menu „Konto” of the page stands open or is closed; the tracker of the hints holds a hint that
   * begins to stand while it stands open and lets it stand when it closes (D-528).
   */
  accountMenu(open: boolean): void;
  /**
   * Stops the game taking any change, for good (D-323): after an error that no code of the game
   * handled the store rejects every later result of the simulation, so the clock and the buttons
   * change nothing, and the clock stops, so that a later read of the state for a save makes no
   * reading of it, whose error would come back with every save. The saver goes on as D-207, D-208
   * and D-97 give, with the state the game held. Calling it again does nothing.
   */
  halt(): void;
  /**
   * Sets what the reset control shows (D-402), for the page: `waiting` while the page waits for the
   * server's answer, and a `sentence` beside the control for a failed reset, after which the control
   * is at rest. The view sets `waiting` itself when the player confirms, before it calls `onReset`.
   */
  setReset(next: { waiting: boolean; sentence: string | null }): void;
  /**
   * Sets what the restore control shows (D-544), for the page, as `setReset` does for the reset: the
   * control waits while the page waits for the server, and a `sentence` beside it stands for a failed
   * restore. The view sets `waiting` itself when the player confirms, before it calls `onRestore`.
   */
  setRestore(next: { waiting: boolean; sentence: string | null }): void;
  /**
   * Gives the screen that shows the keyboard focus where it stands nowhere useful, for the page after
   * it put this game in the place of another, whose control held it.
   */
  focusIfLost(): void;
  /**
   * Ends this game in the page: its clock and its saver stop, it stops listening to the address,
   * and its elements leave the page, taking their event handlers with them. It changes no screen
   * and pauses nothing. Calling it again does nothing.
   */
  dispose(): void;
};

/**
 * The screen of the map run of `state` (D-96), with none that of its journey (D-1474), with neither
 * Siedziba.
 */
function landing(state: GameState): Screen {
  if (state.run !== null)
    return { kind: "run", characterId: state.run.character.id };
  return state.journey === undefined
    ? { kind: "headquarters" }
    : { kind: "journey", characterId: state.journey.character.id };
}

/** Whether the events set a journey off with a new copy; a „Restart” carries on the one that stands. */
function journeySetsOff(events: readonly GameEvent[]): boolean {
  return (
    startsNewCopy(events) &&
    events.some(({ kind }) => kind === "journeyStarted")
  );
}

/** Whether the system's setting asks for less motion, which leaves the scene's effects out (D-317). */
function prefersReducedMotion(): boolean {
  return (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Builds the game from the state it starts from and starts its clock and its saver, composing the
 * store (`state-store.ts`), the states of the screen Przejście and of that of a journey
 * (`run-screen-state.ts`) and the registry (`screen-registry.ts`), which draws the screens from the
 * state and from the real moment of the clock's latest reading, which the times to the next
 * resurrection need and the state never holds. The screens are the entries of the table below; a new screen is one more line of it.
 *
 * The view shows one screen at a time, the one the address names (D-280, D-281). The first screen
 * is the entry's (D-96, D-212, D-225, D-1474); the view writes its fragment into the address with no new
 * entry of the history, and replaces a fragment that names no existing screen the same way. The
 * address's listener reloads the page where the fragment of an emailed link appears (D-352). The
 * program panels of the screens are apart, so the program each shows stays its own. The clock catches up the
 * earning loops and the camp of a loaded state as the last step of building (D-247), and a catch-up
 * longer than half a second goes on after it, under the notice `catching-up.tsx` (D-240). Nothing here runs when the
 * module is imported.
 */
export function createGameView(options: GameViewOptions): GameView {
  const { address } = options;
  const owner = options.role === "owner";
  const scene = options.scene ?? noScene();
  // The host may hold the memory of an earlier game's scene.
  scene.host.newGame();
  let disposed = false;
  // The notice of a long catch-up while it stands (D-240).
  let catchingUp: CatchingUp | null = null;

  const element = document.createElement("div");
  element.className = "game-view";

  // After each result the memories of the screens of a map run and of a journey take it, then the
  // screens draw (D-04, D-339); after each reading of the clock the screens rewrite what real time
  // changes. Neither runs before the registry stands: no act and no reading happens before the
  // clock's first tick or the catch-up.
  const store = createStateStore({
    state: options.state,
    revision: options.revision,
    afterConflict: options.afterConflict ?? false,
    afterRefusedLoad: options.afterRefusedLoad ?? false,
    unansweredSaves: options.unansweredSaves ?? [],
    unknownReset: options.unknownReset ?? false,
    client: options.client,
    onConflict: () => options.onConflict(),
    onOutdated: () => options.onOutdated(),
    onSignedOut: () => options.onSignedOut(),
    onTaken(taken) {
      for (const memory of [screenState, journeyScreenState])
        memory.taken(taken);
      for (const memory of [chronicle, journeyChronicle])
        memory.record(taken.result, taken.before, taken.copyAct);
      // A journey sets off before its screen stands, so no panel hears of its new copy.
      const { events } = taken.result;
      if (journeySetsOff(events)) forgetCopyFolds(folding, store.journey.get());
      registry.drawResult(events);
    },
    onReading: () => registry.drawReading(),
    onCatchingUp(noticeStands) {
      catchingUp?.dispose();
      catchingUp = noticeStands
        ? createCatchingUp({ onFocusLost: () => registry.focusIfLost() })
        : null;
    },
  });
  // The header's line of saving is a root of its own, drawn from the saver's sentence (D-407).
  const saveRow = createSaveRow({
    sentence: () => store.saveSentence(),
    subscribe: (listener) => store.subscribeSaveSentence(listener),
  });
  const screenState = createRunScreenState({
    game: store,
    reducedMotion: prefersReducedMotion,
  });
  // The screen of a journey is taken down on leaving, so what it remembers stands here too.
  const journeyScreenState = createRunScreenState({
    game: store.journey,
    outing: "journey",
    reducedMotion: prefersReducedMotion,
  });
  // The folding of rule groups is one memory of the page, which both program panels read and change;
  // it is not part of the game state, so a reload forgets it (D-295). The chronicles of the map run and
  // of the journey are memories of the page too, each made from the state the game is built from
  // and given every result the store takes; neither is part of the game state or the save (D-339).
  const folding = createFolding();
  const chronicle = createChronicle(options.state);
  // The pick of the switch of Mapy, which the page of a journey ticks in its card (D-1470).
  const viewer = createViewerMemory();
  const journeyChronicle = createChronicle(options.state, "journey");
  // The one reach of the browser's storage, which two memories read: the cache of the judgings the
  // browser remembers for this account and this game, which the game's moment names (D-441), and the
  // setting of the switch „Objaśnienia” in the header of the program, one for the browser, which both
  // program panels read (D-486).
  // Opening the cache removes what D-441 says.
  const storage = lastingStorageOf(window);
  const descriptions = openDescriptionsSetting(storage);
  const acts = createProgramPanelActs(store, descriptions);
  const judgingCache = openJudgingCache({
    accountId: options.accountId,
    state: options.state,
    afterRefusedSave: options.afterConflict ?? false,
    storage,
  });
  const programsEntry = createProgramsEntry({
    store,
    acts,
    folding,
    onReset: options.onReset,
    onRestore: options.onRestore,
  });

  /** The first screen, by how the page came to build the game (D-96, D-212, D-225, D-281, D-1474). */
  function firstScreen(): Screen {
    switch (options.entry) {
      case "sign-in":
        return landing(store.get());
      case "link":
        return { kind: "headquarters" };
      case "address": {
        const hash = address.hash();
        return hash === ""
          ? landing(store.get())
          : resolveScreen(readScreenAddress(hash), store.get(), owner);
      }
    }
  }

  // The screen the registry shows now; none before it has shown its first.
  let shown: Screen | null = null;
  /** The state of the screen whose panel plays the pick for the tutorial. */
  const shownScreenState = () =>
    shown?.kind === "journey" ? journeyScreenState : screenState;
  // The layer of the tutorial is a root of React of its own over the page, which draws the hint the
  // tracker says stands (D-482, D-407); it goes with the game.
  const tutorial = createTutorialLayer({
    game: store,
    pick: {
      playPick: () => shownScreenState().playPick(),
      stopPick: () => shownScreenState().stopPick(),
    },
    gameElement: element,
    screen: () => shown,
  });

  const turns = createSceneTurns(scene.host);
  // The table of screens, in the order they stand in the document.
  const registry = createScreenRegistry({
    element,
    entries: [
      createHeadquartersEntry({ store }),
      programsEntry,
      createRunEntry({
        store,
        screenState,
        acts,
        folding,
        chronicle,
        gameElement: element,
        scene: { ...scene, host: turns.ofMapRun },
      }),
      createCharacterEntry({ store }),
      createMapsEntry({ store, judgingCache, viewer }),
      createKnowledgeEntry({ store }),
      createAccountsEntry({
        client: options.client,
        onSignedOut: () => options.onSignedOut(),
      }),
      createJourneyPageEntry({ store, viewer }),
      createJourneyEntry({
        store: store.journey,
        screenState: journeyScreenState,
        acts: createProgramPanelActs(store, descriptions, store.journey),
        folding,
        chronicle: journeyChronicle,
        gameElement: element,
        scene,
        turns,
      }),
    ],
    first: firstScreen(),
    address,
    state: () => store.get(),
    onPlace: (place) => options.onScreen(place),
    // The tracker of the hints takes the visits of the screens from the registry (D-520), and the layer
    // of the tutorial the screen whose character a hint speaks of.
    onMove: (screen, entering) => {
      shown = screen;
      // The pick of the switch lives while the player is on Mapy, its pages included (D-325).
      if (!["maps", "map", "journeyPage"].includes(screen.kind))
        viewer.set(null);
      store.hints.moved(screen, entering);
      tutorial.screenMoved();
    },
  });

  // The browser's back and forward, and a link of the bar: the address names the screen; one that
  // names no existing screen opens the nearest and is replaced with its address (D-281). The fragment
  // of an emailed link (D-156, D-224) names none: the page reloads with it in the address, and the
  // reloaded page does what a page opened by that link does (D-352).
  const stopListening = address.onChange(() => {
    if (disposed) return;
    const hash = address.hash();
    if (readConfirmationToken(hash) !== null || readResetToken(hash) !== null) {
      address.reload();
      return;
    }
    const screen = resolveScreen(readScreenAddress(hash), store.get(), owner);
    registry.show(screen, screenAddress(screen) === hash ? "none" : "replace");
    registry.focusIfLost();
  });

  registry.start();
  screenState.built();
  journeyScreenState.built();
  // The catch-up is the last step of building, so every place of loading goes the same way (D-212).
  store.catchUp();

  return {
    element,
    saveLine: saveRow.element,
    saveNow: () => store.saveNow(),
    saveBeforeLogout: () => store.saveBeforeLogout(),
    saveAndStandStill: () => store.saveAndStandStill(),
    goOn: () => store.goOn(),
    unknownReset: () => store.unknownReset(),
    rememberUnknownReset: () => store.rememberUnknownReset(),
    keep: () => store.keep(),
    restoreHints(): void {
      if (disposed) return;
      store.hints.restore();
    },
    accountMenu(open: boolean): void {
      if (disposed) return;
      store.hints.report({ accountMenu: open });
    },
    setReset(next: { waiting: boolean; sentence: string | null }): void {
      if (disposed) return;
      programsEntry.setReset(next);
    },
    setRestore(next: { waiting: boolean; sentence: string | null }): void {
      if (disposed) return;
      programsEntry.setRestore(next);
    },
    focusIfLost(): void {
      if (disposed) return;
      registry.focusIfLost();
    },
    halt: () => store.halt(),
    dispose(): void {
      if (disposed) return;
      disposed = true;
      stopListening();
      tutorial.dispose();
      store.dispose();
      registry.dispose();
      element.remove();
      saveRow.dispose();
    },
  };
}
