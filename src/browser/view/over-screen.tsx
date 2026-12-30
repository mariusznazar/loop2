/**
 * The block over the screen, a shared part of the view (D-499, D-40, D-503, D-396, D-217, D-27): what
 * lies over a screen on `panel` with its frame in `accent`, with no shadow and nothing dimmed under it.
 * The details of an item, the explanation of the plaque of the resurrections, the window „Autorzy
 * grafiki” and the window of the large map each take it; the look stands in `src/browser/over-screen.css`.
 *
 * It has three forms. The window beside its anchor stands in the page, so it moves with its anchor, 8 px
 * under it or, where the room below does not hold it and the room above does, 8 px above it, and no
 * further right than the page area allows; where neither room holds it, it stands at the side of the
 * anchor, moved up or down so that the browser's window holds it. It is no taller than that window, and
 * its content scrolls in it. The sheet lies across the window at its lower edge, with a
 * layer under it that has no look, covers the whole visible screen, takes every touch outside the sheet
 * and only closes it; a block asks for it with `sheetOnPhone`, and the part draws it in the phone layout
 * alone. The window in the middle of the screen stands where the window of the browser stands. A block
 * has „✕” where it is asked to.
 *
 * It closes on Escape, on „✕” and on a touch on the layer, and the focus then goes to the control that
 * opened it, `opener`. It closes on a click outside it, which acts where it landed: the click is neither
 * stopped nor prevented, and the focus stays where the click put it, or goes to `opener` where that place
 * takes none. A click on `opener` is not a click outside: the control closes, keeps open or moves the
 * block itself, as a toggle or as the opener of another block does. Nor is a press on a hint of the
 * tutorial, which lies over the block (D-1130). The sheet also closes when the page
 * scrolls, save while the focus stands in a field of the sheet the player types in, since the keyboard of a
 * phone may scroll the page, and save the scroll a hint of the tutorial makes to bring its element into sight;
 * and every block closes when the layout changes at the width of 1280 px. The part does no more than ask
 * `onClose`; the screen takes the block down.
 *
 * The layout is read from the page area, `window.innerWidth`, as the `@media (width < 1280px)` blocks of
 * the stylesheets read it (D-396). The block is drawn into the body of the page, so the place of the
 * window is a place of the page. Nothing runs when the module is imported.
 */
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { ReactButton } from "./controls/react-button.js";
import { hintScrolls, onHint } from "./controls/tutorial-reach.js";

/**
 * The width of the page area below which the game shows its phone layout (D-396); the `@media (width <
 * 1280px)` blocks of the stylesheets hold the same number.
 */
export const PHONE_BELOW = 1280;

/**
 * The gap between the window and its anchor, 8 px: the step `--space-s` of the spacing scale, the
 * geometry of a place that the part computes from rectangles, which D-43 leaves out of the values it counts.
 */
const GAP = 8;

/** The types of the inputs the player types in, which bring up the keyboard of a phone. */
const TYPED_INPUTS = new Set(["text", "number", "email", "password"]);

/** Whether the focus stands in a field of `block` the player types in. */
function typesIn(block: HTMLElement | null): boolean {
  const focused = document.activeElement;
  return (
    focused?.tagName === "INPUT" &&
    TYPED_INPUTS.has((focused as HTMLInputElement).type) &&
    block?.contains(focused) === true
  );
}

/** Whether the page area is that of the phone layout (D-396). */
export function phoneLayout(): boolean {
  return window.innerWidth < PHONE_BELOW;
}

/** The place of a window in the coordinates of the page. */
export type Place = { left: number; top: number };

/** What the place of a window beside its anchor is made from, all in px. */
export type PlaceInput = {
  /** The rectangle of the anchor in the window of the browser. */
  anchor: { left: number; right: number; top: number; bottom: number };
  /** The size of the window to place. */
  size: { width: number; height: number };
  /** The page area: its width and the height of the browser's window. */
  area: { width: number; height: number };
  /** How far the page has scrolled. */
  scroll: { x: number; y: number };
};

