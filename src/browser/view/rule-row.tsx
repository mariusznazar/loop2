/**
 * The row of a rule and the header of a group in the list of rules (D-288, D-296, D-306), with the
 * parts only they draw; a press on either may become its drag (`rule-drag.ts`). It is kept apart from
 * `rule-list.tsx` so that the rows can change on their own, and it imports nothing from that file
 * (D-425): what both use is defined here. A row holds no button but the mark of its fault (D-305), a
 * header holds none but its collapser, and none stands as open, since the editing takes the place of the
 * list (D-288, D-308).
 */
import { Fragment, useRef } from "react";
import type {
  CSSProperties,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
} from "react";
import { HINTS, type HintElement } from "../sim/data/hints.js";
import { goneRuleReason, isGonePart } from "../sim/gone-parts.js";
import type { RuleSigns } from "../sim/run-readouts.js";
import type { PickRow } from "../sim/pick-reading.js";
import type { RuleFault } from "../sim/rule-faults.js";
import { actionTarget } from "../sim/skills.js";
import type {
  GameState,
  GroupId,
  Program,
  RuleGroup,
  RuleId,
} from "../sim/types.js";
import { ReactButton } from "./controls/react-button.js";
import {
  actionTime,
  groupNumber,
  ruleNumber,
  type RuleField,
} from "./program-editor.js";
import { useProgramKind } from "./program-kind.js";
import type { RuleDrag } from "./rule-drag.js";
import {
  actionSentence,
  conditionParts,
  countText,
  groupSummary,
  type SentencePiece,
} from "./rule-sentence.js";
import {
  causeOf,
  FaultExplanation,
  FaultMark,
  faultWords,
  GroupFaultMark,
} from "./rule-fault.js";
import { amberRules } from "./tutorial-moments.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";
import { GameIcon } from "./controls/react-game-icon.js";
import { actionLook } from "./icon-look.js";

/** The name of the amber bar of a rule for the tutorial: the element the step „Pomarańczowy pasek” lights up (D-482, D-527). */
const AMBER_MARK: HintElement = "amberBar";

/**
 * The row, or with a null rule the header of the group, a click or an addition asks to open. The
 * editing opens with no pick open (D-306), except that of a rule just added, which asks for the pick
 * of its condition with `field` (D-124) and says with `justAdded` that its conditions suggest an action
 * (D-988).
 */
export type RuleListTarget = {
  groupId: GroupId;
  ruleId: number | null;
  field?: RuleField;
  justAdded?: true;
};

/** „1 reguła”, „2 reguły”, „5 reguł”: the number of a group's rules in the player's words. */
function ruleCountText(count: number): string {
  const last = count % 10;
  const tens = count % 100;
  if (count === 1) return "1 reguła";
  if (last >= 2 && last <= 4 && (tens < 12 || tens > 14))
    return `${count} reguły`;
  return `${count} reguł`;
}

/** Whether a key press on a row or a header itself, not on a button inside it, asks to open. */
function asksToOpen(event: KeyboardEvent<HTMLElement>): boolean {
  return (
    event.target === event.currentTarget &&
    (event.key === "Enter" || event.key === " ")
  );
}

/**
 * Whether a click reached the row or header itself or its text, „⠿” included, not a button in it. The
 * list keeps the click a browser sends after a drag from reaching the row (`swallowClick` of
 * `rule-drag.ts`), so a click here is one with no movement, which opens (D-306, D-296).
 */
function clickedBody(event: MouseEvent<HTMLElement>): boolean {
  return !(event.target instanceof Element && event.target.closest("button"));
}

/**
 * Whether a click reached the bare row or header, outside its text and its gaps, which ask for
 * themselves.
 */
function clickedBare(event: MouseEvent<HTMLElement>): boolean {
  return (
    clickedBody(event) &&
    !(
      event.target instanceof Element &&
      event.target.closest(".rule-list-body, .rule-list-gap")
    )
  );
}

