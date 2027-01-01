/**
 * What makes the rule panel the editing of a rule or of a rule group (D-288, D-296, D-302, D-306,
 * D-482): the bar at its top with „← Program”, „← Funkcja” or „← Grupa” and the breadcrumb, the sentence of the
 * rule, the section under its small heading, the bottom with the sentence of the copy, the deletion, the
 * copying, „Zrób z tego funkcję” or „Rozwiń na reguły” (D-1142, D-1143) and „Gotowe”, and the
 * confirmation of a field typed into before the editing closes. The editing stands in the area of the
 * program in place of the list of rules (`program-panel.tsx`, `program-panel.css`). The rule panel
 * (`rule-panel.tsx`) draws these parts. The editing in whose condition a bracket stands carries the mark
 * of the window of the first bracket, which the layer of the tutorial reads (D-524). Nothing runs when
 * the module is imported.
 */
import {
  type ReactNode,
  type RefObject,
  useEffect,
  useSyncExternalStore,
} from "react";
import type { HintId } from "../sim/data/hints.js";
import type { FedGroupDef } from "../sim/data/fed-people.js";
import type { MapDef } from "../sim/data/map-defs.js";
import {
  makeRefusal,
  unfoldRefusal,
  type MakeRefusal,
  type UnfoldRefusal,
} from "../sim/function-acts.js";
import { fedGroupOf } from "../sim/fed.js";
import { groupHoldsGone, isGonePart } from "../sim/gone-parts.js";
import { isFunctionUse } from "../sim/program-functions.js";
import type {
  GroupId,
  JoinedCondition,
  Program,
  ProgramFunction,
  ProgramKind,
  ProgramRule,
} from "../sim/types.js";
import type { MoveHint } from "./chronicle-entries.js";
import { ReactButton } from "./controls/react-button.js";
import type { DescriptionsSetting } from "./descriptions-setting.js";
import {
  copyGroup,
  copyRule,
  groupNumber,
  removeGroup,
  removeRule,
  ruleHoldsGone,
  ruleNumber,
} from "./program-editor.js";
import type { PanelActions } from "./program-panel-parts.js";
import { SentenceParts } from "./rule-row.js";
import {
  actionParts,
  conditionParts,
  type SentencePiece,
  type ShowVariable,
} from "./rule-sentence.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";
import type { TutorialTracker } from "./tutorial-tracker.js";
import { valuePieces } from "./variable-words.js";

/** The sentence the editing of a group holds under the group's condition (D-23). */
export const GROUP_CONDITION_SENTENCE =
  "Gdy warunek grupy nie jest spełniony, program pomija wszystkie jej reguły.";

/** „Zmiana zeruje passę tego przejścia.”: the editing of the copy says it, and nothing of the counts (D-302). */
const COPY_NOTE = "Zmiana zeruje passę tego przejścia.";

/** „Zmiana zeruje passę i licznik zamówienia.”: the same on a map that is an order, whose count a change ends too (D-302). */
const ORDER_COPY_NOTE = "Zmiana zeruje passę i licznik zamówienia.";

/** „Zmiana zeruje passę i licznik wydobycia.”: the same on a map that asks for extracted pieces (D-302). */
const EXTRACTION_COPY_NOTE = "Zmiana zeruje passę i licznik wydobycia.";

/**
 * „Zmiana zeruje passę i czas najedzonych {those fed}.”: the same on a map that asks that those fed
 * stay fed (D-302).
 */
const fedCopyNote = ({ wellFedOf }: FedGroupDef) =>
  `Zmiana zeruje passę i czas ${wellFedOf}.`;

/** Beside a copying button that is disabled: a rule or a group with an element the game no longer has is not copied (D-547). */
const GONE_NOTE =
  "Żeby skopiować, najpierw wymień albo usuń element, który nie działa w tej wersji.";

/** The words of the button that makes a function of a group, by which the panel finds it (D-1142). */
export const MAKE_FUNCTION_TEXT = "Zrób z tego funkcję";