/**
 * The place of the window beside its anchor: 8 px under the anchor, or 8 px above it where the room from
 * the anchor's lower edge to the lower edge of the browser's window does not hold the window and the room
 * above the anchor does; in both cases no further right than the area allows, and never left of its edge.
 * Where neither room holds it, it stands 8 px right of the anchor, or left of it where the area has no room
 * on the right, level with the anchor's upper edge as far as the browser's window holds the whole window.
 * The place is in the coordinates of the page, so the window moves with its anchor when the page scrolls.
 */
export function windowPlace({ anchor, size, area, scroll }: PlaceInput): Place {
  const holdsBelow = area.height - anchor.bottom >= GAP + size.height;
  const holdsAbove = anchor.top >= GAP + size.height;
  const inArea = (left: number): number =>
    Math.max(0, Math.min(left, area.width - size.width));
  if (holdsBelow || holdsAbove) {
    const top = holdsBelow
      ? anchor.bottom + GAP
      : anchor.top - GAP - size.height;
    return { left: inArea(anchor.left) + scroll.x, top: top + scroll.y };
  }
  const right = anchor.right + GAP;
  const leftOfAnchor = anchor.left - GAP - size.width;
  const takesLeft = right + size.width > area.width && leftOfAnchor >= 0;
  const left = takesLeft ? leftOfAnchor : right;
  const top = Math.max(
    GAP,
    Math.min(anchor.top, area.height - GAP - size.height),
  );
  return { left: inArea(left) + scroll.x, top: top + scroll.y };
}

/** The place of `block` beside `anchor`, from what the page measures now. */
function measuredPlace(anchor: HTMLElement, block: HTMLElement): Place {
  const rect = anchor.getBoundingClientRect();
  return windowPlace({
    anchor: {
      left: rect.left,
      right: rect.right,
      top: rect.top,
      bottom: rect.bottom,
    },
    size: { width: block.offsetWidth, height: block.offsetHeight },
    area: {
      width: document.documentElement.clientWidth,
      height: window.innerHeight,
    },
    scroll: { x: window.scrollX, y: window.scrollY },
  });
}

export type OverScreenProps = {
  /**
   * The control that opened the block: the window stands beside it, and the focus goes back to it after
   * the block closes by „✕”, by Escape or by a touch on the layer, and after a click outside that lands
   * where nothing takes the focus or on the host of a screen. A click on it is no click outside the block.
   */
  opener: RefObject<HTMLElement | null>;
  /** The name of the dialog for a reader of the screen. */
  label: string;
  /** Called when the block asks to be closed; the screen takes it down. */
  onClose: () => void;
  /** Where the block stands in the computer layout: beside its anchor, or in the middle of the screen. */
  place?: "beside-anchor" | "middle";
  /** Whether the block is a sheet with a layer under it in the phone layout; left out, it stays a window there too. */
  sheetOnPhone?: boolean;
  /** Whether the block has „✕” in its upper right corner. */
  closeButton?: boolean;
  /** Whether the focus goes to the block itself when it opens; left out, it stays where it was. */
  takesFocus?: boolean;
  /** A class of the screen that uses the block, for what the part leaves to it, such as the width of a window in the middle. */
  className?: string;
  children?: ReactNode;
};

/**
 * The container of a screen that takes the focus with `tabindex="-1"` and is no control: a click on plain
 * text of the screen puts the focus on it, which is no choice of the player.
 */
function isScreenHost(element: Element): boolean {
  return (
    element.getAttribute("tabindex") === "-1" &&
    !element.matches("button, a[href], input, select, textarea, summary")
  );
}

