/**
 * The screen Postać (D-445, D-446, D-447, D-199, D-200, D-217, D-218, D-244, D-245, D-276, D-280, D-287): at its
 * top the link „← Siedziba” to Siedziba, and under it across the content the header card of the character
 * (D-446): its picture (`character-portrait.tsx`), the name as the title of the screen, one line with the
 * generation from 2 up, the archetype's icon and name and, after the dot „●”, what the character does
 * (D-447), under it at a character whose earning loop waits for its whole set the line of each thing it waits
 * for and of its work at the camp (D-244), the line of a stop under it, the plaque of the resurrection (`resurrection-plaque.tsx`,
 * D-217) and, at the right, the one button of the character's state: the main button „Wybierz mapę →” at the
 * camp, „Zatrzymaj” in an earning loop, one that waits at the camp included, none in a manual map run, and at
 * its bottom, across the card, the two
 * lists of the programs assigned to the character (`character-programs.tsx`, D-170). Under the card stand the bar of tabs
 * „Wyposażenie”, with „{n} z {m} miejsc” under its name, and, once a tree is known, „Umiejętności”, with its
 * counter (D-446, D-199, D-276), and under the bar the content of the tab chosen, directly, with no card and no
 * heading of a section round or in it, since the name of the tab is that heading (D-287): the figure of the character
 * and the tiles of its gear (`character-gear.tsx`) or the rows of its trees (`character-trees.tsx`, D-499).
 * Both contents stay in the page and the one not chosen is hidden, so an open pick of a tile and the open
 * trees stay through a change of tab; the screen is built anew at each entering of it, also from one
 * character to another (`character-entry.ts`), and so opens „Wyposażenie” with no tile chosen and the trees
 * folded. The explanation of the plaque lies over the screen and goes with the screen, which the page takes
 * down at a leaving, so the plaque keeps whether it stands open to itself. The page holds the screen behind one
 * boundary, `createCharacterScreen` (D-36): an element of its own for the page to place, a first render
 * that is synchronous, `update(props)` and `dispose()`. The page calls them from an event handler or the
 * continuation of an answer, never from render or an effect. For the steps of the first visit (D-482) the screen
 * marks the header card, the content of the tab „Wyposażenie” and „Wybierz mapę →` with the attributes of the layer
 * of the tutorial, and, given the tracker of the hints, picks „Wyposażenie” while its step stands (D-522). For the
 * window of the first skills (D-523) it marks the area of the tabs while the tab „Umiejętności” stands, tells the
 * tracker that an entry with that tab goes on, and picks the tab where the button of the window says so. Its acts go to the page through `onBuy` for a
 * purchase, `onTakeBack` for the take-back of a rank (D-492), `onStop` for a stop, and, for the gear, `onPutOn` and `onTakeOff`:
 * putting a piece of the chest on a slot and taking the piece of a slot off (D-461), and for the assigned
 * programs `onPickProgram` and `onPickCampProgram`. Nothing runs when the
 * module is imported.
 */
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { ARCHETYPES, archetypeNote } from "../sim/data/archetypes.js";
import type { GearSlot } from "../sim/data/gear.js";
import { HINTS, type HintElement, type HintId } from "../sim/data/hints.js";
import type { ItemId } from "../sim/data/items.js";
import { SKILLS, type BranchId, type SkillId } from "../sim/data/skills.js";
import { waitingPractice } from "../sim/loop.js";
import { runOfLoop } from "../sim/loop-state.js";
import type { PieceChoice } from "../sim/gear.js";
import { purchaseOpen } from "../sim/skills.js";
import type { Character, CharacterId, GameState } from "../sim/types.js";
import { CharacterGear, gearCounter } from "./character-gear.js";
import { CharacterPortrait } from "./character-portrait.js";
import {
  CharacterPrograms,
  type CharacterProgramsActs,
} from "./character-programs.js";
import { inCamp, statusLine } from "./character-status.js";
import { CharacterTrees, skillsCounter } from "./character-trees.js";
import { ResurrectionPlaque } from "./resurrection-plaque.js";
import { screenAddress } from "./screen-address.js";
import { generationLabel, loopLine, stoppedLoopLine } from "./team-lines.js";
import { ReactButton } from "./controls/react-button.js";
import { ReactTabBar, type Tab } from "./controls/react-tab-bar.js";
import { TUTORIAL_EVENTS, TUTORIAL_MARKS } from "./tutorial-layer.js";
import { waitedLines, waitingLoopLine } from "./waiting-lines.js";
import type { StandingHint, TutorialTracker } from "./tutorial-tracker.js";

