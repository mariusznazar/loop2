/**
 * The drag of program rules and rule groups by the whole row of a rule or the whole header of a group
 * (D-288, D-297), on the pointer events of the browser with no library (D-270), as a custom Hook of the
 * list of rules. A mouse or a pen drags once a press moves more than a few pixels, and a press with no
 * movement is left to the click that opens the editing; a finger drags after a hold, so that a plain
 * swipe still scrolls the page. While a drag stands, a copy of the row or header lifts over the list
 * under the pointer, its place dims, the line „tu wyląduje” stands at the place of the list nearest in
 * height to the pointer, and the page scrolls when the lifted copy nears the top or the bottom of the
 * window. The Hook never writes the game state: a drop hands the whole new program to the `commit` the
 * list gives it. Nothing runs when the module is imported.
 */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { MouseEvent, PointerEvent, RefObject } from "react";
import type { GroupId, Program } from "../sim/types.js";
import type { MoveHint } from "./chronicle-entries.js";
import { dropGroup, dropRule } from "./program-editor.js";

/** What is being dragged: a rule by its number or a whole group. */
export type Dragged =
  { kind: "rule"; id: number } | { kind: "group"; id: GroupId };

/** Where a drop would land: in a group before a rule or at its end, or among the groups. */
export type Landing =
  | { kind: "rule"; groupId: GroupId; beforeId?: number }
  | { kind: "group"; beforeId?: GroupId };

/** The line „tu wyląduje”: where the drag would land, and its height from the top of the list. */
export type DropLineAt = { landing: Landing; top: number };

/** What the list gives the Hook. */
type RuleDragInput = {
  /** The program shown, from which a drop makes the new one. */
  program: Program;
  /** The root element of the list, whose rows and headers are the places a drag lands at. */
  root: RefObject<HTMLElement | null>;
  /** Puts the new program into the game, with the keys the focus goes to and the move made. */
  commit: (next: Program, focus: string[], move?: MoveHint) => void;
};

/** What the Hook gives the list: what to draw of a drag and the handlers of the list's elements. */
export type RuleDrag = {
  /** The rule or group in hand, whose place stands dimmed; null where no drag stands. */
  dragged: Dragged | null;
  /** The line „tu wyląduje” to draw; null where no drag stands. */
  line: DropLineAt | null;
  /** The press of a row or a header, which may become its drag. */
  press: (event: PointerEvent<HTMLElement>, what: Dragged) => void;
  /** The list's capture of a click: the click a browser sends after a drag opens nothing. */
  swallowClick: (event: MouseEvent<HTMLElement>) => void;
  /** The list's context menu: a finger held on a row brings up no menu of the browser. */
  holdMenu: (event: MouseEvent<HTMLElement>) => void;
  /** The element of the list the lifted copy stands in, which the list draws empty. */
  layer: RefObject<HTMLDivElement | null>;
};

// The distances of the task's mockup (`program.html`, line 315): a mouse drags past 5 px, and a finger
// that moves past 8 px before the hold scrolls instead. The hold takes the 0.4 s of D-288, where the
// mockup waits 420 ms.
const MOUSE_SLOP = 5;
const TOUCH_SLOP = 8;
const HOLD_MS = 400;
// The zone at the top and bottom of the window where the page scrolls under a drag, and the fastest
// step a frame, at the edge of the window and beyond it (the plan's choice for point 22 of the task).
const SCROLL_ZONE = 48;
const SCROLL_STEP = 16;
const DRAGGING_CLASS = "rule-dragging";
const LIFT_CLASS = "rule-drag-lift";

/** The rules of the groups as numbers, one string, to tell a changed order from the same one. */
function orderOf(program: Program): string {
  return program.groups
    .map((group) => group.rules.map((each) => each.id).join())
    .join("|");
}

/** The program a drop would make, null where it changes nothing or cannot be made. */
function droppedProgram(
  program: Program,
  dragged: Dragged,
  landing: Landing,
): Program | null {
  if (dragged.kind === "rule" && landing.kind === "rule") {
    const next = dropRule(
      program,
      dragged.id,
      landing.groupId,
      landing.beforeId,
    );
    return next !== null && orderOf(next) !== orderOf(program) ? next : null;
  }
  if (dragged.kind === "group" && landing.kind === "group")
    return dropGroup(program, dragged.id, landing.beforeId);
  return null;
}

/** The controls the focus goes to once a drop is drawn, and the move the chronicle reads. */
function afterDrop(
  what: Dragged,
  at: Landing,
): { focus: string[]; move: MoveHint } {
  return what.kind === "rule"
    ? {
        focus: [
          `rule:${what.id}:open`,
          `group:${at.kind === "rule" ? at.groupId : 0}:open`,
        ],
        move: { kind: "rule", ruleId: what.id },
      }
    : {
        focus: [`group:${what.id}:open`],
        move: { kind: "group", groupId: what.id },
      };
}

