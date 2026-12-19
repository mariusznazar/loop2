/**
 * The rows „Teraz” and „Potem” under the scene of the screen of a map run in React (D-334, D-335,
 * D-291, D-292, D-311): what the character does now and the rule the program picks when that action
 * ends, in the words of a rule's row. It draws from the game state and from what `nowAndNext` names, and only words and
 * roles. A row that names a rule of the copy is a control, built as the rows of the rule list are:
 * a click, Enter or Space on it asks, through `onShowRule`, to show the rule (D-336); a row that
 * names none is text. Each row opens with its word, „Teraz” or „Potem”, in an element of its own, and
 * „Teraz” draws, while an action goes on, the bar of its progress under the action and its minutes.
 * „Teraz” keeps one height, so its change moves nothing below it: in the computer
 * layout it cuts a longer text, in the phone layout it wraps it inside that height. Nothing runs when
 * the module is imported.
 */
import {
  Fragment,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { nowAndNext } from "../sim/game.js";
import type { GameState, Program, RuleId } from "../sim/types.js";
import {
  NEXT_LABEL,
  NOW_LABEL,
  PART_SEPARATOR,
  nowProgress,
  nowRows,
  waitsInPause,
  type NextRow,
  type NowRow,
} from "./now-lines.js";

/** The icon of an action, drawn as a mask in the colour of the text beside it (D-291). */
function ActionIcon({ icon }: { icon: string }) {
  return (
    <span
      className="icon-mask"
      aria-hidden="true"
      style={{ "--icon": `url("/icons/${icon}.svg")` } as CSSProperties}
    />
  );
}

/** The icon where there is one, the text in its role, and the text at the right where there is one. */
function RowParts({ row }: { row: NowRow | NextRow }) {
  return (
    <>
      <span className="now-main">
        {row.icon === null ? null : <ActionIcon icon={row.icon} />}
        <span
          className={row.role === "text" ? "now-text" : `now-text ${row.role}`}
        >
          {row.text}
        </span>
      </span>
      {row.right === null ? null : <RightText text={row.right} />}
    </>
  );
}

/**
 * The text at the right of a row, each of its parts, the number of the rule and the minutes, in an
 * element that does not break inside, so that a narrow row, the phone layout, breaks the text at the
 * separator between them and keeps each part whole (the stylesheet). The text of the row stays the
 * one string `nowRows` gives.
 */
function RightText({ text }: { text: string }) {
  return (
    <span className="now-right">
      {text.split(PART_SEPARATOR).map((part, index) => (
        <Fragment key={index}>
          {index === 0 ? null : PART_SEPARATOR}
          <span className="now-right-part">{part}</span>
        </Fragment>
      ))}
    </span>
  );
}

/**
 * The progress bar of an action under way: a track with its fill, whose share of the track is the
 * `--progress` the stylesheet reads, from 0 to 1 (D-334). The minutes beside it say the same in words.
 * The row keys it by the start minute of the action, as the scene keys the badge over the mage's head,
 * so a new action's bar is a new element that starts empty and never runs back from the last fill.
 */
function ActionBar({ progress }: { progress: number }) {
  return (
    <span className="now-bar" aria-hidden="true">
      <span
        className="now-bar-fill"
        style={{ "--progress": progress } as CSSProperties}
      />
    </span>
  );
}

/** Whether the program holds a rule of this number: a row names a rule only while the copy has it. */
function holdsRule(program: Program, ruleId: RuleId): boolean {
  return program.groups.some((group) =>
    group.rules.some((rule) => rule.id === ruleId),
  );
}

/**
 * A row of the class `className`. Where it names a rule of the copy it is a control, built as the
 * rows of the rule list are: a tab stop, a click, and Enter or Space; where it names none it is
 * text, which the keyboard does not reach and a click on which asks for nothing (D-336). The
 * stylesheet gives the look of a control under the pointer to the row that has a tab stop.
 */
function RuleRow({
  className,
  program,
  ruleId,
  onShowRule,
  children,
}: {
  className: string;
  program: Program;
  ruleId: RuleId | null;
  onShowRule: (ruleId: RuleId) => void;
  children: ReactNode;
}) {
  if (ruleId === null || !holdsRule(program, ruleId))
    return <div className={className}>{children}</div>;
  return (
    <div
      className={className}
      tabIndex={0}
      onClick={() => onShowRule(ruleId)}
      onKeyDown={(event: KeyboardEvent<HTMLElement>) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        // Space would otherwise scroll the page as well.
        event.preventDefault();
        onShowRule(ruleId);
      }}
    >
      {children}
    </div>
  );
}

/**
 * „Teraz” and then „Potem” as two sibling rows, with `underNow` right under „Teraz”, for the world
 * area to place under the scene. They draw nothing while the state holds no map run.
 */
export function NowRows({
  state,
  onShowRule,
  underNow,
}: {
  state: GameState;
  /** Called with the number of the rule a row names, when the player clicks the row or presses Enter or Space on it. */
  onShowRule: (ruleId: RuleId) => void;
  /** What stands between the two rows. */
  underNow?: ReactNode;
}) {
  const run = state.run;
  const lines = nowAndNext(state);
  if (run === null || lines === null) return null;
  const program = run.copy.program;
  const inPause = waitsInPause(state, lines);
  const rows = nowRows(lines, program, inPause);
  // In the pause of the first game minute the row names no rule and holds no bar (D-334).
  const progress = inPause ? null : nowProgress(lines.now, state.realMsCarry);
  return (
    <>
      <RuleRow
        className="now-row"
        program={program}
        ruleId={
          !inPause && lines.now.kind === "action" ? lines.now.ruleId : null
        }
        onShowRule={onShowRule}
      >
        <span className="now-label">{NOW_LABEL}</span>
        <RowParts row={rows.now} />
        {progress === null ? null : (
          <ActionBar key={run.current?.startMinute} progress={progress} />
        )}
      </RuleRow>
      {underNow}
      <RuleRow
        className="next-row"
        program={program}
        ruleId={lines.next.kind === "rule" ? lines.next.ruleId : null}
        onShowRule={onShowRule}
      >
        <span className="next-label">{NEXT_LABEL}</span>
        <RowParts row={rows.next} />
      </RuleRow>
    </>
  );
}
