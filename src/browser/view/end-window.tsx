/**
 * The end-of-run window in React (D-368, D-132, D-133, D-135, D-185, D-216, D-122, D-147, D-188,
 * D-44, D-39, D-40, D-499): the window that opens over the
 * screen of a map run or of a journey when it ends in a death or a completion, the return to the camp
 * being the completion of a journey, which has no longest count and says how far it went instead. It
 * is a column in a `section` with `role="dialog"` named by its title, a dense place: at the top
 * „Koniec przejścia” or „Koniec podróży” as a group heading over the title, and „✕”; in the middle
 * the scrolling part, which answers in
 * order what happened (the longest streak as the bar of the header's requirement, under it on a map that
 * asks for feeding the longest stretch of those fed, then the discovery), what it cost or gave, and why
 * (the last minutes after a death only, the paragraph of the last encounter, the rules that never fired, the time, the
 * trip and the terrain), each section only where it has content; at the bottom the buttons, which
 * do not scroll with it (in the phone layout three or more „Otwarte: …” scroll in a box of their
 * own, run-screen.css). It is a component with no boundary of its own: the screen of a map run renders it
 * from the game state it was given, from the entries of „Ostatnie minuty” its chronicle memory
 * gives and from the controls that carry out each act. Every text is the one `end-window-lines.ts`
 * gives; the window adds no wording of its own. It imports pure functions only and builds no element
 * after a DOM module's pattern (D-265). „Restart” is the header's, with what is missing of a whole set
 * under it (D-179). Nothing runs when the module is imported.
 */
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type RefObject,
} from "react";
import { backpackCap } from "../sim/character.js";
import { MAPS, type MapId } from "../sim/data/maps.js";
import { mapRunEnded } from "../sim/run-end.js";
import { mapRun, shownRun } from "../sim/outing.js";
import { suppressedOn } from "../sim/surroundings.js";
import type { GameState, ShownRun } from "../sim/types.js";
import type { ChronicleEntry } from "./chronicle-entries.js";
import { runnerWords } from "./archetype-words.js";
import { combatText } from "./combat-line.js";
import { ReactButton } from "./controls/react-button.js";
import { watchSentences } from "./controls/tutorial-reach.js";
import {
  type DiscoveryLine,
  discoveryLine,
  endCostLine,
  endName,
  endRenewalLine,
  endTitle,
  journeyLines,
  journeyPracticeLine,
  journeyRestartMissing,
  journeyWayText,
  longestFedLine,
  longestStreakLine,
  type StreakLine,
  timeShares,
  tripRows,
  unfiredRules,
  wayOnButtons,
} from "./end-window-lines.js";
import { RestartEntry, restartMissing } from "./run-header.js";
import { tripWarnings } from "./trip-lines.js";
import { TripWarningBlock } from "./trip-warnings.js";

/** What the window's controls ask for; the screen turns each into its act. */
export type EndWindowControls = {
  /** „✕” and Escape: the window closes and the screen of the map run stands uncovered. */
  close(): void;
  /** „Restart”: the map run starts again with the same seed, as the „Restart” of the header does. */
  restart(): void;
  /** „Zakończ”: the map run ends and the screen goes where the „Zakończ” of the header goes. */
  end(): void;
  /** „Otwarte: {mapa} →”: ends the map run as „Zakończ” does and opens the page of the map named. */
  openMap(mapId: MapId): void;
  /** „Otwarte: podróż →”: opens the page of a journey; without it the button does not stand. */
  openJourney?(): void;
};

/** What the screen gives the window; every render gives it whole. */
export type EndWindowProps = {
  /**
   * The game state the window draws, a journey shown in the place of its map run included; it draws
   * nothing while the state holds no ended run.
   */
  state: GameState;
  /** The entries of „Ostatnie minuty”, oldest first; the section stands only after a death and only where there are some (D-368). */
  lastMinutes: readonly ChronicleEntry[];
  controls: EndWindowControls;
};

/** The discovery the window names (D-122): its text, in the role `discovery`, and no control. */
function EndWindowDiscovery({ discovery }: { discovery: DiscoveryLine }) {
  return (
    <div className="end-window-discovery">
      <p className="end-window-discovery-text">{discovery.text}</p>
    </div>
  );
}