/** What the page gives the screen; every call of `update` gives it whole. */
export type CharacterScreenProps = {
  /** The game state the screen draws. */
  state: GameState;
  /** The real moment of the clock's last reading, at which the plaque of the resurrection is drawn. */
  nowMs: number;
  /** The character the screen shows, by its number (D-56). */
  characterId: CharacterId;
};

export type CharacterScreenOptions = CharacterProgramsActs & {
  /** Called when the player buys a branch rank of the character. */
  onBuy: (branch: BranchId) => void;
  /** Called when the player takes back the last bought rank of a branch of the character (D-492). */
  onTakeBack: (branch: BranchId) => void;
  /** Called when the player stops the character's earning loop. */
  onStop: () => void;
  /** Called when the player picks an item of the chest for a slot of the character's gear (D-461). */
  onPutOn: (slot: GearSlot, item: ItemId, chosen?: PieceChoice) => void;
  /** Called when the player takes the piece of a slot of the character's gear off (D-461). */
  onTakeOff: (slot: GearSlot) => void;
  /**
   * The tracker of the hints of the tutorial, which the screen reads to see whether the step „Wyposażenie”
   * stands (D-522) and tells that an entry with the tab „Umiejętności” goes on (D-523); a screen built without it
   * has no step to follow and no window to give.
   */
  hints?: Pick<TutorialTracker, "standing" | "subscribe" | "report">;
  props: CharacterScreenProps;
};

export type CharacterScreen = {
  /** The screen with its element, for the page to place. */
  element: HTMLElement;
  /** Draws the screen anew from what the page gives. */
  update(props: CharacterScreenProps): void;
  /** Moves keyboard focus to the screen, for the page to call when „Zakończ” opens it. */
  focus(): void;
  /** Unmounts the screen and takes it out of the page. */
  dispose(): void;
};

type CharacterViewProps = Omit<CharacterScreenOptions, "props"> & {
  props: CharacterScreenProps;
};

/** The attribute that names `element` as the one a step of the tutorial lights up (D-482). */
function lit(element: HintElement): Record<string, string> {
  return { [TUTORIAL_MARKS.element]: element };
}

/** The element the step that stands lights up, or null where no step of a path stands. */
function litBy(standing: StandingHint | null): HintElement | null {
  if (standing === null) return null;
  const def = HINTS[standing.id];
  return def.kind === "steps" ? def.steps[standing.step ?? 0].element : null;
}

/** What the screen reads of the tracker where it is built without one: no step ever stands. */
const NO_HINTS: NonNullable<CharacterScreenOptions["hints"]> = {
  standing: () => null,
  subscribe: () => () => undefined,
  report: () => undefined,
};

/** The window of the first skills (D-523), which the tab „Umiejętności” stands with. */
const SKILLS_WINDOW: HintId = "skillsWindow";

/** What the header card needs: the character, the game state, the real moment of the reading, the stop and the picks of a program. */
type HeaderProps = CharacterProgramsActs & {
  character: Character;
  state: GameState;
  nowMs: number;
  onStop: () => void;
};

/**
 * The header card of the character (D-446), a card across the content: the picture at the left, beside
 * it the name as the title of the screen and under it the line of the facts — „pokolenie {n} · ” from 2
 * up, the archetype's icon and name, and after „ · ” and the dot „●” the line of what the character does
 * (D-447) — then, where its loop waits, what it waits for and its work at the camp (D-244), the line of a
 * stop, where the character stopped an earning loop (D-245), and the
 * plaque of the resurrection (D-217). At the right stands the one button of the state: „Wybierz mapę →”
 * at the camp, „Zatrzymaj” in an earning loop, a waiting one included, none in a manual map run; under the facts, across the
 * card, in the phone layout. At the bottom, across the card, stand the lists of the two programs assigned to
 * the character. The dot stands in `positive` while the character is away from the camp
 * (D-447), and hides from a reader of the screen, since the line names the state.
 *
 * Once „Zatrzymaj” takes its button away, the focus moves on to „Wybierz mapę →”, which stands in its
 * place; a refused stop leaves the button, and its focus, where they stand (styleguide, "Focus does not
 * fall to the page"). The name of the character takes the focus only where no such link stands.
 */
