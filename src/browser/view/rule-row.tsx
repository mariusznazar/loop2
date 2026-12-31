/**
 * The row of a rule and the header of a group in the list of rules (D-288, D-296, D-306), with the
 * parts only they draw; a press on either may become its drag (`rule-drag.ts`). It is kept apart from
 * `rule-list.tsx` so that the rows can change on their own, and it imports nothing from that file
 * (D-425): what both use is defined here. A plain row holds no button but the mark of its fault
 * (D-305), the row of a use of a function also holds its collapser (D-1147), a header holds none but its
 * collapser, and none stands as open, since the editing takes the place of the list (D-288, D-308).
 * The row of a use is drawn by `function-rows.tsx` on the frame of a row here; the list hands it in, so
 * that this file does not read that one. The rows of an unfolded function are plain rows of a list of
 * their own (`function-editing.tsx`).
 */
import { Fragment, useRef } from "react";
import type {
  ComponentType,
  CSSProperties,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
} from "react";
import { HINTS, type HintElement } from "../sim/data/hints.js";
import { filledRule } from "../sim/function-variables.js";
import {
  goneInCondition,
  goneRuleReason,
  holdsMisfit,
  isGonePart,
  passedOverPart,
} from "../sim/gone-parts.js";
import { innerRuleOf, isFunctionUse } from "../sim/program-functions.js";
import { turnOfRule } from "../sim/combat-rules.js";
import type { ConditionBar } from "../sim/program.js";
import type { RuleSigns } from "../sim/run-readouts.js";
import type { PickRow } from "../sim/pick-reading.js";
import type { RuleFault } from "../sim/rule-faults.js";
import type {
  FunctionId,
  GameState,
  GroupId,
  JoinedCondition,
  Program,
  ProgramFunction,
  ProgramRule,
  RuleGroup,
  RuleId,
  SavedProgram,
} from "../sim/types.js";
import type { FunctionContent } from "../sim/program-check.js";
import type { MoveHint } from "./chronicle-entries.js";
import { ChangeFrame, DeletionLine, type DrawnMarks } from "./change-marks.js";
import { ReactButton } from "./controls/react-button.js";
import {
  groupNumber,
  ruleActionTime,
  ruleNumber,
  type RuleField,
} from "./program-editor.js";
import { useProgramKind } from "./program-kind.js";
import type { RuleDrag } from "./rule-drag.js";
import {
  actionParts,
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
import { useShownVariables, useVariableWords } from "./variable-words.js";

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

/** „1 reguła”, „2 reguły”, „5 reguł”: the number of the rules of a group or a function in the player's words. */
export function ruleCountText(count: number): string {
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

/** The class of a piece of a sentence; none for plain text. */
function pieceClass({ gone, variable }: SentencePiece): string {
  return [
    gone ? "rule-gone" : "",
    variable === undefined ? "" : `rule-variable-${variable}`,
  ]
    .join(" ")
    .trim();
}

/**
 * A sentence in pieces (`conditionParts`): plain text, the words of an element the game no longer
 * has in the warning role, where it stands (D-547, styleguide rule "Program editor and the editing of a rule"),
 * the value or the name that stands in the place of a variable of a function (D-1147, D-1208), and
 * the words of an announced move after their sign (D-1243), which the words say for a reader of the screen.
 */
export function SentenceParts({ pieces }: { pieces: SentencePiece[] }) {
  return pieces.map((piece, index) => {
    if (piece.icon !== undefined)
      return (
        <span className="announced-words" key={index}>
          <GameIcon icon={piece.icon} className="announced-sign" />
          {piece.text}
        </span>
      );
    const name = pieceClass(piece);
    return name === "" ? (
      piece.text
    ) : (
      <span className={name} key={index}>
        {piece.text}
      </span>
    );
  });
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

/** Which of two findings the row of a folded function shows: the higher says more of the pick. */
const WEIGHT: Record<PickRow["found"], number> = {
  skipped: 0,
  holds: 0,
  doesNotHold: 1,
  cannotStart: 2,
  wins: 3,
};

/**
 * The marks of a play over the rows the list draws now: a row the pick read is marked with what it
 * found, and the steps count only the rows that are drawn, so a rule in a folded group, which has no
 * row, takes no step and the lighting does not wait for it. The pick reads the rules of a function
 * (D-1141): where the function is folded, their row is that of the use, which shows the most that was
 * found among them. Null with no play.
 */
export function pickMarks(
  play: PickPlay | null,
  program: Program,
  folded: readonly GroupId[],
  unfolded: readonly RuleId[] = [],
): PickMarks | null {
  if (play === null) return null;
  const drawn = new Set<string>();
  const uses = new Set<RuleId>();
  for (const group of program.groups) {
    drawn.add(`group:${group.id}`);
    if (folded.includes(group.id)) continue;
    for (const each of group.rules) {
      drawn.add(`rule:${each.id}`);
      if (isFunctionUse(each.action)) uses.add(each.id);
    }
  }
  const found = new Map<string, PickRow["found"]>();
  for (const row of play.rows) {
    const inner = row.kind === "rule" ? innerRuleOf(row.id) : null;
    const user = inner !== null && uses.has(inner.user) ? inner.user : null;
    const own = user !== null && unfolded.includes(user);
    const key = `${row.kind}:${user === null || own ? row.id : user}`;
    if (!own && !drawn.has(key)) continue;
    const before = found.get(key);
    if (before === undefined || WEIGHT[row.found] > WEIGHT[before])
      found.set(key, row.found);
  }
  const marks = new Map<string, PickMark>();
  for (const [key, what] of found)
    marks.set(key, { step: marks.size, ...markOf(what) });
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
  /** `program` with the rules of each function in the place of its use (`expandedProgram`). */
  expanded: Program;
  /** The functions the program's uses name. */
  functions: readonly ProgramFunction[] | undefined;
  /**
   * The programs of the list, which a change of a function reaches at once; null on the copy of a map
   * run, where it stays in the copy (D-164).
   */
  listedPrograms: readonly SavedProgram[] | null;
  /** A change of the rules of a function made in its unfolded rows, with the hint of a move. */
  editFunction: (
    functionId: FunctionId,
    content: FunctionContent,
    move?: MoveHint,
  ) => void;
  /** The rules of a use whose function stands unfolded (D-1147). */
  unfolded: readonly RuleId[];
  /** Unfolds the function of the use at rule `id`, or folds it. */
  toggleUse: (id: RuleId) => void;
  /** Unfolds the function of the use at `user` and the explanation of the fault of its rule `inner`. */
  openUseFault: (user: RuleId, inner: RuleId) => void;
  /** Draws the row of a use of a function (`function-rows.tsx`). */
  UseRow: ComponentType<UseRowProps>;
  /** The rule whose amber bar carries the mark of the step „Pomarańczowy pasek” (D-527); null where none does. */
  amber: RuleId | null;
  /** The program the rows draw: a covered rule's explanation quotes the row of the rule that covers it. */
  program: Program;
  /** The standing marks of the rules, each with its fault (`standingMarks`); empty where none stands (D-305). */
  faults: Record<RuleId, RuleFault>;
  /** The marks of what the editing closed last changed (D-1221). */
  changes: DrawnMarks;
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

/** The caption of a rule of a fight, by the turn it works in (D-1263). */
const TURN_CAPTIONS = {
  character: "Twoja tura",
  creature: "tura zwierzęcia",
} as const;

/**
 * The column at the right of a row: the plaques „teraz” and „potem” where the row carries them, over its
 * time, its count and the caption of its turn, one under the other, set to the right (D-334, D-335, D-93,
 * D-293, D-1263). It stands beside the sentence, not in it, so a sentence that breaks or an action with a
 * long name never takes this column under it, and a reader of the screen reads it after the sentence.
 * Nothing is drawn where the row has none of these.
 */
function RuleSide({
  plaqueWords,
  mark,
  time,
  count,
  turn,
}: {
  plaqueWords: string[];
  /** The mark of the rule's fault, or null where it stands none (D-305). */
  mark: ReactNode;
  time: string | null;
  count: number | null;
  /** Whose turn of a fight the rule works in, or null for a rule that bears no caption. */
  turn: ReturnType<typeof turnOfRule>;
}) {
  if (
    plaqueWords.length === 0 &&
    mark === null &&
    time === null &&
    count === null &&
    turn === null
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
      {turn === null ? null : (
        <span className="rule-turn">{TURN_CAPTIONS[turn]}</span>
      )}
    </span>
  );
}

type FrameProps = {
  parts: ListParts;
  /** The number the row stands under in the marks, the signs and the counts: a rule's, or a composed one. */
  id: RuleId;
  number: string;
  condition: JoinedCondition;
  /** What stands after „→” before the reason. */
  action: ReactNode;
  reason: string | null | undefined;
  /** The bar of the row and the class of the background it stands on; none without signs. */
  bar: ConditionBar | undefined;
  standing: "" | " winning" | " running";
  plaqueWords: string[];
  mark: ReactNode;
  time: string | null;
  count: number | null;
  /** The turn the caption of the row names; left out on the row of a use of a function. */
  turn?: ReturnType<typeof turnOfRule>;
  /** Opens the editing. */
  open: () => void;
  /** The control that unfolds and folds the function of the row. */
  collapser?: { expanded: boolean; onToggle: () => void };
  /** What stands under the line of the action, inside the sentence. */
  below?: ReactNode;
};

/**
 * The line „tu wyląduje” where the drag in hand would land, `top` px under the top of its list. It
 * stands over the rows rather than among them, so that it moves no row from under the pointer and the
 * places of the list stay where the drag measured them.
 */
export function DropLine({ top }: { top: number }) {
  return (
    <div className="drop-line" aria-hidden="true" style={{ top }}>
      <span className="drop-line-label">tu wyląduje</span>
    </div>
  );
}

/**
 * The frame of a row of a rule: its number in a column of its own, its sentence — the condition as one
 * text that breaks with the width, and „→” with the action under it, the reason the rule cannot start
 * after the action — and at the right its column (`RuleSide`). The bar at the left edge and the
 * background say the state of the rule (D-308). The row of a use of a function also holds its
 * collapser (D-1147), with a cover behind it that opens as its text does, as in a header (D-296).
 */
export function RuleFrame({
  parts,
  id,
  number,
  condition,
  action,
  reason,
  bar,
  standing,
  plaqueWords,
  mark,
  time,
  count,
  turn = null,
  open,
  collapser,
  below,
}: FrameProps) {
  const { drag, track, pick } = parts;
  const programKind = useProgramKind();
  const show = useVariableWords();
  const scanned = pick?.marks.get(`rule:${id}`);
  const lifted = drag.dragged?.kind === "rule" && drag.dragged.id === id;
  return (
    <li
      className={`rule-list-row${standing}${
        bar === undefined ? "" : ` bar-${bar}`
      }${collapser === undefined ? "" : " rule-use"}${lifted ? " lifted" : ""}${
        scanned === undefined ? "" : " scanning"
      }${parts.apart.includes(id) ? " rule-apart" : ""}`}
      data-rule={id}
      {...(parts.amber === id ? { [TUTORIAL_MARKS.element]: AMBER_MARK } : {})}
      tabIndex={0}
      ref={track(`rule:${id}:open`)}
      onClick={(event) => {
        if (clickedBare(event)) open();
      }}
      onKeyDown={(event) => {
        if (!asksToOpen(event)) return;
        event.preventDefault();
        open();
      }}
      onPointerDown={(event) => drag.press(event, { kind: "rule", id })}
    >
      <ChangeFrame marks={parts.changes} row={`rule:${id}`} />
      {pick === null || scanned === undefined ? null : (
        <PickLight key={pick.round} mark={scanned} />
      )}
      {collapser === undefined ? null : (
        <span className="rule-list-fold">
          <Gap onOpen={open} />
          <ReactButton
            kind="collapser"
            label={collapser.expanded ? "Zwiń funkcję" : "Rozwiń funkcję"}
            expanded={collapser.expanded}
            ownTouchField
            buttonRef={track(`rule:${id}:fold`)}
            onClick={collapser.onToggle}
          />
        </span>
      )}
      <RowText onOpen={open}>
        <Grip />
        <span className="rule-number">{number}</span>
        <span className="rule-sentence">
          <span className="rule-condition">
            <SentenceParts
              pieces={conditionParts(condition, programKind, show)}
            />
          </span>
          <span className="rule-line">
            <span className="rule-arrow">→</span>
            <span className="rule-line-text rule-line-flow">
              {action}
              {reason == null ? null : (
                <span className="rule-reason">{reason}</span>
              )}
              {pick === null || scanned === undefined ? null : (
                <PickWords key={pick.round} mark={scanned} />
              )}
            </span>
          </span>
          {below}
        </span>
        <RuleSide
          plaqueWords={plaqueWords}
          mark={mark}
          time={time}
          count={count}
          turn={turn}
        />
      </RowText>
    </li>
  );
}

/** The words „teraz” and „potem” where the row is that of the rule the rows of the run name. */
export function plaqueWordsOf(
  plaques: PlaqueRules,
  names: (id: RuleId) => boolean,
): string[] {
  return [
    plaques.now !== null && names(plaques.now) ? "teraz" : null,
    plaques.next !== null && names(plaques.next) ? "potem" : null,
  ].filter((word) => word !== null);
}

/**
 * The background of a row: that of a rule that wins now, or of the one whose action runs (D-308). In the
 * minutes of an attack two rules win, that of the character's turn and that of its defence (D-309).
 */
export function standingOf(
  signs: RuleSigns | null,
  names: (id: RuleId) => boolean,
): "" | " winning" | " running" {
  if (signs === null) return "";
  const winners = [signs.judgement.winner, signs.defence];
  if (winners.some((winner) => winner && names(winner.id))) return " winning";
  return signs.running !== null && names(signs.running) ? " running" : "";
}

/**
 * The rule whose fault the row of `rule` shows: the rule itself, or, for a use of a function, the first
 * of the function's rules from the top that has one (D-1147); none where no mark stands. A rule that the
 * thing of the use does not fit shows its reason in place of its mark (D-310).
 */
export function faultedRule(
  expanded: Program,
  faults: Record<RuleId, RuleFault>,
  rule: ProgramRule,
): RuleId | undefined {
  if (!isFunctionUse(rule.action))
    return faults[rule.id] === undefined ? undefined : rule.id;
  return expanded.groups
    .flatMap((group) => group.rules)
    .find(
      (each) =>
        innerRuleOf(each.id)?.user === rule.id &&
        faults[each.id] !== undefined &&
        !holdsMisfit(each),
    )?.id;
}

export type RuleRowProps = {
  parts: ListParts;
  groupId: GroupId;
  /** The rule as the row writes it: of the program, or of a function, under its own number. */
  rule: ProgramRule;
  /** The number the marks, the signs and the counts hold the rule under. */
  id: RuleId;
  number: string;
};

export type UseRowProps = Omit<RuleRowProps, "id">;

/** The row of a plain rule, or of a rule of an unfolded function, with the signs and the mark. */
export function RuleRow({ parts, groupId, rule, id, number }: RuleRowProps) {
  const { state, counts, signs, onOpen } = parts;
  const shown = useShownVariables();
  const show = useVariableWords();
  // In a use the row reads its rule with the values written in (D-1147); its words keep them apart.
  const filled =
    shown === null || shown.use === null
      ? rule
      : filledRule(rule, shown.held, shown.use);
  const fault: RuleFault | undefined = holdsMisfit(filled)
    ? undefined
    : parts.faults[id];
  const explained = fault !== undefined && parts.openFault === id;
  const words =
    fault === undefined
      ? null
      : faultWords(parts.expanded, id, fault, parts.name);
  // No price stands in the row, and a use of a function has no time of its own.
  const time = ruleActionTime(state, filled.action);
  const judged = signs?.judgement.rules[id];
  // The words of a gone part already stand in the line, so the reason they give is not repeated (D-547).
  // The rule whose action goes on names no reason, so it does not say at once that it runs and cannot
  // start; the reason stands again once the action has ended (D-308). The judging keeps the reason.
  // A thing of the use that does not fit leaves no words in the line, so its reason stands always (D-310).
  const passed = goneRuleReason(filled);
  const gone =
    goneInCondition(filled.condition).length > 0 ||
    (isGonePart(filled.action) &&
      passedOverPart(filled.action).cause === "gone");
  let reason: string | null | undefined =
    signs?.running === id ? null : judged?.reason;
  if (passed !== null) reason = gone ? null : passed;
  return (
    <Fragment>
      <RuleFrame
        parts={parts}
        id={id}
        number={number}
        condition={rule.condition}
        action={
          <span
            className={
              isGonePart(rule.action) ? "rule-action rule-gone" : "rule-action"
            }
          >
            {isGonePart(rule.action) ? (
              // The outer element already has the warning role, so the words stand in it bare.
              actionSentence(rule.action)
            ) : (
              <>
                {isFunctionUse(rule.action) ? null : (
                  <GameIcon {...actionLook(rule.action.kind)} />
                )}
                <span className="rule-action-words">
                  <SentenceParts pieces={actionParts(rule.action, show)} />
                </span>
              </>
            )}
          </span>
        }
        reason={reason}
        bar={judged?.bar}
        standing={standingOf(signs, (each) => each === id)}
        plaqueWords={plaqueWordsOf(parts.plaques, (each) => each === id)}
        mark={
          fault === undefined ? null : (
            <FaultMark
              id={id}
              open={explained}
              onToggle={() => parts.toggleFault(id)}
            />
          )
        }
        time={time}
        count={counts === null ? null : (counts[id] ?? 0)}
        turn={turnOfRule(rule)}
        open={() => onOpen({ groupId, ruleId: id })}
      />
      {explained && words !== null ? (
        <FaultExplanation
          id={id}
          words={words}
          onBoth={causeOf(fault) === null ? null : () => parts.showBoth(id)}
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
    ? group.rules.find(
        (each) => faultedRule(parts.expanded, parts.faults, each) !== undefined,
      )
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
      <ChangeFrame marks={parts.changes} row={`group:${group.id}`} />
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
  const { folded, drag, track, edits, changes } = parts;
  const key = `group:${group.id}`;
  const { length } = group.rules;
  const isFolded = folded.includes(group.id);
  const lifted = drag.dragged?.kind === "group" && drag.dragged.id === group.id;
  return (
    <section
      className={lifted ? "rule-list-group lifted" : "rule-list-group"}
      data-group={group.id}
    >
      <GroupHeader parts={parts} group={group} groupIndex={groupIndex} />
      <DeletionLine marks={changes} within={key} at={null} />
      {isFolded ? null : (
        <>
          {length === 0 ? (
            <>
              <DeletionLine marks={changes} within={key} at={0} />
              <p className="rule-list-empty">
                Pusta grupa — przepuszcza dalej.
              </p>
            </>
          ) : null}
          <ol className="rule-list-rules">
            {group.rules.map((each, index) => {
              const row = {
                parts,
                groupId: group.id,
                rule: each,
                number: ruleNumber(groupIndex, index),
              };
              return (
                <Fragment key={each.id}>
                  <DeletionLine
                    marks={changes}
                    within={key}
                    at={index}
                    as="li"
                  />
                  {isFunctionUse(each.action) ? (
                    <parts.UseRow {...row} />
                  ) : (
                    <RuleRow {...row} id={each.id} />
                  )}
                </Fragment>
              );
            })}
            {length === 0 ? null : (
              <DeletionLine marks={changes} within={key} at={length} as="li" />
            )}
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