/** A longest count of the map run against what its map asks, as the bar of a requirement of the header. */
function EndWindowLongest({ line }: { line: StreakLine }) {
  return (
    <div
      className={
        line.role === "positive"
          ? "run-header-requirement positive"
          : "run-header-requirement"
      }
    >
      <p className="run-header-requirement-text">{line.text}</p>
      <span className="run-header-requirement-bar">
        <span
          className="run-header-requirement-fill"
          style={{ "--share": line.share } as CSSProperties}
        />
      </span>
    </div>
  );
}

/**
 * The buttons at the bottom of the window, fixed under the part that scrolls, with the warnings of what
 * the next entry to the map loses beside „Restart” (D-188), none for a journey. The „Otwarte: …”
 * buttons stand in a box of their own,
 * which the stylesheet lets scroll where they would take the room of the report on a phone.
 */
function EndWindowButtons({
  run,
  missing,
  controls,
}: {
  run: ShownRun;
  /** What is missing of the whole set „Restart” waits for, or null where it works. */
  missing: string | null;
  controls: EndWindowControls;
}) {
  const warnings =
    "world" in run
      ? []
      : tripWarnings(
          run.copy.program.tripPlan,
          backpackCap(run.character, suppressedOn(run.mapId)),
          MAPS[run.mapId],
        );
  const ways = wayOnButtons(run);
  const journey = controls.openJourney ? journeyWayText(run) : null;
  return (
    <div className="end-window-buttons">
      <RestartEntry missing={missing} onRestart={() => controls.restart()} />
      <TripWarningBlock warnings={warnings} />
      <ReactButton
        text="Zakończ"
        kind="destructive"
        variant="dense"
        onClick={() => controls.end()}
      />
      {ways.length === 0 && journey === null ? null : (
        <div className="end-window-ways">
          {journey === null ? null : (
            <ReactButton
              text={journey}
              variant="dense"
              onClick={() => controls.openJourney?.()}
            />
          )}
          {ways.map((way) => (
            <ReactButton
              key={way.mapId}
              text={way.text}
              variant="dense"
              onClick={() => controls.openMap(way.mapId)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Keeps on the window two properties the phone layout takes the window's height from (D-370), since the stylesheet
 * cannot know them: `--end-window-offset`, the distance from the top of the page to the window, under the menu bar
 * and the row of warnings, and `--end-window-fixed`, the height of what does not scroll in it. Measured when the
 * window appears and again when the header, the row of the page's sentences or a part of the window that does not
 * scroll changes its size, as when the missing things appear under „Restart”, or the window of the browser does.
 */
function useWindowRoom(window: RefObject<HTMLElement | null>): void {
  useLayoutEffect(() => {
    const element = window.current;
    const view = element?.ownerDocument.defaultView;
    if (element === null || view === null || view === undefined) return;
    const still = [
      ...element.querySelectorAll(":scope > :not(.end-window-body)"),
    ];
    const place = (): void => {
      const top = element.getBoundingClientRect().top + view.scrollY;
      element.style.setProperty("--end-window-offset", `${top}px`);
      const fixed = still.reduce(
        (sum, part) => sum + part.getBoundingClientRect().height,
        0,
      );
      element.style.setProperty("--end-window-fixed", `${fixed}px`);
    };
    place();
    const Observer = view.ResizeObserver;
    const observer =
      typeof Observer === "function" ? new Observer(place) : null;
    const header = element.ownerDocument.querySelector("header");
    if (header !== null) observer?.observe(header);
    watchSentences(observer, element.ownerDocument);
    for (const part of still) observer?.observe(part);
    view.addEventListener("resize", place);
    return () => {
      observer?.disconnect();
      view.removeEventListener("resize", place);
    };
  }, [window]);
}

/** The window once the run has ended; it mounts when the window appears and takes the focus then. */
function EndWindowView({ state, lastMinutes, controls }: EndWindowProps) {
  const root = useRef<HTMLElement>(null);
  const titleId = useId();
  useWindowRoom(root);
  // The window takes the focus once, when it appears, and never again while it stands: a later draw
  // leaves the focus where the player put it. Nothing is joined that would need undoing.
  useEffect(() => {
    root.current?.focus();
  }, []);
  const run = shownRun(state);
  const title = endTitle(state);
  if (run === null || title === null) return null;
  const onMap = mapRun(state);
  const streak = onMap && longestStreakLine(onMap, MAPS[onMap.mapId]);
  const fed = onMap && longestFedLine(onMap, MAPS[onMap.mapId]);
  const discovery = discoveryLine(state);
  const cost = endCostLine(state);
  const practice = journeyPracticeLine(run);
  const renewal = endRenewalLine(state);
  const unfired = unfiredRules(state);
  const shares = timeShares(run);
  const paragraph =
    run.lastCombat === null
      ? null
      : combatText(run.lastCombat, runnerWords(state));
  return (
    <section
      ref={root}
      className="end-window dense-place"
      role="dialog"
      aria-labelledby={titleId}
      tabIndex={-1}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        event.preventDefault();
        controls.close();
      }}
    >
      <div className="end-window-top">
        <p className="group-heading">{endName(run)}</p>
        <h2
          id={titleId}
          className={
            title.role === "positive"
              ? "end-window-title positive"
              : "end-window-title"
          }
        >
          {title.text}
        </h2>
        <ReactButton
          text="✕"
          label="Zamknij okno"
          variant="close"
          onClick={() => controls.close()}
        />
      </div>
      {/* Focusable, so that the keyboard scrolls it with no control inside to hold the focus. */}
      <div className="end-window-body" tabIndex={0}>
        {streak === null ? null : <EndWindowLongest line={streak} />}
        {fed === null ? null : <EndWindowLongest line={fed} />}
        {journeyLines(run).map((line) => (
          <p key={line} className="end-window-cost">
            {line}
          </p>
        ))}
        {discovery === null ? null : (
          <EndWindowDiscovery discovery={discovery} />
        )}
        {cost === null ? null : (
          <p
            className={
              cost.role === "danger"
                ? "end-window-cost danger"
                : "end-window-cost"
            }
          >
            {cost.text}
          </p>
        )}
        {practice === null ? null : (
          <p className="end-window-cost">{practice.text}</p>
        )}
        {renewal === null ? null : (
          <p className="end-window-cost">{renewal.text}</p>
        )}
        {run.death === null || lastMinutes.length === 0 ? null : (
          <section className="end-window-section">
            <h3 className="section-heading end-window-section-name">
              Ostatnie minuty
            </h3>
            <ul className="end-window-minutes">
              {lastMinutes.map((entry, index) => (
                <li key={index} className="chronicle-row">
                  <span className="chronicle-minute">{entry.minute}</span>
                  <span
                    className={
                      entry.role === "text"
                        ? "chronicle-text"
                        : `chronicle-text ${entry.role}`
                    }
                  >
                    {entry.text}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
        {paragraph === null ? null : (
          <section className="end-window-section">
            <p className="end-window-paragraph">{paragraph}</p>
          </section>
        )}
        {unfired.length === 0 ? null : (
          <section className="end-window-section">
            <h3 className="section-heading end-window-section-name">
              Nie zadziałały ani razu
            </h3>
            <ul className="end-window-rules">
              {unfired.map((entry) => (
                <li key={entry.number} className="end-window-rule">
                  <span className="end-window-rule-number">{entry.number}</span>
                  <span>{entry.text}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
        {shares.length === 0 ? null : (
          <section className="end-window-section">
            <h3 className="section-heading end-window-section-name">
              Na co poszedł czas
            </h3>
            <div className="end-window-time-bar">
              {shares.map((share) => (
                <span
                  key={share.label}
                  className="end-window-time-piece"
                  style={{ "--percent": share.percent } as CSSProperties}
                />
              ))}
            </div>
            <ul className="end-window-time-legend">
              {shares.map((share) => (
                <li key={share.label} className="end-window-time-item">
                  <span className="end-window-time-name">{share.label}</span>{" "}
                  <span className="end-window-time-percent">
                    {share.percent}%
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
        <section className="end-window-section">
          <h3 className="section-heading end-window-section-name">
            {"world" in run ? "Podróż i teren" : "Wyprawa i teren"}
          </h3>
          <ul className="end-window-trip">
            {tripRows(run).map((row) => (
              <li key={row} className="end-window-trip-row">
                {row}
              </li>
            ))}
          </ul>
        </section>
      </div>
      <EndWindowButtons
        run={run}
        missing={
          "world" in run
            ? journeyRestartMissing(state, run)
            : restartMissing(state)
        }
        controls={controls}
      />
    </section>
  );
}

/**
 * The window: drawn only while the state holds a map run or a journey that has ended, in death or a
 * completion; until then it draws nothing, and its view, which takes the focus, mounts at the end.
 */
export function EndWindow(props: EndWindowProps) {
  const run = props.state.run;
  if (run === null || !mapRunEnded(run)) return null;
  return <EndWindowView {...props} />;
}
