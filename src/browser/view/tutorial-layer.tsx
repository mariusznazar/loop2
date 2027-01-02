/**
 * The layer of the tutorial over the page (D-482, D-501, D-407): a root of React of its own, made by the game view
 * and gone with it, which draws the one hint the tracker of the hints says stands (`tutorial-tracker.ts`) with the
 * shared step or the shared window (`controls/react-tutorial-step.tsx`, `controls/react-tutorial-window.tsx`). The
 * words of a hint stand in the game's data; the layer writes them with the name of the character the screen speaks
 * of in place of `{imię}`, the nominative alone (D-530), and keeps the roles of their parts. On the screen of a
 * journey a hint that says „w tym przejściu” says „w tej podróży”.
 *
 * A screen marks what a hint needs on the page with attributes, which `TUTORIAL_MARKS` names: `data-tutorial` on
 * the element a step lights up, with the element's name from the data, a space between two names where one header
 * carries two hints; `data-tutorial-clear` on a zone a step
 * keeps clear; `data-tutorial-window` on an element that stands while the screen of a window stands, with the
 * identifiers of the windows that stand over it, a space between two. The page marks, by `data-tutorial-reach`,
 * the parts a modal hint takes out of reach: the menu bar and the block of the screens; the row of warnings under
 * the bar carries no mark, so it stays light. The one control let into reach is the „Zamknij” of a sentence of a
 * loss, which stands over every screen and closes that sentence alone (D-529). A hint whose element or window
 * mark is not on the screen, or is hidden, does not stand: nothing is drawn for it and it does not count as
 * shown (D-525). The layer tells the
 * tracker which elements are on the screen and not hidden each time that changes, and that a hint it drew has
 * stood.
 *
 * The buttons: „Dalej”, „Pomiń” and „Rozumiem” go through the tracker; „Dodaj: Zawsze → Eksploruj” writes the
 * first rule into the game and „▶ Wznów” resumes the map run, then both go on through the tracker; „Pokaż
 * umiejętności” sends `TUTORIAL_EVENTS.showSkills` to the element that carries the window's mark, so that the
 * screen Postać picks the tab, and then goes on through the tracker. The window that opens a new part of the game
 * has the picture of the camp at its top (`tutorial-picture.tsx`, D-272), and the window of an archetype met on a
 * map the figure of a new character of it (`archetype-picture.tsx`, D-1019); the window of the first map run has
 * the drawing of the loop under its title (`tutorial-loop.tsx`); the window of the first bracket has the example
 * of its frames at its top, drawn from the example of the data (`tutorial-bracket.tsx`, D-524). „Dalej” of the
 * step that lights up the first region of the catalogue of Mapy opens the page of a map, where the next steps
 * stand (D-521). The step of the animation of the pick plays the animation each time it comes to stand, with the
 * map run held in its pause (D-518, D-525); „Pokaż jeszcze raz” plays it from the top, and „Rozumiem” stops it,
 * through the state of the screen of a map run, and closes the step. Nothing runs when the module is imported.
 */
