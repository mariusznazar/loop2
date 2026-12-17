/**
 * What makes the rule panel a window of a rule or of a rule group (D-288, D-296, D-306, D-44): the
 * heading that names the rule or the group with the name of its group, with the switch „Opisy” and „✕”
 * beside it (D-486), the sentence of what the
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
  useSyncExternalStore,
} from "react";
import { HINTS, type HintDef, type HintId } from "../sim/data/hints.js";
import { mapRunEnded } from "../sim/run.js";
import type { GameState, GroupId, Program } from "../sim/types.js";
import type { MoveHint } from "./chronicle-entries.js";
import { ReactButton } from "./controls/react-button.js";
import { ReactSwitch } from "./controls/react-switch.js";
import type { DescriptionsSetting } from "./descriptions-setting.js";
import {
  focusClearOfHints,
  liesUnder,
  ReactHints,
} from "./controls/react-hint.js";
import { useStandingHints } from "./hint-reading.js";
import type { HintTracker, HintWindow } from "./hint-tracker.js";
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

/** The subscription of a window given no setting of the switch „Opisy”, which never changes. */
function hearNothing(): () => void {
  return () => undefined;
}

/**
 * Whether the switch „Opisy” of the window stands on (D-486), read from the page's setting so that a
 * change in one window shows in every other; false for a window given no setting.
 */
export function useDescribed(
  descriptions: DescriptionsSetting | undefined,
): boolean {
  return useSyncExternalStore(
    descriptions?.subscribe ?? hearNothing,
    () => descriptions?.on() ?? false,
  );
}

/**
 * „✕” and Escape: the field typed into that holds the focus in the window `own` — the number or the
 * group's name — first confirms what was typed into it, as leaving it does (D-306), and then
 * `onClose` asks the page to close the window.
 */
export function closeConfirmingTyped(
  own: RefObject<HTMLElement | null>,
  onClose: () => void,
): void {
  const focused = own.current?.ownerDocument.activeElement;
  if (
    focused instanceof HTMLElement &&
    focused.matches("input") &&
    own.current?.contains(focused) === true
  )
    focused.blur();
  onClose();
}

/**
 * The top of the window: its heading and, at its right end, the switch „Opisy” (D-486), where the page
 * gives the window its setting, and „✕”, which asks the window to close. The switch is the shared
 * switch of a setting (D-501); pressing it changes the setting alone, never the rule, the field open
 * or the window's place.
 */
export function RuleWindowTop({
  headingId,
  heading,
  descriptions,
  described,
  onClose,
}: {
  headingId: string;
  heading: string;
  descriptions: DescriptionsSetting | undefined;
  described: boolean;
  onClose: () => void;
}) {
  return (
    <div className="rule-panel-top">
      <h3 className="rule-panel-heading" id={headingId}>
        {heading}
      </h3>
      <span className="rule-panel-top-controls">
        {descriptions === undefined ? null : (
          <ReactSwitch
            label="Opisy"
            on={described}
            onClick={() => descriptions.set(!described)}
          />
        )}
        <ReactButton
          text="✕"
          label="Zamknij okno"
          variant="square"
          onClick={onClose}
        />
      </span>
    </div>
  );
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
  "subscribe" | "standing" | "stood" | "closed" | "began" | "begunIn" | "ended"
>;

/** What a window of a rule takes of its hint: the frame to draw, and the pick of an action to tell. */
export type WindowHint = { frame: ReactNode; picked: (action: string) => void };

/**
 * Ends each moment that lasts in a window `which` takes, in a microtask, so outside any drawing,
 * since the tracker draws anew as it counts the hint; nothing where it takes none. The tracker, one
 * memory of the page for both panels, holds the window each moment began in.
 */
function endHeld(
  tracker: WindowHintTracker,
  which: (window: HintWindow) => boolean,
): void {
  if (tracker.begunIn(which).length === 0) return;
  queueMicrotask(() => {
    for (const id of tracker.begunIn(which)) tracker.ended(id);
  });
}

/** Ends the moments begun in a window on the screen of a map run, at the end of that map run. */
export function endRunWindowHints(tracker: WindowHintTracker): void {
  endHeld(tracker, (window) => window.run);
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
  const inWindows = useStandingHints(tracker, {
    mapCard: false,
    places: ["ruleWindow"],
  });
  useEffect(() => {
    if (!stands && tracker !== undefined)
      endHeld(tracker, (window) => window.panel === panel);
  });
  if (tracker === undefined) return undefined;
  const standing = runOver
    ? []
    : inWindows.filter(({ window }) => window?.panel === panel);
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
        if (secondPlace?.actions.some((each) => each === action))
          tracker.began(id, { panel, run });
      }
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
 * „Usuń z regułami” of a group, which deletes it at once (D-303, D-507). An arrow keeps the focus, or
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
          variant="square"
          disabled={!arrows.up}
          buttonRef={up}
          onClick={() => move(-1)}
        />
        <ReactButton
          text="↓"
          label={isRule ? "W dół" : "Grupa w dół"}
          variant="square"
          disabled={!arrows.down}
          buttonRef={down}
          onClick={() => move(1)}
        />
      </span>
      <ReactButton
        text={isRule ? "Usuń" : "Usuń z regułami"}
        kind="destructive"
        variant="small"
        onClick={remove}
      />
    </div>
  );
}
