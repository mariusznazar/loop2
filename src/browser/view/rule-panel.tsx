/**
 * The rule panel of the program editor in React, the editing of a rule or of a rule group (D-288,
 * D-289, D-290, D-293, D-296, D-299, D-1018, D-300, D-302, D-306). The program panel draws it in place of the
 * list of rules (`program-panel.tsx`); the parts that frame it
 * — its bar with „← Program” or „← Funkcja” and the breadcrumb, the sentence of the rule, the headings
 * of its sections and its bottom — are those of `rule-editing.tsx`. The panel changes one program rule,
 * or one rule group: for a rule its condition and its action, for a group its name and its condition.
 * Under the action of a use of a function with variables stands the part „Zmienne” (`variable-values.tsx`,
 * D-1206). The condition is a list of rows (`condition-field.tsx`), one of them the open row — the first in the
 * order the sentence reads, into brackets, when the editing opens, and the one tapped or added by „+
 * warunek” or „+ nawias” after that; the field, which makes the edits of the list, tells the editing
 * where the open row stands after „W nawias”, a move or a deletion, and where the copy of a map run is
 * edited it is given the marks beside the conditions (D-300).
 *
 * The editing opens with no pick open (D-306), and one pick stands open at a time, under the row the
 * player clicked: the pick of the open row's condition, the pick of the action in two steps, or the pick of
 * a thing in a variable. A click
 * on the row of a condition or of the action opens its pick, a second click on the same row or „Gotowe z
 * …” folds it, and a pick of another row folds the one open. The page may open the editing on a pick
 * (`field` of `RulePanelOpen`), which it does for a rule just added (D-124); in that rule a pick of a
 * condition may write the action too, or open its group (`action-suggestion.ts`, D-988). A pick changes
 * the rule at once and moves to no other field, a pick of the value held committing nothing; the number is
 * confirmed by Enter or by leaving its field. Where the page gives it the setting of the switch
 * „Objaśnienia” (D-486), each cell of a pick of an action, a condition and an item shows under its name
 * the description of its data. Each pick hands the page a whole new program through `onCommit`, never
 * the game state. In a grid the arrow keys move among the cells, a greyed one included so that its
 * reason can be read, Enter picks and does nothing on a greyed cell, and only one cell of the grid is
 * in the order of Tab, so Tab leaves the grid. The button back of the bar, „Gotowe” and Escape, the last read in the
 * editing and left to an open menu „⋯” while one stands, ask the page to close it through `onClose`, after
 * the field that holds the focus has confirmed what was typed into it; opening another rule is the
 * page's, by `open`. The focus goes to the button back of the bar when the editing opens.
 *
 * „Zrób z tego funkcję” of a group puts the choice of the variables of the new function
 * (`variable-choice.tsx`) in the place of its editing; giving it up gives the editing back, with the
 * focus on that button (D-1142). Nothing runs when the module is imported.
 */
