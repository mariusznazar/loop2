/**
 * The list of a program's rule groups and rules in React (D-288, D-292, D-293, D-295, D-297). It
 * draws under the heading „sprawdzane od góry” the groups, each with a header and its rules, each
 * rule as a row read as a sentence, a condition of several in lines in a row and a header alike
 * (`RuleLines`, `ConditionLines`), and it never writes the game state: each edit is a whole new
 * program handed to `onCommit`, which the page puts into the game, and a click on a row or a
 * header, or a rule just added, is a request to open the panel, handed to `onOpen`. Which groups are
 * folded comes in the props and a change goes out through `onFoldedChange`, so the list holds no
 * memory of its own about it (D-295). Rules move by „↑” and „↓”, across the border of a group too,
 * whole groups by „↑” and „↓” in their header, and rules and whole groups by a drag of their whole row
 * or header on the pointer events (D-288, D-297, D-270), the line „tu wyląduje” showing where they
 * would land; the drag is the Hook of `rule-drag.ts`, and the list draws its line over the rows, where
 * it moves none of them. Where the control the focus goes to after an edit lies under a frame of a hint, the
 * focus goes to the frame's „✕” (`focusClearOfHints`). The program panel draws it as
 * `RuleListView` in its own tree. Nothing runs when the module is imported.
 *
 * Where the page hands it the rule panel (`panel`), the list draws it in place, under the row of the
 * rule it changes or under the header of the group it changes, so the player edits a rule where it
 * stands (D-288). The panel is one element that the list moves from place to place, never one built
 * again at each: a fold of the group of the open rule, or a move of the rule to another group, then
 * leaves the panel on the field the player chose and the focus where the player put it.
 *
 * Where the page gives it the signs of the copy of a map run (`signs`, from `ruleSigns` of the
 * simulation; D-308, D-309, D-310) a row stands on the background `rule-winning` when it wins now
 * and on `rule-running` when its action is being carried out and another rule wins, and every row
 * and header carries the bar of its condition and, in a row, the reason it cannot start. On that copy
 * alone the row of the rule the row „Teraz” names carries the plaque „teraz”, and the row of the rule
 * the row „Potem” names the plaque „potem”, both read from `nowAndNext` (D-334, D-335).
 */
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { nowAndNext } from "../sim/game.js";
import type { RuleSigns } from "../sim/game.js";
import type { GameState, GroupId, Program, RuleGroup } from "../sim/types.js";
import type { MoveHint } from "./chronicle-entries.js";
import { ReactButton } from "./controls/react-button.js";
import { focusClearOfHints } from "./controls/react-hint.js";
import {
  addGroup,
  addRule,
  moveGroup,
  moveRule,
  removeGroup,
  removeRule,
} from "./program-editor.js";
import { useRuleDrag } from "./rule-drag.js";
import type { ListParts, PlaqueRules, RuleListTarget } from "./rule-row.js";
import { GroupSection } from "./rule-row.js";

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
  /** The row or the header whose panel stands open; null where none does. */
  open: { groupId: GroupId; ruleId: number | null } | null;
  /**
   * The rule panel of the open row or header, for the list to draw in place (D-288): directly under
   * that row, or directly under the header of its group where the open rule is a group's own or sits
   * in a folded group, whose row is not drawn. It stands beside the row's item, never inside it, so a
   * click, a key or a press in the panel reaches no handler of the row. Null or left out, the list
   * draws none.
   */
  panel?: ReactNode;
  /**
   * What the rows and headers show of the condition of each rule and group: only for the copy of a
   * map run, otherwise null or left out.
   */
  signs?: RuleSigns | null;
};

export type RuleListHandlers = {
  /**
   * Called with the whole new program after each edit. An edit that moves a rule by „↑” or „↓” or a
   * rule or a group by a drop also hands which one the player moved, since the program alone cannot
   * tell it after a swap of two neighbours (the chronicle reads it); every other edit hands none.
   */
  onCommit: (program: Program, move?: MoveHint) => void;
  /** Called when the player asks to open the panel of a row or of a group's header. */
  onOpen: (target: RuleListTarget) => void;
  /** Called with the whole list of folded groups after a fold or an unfold. */
  onFoldedChange: (folded: GroupId[]) => void;
};

