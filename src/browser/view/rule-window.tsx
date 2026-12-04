/**
 * What makes the rule panel a window of a rule or of a rule group (D-288, D-296, D-306, D-44): the
 * heading that names the rule or the group with the name of its group, the sentence of what the
 * condition of a group does, the bar of the phone layout with „↑”, „↓” and the deletion, the Hook
 * that keeps the rows the window lies over out of the reach of the keyboard and the mouse while it
 * stands, and the hint of the tutorial the window of a rule holds in its second place (D-482). The
 * window stands directly under the row or the header that opened it and lies over the rows below
 * (`program-panel.css`); the rows above it and below its lower edge stay as they are. The rule panel
 * (`rule-panel.tsx`) draws these parts, and the program panel holds the Hook of the hint. Nothing
 * runs when the module is imported.
 */
import {
  type ReactNode,
  type RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { HINTS, type HintDef, type HintId } from "../sim/data/hints.js";
import { mapRunEnded } from "../sim/run.js";
import type { GameState, GroupId, Program } from "../sim/types.js";
import type { MoveHint } from "./chronicle-entries.js";
import { ReactButton } from "./controls/react-button.js";
import { focusClearOfHints, ReactHints } from "./controls/react-hint.js";
import type { HintTracker } from "./hint-tracker.js";
import {
  groupArrows,
  groupNumber,
  moveGroup,
  moveRule,
  removeGroup,
  removeRule,
  ruleArrows,
  ruleNumber,
} from "./program-editor.js";

/** The sentence the window of a group holds under the group's condition (D-23). */
export const GROUP_CONDITION_SENTENCE =
  "Gdy warunek grupy nie jest spełniony, program pomija wszystkie jej reguły.";

/**
 * The heading of the window: „Grupa {n} „{nazwa}”” for a group and „Reguła {n.m} w grupie
 * „{nazwa}”” for a rule, the place of a rule `ruleIndex` and null for the group's own window. The name
 * is the one the program holds; a name of spaces alone, or none, leaves the part with the name out.
 * Pure.
 */
export function ruleWindowHeading(
  groupIndex: number,
  groupName: string,
  ruleIndex: number | null,
): string {
  const named = groupName.trim() !== "";
  if (ruleIndex === null)
    return named
      ? `Grupa ${groupNumber(groupIndex)} „${groupName}”`
      : `Grupa ${groupNumber(groupIndex)}`;
  const number = ruleNumber(groupIndex, ruleIndex);
  return named
    ? `Reguła ${number} w grupie „${groupName}”`
    : `Reguła ${number}`;
}

/** The top and the bottom of a box as the page lays it out. */
type Span = { top: number; bottom: number };

/**
 * Whether a part of the list that stands after the window in the document lies under it: its box
 * meets the window's from the top to the bottom. A part that only touches an edge does not. Pure.
 */
export function liesUnder(window: Span, part: Span): boolean {
  return part.top < window.bottom && part.bottom > window.top;
}

/** The bit of `compareDocumentPosition` that says a node stands after the one asked (`Node.DOCUMENT_POSITION_FOLLOWING`). */
const FOLLOWING = 4;

/** The parts of the list a player reaches by the keyboard or the mouse, which the window may lie over. */
const REACHABLE =
  ".rule-list-row, .rule-list-header, .rule-list-actions, .rule-list-empty";

/** Gives back the reach of the parts the window took out of it. */
function reachAgain(taken: Set<Element>): void {
  for (const part of taken) part.removeAttribute("inert");
  taken.clear();
}

/** Gives the list back its own height. */
function release(list: HTMLElement | null): void {
  if (list !== null) list.style.minHeight = "";
}

/**
 * Keeps the rows the window `own` lies over out of the reach of the keyboard and the mouse while it
 * stands (`inert`): each part of the rule list after the window in the document whose box lies under
 * the window's. Where the window reaches below the end of the list, the list grows to hold it, so
 * nothing outside the list stands under the window. Once grown, the list follows the lower edge of the
 * window and gets its own height back only when the window leaves it: a height taken away to measure
 * the list without it would shorten the page for that moment, and the browser would move a page
 * scrolled to its end up, taking a cell of the window from under the pointer that presses it. It reads
 * the boxes after every commit and, in the next frame, whenever the window changes its size, a change
 * of the page's width among the causes, and gives each part it took out of reach back its reach when
 * the window goes or leaves it; a part another holds out of reach, such as one under a frame of a hint,
 * stays so. A page laid out by no browser gives every box at zero, and then nothing lies under the
 * window.
 */
export function useCoverBelow(own: RefObject<HTMLElement | null>): void {
  /** The list the window stands in, whose height it may hold grown. */
  const held = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => () => release(held.current), []);
  useLayoutEffect(() => {
    const window = own.current;
    const list = window?.closest<HTMLElement>(".rule-list") ?? null;
    if (held.current !== list) release(held.current);
    held.current = list;
    if (window === null || list === null) return;
    const taken = new Set<Element>();
    const lay = (): void => {
      const box = window.getBoundingClientRect();
      const listBox = list.getBoundingClientRect();
      // A minimum below the list's own height changes nothing, so a window that ends higher is
      // followed with no need to know that height.
      if (box.bottom > listBox.bottom || list.style.minHeight !== "")
        list.style.minHeight = `${box.bottom - listBox.top}px`;
      // Only the reach the window took is given back: a part a frame of a hint holds out of reach
      // stays so.
      for (const part of list.querySelectorAll<HTMLElement>(REACHABLE)) {
        const after = (window.compareDocumentPosition(part) & FOLLOWING) !== 0;
        if (after && liesUnder(box, part.getBoundingClientRect())) {
          if (part.hasAttribute("inert")) continue;
          part.setAttribute("inert", "");
          taken.add(part);
        } else if (taken.delete(part)) part.removeAttribute("inert");
      }
    };
    lay();
    const view = list.ownerDocument.defaultView;
    // A change of the window's size is laid in the next frame, never in the watch's own callback: the
    // height this sets may take the page's scrollbar away and so widen the window in the same frame,
    // which the browser reports as an error of a loop, and the game takes it for a failure.
    let frame: number | null = null;
    const later = (): void => {
      if (view == null || frame !== null) return;
      frame = view.requestAnimationFrame(() => {
        frame = null;
        lay();
      });
    };
    const observer =
      view?.ResizeObserver === undefined
        ? null
        : new view.ResizeObserver(later);
    // The window alone: the list changes its own size here, and watching it too would call the watch
    // again for a size it made itself.
    observer?.observe(window);
    return () => {
      observer?.disconnect();
      if (frame !== null) view?.cancelAnimationFrame(frame);
      reachAgain(taken);
    };
  });
}

