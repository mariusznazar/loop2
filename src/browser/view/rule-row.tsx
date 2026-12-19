/**
 * The row of a rule and the header of a group in the list of rules (D-288, D-296, D-306), with the
 * parts only they draw; a press on either may become its drag (`rule-drag.ts`). It is kept apart from
 * `rule-list.tsx` so that the rows can change on their own, and it imports nothing from that file
 * (D-425): what both use is defined here. A row and a header hold no button but the header's
 * collapser, and none stands as open, since the editing takes the place of the list (D-288, D-308).
 */
import { useRef } from "react";
import type {
  CSSProperties,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
} from "react";
import { ACTIONS } from "../sim/data/actions.js";
import type { HintElement } from "../sim/data/hints.js";
import type { RuleSigns } from "../sim/game.js";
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
import type { RuleDrag } from "./rule-drag.js";
import { countText, groupSummary, ruleSentence } from "./rule-sentence.js";
import { amberRules } from "./tutorial-moments.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";

/** The name of the amber bar of a rule for the tutorial: the element the step „Pomarańczowy pasek” lights up (D-482, D-527). */
const AMBER_MARK: HintElement = "amberBar";

/**
 * The row, or with a null rule the header of the group, a click or an addition asks to open. The
 * editing opens with no pick open (D-306), except that of a rule just added, which asks for the pick
 * of its condition with `field` (D-124).
 */
export type RuleListTarget = {
  groupId: GroupId;
  ruleId: number | null;
  field?: RuleField;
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

/** The rules the rows „Teraz” and „Potem” name, whose rows carry the plaques; null where none. */
export type PlaqueRules = { now: RuleId | null; next: RuleId | null };

/** The edits a group's actions and its collapser ask of the list. */
export type ListEdits = {
  add: (group: RuleGroup) => void;
  toggleFold: (id: GroupId) => void;
};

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
  /** The rule whose amber bar carries the mark of the step „Pomarańczowy pasek” (D-527); null where none does. */
  amber: RuleId | null;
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
  time,
  count,
}: {
  plaqueWords: string[];
  time: string | null;
  count: number | null;
}) {
  if (plaqueWords.length === 0 && time === null && count === null) return null;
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
  const { state, counts, signs, drag, track, onOpen } = parts;
  const each = group.rules[index];
  const plaqueWords = [
    parts.plaques.now === each.id ? "teraz" : null,
    parts.plaques.next === each.id ? "potem" : null,
  ].filter((word) => word !== null);
  const sentence = ruleSentence(each);
  // The time of an action whose target gives it is that of the target, and no price stands in the row.
  const time = actionTime(state, each.action.kind, actionTarget(each.action));
  const openRule = () => onOpen({ groupId: group.id, ruleId: each.id });
  const lifted = drag.dragged?.kind === "rule" && drag.dragged.id === each.id;
  const judged = signs?.judgement.rules[each.id];
  const standing =
    signs === null
      ? ""
      : signs.judgement.winner?.id === each.id
        ? " winning"
        : signs.running === each.id
          ? " running"
          : "";
  return (
    <li
      className={`rule-list-row${standing}${
        judged === undefined ? "" : ` bar-${judged.bar}`
      }${lifted ? " lifted" : ""}`}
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
      <RowText onOpen={openRule}>
        <Grip />
        <span className="rule-number">{ruleNumber(groupIndex, index)}</span>
        <span className="rule-sentence">
          <span className="rule-condition">{sentence.condition}</span>
          <span className="rule-line">
            <span className="rule-arrow">→</span>
            <span className="rule-line-text rule-line-flow">
              <span className="rule-action">
                <span
                  className="icon-mask"
                  aria-hidden="true"
                  style={
                    {
                      "--icon": `url("/icons/${ACTIONS[each.action.kind].icon}.svg")`,
                    } as CSSProperties
                  }
                />
                {sentence.action}
              </span>
              {judged?.reason == null ? null : (
                <span className="rule-reason">{judged.reason}</span>
              )}
            </span>
          </span>
        </span>
        <RuleSide
          plaqueWords={plaqueWords}
          time={time}
          count={counts === null ? null : (counts[each.id] ?? 0)}
        />
      </RowText>
    </li>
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
  const { counts, folded, signs, drag, track, onOpen, edits } = parts;
  const summary = groupSummary(group, counts);
  const isFolded = folded.includes(group.id);
  const openGroup = () => onOpen({ groupId: group.id, ruleId: null });
  const bar = signs?.judgement.groups[group.id];
  return (
    <div
      className={`rule-list-header${bar === undefined ? "" : ` bar-${bar}`}`}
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
              {summary.executed === null ? null : (
                <span className="rule-list-count">
                  {countText(summary.executed)}
                </span>
              )}
            </span>
          </span>
          <span className="rule-list-condition">{summary.condition}</span>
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
              onClick={() => edits.add(group)}
            />
          </div>
        </>
      )}
    </section>
  );
}
