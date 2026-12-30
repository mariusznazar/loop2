/**
 * How the list of rules comes back once the player closes an editing (D-1220, D-1221): where it stands in
 * the window, what takes the focus and what the marks of the change stand at. The Hook `useListReturn` keeps,
 * for `useOpenRule` (`open-rule.ts`), where the list stood as the first of the editings opened and what each
 * of them opened on held then: „Kopiuj regułę” opens the editing of the copy with no list between the two.
 * Nothing runs when the module is imported.
 */
import {
  type RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { innerRuleOf } from "../sim/program-functions.js";
import { sameData } from "../sim/program-lookup.js";
import type { Program, ProgramRule, RuleGroup } from "../sim/types.js";
import { CHANGE_MARK_MS, type ChangeMarks } from "./change-marks.js";
import { toMiddle, whollySeen } from "./list-place.js";
import { focusAfterDeletion } from "./rule-editing.js";
import type { RuleListTarget } from "./rule-row.js";

/** An editing opened since the list last stood. */
type Visit = {
  target: RuleListTarget;
  /** What it was open on, as the first drawing of the editing held it. */
  before: ProgramRule | RuleGroup | undefined;
  /** The rule was made as its editing opened, so it is marked with no change too. */
  made: boolean;
};

/** The list on its way back: where it stood, and what takes the focus, once the marks are drawn. */
type Return = { top: number | null; focus: HTMLElement | null };

/** The rule or the group `target` names in `program`; undefined where it is gone. */
function partOf(
  program: Program,
  { groupId, ruleId }: RuleListTarget,
): ProgramRule | RuleGroup | undefined {
  return ruleId === null
    ? program.groups.find((group) => group.id === groupId)
    : program.groups
        .flatMap((group) => group.rules)
        .find((rule) => rule.id === ruleId);
}

/**
 * The list of rules in `area`; null while an editing stands in its place, and on a screen that is hidden: an
 * editing left open there may close with its rule gone, and the page belongs to the screen the player sees.
 */
function listIn(area: HTMLElement | null): HTMLElement | null {
  const list = area?.querySelector<HTMLElement>(".rule-list") ?? null;
  return list?.closest("[hidden]") === null ? list : null;
}

/**
 * The row of the rule or the header of the group `target` names; where the row is not drawn, the row of the
 * use whose function is folded over it, else the header of the folded group. `shown` is the program shown.
 */
function rowOrHeader(
  list: HTMLElement,
  shown: Program,
  { groupId, ruleId }: RuleListTarget,
): HTMLElement | null {
  const header = (id: number | undefined) =>
    list.querySelector<HTMLElement>(`[data-group="${id}"] .rule-list-header`);
  if (ruleId === null) return header(groupId);
  const row = (id: number) =>
    list.querySelector<HTMLElement>(`[data-rule="${id}"]`);
  const held = innerRuleOf(ruleId)?.user ?? ruleId;
  return (
    row(ruleId) ??
    row(held) ??
    header(
      shown.groups.find((group) => group.rules.some(({ id }) => id === held))
        ?.id,
    )
  );
}

/** What stands in `program` where `target` stood in `before`: its place and the rules put there. */
function replacedIn(before: Program, program: Program, target: RuleListTarget) {
  const { groupId, ruleId } = target;
  const groupAt = before.groups.findIndex((group) => group.id === groupId);
  const rules = before.groups[groupAt]?.rules ?? [];
  const held = new Set(rules.map(({ id }) => id));
  const now = program.groups.find((group) => group.id === groupId);
  return {
    groupAt,
    ruleAt:
      ruleId === null ? -1 : rules.findIndex((rule) => rule.id === ruleId),
    // „Rozwiń na reguły” puts rules of new numbers in the place of the use; a deletion puts none.
    put:
      ruleId === null
        ? []
        : (now?.rules ?? []).map(({ id }) => id).filter((id) => !held.has(id)),
  };
}

/** What an editing leaves behind as it closes. */
type Closing = {
  /** The position of the program in the list of programs. */
  key: string;
  /** The program that holds a rule, or with null the program shown (`OpenRuleSource`). */
  programOf: (ruleId: number | null) => Program;
};

/** What the Hook gives `useOpenRule`. */
export type ListReturn = {
  /** The marks of the last return, while they stand. */
  marks: ChangeMarks | null;
  /** Notes where the list stands; the area calls it before anything answers a click or a key. */
  noteList: () => void;
  /** An editing opened on `target` of `program`; `first` where the list stood before it. */
  opened: (target: RuleListTarget, program: Program, first: boolean) => void;
  /** The player closed the editing: the focus goes to `target`, `made` where a button of it made that group. */
  closed: (closing: Closing, target: RuleListTarget, made: boolean) => void;
  /** What the editing stood over is gone: deleted, or unfolded to rules. `before` is the program that held it. */
  gone: (closing: Closing, target: RuleListTarget, before: Program) => void;
};

export function useListReturn(area: RefObject<HTMLElement | null>): ListReturn {
  const [marks, setMarks] = useState<ChangeMarks | null>(null);
  const listTop = useRef<number | null>(null);
  const visits = useRef<Visit[]>([]);
  const round = useRef(0);
  const coming = useRef<Return | null>(null);

  // Runs once the marks are drawn, since the line of a deletion may be what is to stand in sight.
  useLayoutEffect(() => {
    const back = coming.current;
    coming.current = null;
    const list = listIn(area.current);
    if (back === null || list === null) return;
    // At once, also where the page scrolls smoothly, as it does under a step of the tutorial: the measure below
    // and the player find the page in its place.
    const scroll = (top: number) => {
      if (top !== 0) window.scrollBy({ top, behavior: "instant" });
    };
    if (back.top !== null) scroll(list.getBoundingClientRect().top - back.top);
    const place = (
      list.querySelector(".change-line") ?? back.focus
    )?.getBoundingClientRect();
    if (place !== undefined && !whollySeen(place)) scroll(toMiddle(place));
    back.focus?.focus({ preventScroll: true });
  }, [area, marks]);

  useEffect(() => {
    if (marks === null) return undefined;
    const timer = window.setTimeout(() => setMarks(null), CHANGE_MARK_MS);
    return () => window.clearTimeout(timer);
  }, [marks]);

  /** The rules and groups to mark of the editings opened since the list stood: those made, and those changed. */
  function changed({ programOf }: Closing): RuleListTarget[] {
    return visits.current
      .filter(({ target, before, made }) => {
        const now = partOf(programOf(target.ruleId), target);
        return now !== undefined && (made || !sameData(now, before));
      })
      .map(({ target }) => target);
  }

  function comeBack(
    key: string,
    framed: readonly RuleListTarget[],
    deleted: ChangeMarks["deleted"],
    focus: HTMLElement | null,
  ): void {
    coming.current = { top: listTop.current, focus };
    round.current += 1;
    setMarks({
      round: round.current,
      key,
      rules: framed.flatMap(({ ruleId }) => ruleId ?? []),
      groups: framed.flatMap(({ groupId, ruleId }) =>
        ruleId === null ? [groupId] : [],
      ),
      deleted,
    });
  }

  return {
    marks,
    noteList() {
      const list = listIn(area.current);
      if (list !== null) listTop.current = list.getBoundingClientRect().top;
    },
    opened(target, program, first) {
      if (first) visits.current = [];
      visits.current.push({
        target,
        before: partOf(program, target),
        // The one editing another opens is that of a copy just made (D-987).
        made: !first || target.justAdded === true,
      });
    },
    closed(closing, target, made) {
      const list = listIn(area.current);
      if (list === null) return;
      const framed = changed(closing);
      comeBack(
        closing.key,
        made ? [...framed, target] : framed,
        null,
        rowOrHeader(list, closing.programOf(null), target),
      );
    },
    gone(closing, target, before) {
      const list = listIn(area.current);
      if (list === null) return;
      const { groupId, ruleId } = target;
      const program = closing.programOf(ruleId);
      const { groupAt, ruleAt, put } = replacedIn(before, program, target);
      const isRule = ruleId !== null;
      const unfolded = put.map((id) => ({ groupId, ruleId: id }));
      const deleted = isRule
        ? { groupId, at: ruleAt }
        : { groupId: null, at: groupAt };
      comeBack(
        closing.key,
        [...changed(closing), ...unfolded],
        unfolded.length > 0 ? null : deleted,
        focusAfterDeletion(list, program, groupId, ruleAt, groupAt, isRule) ??
          rowOrHeader(list, closing.programOf(null), target),
      );
    },
  };
}
