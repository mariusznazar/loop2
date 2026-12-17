/**
 * The screen Mapy (D-325, D-331, D-282; `#/mapy` and `#/mapy/{map}`): under `#/mapy` the catalog of the maps
 * (`map-catalog.tsx`), the title, the search and the tabs „Krainy”, „Co daje” and „Postęp”, one area with no
 * card; under `#/mapy/{map}` the link „← Mapy” and, under it, the page of the map the address names
 * (`map-page.tsx`), in place of the catalog. The tab picked, the text typed and the character picked in the
 * card live here, in the screen, so they stand under both addresses and end with the screen; so do the place
 * of the strip of each region, which the screen gives the strips (`region-strips.tsx`), and the vertical place
 * of the catalog, which „← Mapy” brings back while the page of a map opens at the top of the window (D-325,
 * D-331). A map the list does not hold draws no page, and the catalog stands in its place. With a page, the
 * bar of the phone (`maps-phone-bar.tsx`, D-329) stands after the screen, in the element that holds it, so the
 * stylesheet can pin it to the bottom of the window in the phone layout. The page is drawn from the map's data by
 * `map-page.tsx` (D-327, D-328) and holds in its right column the card „Wyślij na wyprawę” (`send-card.tsx`,
 * D-329): a tile for each character of the team, the pick, the program and what enters for the character
 * picked, the main button that sends it, the button of a judging of its program and „Puść w pętlę”. The pick
 * passes to the first character that takes one where the character picked stops taking it, as after „Puść w
 * pętlę”, and stays where the character that took it comes back (D-329). The result of a judging lives here
 * too, with the buttons that wait for it and the second click of „Puść w pętlę” that a result with a seed
 * unsolved asks for: it stands while the character, the program and the map it was judged for stand in the
 * card, and goes where any of them changes or the page is left (D-329, D-243). Once the earning loop starts
 * the focus goes to the tile of the character the pick passed to, or to the heading of the card where none
 * takes it (the rule "Focus does not fall to the page" of the styleguide).
 *
 * The page holds the screen behind one boundary, `createMapsScreen` (D-36), as it holds the screen
 * Postać: an element of its own for the page to place, a first render that is synchronous,
 * `update(props)`, `focus()` and `dispose()`. The page calls them from an event handler or the
 * continuation of an answer, never from render or an effect. The screen performs nothing itself:
 * the acts of the card go to the page through `controls`, which turns them into the simulation's calls.
 * Nothing runs when the module is imported.
 */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { HINTS, type HintId } from "../sim/data/hints.js";
import type { JudgingIds, JudgingRecord } from "../sim/judging-record.js";
import { rowProgram } from "../sim/programs.js";
import type {
  CharacterId,
  GameState,
  Judging,
  MapId,
  ProgramId,
} from "../sim/types.js";
import { focusClearOfHints, ReactHints } from "./controls/react-hint.js";
import { useStandingHints } from "./hint-reading.js";
import type { HintTracker, StandingHint } from "./hint-tracker.js";
import { sameLines, solvedSeeds } from "./judging-lines.js";
import { MapPage } from "./map-page.js";
import { MapsPhoneBar } from "./maps-phone-bar.js";
import { sendMaps } from "./map-lines.js";
import { MapCatalog, type CatalogTab } from "./map-catalog.js";
import { StripPlacesContext, useStripPlaces } from "./region-strips.js";
import { screenAddress } from "./screen-address.js";
import { SendCard } from "./send-card.js";
import { pickAfter } from "./send-lines.js";

/** What the page gives the screen; every call of `update` gives it whole. */
export type MapsScreenProps = {
  /** The game state the screen draws. */
  state: GameState;
  /** The real moment of the clock's last reading, at which the resurrection lines are drawn. */
  nowMs: number;
  /** The map the address names, or null under `#/mapy`. */
  mapId: MapId | null;
  /**
   * The record of the judging remembered for a character, program and map, or null where none is. The
   * screen reads it at each draw, so a judging made in another tab shows at the next one (D-441).
   */
  readRecord(ids: JudgingIds): JudgingRecord | null;
  /**
   * The record of the most health the creature of a map lost in one fight of any judging, or null where the
   * map's data name no creature for it or none stands (D-440, D-441). The screen reads it at each draw, for
   * the row of the map in the catalog and for its page, as it reads the record of a judging.
   */
  readMapRecord(mapId: MapId): number | null;
};