/** The control that recovers focus after „Usuń” removes a rule. */
type FocusTarget =
  | { groupId: GroupId; row: number; control: "remove" }
  | { groupId: GroupId; control: "add" };

/**
 * Where focus goes after „Usuń” of the rule at `index`, given the rule count after it: the „Usuń” of
 * the row now at that position, or „Dodaj regułę” when there is none.
 */
function focusAfterRemove(
  groupId: GroupId,
  index: number,
  ruleCount: number,
): FocusTarget {
  return index < ruleCount
    ? { groupId, row: index, control: "remove" }
    : { groupId, control: "add" };
}

/** The control keys a focus may go to after `focusAfterRemove`, in the order tried. */
function keysOf(target: FocusTarget, program: Program): string[] {
  if (target.control === "add") return [`group:${target.groupId}:add`];
  const moved = program.groups.find((group) => group.id === target.groupId)
    ?.rules[target.row];
  return moved === undefined
    ? [`group:${target.groupId}:add`, `group:${target.groupId}:open`]
    : [`rule:${moved.id}:remove`, `group:${target.groupId}:open`];
}

/**
 * The rules the plaques stand at, worked out once for the list: only on the copy of a map run (where
 * `signs` is given), and „teraz” only while „Teraz” names a rule, so none after a death or a
 * completion, in a wait or in a fight (D-334, D-335, `rule-state-from-pick`).
 */
function plaqueRules(state: GameState, signs: RuleSigns | null): PlaqueRules {
  const lines = signs === null ? null : nowAndNext(state);
  return {
    now: lines?.now.kind === "action" ? lines.now.ruleId : null,
    next: lines?.next.kind === "rule" ? lines.next.ruleId : null,
  };
}

/**
 * The line over the groups: the heading „sprawdzane od góry” and, with more than one group, the button
 * that folds or unfolds them all (D-298).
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
      <h3 className="rule-list-heading">sprawdzane od góry</h3>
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

/**
 * The line „tu wyląduje” where the drag in hand would land, `top` px under the top of the list. It
 * stands over the rows rather than among them, so that it moves no row from under the pointer and the
 * places of the list stay where the drag measured them.
 */
function DropLine({ top }: { top: number }) {
  return (
    <div className="drop-line" aria-hidden="true" style={{ top }}>
      <span className="drop-line-label">tu wyląduje</span>
    </div>
  );
}

type RuleListViewProps = RuleListHandlers & RuleListProps;