/** A place of the list a drag may land at, at the height `y` of the window. */
type Place = { y: number; landing: Landing };

/**
 * The places a rule lands at, read from the rows drawn: before each other rule and at the end of each
 * group — under its last other row, or under its header where it draws none, folded or empty. The
 * dragged row stays in its place, dimmed, so it is no place of its own. The rows of a function are a
 * list of their own (`function-editing.tsx`), whose root is its only group, so a drag stays within the
 * list it started in; the end of a group whose last row stands unfolded lies under its function.
 */
function rulePlaces(root: HTMLElement, ruleId: number): Place[] {
  const places: Place[] = [];
  const sections = root.matches("[data-rules-of]")
    ? [root]
    : root.querySelectorAll<HTMLElement>("[data-group]");
  for (const section of sections) {
    const groupId = Number(section.dataset.group ?? section.dataset.rulesOf);
    const rows = [
      ...section.querySelectorAll<HTMLElement>(
        ":scope > .rule-list-rules > [data-rule]",
      ),
    ].filter((row) => Number(row.dataset.rule) !== ruleId);
    for (const row of rows)
      places.push({
        y: row.getBoundingClientRect().top,
        landing: { kind: "rule", groupId, beforeId: Number(row.dataset.rule) },
      });
    const row = rows.at(-1);
    const under = row?.nextElementSibling;
    const last = under?.matches(".rule-inner")
      ? under
      : (row ?? section.querySelector(":scope > .rule-list-header"));
    if (last !== null)
      places.push({
        y: last.getBoundingClientRect().bottom,
        landing: { kind: "rule", groupId },
      });
  }
  return places;
}

/** The places a group lands at: before each other group and after the last of them. */
function groupPlaces(root: HTMLElement, groupId: GroupId): Place[] {
  const sections = [...root.querySelectorAll<HTMLElement>("[data-group]")];
  const places: Place[] = sections
    .filter((section) => Number(section.dataset.group) !== groupId)
    .map((section) => ({
      y: section.getBoundingClientRect().top,
      landing: { kind: "group", beforeId: Number(section.dataset.group) },
    }));
  const last = sections.at(-1);
  if (last !== undefined)
    places.push({
      y: last.getBoundingClientRect().bottom,
      landing: { kind: "group" },
    });
  return places;
}

/** The place nearest in height to `y`, wherever the pointer is, so a drag far from the list lands too. */
function nearest(places: Place[], y: number): Place | null {
  let best: Place | null = null;
  for (const place of places)
    if (best === null || Math.abs(place.y - y) < Math.abs(best.y - y))
      best = place;
  return best;
}

/**
 * The step the page scrolls by in a frame while the lifted copy, from `top` to `bottom` in the window,
 * stands in the zone at an edge of a window `height` high: deeper in the zone, faster, up the page at
 * the top edge and down it at the bottom; 0 outside the zone.
 */
function scrollStep(top: number, bottom: number, height: number): number {
  const above = SCROLL_ZONE - top;
  const below = bottom - (height - SCROLL_ZONE);
  const depth = Math.min(Math.max(above, below), SCROLL_ZONE);
  if (depth <= 0) return 0;
  const step = Math.ceil((SCROLL_STEP * depth) / SCROLL_ZONE);
  return above >= below ? -step : step;
}

/**
 * The copy of the pressed row or header that lifts over the list: no number of a rule or a group, no
 * stop of the keyboard and nothing for assistive technology, so nothing that reads the list finds it.
 * It stands in the list's own layer, `layer`, so that it takes the look of the list's rows and stays
 * under the line „tu wyląduje”, which a copy in the page's body would cover wherever a part of the
 * screen sets the list in a layer of its own; at the left and width of what it copies. The pointer's
 * place in the window is no design value, so it is set in the custom properties `--drag-left`,
 * `--drag-width` and `--drag-top` as plain numbers of hundredths of the window's width or height,
 * which the stylesheet turns into lengths in `vw` and `vh`, units the window itself measures in:
 * no length stands in a string written here, and none in the stylesheet in `px`.
 */
function liftOf(
  source: HTMLElement,
  box: DOMRect,
  layer: HTMLElement,
  view: Window,
): HTMLElement {
  const lift = source.cloneNode(true) as HTMLElement;
  for (const each of [lift, ...lift.querySelectorAll("*")])
    for (const name of ["data-rule", "data-group", "tabindex", "aria-current"])
      each.removeAttribute(name);
  lift.classList.add(LIFT_CLASS);
  lift.setAttribute("aria-hidden", "true");
  lift.setAttribute("inert", "");
  lift.style.setProperty(
    "--drag-left",
    String((box.left / view.innerWidth) * 100),
  );
  lift.style.setProperty(
    "--drag-width",
    String((box.width / view.innerWidth) * 100),
  );
  layer.append(lift);
  return lift;
}