import {
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import type { ArchetypeId } from "../sim/data/archetypes.js";
import {
  HINTS,
  NAME_PLACE,
  WINDOW_KIND,
  type HintAct,
  type HintBracketWindow,
  type HintButton,
  type HintDef,
  type HintElement,
  type HintId,
  type HintLongGroupAdvice,
  type HintMoment,
  type HintSameRulesAdvice,
  type HintText,
} from "../sim/data/hints.js";
import { setPaused } from "../sim/game.js";
import { writeFirstRule } from "../sim/tutorial.js";
import type { GameState } from "../sim/types.js";
import { standingText } from "../sim/hints.js";
import { ArchetypePicture } from "./archetype-picture.js";
import {
  CLEAR_MARK,
  ReactTutorialStep,
} from "./controls/react-tutorial-step.js";
import { ReactTutorialWindow } from "./controls/react-tutorial-window.js";
import { playPickHeld } from "./pick-pause.js";
import type { RunScreenState } from "./run-screen-state.js";
import { screenAddress } from "./screen-address.js";
import type { Screen } from "./screen-address.js";
import type { StateStore } from "./state-store.js";
import { sharedConditionAdvice } from "./shared-condition-words.js";
import { longGroupText, sameRulesText } from "./program-advice-words.js";
import { stripLines } from "./strip-lines.js";
import { TutorialBracket } from "./tutorial-bracket.js";
import { TutorialLoop } from "./tutorial-loop.js";
import { TutorialPicture } from "./tutorial-picture.js";
import type { StandingHint, StepCounter } from "./tutorial-tracker.js";
import {
  isSameRulesAdvice,
  isSharedAdvice,
  type HeldAdvice,
} from "./tutorial-shared.js";

/** The attributes a screen and the page put on the page for the tutorial. */
export const TUTORIAL_MARKS = {
  /**
   * On the element a step lights up: the element's name from the data, or several names with a space between two, since
   * one header may carry two hints.
   */
  element: "data-tutorial",
  /** On a zone a step keeps clear. */
  clear: CLEAR_MARK,
  /**
   * On an element that stands while the screen of a window stands: the identifiers of its windows, a space between
   * two.
   */
  window: "data-tutorial-window",
  /** On a part of the page a modal hint takes out of reach: set by the page. */
  reach: "data-tutorial-reach",
} as const;

/**
 * The events the layer sends to the element that carries the mark of a window when the player presses its button,
 * so that the screen the window stands over does what the button leads to: `showSkills`, the button of the window of
 * the first skills, for the screen Postać to pick the tab „Umiejętności”. The window closes after it.
 */
export const TUTORIAL_EVENTS = {
  showSkills: "tutorial-show-skills",
} as const;

/** What the layer needs of the game: its state, its acts and the tracker of its hints. */
export type TutorialLayerGame = Pick<
  StateStore,
  "get" | "act" | "hints" | "outing"
>;

export type TutorialLayerOptions = {
  readonly game: TutorialLayerGame;
  /** The play of the animation of the pick, which the step of the animation starts and stops (D-518). */
  readonly pick: Pick<RunScreenState, "playPick" | "stopPick">;
  /** The element the screens stand in: the layer reads the marks of the screens there. */
  readonly gameElement: HTMLElement;
  /** The screen the registry shows now, which the name a hint speaks of is taken from. */
  readonly screen: () => Screen | null;
};

export type TutorialLayer = {
  /**
   * The registry shows another screen: the layer reads `screen` again, since the name a hint speaks of
   * is the one of the character of that screen.
   */
  screenMoved(): void;
  /** Stops watching the page, unmounts the layer and takes whatever it drew out of the page. */
  dispose(): void;
};

/** The marks found on the page now. */
type Marks = {
  /** By name, the first shown element of the document that carries the name. */
  readonly elements: ReadonlyMap<string, HTMLElement>;
  /** By identifier, the first shown element whose mark names the window. */
  readonly windows: ReadonlyMap<string, HTMLElement>;
  /** The zones a step keeps clear. */
  readonly clear: readonly HTMLElement[];
};

/** The marks and what listens to them. */
type MarksStore = {
  readonly get: () => Marks;
  readonly subscribe: (listener: () => void) => () => void;
  readonly dispose: () => void;
};

const NO_PARTS: readonly HTMLElement[] = [];

/** The names of the elements the data's hints stand at, each once. */
const ELEMENT_NAMES: readonly HintElement[] = [
  ...new Set(
    (Object.values(HINTS) as readonly HintDef[]).flatMap(
      (def): HintElement[] => {
        if (def.kind === "steps") return def.steps.map((step) => step.element);
        if (def.kind === "advice" || def.kind === "programAdvice")
          return [def.element];
        if (def.kind === "step" || def.kind === "animation")
          return [
            def.element,
            ...(def.secondPlace === undefined ? [] : [def.secondPlace.element]),
          ];
        return [];
      },
    ),
  ),
];

/**
 * Whether `element` is in the document and rendered: neither it nor an element above it has `display: none`, as
 * `hidden` gives.
 */
function isShown(element: HTMLElement): boolean {
  if (!element.isConnected) return false;
  const view = element.ownerDocument.defaultView;
  for (
    let node: Element | null = element;
    node !== null;
    node = node.parentElement
  ) {
    if (view?.getComputedStyle(node).display === "none") return false;
  }
  return true;
}

/** The shown marks on the page under `root`. */
function scanMarks(root: HTMLElement): Marks {
  const elements = new Map<string, HTMLElement>();
  const windows = new Map<string, HTMLElement>();
  const marked = root.querySelectorAll<HTMLElement>(
    `[${TUTORIAL_MARKS.element}], [${TUTORIAL_MARKS.window}]`,
  );
  for (const element of marked) {
    if (!isShown(element)) continue;
    const names =
      element.getAttribute(TUTORIAL_MARKS.element)?.split(" ") ?? [];
    for (const name of names)
      if (name !== "" && !elements.has(name)) elements.set(name, element);
    const over = element.getAttribute(TUTORIAL_MARKS.window)?.split(" ") ?? [];
    for (const window of over)
      if (!windows.has(window)) windows.set(window, element);
  }
  const clear = [
    ...root.querySelectorAll<HTMLElement>(`[${TUTORIAL_MARKS.clear}]`),
  ];
  return { elements, windows, clear };
}

/** Whether two maps hold the same keys with the same elements. */
function sameMap(
  one: ReadonlyMap<string, HTMLElement>,
  other: ReadonlyMap<string, HTMLElement>,
): boolean {
  return (
    one.size === other.size &&
    [...one].every(([key, element]) => other.get(key) === element)
  );
}

function sameMarks(one: Marks, other: Marks): boolean {
  return (
    sameMap(one.elements, other.elements) &&
    sameMap(one.windows, other.windows) &&
    one.clear.length === other.clear.length &&
    one.clear.every((zone, index) => other.clear[index] === zone)
  );
}

/** The attributes of the marks of a screen, and a selector of an element that carries any of them. */
const MARK_ATTRIBUTES: readonly string[] = [
  TUTORIAL_MARKS.element,
  TUTORIAL_MARKS.window,
  TUTORIAL_MARKS.clear,
];
const MARKED = MARK_ATTRIBUTES.map((name) => `[${name}]`).join(", ");

/** Whether `node` is a marked element or an element that holds one. */
function holdsMarks(node: Node): boolean {
  if (node.nodeType !== 1) return false;
  const element = node as Element;
  return element.matches(MARKED) || element.querySelector(MARKED) !== null;
}

/**
 * Whether the change `record` tells of can add, take away, hide or show a marked element: a mark's attribute changed,
 * an attribute of a marked element or of one that holds one, or such an element added or taken away. A change that
 * touches none, such as a drawing of the clock of a map run, needs no scan, which reads the style of every marked
 * element and of each element above it.
 */
function touchesMarks(record: MutationRecord): boolean {
  if (record.type === "attributes")
    return (
      MARK_ATTRIBUTES.includes(record.attributeName ?? "") ||
      holdsMarks(record.target)
    );
  return [...record.addedNodes, ...record.removedNodes].some(holdsMarks);
}

/**
 * Watches the marks under `root`: each change of the page that can add, take away, hide or show a marked
 * element makes a new scan, and a scan that finds other marks calls `changed` and tells the listeners. A change
 * of the size of the window makes one too, since a rule of the phone layout hides and shows elements with no
 * change in the page when the window crosses 1280 px (D-396); and where `root` was out of the document at the last
 * scan and is in it now, the first change inside it makes one, whatever it touches.
 */
function watchMarks(
  root: HTMLElement,
  changed: (marks: Marks) => void,
): MarksStore {
  let marks = scanMarks(root);
  let scannedInDocument = root.isConnected;
  const listeners = new Set<() => void>();
  const view = root.ownerDocument.defaultView;
  const Observer = view?.MutationObserver;
  const rescan = (): void => {
    scannedInDocument = root.isConnected;
    const next = scanMarks(root);
    if (sameMarks(marks, next)) return;
    marks = next;
    changed(next);
    for (const listener of [...listeners]) listener();
  };
  const observer =
    typeof Observer === "function"
      ? new Observer((records) => {
          const arrived = !scannedInDocument && root.isConnected;
          if (arrived || records.some(touchesMarks)) rescan();
        })
      : null;
  observer?.observe(root, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["hidden", "class", "style", ...MARK_ATTRIBUTES],
  });
  view?.addEventListener("resize", rescan);
  return {
    get: () => marks,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    dispose: () => {
      observer?.disconnect();
      view?.removeEventListener("resize", rescan);
    },
  };
}

