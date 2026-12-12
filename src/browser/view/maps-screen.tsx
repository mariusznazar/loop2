/**
 * The screen Mapy (D-325, D-331, D-282; `#/mapy` and `#/mapy/{map}`): under `#/mapy` the catalog of the maps
 * (`map-catalog.tsx`), the title, the search and the tabs „Krainy”, „Co daje” and „Postęp”, one area with no
 * card; under `#/mapy/{map}` the link „← Mapy” and, under it, the page of the map the address names
 * (`map-page.tsx`), in place of the catalog. The tab picked and the text typed live here, in the screen, so
 * they stand under both addresses and end with the screen; so do the place of the strip of each region, which
 * the screen gives the strips (`region-strips.tsx`), and the vertical place of the catalog, which „← Mapy”
 * brings back while the page of a map opens at the top of the window (D-325, D-331). A map the list does not
 * hold draws no page, and the catalog stands in its place. With a page, the end of the screen holds the place
 * of the bar „Wejdź — wybierz postać”, which stands while „Kto idzie” lies out of the window
 * (`maps-choose-bar.tsx`, D-327). The page is drawn from the map's data by `map-page.tsx` (D-327, D-328) and
 * holds in its right column the section „Kto idzie” this screen gives it: each character of the team
 * stands with its lines, the two buttons that send it and the button of a judging of its program, whose
 * result unfolds under it (D-329, D-243, D-244, D-287, D-326, D-439, D-440). „Puść w pętlę” judges the
 * program anew first, starts the earning loop at once where all twelve seeds are solved, and otherwise
 * stands on the result as „Puść mimo to”, whose second click starts it (D-243).
 *
 * The page holds the screen behind one boundary, `createMapsScreen` (D-36), as it holds the screen
 * Postać: an element of its own for the page to place, a first render that is synchronous,
 * `update(props)`, `focus()` and `dispose()`. The page calls them from an event handler or the
 * continuation of an answer, never from render or an effect. The screen performs nothing itself:
 * the five acts of a character go to the page through `controls`, which turns them into the
 * simulation's calls. What stands of a judging after its call (the result, the waiting button, the
 * second click that waits) lives in the screen alone (D-407). Nothing runs when the module is imported.
 */