/** What one press of a row or a header needs from the Hook while it lasts. */
type PressHooks = {
  root: HTMLElement;
  /** The element the lifted copy stands in, which React draws empty. */
  layer: HTMLElement;
  /** Draws the item in hand dimmed in its place once the press becomes a drag. */
  lifted: () => void;
  /** Draws the line where the drag would land. */
  showLine: (line: DropLineAt | null) => void;
  /** Called once the press is over, however it ended, with whether a drag stood. */
  ended: (dragged: boolean) => void;
  /** Ends the drag at `landing`, handing the program it makes to the page where it makes one. */
  land: (what: Dragged, landing: Landing) => void;
};

/** The drag in hand: the lifted copy, where the pointer holds it and where it would land. */
type Held = {
  lift: HTMLElement;
  offset: number;
  height: number;
  landing: Landing | null;
};

/**
 * Follows one press of the row or header `source` from its `down` event: its moves, its release, its
 * cancel by the browser and Escape, which the page's document hears wherever the pointer goes. Returns
 * the way to end it with no move, for a list that goes while the press lasts.
 */
function followPress(
  down: globalThis.PointerEvent,
  source: HTMLElement,
  what: Dragged,
  hooks: PressHooks,
): () => void {
  const page = source.ownerDocument;
  const view = page.defaultView!;
  const scroller = page.scrollingElement ?? page.documentElement;
  const touch = down.pointerType === "touch";
  const start = { x: down.clientX, y: down.clientY };
  let at = start;
  let held: Held | null = null;
  let frame: number | null = null;
  // The hold uses the global timer, which the tests of the drag run on a mocked clock.
  let timer: ReturnType<typeof setTimeout> | null = touch
    ? setTimeout(begin, HOLD_MS)
    : null;

  function begin(): void {
    timer = null;
    const box = source.getBoundingClientRect();
    held = {
      lift: liftOf(source, box, hooks.layer, view),
      offset: at.y - box.top,
      height: box.height,
      landing: null,
    };
    page.body.classList.add(DRAGGING_CLASS);
    hooks.lifted();
    follow();
  }

  function place(): void {
    if (held === null) return;
    const best = nearest(
      what.kind === "rule"
        ? rulePlaces(hooks.root, what.id)
        : groupPlaces(hooks.root, what.id),
      at.y,
    );
    held.landing = best?.landing ?? null;
    hooks.showLine(
      best === null
        ? null
        : {
            landing: best.landing,
            top: best.y - hooks.root.getBoundingClientRect().top,
          },
    );
  }

  function stepOf(drag: Held): number {
    const top = at.y - drag.offset;
    return scrollStep(top, top + drag.height, view.innerHeight);
  }

  // The pointer stands still while the page scrolls under it, so each frame finds the place again.
  function scrollFrame(): void {
    frame = null;
    if (held === null) return;
    const step = stepOf(held);
    if (step === 0) return;
    scroller.scrollTop += step;
    place();
    frame = view.requestAnimationFrame(scrollFrame);
  }

  function follow(): void {
    if (held === null) return;
    held.lift.style.setProperty(
      "--drag-top",
      String(((at.y - held.offset) / view.innerHeight) * 100),
    );
    place();
    if (frame === null && stepOf(held) !== 0)
      frame = view.requestAnimationFrame(scrollFrame);
  }

  function finish(landing: Landing | null): void {
    if (timer !== null) clearTimeout(timer);
    if (frame !== null) view.cancelAnimationFrame(frame);
    timer = null;
    frame = null;
    page.removeEventListener("pointermove", onMove);
    page.removeEventListener("pointerup", onUp);
    page.removeEventListener("pointercancel", onCancel);
    page.removeEventListener("keydown", onKey, true);
    const dragged = held !== null;
    held?.lift.remove();
    held = null;
    page.body.classList.remove(DRAGGING_CLASS);
    hooks.ended(dragged);
    if (landing !== null) hooks.land(what, landing);
  }

  function onMove(event: globalThis.PointerEvent): void {
    if (event.pointerId !== down.pointerId) return;
    at = { x: event.clientX, y: event.clientY };
    if (held !== null) {
      event.preventDefault();
      follow();
      return;
    }
    const moved = Math.hypot(at.x - start.x, at.y - start.y);
    if (touch) {
      // A finger that moves before the hold is a swipe, which the browser scrolls by.
      if (moved > TOUCH_SLOP) finish(null);
    } else if (moved > MOUSE_SLOP) begin();
  }

  function onUp(event: globalThis.PointerEvent): void {
    if (event.pointerId !== down.pointerId) return;
    at = { x: event.clientX, y: event.clientY };
    if (held === null) {
      finish(null);
      return;
    }
    place();
    finish(held.landing);
  }

  function onCancel(event: globalThis.PointerEvent): void {
    if (event.pointerId === down.pointerId) finish(null);
  }

  function onKey(event: KeyboardEvent): void {
    if (event.key !== "Escape") return;
    // Escape belongs to the drag while it stands, not to what lies under the pointer.
    if (held !== null) {
      event.preventDefault();
      event.stopPropagation();
    }
    finish(null);
  }

  page.addEventListener("pointermove", onMove);
  page.addEventListener("pointerup", onUp);
  page.addEventListener("pointercancel", onCancel);
  page.addEventListener("keydown", onKey, true);
  return () => finish(null);
}