/** What the screen asks of the page; the page turns each into a call of the simulation. */
export type MapsScreenControls = {
  /** Picks the program of a character's list „Program”, kept until the character is sent. */
  pick(characterId: CharacterId, programId: ProgramId): void;
  /** Sends a character into a manual map run on the map, with the program its list shows. */
  enter(characterId: CharacterId, mapId: MapId, programId: ProgramId): void;
  /**
   * Puts a character into an earning loop on a map it completed, with the program its list shows; the screen
   * asks for it after the judging of „Puść w pętlę” or at the second click, and it judges nothing (D-243).
   * The card has no „Zatrzymaj”, so the screen asks the page for no stop (D-243).
   */
  startLoop(characterId: CharacterId, mapId: MapId, programId: ProgramId): void;
  /**
   * Judges the program of a character's list „Program” on the map of the page and gives the judging
   * back (D-439); the page counts the time first and remembers the judging's record (D-409, D-440, D-441).
   */
  judge(characterId: CharacterId, mapId: MapId, programId: ProgramId): Judging;
  /**
   * The tracker of the hints of the tutorial, as far as the screen asks it: which hints stand, and
   * which stood and were closed (D-482). A screen given none draws no hint.
   */
  hints?: MapsScreenHints;
};

/** What the screen asks of the tracker of the hints. */
export type MapsScreenHints = Pick<
  HintTracker,
  "subscribe" | "standing" | "stood" | "closed"
>;

export type MapsScreenOptions = {
  controls: MapsScreenControls;
  props: MapsScreenProps;
};

export type MapsScreen = {
  /** The screen with its element, for the page to place. */
  element: HTMLElement;
  /** Draws the screen anew from what the page gives. */
  update(props: MapsScreenProps): void;
  /** Moves keyboard focus to the screen, for the page to call when a menu item opens it. */
  focus(): void;
  /** Unmounts the screen and takes it out of the page. */
  dispose(): void;
};

/**
 * Hint 1 of the tutorial (D-482), drawn at the list „Program” of the picked character in the card „Wyślij na
 * wyprawę”, at the moment of the page of an open map: the hints of `hints` with their words from the data;
 * nothing without a tracker. Its place takes no height, and the frame lies down from the top edge of the list
 * over the list, „Wejdzie: …” and the warning of a clipped plan, so the tiles, the heading of the card and
 * „Wejdź jako {imię} →” stay uncovered (D-482; the frame is the shared control of styleguide rule "States of shared
 * controls", and the styleguide does not write out this place; task 6 replaces the hint).
 */
function WhoHint({
  tracker,
  hints,
}: {
  tracker: MapsScreenHints | undefined;
  hints: readonly StandingHint[];
}) {
  if (tracker === undefined) return null;
  return (
    <ReactHints
      hints={hints.map(({ id }) => ({ id, text: HINTS[id].text }))}
      onClose={(id) => tracker.closed(id as HintId)}
      onShown={(id) => tracker.stood(id as HintId)}
      over={null}
    />
  );
}

/** Whether two triples of a character, a program and a map are the same one; a missing one is no triple. */
function sameIds(first: JudgingIds | null, second: JudgingIds | null): boolean {
  return (
    first !== null &&
    second !== null &&
    first.characterId === second.characterId &&
    first.programId === second.programId &&
    first.mapId === second.mapId
  );
}

/** The click a judging answers: the button of a judging, or the first click of „Puść w pętlę” (D-243). */
type Act = "judge" | "loop";

/** The judging a click asked for and the page has not yet made, with the button that asked. */
type Waiting = JudgingIds & { act: Act };

/**
 * The result of a judging with the character, program and map it was made for. `from` is the click that made
 * it: only a result of the button of a judging counts as the result that stands, to which a click of „Puść w
 * pętlę” gives the same twelve rows (D-243). `asking` is set where the result is that of the first click of
 * „Puść w pętlę” and the earning loop waits for the second.
 */
