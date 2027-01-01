/**
 * The header of the screen of a map run in React (D-311, D-280, D-130, D-132, D-62, D-188, D-122,
 * D-44, D-46, D-133, D-274, D-368): the character's name as the link „← {imię postaci}” to its screen
 * Postać, the map's name and after them the clock, the bar of
 * the solving condition, „Pauza” or „Wznów” with its sign before it, the switch of the pace, after the end
 * of the map run „Koniec przejścia”, then „Restart”, the warnings of what an entry loses and „Zakończ”, in
 * this order; in the phone layout the sign alone, and „Restart”, the warnings and „Zakończ” in the
 * menu „⋯” after „Koniec przejścia” (D-515, D-370). „Pauza” or „Wznów” is the main button and „Zakończ” destructive; each button is one of
 * a dense place, the pace buttons of the switch in their own size.
 * On the screen of a journey (D-1473) „Podróż” stands in the place of the map's name, the land of the
 * character's tile and the way from the camp in that of the bar, and the switch has the paces of a
 * journey (D-130); no warning of what an entry loses stands there, as they speak of the entry to a map.
 * It is a component with no boundary of its own: the screen of a map run renders it from the game
 * state it was given and from the controls of the header, which ask the game for each act. It
 * imports the pure functions of the DOM modules (`clockText`, `requirementText`, `pauseLabel`,
 * `tripWarnings`) and builds no element after their pattern (D-265). While the copy's program waits for a
 * whole set the chest is short of, „Restart” stands off with what is missing (D-179), here and in the
 * window of the end, which draws it with `RestartEntry`. The program, the band and the
 * areas are not its. The header carries the marks of the tutorial (D-482): the home of the window of the first map
 * run, the zone a step of a later moment keeps clear, so that its frame never covers „Pauza” or „Wznów”, and the
 * bar of the solving condition and „Wznów” for two steps of the first map run. Nothing runs when the module is
 * imported.
 */
import { useId, useLayoutEffect, useRef, type CSSProperties } from "react";
import { backpackCap } from "../sim/character.js";
import { BALANCE } from "../sim/data/balance.js";
import type { HintElement, HintId } from "../sim/data/hints.js";
import { LANDS } from "../sim/data/lands.js";
import { MAPS } from "../sim/data/maps.js";
import { teamAndHolderAtRestart } from "../sim/game.js";
import { hexDistance } from "../sim/hex.js";
import { CAMP, journeyTile } from "../sim/journey-tiles.js";
import { mapRun, shownRun } from "../sim/outing.js";
import { solvingRequirements } from "../sim/solving.js";
import { mapRunEnded } from "../sim/run-end.js";
import { suppressedOn } from "../sim/surroundings.js";
import type {
  GameJourney,
  GameMapRun,
  GameState,
  Pace,
  ShownRun,
} from "../sim/types.js";
import { ReactButton } from "./controls/react-button.js";
import { ReactJoinedSwitch } from "./controls/react-joined-switch.js";
import {
  ReactMoreMenu,
  type MoreMenuItem,
} from "./controls/react-more-menu.js";
import { endName, journeyRestartMissing } from "./end-window-lines.js";
import { fromCampText } from "./journey-words.js";
import { screenAddress } from "./screen-address.js";
import {
  clockText,
  pauseLabel,
  requirementShare,
  requirementText,
  type StatusRowControls,
} from "./status-row.js";
import { tripWarnings } from "./trip-lines.js";
import { TripWarningBlock } from "./trip-warnings.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";
import { missingSetSentence } from "./waiting-lines.js";

/** The window of the tutorial that stands over the screen of the first map run, with the header as its home (D-482). */
const FIRST_RUN_WINDOW: HintId = "firstRunWindow";

/**
 * The marks the header puts on the page for the steps of the first map run (D-482): the bar of the solving
 * condition and the button „Pauza” or „Wznów”, which the last step lights up whichever word it bears.
 */
const SOLVING_BAR: HintElement = "runSolvingBar";
const RESUME_BUTTON: HintElement = "runResume";

/**
 * Puts the mark of „Wznów” on the button once it stands. The button takes no attributes of its own, so the mark is set
 * from its reference, and React leaves an attribute it did not set where it is.
 */
function markResume(button: HTMLButtonElement | null): void {
  button?.setAttribute(TUTORIAL_MARKS.element, RESUME_BUTTON);
}

/**
 * The signs before the word of the main button, as text like „✕”, „↑” and „↓” (D-311). „▶” is followed
 * by U+FE0E, the selector of the text look, so that a phone's browser does not draw it as a coloured
 * emoji.
 */
const PAUSE_SIGN = "\u275a\u275a";
const RESUME_SIGN = "\u25b6\ufe0e";

/** A button of the switch of the pace. */
const paceOption = (pace: Pace) => ({ value: pace, text: `${pace}×` });

