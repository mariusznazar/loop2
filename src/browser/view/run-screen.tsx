/**
 * The screen of a manual map run in React, Przejście, and that of a journey, which is laid out the same
 * and is given to the screen in the place of the map run (D-1473, D-311, D-280, D-281, D-282, D-19, D-122,
 * D-368, D-173, D-407): one header — the character's name, the map's name, the clock, the bar of the
 * solving condition and the buttons — over three areas, each a `screen-area` element a narrower
 * layout can rearrange, and the goods of the world, in a dense place (styles.css, `.dense-place`): in the
 * computer layout the program and the area under the drawing are cards (`.card`), and the world draws no
 * box, its parts being cards, so that no card stands in another. In this order in the document, the order
 * the phone layout shows and a reader reads: the world, the program with the band of a discovery above the
 * program panel, the goods of the world (the backpack with the gear and the drawing of the map), and the
 * area under the drawing, with the tabs „Kronika” and „Teren” and the chronicle or the
 * table of revealed tiles under the tab picked (D-311, D-346). The grid of the computer layout puts the
 * world, the goods under it and the area with the tabs under them in the left column and the program in
 * the right one. The editing of a rule stands in the
 * program panel, in place of the list of rules (D-288), and changes neither the tabs nor the tab picked. The
 * question „Zapisać, odrzucić, wrócić?” of „Zakończ” is the program panel's: it stands inside the
 * panel, just above the heading of the copy, and the panel reads it from the state of the screen
 * Przejście itself. The end-of-run window (D-368) stands over the screen of an ended map run while
 * the state of the screen Przejście (`run-screen-state.ts`), which the screen reads itself (D-407),
 * shows it: the header and the three areas are then `hidden`, which keeps them in the tree with
 * their state, so the window covers the screen with its header and the menu bar of the page,
 * outside the game view, stays above it; the screen gives the window the entries of „Ostatnie
 * minuty” its chronicle memory holds, and carries out the window's „✕” and Escape itself, asking the
 * game view for the rest. The page holds the screen behind one boundary,
 * `createRunScreen`, as it holds the screen Postać: an element of its own for the page to place, a
 * first render that is synchronous, `update(state, run, events)` and the focus methods, called from
 * an event handler or the clock, never from render or an effect. The screen takes its map run as a parameter and reads
 * no map run of the game state by itself (D-281): it draws from a game state holding the map run it
 * is given, and hands the program panel that state. The program panel keeps its own root; the screen
 * puts its element into the program's area. The screen holds the keys of the hovered tile and of the
 * tapped one, which the drawings of the map, their lines and the table share as one marked tile, and
 * takes the tapped tile's mark off at a tap with a finger anywhere but on a drawing (D-19), and hands the events of each update to the world
 * area for its scene (D-04). A click on „Teraz” or „Potem” in the world area asks the program panel
 * to scroll to the rule the row names (D-336). The screen tells the host of the scene whether the
 * end-of-run window covers it and gives the game view the host's word that an effect has ended.
 *
 * The screen reads the layout of the page (page-layout.ts, D-396), which the page gives it; given none,
 * it stands in the computer layout. The same tree stands in both layouts (D-515): every part keeps its
 * place in it, the content of a tab not picked is `hidden` and not left out, so a change of the width
 * builds none of them anew, and the stylesheet arranges the tree for each layout; the screen gives the
 * class of the card by the layout, to the two areas in the computer layout and to the parts they hold in
 * the phone layout, where the areas draw no box. The picks of both
 * layouts are the chronicle memory's, so each layout shows its own after a change of the width
 * (D-346). In the phone layout a click on „Teraz” or „Potem” that names a rule and „Zakończ” pick
 * „Program” first, so that the rule and the question stand in sight. Nothing runs when the module is
 * imported.
 */