function CharacterHeader({
  character,
  state,
  nowMs,
  onStop,
  onPickProgram,
  onPickCampProgram,
}: HeaderProps) {
  const name = useRef<HTMLHeadingElement>(null);
  const stop = useRef<HTMLButtonElement>(null);
  const maps = useRef<HTMLAnchorElement>(null);
  const archetype = ARCHETYPES[character.archetypeId];
  const generation = generationLabel(character.generation);
  const loop = state.loops[character.id];
  const status = statusLine(state, character.id);
  const waitingLine = loop === undefined ? null : waitingLoopLine(loop, nowMs);
  const line = loop === undefined ? status : (waitingLine ?? loopLine(loop));
  const stoppedPractice =
    loop === undefined ? state.stoppedLoops[character.id] : undefined;
  const camp = inCamp(state, character.id);
  const act =
    loop !== undefined ? (
      <ReactButton
        text="Zatrzymaj"
        kind="destructive"
        label={`Zatrzymaj: ${character.name}`}
        buttonRef={stop}
        onClick={() => {
          onStop();
          if (stop.current === null) (maps.current ?? name.current)?.focus();
        }}
      />
    ) : camp ? (
      <a
        ref={maps}
        className="button main large"
        href={screenAddress({ kind: "maps" })}
        {...lit("characterPickMap")}
      >
        Wybierz mapę →
      </a>
    ) : null;
  return (
    <section className="card character-header" {...lit("characterHeaderCard")}>
      <CharacterPortrait
        archetypeId={character.archetypeId}
        size="head"
        gear={character.gear}
      />
      <div className="character-header-who">
        <h2 ref={name} tabIndex={-1} className="character-screen-name">
          {character.name}
        </h2>
        <p className="character-screen-facts">
          {generation === null ? null : (
            <>
              <span className="character-screen-generation">{generation}</span>
              {" · "}
            </>
          )}
          <span className="character-screen-archetype">
            <span
              className="icon-mask"
              aria-hidden="true"
              style={
                {
                  "--icon": `url("/icons/${archetype.icon}.svg")`,
                } as CSSProperties
              }
            />
            {archetype.name}
          </span>
          {line === null ? null : (
            <>
              {" · "}
              <span
                className={
                  camp
                    ? "character-screen-doing"
                    : "character-screen-doing active"
                }
              >
                <span className="character-screen-dot" aria-hidden="true">
                  ●
                </span>{" "}
                <span className="character-screen-state">{line}</span>
              </span>
            </>
          )}
        </p>
        {waitingLine === null ? null : (
          <>
            <HeaderWaited state={state} characterId={character.id} />
            <p className="character-screen-camp">{status}</p>
          </>
        )}
        {stoppedPractice === undefined ? null : (
          <p className="character-screen-stopped">
            {stoppedLoopLine(stoppedPractice)}
          </p>
        )}
        <div className="character-header-plaque">
          <ResurrectionPlaque team={state.team} nowMs={nowMs} />
        </div>
      </div>
      {act === null ? null : <div className="character-header-act">{act}</div>}
      <CharacterPrograms
        character={character}
        state={state}
        onPickProgram={onPickProgram}
        onPickCampProgram={onPickCampProgram}
      />
    </section>
  );
}

