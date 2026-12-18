/**
 * The row of a rule and the header of a group in the list of rules (D-288, D-296, D-306), with the
 * drop line and the parts only they draw. It is kept apart from `rule-list.tsx` so that the rows can
 * change on their own, and it imports nothing from that file (D-425): what both use is defined here.
 */
import type {
  CSSProperties,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
} from "react";
import { ACTIONS } from "../sim/data/actions.js";
import type { RuleSigns } from "../sim/game.js";
import { actionTarget } from "../sim/skills.js";
import type {
  GameState,
  GroupId,
  JoinedCondition,
  Program,
  RuleGroup,
  RuleId,
} from "../sim/types.js";
import { ReactButton } from "./controls/react-button.js";
import {
  actionTime,
  countText,
  groupArrows,
  groupNumber,
  groupSummary,
  ruleArrows,
  ruleNumber,
  ruleSentence,
  type RuleField,
} from "./program-editor.js";
import type { RuleDrag } from "./rule-drag.js";
import { conditionLines } from "./rule-sentence.js";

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
 * Whether a click reached the row or header itself or its text, its handle included, not a button in
 * it. A drag by the handle gives no click, so a click on the handle opens as the text does (D-306, D-296).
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
 * The text of a row or a header, its handle included, in an element of its own beside the buttons,
 * which a click on the text asks to open. The element takes the click itself, not the row that also
 * holds the buttons, because Chromium's touch adjustment gives a tap that lands near a button to that
 * button unless an element that takes clicks and holds no button lies under the finger, so a tap on
 * the text beside the buttons of the phone layout opens the rule and moves or deletes nothing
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
 * An empty element of a row or a header that a click asks to open, for the same reason as the text
 * (`RowText`): a gap before the arrows and between two buttons, the spacer between the arrows and the
 * other buttons, and, in a header, a cover behind its collapser, so that in the phone layout no part
 * of a header beside the collapser's touch field is bare, which Chromium's touch adjustment passes
 * over for a near button. The stylesheet draws none of them in the computer layout.
 */
function Gap({
  onOpen,
  spacer = false,
}: {
  onOpen: () => void;
  spacer?: boolean;
}) {
  return (
    <span
      className={spacer ? "rule-list-gap rule-list-spacer" : "rule-list-gap"}
      aria-hidden="true"
      onClick={onOpen}
    />
  );
}

/** The rules the rows „Teraz” and „Potem” name, whose rows carry the plaques; null where none. */
export type PlaqueRules = { now: RuleId | null; next: RuleId | null };

/** The edits a row, a header or a group's actions ask of the list. */
export type ListEdits = {
  move: (group: RuleGroup, index: number, offset: -1 | 1) => void;
  moveGroup: (index: number, offset: -1 | 1) => void;
  remove: (group: RuleGroup, index: number) => void;
  add: (group: RuleGroup) => void;
  toggleFold: (id: GroupId) => void;
  removeWholeGroup: (group: RuleGroup) => void;
};

/**
 * What the rows and the groups of one drawing of the list share: the props the page gave, the drag,
 * the references of the focus and of the rule panel, and the edits. It is made again at each
 * drawing, so a row reads the current program and never a stale one.
 */
export type ListParts = {
  state: GameState;
  program: Program;
  counts: GameState["ruleCounts"];
  folded: readonly GroupId[];
  open: { groupId: GroupId; ruleId: number | null } | null;
  panel: ReactNode;
  signs: RuleSigns | null;
  plaques: PlaqueRules;
  drag: RuleDrag;
  /** The ref of a control the focus may need to reach, kept under its key while it stands. */
  track: (key: string) => (element: HTMLElement | null) => void;
  /** The ref of the place the one rule panel is moved to. */
  seatPanel: (place: HTMLElement | null) => void;
  onOpen: (target: RuleListTarget) => void;
  edits: ListEdits;
};