/** The buttons of the switches of the pace, of a map run and of a journey, in the order of the data (D-130). */
const PACE_OPTIONS = BALANCE.paces.map(paceOption);
const JOURNEY_PACE_OPTIONS = BALANCE.journeyPaces.map(paceOption);

/** What the header's buttons ask for: the status row's, and the opening of the end-of-run window. */
export type RunHeaderControls = StatusRowControls & {
  /** „Koniec przejścia” or „Koniec podróży”: the end-of-run window opens over the screen again (D-368). */
  openWindow(): void;
};

/** What the screen gives the header; every render gives it whole. */
export type RunHeaderProps = {
  /**
   * The game state the header draws, a journey shown in the place of its map run included; it draws
   * nothing while the state holds no run.
   */
  state: GameState;
  /** What the header's buttons ask for. */
  controls: RunHeaderControls;
  /**
   * Whether the end-of-run window stands over the screen. Over an ended map run the header is then
   * hidden, covered by the window, and has no „Koniec przejścia”; where the window is closed it has
   * the button. A map run that goes on has neither (D-311, D-368).
   */
  windowOpen: boolean;
  /**
   * Whether the screen stands in the phone layout (D-515): „Pauza” and „Wznów” are drawn by their
   * sign alone, and „Restart”, the warnings of an entry and „Zakończ” stand in the menu „⋯”.
   * Left out, the header is the one of the computer layout.
   */
  phone?: boolean;
};

/**
 * „Brakuje do kompletu: …” for the „Restart” of the map run of `state`, or null where it works (D-179):
 * by the copy's program and by the backpack `restart` of the simulation measures it at.
 */
export function restartMissing(state: GameState): string | null {
  const run = mapRun(state);
  if (run === null) return null;
  const { holder } = teamAndHolderAtRestart(state, run);
  if (holder === undefined) return null;
  return missingSetSentence(
    run.copy.program.tripPlan,
    state.team.chest,
    holder,
    run.mapId,
  );
}

/**
 * Where the focus of a „Restart” that stands off goes: to „Pauza” or „Wznów” of the header, or, after the
 * end of the map run, to the button before it; in the window of the end, to the window.
 */
export function besideRestart(restart: HTMLElement): HTMLElement | null {
  const header = restart.closest(".run-header");
  if (header === null) return restart.closest<HTMLElement>(".end-window");
  return (
    header.querySelector<HTMLElement>("button.main") ??
    (restart.parentElement?.previousElementSibling as HTMLElement | null) ??
    null
  );
}

/**
 * „Restart” of the header and of the window of the end, with what is missing of a whole set under it
 * (D-179). The button goes off while it may hold the focus, which then passes beside it.
 */
export function RestartEntry({
  missing,
  onRestart,
}: {
  missing: string | null;
  onRestart: () => void;
}) {
  const button = useRef<HTMLButtonElement>(null);
  const missingId = useId();
  useLayoutEffect(() => {
    const element = button.current;
    if (missing === null || element === null) return;
    if (element.ownerDocument.activeElement !== element) return;
    besideRestart(element)?.focus();
  }, [missing]);
  return (
    <div className="restart-entry">
      <ReactButton
        text="Restart"
        variant="dense"
        buttonRef={button}
        disabled={missing !== null}
        describedBy={missing === null ? undefined : missingId}
        onClick={onRestart}
      />
      {missing === null ? null : (
        <p className="restart-missing" id={missingId}>
          {missing}
        </p>
      )}
    </div>
  );
}

/**
 * What the menu „⋯” holds in the phone layout, in this order: „Restart”, with what is missing of a
 * whole set right after it where it stands off (D-179), each warning of what an entry loses as a line
 * of text, and „Zakończ”. „Restart” leaves the player on the
 * screen, so „⋯” takes the focus back; the result of „Zakończ” takes it itself where it asks the
 * question of D-173, and „⋯” takes it back where it asks none (D-515, D-501).
 */
function menuItems(
  controls: RunHeaderControls,
  warnings: readonly string[],
  missing: string | null,
): MoreMenuItem[] {
  return [
    {
      kind: "action",
      key: "restart",
      text: "Restart",
      disabled: missing !== null,
      reason: missing ?? undefined,
      onPick: () => controls.restart(),
    },
    ...warnings.map((warning) => ({
      kind: "line" as const,
      key: `trip-warning: ${warning}`,
      text: warning,
      warning: true,
    })),
    {
      kind: "action",
      key: "end",
      text: "Zakończ",
      destructive: true,
      takesFocus: true,
      onPick: () => controls.end(),
    },
  ];
}