/** What a window of a rule asks of the tracker of the hints. */
export type WindowHintTracker = Pick<
  HintTracker,
  "standing" | "stood" | "closed" | "began" | "ended"
>;

/** What a window of a rule takes of its hint: the frame to draw, and the pick of an action to tell. */
export type WindowHint = { frame: ReactNode; picked: (action: string) => void };

/** The window whose pick began a hint's moment: its panel, and whether that panel is a map run's. */
type Holder = { panel: object; run: boolean };

/**
 * Which panel's window began the moment of each hint, one memory for each tracker, which both panels
 * share: the tracker holds one moment of a window for each hint, not one for each window.
 */
const HOLDERS = new WeakMap<WindowHintTracker, Map<HintId, Holder>>();

function holdersOf(tracker: WindowHintTracker): Map<HintId, Holder> {
  const held = HOLDERS.get(tracker) ?? new Map<HintId, Holder>();
  HOLDERS.set(tracker, held);
  return held;
}

/**
 * Ends each moment whose holder `which` takes, in a microtask, so outside any drawing, since the
 * tracker draws anew as it counts the hint; nothing where it takes none.
 */
function endHeld(
  tracker: WindowHintTracker,
  which: (holder: Holder) => boolean,
): void {
  if (![...holdersOf(tracker).values()].some(which)) return;
  queueMicrotask(() => {
    const held = holdersOf(tracker);
    for (const [id, holder] of [...held]) {
      if (!which(holder)) continue;
      held.delete(id);
      tracker.ended(id);
    }
  });
}

/** Ends the moments begun in a window on the screen of a map run, at the end of that map run. */
export function endRunWindowHints(tracker: WindowHintTracker): void {
  endHeld(tracker, (holder) => holder.run);
}

const IDS = Object.keys(HINTS) as HintId[];

/**
 * The hint of the window of a rule of one panel (D-482): the pick of an action the data name begins
 * it, and it ends once no window of a rule stands in the panel. On the screen of a map run it
 * neither begins nor stands once the map run has ended.
 */
export function useWindowHint(
  tracker: WindowHintTracker | undefined,
  run: boolean,
  state: GameState,
  stands: boolean,
): WindowHint | undefined {
  const [panel] = useState(() => ({}));
  const runOver = run && (state.run === null || mapRunEnded(state.run));
  useEffect(() => {
    if (!stands && tracker !== undefined)
      endHeld(tracker, (holder) => holder.panel === panel);
  });
  const [, setPicks] = useState(0);
  if (tracker === undefined) return undefined;
  const held = holdersOf(tracker);
  const standing = runOver
    ? []
    : tracker
        .standing({ mapCard: false })
        .filter(
          ({ id, place }) =>
            place.kind === "ruleWindow" && held.get(id)?.panel === panel,
        );
  return {
    frame: (
      <ReactHints
        hints={standing.map(({ id }) => ({ id, text: HINTS[id].text }))}
        onClose={(id) => tracker.closed(id as HintId)}
        onShown={(id) => tracker.stood(id as HintId)}
        over={null}
      />
    ),
    picked(action) {
      if (runOver) return;
      for (const id of IDS) {
        const { secondPlace }: HintDef = HINTS[id];
        if (!secondPlace?.actions.some((each) => each === action)) continue;
        if ((held.get(id)?.panel ?? panel) !== panel) continue;
        tracker.began(id);
        if (state.hints.restored && !state.hints.shown.includes(id))
          held.set(id, { panel, run });
      }
      // A pick of the action held changes no program, so the window draws anew for it.
      setPicks((count) => count + 1);
    },
  };
}

