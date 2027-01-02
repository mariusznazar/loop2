/**
 * The screen Siedziba (D-502, D-282, D-276, D-287, D-51, D-54, D-246, D-217, D-218, D-244, D-245, D-447,
 * D-184, D-330, D-1690, D-1691, D-27): at the top, over the title and the tabs, the camp picture of the
 * whole camp with the close-up of one character (`camp-view.tsx`); under it the title „Siedziba” with one
 * sentence under it that says what the place is; while the report after being away holds a line, the row
 * of its sentence, which counts the earning loops or speaks of the camp (D-1009), with „Zamknij”; the bar of the tabs „Drużyna” and
 * „Skrzynka”, each with its count under its name, and under it the card of the chosen tab with no heading of
 * a section in it; and, last on the screen, the link „Autorzy grafiki”, which opens the credits of the
 * game's icons in a window over the screen (D-27). The tab „Drużyna” holds the plaque of the team's
 * resurrection at the right, while the team holds a character, and the grid of the cards of the characters
 * in the order of creation, each with the lines of the report in it and the button of its state at its
 * foot, ended by the tile „+ nowa postać” (`team-cards.tsx`); the tab „Skrzynka” holds the bar of how full
 * the team's chest is and the grid of its item tiles with their details (`chest-grid.tsx`). Both tabs stay
 * in the page and the one not chosen is hidden, so what stands open in a tab, the tile with its typed name
 * among it, stays through a change of tab. The screen
 * sends nobody: a character is sent from the page of a map on the screen Mapy, which the bar's „Mapy” and
 * „Wybierz mapę →” on the card of a character that can be sent open (D-53, D-330). It reads the manual map
 * run, whose character is not in the camp and whose minute its card shows. For the steps of the first visit (D-482)
 * the screen marks, with the attributes of the layer of the tutorial, the content of the tab „Drużyna”, the button of
 * the tab „Skrzynka” and „Wybierz mapę →” on the card of the first character that can be sent, and its content for the
 * windows of the archetypes met on a map, which stand over it at an entry (D-1019).
 *
 * The page holds the screen behind one boundary, `createHeadquarters` (D-36), as it holds the
 * screen Postać: an element of its own for the page to place, a first render that is synchronous,
 * `update(props)`, `focus()`, `enter()`, `leave()` and `dispose()`. The page calls them from an event
 * handler or the continuation of an answer, never from render or an effect. The screen performs nothing
 * itself: its acts go to the page through `controls`, which turns them into the simulation's calls.
 * The texts come from the pure functions of `team-lines.ts`, `character-status.ts`, which takes the
 * line of a character at the camp from `camp-lines.ts`, `waiting-lines.ts` and `away-report.ts`, and every name of the game's content from the data. Nothing runs when the module
 * is imported.
 *
 * Each entering of Siedziba opens „Drużyna”: the entry tells the screen of an entering with `enter()`,
 * which the registry's hook `placed` gives it, and of a leaving with `leave()`. A drawing again and the
 * item „Siedziba” of the bar on Siedziba, which changes no address, are no entering. An entering also
 * chooses the character of the camp picture anew and a leaving stops its painting (D-1691). What stands open in
 * the content of a tab, over the screen or in it, closes at a change of tab and at a leaving: a content
 * hands the boundary its way to close with `useClosesWithTab` (`tab-closers.ts`).
 */