import {
  type ComponentProps,
  type ReactNode,
  type RefObject,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { madeFunctionName } from "../sim/function-acts.js";
import { journeyIn } from "../sim/outing.js";
import type { FunctionContent } from "../sim/program-check.js";
import type { MoveHint } from "./chronicle-entries.js";
import type {
  GameState,
  GroupId,
  JoinedCondition,
  Program,
  ProgramRule,
  RuleGroup,
} from "../sim/types.js";
import { choiceRefusal, groupContent } from "../sim/variable-edits.js";
import type { ConditionPath } from "./condition-edits.js";
import { ConditionField, openRowOf, rowAt } from "./condition-field.js";
import { ReactTextField } from "./controls/react-text-field.js";
import type { DescriptionsSetting } from "./descriptions-setting.js";
import type { FunctionView } from "./function-editing.js";
import type { RuleField } from "./program-editor.js";
import {
  type OpenPick,
  editingKeyDown,
  editingReadings,
  pickTargetOf,
  usePickEdits,
} from "./rule-panel-edits.js";
import { useProgramKind } from "./program-kind.js";
import type { PanelActions } from "./program-panel-parts.js";
import {
  ActionPickView,
  ActionRow,
  ConditionPickView,
  focusTarget,
  type PanelFocus,
} from "./rule-pick.js";
import {
  GROUP_CONDITION_SENTENCE,
  MAKE_FUNCTION_TEXT,
  RuleEditingBar,
  RuleEditingBottom,
  RuleEditingSection,
  closeConfirmingTyped,
  editingCrumb,
  ruleAsSentence,
  useBracketWindow,
  useDescribed,
} from "./rule-editing.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";
import type { TutorialTracker } from "./tutorial-tracker.js";
import { VariableChoice } from "./variable-choice.js";
import { VariableValues } from "./variable-values.js";
import { ShownVariablesContext, useVariableWords } from "./variable-words.js";

/**
 * What the panel shows: a rule, or with a null rule a rule group, with no pick open or, with `field`,
 * opened on the pick of that field: the pick of the condition for the condition, its number and its
 * target, the pick of the action for the action and its target.
 */
export type RulePanelOpen = {
  groupId: GroupId;
  ruleId: number | null;
  field?: RuleField;
  /** The rule was just added by „+ reguła”, so its conditions suggest an action (D-988). */
  justAdded?: true;
};

/** What the page gives the panel; every call of `update` gives it whole. */
export type RulePanelProps = {
  /** The game state, for what the Understanding holds, the map run and the time of an action. */
  state: GameState;
  /** The program shown: the saved program or the copy. */
  program: Program;
  /** The rule or group the panel is open on; null where it is closed, and then it draws nothing. */
  open: RulePanelOpen | null;
  /** The program shown is the copy a map run carries out, whose change sets the streak to zero. */
  copy: boolean;
};

export type RulePanelHandlers = {
  /**
   * Called with the whole new program after each change. The editing moves no rule or group, so the
   * hint of a move, which the chronicle reads, comes only from a drag of the list.
   */
  onCommit: (program: Program, move?: MoveHint) => void;
  /** Called when the player asks to close the panel, by „Gotowe”, the button back of the bar or Escape. */
  onClose: () => void;
  /**
   * Called after the commit of a copy of the open rule or group with the copy, so that the page opens the
   * editing of a rule and shows a group on the list (D-987).
   */
  onCopied: (copy: RulePanelOpen) => void;
  /** „Zrób z tego funkcję” and „Rozwiń na reguły” of the program shown (D-1142, D-1143). */
  functionActs: Pick<PanelActions, "makeFunction" | "unfoldUse">;
};

/** The field of a rule group's name; the name typed waits in `name` until the field loses the focus or Enter is pressed. */
function GroupNameField({
  groupName,
  name,
  setName,
  commitName,
  onEnter,
}: {
  groupName: string;
  name: string | null;
  setName: (name: string | null) => void;
  commitName: () => void;
  /** Called as Enter confirms the name: the focus moves on to the condition. */
  onEnter: () => void;
}) {
  return (
    <div className="rule-panel-field">
      <span className="rule-panel-label">Nazwa grupy</span>
      <span
        className="rule-panel-name"
        onFocus={() => {
          if (name === null) setName(groupName);
        }}
        onBlur={commitName}
        onKeyDown={(event) => {
          if (event.key !== "Enter") return;
          event.preventDefault();
          // Asked first: the page may draw what the name changed inside `commitName`, and the focus is
          // given as that drawing commits.
          onEnter();
          commitName();
        }}
      >
        <ReactTextField
          label="Nazwa grupy"
          value={name ?? groupName}
          onChange={(event) => setName(event.target.value)}
        />
      </span>
    </div>
  );
}

/**
 * Where the focus goes once it stands drawn: a place of `focusTarget`, the button back of the bar, or
 * „Zrób z tego funkcję”.
 */
type Wanted = PanelFocus | "back" | "make";

/** The element `wanted` names in the editing `root`; null while it stands not. */
function wantedTarget(
  root: HTMLElement,
  wanted: Wanted,
  row: readonly number[],
): HTMLElement | null {
  if (wanted === "back")
    return root.querySelector<HTMLElement>(".rule-panel-top > .button");
  if (wanted !== "make") return focusTarget(root, wanted, row);
  const bottom = root.querySelectorAll<HTMLElement>(
    ".rule-panel-bottom > .button",
  );
  return (
    [...bottom].find((each) => each.textContent === MAKE_FUNCTION_TEXT) ?? null
  );
}

/**
 * What stands open in the editing: the row of the condition, null for the first in the order the
 * sentence reads; the pick that stands open, null for none; and the group of its cells the player
 * chose by its name, null for the group of the value the rule holds. `replaced` counts the times
 * another condition came under the open row, each of which starts the pick of the condition anew.
 */
type Shown = {
  key: string;
  active: OpenPick | null;
  row: ConditionPath | null;
  group: string | null;
  replaced: number;
};

/** The pick the page asks the editing to open on, null for none; the action's is none for a group. */
function requestedPick(
  open: RulePanelOpen | null,
  rule: ProgramRule | undefined,
): "condition" | "action" | null {
  switch (open?.field) {
    case undefined:
      return null;
    case "action":
    case "actionTarget":
      return rule === undefined ? null : "action";
    default:
      return "condition";
  }
}

/**
 * The row and the pick open in the editing of `open`, set anew whenever the page opens another rule,
 * group or pick: the first row, with no pick open or with the one the opener names. A rule is named by
 * its number alone, so a rule moved to another group keeps the row and the pick it stood on. A row the
 * condition no longer holds gives way to the first. `show` sets the pick, the row and the group shown;
 * `place` puts the open row where an edit of the list left it.
 */
function useOpenField(
  open: RulePanelOpen | null,
  condition: JoinedCondition | undefined,
  rule: ProgramRule | undefined,
) {
  const openKey =
    open === null
      ? ""
      : open.ruleId === null
        ? `group:${open.groupId}:${open.field ?? ""}`
        : `rule:${open.ruleId}:${open.field ?? ""}`;
  const [shown, setShown] = useState<Shown | null>(null);
  const kept = shown?.key === openKey ? shown : null;
  const row =
    condition === undefined ? [] : openRowOf(condition, kept?.row ?? null);
  const single = condition === undefined ? null : rowAt(condition, row);
  const requested = requestedPick(open, rule);
  const current = kept ?? {
    key: openKey,
    active: requested,
    row: null,
    group: null,
    replaced: 0,
  };
  if (shown !== current) setShown(current);
  const show = (
    active: OpenPick | null,
    at: ConditionPath = row,
    group: string | null = null,
  ): void => {
    const { replaced } = current;
    setShown({ key: openKey, active, row: at, group, replaced });
  };
  /**
   * The open row now at `path` after an edit of the list: with the pick it stood on, or with `keep`
   * false on its pick of a condition, the focus left where the field puts it. `another` counts that
   * the row holds another condition.
   */
  const place = (
    path: ConditionPath,
    keep: boolean,
    another: boolean,
  ): void => {
    const replaced = current.replaced + (another ? 1 : 0);
    setShown({
      key: openKey,
      active: keep ? current.active : "condition",
      row: path,
      group: keep ? current.group : null,
      replaced,
    });
  };
  // A row just added stands only once the page draws the program that holds it, a moment later on the
  // screen of a map run; until then the editing draws the first row, and the focus waits.
  const settled = current.row === null || row.join() === current.row.join();
  return {
    openKey,
    requested,
    row,
    single,
    active: current.active,
    group: current.group,
    replaced: current.replaced,
    settled,
    show,
    place,
  };
}

/**
 * Where the focus goes once it stands drawn: the pick or the row just opened or folded, which the
 * panel sets in the Ref given back. The focus goes into the panel when it opens, onto the pick it
 * opens on or else the button back of the bar, and to the pick or the row a click or „Gotowe z …” brings, once that
 * stands: the page may draw the program an edit made a moment later.
 */
function usePendingFocus(
  own: RefObject<HTMLElement | null>,
  opened: ReturnType<typeof useOpenField>,
): RefObject<Wanted | null> {
  const { openKey, requested, row, active, settled } = opened;
  const pending = useRef<Wanted | null>(null);
  const focusedKey = useRef<string | null>(null);
  useLayoutEffect(() => {
    if (focusedKey.current !== openKey) {
      focusedKey.current = openKey;
      pending.current = openKey === "" ? null : (requested ?? "back");
    }
    const wanted = pending.current;
    const root = own.current;
    if (wanted === null || root === null || !settled) return;
    if ((wanted === "condition" || wanted === "action") && wanted !== active) {
      pending.current = null;
      return;
    }
    const target = wantedTarget(root, wanted, row);
    if (target === null) return;
    pending.current = null;
    target.focus();
  });
  return pending;
}

type RulePanelViewProps = RulePanelHandlers &
  RulePanelProps & {
    /**
     * Where the editing stands inside a function, `program` being the function (`function-editing.tsx`):
     * the number of the rule that uses it, the condition of that rule, the function and the use. Its pick
     * of an action holds no group of functions (D-1140), its picks offer the variables of the function and
     * its rows and sentence show their names (D-1203). Left out in the editing of a program.
     */
    within?: Pick<FunctionView, "number" | "using" | "held" | "use">;
    /**
     * The setting of the switch „Objaśnienia” in the header of the program, one for both program panels
     * (D-486), which the cells of the editing read; left out, its cells show no description.
     */
    descriptions?: DescriptionsSetting;
    /**
     * The tracker of the hints of the tutorial, which the editing tells the action the player picks (D-482):
     * the step on the campfire stands at the row of the action at the pick of crafting, lighting or feeding the
     * campfire. Left out, the editing tells nothing.
     */
    hints?: Pick<TutorialTracker, "report">;
    /**
     * Why the open rule cannot start now in the map run, null where nothing stops it (D-1371); left out
     * where the program shown is not the copy, and then no room is kept for it.
     */
    reason?: string | null;
  };

/**
 * What `open` names in `program`: the group with its place, the rule, the rule's place in its group for
 * the edits, null for the group's own condition, and the condition and the action the editing changes.
 */
function openedPart(program: Program, open: RulePanelOpen | null) {
  const groupIndex =
    open === null
      ? -1
      : program.groups.findIndex((each) => each.id === open.groupId);
  const group = groupIndex < 0 ? undefined : program.groups[groupIndex];
  const ruleIndex =
    open === null || open.ruleId === null || group === undefined
      ? -1
      : group.rules.findIndex((each) => each.id === open.ruleId);
  const rule = ruleIndex < 0 ? undefined : group?.rules[ruleIndex];
  return {
    groupIndex,
    group,
    rule,
    index: open?.ruleId === null ? null : ruleIndex,
    condition: rule?.condition ?? group?.condition,
    action: rule?.action ?? null,
  };
}

/**
 * Which pick stands open and where the focus goes with it: `openRow` and `openAction` answer a click on
 * the row of a condition or of the action, `fold` answers „Gotowe z …”.
 */
function pickToggles(
  { row, active, show }: ReturnType<typeof useOpenField>,
  pendingFocus: RefObject<Wanted | null>,
) {
  return {
    /** A click on the row at `path`: it opens its pick of a condition, the focus going there, or folds it where it stands open. */
    openRow: (path: ConditionPath): void => {
      if (active === "condition" && path.join() === row.join()) {
        show(null, path);
        return;
      }
      show("condition", path);
      pendingFocus.current = "condition";
    },
    /** A click on the row of the action: it opens its pick, the focus going there, or folds it where it stands open. */
    openAction: (): void => {
      if (active === "action") {
        show(null);
        return;
      }
      show("action");
      pendingFocus.current = "action";
    },
    /** „Gotowe z …”: folds the pick open and gives the focus to the row it stood under. */
    fold: (pick: OpenPick): void => {
      show(null);
      pendingFocus.current =
        pick === "condition" ? "conditionRow" : "actionRow";
    },
  };
}

/**
 * „Zrób z tego funkcję” of the group `group` (D-1142): `start` answers the button, and `choice` is what
 * stands in the place of the editing while the player chooses the variables, null otherwise. A group with
 * no thing and no number makes the function at once.
 */
function useFunctionMaking({
  state,
  copy,
  openKey,
  group,
  pendingFocus,
  functionActs,
  onCopied,
}: Pick<RulePanelViewProps, "state" | "copy" | "functionActs" | "onCopied"> & {
  openKey: string;
  group: RuleGroup | undefined;
  pendingFocus: RefObject<Wanted | null>;
}) {
  const [choosingFor, setChoosingFor] = useState<string | null>(null);
  if (group === undefined) return { start: () => {}, choice: null };
  const make = (chosen?: FunctionContent): void => {
    functionActs.makeFunction(group.id, chosen);
    onCopied({ groupId: group.id, ruleId: null });
  };
  const start = (): void => {
    if (choiceRefusal(groupContent(group)) === "nothing") make();
    else setChoosingFor(openKey);
  };
  if (choosingFor !== openKey) return { start, choice: null };
  const name = madeFunctionName(state, group, copy);
  const choice = (
    <VariableChoice
      before={groupContent(group)}
      back="Grupa"
      title={`Nowa funkcja „${name}”`}
      make="Utwórz funkcję"
      onMake={make}
      onGiveUp={() => {
        pendingFocus.current = "make";
        setChoosingFor(null);
      }}
    />
  );
  return { start, choice };
}

/** The section „Co robi” of a rule: the row of its action and, under it, the pick given as `children`. */
function ActionSection({
  state,
  action,
  functionName,
  open,
  described,
  onToggle,
  children,
}: ComponentProps<typeof ActionRow> & { children: ReactNode }) {
  return (
    <RuleEditingSection heading="Co robi">
      <div className="rule-panel-field">
        <div {...{ [TUTORIAL_MARKS.element]: "ruleActionPick" }}>
          <ActionRow
            state={state}
            action={action}
            functionName={functionName}
            open={open}
            described={described}
            onToggle={onToggle}
          />
        </div>
        {children}
      </div>
    </RuleEditingSection>
  );
}

/**
 * The rule panel of the rule or group `open` names; nothing where none is open or it is gone. In a rule
 * of a function the editing shows the names of its variables, also where a use gives them values.
 */
export function RulePanelView(props: RulePanelViewProps) {
  const { within } = props;
  return (
    <ShownVariablesContext
      value={within === undefined ? null : { held: within.held, use: null }}
    >
      <RuleEditing {...props} />
    </ShownVariablesContext>
  );
}

function RuleEditing({
  state,
  program,
  open,
  copy,
  onCommit,
  onClose,
  onCopied,
  functionActs,
  within,
  descriptions,
  hints,
  reason,
}: RulePanelViewProps) {
  const { groupIndex, group, rule, index, condition, action } = openedPart(
    program,
    open,
  );
  const opened = useOpenField(open, condition, rule);
  const { row, single, active } = opened;

  const programKind = useProgramKind();
  const show = useVariableWords();
  const own = useRef<HTMLElement>(null);
  const crumbId = useId();
  const described = useDescribed(descriptions);
  const pendingFocus = usePendingFocus(own, opened);
  const pick = usePickEdits({
    state,
    program,
    programKind,
    opened,
    target: pickTargetOf(open, group, index, action),
    onCommit,
    hints,
    within,
  });
  const making = useFunctionMaking({
    state,
    copy,
    openKey: opened.openKey,
    group,
    pendingFocus,
    functionActs,
    onCopied,
  });
  // The choice draws nothing of the condition, so no window of a bracket stands over it.
  const bracketMark = useBracketWindow(
    making.choice === null ? condition : undefined,
    hints,
  );

  if (open === null || group === undefined || condition === undefined)
    return null;
  if (open.ruleId !== null && rule === undefined) return null;
  if (making.choice !== null) return making.choice;
  const groupId = group.id;
  const { marks, solving, functions } = editingReadings(
    state,
    copy,
    programKind,
    groupId,
    rule,
    action,
    within,
  );
  const edits = { ...pick.edits, described };
  const run = copy ? state.run : null;

  const { openRow, openAction, fold } = pickToggles(opened, pendingFocus);

  const close = () => closeConfirmingTyped(own, onClose);

  const conditionField = (
    <ConditionField
      condition={condition}
      open={row}
      pickOpen={active === "condition"}
      program={program}
      groupId={groupId}
      index={index}
      marks={marks}
      onCommit={onCommit}
      onOpenRow={openRow}
      onPlaceRow={opened.place}
    >
      {active === "condition" && single !== null ? (
        <ConditionPickView
          key={opened.replaced}
          {...edits}
          state={state}
          condition={single}
          onCommitNumber={pick.commitNumber}
          onDone={() => fold("condition")}
        />
      ) : null}
    </ConditionField>
  );

  return (
    <section
      className="rule-panel"
      ref={own}
      aria-labelledby={crumbId}
      {...bracketMark}
      onKeyDown={editingKeyDown(own, close)}
    >
      <RuleEditingBar
        crumbId={crumbId}
        crumb={editingCrumb(groupIndex, group.name, index, within?.number)}
        back={within?.number === "" ? "Funkcja" : "Program"}
        onBack={close}
      />
      {rule === undefined ? null : (
        <p className="rule-panel-sentence">
          {ruleAsSentence(rule, programKind, functions.used, show)}
        </p>
      )}
      {rule === undefined || reason === undefined ? null : (
        <p className="rule-panel-reason">{reason}</p>
      )}
      {index === null ? (
        <>
          <GroupNameField
            groupName={group.name}
            name={pick.name}
            setName={pick.setName}
            commitName={pick.commitName}
            onEnter={() => {
              pendingFocus.current = "conditionRow";
            }}
          />
          {conditionField}
          <p className="rule-panel-explain">{GROUP_CONDITION_SENTENCE}</p>
        </>
      ) : (
        <RuleEditingSection heading="Kiedy">
          {conditionField}
        </RuleEditingSection>
      )}
      {action === null ? null : (
        <ActionSection
          state={state}
          action={action}
          functionName={functions.used?.name ?? null}
          open={active === "action"}
          described={described}
          onToggle={openAction}
        >
          {active === "action" ? (
            <ActionPickView
              key={opened.openKey}
              {...edits}
              group={opened.group ?? pick.groupOf(opened.openKey)}
              state={state}
              action={action}
              onDone={() => fold("action")}
              functions={functions.offered}
              onChooseFunction={(id) =>
                pick.chooseFunction(functions.offered, id, run)
              }
            />
          ) : null}
        </ActionSection>
      )}
      <VariableValues
        used={functions.used}
        action={action}
        items={state.understanding.items}
        run={run}
        described={described}
        active={active}
        onShow={opened.show}
        onChoose={pick.chooseValue}
      />
      <RuleEditingBottom
        program={program}
        groupId={groupId}
        ruleId={open.ruleId}
        // A journey has no streak for a change of its copy to take.
        copy={copy && journeyIn(state) === null}
        solving={solving}
        onCommit={onCommit}
        onCopied={onCopied}
        onDone={close}
        functions={functions.held}
        onMakeFunction={making.start}
        functionActs={functionActs}
      />
    </section>
  );
}