/**
 * The name of the character the screen speaks of: that of the screen Postać, of the map run or of the journey, else
 * of the map run going on.
 */
function characterName(state: GameState, screen: Screen | null): string | null {
  const id =
    screen !== null &&
    (screen.kind === "character" ||
      screen.kind === "run" ||
      screen.kind === "journey")
      ? screen.characterId
      : state.run?.character.id;
  if (id === undefined) return null;
  return state.team.characters.find((one) => one.id === id)?.name ?? null;
}

/** What every drawing holds: the hint, what its buttons do and its words, but for the text. */
type Common = {
  readonly id: HintId;
  readonly act: (act: HintAct) => void;
  readonly heading: string;
  readonly title: string;
  readonly buttons: { main: HintButton; side?: HintButton };
};

/** A step, lit at its element. */
type StepPart = {
  readonly kind: "step";
  readonly key: string;
  readonly element: HTMLElement;
  readonly later: boolean;
  readonly text: HintText;
  /** A text that holds a name the player typed stands as it is: no place of a name is looked for in it. */
  readonly asTyped?: boolean;
};

/** A window, standing over the element that carries its mark. */
type WindowPart = {
  readonly kind: typeof WINDOW_KIND;
  readonly key: string;
  readonly home: HTMLElement;
  readonly text?: HintText;
  readonly points?: readonly HintText[];
  readonly note?: HintText;
  /** The four lines of the drawing of the loop, where the window has it. */
  readonly loop?: readonly [string, string, string, string];
  /** The example of frames of the window of the first bracket, which the window carries at its top. */
  readonly example?: HintBracketWindow["example"];
  /**
   * The picture at the top of the window (D-272): the camp where it opens a new part of the game, the archetype
   * it introduces, and none elsewhere.
   */
  readonly picture: "camp" | { readonly archetype: ArchetypeId } | null;
};