type Standing = JudgingIds & { judging: Judging; from: Act; asking: boolean };

/** What the focus is owed after the commit that answers a click: one of the two buttons, or the card after the loop. */
type Owed = Act | "afterLoop";

/**
 * The judging of the card and the earning loop that follows it (D-329, D-439, D-243). `current` is the triple
 * the card stands for, the picked character, the program its list shows and the map of the page, or null where
 * the card has none. A click draws the button waiting first, and the page is asked after the browser has
 * painted it, in the task after the next frame; a click on a map or a character the player has left asks the
 * page for nothing. The result stands while `current` is the triple it was made for, so it goes where another
 * program or character is picked, where the pick passes on and where the player leaves the page, and a new
 * judging replaces it. „Puść w pętlę” starts the earning loop on that judging at once where it solves all
 * twelve seeds, or gives each seed the row of the result of the button of a judging that stands, and otherwise
 * leaves the result and waits for the second click, which starts it with no judging. The button that held the
 * focus at the click, and lost it by turning disabled, gets it back with the result; once the loop starts,
 * `moveAfterLoop` gives it to the place the card names then, in the commit that draws the pick passed on.
 */
function useJudging(
  controls: Pick<MapsScreenControls, "judge" | "startLoop">,
  current: JudgingIds | null,
  moveAfterLoop: () => void,
) {
  const [waiting, setWaiting] = useState<Waiting | null>(null);
  const [shown, setShown] = useState<Standing | null>(null);
  const judgeButton = useRef<HTMLButtonElement>(null);
  const loopButton = useRef<HTMLButtonElement>(null);
  const alive = useRef(false);
  const drawn = useRef(current);
  const owed = useRef<Owed | null>(null);

  // A result speaks of one triple: where the card stands for another, it is taken away.
  if (shown !== null && !sameIds(shown, current)) setShown(null);

  // The triple drawn last, which a judging asked for but not yet made checks its own against.
  useLayoutEffect(() => {
    drawn.current = current;
  });

  // A judging asked for but not yet made is dropped with the screen.
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  // After every commit, so the move follows the commit that answers the click: the pressed button has by
  // then been enabled again, and a disabled control cannot take focus.
  useLayoutEffect(() => {
    const asked = owed.current;
    if (asked === null) return;
    owed.current = null;
    if (asked === "afterLoop") {
      moveAfterLoop();
      return;
    }
    const element = (asked === "judge" ? judgeButton : loopButton).current;
    if (element !== null && !element.disabled) focusClearOfHints(element);
  });

  /** The first click of a button: the page judges after the browser has painted the waiting button. */
  function start(act: Act, ids: JudgingIds, hadFocus: boolean): void {
    // The result of the button of a judging that stands for these ids, on whose rows „Puść w pętlę” starts at once.
    const standing =
      act === "loop" &&
      shown !== null &&
      sameIds(shown, ids) &&
      shown.from === "judge"
        ? shown.judging
        : undefined;
    setWaiting({ ...ids, act });
    const unwait = () =>
      setWaiting((now) =>
        now !== null && now.act === act && sameIds(now, ids) ? null : now,
      );
    const run = () => {
      if (!alive.current) return;
      if (!sameIds(drawn.current, ids)) {
        unwait();
        return;
      }
      let judged: Judging | null = null;
      let starting = false;
      try {
        judged = controls.judge(ids.characterId, ids.mapId, ids.programId);
        starting =
          act === "loop" &&
          (solvedSeeds(judged) === judged.results.length ||
            (standing !== undefined && sameLines(standing, judged)));
        if (starting) {
          // Only where the pressed button held the focus: a focus that stood elsewhere is not taken.
          if (hadFocus) owed.current = "afterLoop";
          controls.startLoop(ids.characterId, ids.mapId, ids.programId);
        }
      } finally {
        if (hadFocus && !starting) owed.current = act;
        unwait();
        if (judged !== null) {
          const done = judged;
          // A start keeps the result that stood only where the new judging gives it the same rows.
          if (starting)
            setShown((now) =>
              standing !== undefined && sameLines(standing, done) ? now : null,
            );
          else
            setShown({
              ...ids,
              judging: done,
              from: act,
              asking: act === "loop",
            });
        }
      }
    };
    // The button is drawn waiting before the simulation runs, which blocks the page until it has counted
    // the twelve runs: the browser gets a frame to paint the button, and the page is asked in the task after it.
    window.requestAnimationFrame(() => window.setTimeout(run, 0));
  }

  /** A press of „Puść w pętlę”, or of „Puść mimo to” where a result with a seed unsolved waits for it. */
  function pressLoop(ids: JudgingIds, hadFocus: boolean): void {
    if (shown === null || !sameIds(shown, ids) || !shown.asking) {
      start("loop", ids, hadFocus);
      return;
    }
    if (hadFocus) owed.current = "afterLoop";
    controls.startLoop(ids.characterId, ids.mapId, ids.programId);
    // After the start: the page's store redraws other screens with `flushSync` on its way, which would
    // commit this update, and use up the owed focus, before the screen draws the pick passed on.
    setShown((now) =>
      now !== null && sameIds(now, ids) ? { ...now, asking: false } : now,
    );
  }

  const waitsFor = (act: Act) =>
    waiting !== null && waiting.act === act && sameIds(waiting, current);
  const standing = shown !== null && sameIds(shown, current) ? shown : null;
  return {
    judgeWaiting: waitsFor("judge"),
    loopWaiting: waitsFor("loop"),
    shown: standing === null ? null : standing.judging,
    asking: standing !== null && standing.asking ? standing.judging : null,
    judgeButton,
    loopButton,
    judge: (ids: JudgingIds, hadFocus: boolean) =>
      start("judge", ids, hadFocus),
    pressLoop,
  };
}