/**
 * The text of a row or a header, „⠿” included, in an element of its own beside the collapser of a
 * header, which a click on the text asks to open. The element takes the click itself, not the header
 * that also holds the collapser, because Chromium's touch adjustment gives a tap that lands near a
 * button to that button unless an element that takes clicks and holds no button lies under the finger,
 * so a tap on the text beside the collapser of the phone layout opens the group and folds nothing
 * (D-396, D-306, D-296). In the computer layout the stylesheet draws the element as if its parts stood
 * in the row itself (`display: contents`); in the phone layout it is a box over the whole line of the
 * text, to its right end.
 */
function RowText({
  onOpen,
  children,
}: {
  onOpen: () => void;
  children: ReactNode;
}) {
  return (
    <span
      className="rule-list-body"
      onClick={(event) => {
        if (clickedBody(event)) onOpen();
      }}
    >
      {children}
    </span>
  );
}

/**
 * An empty element of a header that a click asks to open, for the same reason as the text (`RowText`):
 * a cover behind its collapser, so that in the phone layout no part of a header beside the collapser's
 * touch field is bare, which Chromium's touch adjustment passes over for a near button. The stylesheet
 * draws none of it in the computer layout.
 */
function Gap({ onOpen }: { onOpen: () => void }) {
  return <span className="rule-list-gap" aria-hidden="true" onClick={onOpen} />;
}

/**
 * A sentence in pieces (`conditionParts`): plain text, and the words of an element the game no longer
 * has in the warning role, where it stands (D-547, styleguide rule "Program editor and the editing of a rule").
 */
export function SentenceParts({ pieces }: { pieces: SentencePiece[] }) {
  return pieces.map((piece, index) =>
    piece.gone ? (
      <span className="rule-gone" key={index}>
        {piece.text}
      </span>
    ) : (
      piece.text
    ),
  );
}

/** The rules the rows „Teraz” and „Potem” name, whose rows carry the plaques; null where none. */
export type PlaqueRules = { now: RuleId | null; next: RuleId | null };

/** The edits a group's actions and its collapser ask of the list. */
export type ListEdits = {
  add: (group: RuleGroup) => void;
  /** Whether „+ reguła” has an action to start a rule from, so that it stands active. */
  adds: boolean;
  toggleFold: (id: GroupId) => void;
};

/**
 * A play of the animation of the pick the page asks the list for (D-518): the rows the function of the
 * simulation that picks the rule read, each with what it found (`readPick`), and the number of the
 * play. A play asked for again has a number the list has not drawn yet, which starts the animation
 * anew from the top; the same number drawn again leaves it where it stands.
 */
export type PickPlay = { round: number; rows: readonly PickRow[] };

/** The tone of a mark of the pick: found fit, found unfit, or found fit but unable to start. */
type MarkTone = "met" | "unmet" | "blocked";

/** One mark of the pick on a row: the step the row lights at, the words and the tone of the words. */
type PickMark = { step: number; words: string; tone: MarkTone };

/** The marks of one play by the row they stand on, keyed `group:{id}` and `rule:{id}`. */
export type PickMarks = {
  round: number;
  marks: ReadonlyMap<string, PickMark>;
};

/** What the pick found of a row, as the words the data give it (`HINTS.pickAnimation.marks`) and their tone. */
function markOf(found: PickRow["found"]): Omit<PickMark, "step"> {
  const words = HINTS.pickAnimation.marks;
  switch (found) {
    case "holds":
      return { words: words.groupMet, tone: "met" };
    case "skipped":
      return { words: words.groupSkipped, tone: "unmet" };
    case "doesNotHold":
      return { words: words.noMatch, tone: "unmet" };
    case "cannotStart":
      return { words: words.cannotStart, tone: "blocked" };
    case "wins":
      return { words: words.wins, tone: "met" };
  }
}