/**
 * The drop line, drawn where the drag in hand would land: an item of the list of rules where it stands
 * among rows, a block elsewhere. It takes the drag's events itself and keeps the landing it shows, so
 * the line, which moves the rows below it, does not move away from under a pointer standing still.
 */
export function DropLine({
  drag,
  item = false,
}: {
  drag: RuleDrag;
  item?: boolean;
}) {
  const Line = item ? "li" : "div";
  return (
    <Line
      className="drop-line"
      aria-hidden="true"
      onDragOver={drag.overLine}
      onDrop={drag.dropOnLine}
    >
      tu wyląduje
    </Line>
  );
}

/**
 * The lists of a condition that stand set in, a column each, the whole condition counting as the first,
 * as many as the window sets in (`INDENTED_LEVELS` in `condition-field.tsx`): measured in a row at a
 * page area 360 px wide, the text of the fourth list keeps 140 px, which holds on one line the name of
 * every condition of the closed list but „Zostało mniej niż — ognisko”, and a fifth would keep 112 px,
 * too narrow for „Temperatura poniżej” (D-396). A deeper list stands in the columns of the one it is
 * in, its „(” opening its text.
 */
const INDENTED_LISTS = 4;

/**
 * A condition in lines (D-288): each line its columns — the word of a connective, „(” of a bracket or
 * nothing, a bracket's column with a line at its left — then its text (`conditionLines`).
 */
function ConditionLines({ condition }: { condition: JoinedCondition }) {
  return conditionLines(condition, INDENTED_LISTS).map((line, at) => (
    <span className="rule-line" key={at}>
      {line.cells.map((cell, place) => (
        <span
          className={cell === "(" ? "rule-line-cell opens" : "rule-line-cell"}
          key={place}
        >
          {cell}
        </span>
      ))}
      <span className="rule-line-text">{line.text}</span>
    </span>
  ));
}

/**
 * The sentence of a rule's row (D-288): its condition in lines, a condition of one row on one line,
 * and the action on the line under them, „→” in the column of the connectives' words, so the actions
 * of all rules stand in one column. A rule of one condition takes two lines rather than „Zapas poniżej
 * 8 szt. · Patyk → Zbierz — Patyk” on one, because at a page area 360 px wide such a line broke after
 * „→” and put the action under the condition from the left of its text anyway, so the phone layout gave
 * the two lines no taller a list, and the actions of every rule then read down one column. `action` is
 * the action with what stands after it: its reason, time and count. `plaques`, where the row carries
 * „teraz” or „potem”, stand between the condition and the line of the action, and the stylesheet puts
 * them at the right of the condition's first line, so a wrap of the line of the action, with its data,
 * never takes them under the action (D-334, D-335).
 */
function RuleLines({
  condition,
  plaques,
  action,
}: {
  condition: JoinedCondition;
  plaques: ReactNode;
  action: ReactNode;
}) {
  return (
    <span
      className={
        plaques === null ? "rule-sentence" : "rule-sentence carries-plaques"
      }
    >
      <span className="rule-condition">
        <ConditionLines condition={condition} />
      </span>
      {plaques}
      <span className="rule-line">
        <span className="rule-line-cell rule-arrow">→</span>
        <span className="rule-line-text rule-line-flow">{action}</span>
      </span>
    </span>
  );
}

type RowProps = {
  parts: ListParts;
  group: RuleGroup;
  groupIndex: number;
  index: number;
  /** Whether the open panel stands under this row. */
  panelHere: boolean;
};

