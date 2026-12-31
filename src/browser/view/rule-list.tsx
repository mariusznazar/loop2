/**
 * The list of a program's rule groups and rules in React (D-288, D-292, D-293, D-295, D-297). It
 * draws over the groups the line „sprawdzany od góry — wygrywa pierwsza grupa i pierwsza reguła w niej,
 * których warunek jest spełniony” (D-93), where the page asks for it the legend of the colours of the
 * rules (D-486) and, in the phone layout, the sentence that tells a hold moves a rule; then the groups,
 * each with a header and its rules, each rule as a row read as a sentence, its condition one text that
 * breaks with the width (`rule-row.tsx`). It never writes the game state: each edit is a whole new
 * program handed to `onCommit`, which the page puts into the game, and a click on a row or a header, or
 * a rule just added, is a request to open the editing, handed to `onOpen`; the editing takes the place
 * of the list, so no row of the list stands as open. Which groups are folded comes in the props and a
 * change goes out through `onFoldedChange`, so the list holds no memory of its own about it (D-295).
 * Rules and whole groups move by a drag of their whole row or header on the pointer events (D-288,
 * D-297, D-270), the line „tu wyląduje” showing where they would land; the drag is the Hook of
 * `rule-drag.ts`, and the list draws its line over the rows, where it moves none of them. „+ grupa” at
 * the foot of the list adds a group (D-304). The program panel draws it
 * as `RuleListView` in its own tree. Nothing runs when the module is imported.
 *
 * A rule with a function is drawn folded by `function-rows.tsx` (D-1147), which the list hands to the
 * rows of a group. Which uses stand unfolded comes in the props and goes out through
 * `onUnfoldedChange`, like the folding of groups. A change of a rule of a function made in its unfolded
 * rows goes out through `onEditFunction` (D-1148).
 *
 * Where the page gives it the signs of the copy of a map run (`signs`, from `ruleSigns` of the
 * simulation; D-308, D-309, D-310) a row stands on the background `rule-winning` when it wins now
 * and on `rule-running` when its action is being carried out and another rule wins, and every row
 * and header carries the bar of its condition and, in a row, the reason it cannot start. On that copy
 * alone the row of the rule the row „Teraz” names carries the plaque „teraz”, and the row of the rule
 * the row „Potem” names the plaque „potem”, both read from `nowAndNext` (D-334, D-335).
 *
 * Where the page gives it a play of the animation of the pick (`pick`, D-518) each row the pick read is
 * lit in its turn from the top and carries what the pick found, the rows and what they found read from the
 * function of the simulation that picks the rule; the list works out no mark itself. The timing and the
 * setting for reduced motion are the stylesheet's (`program-panel.css`), so the list reads no setting.
 */