import {
  useEffect,
  useLayoutEffect,
  useRef,
  createRef,
  type Ref,
  useState,
  useSyncExternalStore,
} from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { TERRAIN_TAB_NAME } from "../sim/data/hints.js";
import type { MapId } from "../sim/data/maps.js";
import { mapRunEnded } from "../sim/run-end.js";
import type { GameEvent } from "../sim/run.js";
import { backpackCap, backpackCount } from "../sim/character.js";
import { suppressedHere } from "../sim/surroundings.js";
import { shownRun } from "../sim/outing.js";
import type { GameMapRun, GameState, RuleId, ShownRun } from "../sim/types.js";
import type { Chronicle, PhoneTab } from "./chronicle.js";
import { ReactTabBar, type Tab } from "./controls/react-tab-bar.js";
import { countedName } from "./counted-name.js";
import { DiscoveryBand } from "./discovery-band.js";
import { EndWindow, type EndWindowControls } from "./end-window.js";
import { endName } from "./end-window-lines.js";
import type { MapCardHandle } from "./map-card.js";
import { COMPUTER_LAYOUT, type PageLayoutStore } from "./page-layout.js";
import type { ProgramPanel } from "./program-panel.js";
import {
  besideRestart,
  RunHeader,
  type RunHeaderControls,
} from "./run-header.js";
import type { SceneHost, SceneSnapshot } from "./scene-host.js";
import { endEffectBegins } from "./scene-moments.js";
import type { EndQuestionControls } from "./end-question.js";
import type { PickControls } from "./program-panel-parts.js";
import {
  useRunScreenSnapshot,
  type RunScreenReading,
} from "./run-screen-reading.js";
import { TabsArea } from "./tabs-area.js";
import { WorldArea, WorldGoods } from "./world-area.js";

/** The entries of „Ostatnie minuty” the screen asks its chronicle memory for (D-368). */
const LAST_MINUTES = 4;

/** The forms of „grupa” the counter of „Program” declines by the count of the rule groups (D-515). */
const GROUPS = { one: "grupa", few: "grupy", many: "grup" };

/** The reading of a screen given no state of the screen Przejście: it holds no question and no window. */
const NO_WINDOW: RunScreenReading = {
  subscribe: () => () => undefined,
  snapshot: (() => {
    const none = { question: null, windowShown: false, pick: null };
    return () => none;
  })(),
};

/**
 * The scene as the screen is given it: the host of the page (D-407) and the address of the still
 * picture of the kind of the run's map, which the host does not hold (D-552).
 */
export type RunScreenScene = {
  readonly host: SceneHost;
  readonly stillPicture: string;
};

/**
 * The scene of a screen, an entry or a game view given no host. It shows nothing, and to a reading
 * that begins the effect of a death or a completion it answers at once that the effect has ended, so
 * that the end-of-run window never waits for a scene that is not there.
 */
export function noScene(): RunScreenScene {
  const ends = new Set<() => void>();
  const snapshot: SceneSnapshot = { condition: "waiting" };
  const nothing = () => undefined;
  const watching = () => nothing;
  return {
    stillPicture: "",
    host: {
      enter: nothing,
      leave: nothing,
      cover: nothing,
      newGame: nothing,
      read(_state, events) {
        if (endEffectBegins(events)) for (const ended of [...ends]) ended();
      },
      attach: watching,
      snapshot: () => snapshot,
      subscribe: watching,
      elements: () => null,
      subscribeElements: watching,
      subscribeEffectEnd(ended) {
        ends.add(ended);
        return () => {
          ends.delete(ended);
        };
      },
    },
  };
}

/**
 * What the screen asks of the game view: the header's buttons, the three answers of the question
 * „Zapisać, odrzucić, wrócić?” and the acts of the end-of-run window the screen does not carry out
 * itself. `openWindow` and `closeWindow` change the state of the screen Przejście, which the screen
 * reads to show or take away the window; `openMap` ends the map run
 * as `end` does and opens the page of the map named, asking the question where the copy holds
 * unsaved changes (D-173, D-53).
 */