/** The row of a rule and, where the open panel stands under it, the item that holds the panel. */
function RuleRow({ parts, group, groupIndex, index, panelHere }: RowProps) {
  const { state, program, counts, open, signs, drag, track, onOpen, edits } =
    parts;
  const each = group.rules[index];
  const plaqueWords = [
    parts.plaques.now === each.id ? "teraz" : null,
    parts.plaques.next === each.id ? "potem" : null,
  ].filter((word) => word !== null);
  const sentence = ruleSentence(each);
  // The time of an action whose target gives it is that of the target, and no price stands in the row.
  const time = actionTime(state, each.action.kind, actionTarget(each.action));
  const arrows = ruleArrows(program, group.id, index);
  const isOpen = open?.groupId === group.id && open.ruleId === each.id;
  const openRule = () => onOpen({ groupId: group.id, ruleId: each.id });
  const target = { over: "row", group, index } as const;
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
    <>
      <li
        className={`rule-list-row${isOpen ? " open" : ""}${standing}${
          judged === undefined ? "" : ` bar-${judged.bar}`
        }`}
        data-rule={each.id}
        tabIndex={0}
        aria-current={isOpen ? "true" : undefined}
        ref={track(`rule:${each.id}:open`)}
        onClick={(event) => {
          if (clickedBare(event)) openRule();
        }}
        onKeyDown={(event) => {
          if (!asksToOpen(event)) return;
          event.preventDefault();
          openRule();
        }}
        onDragOver={(event) => drag.dragOver(event, target)}
        onDrop={(event) => drag.drop(event, target)}
      >
        <RowText onOpen={openRule}>
          <span
            className="drag-handle"
            draggable
            aria-hidden="true"
            title="Przeciągnij regułę"
            onDragStart={(event) =>
              drag.startDrag(
                event,
                { kind: "rule", id: each.id },
                event.currentTarget.closest("li"),
              )
            }
          >
            ⋮⋮
          </span>
          <span className="rule-number">{ruleNumber(groupIndex, index)}</span>
          <RuleLines
            condition={each.condition}
            plaques={
              plaqueWords.length === 0 ? null : (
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
              )
            }
            action={
              <>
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
                {time === null && counts === null ? null : (
                  <span className="rule-meta">
                    {time === null ? null : (
                      <span className="rule-time">{time}</span>
                    )}
                    {counts === null ? null : (
                      <span className="rule-count">
                        {countText(counts[each.id] ?? 0)}
                      </span>
                    )}
                  </span>
                )}
              </>
            }
          />
        </RowText>
        <span className="rule-list-controls">
          <Gap onOpen={openRule} />
          <span className="rule-list-arrows">
            <ReactButton
              text="↑"
              label="W górę"
              variant="square"
              disabled={!arrows.up}
              buttonRef={track(`rule:${each.id}:up`)}
              onClick={() => edits.move(group, index, -1)}
            />
            <Gap onOpen={openRule} />
            <ReactButton
              text="↓"
              label="W dół"
              variant="square"
              disabled={!arrows.down}
              buttonRef={track(`rule:${each.id}:down`)}
              onClick={() => edits.move(group, index, 1)}
            />
          </span>
          <Gap onOpen={openRule} spacer />
          <ReactButton
            text="Usuń"
            kind="destructive"
            variant="small"
            buttonRef={track(`rule:${each.id}:remove`)}
            onClick={() => edits.remove(group, index)}
          />
        </span>
      </li>
      {panelHere ? (
        // Not an item of the list of rules to assistive technology: the rules are counted without it.
        <li
          className="rule-list-panel"
          role="presentation"
          ref={parts.seatPanel}
        />
      ) : null}
    </>
  );
}

type GroupProps = {
  parts: ListParts;
  group: RuleGroup;
  groupIndex: number;
};

/**
 * The header of a group: its collapser, which alone folds and unfolds the group (D-500), its handle,
 * name, condition and counts, the arrows that move the group one place (D-288), and the button that
 * removes it. The collapser stands first and has a touch field of its own, since the header around it
 * folds nothing; the cover behind it opens the group as its text does (D-296).
 */