/** The block over the screen, in the form its props and the layout at its opening give it. */
export function OverScreen({
  opener,
  label,
  onClose,
  place = "beside-anchor",
  sheetOnPhone = false,
  closeButton = false,
  takesFocus = false,
  className,
  children,
}: OverScreenProps) {
  // The layout the block opened in: a change of layout closes it, so it is read once.
  const [phone] = useState(phoneLayout);
  const sheet = sheetOnPhone && phone;
  const beside = !sheet && place === "beside-anchor";
  const block = useRef<HTMLElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState<Place | null>(null);
  const latestClose = useRef(onClose);
  useLayoutEffect(() => {
    latestClose.current = onClose;
  });

  // The place of the window, after each drawing and at a resize that leaves the layout as it was.
  const measure = (): void => {
    const anchor = opener.current;
    const here = block.current;
    if (!beside || anchor === null || here === null) return;
    const next = measuredPlace(anchor, here);
    setSpot((now) =>
      now !== null && now.left === next.left && now.top === next.top
        ? now
        : next,
    );
  };
  const measureNow = useRef(measure);
  useLayoutEffect(() => {
    measureNow.current = measure;
    measure();
  });

  useEffect(() => {
    if (takesFocus) block.current?.focus();
  }, [takesFocus]);

  // The document's own events while the block stands: Escape, a click outside it, a scroll of the page
  // for a sheet, and a resize, which closes the block where the layout has changed.
  useEffect(() => {
    function closeToOpener(): void {
      opener.current?.focus();
      latestClose.current();
    }
    // A close that was not the player's own act on the block: the focus is left where it is, unless it
    // is on the block, which goes, on nothing, or on the host of a screen, which a click on plain text
    // of the screen gives it to.
    function closeKeepingFocus(): void {
      const focused = document.activeElement;
      const here = block.current;
      if (
        focused === null ||
        focused === document.body ||
        isScreenHost(focused) ||
        (here !== null && here.contains(focused))
      ) {
        opener.current?.focus();
      }
      latestClose.current();
    }
    function onKeyDown(event: KeyboardEvent): void {
      if (event.key === "Escape") closeToOpener();
    }
    // In the capture phase, so that the block closes before the control clicked acts: a click on another
    // control that opens its own block then leaves that block open.
    function onClick(event: MouseEvent): void {
      const path = event.composedPath();
      const inside = [block.current, layer.current, opener.current];
      if (inside.some((element) => element !== null && path.includes(element)))
        return;
      if (onHint(event)) return;
      closeKeepingFocus();
    }
    function onScroll(event: Event): void {
      if (block.current?.contains(event.target as Node | null)) return;
      if (typesIn(block.current) || hintScrolls(document)) return;
      closeKeepingFocus();
    }
    function onResize(): void {
      if (phoneLayout() === phone) measureNow.current();
      else closeKeepingFocus();
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClick, true);
    if (sheet) document.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onResize);
    };
  }, [opener, phone, sheet]);

  function closeByTheBlock(): void {
    opener.current?.focus();
    onClose();
  }

  const form = sheet
    ? "over-screen-sheet"
    : place === "middle"
      ? "over-screen-middle"
      : "over-screen-window";
  return createPortal(
    <>
      {sheet ? (
        <div
          ref={layer}
          className="over-screen-layer"
          onClick={(event) => {
            event.stopPropagation();
            closeByTheBlock();
          }}
        />
      ) : null}
      <section
        ref={block}
        className={["over-screen", form, className].filter(Boolean).join(" ")}
        role="dialog"
        aria-label={label}
        tabIndex={-1}
        style={
          beside && spot !== null
            ? { left: spot.left, top: spot.top }
            : undefined
        }
      >
        <div className="over-screen-content">{children}</div>
        {closeButton ? (
          <div className="over-screen-close">
            <ReactButton
              text="✕"
              label="Zamknij"
              variant="close"
              onClick={closeByTheBlock}
            />
          </div>
        ) : null}
      </section>
    </>,
    document.body,
  );
}
