/**
 * The window of the tutorial, a shared control in React (D-501, D-482): a window in the middle of the screen, over the
 * screen dimmed with `--tutorial-window-dim`, on `panel` framed in `accent` (D-40, D-499), with a small heading in
 * `accent`, a title, its text or its numbered points „po co” with a note under them, a place for a picture at its top and one for a drawing under the
 * title, and its buttons: a secondary action at the left where the window has one, and the main button that leads on
 * (D-274, D-275). The look stands in `styles.css`; `tests/view/tutorial-window.test.mjs` holds each case.
 *
 * The window is modal (D-529): its reach, its keys and its focus are those of a step of a first visit, which
 * `tutorial-reach.ts` holds for both. The frame never lies on the menu bar, on the row of warnings under it or on a
 * sentence of a loss above the screen, which stays light with its „Zamknij” in reach: the header holds the first two,
 * so the frame stands in the room the header and such a sentence leave below them, centred there, and where it is taller than
 * that room it is limited to it and scrolls inside. Where a long sentence leaves less room than a button needs, a button
 * that takes the focus from the keyboard scrolls the page until the window has its room. The dimming takes no pointer,
 * so the wheel and a finger still reach the page and the strip of a region under it. Nothing runs when the module is
 * imported.
 */
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import type { HintText } from "../../sim/data/hints.js";
import { ReactButton } from "./react-button.js";
import { StepText, type StepButton } from "./react-tutorial-step.js";
import {
  lossSentences,
  scrollPageForHint,
  useTutorialReach,
  watchJourneySign,
  watchSentences,
} from "./tutorial-reach.js";

/**
 * The least distance between the window and what stands above it, and between the window and the bottom of the page
 * area, 8 px: the same `--space-s` distance the step keeps from the edges of the window (`react-tutorial-step.tsx`).
 */
const EDGE = 8;

/** The parts of the page no window is given: none. */
const NO_PARTS: readonly HTMLElement[] = [];

/** Escape presses nothing at a modal hint (D-529), so the window has nothing to call from it. */
const NOTHING = (): void => {};

/** What the place of a window is made from, in px of the window's coordinates. */
export type WindowSpotInput = {
  /**
   * The bottom of what stands above the window: of the header, which holds the menu bar and the row of warnings, or of a
   * sentence of a loss under it; 0 or less where none stands in the browser's window.
   */
  takenBottom: number;
  /** The height the window takes, its own height at most. */
  height: number;
  /** The height of the browser's window. */
  viewport: number;
};

/** The top of the window and the highest height it may take, in px of the window's coordinates. */
export type WindowSpot = { top: number; maxHeight: number };

/**
 * The top and the highest height of a window in the room below what stands above it: the window stands in the middle
 * of that room, `EDGE` px from its top at its highest, and where it is taller than the room less `EDGE` at each
 * side, it takes that room and scrolls inside.
 */
export function windowSpot({
  takenBottom,
  height,
  viewport,
}: WindowSpotInput): WindowSpot {
  const top = Math.max(0, takenBottom);
  const room = Math.max(0, viewport - top - 2 * EDGE);
  const shown = Math.min(height, room);
  return { top: top + EDGE + (room - shown) / 2, maxHeight: room };
}

/**
 * How far the page scrolls down, in px, to give a window of its own height `height` the room it lacks: until it stands
 * whole, and no further than what stands above it leaves the browser's window.
 */
export function windowScroll({
  takenBottom,
  height,
  viewport,
}: WindowSpotInput): number {
  const top = Math.max(0, takenBottom);
  return Math.min(top, Math.max(0, top + height + 2 * EDGE - viewport));
}

/** The bottom of what stands above the window now: of the header or of a sentence of a loss, or 0. */
function measuredTakenBottom(frame: HTMLElement): number {
  const document = frame.ownerDocument;
  const header = document.querySelector("header");
  const above = [
    ...(header === null ? [] : [header]),
    ...lossSentences(document),
  ];
  return Math.max(
    0,
    ...above.map((part) => part.getBoundingClientRect().bottom),
  );
}

/** The place of the window now, from what stands above it and the height the window takes. */
function measuredSpot(frame: HTMLElement): WindowSpot {
  return windowSpot({
    takenBottom: measuredTakenBottom(frame),
    height: frame.offsetHeight,
    viewport: window.innerHeight,
  });
}

/**
 * Scrolls the page until `frame` has its room, when its button `target` takes the focus from the keyboard where the room
 * under a long sentence of a loss is too low for a button with its ring: the window is fixed, so the browser scrolls
 * nothing to it, and the focus would stand out of sight.
 */
function makeRoomFor(target: HTMLElement, frame: HTMLElement): void {
  if (target === frame || !target.matches(":focus-visible")) return;
  if (measuredSpot(frame).maxHeight >= target.offsetHeight + 2 * EDGE) return;
  const by = windowScroll({
    takenBottom: measuredTakenBottom(frame),
    height: frame.scrollHeight + frame.offsetHeight - frame.clientHeight,
    viewport: window.innerHeight,
  });
  if (by !== 0) scrollPageForHint(window, by);
}