/**
 * The vertical place of the page while the screen stands (D-325): the page of a map opens at the top of the
 * window, the catalog keeps one place whatever tab stands and gets it back at „← Mapy”, and the screen
 * entered from another screen opens at the top, since it begins with no place kept. The place is the
 * page's own, `scrollTop` of the document element, and the catalog keeps it by the page's scroll events
 * while it stands: the page of a map is shorter, and the browser moves the place when it stands in
 * its place, so the place is read before.
 */
function useVerticalPlace(page: MapId | null): void {
  const kept = useRef(0);
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (page !== null) {
      root.scrollTop = 0;
      return;
    }
    root.scrollTop = kept.current;
    const keep = () => {
      kept.current = root.scrollTop;
    };
    window.addEventListener("scroll", keep);
    return () => {
      window.removeEventListener("scroll", keep);
    };
  }, [page]);
}

/** The screen: the catalog of maps, or, where the address names an open map, its page with the card „Wyślij na wyprawę” under „← Mapy”. */
function MapsView({
  controls,
  props,
}: {
  controls: MapsScreenControls;
  props: MapsScreenProps;
}) {
  const { state, mapId } = props;
  const cardHeading = useRef<HTMLHeadingElement>(null);
  // The item of each tile of the card, for the focus the earning loop owes the tile the pick passed to.
  const tiles = useRef(new Map<CharacterId, HTMLLIElement>());
  const tileRef =
    (characterId: CharacterId) => (element: HTMLLIElement | null) => {
      if (element === null) tiles.current.delete(characterId);
      else tiles.current.set(characterId, element);
    };
  // The tab picked and the text typed live while the screen stands, under both addresses (D-325).
  const [tab, setTab] = useState<CatalogTab>("krainy");
  const [query, setQuery] = useState("");
  // The place of the strip of each region lives here too, so the catalog under both addresses, and
  // each tab, finds the strips where the player left them (D-331).
  const stripPlaces = useStripPlaces();
  // So does the pick of the card: the character picked, while the screen stands, under both addresses. Where
  // it stops taking a pick the pick passes to the first character that takes one, and the pick kept is that
  // one, so it does not go back to the character that takes a pick again (D-329).
  const [pick, setPick] = useState<CharacterId | null>(null);
  const picked = pickAfter(state, pick);
  if (picked !== pick) setPick(picked);

  // A map the list does not hold draws no page: sending to it is refused (D-149).
  const open =
    mapId !== null && sendMaps(state.solvedMaps).includes(mapId) ? mapId : null;
  useVerticalPlace(open);
  // The judging of the card and the earning loop after it: the triple of the character picked, the program its
  // list shows and the map of the page, where the page and a pick stand (D-329, D-243). Once the loop starts
  // the focus goes to the tile of the character the pick passed to, and where none takes a pick, to the
  // heading of the card, which stands in no order of the keyboard otherwise.
  const judging = useJudging(
    controls,
    open !== null && picked !== null
      ? {
          characterId: picked,
          programId: rowProgram(state, picked).id,
          mapId: open,
        }
      : null,
    () => {
      const tile =
        picked === null
          ? null
          : (tiles.current.get(picked)?.querySelector("button") ?? null);
      const target = tile ?? cardHeading.current;
      if (target !== null) focusClearOfHints(target);
    },
  );
  // The page of an open map is the fact the moment of hint 1 begins with (D-482). The screen reads
  // the hints of its own place alone, so that no other hint draws it while one of its acts runs.
  const whoHints = useStandingHints(controls.hints, {
    mapCard: open !== null,
    places: ["whoGoesProgram"],
  });
  if (open === null)
    return (
      <div className="screen maps-screen card-stack">
        <StripPlacesContext value={stripPlaces}>
          <MapCatalog
            solvedMaps={state.solvedMaps}
            tab={tab}
            query={query}
            onTab={setTab}
            onQuery={setQuery}
            recordOf={(forMap) => props.readMapRecord(forMap)}
          />
        </StripPlacesContext>
      </div>
    );
  return (
    <>
      <div className="screen maps-screen card-stack">
        <a className="maps-back" href={screenAddress({ kind: "maps" })}>
          ← Mapy
        </a>
        <MapPage
          mapId={open}
          solved={state.solvedMaps.includes(open)}
          record={props.readMapRecord(open)}
          side={
            <SendCard
              state={state}
              nowMs={props.nowMs}
              mapId={open}
              picked={picked}
              readRecord={(ids) => props.readRecord(ids)}
              hint={<WhoHint tracker={controls.hints} hints={whoHints} />}
              headingRef={cardHeading}
              onPickCharacter={setPick}
              onPickProgram={(characterId, programId) =>
                controls.pick(characterId, programId)
              }
              onEnter={(characterId, entered, programId) =>
                controls.enter(characterId, entered, programId)
              }
              judging={judging.shown}
              judgeWaiting={judging.judgeWaiting}
              judgeRef={judging.judgeButton}
              onJudge={(characterId, judged, programId, hadFocus) =>
                judging.judge(
                  { characterId, mapId: judged, programId },
                  hadFocus,
                )
              }
              loopWaiting={judging.loopWaiting}
              loopAsking={judging.asking}
              loopRef={judging.loopButton}
              onLoop={(characterId, looped, programId, hadFocus) =>
                judging.pressLoop(
                  { characterId, mapId: looped, programId },
                  hadFocus,
                )
              }
              tileRef={tileRef}
            />
          }
        />
      </div>
      <MapsPhoneBar
        state={state}
        mapId={open}
        picked={picked}
        onEnter={(characterId, entered, programId) =>
          controls.enter(characterId, entered, programId)
        }
      />
    </>
  );
}

/**
 * Builds the screen in an element of its own, for the page to place. The render is synchronous, so
 * the screen stands in the element when this returns. Each screen is a new root: nothing it holds
 * outlives `dispose()`. The element takes focus when the page gives it, as the screen a change of
 * screen opens, and stands outside the keyboard's order otherwise.
 */
export function createMapsScreen(options: MapsScreenOptions): MapsScreen {
  const element = document.createElement("div");
  element.className = "maps-screen-host";
  element.tabIndex = -1;
  const root = createRoot(element);
  let disposed = false;
  function draw(props: MapsScreenProps): void {
    flushSync(() => {
      root.render(<MapsView controls={options.controls} props={props} />);
    });
  }
  draw(options.props);
  return {
    element,
    update(props: MapsScreenProps): void {
      if (!disposed) draw(props);
    },
    focus(): void {
      element.focus();
    },
    dispose(): void {
      disposed = true;
      root.unmount();
      element.remove();
    },
  };
}