export type RunScreenControls = RunHeaderControls &
  EndQuestionControls &
  PickControls & {
    openWindow(): void;
    closeWindow(): void;
    openMap(mapId: MapId): void;
    /** „Otwarte: podróż →”: ends the run as `openMap` does and opens the page of a journey. */
    openJourney(): void;
    /**
     * The scene's effect of a death or a completion has ended, or the scene was hidden while it ran:
     * the game view then opens the window that waited for it (D-322, D-311).
     */
    effectEnded(): void;
  };

export type RunScreen = {
  /** The screen, for the game view to show and hide. */
  element: HTMLElement;
  /**
   * Shows `run`, the map run or the journey, of the game state `state`: the screen and its program panel draw from a
   * game state holding that map run, so the one the address names is the one drawn. `events` are
   * those of the simulation call that returned `state`, which the panel and the scene read for a map
   * run started.
   */
  update(state: GameState, run: ShownRun, events: readonly GameEvent[]): void;
  /** Moves keyboard focus to the screen, for the page to call when a send opens it. */
  focus(): void;
  /** Moves keyboard focus to the first answer of the question, where it stands. */
  focusQuestion(): void;
  /**
   * Moves keyboard focus to the header's button named `name` where it stands and is shown: after
   * „✕” or Escape to „Koniec przejścia” or „Koniec podróży”, after a restart to „Restart”, or to „⋯” in the phone
   * layout, where „Restart” stands in its menu. A „Restart” that stands off takes none, so the focus
   * goes beside it, to „Pauza”.
   */
  focusHeaderButton(name: string): void;
  /** Moves keyboard focus to the window, where it stands, and the page to its top. */
  focusWindow(): void;
  /**
   * The player leaves the screen: the window of the large map closes, which the screen, hidden and
   * kept, would leave standing over the page (D-1100).
   */
  leave(): void;
  /** Ends the screen's tree, so the listener of the layout leaves the window; the page calls it as the game is taken down. */
  dispose(): void;
};

/** What the screen needs of the program panel of the screen of a map run. */
export type RunScreenPanel = Pick<
  ProgramPanel,
  "element" | "update" | "scrollToRule"
>;

/**
 * The tabs of the phone layout with their words and their counters (D-515): under „Program” the rule
 * groups of the copy, declined by their count; under „Kronika” „+{n}”, the entries the chronicle gained
 * while it was not shown, and nothing at zero; under „Plecak” the places its things take and the cap
 * of the backpack, as its heading „Plecak {places}/{cap}” gives them; under „Teren” nothing. Pure.
 */
function phoneTabs(run: ShownRun, newEntries: number): Tab<PhoneTab>[] {
  const groups = run.copy.program.groups.length;
  const places = backpackCount(run.character.backpack);
  return [
    {
      key: "program",
      text: "Program",
      counter: { text: `${groups} ${countedName(groups, GROUPS)}` },
    },
    {
      key: "chronicle",
      text: "Kronika",
      counter: newEntries === 0 ? undefined : { text: `+${newEntries}` },
    },
    {
      key: "backpack",
      text: "Plecak",
      counter: {
        text: `${places}/${backpackCap(run.character, suppressedHere(run))}`,
      },
    },
    { key: "terrain", text: TERRAIN_TAB_NAME },
  ];
}

type RunScreenViewProps = {
  /** The game state with the map run the screen was given; null until the first `update`. */
  state: GameState | null;
  /** The events of the simulation call that returned `state`; none before the first `update`. */
  events: readonly GameEvent[];
  controls: RunScreenControls;
  /** The state of the screen Przejście, which says whether the window stands; it stands only over an ended map run. */
  reading: RunScreenReading;
  /** What the window's controls carry out. */
  windowControls: EndWindowControls;
  /** The program panel's element, which keeps its own root. */
  panelElement: HTMLElement;
  /** The chronicle memory of the map run, which the area under the drawing reads and tells the picks (D-346). */
  chronicle: Chronicle;
  /** A click on „Teraz” or „Potem”: the program panel scrolls to the rule the row names (D-336). */
  onShowRule: (ruleId: RuleId) => void;
  /** The layout of the page, which the screen draws in and tells the chronicle memory (D-396, D-346). */
  pageLayout: PageLayoutStore;
  /** The scene of the page, whose host the screen tells whether the end-of-run window covers it. */
  scene: RunScreenScene;
  /** Where the card of the drawing of the map takes the word that the player has left the screen. */
  mapCard: Ref<MapCardHandle>;
};