import {
  Fragment,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import type { HintElement } from "../sim/data/hints.js";
import { nowAndNext, type RuleSigns } from "../sim/run-readouts.js";
import { expandedProgram, innerRuleOf } from "../sim/program-functions.js";
import type { RuleFault } from "../sim/rule-faults.js";
import type {
  GameState,
  GroupId,
  Program,
  ProgramFunction,
  RuleGroup,
  RuleId,
  SavedProgram,
} from "../sim/types.js";
import type { MoveHint } from "./chronicle-entries.js";
import { ReactButton } from "./controls/react-button.js";
import {
  DeletionLine,
  drawnMarks,
  GROUPS,
  type ChangeMarks,
} from "./change-marks.js";
import { UseRow } from "./function-rows.js";
import { stuckBarBottom, toMiddle } from "./list-place.js";
import { causeOf } from "./rule-fault.js";
import { waitsInPause } from "./now-lines.js";
import { addGroup, addRule } from "./program-editor.js";
import { phoneLayout } from "./over-screen.js";
import { useProgramKind } from "./program-kind.js";
import { useRuleDrag } from "./rule-drag.js";
import { addedRuleAction } from "./rule-picks.js";
import {
  DropLine,
  faultedRule,
  pickMarks,
  useAmberMark,
  type ListParts,
  type PickPlay,
  type PlaqueRules,
  type RuleListTarget,
} from "./rule-row.js";
import { GroupSection } from "./rule-row.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";

/** The element of the tutorial the animation of the pick stands at: the list of the copy's program (D-518, D-525). */
const LIST_MARK: HintElement = "programList";

/** What the page gives the list; every call of `update` gives it whole. */
export type RuleListProps = {
  /** The game state, for the time of an action. */
  state: GameState;
  /** The program shown: the saved program or the copy. */
  program: Program;
  /** The counts beside the rules, or null where the screen shows none (D-93). */
  counts: GameState["ruleCounts"];
  /** The groups folded to their header; the list keeps no memory of this (D-295). */
  folded: readonly GroupId[];
  /** The functions the program's uses name: those of the copy, or the player's for a saved program. */
  functions?: readonly ProgramFunction[];
  /** The uses whose function stands unfolded (D-1147); the list keeps no memory of this. */
  unfolded?: readonly RuleId[];
  /**
   * The programs of the list, where a change of a function reaches them at once, so that the unfolded
   * function says which use it; null or left out on the copy of a map run.
   */
  listedPrograms?: readonly SavedProgram[] | null;
  /**
   * What the rows and headers show of the condition of each rule and group: only for the copy of a
   * map run, otherwise null or left out.
   */
  signs?: RuleSigns | null;
  /**
   * Whether the legend of the colours of the rules stands over the groups (D-486): the page asks for it
   * on the screen of a map run while „Objaśnienia” is on, where the rows show their state; left out,
   * none stands.
   */
  legend?: boolean;
  /**
   * The play of the animation of the pick asked for (D-518): the rows the pick reads, from `readPick` of
   * the simulation, and the number of the play. Each row the pick read is lit in its turn and marked with
   * what the pick found; a number not drawn before starts the animation anew from the top. Left out or
   * null, no row is marked.
   */
  pick?: PickPlay | null;
  /**
   * Whether the list is the program of the copy of a map run, which the animation of the pick plays over:
   * the list then carries the mark of the element that animation's step stands at (D-525).
   */
  copyOfRun?: boolean;
  /**
   * The standing marks of the rules: each rule that surely will not start, with its fault (`standingMarks`,
   * D-305). Left out or empty, no row carries a mark.
   */
  faults?: Record<RuleId, RuleFault>;
  /** The marks of what the editing closed last changed (D-1221); null or left out, none. */
  changes?: ChangeMarks | null;
  /** The name of the character the explanations of the faults give. */
  name?: string;
};

const NO_FAULTS: Record<RuleId, RuleFault> = {};
const NO_APART: RuleId[] = [];
const NO_USES: readonly RuleId[] = [];

/** The groups that hold one of the rules `ids`, a rule of a function standing in that of its use. */
function groupsHolding(program: Program, ids: RuleId[]): GroupId[] {
  const held = ids.map((id) => innerRuleOf(id)?.user ?? id);
  return program.groups
    .filter((group) => group.rules.some((rule) => held.includes(rule.id)))
    .map((group) => group.id);
}

export type RuleListHandlers = {
  /**
   * Called with the whole new program after each edit. A rule or a group moved by a drop also hands
   * which one the player moved, since the program alone cannot tell it after a swap of two neighbours
   * (the chronicle reads it); every other edit hands none.
   */
  onCommit: (program: Program, move?: MoveHint) => void;
  /** Called when the player asks to open the editing of a row or of a group's header. */
  onOpen: (target: RuleListTarget) => void;
  /** Called with the whole list of folded groups after a fold or an unfold. */
  onFoldedChange: (folded: GroupId[]) => void;
  /** Called with the whole list of unfolded uses after a function unfolds or folds. */
  onUnfoldedChange?: (unfolded: RuleId[]) => void;
  /** Called with the new rules of a function after each change of them in its unfolded rows. */
  onEditFunction?: ListParts["editFunction"];
};

/**
 * The rules the plaques stand at, worked out once for the list: only on the copy of a map run (where
 * `signs` is given), and „teraz” only while „Teraz” names a rule, so none after a death or a
 * completion, in a wait, in a fight or in the pause of the first game minute (D-334, D-335,
 * `rule-state-from-pick`).
 */
function plaqueRules(state: GameState, signs: RuleSigns | null): PlaqueRules {
  const lines = signs === null ? null : nowAndNext(state);
  return {
    now:
      lines?.now.kind === "action" && !waitsInPause(state, lines)
        ? lines.now.ruleId
        : null,
    next: lines?.next.kind === "rule" ? lines.next.ruleId : null,
  };
}

/** Whether the page area is that of the phone layout (D-396), read again at each resize of the window. */
function usePhoneLayout(): boolean {
  const [phone, setPhone] = useState(phoneLayout);
  useEffect(() => {
    const read = () => setPhone(phoneLayout());
    window.addEventListener("resize", read);
    return () => window.removeEventListener("resize", read);
  }, []);
  return phone;
}

/**
 * The line over the groups: the order the program is read in and which rule wins (D-93) and, with more
 * than one group, the button that folds or unfolds them all (D-298).
 */
function ListTop({
  program,
  folded,
  onFoldedChange,
}: {
  program: Program;
  folded: readonly GroupId[];
  onFoldedChange: RuleListHandlers["onFoldedChange"];
}) {
  const allFolded =
    program.groups.length > 0 &&
    program.groups.every((group) => folded.includes(group.id));
  return (
    <div className="rule-list-top">
      <p className="rule-list-heading">
        sprawdzany od góry — wygrywa pierwsza grupa i pierwsza reguła w niej,
        których warunek jest spełniony
      </p>
      {program.groups.length > 1 ? (
        <ReactButton
          text={allFolded ? "rozwiń wszystkie" : "zwiń wszystkie"}
          variant="small"
          onClick={() =>
            onFoldedChange(
              allFolded ? [] : program.groups.map((group) => group.id),
            )
          }
        />
      ) : null}
    </div>
  );
}

/** The four states of a row the legend names, each with the class that draws its sample (D-486, D-308, D-334). */
const LEGEND_STATES = [
  { tone: "running", words: "teraz — ta czynność trwa" },
  {
    tone: "winning",
    words: "warunek spełniony; tło — ta reguła wygrywa i będzie następna",
  },
  { tone: "blocked", words: "spełniony, ale nie może ruszyć" },
  { tone: "unmet", words: "warunek niespełniony" },
] as const;

/** The legend of the colours of the rules: each state beside a sample of its colour (D-486). */
function Legend() {
  return (
    <div className="rule-legend">
      {LEGEND_STATES.map((state) => (
        <span className="rule-legend-item" key={state.tone}>
          <span
            className={`rule-legend-swatch rule-legend-${state.tone}`}
            aria-hidden="true"
          />
          {state.words}
        </span>
      ))}
    </div>
  );
}

type RuleListViewProps = RuleListHandlers & RuleListProps;

type OpenedProps = {
  program: Program;
  expanded: Program;
  folded: readonly GroupId[];
  unfolded: readonly RuleId[];
  faults: Record<RuleId, RuleFault>;
  root: RefObject<HTMLDivElement | null>;
  controls: RefObject<Map<string, HTMLElement>>;
  onFoldedChange: RuleListHandlers["onFoldedChange"];
  onUnfoldedChange: RuleListHandlers["onUnfoldedChange"];
};

/**
 * What stands open in the list beside the rows: the explanation of one fault (D-305), the pair of rows
 * „Pokaż obie reguły” sets apart (D-811), and what unfolds a group or a function to show them
 * (D-1147). Which groups and uses stand open is the caller's memory.
 */
function useOpened({
  program,
  expanded,
  folded,
  unfolded,
  faults,
  root,
  controls,
  onFoldedChange,
  onUnfoldedChange,
}: OpenedProps) {
  const [openFault, setOpenFault] = useState<RuleId | null>(null);
  // The rule of the open explanation and its cause, set apart by „Pokaż obie reguły” (D-811).
  const [apartPair, setApartPair] = useState<{
    of: RuleId;
    cause: RuleId;
  } | null>(null);
  // The pair to scroll to once the groups it stands in are unfolded.
  const pendingScroll = useRef<{ of: RuleId; cause: RuleId } | null>(null);
  // An explanation goes with its mark: once the rule has no mark, its explanation folds (D-305).
  useEffect(() => {
    if (openFault !== null && faults[openFault] === undefined) {
      setOpenFault(null);
      setApartPair(null);
    }
  }, [faults, openFault]);

  // Both rows of the pair in sight where they fit below the bar of tabs, otherwise the cause alone.
  useEffect(() => {
    const pair = pendingScroll.current;
    if (pair === null) return;
    const rowOf = (id: RuleId) =>
      root.current?.querySelector<HTMLElement>(`[data-rule="${id}"]`) ?? null;
    const of = rowOf(pair.of);
    const cause = rowOf(pair.cause);
    if (of === null || cause === null) return;
    pendingScroll.current = null;
    if (typeof cause.scrollIntoView !== "function") return;
    const rows = [of, cause].map((row) => row.getBoundingClientRect());
    const top = Math.min(...rows.map((box) => box.top));
    const bottom = Math.max(...rows.map((box) => box.bottom));
    if (bottom - top <= window.innerHeight - stuckBarBottom())
      window.scrollBy({ top: toMiddle({ top, bottom }) });
    else cause.scrollIntoView({ block: "center" });
  }, [folded, unfolded, apartPair]);

  function toggleFault(id: RuleId): void {
    setApartPair(null);
    setOpenFault((current) => (current === id ? null : id));
  }

  /** Unfolds the functions that hold the rules `ids`. */
  function unfoldUses(ids: RuleId[]): void {
    const users = ids.flatMap((id) => innerRuleOf(id)?.user ?? []);
    const added = [...new Set(users)].filter(
      (user) => !unfolded.includes(user),
    );
    if (added.length > 0) onUnfoldedChange?.([...unfolded, ...added]);
  }

  function toggleUse(id: RuleId): void {
    onUnfoldedChange?.(
      unfolded.includes(id)
        ? unfolded.filter((each) => each !== id)
        : [...unfolded, id],
    );
  }

  // The mark of a folded function goes as it unfolds, so the focus goes to its collapser first.
  function openUseFault(user: RuleId, inner: RuleId): void {
    controls.current.get(`rule:${user}:fold`)?.focus();
    setApartPair(null);
    setOpenFault(inner);
    unfoldUses([inner]);
  }

  function showBoth(id: RuleId): void {
    const fault = faults[id];
    const cause = fault === undefined ? null : causeOf(fault);
    if (cause === null) return;
    const open = folded.filter(
      (each) => !groupsHolding(program, [id, cause]).includes(each),
    );
    setApartPair({ of: id, cause });
    pendingScroll.current = { of: id, cause };
    if (open.length !== folded.length) onFoldedChange(open);
    unfoldUses([id, cause]);
  }

  // The mark of a folded header unfolds the group and the explanation of its first rule with a fault.
  function openGroupFault(groupId: GroupId): void {
    const group = program.groups.find((each) => each.id === groupId);
    const first = group?.rules
      .map((each) => faultedRule(expanded, faults, each))
      .find((id) => id !== undefined);
    if (first === undefined) return;
    setApartPair(null);
    setOpenFault(first);
    onFoldedChange(folded.filter((each) => each !== groupId));
    unfoldUses([first]);
  }

  return {
    openFault,
    toggleFault,
    apart:
      apartPair !== null && apartPair.of === openFault
        ? [apartPair.of, apartPair.cause]
        : NO_APART,
    showBoth,
    openGroupFault,
    toggleUse,
    openUseFault,
  };
}

/** The list of groups and rules, with the drag, the fold and the edits of its rows. */
export function RuleListView({
  state,
  program,
  counts,
  folded,
  functions,
  unfolded = NO_USES,
  listedPrograms = null,
  signs = null,
  legend = false,
  pick = null,
  copyOfRun = false,
  faults = NO_FAULTS,
  changes = null,
  name = "",
  onCommit,
  onOpen,
  onFoldedChange,
  onUnfoldedChange,
  onEditFunction = () => undefined,
}: RuleListViewProps) {
  const root = useRef<HTMLDivElement>(null);
  const controls = useRef(new Map<string, HTMLElement>());
  // The keys the focus goes to once the program an edit made is drawn, in the order tried.
  const pendingFocus = useRef<string[] | null>(null);
  const phone = usePhoneLayout();
  const expanded = expandedProgram(program, functions);
  const opened = useOpened({
    program,
    expanded,
    folded,
    unfolded,
    faults,
    root,
    controls,
    onFoldedChange,
    onUnfoldedChange,
  });
  function commit(next: Program, focus: string[], move?: MoveHint): void {
    pendingFocus.current = focus;
    onCommit(next, move);
  }

  const programKind = useProgramKind();
  // What „+ reguła” starts from; a camp program of a player who knows no action of the camp has nothing.
  const firstAction = addedRuleAction(state, programKind);
  const drag = useRuleDrag({ program, root, commit });
  const amber = useAmberMark(state, program, folded, signs);

  // A control that holds focus and leaves (a dropped rule's row) loses it, so the focus goes to the
  // control the edit names once the new program is drawn.
  useLayoutEffect(() => {
    const keys = pendingFocus.current;
    if (keys === null) return;
    pendingFocus.current = null;
    for (const key of keys) {
      const element = controls.current.get(key);
      if (element !== undefined && !(element as HTMLButtonElement).disabled) {
        element.focus();
        return;
      }
    }
  }, [program]);

  function track(key: string): (element: HTMLElement | null) => void {
    return (element) => {
      if (element === null) controls.current.delete(key);
      else controls.current.set(key, element);
    };
  }

  function toggleFold(id: GroupId): void {
    onFoldedChange(
      folded.includes(id)
        ? folded.filter((each) => each !== id)
        : [...folded, id],
    );
  }

  function add(group: RuleGroup): void {
    if (firstAction === null) return;
    const next = addRule(program, group.id, firstAction);
    if (next === null) return;
    const id = program.nextRuleId;
    commit(next, [`rule:${id}:open`, `group:${group.id}:add`]);
    onOpen({
      groupId: group.id,
      ruleId: id,
      field: "condition",
      justAdded: true,
    });
  }

  function addWholeGroup(): void {
    const next = addGroup(program);
    commit(next, [`group:${program.nextGroupId}:open`]);
  }

  const marks = drawnMarks(changes, program, folded, unfolded);
  const parts: ListParts = {
    state,
    counts,
    folded,
    signs,
    plaques: plaqueRules(state, signs),
    pick: pickMarks(pick, program, folded, unfolded),
    amber,
    program,
    expanded,
    functions,
    unfolded,
    listedPrograms,
    editFunction: onEditFunction,
    UseRow,
    faults,
    changes: marks,
    name,
    ...opened,
    drag,
    track,
    onOpen,
    edits: { add, adds: firstAction !== null, toggleFold },
  };

  return (
    <div
      className={signs === null ? "rule-list" : "rule-list in-run"}
      ref={root}
      {...(copyOfRun ? { [TUTORIAL_MARKS.element]: LIST_MARK } : {})}
      onClickCapture={drag.swallowClick}
      onContextMenu={drag.holdMenu}
    >
      <ListTop
        program={program}
        folded={folded}
        onFoldedChange={onFoldedChange}
      />
      {legend ? <Legend /> : null}
      {phone ? (
        <p className="rule-list-hold">Przytrzymaj regułę, żeby ją przenieść.</p>
      ) : null}
      {program.groups.map((group, index) => (
        <Fragment key={group.id}>
          <DeletionLine marks={marks} within={GROUPS} at={index} />
          <GroupSection parts={parts} group={group} groupIndex={index} />
        </Fragment>
      ))}
      <DeletionLine marks={marks} within={GROUPS} at={program.groups.length} />
      {/* Drawn empty: the drag puts the lifted copy of a row or a header in it (`rule-drag.ts`). */}
      <div className="rule-drag-layer" ref={drag.layer} />
      {drag.line === null ? null : <DropLine top={drag.line.top} />}
      <div className="rule-list-actions">
        <ReactButton
          text="+ grupa"
          kind="action"
          variant="small"
          buttonRef={track("add-group")}
          onClick={addWholeGroup}
        />
      </div>
    </div>
  );
}