/** The list of groups and rules, with the drag, the fold and the edits of its rows. */
export function RuleListView({
  state,
  program,
  counts,
  folded,
  open,
  panel = null,
  signs = null,
  onCommit,
  onOpen,
  onFoldedChange,
}: RuleListViewProps) {
  const root = useRef<HTMLDivElement>(null);
  const controls = useRef(new Map<string, HTMLElement>());
  // The keys the focus goes to once the program an edit made is drawn, in the order tried.
  const pendingFocus = useRef<string[] | null>(null);
  // The element the one rule panel is drawn into, moved to the place of the open row or header. The
  // panel is mounted in it once, so its field and its focus outlive a change of place.
  const [panelHost] = useState(() => document.createElement("div"));
  const seatPanel = useCallback(
    (place: HTMLElement | null): void => {
      if (place !== null && panelHost.parentNode !== place)
        place.appendChild(panelHost);
    },
    [panelHost],
  );

  function commit(next: Program, focus: string[], move?: MoveHint): void {
    pendingFocus.current = focus;
    onCommit(next, move);
  }

  const drag = useRuleDrag({ program, root, commit });

  // A control that holds focus and leaves (a moved rule's row, a deleted rule's button) loses it, so
  // the focus goes to the control the edit names once the new program is drawn.
  useLayoutEffect(() => {
    const keys = pendingFocus.current;
    if (keys === null) return;
    pendingFocus.current = null;
    for (const key of keys) {
      const element = controls.current.get(key);
      if (element !== undefined && !(element as HTMLButtonElement).disabled) {
        focusClearOfHints(element);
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

  function move(group: RuleGroup, index: number, offset: -1 | 1): void {
    const next = moveRule(program, group.id, index, offset);
    if (next === null) return;
    const id = group.rules[index].id;
    const own = offset === 1 ? "down" : "up";
    const other = offset === 1 ? "up" : "down";
    const into = next.groups.find((each) =>
      each.rules.some((each2) => each2.id === id),
    );
    // The control of the rule's new place: its own arrow, then the other, then its row, then the
    // header of the group it went to, which stays when that group is folded.
    commit(
      next,
      [
        `rule:${id}:${own}`,
        `rule:${id}:${other}`,
        `rule:${id}:open`,
        `group:${into?.id ?? group.id}:open`,
      ],
      { kind: "rule", ruleId: id },
    );
  }

  function moveGroupAt(index: number, offset: -1 | 1): void {
    const next = moveGroup(program, index, offset);
    if (next === null) return;
    const id = program.groups[index].id;
    const own = offset === 1 ? "down" : "up";
    const other = offset === 1 ? "up" : "down";
    commit(
      next,
      [`group:${id}:${own}`, `group:${id}:${other}`, `group:${id}:open`],
      { kind: "group", groupId: id },
    );
  }

  function remove(group: RuleGroup, index: number): void {
    const next = removeRule(program, group.id, index);
    if (next === null) return;
    const after =
      next.groups.find((each) => each.id === group.id)?.rules.length ?? 0;
    commit(next, keysOf(focusAfterRemove(group.id, index, after), next));
  }

  function add(group: RuleGroup): void {
    const next = addRule(program, group.id);
    if (next === null) return;
    const id = program.nextRuleId;
    commit(next, [`rule:${id}:open`, `group:${group.id}:add`]);
    onOpen({ groupId: group.id, ruleId: id, field: "condition" });
  }

  function removeWholeGroup(group: RuleGroup): void {
    const next = removeGroup(program, group.id);
    if (next === null) return;
    const at = program.groups.findIndex((each) => each.id === group.id);
    const following = next.groups[at];
    commit(
      next,
      following === undefined
        ? ["add-group"]
        : [`group:${following.id}:remove`],
    );
  }

  function addWholeGroup(): void {
    const next = addGroup(program);
    commit(next, [`group:${program.nextGroupId}:open`]);
  }

  const parts: ListParts = {
    state,
    program,
    counts,
    folded,
    open,
    panel,
    signs,
    plaques: plaqueRules(state, signs),
    drag,
    track,
    seatPanel,
    onOpen,
    edits: {
      move,
      moveGroup: moveGroupAt,
      remove,
      add,
      toggleFold,
      removeWholeGroup,
    },
  };

  // The panel is drawn where the open row or header stands, so only where that group is drawn.
  const panelSeated =
    panel !== null &&
    open !== null &&
    program.groups.some((group) => group.id === open.groupId);
  return (
    <div
      className="rule-list"
      ref={root}
      onClickCapture={drag.swallowClick}
      onContextMenu={drag.holdMenu}
    >
      <ListTop
        program={program}
        folded={folded}
        onFoldedChange={onFoldedChange}
      />
      {program.groups.map((group, index) => (
        <GroupSection
          key={group.id}
          parts={parts}
          group={group}
          groupIndex={index}
        />
      ))}
      {/* Drawn empty: the drag puts the lifted copy of a row or a header in it (`rule-drag.ts`). */}
      <div className="rule-drag-layer" ref={drag.layer} />
      {drag.line === null ? null : <DropLine top={drag.line.top} />}
      <div className="rule-list-actions">
        <ReactButton
          text="+ dodaj grupę"
          kind="action"
          variant="small"
          buttonRef={track("add-group")}
          onClick={addWholeGroup}
        />
      </div>
      {/* After the groups, so that the places they draw hold the host before the panel takes focus. */}
      {panelSeated ? createPortal(panel, panelHost) : null}
    </div>
  );
}