/** What a waiting character waits for, a line for each thing with the hint on the camp's use (D-244). */
function HeaderWaited({
  state,
  characterId,
}: {
  state: GameState;
  characterId: CharacterId;
}) {
  return (
    <ul className="character-screen-waited">
      {waitedLines(state, characterId).map(({ text, warning, hint }) => (
        <li key={text} className={warning ? "warning" : undefined}>
          <span className="character-screen-waited-thing">{text}</span>
          {hint === null ? null : (
            <span className="character-screen-waited-hint">{hint}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

/** The tabs of the screen; one is chosen at a time. */
type TabKey = "gear" | "skills";

/**
 * The screen: the header card of the character, and under it the bar of tabs with the content of each, one
 * of them shown. The chosen tab is the screen's own state, which a new build of the screen starts at the gear.
 */
function CharacterView({
  onBuy,
  onTakeBack,
  onStop,
  onPutOn,
  onTakeOff,
  onPickProgram,
  onPickCampProgram,
  hints = NO_HINTS,
  props,
}: CharacterViewProps) {
  const [chosen, setChosen] = useState<TabKey>("gear");
  // The step „Wyposażenie” lights up the content of its tab, which stands only while that tab is picked: while the
  // step stands the screen picks the tab, and the tab stays picked after the steps (D-522). The pick is made while
  // drawing, as a state that follows what the tracker says, so no draw shows the step over a hidden tab.
  const standing = useSyncExternalStore(hints.subscribe, hints.standing);
  if (litBy(standing) === "characterEquipment" && chosen !== "gear")
    setChosen("gear");
  const { state, nowMs, characterId } = props;
  const character = state.team.characters.find(
    (entry) => entry.id === characterId,
  );
  // The trees the character's archetype may grow that the player knows (D-199).
  const trees =
    character === undefined
      ? []
      : (Object.keys(SKILLS) as SkillId[]).filter(
          (id) =>
            state.understanding.trees.includes(id) &&
            (
              ARCHETYPES[character.archetypeId]
                .predispositions as readonly SkillId[]
            ).includes(id),
        );
  const hasTab = trees.length > 0;
  // The window of the first skills stands with the tab, at an entry to the screen on which the tab stands: the screen
  // tells the tracker that such an entry goes on while the tab stands, and that it is over when it does not (D-523).
  useEffect(() => {
    if (!hasTab) return undefined;
    hints.report({ skillsEntry: true });
    return () => hints.report({ skillsEntry: false });
  }, [hints, hasTab]);
  // The button of that window, „Pokaż umiejętności”, picks the tab; the layer sends the event to the marked element.
  const tabsArea = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const area = tabsArea.current;
    if (area === null) return undefined;
    const pick = (): void => setChosen("skills");
    area.addEventListener(TUTORIAL_EVENTS.showSkills, pick);
    return () => area.removeEventListener(TUTORIAL_EVENTS.showSkills, pick);
  }, [hasTab]);
  if (character === undefined) return null;

  const loop = state.loops[characterId];
  // The sentence the archetype holds for this tab, above its trees; none where the archetype holds none.
  const note = archetypeNote(character.archetypeId);

  // The tab „Umiejętności” stands from the first known tree; before it the gear is the one tab.
  const tabs: Tab<TabKey>[] = [
    {
      key: "gear",
      text: "Wyposażenie",
      counter: { text: gearCounter(character) },
    },
    ...(trees.length === 0
      ? []
      : [
          {
            key: "skills" as const,
            text: "Umiejętności",
            counter: skillsCounter(character, trees),
          },
        ]),
  ];
  const shown: TabKey = trees.length === 0 ? "gear" : chosen;

  return (
    <div className="character-screen">
      <a
        className="character-screen-back"
        href={screenAddress({ kind: "headquarters" })}
      >
        ← Siedziba
      </a>
      <CharacterHeader
        character={character}
        state={state}
        nowMs={nowMs}
        onStop={onStop}
        onPickProgram={onPickProgram}
        onPickCampProgram={onPickCampProgram}
      />
      <div
        ref={tabsArea}
        className="character-tabs card-stack"
        {...(hasTab ? { [TUTORIAL_MARKS.window]: SKILLS_WINDOW } : {})}
      >
        <ReactTabBar tabs={tabs} chosen={shown} onPick={setChosen} />
        <section
          className="character-tab"
          hidden={shown !== "gear"}
          {...lit("characterEquipment")}
        >
          <CharacterGear
            character={character}
            state={state}
            onLoopRun={loop !== undefined && runOfLoop(loop) !== null}
            onPutOn={onPutOn}
            onTakeOff={onTakeOff}
          />
        </section>
        {trees.length === 0 ? null : (
          <section className="character-tab" hidden={shown !== "skills"}>
            {note === undefined ? null : (
              <p className="character-screen-skills-note">{note}</p>
            )}
            <CharacterTrees
              character={character}
              trees={trees}
              waiting={loop === undefined ? {} : waitingPractice(loop)}
              run={state.run?.character.id === characterId ? state.run : null}
              purchaseOpen={purchaseOpen(state)}
              onBuy={onBuy}
              onTakeBack={onTakeBack}
            />
          </section>
        )}
      </div>
    </div>
  );
}

/**
 * Builds the screen in an element of its own, for the page to place. The render is synchronous, so
 * the screen stands in the element when this returns. Each screen is a new root: nothing it holds
 * outlives `dispose()`. The element takes focus when the page gives it, as the screen a change of
 * screen opens, and stands outside the keyboard's order otherwise.
 */
export function createCharacterScreen(
  options: CharacterScreenOptions,
): CharacterScreen {
  const element = document.createElement("div");
  element.className = "character-screen-host";
  element.tabIndex = -1;
  const root = createRoot(element);
  let disposed = false;
  function draw(props: CharacterScreenProps): void {
    flushSync(() => {
      root.render(
        <CharacterView
          onBuy={options.onBuy}
          onTakeBack={options.onTakeBack}
          onStop={options.onStop}
          onPutOn={options.onPutOn}
          onTakeOff={options.onTakeOff}
          onPickProgram={options.onPickProgram}
          onPickCampProgram={options.onPickCampProgram}
          {...(options.hints === undefined ? {} : { hints: options.hints })}
          props={props}
        />,
      );
    });
  }
  draw(options.props);
  return {
    element,
    update(props: CharacterScreenProps): void {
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