/**
 * The screen: the header over the three areas and the goods of the world. The areas stand from the first
 * render, so the program panel's element is in place before the panel first draws. The area with the tabs
 * holds the tabs and their content whenever the screen has a state, whether a rule is open in the program
 * or not. While the window stands over an ended map run the header, the three areas and the goods are
 * `hidden`, not left out, so that the program panel's element and what the areas hold stay where they
 * are, the bar of the tabs of the phone and the band of a discovery among them. In the phone layout the bar
 * of the tabs stands in the program's area, after the band, and before the content of every tab, and the
 * contents of the tabs not picked are `hidden`; the parts stand at the same places in the tree in both
 * layouts.
 */
function RunScreenView({
  state,
  events,
  controls,
  reading,
  windowControls,
  panelElement,
  chronicle,
  onShowRule,
  pageLayout,
  scene,
  mapCard,
}: RunScreenViewProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [tapped, setTapped] = useState<string | null>(null);
  const marked = hovered ?? tapped;
  const panelPlace = useRef<HTMLDivElement>(null);
  const { windowShown } = useRunScreenSnapshot(reading);
  const covering =
    windowShown &&
    state !== null &&
    state.run !== null &&
    mapRunEnded(state.run);
  const layout = useSyncExternalStore(
    pageLayout.subscribe,
    pageLayout.snapshot,
  );
  const picks = useSyncExternalStore(chronicle.subscribe, chronicle.snapshot);
  // The tab picked in the phone layout; none in the computer layout, whose tabs the area under the
  // drawing holds.
  const phone = layout === "phone";
  const phoneTab = phone ? picks.phoneTab : undefined;
  const hiddenUnless = (tab: PhoneTab) =>
    phoneTab !== undefined && phoneTab !== tab;
  // The areas of the program and of the tabs are cards in the computer layout; in the phone layout they
  // draw no box, and each part they hold is a card of its own (styleguide rule "Section headings, group
  // headings and cards": no card in a card).
  const areaClass = (name: string) =>
    phone ? `screen-area ${name}` : `screen-area card ${name}`;

  // The chronicle memory shows its pick of the layout in force and counts the new entries by it, so
  // the screen tells it the layout (D-346, D-515).
  useLayoutEffect(() => {
    chronicle.setLayout(layout);
  }, [chronicle, layout]);

  // A covered scene is not drawn, and what runs in it ends (D-367).
  useLayoutEffect(() => {
    scene.host.cover(covering);
  }, [scene, covering]);

  // The window takes the focus as it appears, which scrolls the page to its top edge, past the menu
  // bar of the page where the player had scrolled down the screen it covers now; the page goes to
  // its top, so the menu bar stands above the window in sight (D-368). The window's own effect runs
  // before this one, so the page goes to its top after the focus has moved.
  useEffect(() => {
    if (covering) document.documentElement.scrollTop = 0;
  }, [covering]);

  // A tap with a finger anywhere but on a drawing takes the tapped tile's mark off; a tap on a
  // drawing is the drawing's, which moves the mark or, beside every tile, takes it off (D-19).
  useEffect(() => {
    const takeOff = (event: PointerEvent) => {
      const onDrawing =
        event.target instanceof Element &&
        event.target.closest(".terrain-drawing") !== null;
      if (event.pointerType === "touch" && !onDrawing) setTapped(null);
    };
    document.addEventListener("pointerup", takeOff);
    return () => document.removeEventListener("pointerup", takeOff);
  }, []);

  // The program panel is an element outside this tree: the effect puts it into its area and takes it
  // out again at cleanup.
  useLayoutEffect(() => {
    panelPlace.current?.append(panelElement);
    return () => {
      panelElement.remove();
    };
  }, [panelElement]);

  return (
    <>
      {state === null ? null : (
        <RunHeader
          state={state}
          controls={controls}
          windowOpen={covering}
          phone={layout === "phone"}
        />
      )}
      <div className="run-screen-areas card-stack dense-place">
        <section className="screen-area run-world" hidden={covering}>
          {state === null ? null : (
            <WorldArea
              state={state}
              events={events}
              onShowRule={onShowRule}
              scene={scene}
            />
          )}
        </section>
        <section className={areaClass("run-program")} hidden={covering}>
          {state === null ? null : (
            <DiscoveryBand
              state={state}
              card={phone}
              onResume={() => controls.togglePause()}
            />
          )}
          {phoneTab === undefined ||
          state === null ||
          state.run === null ? null : (
            <ReactTabBar
              className="run-phone-tabs"
              dense
              onPanel
              tabs={phoneTabs(state.run, picks.newEntries)}
              chosen={phoneTab}
              onPick={(tab) => {
                if (tab === phoneTab) return;
                // The drawing and the table go out of sight, so the tile marked there is no longer
                // hovered.
                if (phoneTab === "terrain") setHovered(null);
                chronicle.pickPhoneTab(tab);
              }}
            />
          )}
          <div
            className={phone ? "run-program-place card" : "run-program-place"}
            ref={panelPlace}
            hidden={hiddenUnless("program")}
          />
        </section>
        {state === null ? null : (
          <WorldGoods
            state={state}
            hovered={marked}
            onHover={setHovered}
            onTap={setTapped}
            packHidden={covering || hiddenUnless("backpack")}
            mapHidden={covering || hiddenUnless("terrain")}
            phone={phone}
            covered={covering}
            mapCard={mapCard}
          />
        )}
        <section className={areaClass("run-tabs")} hidden={covering}>
          {state === null ? null : (
            <TabsArea
              state={state}
              chronicle={chronicle}
              hovered={marked}
              onHover={setHovered}
              phoneTab={phoneTab}
            />
          )}
        </section>
      </div>
      {covering && state !== null ? (
        <EndWindow
          state={state}
          lastMinutes={chronicle.entriesToDeath(LAST_MINUTES)}
          controls={windowControls}
        />
      ) : null}
    </>
  );
}