/** Whether two places are the same, so that a new measure need draw nothing. */
function sameSpot(one: WindowSpot, other: WindowSpot): boolean {
  return one.top === other.top && one.maxHeight === other.maxHeight;
}

export type ReactTutorialWindowProps = {
  /** The screen the window stands over; the focus goes back to it, or to the element it holds, when the window closes. */
  home: HTMLElement;
  /**
   * The parts of the page out of reach while the window stands: the header and the block of the screens, all but
   * the „Zamknij” of a sentence of a loss (D-529).
   */
  outOfReach?: readonly HTMLElement[];
  /** The picture at the top of the window, such as the picture of a new part of the game (D-272). */
  picture?: ReactNode;
  /** The small heading in `accent`, such as „Nowa część gry”. */
  heading: string;
  /** The title of the window. */
  title: string;
  /** A text of the window, one paragraph, its parts in the roles the data give them (D-482). */
  text?: HintText;
  /** Points „po co”, each a text of its own, in a list the window numbers. */
  points?: readonly HintText[];
  /** A note under the points, in the small text of a label. */
  note?: HintText;
  /** A drawing under the title. */
  drawing?: ReactNode;
  /** The secondary action at the left of the buttons (D-275), where the window has one. */
  skip?: StepButton;
  /** The main button, which leads on into the part the window opens (D-274). */
  main: StepButton;
};

export function ReactTutorialWindow({
  home,
  outOfReach = NO_PARTS,
  picture,
  heading,
  title,
  text,
  points,
  note,
  drawing,
  skip,
  main,
}: ReactTutorialWindowProps) {
  const frame = useRef<HTMLElement>(null);
  const titleId = useId();
  const [spot, setSpot] = useState<WindowSpot | null>(null);
  useTutorialReach({
    frame,
    modal: true,
    outOfReach,
    home,
    stands: spot !== null,
    onEscape: NOTHING,
  });

  // The place of the window after each drawing and at each event that can move it.
  const measure = (): void => {
    const here = frame.current;
    if (here === null) return;
    const next = measuredSpot(here);
    setSpot((now) => (now !== null && sameSpot(now, next) ? now : next));
  };
  const measureNow = useRef(measure);
  useLayoutEffect(() => {
    measureNow.current = measure;
    measure();
  });

  // A scroll of the page or of a frame inside it, which does not bubble and so is heard in the capture phase, a
  // resize, a change of the height of the window or of the row of the page's sentences above the screen, and the
  // row of a journey that waits, with which the menu bar changes its height on a phone.
  useEffect(() => {
    const again = (): void => measureNow.current();
    document.addEventListener("scroll", again, true);
    window.addEventListener("resize", again);
    const Observer = window.ResizeObserver;
    const observer =
      typeof Observer === "function" ? new Observer(again) : null;
    if (frame.current !== null) observer?.observe(frame.current);
    watchSentences(observer, document);
    const endSign = watchJourneySign(document, again);
    return () => {
      endSign();
      document.removeEventListener("scroll", again, true);
      window.removeEventListener("resize", again);
      observer?.disconnect();
    };
  }, [home]);

  const place =
    spot === null
      ? { visibility: "hidden" as const }
      : { top: spot.top, maxHeight: spot.maxHeight };
  return createPortal(
    <>
      <div className="tutorial-window-dim" aria-hidden="true" />
      <section
        ref={frame}
        className="tutorial-window"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        style={place}
        onFocus={(event) => makeRoomFor(event.target, event.currentTarget)}
      >
        {picture === undefined ? null : (
          <div className="tutorial-window-picture">{picture}</div>
        )}
        <p className="tutorial-window-heading">{heading}</p>
        <h2 className="tutorial-window-title" id={titleId}>
          {title}
        </h2>
        {text === undefined ? null : <StepText text={text} />}
        {points === undefined ? null : (
          <ol className="tutorial-window-points">
            {points.map((point, index) => (
              <li key={index}>
                <StepText text={point} />
              </li>
            ))}
          </ol>
        )}
        {note === undefined ? null : (
          <div className="tutorial-window-note">
            <StepText text={note} />
          </div>
        )}
        {drawing === undefined ? null : (
          <div className="tutorial-window-drawing">{drawing}</div>
        )}
        <div className="tutorial-window-buttons">
          {skip === undefined ? null : (
            <ReactButton
              kind="secondary"
              text={skip.label}
              onClick={skip.onClick}
            />
          )}
          <div className="tutorial-window-actions">
            <ReactButton kind="main" text={main.label} onClick={main.onClick} />
          </div>
        </div>
      </section>
    </>,
    home.ownerDocument.body,
  );
}