/** The bar of the solving condition of a map run (D-133); nothing where its map has none. */
function SolvingBar({ run }: { run: GameMapRun }) {
  const requirements = solvingRequirements(run, MAPS[run.mapId]);
  if (requirements.length === 0) return null;
  return (
    <div
      className="run-header-solving"
      {...{ [TUTORIAL_MARKS.element]: SOLVING_BAR }}
    >
      {requirements.map((requirement) => (
        <div
          key={requirement.kind}
          className={
            requirement.met
              ? "run-header-requirement positive"
              : "run-header-requirement"
          }
        >
          <p className="run-header-requirement-text">
            {requirementText(requirement)}
          </p>
          <span className="run-header-requirement-bar">
            <span
              className="run-header-requirement-fill"
              style={
                {
                  "--share": requirementShare(requirement),
                } as CSSProperties
              }
            />
          </span>
        </div>
      ))}
    </div>
  );
}

/** „Las · 4 kafelki od obozu”: the land of the character's tile and its way from the camp (D-1473). */
function JourneyPlace({ journey }: { journey: GameJourney }) {
  const { at } = journey.character;
  const land = LANDS[journeyTile(journey.world.seed, at).land].name;
  return (
    <p className="run-header-place">
      {`${land} · ${fromCampText(hexDistance(at, CAMP))}`}
    </p>
  );
}

/** What the header says of „Restart”: what an entry loses, and what is missing of a whole set. */
function restartWords(
  state: GameState,
  run: ShownRun,
): { warnings: readonly string[]; missing: string | null } {
  if ("world" in run)
    return { warnings: [], missing: journeyRestartMissing(state, run) };
  return {
    warnings: tripWarnings(
      run.copy.program.tripPlan,
      backpackCap(run.character, suppressedOn(run.mapId)),
      MAPS[run.mapId],
    ),
    missing: restartMissing(state),
  };
}

/**
 * The header: the name of the character of the map run, found in the team by the map run's
 * character, in its heading as the link „← {imię postaci}” to that character's screen Postać, which
 * leaves the screen as any change of address does (D-280, D-283), the name of the map from the data,
 * then the clock, which holds the game minute and
 * nothing of the character's action (that is „Teraz”'s, D-334), the bar of the solving condition
 * and the buttons. After the end of the map run, in death or a completion, the clock stands at the
 * game minute of the end in the role `text`, the bar stands too, at the stopped minute and with
 * the streak as it stands then (D-133, D-135), „Pauza” and the switch of the pace are not drawn, and
 * „Restart” and „Zakończ” stay; „Koniec przejścia” stands before „Restart” while the window of the
 * end is closed, and while it stands the header is `hidden`, so that the window covers the screen
 * (D-311, D-368).
 */
export function RunHeader({
  state,
  controls,
  windowOpen,
  phone = false,
}: RunHeaderProps) {
  const run = shownRun(state);
  if (run === null) return null;
  const onJourney = "world" in run;
  const ended = mapRunEnded(run);
  const character = state.team.characters.find(
    (entry) => entry.id === run.character.id,
  );
  const pause = pauseLabel(state);
  const sign = state.paused ? RESUME_SIGN : PAUSE_SIGN;
  const { warnings, missing } = restartWords(state, run);
  return (
    <div
      className="run-header"
      hidden={ended && windowOpen}
      {...{
        [TUTORIAL_MARKS.window]: onJourney ? undefined : FIRST_RUN_WINDOW,
        [TUTORIAL_MARKS.clear]: "",
      }}
    >
      {character === undefined ? null : (
        <h2 className="run-header-name">
          <a
            className="run-header-back"
            href={screenAddress({
              kind: "character",
              characterId: character.id,
            })}
          >
            {`← ${character.name}`}
          </a>
        </h2>
      )}
      <p className="run-header-map">
        {"world" in run ? "Podróż" : MAPS[run.mapId].name}
      </p>
      <p className="run-header-clock">{clockText(run, state.paused)}</p>
      {"world" in run ? (
        <JourneyPlace journey={run} />
      ) : (
        <SolvingBar run={run} />
      )}
      {pause === null ? null : (
        <ReactButton
          text={phone ? sign : `${sign} ${pause}`}
          label={pause}
          kind="main"
          variant="dense"
          buttonRef={onJourney ? undefined : markResume}
          onClick={() => controls.togglePause()}
        />
      )}
      {pause === null ? null : (
        <ReactJoinedSwitch
          label="Tempo"
          options={onJourney ? JOURNEY_PACE_OPTIONS : PACE_OPTIONS}
          value={state.pace}
          onChoose={(pace) => controls.setPace(pace)}
        />
      )}
      {ended && !windowOpen ? (
        <ReactButton
          text={endName(run)}
          variant="dense"
          onClick={() => controls.openWindow()}
        />
      ) : null}
      {phone ? (
        <ReactMoreMenu
          items={menuItems(controls, warnings, missing)}
          shut={ended && windowOpen}
        />
      ) : (
        <>
          <RestartEntry
            missing={missing}
            onRestart={() => controls.restart()}
          />
          <TripWarningBlock warnings={warnings} />
          <ReactButton
            text="Zakończ"
            kind="destructive"
            variant="dense"
            onClick={() => controls.end()}
          />
        </>
      )}
    </div>
  );
}