/**
 * Builds the screen once: `panel` is the program panel of this screen, which the screen places in
 * its program's area and updates with its map run (the game view holds a second program panel, for
 * Programy); the panel draws the editing of a rule in place of its list of rules. The header's controls go to
 * the game view, which turns each into a simulation call; „Wznów” of the band is the header's
 * `togglePause`, and „✕” of the window and Escape ask for the closing and move the focus to the button
 * of the header that opens the window again. The chronicle memory is
 * the game view's: the area with the tabs reads it and tells it the tab and the filter picked, and
 * the game view records into it (D-339). `reading` is the state of the screen Przejście, which the
 * screen reads to show the window; given none, the screen shows none. `layout` is the layout of the
 * page; given none, the screen stands in the computer layout whatever the width of the window.
 * `scene` is the scene of the page, whose host's word that an effect has ended goes to
 * `effectEnded`; given none, the screen takes `noScene()`. The render is synchronous, so the areas stand in the element when this returns.
 */
export function createRunScreen(
  panel: RunScreenPanel,
  controls: RunScreenControls,
  chronicle: Chronicle,
  reading: RunScreenReading = NO_WINDOW,
  layout: PageLayoutStore = COMPUTER_LAYOUT,
  scene: RunScreenScene = noScene(),
): RunScreen {
  const element = document.createElement("section");
  element.className = "screen run-screen";
  element.tabIndex = -1;
  const root = createRoot(element);

  /**
   * In the phone layout, picks „Program” and draws the pick at once, before an act that shows a thing
   * of the program: the rule a click on „Teraz” or „Potem” scrolls to, the question of „Zakończ”
   * (D-515). Called from an event handler.
   */
  function programFirst(): void {
    if (layout.snapshot() !== "phone") return;
    flushSync(() => chronicle.pickPhoneTab("program"));
  }
  const onShowRule = (ruleId: RuleId) => {
    programFirst();
    panel.scrollToRule(ruleId);
  };
  const screenControls: RunScreenControls = {
    ...controls,
    end() {
      programFirst();
      controls.end();
    },
  };

  function focusHeaderButton(name: string): void {
    // In the phone layout „Restart” is no header button but an action of the menu „⋯”, which has
    // closed; the focus goes to the button that opens it (D-515, D-501).
    const more = element.querySelector<HTMLButtonElement>(
      ".run-header .more-menu > button",
    );
    if (name === "Restart" && more !== null) {
      more.focus();
      return;
    }
    const named = [
      ...element.querySelectorAll<HTMLButtonElement>(".run-header button"),
    ].find((button) => button.textContent === name);
    if (named === undefined) return;
    // „Restart” stands off once the map run it started took the whole set it waits for (D-179).
    if (named.disabled) besideRestart(named)?.focus();
    else named.focus();
  }

  const windowControls: EndWindowControls = {
    close() {
      controls.closeWindow();
      const run = drawn && shownRun(drawn);
      if (run) focusHeaderButton(endName(run));
    },
    restart: () => controls.restart(),
    end: () => screenControls.end(),
    openMap(mapId) {
      programFirst();
      controls.openMap(mapId);
    },
    openJourney() {
      programFirst();
      controls.openJourney();
    },
  };

  // The host may tell that an effect has ended while the screen is being drawn, as the scene reads the
  // game in a layout effect. The window that waited is opened by a render of its own, which React
  // refuses inside another one, so the word is passed on once the screen has been drawn.
  let beingDrawn = false;
  let ended = false;
  const stopEffectEnds = scene.host.subscribeEffectEnd(() => {
    if (beingDrawn) ended = true;
    else controls.effectEnded();
  });

  const mapCard = createRef<MapCardHandle>();
  let drawn: GameState | null = null;

  function draw(state: GameState | null, events: readonly GameEvent[]): void {
    drawn = state;
    beingDrawn = true;
    try {
      flushSync(() => {
        root.render(
          <RunScreenView
            state={state}
            events={events}
            controls={screenControls}
            reading={reading}
            windowControls={windowControls}
            panelElement={panel.element}
            chronicle={chronicle}
            onShowRule={onShowRule}
            pageLayout={layout}
            scene={scene}
            mapCard={mapCard}
          />,
        );
      });
    } finally {
      // Left set by a drawing that threw, every later end of an effect would only be noted.
      beingDrawn = false;
    }
    if (!ended) return;
    ended = false;
    controls.effectEnded();
  }
  draw(null, []);

  return {
    element,
    update(
      state: GameState,
      run: ShownRun,
      events: readonly GameEvent[],
    ): void {
      const shown: GameState =
        shownRun(state) === run ? state : { ...state, run: run as GameMapRun };
      draw(shown, events);
      panel.update(shown, events);
    },
    focus(): void {
      element.focus();
    },
    focusQuestion(): void {
      element.querySelector<HTMLElement>(".end-question button")?.focus();
    },
    focusHeaderButton,
    leave(): void {
      // The screen stays in the page, hidden, and the window of the large map stands over the page.
      flushSync(() => mapCard.current?.close());
    },
    focusWindow(): void {
      const opened = element.querySelector<HTMLElement>(".end-window");
      if (opened === null) return;
      opened.focus();
      document.documentElement.scrollTop = 0;
    },
    dispose(): void {
      stopEffectEnds();
      root.unmount();
    },
  };
}