import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import type { RefObject } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { BALANCE } from "../sim/data/balance.js";
import { ARCHETYPE_WINDOWS } from "../sim/hints.js";
import { CAMP_PICTURE } from "../sim/data/camp-scene.js";
import { placesTaken } from "../sim/places.js";
import type { CharacterId, GameState, Team } from "../sim/types.js";
import type { ItemId } from "../sim/data/items.js";
import type { PieceChoice } from "../sim/gear.js";
import {
  CHEST_FULL_TEXT,
  reportChestFull,
  reportSummary,
  type ReportSummary,
} from "./away-report.js";
import { isNewAction } from "./camp-figures.js";
import { CampOverview } from "./camp-view.js";
import { inCamp, statusLine } from "./character-status.js";
import { ReactButton } from "./controls/react-button.js";
import { ChestGrid } from "./chest-grid.js";
import { countedName } from "./counted-name.js";
import { ReactTabBar, type Tab } from "./controls/react-tab-bar.js";
import { CreditsWindow } from "./credits-section.js";
import { ResurrectionPlaque } from "./resurrection-plaque.js";
import { CharacterCreation, TeamCard } from "./team-cards.js";
import type { ArchetypeId } from "../sim/data/archetypes.js";
import {
  createTabClosers,
  TabClosersContext,
  useClosesWithTab,
  type TabClosers,
} from "./tab-closers.js";
import { firstPick } from "./send-lines.js";
import { resurrectionPlaque } from "./team-lines.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";
import { waitedLines, waitingLoopLine } from "./waiting-lines.js";

// The closers of the boundary stand in `tab-closers.ts`, so that the contents of the tabs take them from
// there; the screen gives them on, as it always has, to those that import them from it.
export { createTabClosers, useClosesWithTab, type TabClosers };

/** What the page gives the screen; every call of `update` gives it whole. */
export type HeadquartersProps = {
  /** The game state the screen draws. */
  state: GameState;
  /** The real moment of the clock's last reading, at which the plaque of the resurrection is drawn. */
  nowMs: number;
};

/** What the screen asks of the page; the page turns each into a call of the simulation. */
export type HeadquartersControls = {
  /** Creates a character of the given name, already trimmed and not empty, of the archetype picked (D-52). */
  create: (name: string, archetype: ArchetypeId) => void;
  /** Stops a character's earning loop at once. */
  stop: (characterId: CharacterId) => void;
  /** Closes the whole report after being away (D-246, D-1009). */
  closeReport: () => void;
  /** Takes the practice waiting at a character's earning loop with „Odbierz” (D-189). */
  takePractice: (characterId: CharacterId) => void;
  /** Throws a number of pieces of a counted item out of the chest (D-983). */
  discardCounted: (item: ItemId, count: number) => void;
  /** Throws the piece the player saw out of the chest (D-984). */
  discardPiece: (chosen: PieceChoice) => void;
  /** Sets how many pieces of a kind the camp leaves in the chest (D-1008). */
  setLeave: (item: ItemId, count: number) => void;
};

export type HeadquartersOptions = {
  controls: HeadquartersControls;
  props: HeadquartersProps;
};

export type Headquarters = {
  /** The screen with its element, for the page to place. */
  element: HTMLElement;
  /**
   * Draws the screen anew from what the page gives. A call whose game state and moment change
   * nothing the screen shows draws nothing.
   */
  update(props: HeadquartersProps): void;
  /** Moves keyboard focus to the screen's element. */
  focus(): void;
  /**
   * The player enters Siedziba, from another screen by a change of address: the tab „Drużyna” opens. A
   * drawing again and the item „Siedziba” of the bar on Siedziba are no entering.
   */
  enter(): void;
  /** The player leaves Siedziba: what stands open in the tabs, and the window „Autorzy grafiki”, close. */
  leave(): void;
  /** Unmounts the screen and takes it out of the page. */
  dispose(): void;
};

/** The tabs of the screen; one is chosen at a time. */
type TabKey = "team" | "chest";

/**
 * What the screen holds outside React: the chosen tab, the entering of Siedziba under way, and the
 * closers of what stands open in the tabs.
 */
export type Session = {
  closers: TabClosers;
  tab: () => TabKey;
  subscribe: (listener: () => void) => () => void;
  /** The number of the entering of Siedziba that shows, or null while it is not shown. */
  visit: () => number | null;
  subscribeVisit: (listener: () => void) => () => void;
  /** The player picks a tab: a pick of another tab closes what stands open. */
  pick: (next: TabKey) => void;
  enter: () => void;
  leave: () => void;
};