/**
 * The marks of a play over the rows the list draws now: a row the pick read is marked with what it
 * found, and the steps count only the rows that are drawn, so a rule in a folded group, which has no
 * row, takes no step and the lighting does not wait for it. Null with no play.
 */
export function pickMarks(
  play: PickPlay | null,
  program: Program,
  folded: readonly GroupId[],
): PickMarks | null {
  if (play === null) return null;
  const drawn = new Set<string>();
  for (const group of program.groups) {
    drawn.add(`group:${group.id}`);
    if (folded.includes(group.id)) continue;
    for (const each of group.rules) drawn.add(`rule:${each.id}`);
  }
  const marks = new Map<string, PickMark>();
  for (const row of play.rows) {
    const key = `${row.kind}:${row.id}`;
    if (drawn.has(key))
      marks.set(key, { step: marks.size, ...markOf(row.found) });
  }
  return { round: play.round, marks };
}

/**
 * The lighting of a row the pick reads, drawn over the row for the time of one step; the stylesheet
 * gives it none where the setting for motion asks for less. The row draws it under the play's number
 * as its key, so a new play draws it anew and the animation begins again.
 */
function PickLight({ mark }: { mark: PickMark }) {
  return (
    <span
      className="scan-light"
      aria-hidden="true"
      style={{ "--scan-step": mark.step } as CSSProperties}
    />
  );
}

/** What the pick found of a row, in words, which stands from the step of its row on (`PickLight`). */
function PickWords({ mark }: { mark: PickMark }) {
  return (
    <span
      className={`scan-mark scan-mark-${mark.tone}`}
      style={{ "--scan-step": mark.step } as CSSProperties}
    >
      {mark.words}
    </span>
  );
}

/**
 * What the rows and the groups of one drawing of the list share: the props the page gave, the drag,
 * the references of the focus, and the edits. It is made again at each drawing, so a row reads the
 * current program and never a stale one.
 */
export type ListParts = {
  state: GameState;
  counts: GameState["ruleCounts"];
  folded: readonly GroupId[];
  signs: RuleSigns | null;
  plaques: PlaqueRules;
  /** The marks of the animation of the pick being played, or null where none plays (D-518). */
  pick: PickMarks | null;
  /** The rule whose amber bar carries the mark of the step „Pomarańczowy pasek” (D-527); null where none does. */
  amber: RuleId | null;
  /** The program the rows draw: a covered rule's explanation quotes the row of the rule that covers it. */
  program: Program;
  /** The standing marks of the rules, each with its fault (`standingMarks`); empty where none stands (D-305). */
  faults: Record<RuleId, RuleFault>;
  /** The name of the character the explanations of the faults give. */
  name: string;
  /** The rule whose explanation is unfolded, or null where none is (one at a time). */
  openFault: RuleId | null;
  /** Unfolds the explanation of a rule's fault, or folds it where it stands. */
  toggleFault: (id: RuleId) => void;
  /** The rules set apart by „Pokaż obie reguły” while its explanation stands (D-811); empty where none is. */
  apart: readonly RuleId[];
  /** Sets the rule of an explanation and its cause apart, unfolding the groups of both (D-811). */
  showBoth: (id: RuleId) => void;
  /** Unfolds a folded group and the explanation of its first rule with a fault (the mark of its header). */
  openGroupFault: (groupId: GroupId) => void;
  drag: RuleDrag;
  /** The ref of a control the focus may need to reach, kept under its key while it stands. */
  track: (key: string) => (element: HTMLElement | null) => void;
  onOpen: (target: RuleListTarget) => void;
  edits: ListEdits;
};

/**
 * The rule whose amber bar the step of a rule that cannot start stands at (D-527): the highest amber bar of the rules
 * the list shows, kept while that bar is amber, and then the highest other one. A rule in a folded group is not shown, so
 * it is never chosen and a bar that is chosen and then hidden gives its place at once to a bar that is shown (D-525).
 * Null while no bar the list shows is amber, and with no signs, where the list is not the copy's. The choice is kept in
 * the list, so it is lost with it, where the editing takes its place.
 */