/** What the bar of the window changes: the program shown and the rule or group the window is open on. */
type BarProps = {
  program: Program;
  groupId: GroupId;
  /** The rule the window is open on; null for the window of the group. */
  ruleId: number | null;
  /** The window's element, which the bar reads the rule list from to give the focus after a deletion. */
  own: RefObject<HTMLElement | null>;
  onCommit: (program: Program, move?: MoveHint) => void;
};

/**
 * The element of the list that takes the focus once the rule or the group the window was open on is
 * deleted (styleguide rule "Focus does not fall to the page"): the row now in the rule's place, else
 * the row before it, else the header of its group; for a group, the header of the group now in its
 * place, else of the group before it, else „+ dodaj grupę”.
 */
function focusAfterDeletion(
  list: Element,
  next: Program,
  groupId: GroupId,
  ruleAt: number,
  groupAt: number,
  rule: boolean,
): HTMLElement | null {
  const header = (id: GroupId | undefined) =>
    id === undefined
      ? null
      : list.querySelector<HTMLElement>(
          `[data-group="${id}"] .rule-list-header`,
        );
  if (rule) {
    const rules = next.groups.find((each) => each.id === groupId)?.rules ?? [];
    const near = rules[ruleAt] ?? rules[ruleAt - 1];
    return (
      (near === undefined
        ? null
        : list.querySelector<HTMLElement>(`[data-rule="${near.id}"]`)) ??
      header(groupId)
    );
  }
  const near = next.groups[groupAt] ?? next.groups[groupAt - 1];
  return (
    header(near?.id) ??
    list.querySelector<HTMLElement>(":scope > .rule-list-actions button")
  );
}

/**
 * The bar at the bottom of the window, which the stylesheet shows in the phone layout alone, apart
 * from „✕” in the window's heading by a line: „↑” and „↓”, which move the rule or the group one place
 * as the arrows of its row or header do (D-297, D-288), and the destructive „Usuń” of a rule or
 * „Usuń z regułami” of a group, which deletes it at once (D-303, D-44). An arrow keeps the focus, or
 * gives it to the other arrow where it is off now; a deletion closes the window and gives the focus to
 * the list (`focusAfterDeletion`), or to the „✕” of a frame of a hint lying over that element.
 */
export function RuleWindowBar({
  program,
  groupId,
  ruleId,
  own,
  onCommit,
}: BarProps) {
  const up = useRef<HTMLButtonElement>(null);
  const down = useRef<HTMLButtonElement>(null);
  const groupAt = program.groups.findIndex((each) => each.id === groupId);
  const group = program.groups[groupAt];
  if (group === undefined) return null;
  const ruleAt =
    ruleId === null ? -1 : group.rules.findIndex((each) => each.id === ruleId);
  if (ruleId !== null && ruleAt < 0) return null;
  const isRule = ruleId !== null;
  const arrows = isRule
    ? ruleArrows(program, groupId, ruleAt)
    : groupArrows(program, groupAt);

  function move(offset: -1 | 1): void {
    const next = isRule
      ? moveRule(program, groupId, ruleAt, offset)
      : moveGroup(program, groupAt, offset);
    if (next === null) return;
    onCommit(
      next,
      ruleId !== null ? { kind: "rule", ruleId } : { kind: "group", groupId },
    );
    // The window may stand in another place now; the arrow pressed keeps the focus where it acts.
    const [pressed, other] = offset === -1 ? [up, down] : [down, up];
    (pressed.current?.disabled === false ? pressed : other).current?.focus();
  }

  function remove(): void {
    const list = own.current?.closest(".rule-list") ?? null;
    const next = isRule
      ? removeRule(program, groupId, ruleAt)
      : removeGroup(program, groupId);
    if (next === null) return;
    onCommit(next);
    if (list === null) return;
    const to = focusAfterDeletion(list, next, groupId, ruleAt, groupAt, isRule);
    // The row may have come to lie under a frame of a hint, which holds it out of reach.
    if (to !== null) focusClearOfHints(to);
  }

  return (
    <div className="rule-panel-bar">
      <span className="rule-panel-arrows">
        <ReactButton
          text="↑"
          label={isRule ? "W górę" : "Grupa w górę"}
          disabled={!arrows.up}
          buttonRef={up}
          onClick={() => move(-1)}
        />
        <ReactButton
          text="↓"
          label={isRule ? "W dół" : "Grupa w dół"}
          disabled={!arrows.down}
          buttonRef={down}
          onClick={() => move(1)}
        />
      </span>
      <ReactButton
        text={isRule ? "Usuń" : "Usuń z regułami"}
        kind="destructive"
        onClick={remove}
      />
    </div>
  );
}