/** A value that tells its listeners of each change of it. */
function held<Value>(first: Value) {
  const listeners = new Set<() => void>();
  let value = first;
  return {
    value: () => value,
    set: (next: Value): void => {
      if (next === value) return;
      value = next;
      for (const listener of [...listeners]) listener();
    },
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

export function createSession(): Session {
  const closers = createTabClosers();
  const tab = held<TabKey>("team");
  const visit = held<number | null>(null);
  let entries = 0;
  return {
    closers,
    tab: tab.value,
    subscribe: tab.subscribe,
    visit: visit.value,
    subscribeVisit: visit.subscribe,
    pick(next) {
      if (next === tab.value()) return;
      closers.closeAll();
      tab.set(next);
    },
    enter() {
      closers.closeAll();
      entries += 1;
      visit.set(entries);
      tab.set("team");
    },
    leave() {
      closers.closeAll();
      visit.set(null);
    },
  };
}

/**
 * The plaque of the team's resurrection, at the right at the top of the tab „Drużyna” (D-217). Its
 * explanation lies over the screen, so it closes with the tab and at a leaving (D-502): the closer draws
 * the plaque anew under a new key, which takes its explanation down, since the plaque keeps whether it
 * stands open to itself.
 */
function TeamPlaque({ team, nowMs }: { team: Team; nowMs: number }) {
  const [round, setRound] = useState(0);
  useClosesWithTab(() => {
    setRound((now) => now + 1);
  });
  return (
    <div className="team-plaque">
      <ResurrectionPlaque key={round} team={team} nowMs={nowMs} />
    </div>
  );
}

/** The one sentence under the title that says what the place is (D-502). */
const TITLE_SENTENCE =
  "Tu wraca drużyna: postacie wyruszają stąd na wyprawy, a to, co przyniosą, trafia do skrzynki.";

/** The count under the name of the tab „Drużyna”: „1 postać”, „2 postacie”, „5 postaci”, „0 postaci” (D-502). */
function teamCounter(count: number): string {
  const noun = countedName(count, {
    one: "postać",
    few: "postacie",
    many: "postaci",
  });
  return `${count} ${noun}`;
}

type ReportProps = {
  state: Pick<GameState, "awayReport" | "team" | "camp">;
  onClose: () => void;
  sectionRef: RefObject<HTMLElement | null>;
};

/** The role the sentence of the report stands in, as its class. */
function toneOf({ danger, warning }: ReportSummary): string {
  if (danger) return "danger";
  return warning ? "warning" : "positive";
}

/**
 * The row of the report above the tabs (D-246, D-1009): the sentence that counts the earning loops, in
 * `danger` where one stopped and in `positive` otherwise, or with lines of the camp alone the sentence
 * of the camp, in `warning` where its work stood and in `positive` otherwise, „Skrzynka jest pełna.” in
 * `warning` where the chest is full, and one button „Zamknij” that closes the whole report; the lines of the
 * report stand in the cards of their characters. The row stays in the page, hidden and empty, while
 * the report holds no line.
 */
function AwayReport({ state, onClose, sectionRef }: ReportProps) {
  const summary = reportSummary(state);
  return (
    <section
      ref={sectionRef}
      className="headquarters-section away-report"
      hidden={summary === null}
    >
      {summary === null ? null : (
        <>
          <p className={`away-report-summary ${toneOf(summary)}`}>
            {summary.text}
          </p>
          {reportChestFull(state.team.chest) ? (
            <p className="away-report-full">{CHEST_FULL_TEXT}</p>
          ) : null}
          <ReactButton text="Zamknij" onClick={onClose} />
        </>
      )}
    </section>
  );
}

/**
 * The link „Autorzy grafiki”, the last thing of the screen: a secondary action, a button that has no address,
 * which opens the credits in a window over the screen and toggles it. The window closes with the tab and at
 * a leaving as the content of a tab does.
 */
function CreditsLink() {
  const link = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  useClosesWithTab(() => {
    setOpen(false);
  });
  return (
    <div className="headquarters-credits">
      <ReactButton
        kind="secondary"
        text="Autorzy grafiki"
        expanded={open}
        buttonRef={link}
        onClick={() => {
          // The window had the focus, which goes with it; a browser that gives a clicked button no focus
          // would leave it on the page.
          if (open) link.current?.focus();
          setOpen(!open);
        }}
      />
      {open ? (
        <CreditsWindow
          opener={link}
          onClose={() => {
            setOpen(false);
          }}
        />
      ) : null}
    </div>
  );
}

/**
 * The screen: the camp picture over the rest, and under it the title with its sentence, the report, the
 * bar of tabs with the cards of the team and of the chest, one of them shown, and the link of the credits
 * last.
 */
function HeadquartersView({
  controls,
  props,
  session,
}: {
  controls: HeadquartersControls;
  props: HeadquartersProps;
  session: Session;
}) {
  const { state, nowMs } = props;
  const reportSection = useRef<HTMLElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const tab = useSyncExternalStore(session.subscribe, session.tab);
  const visit = useSyncExternalStore(session.subscribeVisit, session.visit);

  // The focus goes to the chosen tab where what held it is gone, so the next key press reaches the tabs,
  // not the page's body.
  function focusChosenTab(): void {
    body.current
      ?.querySelector<HTMLElement>('.tabs [aria-pressed="true"]')
      ?.focus();
  }

  // „Zamknij” leaves the page with the report, and the focus goes to the chosen tab, since the heading of a
  // section that took it is no longer in the tab.
  function closeReport(): void {
    controls.closeReport();
    if (reportSection.current?.hidden === true) focusChosenTab();
  }

  const chest = state.team.chest;
  const characters = state.team.characters;
  // The step „Skrzynka” of the first visit lights up the button of that tab, which the shared bar of tabs draws, so
  // the mark is put on it after each drawing (D-482).
  useLayoutEffect(() => {
    const buttons =
      body.current?.querySelectorAll<HTMLElement>(".tabs > button");
    buttons?.[1]?.setAttribute(TUTORIAL_MARKS.element, "headquartersChestTab");
  });
  // The card that carries the mark of „Wybierz mapę →” is the first of a character that takes a pick (D-482).
  const pickCard = firstPick(state);
  const tabs: Tab<TabKey>[] = [
    {
      key: "team",
      text: "Drużyna",
      counter: { text: teamCounter(characters.length) },
    },
    {
      key: "chest",
      text: "Skrzynka",
      counter: {
        text: `${placesTaken(chest.pieces)} / ${BALANCE.chestCapacity}`,
      },
    },
  ];
  return (
    <TabClosersContext.Provider value={session.closers}>
      <CampOverview state={state} visit={visit} />
      <div
        className="headquarters card-stack"
        {...{ [TUTORIAL_MARKS.window]: ARCHETYPE_WINDOWS.join(" ") }}
      >
        <div className="headquarters-title">
          <h2>Siedziba</h2>
          <p className="headquarters-lead">{TITLE_SENTENCE}</p>
        </div>
        <AwayReport
          state={state}
          onClose={closeReport}
          sectionRef={reportSection}
        />
        <div className="headquarters-body" ref={body}>
          <div className="headquarters-tabs card-stack">
            <ReactTabBar tabs={tabs} chosen={tab} onPick={session.pick} />
            <section
              className="headquarters-section headquarters-team card card-stack"
              hidden={tab !== "team"}
              {...{ [TUTORIAL_MARKS.element]: "headquartersTeam" }}
            >
              {characters.length === 0 ? (
                <p className="headquarters-empty">
                  Drużyna nie ma jeszcze postaci.
                </p>
              ) : (
                <TeamPlaque team={state.team} nowMs={nowMs} />
              )}
              <ul className="team-list card-stack">
                {characters.map((character) => (
                  <TeamCard
                    key={character.id}
                    character={character}
                    state={state}
                    nowMs={nowMs}
                    pickMark={character.id === pickCard}
                    onStop={controls.stop}
                    onTake={controls.takePractice}
                  />
                ))}
                <CharacterCreation
                  key="creation"
                  emptyTeam={characters.length === 0}
                  archetypes={state.understanding.archetypes}
                  onCreate={controls.create}
                />
              </ul>
            </section>
            <section
              className="headquarters-section headquarters-chest card"
              hidden={tab !== "chest"}
            >
              <ChestGrid
                chest={chest}
                pieces={state.team.chestPieces}
                leaveAtLeast={state.camp.leaveAtLeast}
                focusTab={focusChosenTab}
                onLeave={controls.setLeave}
                onDiscardCounted={controls.discardCounted}
                onDiscardPiece={controls.discardPiece}
              />
            </section>
          </div>
          <CreditsLink />
        </div>
      </div>
    </TabClosersContext.Provider>
  );
}

/** Everything the screen draws, as the parts of the state it reads and the lines of the moment. */
type Drawn = {
  team: Team;
  /** The archetypes the Understanding holds, which the tile „+ nowa postać” offers (D-52). */
  archetypes: GameState["understanding"]["archetypes"];
  /** The character of the manual map run, going, paused or ended, or null: it is not in the camp (D-1690). */
  runCharacter: CharacterId | null;
  /** The line its card shows of that map run, with its minute and its end (D-447), or null. */
  runLine: string | null;
  /** The line its card shows of the journey, with its land, minute and end (D-1472), or null. */
  journeyLine: string | null;
  /**
   * The lines of the characters at the camp. The camp's state changes every game minute, these only
   * where a card says something else (D-447).
   */
  campLines: string;
  /** Which fire stands on the camp picture (D-1690). */
  fire: "out" | "low" | "full";
  /** The action under way of each character at the camp, whose start the picture shows (D-1690). */
  campActions: readonly GameState["camp"]["characters"][CharacterId]["current"][];
  /**
   * The lines of the waiting loops: the time waited changes with the moment, and who sees to a thing with a
   * program or with another character's work (D-244).
   */
  waitingLines: string;
  loops: GameState["loops"];
  stoppedLoops: GameState["stoppedLoops"];
  awayReport: GameState["awayReport"];
  /**
   * The lines of the camp in the report, and the numbers to leave, which the words of a stop name and
   * the details of a thing of the chest show.
   */
  campReport: GameState["camp"]["report"];
  leaveAtLeast: GameState["camp"]["leaveAtLeast"];
  /** The plaque of the resurrection with its explanation, as the moment gives it. */
  plaque: string;
};

/** The fire the camp picture shows with so many minutes of burning left (D-1690). */
function fireOf(minutes: number): Drawn["fire"] {
  if (minutes === 0) return "out";
  return minutes <= CAMP_PICTURE.fire.lowMinutes ? "low" : "full";
}

function drawnOf({ state, nowMs }: HeadquartersProps): Drawn {
  const atCamp = state.team.characters.filter(({ id }) => inCamp(state, id));
  return {
    team: state.team,
    archetypes: state.understanding.archetypes,
    runCharacter: state.run?.character.id ?? null,
    runLine:
      state.run === null ? null : statusLine(state, state.run.character.id),
    journeyLine:
      state.journey === undefined
        ? null
        : statusLine(state, state.journey.character.id),
    campLines: JSON.stringify(atCamp.map(({ id }) => statusLine(state, id))),
    fire: fireOf(state.camp.campfireMinutes),
    campActions: atCamp.map(
      ({ id }) => state.camp.characters[id]?.current ?? null,
    ),
    waitingLines: JSON.stringify(
      state.team.characters.map(({ id }) => {
        const loop = state.loops[id];
        return loop === undefined
          ? null
          : [waitingLoopLine(loop, nowMs), waitedLines(state, id)];
      }),
    ),
    loops: state.loops,
    stoppedLoops: state.stoppedLoops,
    awayReport: state.awayReport,
    campReport: state.camp.report,
    leaveAtLeast: state.camp.leaveAtLeast,
    plaque: JSON.stringify(resurrectionPlaque(state.team, nowMs)),
  };
}

/**
 * Whether two teams hold the same: every minute of the camp makes a new team of the same characters
 * and chest.
 */
function sameTeam(one: Team, other: Team): boolean {
  return (Object.keys(one) as (keyof Team)[]).every((key) =>
    key === "characters"
      ? one.characters.length === other.characters.length &&
        one.characters.every((own, index) => own === other.characters[index])
      : one[key] === other[key],
  );
}

/**
 * Whether no action of a character at the camp started or ended since the drawing of `one`: the
 * minutes left of a work alone change nothing the picture shows.
 */
function sameActions(one: Drawn, other: Drawn): boolean {
  return (
    one.campActions.length === other.campActions.length &&
    other.campActions.every((now, index) => {
      const before = one.campActions[index];
      return now === null || before === null
        ? now === before
        : !isNewAction(now, before);
    })
  );
}

function sameDrawn(one: Drawn, other: Drawn): boolean {
  return (
    sameTeam(one.team, other.team) &&
    one.archetypes === other.archetypes &&
    one.runCharacter === other.runCharacter &&
    one.runLine === other.runLine &&
    one.journeyLine === other.journeyLine &&
    one.campLines === other.campLines &&
    one.fire === other.fire &&
    sameActions(one, other) &&
    one.waitingLines === other.waitingLines &&
    one.loops === other.loops &&
    one.stoppedLoops === other.stoppedLoops &&
    one.awayReport === other.awayReport &&
    one.campReport === other.campReport &&
    one.leaveAtLeast === other.leaveAtLeast &&
    one.plaque === other.plaque
  );
}

/**
 * Builds the screen in an element of its own, for the page to place. The render is synchronous, so
 * the screen stands in the element when this returns. The screen is one root for as long as the
 * page keeps it, so the field of the name and the buttons keep their elements, their text and their
 * focus at every `update`; the page calls `update` at every change of the game state and every
 * reading of the clock, and a call that changes none of the parts of the state the screen reads,
 * nor the plaque of the resurrection, nor a line a card shows of the manual map run, of the journey, of
 * the camp or of a waiting loop, nor the fire or the start of an action the camp picture shows, draws
 * nothing, so a reading of the clock or a game minute at the camp that changes none of these costs the
 * screen nothing. The painter of the camp picture keeps its own beat and needs no drawing. The element takes focus when the page gives it, and stands outside the
 * keyboard's order otherwise.
 */
export function createHeadquarters(options: HeadquartersOptions): Headquarters {
  const element = document.createElement("div");
  element.className = "headquarters-host";
  element.tabIndex = -1;
  const root = createRoot(element);
  const session = createSession();
  let disposed = false;
  let drawn: Drawn | null = null;
  function draw(props: HeadquartersProps): void {
    const next = drawnOf(props);
    if (drawn !== null && sameDrawn(drawn, next)) return;
    drawn = next;
    flushSync(() => {
      root.render(
        <HeadquartersView
          controls={options.controls}
          props={props}
          session={session}
        />,
      );
    });
  }
  draw(options.props);
  return {
    element,
    update(props: HeadquartersProps): void {
      if (!disposed) draw(props);
    },
    focus(): void {
      element.focus();
    },
    enter(): void {
      if (!disposed) flushSync(() => session.enter());
    },
    leave(): void {
      if (!disposed) flushSync(() => session.leave());
    },
    dispose(): void {
      disposed = true;
      root.unmount();
      element.remove();
    },
  };
}
