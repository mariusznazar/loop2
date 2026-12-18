/**
 * What makes the rule panel the editing of a rule or of a rule group (D-288, D-296, D-302, D-306,
 * D-482): the bar at its top with „← Program” and the breadcrumb, the sentence of the rule, the
 * section under its small heading, the bottom with the sentence of the copy, the deletion and
 * „Gotowe”, the confirmation of a field typed into before the editing closes, and the hint of the
 * tutorial the editing holds in its second place. The editing stands in the column, directly under
 * the row or the header that opened it, and lies over no row (`program-panel.css`). The rule panel
 * (`rule-panel.tsx`) draws these parts, and the program panel holds the Hook of the hint. Nothing
 * runs when the module is imported.
 */
import {
  type ReactNode,
  type RefObject,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { HINTS, type HintDef, type HintId } from "../sim/data/hints.js";
import { mapRunEnded } from "../sim/run.js";
import type { GameState, GroupId, Program, ProgramRule } from "../sim/types.js";
import type { MoveHint } from "./chronicle-entries.js";
import { ReactButton } from "./controls/react-button.js";
import type { DescriptionsSetting } from "./descriptions-setting.js";
import { focusClearOfHints, ReactHints } from "./controls/react-hint.js";
import { useStandingHints } from "./hint-reading.js";
import type { HintTracker, HintWindow } from "./hint-tracker.js";
import {
  groupNumber,
  removeGroup,
  removeRule,
  ruleNumber,
} from "./program-editor.js";
import { ruleSentence } from "./rule-sentence.js";

/** The sentence the editing of a group holds under the group's condition (D-23). */
export const GROUP_CONDITION_SENTENCE =
  "Gdy warunek grupy nie jest spełniony, program pomija wszystkie jej reguły.";

/** „Zmiana zeruje passę tego przejścia.”: the editing of the copy says it, and nothing of the counts (D-302). */
const COPY_NOTE = "Zmiana zeruje passę tego przejścia.";

/**
 * The breadcrumb of the editing: „Grupa {n} „{nazwa}”” for a group and „Grupa {n} „{nazwa}” › Reguła
 * {n.m}” for a rule, the place of a rule `ruleIndex` and null for the group's own editing. The name is
 * the one the program holds; a name of spaces alone, or none, leaves the part with the name out. Pure.
 */
export function editingCrumb(
  groupIndex: number,
  groupName: string,
  ruleIndex: number | null,
): string {
  const group =
    groupName.trim() === ""
      ? `Grupa ${groupNumber(groupIndex)}`
      : `Grupa ${groupNumber(groupIndex)} „${groupName}”`;
  return ruleIndex === null
    ? group
    : `${group} › Reguła ${ruleNumber(groupIndex, ruleIndex)}`;
}

/** `text` with its first letter small, so that a part of a row reads inside a sentence. */
function inSentence(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

/**
 * The rule as one sentence, „Gdy {warunek}, postać robi: {czynność}.” (D-288): its condition in the
 * form of the row of the rule, a condition of several with the word of its connective and a bracket in
 * round brackets, and its action with its target. Pure.
 */
export function ruleAsSentence(rule: ProgramRule): string {
  const { condition, action } = ruleSentence(rule);
  return `Gdy ${inSentence(condition)}, postać robi: ${inSentence(action)}.`;
}

/** The subscription of a panel given no setting of the switch „Objaśnienia”, which never changes. */
function hearNothing(): () => void {
  return () => undefined;
}

/**
 * Whether the switch „Objaśnienia” stands on (D-486), read from the page's setting so that a
 * change in one editing shows in every other; false for an editing given no setting.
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
 * „← Program”, „Gotowe” and Escape: the field typed into that holds the focus in the editing `own` —
 * the number or the group's name — first confirms what was typed into it, as leaving it does (D-306),
 * and then `onClose` asks the page to close the editing.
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
 * The top of the editing: „← Program”, which asks the editing to close, and the breadcrumb, which is
 * text and no control. The stylesheet holds the bar at the top of the column as the column scrolls.
 * The switch „Objaśnienia” (D-486) stands in the header of the program, not here (`program-head.tsx`).
 */
export function RuleEditingBar({
  crumbId,
  crumb,
  onBack,
}: {
  crumbId: string;
  crumb: string;
  onBack: () => void;
}) {
  return (
    <div className="rule-panel-top">
      <ReactButton text="← Program" variant="small" onClick={onBack} />
      <span className="rule-panel-crumb" id={crumbId}>
        {crumb}
      </span>
    </div>
  );
}

/** A section of the editing under its small heading in `accent`: „Kiedy” or „Co robi”. */
export function RuleEditingSection({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <div className="rule-panel-section">
      <h4 className="rule-panel-section-heading">{heading}</h4>
      {children}
    </div>
  );
}

/** What the bottom of the editing changes: the program shown and the rule or group the editing is open on. */
type BottomProps = {
  program: Program;
  groupId: GroupId;
  /** The rule the editing is open on; null for the editing of the group. */
  ruleId: number | null;
  /** The program shown is the copy a map run carries out, whose change sets the streak to zero. */
  copy: boolean;
  /** The editing's element, which the bottom reads the rule list from to give the focus after a deletion. */
  own: RefObject<HTMLElement | null>;
  onCommit: (program: Program, move?: MoveHint) => void;
  /** „Gotowe”: asks the editing to close. */
  onDone: () => void;
};

/**
 * The element of the list that takes the focus once the rule or the group the editing was open on is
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
 * The bottom of the editing, which scrolls with its content: the sentence of the copy where the
 * program shown is the copy (D-302), the destructive „Usuń regułę” or „Usuń z regułami”, which deletes
 * the rule or the group at once (D-303, D-507) and gives the focus to the list (`focusAfterDeletion`),
 * or to the „✕” of a frame of a hint lying over that element, and the main button „Gotowe” (D-274).
 */
export function RuleEditingBottom({
  program,
  groupId,
  ruleId,
  copy,
  own,
  onCommit,
  onDone,
}: BottomProps) {
  const groupAt = program.groups.findIndex((each) => each.id === groupId);
  const group = program.groups[groupAt];
  if (group === undefined) return null;
  const ruleAt =
    ruleId === null ? -1 : group.rules.findIndex((each) => each.id === ruleId);
  if (ruleId !== null && ruleAt < 0) return null;
  const isRule = ruleId !== null;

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
    <div className="rule-panel-bottom">
      {copy ? <p className="rule-panel-note">{COPY_NOTE}</p> : null}
      <ReactButton
        text={isRule ? "Usuń regułę" : "Usuń z regułami"}
        kind="destructive"
        variant="small"
        onClick={remove}
      />
      <ReactButton text="Gotowe" kind="main" onClick={onDone} />
    </div>
  );
}

/** What an editing of a rule asks of the tracker of the hints. */
export type EditingHintTracker = Pick<
  HintTracker,
  "subscribe" | "standing" | "stood" | "closed" | "began" | "begunIn" | "ended"
>;

/** What an editing of a rule takes of its hint: the frame to draw, and the pick of an action to tell. */
export type EditingHint = {
  frame: ReactNode;
  picked: (action: string) => void;
};

/**
 * Ends each moment that lasts in a window `which` takes, in a microtask, so outside any drawing,
 * since the tracker draws anew as it counts the hint; nothing where it takes none. The tracker, one
 * memory of the page for both panels, holds the window each moment began in.
 */
function endHeld(
  tracker: EditingHintTracker,
  which: (window: HintWindow) => boolean,
): void {
  if (tracker.begunIn(which).length === 0) return;
  queueMicrotask(() => {
    for (const id of tracker.begunIn(which)) tracker.ended(id);
  });
}

/** Ends the moments begun in an editing on the screen of a map run, at the end of that map run. */
export function endRunEditingHints(tracker: EditingHintTracker): void {
  endHeld(tracker, (window) => window.run);
}

const IDS = Object.keys(HINTS) as HintId[];

/**
 * The hint of the editing of a rule of one panel (D-482): the pick of an action the data name begins
 * it, and it ends once no editing of a rule stands in the panel. On the screen of a map run it
 * neither begins nor stands once the map run has ended.
 */
export function useEditingHint(
  tracker: EditingHintTracker | undefined,
  run: boolean,
  state: GameState,
  stands: boolean,
): EditingHint | undefined {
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