/** Why „Zrób z tego funkcję” stands off (D-1142). */
const MAKE_NOTES: Record<MakeRefusal, string> = {
  empty: "Grupa nie ma reguł.",
  usesFunction: "Grupa używa już funkcji, a funkcja nie może używać innej.",
  goneElement: "Grupa ma element, który nie działa w tej wersji gry.",
};

/** Why „Rozwiń na reguły” stands off (D-1143). */
const UNFOLD_NOTES: Record<UnfoldRefusal, string> = {
  goneCondition:
    "Warunek reguły ma element, który nie działa w tej wersji gry.",
  goneFunction: "Funkcja ma element, który nie działa w tej wersji gry.",
  goneValue: "Rzecz w zmiennej nie działa w tej wersji gry.",
  unfitValue: "Rzecz w zmiennej nie pasuje do reguły funkcji.",
  tooDeep: "Połączony warunek byłby zbyt złożony.",
};

/** The sentence of the copy on `map`, by what its solving condition asks. */
function copyNote(map: MapDef | undefined): string {
  const solving = map?.solving;
  if (solving?.fedStreak !== undefined) return fedCopyNote(fedGroupOf(map!)!);
  if (solving?.extractedHere !== undefined) return EXTRACTION_COPY_NOTE;
  return solving?.madeHere === undefined ? COPY_NOTE : ORDER_COPY_NOTE;
}

/**
 * The breadcrumb of the editing: „Grupa {n} „{nazwa}”” for a group and „Grupa {n} „{nazwa}” › Reguła
 * {n.m}” for a rule, the place of a rule `ruleIndex` and null for the group's own editing. The name is
 * the one the program holds; a name of spaces alone, or none, leaves the part with the name out. In the
 * editing of a rule of a function, `useNumber` is the number of the rule that uses it: the breadcrumb
 * then names the function, `groupName`, and the composed number of the rule (D-292). Pure.
 */
export function editingCrumb(
  groupIndex: number,
  groupName: string,
  ruleIndex: number | null,
  useNumber?: string,
): string {
  if (useNumber !== undefined && ruleIndex !== null) {
    // A function opened on its own has no number of a use before those of its rules.
    const within = useNumber === "" ? "" : `${useNumber}.`;
    return `Funkcja „${groupName}” › Reguła ${within}${ruleIndex + 1}`;
  }
  const group =
    groupName.trim() === ""
      ? `Grupa ${groupNumber(groupIndex)}`
      : `Grupa ${groupNumber(groupIndex)} „${groupName}”`;
  return ruleIndex === null
    ? group
    : `${group} › Reguła ${ruleNumber(groupIndex, ruleIndex)}`;
}

/** `pieces` with the first letter of the first one small, so that a part of a row reads inside a sentence. */
function inSentence(pieces: SentencePiece[]): SentencePiece[] {
  const [first, ...rest] = pieces;
  if (first === undefined) return pieces;
  const text = first.text.charAt(0).toLowerCase() + first.text.slice(1);
  return [{ ...first, text }, ...rest];
}

/**
 * The rule as one sentence, „Gdy {warunek}, postać robi: {czynność}.” (D-288): its condition in the
 * form of the row of the rule, a condition of several with the word of its connective and a bracket in
 * round brackets, and its action with its target, or for a use of a function the name of `used`, as the
 * player wrote it, with all the values of the use; an element the game no longer has stands in its place in the
 * warning role (D-547). In a rule of a function `show` puts the names of its variables in their places.
 * Pure apart from the element it returns.
 */