/** What the layer draws of the hint that stands, its words written with the name. */
type Drawing = Common & (StepPart | WindowPart);

/** The heading of a path's step with its place among the steps of the path, „Samouczek · 2 z 6”. */
function numbered(heading: string, counter: StepCounter | null): string {
  return counter === null
    ? heading
    : `${heading} · ${counter.number} z ${counter.of}`;
}

/** The picture at the top of the window of a moment. */
function pictureOf(moment: HintMoment): WindowPart["picture"] {
  if (moment.kind === "archetypeMet") return { archetype: moment.archetype };
  return moment.kind === "skillsTab" ? "camp" : null;
}

/** What stands at the top of a window: its picture, or the example of the window of the first bracket. */
function topOf(part: WindowPart, state: GameState): ReactNode {
  if (part.picture === "camp") return <TutorialPicture state={state} />;
  if (part.picture !== null)
    return <ArchetypePicture archetypeId={part.picture.archetype} />;
  return part.example === undefined ? undefined : (
    <TutorialBracket example={part.example} />
  );
}

/**
 * The text of an advice of a program's layout (D-1190, D-1191) that stands, or null where the advice held is of
 * another kind than the hint speaks of.
 */
function programAdviceText(
  def: HintSameRulesAdvice | HintLongGroupAdvice,
  advice: HeldAdvice,
): string | null {
  if ("texts" in def)
    return isSameRulesAdvice(advice) ? sameRulesText(advice, def) : null;
  return isSameRulesAdvice(advice) || isSharedAdvice(advice)
    ? null
    : longGroupText(advice.count, def);
}

/**
 * The step or window of `def` that stands: its parts, or null where its element or window mark is not on the
 * screen.
 */