function GroupHeader({ parts, group, groupIndex }: GroupProps) {
  const { program, counts, folded, open, signs, drag, track, onOpen, edits } =
    parts;
  const summary = groupSummary(group, counts);
  const arrows = groupArrows(program, groupIndex);
  const isFolded = folded.includes(group.id);
  const isOpen = open?.groupId === group.id && open.ruleId === null;
  const openGroup = () => onOpen({ groupId: group.id, ruleId: null });
  const bar = signs?.judgement.groups[group.id];
  return (
    <div
      className={`rule-list-header${isOpen ? " open" : ""}${
        bar === undefined ? "" : ` bar-${bar}`
      }`}
      tabIndex={0}
      aria-current={isOpen ? "true" : undefined}
      ref={track(`group:${group.id}:open`)}
      onClick={(event) => {
        if (clickedBare(event)) openGroup();
      }}
      onKeyDown={(event) => {
        if (!asksToOpen(event)) return;
        event.preventDefault();
        openGroup();
      }}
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
        <span
          className="drag-handle"
          draggable
          aria-hidden="true"
          title="Przeciągnij grupę"
          onDragStart={(event) =>
            drag.startDrag(
              event,
              { kind: "group", id: group.id },
              event.currentTarget.closest("section"),
            )
          }
        >
          ⋮⋮
        </span>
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
          <span className="rule-list-condition">
            <ConditionLines condition={group.condition} />
          </span>
        </span>
      </RowText>
      <span className="rule-list-controls">
        <Gap onOpen={openGroup} />
        <span className="rule-list-arrows">
          <ReactButton
            text="↑"
            label="Grupa w górę"
            variant="square"
            disabled={!arrows.up}
            buttonRef={track(`group:${group.id}:up`)}
            onClick={() => edits.moveGroup(groupIndex, -1)}
          />
          <Gap onOpen={openGroup} />
          <ReactButton
            text="↓"
            label="Grupa w dół"
            variant="square"
            disabled={!arrows.down}
            buttonRef={track(`group:${group.id}:down`)}
            onClick={() => edits.moveGroup(groupIndex, 1)}
          />
        </span>
        <Gap onOpen={openGroup} spacer />
        <ReactButton
          text="✕"
          label="Usuń grupę"
          kind="destructive"
          variant="square"
          buttonRef={track(`group:${group.id}:remove`)}
          onClick={() => edits.removeWholeGroup(group)}
        />
      </span>
    </div>
  );
}

/** One group: its header, the place of the panel where it stands here, its rules and its „+ reguła”. */
export function GroupSection({ parts, group, groupIndex }: GroupProps) {
  const { folded, open, panel, drag, track, seatPanel, edits } = parts;
  const { landing } = drag;
  const isFolded = folded.includes(group.id);
  const target = { over: "group", group } as const;
  const lands = landing?.kind === "rule" && landing.groupId === group.id;
  const lineAt = lands ? landing.beforeId : undefined;
  // The panel stands under the open rule's row; under the header where the group's own is open, or
  // where the rule's row is not drawn because the group is folded.
  const panelOpenHere = panel !== null && open?.groupId === group.id;
  const panelUnderRow =
    panelOpenHere &&
    !isFolded &&
    group.rules.some((each) => each.id === open.ruleId);
  const rows = group.rules.flatMap((each, index) => [
    lands && lineAt === each.id ? (
      <DropLine key={`line-${each.id}`} drag={drag} item />
    ) : null,
    <RuleRow
      key={each.id}
      parts={parts}
      group={group}
      groupIndex={groupIndex}
      index={index}
      panelHere={panelUnderRow && open.ruleId === each.id}
    />,
  ]);
  return (
    <section
      className="rule-list-group"
      data-group={group.id}
      onDragOver={(event) => drag.dragOver(event, target)}
      onDrop={(event) => drag.drop(event, target)}
    >
      <GroupHeader parts={parts} group={group} groupIndex={groupIndex} />
      {panelOpenHere && !panelUnderRow ? (
        <div className="rule-list-panel" ref={seatPanel} />
      ) : null}
      {isFolded ? (
        lands ? (
          <DropLine drag={drag} />
        ) : null
      ) : (
        <>
          {group.rules.length === 0 ? (
            <p className="rule-list-empty">Pusta grupa — przepuszcza dalej.</p>
          ) : null}
          <ol className="rule-list-rules">
            {rows}
            {lands && lineAt === undefined ? (
              <DropLine drag={drag} item />
            ) : null}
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