export function useAmberMark(
  state: GameState,
  program: Program,
  folded: readonly GroupId[],
  signs: RuleSigns | null,
): RuleId | null {
  const kept = useRef<RuleId | null>(null);
  const shown = new Set(
    program.groups
      .filter((group) => !folded.includes(group.id))
      .flatMap((group) => group.rules.map((each) => each.id)),
  );
  const amber = signs === null ? [] : amberRules(state);
  const onScreen = amber.filter((id) => shown.has(id));
  if (kept.current === null || !onScreen.includes(kept.current))
    kept.current = onScreen[0] ?? null;
  return kept.current;
}

/**
 * „⠿” beside the number, which says that the whole line drags; the stylesheet shows it under the
 * pointer, and in the phone layout, where no pointer hovers, always, dimmed. A sign, not a handle, so
 * nothing reads it out.
 */
function Grip() {
  return (
    <span className="rule-grip" aria-hidden="true">
      ⠿
    </span>
  );
}

/**
 * The column at the right of a row: the plaques „teraz” and „potem” where the row carries them, over its
 * time and its count, one under the other, set to the right (D-334, D-335, D-93, D-293). It stands beside
 * the sentence, not in it, so a sentence that breaks or an action with a long name never takes the
 * plaques, the time or the count under it. Nothing is drawn where the row has none of the three.
 */
function RuleSide({
  plaqueWords,
  mark,
  time,
  count,
}: {
  plaqueWords: string[];
  /** The mark of the rule's fault, or null where it stands none (D-305). */
  mark: ReactNode;
  time: string | null;
  count: number | null;
}) {
  if (
    plaqueWords.length === 0 &&
    mark === null &&
    time === null &&
    count === null
  )
    return null;
  return (
    <span className="rule-side">
      {plaqueWords.length === 0 ? null : (
        <span className="rule-plaques">
          {plaqueWords.map((word) => (
            <span
              className={`rule-plaque rule-plaque-${word === "teraz" ? "now" : "next"}`}
              key={word}
            >
              {word}
            </span>
          ))}
        </span>
      )}
      {mark}
      {time === null ? null : <span className="rule-time">{time}</span>}
      {count === null ? null : (
        <span className="rule-count">{countText(count)}</span>
      )}
    </span>
  );
}

type RowProps = {
  parts: ListParts;
  group: RuleGroup;
  groupIndex: number;
  index: number;
};

/**
 * The row of a rule: its number in a column of its own, its sentence — the condition as one text that
 * breaks with the width, and „→” with the action under it, the reason the rule cannot start after the
 * action — and at the right its column (`RuleSide`). The bar at the left edge and the background say
 * the state of the rule (D-308).
 */