export function ruleAsSentence(
  rule: ProgramRule,
  programKind: ProgramKind = "map",
  used: ProgramFunction | null = null,
  show: ShowVariable | null = null,
): ReactNode {
  const { action } = rule;
  const does =
    used === null || !isFunctionUse(action)
      ? inSentence(actionParts(action, show))
      : [
          { text: used.name, gone: false },
          ...valuePieces(used, action, programKind, false, true),
        ];
  return (
    <>
      {"Gdy "}
      <SentenceParts
        pieces={inSentence(conditionParts(rule.condition, programKind, show))}
      />
      {", postać robi: "}
      <SentenceParts pieces={does} />
      {/* A value may end on the full stop of its unit, „2 szt.”. */}
      {does.at(-1)?.text.endsWith(".") ? "" : "."}
    </>
  );
}

/** The window of the tutorial that stands over an editing in whose condition a bracket stands (D-524). */
const BRACKET_WINDOW: HintId = "bracketWindow";

/**
 * Whether a list stands among the parts of `condition`, a list in a list being a bracket (D-491); an
 * element the game no longer has is neither a list nor a bracket (D-547). Pure.
 */
export function holdsBracket(condition: JoinedCondition | undefined): boolean {
  if (condition === undefined || isGonePart(condition) || "kind" in condition)
    return false;
  return condition.parts.some((part) => !isGonePart(part) && !("kind" in part));
}

/**
 * The mark of the window of the first bracket for the editing of `condition`, to put on the element the window stands
 * over: set while a bracket stands in the condition, made by the player or already in the program, and nothing
 * otherwise. The tracker of the hints is told the same while the editing holds a bracket, and that none does once the
 * editing is gone (D-524); an editing given no tracker marks the element and tells nothing.
 */