function sameLine(a: DropLineAt | null, b: DropLineAt | null): boolean {
  if (a === null || b === null) return a === b;
  const one = a.landing;
  const other = b.landing;
  return (
    a.top === b.top &&
    one.kind === other.kind &&
    one.beforeId === other.beforeId &&
    (one.kind === "group" ||
      (other.kind === "rule" && one.groupId === other.groupId))
  );
}

/** The drag of the list: what it draws of a drag and the handlers of its rows and headers. */
export function useRuleDrag({
  program,
  root,
  commit,
}: RuleDragInput): RuleDrag {
  const [dragged, setDragged] = useState<Dragged | null>(null);
  const [line, setLine] = useState<DropLineAt | null>(null);
  const latest = useRef({ program, commit });
  // The way to end the press in hand, null where none is.
  const stopPress = useRef<(() => void) | null>(null);
  // The line drawn last, so that a frame of scrolling that finds the same place draws nothing.
  const shown = useRef<DropLineAt | null>(null);
  // Whether a drag stands, for the listener of touch moves, which reads no state of React.
  const holding = useRef(false);
  // The row or header whose drag ended last, whose click the browser may still send.
  const swallow = useRef<HTMLElement | null>(null);
  const layer = useRef<HTMLDivElement>(null);

  // A press outlives the drawing it began in, so its drop reads the program and the commit drawn last.
  useLayoutEffect(() => {
    latest.current = { program, commit };
  }, [program, commit]);

  // Once a finger drags, a move of it scrolls the page no more. The listener stands on the list from the
  // start, not from the drag: a browser lets a listener cancel the moves of a touch only where it stood
  // when the touch began.
  useEffect(() => {
    const list = root.current;
    if (list === null) return;
    const keepPage = (event: TouchEvent): void => {
      if (holding.current && event.cancelable) event.preventDefault();
    };
    list.addEventListener("touchmove", keepPage, { passive: false });
    return () => list.removeEventListener("touchmove", keepPage);
  }, [root]);

  // A list that goes while a press lasts leaves no copy, no listener and no timer behind it.
  useEffect(() => () => stopPress.current?.(), []);

  function showLine(next: DropLineAt | null): void {
    if (sameLine(shown.current, next)) return;
    shown.current = next;
    setLine(next);
  }

  function press(event: PointerEvent<HTMLElement>, what: Dragged): void {
    const list = root.current;
    const place = layer.current;
    // A button in a row or a header, the collapser among them, takes its own press.
    if (
      list === null ||
      place === null ||
      !event.isPrimary ||
      event.button !== 0 ||
      stopPress.current !== null ||
      (event.target instanceof Element && event.target.closest("button"))
    )
      return;
    swallow.current = null;
    const source = event.currentTarget;
    stopPress.current = followPress(event.nativeEvent, source, what, {
      root: list,
      layer: place,
      lifted: () => {
        holding.current = true;
        setDragged(what);
      },
      showLine,
      ended: (wasDragged) => {
        stopPress.current = null;
        holding.current = false;
        if (wasDragged) swallow.current = source;
        showLine(null);
        setDragged(null);
      },
      land: (item, landing) => {
        const next = droppedProgram(latest.current.program, item, landing);
        if (next === null) return;
        const after = afterDrop(item, landing);
        latest.current.commit(next, after.focus, after.move);
      },
    });
  }

  function swallowClick(event: MouseEvent<HTMLElement>): void {
    const source = swallow.current;
    swallow.current = null;
    if (
      source !== null &&
      event.target instanceof Element &&
      source.contains(event.target)
    ) {
      event.preventDefault();
      event.stopPropagation();
    }
  }

  function holdMenu(event: MouseEvent<HTMLElement>): void {
    if (stopPress.current !== null) event.preventDefault();
  }

  return { dragged, line, press, swallowClick, holdMenu, layer };
}