function RuleRow({ parts, group, groupIndex, index }: RowProps) {
  const { state, counts, signs, drag, track, onOpen, pick } = parts;
  const programKind = useProgramKind();
  const each = group.rules[index];
  const mark = pick?.marks.get(`rule:${each.id}`);
  const fault: RuleFault | undefined = parts.faults[each.id];
  const explained = fault !== undefined && parts.openFault === each.id;
  const words =
    fault === undefined
      ? null
      : faultWords(parts.program, each.id, fault, parts.name);
  const plaqueWords = [
    parts.plaques.now === each.id ? "teraz" : null,
    parts.plaques.next === each.id ? "potem" : null,
  ].filter((word) => word !== null);
  // The time of an action whose target gives it is that of the target, and no price stands in the row;
  // a gone action has no time (D-547).
  const time = isGonePart(each.action)
    ? null
    : actionTime(state, each.action.kind, actionTarget(each.action));
  const openRule = () => onOpen({ groupId: group.id, ruleId: each.id });
  const lifted = drag.dragged?.kind === "rule" && drag.dragged.id === each.id;
  const judged = signs?.judgement.rules[each.id];
  // The words of a gone part already stand in the line, so the reason they give is not repeated (D-547).
  // The rule whose action goes on names no reason, so it does not say at once that it runs and cannot
  // start; the reason stands again once the action has ended (D-308). The judging keeps the reason.
  const reason =
    goneRuleReason(each) === null && signs?.running !== each.id
      ? judged?.reason
      : null;
  const standing =
    signs === null
      ? ""
      : signs.judgement.winner?.id === each.id
        ? " winning"
        : signs.running === each.id
          ? " running"
          : "";
  return (
    <Fragment>
      <li
        className={`rule-list-row${standing}${
          judged === undefined ? "" : ` bar-${judged.bar}`
        }${lifted ? " lifted" : ""}${mark === undefined ? "" : " scanning"}${
          parts.apart.includes(each.id) ? " rule-apart" : ""
        }`}
        data-rule={each.id}
        {...(parts.amber === each.id
          ? { [TUTORIAL_MARKS.element]: AMBER_MARK }
          : {})}
        tabIndex={0}
        ref={track(`rule:${each.id}:open`)}
        onClick={(event) => {
          if (clickedBare(event)) openRule();
        }}
        onKeyDown={(event) => {
          if (!asksToOpen(event)) return;
          event.preventDefault();
          openRule();
        }}
        onPointerDown={(event) =>
          drag.press(event, { kind: "rule", id: each.id })
        }
      >
        {pick === null || mark === undefined ? null : (
          <PickLight key={pick.round} mark={mark} />
        )}
        <RowText onOpen={openRule}>
          <Grip />
          <span className="rule-number">{ruleNumber(groupIndex, index)}</span>
          <span className="rule-sentence">
            <span className="rule-condition">
              <SentenceParts
                pieces={conditionParts(each.condition, programKind)}
              />
            </span>
            <span className="rule-line">
              <span className="rule-arrow">→</span>
              <span className="rule-line-text rule-line-flow">
                {isGonePart(each.action) ? (
                  <span className="rule-action rule-gone">
                    {actionSentence(each.action)}
                  </span>
                ) : (
                  <span className="rule-action">
                    <GameIcon {...actionLook(each.action.kind)} />
                    {actionSentence(each.action)}
                  </span>
                )}
                {reason == null ? null : (
                  <span className="rule-reason">{reason}</span>
                )}
                {pick === null || mark === undefined ? null : (
                  <PickWords key={pick.round} mark={mark} />
                )}
              </span>
            </span>
          </span>
          <RuleSide
            plaqueWords={plaqueWords}
            mark={
              fault === undefined ? null : (
                <FaultMark
                  id={each.id}
                  open={explained}
                  onToggle={() => parts.toggleFault(each.id)}
                />
              )
            }
            time={time}
            count={counts === null ? null : (counts[each.id] ?? 0)}
          />
        </RowText>
      </li>
      {explained && words !== null ? (
        <FaultExplanation
          id={each.id}
          words={words}
          onBoth={
            causeOf(fault) === null ? null : () => parts.showBoth(each.id)
          }
        />
      ) : null}
    </Fragment>
  );
}

type GroupProps = {
  parts: ListParts;
  group: RuleGroup;
  groupIndex: number;
};

/**
 * The header of a group: its collapser, which alone folds and unfolds the group (D-500), „⠿”, its
 * number, name, counts and condition as one sentence under them; a press on it outside its collapser
 * may become the drag of the whole group. The collapser stands first and has a touch field of its own,
 * since the header around it folds nothing; the cover behind it opens the group as its text does (D-296).
 */