import {
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { backpackCap } from "../sim/character.js";
import { HINTS, type HintId } from "../sim/data/hints.js";
import { MAPS } from "../sim/data/maps.js";
import { markOfRecord } from "../sim/judging-record.js";
import type { JudgingIds, JudgingRecord } from "../sim/judging-record.js";
import { rowProgram } from "../sim/programs.js";
import type {
  Character,
  CharacterId,
  GameState,
  Judging,
  MapId,
  ProgramId,
} from "../sim/types.js";
import { ReactButton } from "./controls/react-button.js";
import { focusClearOfHints, ReactHints } from "./controls/react-hint.js";
import { ReactSelectList } from "./controls/react-select-list.js";
import { useStandingHints } from "./hint-reading.js";
import type { HintTracker, StandingHint } from "./hint-tracker.js";
import { JudgingMarkLine, JudgingResult } from "./judging-result.js";
import {
  JUDGE_BUTTON_TEXT,
  JUDGING_WAITING_TEXT,
  LOOP_ANYWAY_TEXT,
  sameLines,
  solvedSeeds,
  unsolvedSentence,
} from "./judging-lines.js";
import { MapPage } from "./map-page.js";
import { ChooseBar } from "./maps-choose-bar.js";
import { sendMaps } from "./map-lines.js";
import { MapCatalog, type CatalogTab } from "./map-catalog.js";
import { StripPlacesContext, useStripPlaces } from "./region-strips.js";
import { screenAddress } from "./screen-address.js";
import {
  loopLine,
  programPositions,
  resurrectionLine,
  runWaitingParts,
} from "./team-lines.js";
import {
  emptyLoopMark,
  entersLine,
  mapPracticeLine,
  tripWarning,
} from "./trip-lines.js";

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
  /** Picks the program of a character's list „Program:”, kept until the character is sent. */
  pick(characterId: CharacterId, programId: ProgramId): void;
  /** Sends a character into a manual map run on the map, with the program its list shows. */
  enter(characterId: CharacterId, mapId: MapId, programId: ProgramId): void;
  /**
   * Puts a character into an earning loop on a map it completed, with the program its list shows; the screen
   * asks for it after the judging of „Puść w pętlę” or at the second click, and it judges nothing (D-243).
   */
  startLoop(characterId: CharacterId, mapId: MapId, programId: ProgramId): void;
  /** Stops a character's earning loop at once. */
  stop(characterId: CharacterId): void;
  /**
   * Judges the program of a character's list „Program:” on the map of the page and gives the judging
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

/** A control of a character that the keyboard's focus can be sent to once the screen is drawn. */
type FocusTarget = "stop" | "enter" | "program" | "judge" | "loop";

/** The elements the focus can be sent to. */
type FocusControl = HTMLButtonElement | HTMLSelectElement;

/** The control the focus is owed to, asked by the click that makes the pressed button leave or stand inactive. */
type OwedFocus = {
  characterId: CharacterId;
  target: "stop" | "enter" | "judge" | "loop";
};

/** The controls a move of focus tries, in order, by the control that was pressed. */
const OWED_TARGETS: Record<OwedFocus["target"], FocusTarget[]> = {
  stop: ["stop"],
  enter: ["enter", "program"],
  judge: ["judge"],
  loop: ["loop"],
};

/**
 * The result of a judging that stands at a character, with what it was made for. `asking` is set where the
 * result is that of the first click of „Puść w pętlę” and the earning loop waits for the second (D-243).
 * `from` is the click that made the result: only a result of the button of a judging counts as the result
 * that stands, to which a click of „Puść w pętlę” gives the same twelve rows (D-243).
 */
type ShownJudging = {
  mapId: MapId;
  programId: ProgramId;
  judging: Judging;
  asking: boolean;
  from: JudgingAct;
};

/** The click a judging answers: the button of a judging, or the first click of „Puść w pętlę” (D-243). */
type JudgingAct = "judge" | "loop";

/** What a character's row gets from the screen for the judging: what waits, what stands, and the two acts on them. */
type JudgingPlumbing = {
  /** The characters whose button waits for the result, and which button it is. */
  waiting: readonly { characterId: CharacterId; act: JudgingAct }[];
  /** The result standing at each character that has one. */
  shown: Readonly<Partial<Record<CharacterId, ShownJudging>>>;
  /**
   * Starts a judging for a click: the waiting button is drawn first, and the page is asked after the browser
   * has painted it. `standing` is the result of the button of a judging that stands at the character for that
   * program and map, where the click is the first of „Puść w pętlę”, which starts the earning loop at once on
   * the same result (D-243); a result an earlier „Puść w pętlę” left there is none.
   */
  start(
    act: JudgingAct,
    characterId: CharacterId,
    mapId: MapId,
    programId: ProgramId,
    hadFocus: boolean,
    standing?: Judging,
  ): void;
  /** Spends the wait for the second click of „Puść w pętlę”: the click starts the earning loop (D-243). */
  spend(characterId: CharacterId): void;
  /** Takes away the result standing at a character, where its list shows another program. */
  clear(characterId: CharacterId): void;
};

/** What a character's row gets from the screen to move focus: element refs and the asking of a move. */
type FocusPlumbing = {
  /** The ref callback of a control of a character, which the screen keeps the element by. */
  keep: <Control extends FocusControl>(
    characterId: CharacterId,
    target: FocusTarget,
  ) => (element: Control | null) => void;
  /** Records the move to owe before the page is called, so the commit of its answer makes it. */
  owe: (owed: OwedFocus) => void;
};

type CharacterRowProps = {
  character: Character;
  mapId: MapId;
  props: MapsScreenProps;
  controls: MapsScreenControls;
  focus: FocusPlumbing;
  judging: JudgingPlumbing;
  /** The hint the first character's list „Program:” carries over it, or null for the other characters. */
  hint: ReactNode;
};

/**
 * Hint 1 of the tutorial (D-482), drawn above the list „Program:” of the first character: the hints of
 * `hints` with their words from the data; nothing without a tracker. Its place takes no height, so the
 * frame lies over the lines above the list and leaves „Wejdź” uncovered (Choice C12).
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

/** One character of „Kto idzie”: its lines from the top, its program and the two sending buttons (D-329). */
function CharacterRow({
  character,
  mapId,
  props,
  controls,
  focus,
  judging,
  hint,
}: CharacterRowProps) {
  const { state, nowMs } = props;
  const id = character.id;
  const map = MAPS[mapId];
  const completed = character.completedMaps.includes(mapId);
  const loop = Object.hasOwn(state.loops, id) ? state.loops[id] : undefined;
  const inLoop = loop !== undefined;
  const program = rowProgram(state, id);
  const positions = programPositions(state.programs, program);
  const plan = program.program.tripPlan;
  const height = backpackCap(character);
  const resurrection = resurrectionLine(state.team, nowMs);
  const warning = tripWarning(plan, height, map);
  const emptyLoop = completed ? emptyLoopMark(plan) : null;
  const run = state.run;
  const waiting = judging.waiting.some(
    (each) => each.characterId === id && each.act === "judge",
  );
  const loopWaiting = judging.waiting.some(
    (each) => each.characterId === id && each.act === "loop",
  );
  const held = judging.shown[id];
  const shown =
    held !== undefined && held.mapId === mapId && held.programId === program.id
      ? held
      : undefined;
  const triple = { characterId: id, programId: program.id, mapId };
  const mark = markOfRecord(state, triple, props.readRecord(triple));
  const judgeText = waiting ? JUDGING_WAITING_TEXT : JUDGE_BUTTON_TEXT;
  // The first click of „Puść w pętlę” found a seed unsolved: the sentence stands over the button, which reads
  // „Puść mimo to” and starts the earning loop at its click (D-243).
  const asking = shown !== undefined && shown.asking;
  const loopText = asking ? LOOP_ANYWAY_TEXT : "Puść w pętlę";
  return (
    <li className="maps-who-member">
      <a
        className="maps-who-name"
        href={screenAddress({ kind: "character", characterId: id })}
      >
        {character.name}
      </a>
      <p
        className={
          resurrection.danger
            ? "maps-who-resurrection danger"
            : "maps-who-resurrection"
        }
      >
        {resurrection.text}
      </p>
      {loop === undefined ? null : (
        <div className="maps-who-loop">
          <p className="maps-who-loop-line">{loopLine(loop)}</p>
          <ReactButton
            text="Zatrzymaj"
            kind="destructive"
            label={`Zatrzymaj: ${character.name}`}
            buttonRef={focus.keep(id, "stop")}
            onClick={() => {
              focus.owe({ characterId: id, target: "enter" });
              controls.stop(id);
            }}
          />
        </div>
      )}
      <div className="maps-who-program">
        {hint}
        <span className="maps-who-program-label">Program:</span>
        <ReactSelectList
          label={`Program: ${character.name}`}
          options={positions.options}
          value={positions.value}
          selectRef={focus.keep(id, "program")}
          onChange={(event) => {
            judging.clear(id);
            controls.pick(id, Number(event.target.value));
          }}
        />
        {mark === null ? null : <JudgingMarkLine mark={mark} />}
      </div>
      <p className="maps-who-enters">
        {entersLine(plan, state.team.chest, height, map)}
      </p>
      {warning === null ? null : <p className="trip-warning">{warning}</p>}
      <p className="maps-who-practice">{mapPracticeLine(completed)}</p>
      <div className="maps-who-actions">
        <div className="maps-who-enter">
          <ReactButton
            text="Wejdź"
            kind="main"
            label={`Wejdź: ${character.name}, mapa ${map.name}`}
            disabled={run !== null || inLoop}
            buttonRef={focus.keep(id, "enter")}
            onClick={() => controls.enter(id, mapId, program.id)}
          />
        </div>
        <div className="maps-who-judge">
          <ReactButton
            kind="action"
            text={JUDGE_BUTTON_TEXT}
            waitingText={waiting ? JUDGING_WAITING_TEXT : null}
            label={`${judgeText}: ${character.name}, mapa ${map.name}`}
            buttonRef={focus.keep(id, "judge")}
            onClick={(event) => {
              const button = event.currentTarget;
              judging.start(
                "judge",
                id,
                mapId,
                program.id,
                button.ownerDocument.activeElement === button,
              );
            }}
          />
        </div>
        {completed ? (
          <div className="maps-who-loop-start">
            {asking ? (
              <p className="maps-who-loop-unsolved warning">
                {unsolvedSentence(shown.judging)}
              </p>
            ) : null}
            <div className="maps-who-loop-row">
              <ReactButton
                kind="action"
                text={loopText}
                label={`${loopText}: ${character.name}, mapa ${map.name}`}
                disabled={run?.character.id === id || inLoop || loopWaiting}
                buttonRef={focus.keep(id, "loop")}
                onClick={(event) => {
                  if (asking) {
                    focus.owe({ characterId: id, target: "stop" });
                    controls.startLoop(id, mapId, program.id);
                    // After the start: the page's store redraws other screens with `flushSync` on its
                    // way, which would commit this update, and consume the owed focus, before the
                    // screen draws „Zatrzymaj”.
                    judging.spend(id);
                    return;
                  }
                  const button = event.currentTarget;
                  judging.start(
                    "loop",
                    id,
                    mapId,
                    program.id,
                    button.ownerDocument.activeElement === button,
                    shown?.from === "judge" ? shown.judging : undefined,
                  );
                }}
              />
              {emptyLoop === null ? null : (
                <span className="maps-who-empty-loop">{emptyLoop}</span>
              )}
            </div>
          </div>
        ) : null}
      </div>
      {run === null ? null : (
        <RunWaitingNote
          parts={runWaitingParts(run.mapId)}
          runCharacterId={run.character.id}
        />
      )}
      {shown === undefined ? null : <JudgingResult judging={shown.judging} />}
    </li>
  );
}

/**
 * The sentence under the buttons of a character while a manual map run waits or has ended: its second part is
 * a link to the screen of that map run, the one the map run's character has, the same in every row (D-287, D-281).
 */
function RunWaitingNote({
  parts,
  runCharacterId,
}: {
  parts: ReturnType<typeof runWaitingParts>;
  runCharacterId: CharacterId;
}) {
  return (
    <p className="maps-who-run-note">
      {parts.lead}
      <a
        className="maps-who-run-link"
        href={screenAddress({ kind: "run", characterId: runCharacterId })}
      >
        {parts.link}
      </a>
    </p>
  );
}

/** The results that stand, without the one at a character. */
function without(
  now: JudgingPlumbing["shown"],
  characterId: CharacterId,
): JudgingPlumbing["shown"] {
  return Object.fromEntries(
    Object.entries(now).filter(([id]) => id !== String(characterId)),
  );
}

/**
 * What stands at the characters after a judging of „Puść w pętlę” that started the earning loop at once: the
 * result that stood stays where the new one gives the same twelve rows, and goes where the judging solved all
 * twelve seeds in place of one that failed (D-243).
 */
function resultKept(
  now: JudgingPlumbing["shown"],
  characterId: CharacterId,
  standing: Judging | undefined,
  judged: Judging,
): JudgingPlumbing["shown"] {
  if (standing !== undefined && sameLines(standing, judged)) return now;
  return without(now, characterId);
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

/** The screen: the catalog of maps, or, where the address names an open map, its page with „Kto idzie” under „← Mapy”. */
function MapsView({
  controls,
  props,
}: {
  controls: MapsScreenControls;
  props: MapsScreenProps;
}) {
  const { state, mapId } = props;
  const elements = useRef(new Map<string, FocusControl>());
  const owed = useRef<OwedFocus | null>(null);
  const [waiting, setWaiting] = useState<JudgingPlumbing["waiting"]>([]);
  const [shown, setShown] = useState<JudgingPlumbing["shown"]>({});
  const [shownOn, setShownOn] = useState(mapId);
  const alive = useRef(false);
  const pageMap = useRef(mapId);
  const whoHeading = useRef<HTMLHeadingElement>(null);
  const whoSection = useRef<HTMLElement>(null);
  // The tab picked and the text typed live while the screen stands, under both addresses (D-325).
  const [tab, setTab] = useState<CatalogTab>("krainy");
  const [query, setQuery] = useState("");
  // The place of the strip of each region lives here too, so the catalog under both addresses, and
  // each tab, finds the strips where the player left them (D-331).
  const stripPlaces = useStripPlaces();

  // Another map of the list is leaving the page: no result of a judging stands past it (D-329).
  if (shownOn !== mapId) {
    setShownOn(mapId);
    setShown({});
  }

  // The map of the page drawn last, which a judging asked for but not yet made checks its own map against.
  useLayoutEffect(() => {
    pageMap.current = mapId;
  }, [mapId]);

  // A judging asked for but not yet made is dropped with the screen.
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  // After every commit, so the move follows the commit that answers the click which asked for it:
  // the pressed button has by then turned inactive or left, and a disabled control cannot take focus.
  // Hint 1 may lie over „Zatrzymaj” and hold it out of reach: its „✕” then takes the focus.
  useLayoutEffect(() => {
    const asked = owed.current;
    owed.current = null;
    if (asked === null) return;
    for (const target of OWED_TARGETS[asked.target]) {
      const element = elements.current.get(`${asked.characterId}:${target}`);
      if (element !== undefined && !element.disabled) {
        focusClearOfHints(element);
        return;
      }
    }
  });

  const focus: FocusPlumbing = {
    keep: (characterId, target) => (element) => {
      const key = `${characterId}:${target}`;
      if (element === null) elements.current.delete(key);
      else elements.current.set(key, element);
    },
    owe: (asked) => {
      owed.current = asked;
    },
  };

  const judging: JudgingPlumbing = {
    waiting,
    shown,
    start: (act, characterId, judgedMap, programId, hadFocus, standing) => {
      setWaiting((now) => [...now, { characterId, act }]);
      // The button is drawn waiting before the simulation runs, which blocks the page until it has
      // counted the twelve runs: the browser gets a frame to paint the button, and the page is asked in
      // the task after it.
      const unwait = () =>
        setWaiting((now) =>
          now.filter(
            (each) => each.characterId !== characterId || each.act !== act,
          ),
        );
      const judge = () => {
        if (!alive.current) return;
        // The click acted on the map of its page: one the player has left for another map asks for
        // nothing, as one of a screen taken down (D-243, D-329).
        if (pageMap.current !== judgedMap) {
          unwait();
          return;
        }
        let judged: Judging | null = null;
        let starting = false;
        try {
          judged = controls.judge(characterId, judgedMap, programId);
          // The first click of „Puść w pętlę” starts the earning loop at once where the judging solves all
          // twelve seeds, or gives each of them the row of the result that stands (D-243).
          starting =
            act === "loop" &&
            (solvedSeeds(judged) === judged.results.length ||
              (standing !== undefined && sameLines(standing, judged)));
          if (starting) {
            // Only where the pressed button held the focus: a focus that stood elsewhere is not taken.
            if (hadFocus) focus.owe({ characterId, target: "stop" });
            controls.startLoop(characterId, judgedMap, programId);
          }
        } finally {
          if (hadFocus && !starting) focus.owe({ characterId, target: act });
          unwait();
          if (judged !== null) {
            const done = judged;
            setShown((now) =>
              starting
                ? resultKept(now, characterId, standing, done)
                : {
                    ...now,
                    [characterId]: {
                      mapId: judgedMap,
                      programId,
                      judging: done,
                      asking: act === "loop",
                      from: act,
                    },
                  },
            );
          }
        }
      };
      window.requestAnimationFrame(() => window.setTimeout(judge, 0));
    },
    spend: (characterId) =>
      setShown((now) => {
        const held = now[characterId];
        return held === undefined
          ? now
          : { ...now, [characterId]: { ...held, asking: false } };
      }),
    clear: (characterId) => setShown((now) => without(now, characterId)),
  };

  // A map the list does not hold draws no page: sending to it is refused (D-149).
  const open =
    mapId !== null && sendMaps(state.solvedMaps).includes(mapId) ? mapId : null;
  useVerticalPlace(open);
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
    <div className="screen maps-screen card-stack">
      <a className="maps-back" href={screenAddress({ kind: "maps" })}>
        ← Mapy
      </a>
      <MapPage
        mapId={open}
        solved={state.solvedMaps.includes(open)}
        record={props.readMapRecord(open)}
        side={
          <section className="card maps-who" ref={whoSection}>
            {/* The heading takes the focus from „Wejdź — wybierz postać” of the bar, which brings it into
              view, and stands outside the keyboard's order otherwise. */}
            <h3
              className="maps-who-heading section-heading"
              tabIndex={-1}
              ref={whoHeading}
            >
              Kto idzie
            </h3>
            {state.team.characters.length === 0 ? (
              <p className="maps-who-empty">
                Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.
              </p>
            ) : (
              <ul className="maps-who-list">
                {state.team.characters.map((character, index) => (
                  <CharacterRow
                    key={character.id}
                    character={character}
                    mapId={open}
                    props={props}
                    controls={controls}
                    focus={focus}
                    judging={judging}
                    hint={
                      index === 0 ? (
                        <WhoHint tracker={controls.hints} hints={whoHints} />
                      ) : null
                    }
                  />
                ))}
              </ul>
            )}
          </section>
        }
      />
      <ChooseBar section={whoSection} heading={whoHeading} />
    </div>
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