function partOf(
  standing: StandingHint,
  def: HintDef,
  found: Marks,
  counter: StepCounter | null,
  state: GameState,
): { common: Omit<Common, "id" | "act">; part: StepPart | WindowPart } | null {
  const { id } = standing;
  switch (def.kind) {
    case "steps": {
      const place = standing.step ?? 0;
      const step = def.steps[place];
      const element = found.elements.get(step.element);
      if (element === undefined) return null;
      return {
        common: {
          heading: numbered(def.heading, counter),
          title: step.title,
          buttons: step.buttons,
        },
        part: {
          kind: "step",
          key: `${id} ${place}`,
          element,
          later: false,
          text: step.text,
        },
      };
    }
    case "advice": {
      const advice = standing.advice;
      const element = found.elements.get(def.element);
      if (
        advice === undefined ||
        !isSharedAdvice(advice) ||
        element === undefined
      )
        return null;
      return {
        common: {
          heading: def.heading,
          title: def.title,
          buttons: def.buttons,
        },
        part: {
          kind: "step",
          key: `${id} ${def.element}`,
          element,
          later: true,
          text: [{ text: sharedConditionAdvice(advice, def) }],
        },
      };
    }
    case "programAdvice": {
      const advice = standing.advice;
      const element = found.elements.get(def.element);
      const text = advice === undefined ? null : programAdviceText(def, advice);
      if (text === null || element === undefined) return null;
      return {
        common: {
          heading: def.heading,
          title: def.title,
          buttons: def.buttons,
        },
        part: {
          kind: "step",
          key: `${id} ${def.element}`,
          element,
          later: true,
          text: [{ text }],
          asTyped: true,
        },
      };
    }
    case "step":
    case "animation": {
      const name = standing.element ?? def.element;
      const element = found.elements.get(name);
      if (element === undefined) return null;
      return {
        common: {
          heading: def.heading,
          title: def.title,
          buttons: def.buttons,
        },
        part: {
          kind: "step",
          key: `${id} ${name}`,
          element,
          later: true,
          text: def.text,
        },
      };
    }
    case WINDOW_KIND: {
      const home = found.windows.get(id);
      if (home === undefined) return null;
      const text = "text" in def ? def.text : undefined;
      const points =
        "points" in def
          ? def.points.map((point) => standingText(point, def.moment, state))
          : undefined;
      const note = "note" in def ? def.note : undefined;
      const loop = "loop" in def ? def.loop : undefined;
      const example = "example" in def ? def.example : undefined;
      return {
        common: {
          heading: def.heading,
          title: def.title,
          buttons: def.buttons,
        },
        part: {
          kind: WINDOW_KIND,
          key: id,
          home,
          ...(text === undefined ? {} : { text }),
          ...(points === undefined ? {} : { points }),
          ...(note === undefined ? {} : { note }),
          ...(loop === undefined ? {} : { loop }),
          ...(example === undefined ? {} : { example }),
          picture: pictureOf(def.moment),
        },
      };
    }
  }
}

/** Whether a word of the hint holds the place of the name. */
function speaksOfName(title: string, part: StepPart | WindowPart): boolean {
  const texts =
    part.kind === "step"
      ? part.asTyped === true
        ? []
        : [part.text]
      : [
          ...(part.text === undefined ? [] : [part.text]),
          ...(part.points ?? []),
          ...(part.note === undefined ? [] : [part.note]),
        ];
  return [title, ...texts.flat().map((each) => each.text)].some((each) =>
    each.includes(NAME_PLACE),
  );
}

/** The words by which a hint of the data speaks of the map run, and those it says on a journey. */
const OF_MAP_RUN = "w tym przejściu";
const OF_JOURNEY = "w tej podróży";

/**
 * The hint of `standing` as it is drawn, with its words written with `name` and, on the screen of a journey
 * (`journey`), speaking of it; null where its element or window mark is not on the screen, or it speaks of a
 * character and none is known.
 */
function drawingOf(
  standing: StandingHint,
  found: Marks,
  name: string | null,
  counter: StepCounter | null,
  act: (act: HintAct) => void,
  state: GameState,
  journey: boolean,
): Drawing | null {
  const def: HintDef = HINTS[standing.id];
  const made = partOf(standing, def, found, counter, state);
  if (made === null) return null;
  const { common, part } = made;
  if (name === null && speaksOfName(common.title, part)) return null;
  // The place of the name in a word of the hint is replaced by the name, in the title and in each part.
  const named = (value: string): string => {
    const words = journey ? value.replaceAll(OF_MAP_RUN, OF_JOURNEY) : value;
    return words.replaceAll(NAME_PLACE, name ?? "");
  };
  const write = (text: HintText): HintText =>
    text.map((each) => ({ ...each, text: named(each.text) }));
  const head: Common = {
    id: standing.id,
    act,
    ...common,
    title: named(common.title),
  };
  if (part.kind === "step")
    return {
      ...head,
      ...part,
      text: part.asTyped === true ? part.text : write(part.text),
    };
  return {
    ...head,
    ...part,
    ...(part.text === undefined ? {} : { text: write(part.text) }),
    ...(part.points === undefined ? {} : { points: part.points.map(write) }),
    ...(part.note === undefined ? {} : { note: write(part.note) }),
  };
}

/** The element whose step opens the page of a map at „Dalej” (D-521). */
const OPENS_MAP_AT: HintElement = "mapsRegionStrip";