function GroupHeader({ parts, group, groupIndex }: GroupProps) {
  const { counts, folded, signs, drag, track, onOpen, edits, pick } = parts;
  const programKind = useProgramKind();
  const summary = groupSummary(group, counts);
  const isFolded = folded.includes(group.id);
  // The mark stands in a folded header only, when one of the group's rules has a fault (D-305).
  const groupFault = isFolded
    ? group.rules.find((each) => parts.faults[each.id] !== undefined)
    : undefined;
  const openGroup = () => onOpen({ groupId: group.id, ruleId: null });
  const bar = signs?.judgement.groups[group.id];
  const mark = pick?.marks.get(`group:${group.id}`);
  return (
    <div
      className={`rule-list-header${bar === undefined ? "" : ` bar-${bar}`}${
        mark === undefined ? "" : " scanning"
      }`}
      tabIndex={0}
      ref={track(`group:${group.id}:open`)}
      onClick={(event) => {
        if (clickedBare(event)) openGroup();
      }}
      onKeyDown={(event) => {
        if (!asksToOpen(event)) return;
        event.preventDefault();
        openGroup();
      }}
      onPointerDown={(event) =>
        drag.press(event, { kind: "group", id: group.id })
      }
    >
      {pick === null || mark === undefined ? null : (
        <PickLight key={pick.round} mark={mark} />
      )}
      <span className="rule-list-fold">
        <Gap onOpen={openGroup} />
        <ReactButton
          kind="collapser"
          label={isFolded ? "Rozwiń grupę" : "Zwiń grupę"}
          expanded={!isFolded}
          ownTouchField
          onClick={() => edits.toggleFold(group.id)}
        />
      </span>
      <RowText onOpen={openGroup}>
        <Grip />
        <span className="rule-list-number">{groupNumber(groupIndex)}</span>
        <span className="rule-list-text">
          <span className="rule-list-title">
            <span className="rule-list-name">{summary.name}</span>
            <span className="rule-list-meta">
              <span className="rule-list-size">
                {ruleCountText(summary.ruleCount)}
              </span>
              {groupFault === undefined ? null : (
                <GroupFaultMark
                  onToggle={() => parts.openGroupFault(group.id)}
                />
              )}
              {summary.executed === null ? null : (
                <span className="rule-list-count">
                  {countText(summary.executed)}
                </span>
              )}
            </span>
            {pick === null || mark === undefined ? null : (
              <PickWords key={pick.round} mark={mark} />
            )}
          </span>
          <span className="rule-list-condition">
            <SentenceParts
              pieces={conditionParts(group.condition, programKind)}
            />
          </span>
        </span>
      </RowText>
    </div>
  );
}

/**
 * One group: its header, its rules and its „+ reguła”. While the group is dragged, its header lifts
 * alone and the whole group dims in its place.
 */
export function GroupSection({ parts, group, groupIndex }: GroupProps) {
  const { folded, drag, track, edits } = parts;
  const isFolded = folded.includes(group.id);
  const lifted = drag.dragged?.kind === "group" && drag.dragged.id === group.id;
  return (
    <section
      className={lifted ? "rule-list-group lifted" : "rule-list-group"}
      data-group={group.id}
    >
      <GroupHeader parts={parts} group={group} groupIndex={groupIndex} />
      {isFolded ? null : (
        <>
          {group.rules.length === 0 ? (
            <p className="rule-list-empty">Pusta grupa — przepuszcza dalej.</p>
          ) : null}
          <ol className="rule-list-rules">
            {group.rules.map((each, index) => (
              <RuleRow
                key={each.id}
                parts={parts}
                group={group}
                groupIndex={groupIndex}
                index={index}
              />
            ))}
          </ol>
          <div className="rule-list-actions">
            <ReactButton
              text="+ reguła"
              kind="action"
              variant="small"
              buttonRef={track(`group:${group.id}:add`)}
              disabled={!edits.adds}
              onClick={() => edits.add(group)}
            />
          </div>
        </>
      )}
    </section>
  );
}