export function useBracketWindow(
  condition: JoinedCondition | undefined,
  hints: Pick<TutorialTracker, "report"> | undefined,
): Record<string, string> {
  const bracket = holdsBracket(condition);
  useEffect(() => {
    hints?.report({ bracketEditing: bracket });
  }, [hints, bracket]);
  useEffect(() => () => hints?.report({ bracketEditing: false }), [hints]);
  return bracket ? { [TUTORIAL_MARKS.window]: BRACKET_WINDOW } : {};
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
 * The button back of the bar, „Gotowe” and Escape: the field typed into that holds the focus in the editing `own` —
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
 * The top of the editing: „← Program”, „← Funkcja” over a function opened on its own (D-1148), or
 * „← Grupa” over the choice of the variables of a new function (D-1142; `variable-choice.tsx`), which
 * asks the editing to close, and the breadcrumb, which is text and no control. The stylesheet
 * holds the bar at the top of the column as the column scrolls. The switch „Objaśnienia” (D-486) stands
 * in the header of the program, not here (`program-head.tsx`).
 */
export function RuleEditingBar({
  crumbId,
  crumb,
  back = "Program",
  onBack,
}: {
  crumbId: string;
  crumb: string;
  back?: "Program" | "Funkcja" | "Grupa";
  onBack: () => void;
}) {
  return (
    <div className="rule-panel-top">
      <ReactButton text={`← ${back}`} variant="small" onClick={onBack} />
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
  /**
   * The map of the run; a change of the copy sets the count of made or extracted pieces its solving
   * condition asks for, or the time of those fed on it, to zero too (D-302).
   */
  map: MapDef | undefined;
  onCommit: (program: Program, move?: MoveHint) => void;
  /** Called with the copy of the rule or the group once it is committed (D-987). */
  onCopied: (copy: { groupId: GroupId; ruleId: number | null }) => void;
  /** „Gotowe”: asks the editing to close. */
  onDone: () => void;
  /** The functions the uses of the program name. */
  functions: readonly ProgramFunction[] | undefined;
  /** „Zrób z tego funkcję”, at the editing of a group. */
  onMakeFunction: () => void;
  /** „Rozwiń na reguły” of the program shown. */
  functionActs: Pick<PanelActions, "unfoldUse">;
};

/**
 * The element of the list that takes the focus once the rule or the group the editing was open on is
 * deleted (styleguide rule "Focus does not fall to the page"): the row now in the rule's place, else
 * the row before it, else the header of its group; for a group, the header of the group now in its
 * place, else of the group before it, else „+ grupa”. The page gives it once the list is back.
 */
export function focusAfterDeletion(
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
          // The rules of a function have no header: their „+ reguła” takes the focus.
          `[data-group="${id}"] .rule-list-header, [data-rules-of="${id}"] .rule-list-actions button`,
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
 * The bottom of the editing, which scrolls with its content: the sentence of the copy where the program
 * shown is the copy, which names the count of an order, of extraction or the time of those fed too where
 * the map asks for one (D-302), the destructive „Usuń regułę” or „Usuń z regułami”, which deletes the rule
 * or the group at once (D-303, D-507), the editing closing with it, beside it „Kopiuj regułę” or „Kopiuj z
 * regułami” (D-987), disabled with a sentence where the rule or the group holds an element the game no
 * longer has (D-547), at a group „Zrób z tego funkcję”, which asks the panel to make one, and at a
 * rule with a function „Rozwiń na reguły”, each disabled with a sentence that says why (D-1142, D-1143),
 * and the main button „Gotowe” (D-274).
 */
export function RuleEditingBottom({
  program,
  groupId,
  ruleId,
  copy,
  map,
  onCommit,
  onCopied,
  onDone,
  functions,
  onMakeFunction,
  functionActs,
}: BottomProps) {
  const groupAt = program.groups.findIndex((each) => each.id === groupId);
  const group = program.groups[groupAt];
  if (group === undefined) return null;
  const ruleAt =
    ruleId === null ? -1 : group.rules.findIndex((each) => each.id === ruleId);
  if (ruleId !== null && ruleAt < 0) return null;
  const isRule = ruleId !== null;
  const gone = isRule
    ? ruleHoldsGone(group.rules[ruleAt])
    : groupHoldsGone(group);
  const unmade = isRule ? null : makeRefusal(group);
  const uses = isRule && isFunctionUse(group.rules[ruleAt].action);
  const kept = uses ? unfoldRefusal(program, ruleId, functions) : null;

  function remove(): void {
    const next = isRule
      ? removeRule(program, groupId, ruleAt)
      : removeGroup(program, groupId);
    if (next === null) return;
    onCommit(next);
  }

  function duplicate(): void {
    const next = isRule
      ? copyRule(program, groupId, ruleAt)
      : copyGroup(program, groupId);
    if (next === null) return;
    onCommit(next);
    onCopied(
      isRule
        ? { groupId, ruleId: program.nextRuleId }
        : { groupId: program.nextGroupId, ruleId: null },
    );
  }

  return (
    <div className="rule-panel-bottom">
      {copy ? <p className="rule-panel-note">{copyNote(map)}</p> : null}
      {gone ? <p className="rule-panel-note">{GONE_NOTE}</p> : null}
      {unmade === null ? null : (
        <p className="rule-panel-note">{MAKE_NOTES[unmade]}</p>
      )}
      {kept === null ? null : (
        <p className="rule-panel-note">{UNFOLD_NOTES[kept]}</p>
      )}
      <ReactButton
        text={isRule ? "Usuń regułę" : "Usuń z regułami"}
        kind="destructive"
        variant="small"
        onClick={remove}
      />
      <ReactButton
        text={isRule ? "Kopiuj regułę" : "Kopiuj z regułami"}
        variant="small"
        disabled={gone}
        onClick={duplicate}
      />
      {isRule ? null : (
        <ReactButton
          text={MAKE_FUNCTION_TEXT}
          variant="small"
          disabled={unmade !== null}
          onClick={onMakeFunction}
        />
      )}
      {uses ? (
        <ReactButton
          text="Rozwiń na reguły"
          variant="small"
          disabled={kept !== null}
          onClick={() => functionActs.unfoldUse(ruleId)}
        />
      ) : null}
      <ReactButton text="Gotowe" kind="main" onClick={onDone} />
    </div>
  );
}