/**
 * The page the step of the catalogue opens at „Dalej”: the first map in the order of the catalogue that waits to be
 * solved, and where none waits the first map of the catalogue (D-521); null where the data hold no map.
 */
function firstMapPage(state: GameState): Screen | null {
  const { solvedMaps, understanding } = state;
  const circles = stripLines(
    solvedMaps,
    "computer",
    understanding.archetypes,
  ).regions.flatMap((region) => region.circles);
  const chosen =
    circles.find((circle) => circle.state === "waiting") ?? circles[0];
  return chosen === undefined ? null : { kind: "map", mapId: chosen.id };
}

/** Whether the step that stands is the one that opens the page of a map at „Dalej”. */
function opensMap(standing: StandingHint): boolean {
  const def: HintDef = HINTS[standing.id];
  return (
    def.kind === "steps" &&
    standing.step !== undefined &&
    def.steps[standing.step].element === OPENS_MAP_AT
  );
}

/** Opens the page of the map the step of the catalogue leads to, by the address, as a link to it does. */
function openFirstMap(gameElement: HTMLElement, state: GameState): void {
  const page = firstMapPage(state);
  const view = gameElement.ownerDocument.defaultView;
  if (page !== null && view !== null) view.location.hash = screenAddress(page);
}

/** The parts of the page a modal hint takes out of reach, which the page marked. */
function reachOf(document: Document): readonly HTMLElement[] {
  return [
    ...document.querySelectorAll<HTMLElement>(`[${TUTORIAL_MARKS.reach}]`),
  ];
}

/** The button `button` of a hint as the shared controls take it. */
function stepButton(button: HintButton, act: (act: HintAct) => void) {
  return { label: button.label, onClick: () => act(button.act) };
}

type ViewProps = {
  readonly options: TutorialLayerOptions;
  readonly marks: MarksStore;
  /** Counts the changes of screen, so that a change of the screen draws the layer again. */
  readonly moves: MovesStore;
};

/** The number of changes of screen the layer was told of, and what listens to it. */
type MovesStore = {
  readonly get: () => number;
  readonly subscribe: (listener: () => void) => () => void;
  readonly add: () => void;
};

function countMoves(): MovesStore {
  let moves = 0;
  const listeners = new Set<() => void>();
  return {
    get: () => moves,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    add() {
      moves += 1;
      for (const listener of [...listeners]) listener();
    },
  };
}

function LayerView({ options, marks, moves }: ViewProps) {
  const { game, gameElement } = options;
  const { hints } = game;
  const standing = useSyncExternalStore(hints.subscribe, () =>
    hints.standing(),
  );
  const found = useSyncExternalStore(marks.subscribe, marks.get);
  useSyncExternalStore(moves.subscribe, moves.get);

  /** Carries out what a button of the standing hint does on the game, then goes on through the tracker. */
  const carryOut = (id: HintId, button: HintAct): void => {
    if (button === "showSkills") {
      // The screen the window stands over picks the tab; the window then counts and closes through the tracker.
      const home = found.windows.get(id);
      const View = home?.ownerDocument.defaultView;
      if (home !== undefined && View !== null && View !== undefined)
        home.dispatchEvent(new View.Event(TUTORIAL_EVENTS.showSkills));
    } else if (button === "addRule")
      game.act((take) => take(writeFirstRule(game.get())));
    else if (button === "resume")
      game.act((take) => take(setPaused(game.get(), false)));
    else if (button === "showAgain") playPickHeld(game.outing(), options.pick);
    else if (button === "understood" && HINTS[id].kind === "animation")
      // The map run stays in its pause until „Wznów”; only the marks go (D-518).
      options.pick.stopPick();
    // The tracker goes on first, so the next step waits for the page that the address then shows.
    const opens = button === "next" && standing !== null && opensMap(standing);
    hints.press(id, button);
    if (opens) openFirstMap(gameElement, game.get());
  };

  const drawing =
    standing === null
      ? null
      : drawingOf(
          standing,
          found,
          characterName(game.get(), options.screen()),
          standing.step === undefined ? null : hints.stepCounter(),
          (button) => carryOut(standing.id, button),
          game.get(),
          options.screen()?.kind === "journey",
        );
  const drawingKey = drawing?.key;
  const reach = useMemo(
    () =>
      drawingKey === undefined ? NO_PARTS : reachOf(gameElement.ownerDocument),
    [drawingKey, gameElement],
  );

  // A hint the layer drew has stood on the screen, so it may count as shown (D-482); a step that waits at an open
  // sheet has not stood until its frame stands (D-536), which the step tells the layer.
  const [framedAt, setFramedAt] = useState<{
    key: string;
    on: boolean;
  } | null>(null);
  // What a step told of its frame goes with it: the same hint drawn again later is framed anew.
  if (framedAt !== null && framedAt.key !== drawingKey) setFramedAt(null);
  const drawnId = drawing?.id;
  const framed =
    drawing !== null &&
    (drawing.kind === WINDOW_KIND ||
      (framedAt?.key === drawing.key && framedAt.on));
  useEffect(() => {
    if (drawnId !== undefined && framed) hints.stood(drawnId);
  }, [hints, drawnId, framed, drawingKey]);

  // The animation plays by itself each time its step comes to stand, the first time the copy holds two rules
  // and again when the list comes back while it still does (D-518, D-525).
  const animationKey =
    drawing !== null && HINTS[drawing.id].kind === "animation"
      ? drawing.key
      : undefined;
  useEffect(() => {
    if (animationKey === undefined) return undefined;
    // The play redraws the screens, which React does not allow while it commits this layer: it starts right after.
    let standing = true;
    queueMicrotask(() => {
      if (standing) playPickHeld(game.outing(), options.pick);
    });
    return () => {
      standing = false;
    };
  }, [game, options.pick, animationKey]);

  if (drawing === null) return null;
  const { main, side } = drawing.buttons;
  const skip = side?.act === "skip" ? stepButton(side, drawing.act) : undefined;
  const beside =
    side !== undefined && side.act !== "skip"
      ? stepButton(side, drawing.act)
      : undefined;
  if (drawing.kind === WINDOW_KIND)
    return (
      <ReactTutorialWindow
        key={drawing.key}
        home={drawing.home}
        outOfReach={reach}
        heading={drawing.heading}
        title={drawing.title}
        {...(drawing.text === undefined ? {} : { text: drawing.text })}
        {...(drawing.points === undefined ? {} : { points: drawing.points })}
        {...(drawing.note === undefined ? {} : { note: drawing.note })}
        picture={topOf(drawing, game.get())}
        {...(drawing.loop === undefined
          ? {}
          : { drawing: <TutorialLoop lines={drawing.loop} /> })}
        {...(skip === undefined ? {} : { skip })}
        main={stepButton(main, drawing.act)}
      />
    );
  return (
    <ReactTutorialStep
      key={drawing.key}
      element={drawing.element}
      keepClear={found.clear}
      later={drawing.later}
      outOfReach={reach}
      heading={drawing.heading}
      title={drawing.title}
      text={drawing.text}
      {...(skip === undefined ? {} : { skip })}
      {...(beside === undefined ? {} : { beside })}
      main={stepButton(main, drawing.act)}
      onFramed={(on) => setFramedAt({ key: drawing.key, on })}
    />
  );
}

/**
 * Builds the layer in a root of React of its own over the page; the first drawing is synchronous. The marks on
 * the page are told to the tracker at once and at each change.
 */
export function createTutorialLayer(
  options: TutorialLayerOptions,
): TutorialLayer {
  const { hints } = options.game;
  let reported: Partial<Record<HintElement, boolean>> = {};
  const report = (found: Marks): void => {
    const now = Object.fromEntries(
      ELEMENT_NAMES.map((name) => [name, found.elements.has(name)]),
    ) as Record<HintElement, boolean>;
    const changed = ELEMENT_NAMES.filter(
      (name) => (reported[name] ?? false) !== now[name],
    );
    reported = now;
    if (changed.length === 0) return;
    hints.report({
      elements: Object.fromEntries(changed.map((name) => [name, now[name]])),
    });
  };
  const marks = watchMarks(options.gameElement, report);
  report(marks.get());
  const moves = countMoves();
  const root = createRoot(
    options.gameElement.ownerDocument.createElement("div"),
  );
  flushSync(() => {
    root.render(<LayerView options={options} marks={marks} moves={moves} />);
  });
  let disposed = false;
  return {
    screenMoved: moves.add,
    dispose(): void {
      if (disposed) return;
      disposed = true;
      marks.dispose();
      root.unmount();
    },
  };
}
