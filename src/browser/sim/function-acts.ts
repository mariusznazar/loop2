// The acts of the player on a function (D-1140): made of a rule group, unfolded into plain rules, changed,
// renamed and deleted. An act on Programy goes to a saved program or to the list of functions, and the
// one of the same name with `InCopy` to the copy of the map run (`function-copy.ts`), or of a journey shown
// in its place (`outing.ts`).
import { rejudgedFaults } from "./fault-marks.js";
import {
  copyWithFunctionMade,
  functionById,
  takenNames,
  UNNAMED_FUNCTION,
  usedFunctions,
} from "./function-copy.js";
import {
  newUse,
  programBroughtTo,
  type Discovered,
  type FunctionChange,
} from "./function-uses.js";
import { filledRule, unfitRules } from "./function-variables.js";
import type { GameResult } from "./game.js";
import {
  goneInCondition,
  goneRuleReason,
  groupHoldsGone,
  isGonePart,
} from "./gone-parts.js";
import {
  checkFunctionContent,
  CONDITION_DEPTH_BOUND,
  ProgramCheckError,
  type FunctionContent,
} from "./program-check.js";
import {
  COMPOSED_NUMBER_BOUND,
  expandedProgram,
  innerRuleOf,
  isFunctionUse,
} from "./program-functions.js";
import { programById, sameData } from "./program-lookup.js";
import {
  freeName,
  programName,
  reconcileWritten,
  withCopyReplaced,
  withFunctionsChanged,
  withSavedProgram,
} from "./programs.js";
import { mapRunEnded } from "./run-end.js";
import type {
  FunctionId,
  FunctionUse,
  GameMapRun,
  ShownRun,
  GameState,
  GroupId,
  JoinedCondition,
  OutingRun,
  Program,
  ProgramFunction,
  ProgramId,
  ProgramKind,
  ProgramRule,
  RuleGroup,
  RuleId,
  SavedProgram,
} from "./types.js";
import { groupContent } from "./variable-edits.js";

function requireRun(state: GameState, operation: string): ShownRun {
  if (!state.run) throw new Error(`${operation}: there is no map run`);
  return state.run;
}

function requireSaved(
  state: GameState,
  id: ProgramId,
  operation: string,
): SavedProgram {
  const saved = programById(state.programs, id);
  if (!saved)
    throw new Error(`${operation}: no program ${String(id)} on the list`);
  return saved;
}

function requireFunction(
  functions: readonly ProgramFunction[] | undefined,
  id: FunctionId,
  operation: string,
): ProgramFunction {
  const held = functionById(functions, id);
  if (!held) throw new Error(`${operation}: no function ${String(id)}`);
  return held;
}

function withFunction(
  functions: readonly ProgramFunction[] = [],
  changed: ProgramFunction,
): ProgramFunction[] {
  return functions.map((each) => (each.id === changed.id ? changed : each));
}

/** Why no function can be made of a rule group (D-1142). */
export type MakeRefusal = "empty" | "usesFunction" | "goneElement";

export function makeRefusal(group: RuleGroup): MakeRefusal | null {
  if (group.rules.length === 0) return "empty";
  if (group.rules.some(({ action }) => isFunctionUse(action)))
    return "usesFunction";
  return groupHoldsGone(group) ? "goneElement" : null;
}

/**
 * The content of a function made of `group`: `chosen`, checked, where the player chose variables. Its rules
 * with the initial values written in have to be those of the group, so that the program acts as before.
 */
function contentOfGroup(
  group: RuleGroup,
  chosen: FunctionContent | undefined,
  kind: ProgramKind,
  run: OutingRun | null,
): FunctionContent {
  const plain = groupContent(group);
  if (chosen === undefined) return plain;
  const { variables, nextVariableId, ...content } = checkFunctionContent(
    chosen,
    run,
    plain,
    kind,
  );
  const filled = content.rules.map((rule) =>
    filledRule(rule, { ...content, kind, variables }, { use: 0 }),
  );
  if (!sameData(filled, plain.rules))
    throw new Error("makeFunction: the content is not that of the group");
  return variables?.length
    ? { ...content, variables, nextVariableId }
    : content;
}

/**
 * The name a function made of `group` will bear: that of the group, numbered where a function of the list,
 * or in the map run of its copy too, bears it (D-169).
 */
export function madeFunctionName(
  { functions = [], run }: Pick<GameState, "functions" | "run">,
  group: RuleGroup,
  inCopy: boolean,
): string {
  const taken = takenNames([
    ...functions,
    ...((inCopy ? run?.copy.functions : undefined) ?? []),
  ]);
  return freeName(taken, group.name.trim() || UNNAMED_FUNCTION);
}

/**
 * The function made of the group numbered `groupId`, with the content `chosen` on its rules, and the
 * program that uses it in the place of those rules; `nameOf` gives the name it bears.
 */
function madeOfGroup(
  program: Program,
  groupId: GroupId,
  own: Pick<ProgramFunction, "id" | "kind">,
  nameOf: (group: RuleGroup) => string,
  chosen: FunctionContent | undefined,
  discovered: Discovered,
): { program: Program; made: ProgramFunction } {
  const group = program.groups.find((each) => each.id === groupId);
  if (!group) throw new Error(`makeFunction: no group ${String(groupId)}`);
  const refusal = makeRefusal(group);
  if (refusal !== null)
    throw new Error(`makeFunction: the group is refused as ${refusal}`);
  if (program.nextRuleId >= COMPOSED_NUMBER_BOUND)
    throw new ProgramCheckError(
      "makeFunction: the number of the using rule is too large to compose",
    );
  const made: ProgramFunction = {
    ...own,
    name: nameOf(group),
    ...contentOfGroup(group, chosen, own.kind, discovered.run ?? null),
  };
  const using: ProgramRule = {
    id: program.nextRuleId,
    condition: group.condition,
    action: newUse(made, discovered),
  };
  const left: RuleGroup = {
    ...group,
    condition: { kind: "always" },
    rules: [using],
  };
  return {
    program: {
      ...program,
      groups: program.groups.map((each) => (each === group ? left : each)),
      nextRuleId: program.nextRuleId + 1,
    },
    made,
  };
}

/**
 * „Zrób z tego funkcję” in a saved program: the function stands at the end of the player's list. `chosen` is
 * the content `groupContent` gives of the group after the player chose its variables (`variable-edits.ts`);
 * left out, the function has none.
 */
export function makeFunction(
  state: GameState,
  programId: ProgramId,
  groupId: GroupId,
  chosen?: FunctionContent,
): GameResult {
  const saved = requireSaved(state, programId, "makeFunction");
  const id = state.nextFunctionId ?? 1;
  const { program, made } = madeOfGroup(
    saved.program,
    groupId,
    { id, kind: saved.kind },
    (group) => madeFunctionName(state, group, false),
    chosen,
    { items: state.understanding.items },
  );
  return withSavedProgram(state, saved, program, {
    functions: [...(state.functions ?? []), made],
    nextFunctionId: id + 1,
  });
}

/**
 * „Zrób z tego funkcję” in the map run: the function stands in the copy alone, and the player's list
 * gives it no more than its number, which no other function takes from then on.
 */
export function makeFunctionInCopy(
  state: GameState,
  groupId: GroupId,
  chosen?: FunctionContent,
): GameResult {
  const run = requireRun(state, "makeFunctionInCopy");
  const { copy } = run;
  const id = state.nextFunctionId ?? 1;
  const { program, made } = madeOfGroup(
    copy.program,
    groupId,
    { id, kind: "map" },
    (group) => madeFunctionName(state, group, true),
    chosen,
    { items: state.understanding.items, run },
  );
  return withCopyReplaced(
    { ...state, functions: state.functions ?? [], nextFunctionId: id + 1 },
    run,
    copyWithFunctionMade(copy, program, made),
  );
}

/**
 * Why a use of a function cannot be unfolded (D-1143): a gone element in the condition of the using rule or
 * in the function, a gone thing in a value of the use, a value that does not fit a rule of the function, or
 * a joined condition deeper than the check of a program takes.
 */
export type UnfoldRefusal =
  "goneCondition" | "goneFunction" | "goneValue" | "unfitValue" | "tooDeep";

/** How many lists of `condition` stand one within another. */
function depthOf(condition: JoinedCondition): number {
  return "parts" in condition
    ? 1 + Math.max(0, ...condition.parts.map(depthOf))
    : 0;
}

/** The rules the function has in the place of its use by the rule `ruleId`, with the values of that use. */
function rulesOfUse(
  program: Program,
  ruleId: RuleId,
  functions: readonly ProgramFunction[] | undefined,
): ProgramRule[] {
  return expandedProgram(program, functions)
    .groups.flatMap((group) => group.rules)
    .filter(({ id }) => innerRuleOf(id)?.user === ruleId);
}

function requireUse(
  program: Program,
  ruleId: RuleId,
  functions: readonly ProgramFunction[] | undefined,
): { using: ProgramRule; use: FunctionUse; used: ProgramFunction } {
  const using = program.groups
    .flatMap((group) => group.rules)
    .find(({ id }) => id === ruleId);
  if (!using || !isFunctionUse(using.action))
    throw new Error(`unfoldUse: rule ${String(ruleId)} uses no function`);
  const use = using.action;
  return { using, use, used: requireFunction(functions, use.use, "unfoldUse") };
}

export function unfoldRefusal(
  program: Program,
  ruleId: RuleId,
  functions: readonly ProgramFunction[] | undefined,
): UnfoldRefusal | null {
  const { using, use, used } = requireUse(program, ruleId, functions);
  if (goneInCondition(using.condition).length > 0) return "goneCondition";
  if (used.rules.some((rule) => goneRuleReason(rule) !== null))
    return "goneFunction";
  if (Object.values(use.values ?? {}).some(isGonePart)) return "goneValue";
  if (unfitRules(used, use).length > 0) return "unfitValue";
  const tooDeep = rulesOfUse(program, ruleId, functions).some(
    ({ condition }) => depthOf(condition) > CONDITION_DEPTH_BOUND,
  );
  return tooDeep ? "tooDeep" : null;
}

/** `program` with plain rules under new numbers in the place of the use by the rule `ruleId`. */
function unfolded(
  program: Program,
  ruleId: RuleId,
  functions: readonly ProgramFunction[] | undefined,
): Program {
  const refusal = unfoldRefusal(program, ruleId, functions);
  if (refusal !== null)
    throw new Error(`unfoldUse: the use is refused as ${refusal}`);
  const plain = rulesOfUse(program, ruleId, functions).map((rule, index) => ({
    ...rule,
    id: program.nextRuleId + index,
  }));
  return {
    ...program,
    groups: program.groups.map((group) => ({
      ...group,
      rules: group.rules.flatMap((rule) =>
        rule.id === ruleId ? plain : [rule],
      ),
    })),
    nextRuleId: program.nextRuleId + plain.length,
  };
}

/** „Rozwiń na reguły” in a saved program. */
export function unfoldUse(
  state: GameState,
  programId: ProgramId,
  ruleId: RuleId,
): GameResult {
  const saved = requireSaved(state, programId, "unfoldUse");
  return withSavedProgram(
    state,
    saved,
    unfolded(saved.program, ruleId, state.functions),
  );
}

/** „Rozwiń na reguły” in the map run. */
export function unfoldUseInCopy(state: GameState, ruleId: RuleId): GameResult {
  const run = requireRun(state, "unfoldUseInCopy");
  const { copy } = run;
  const program = unfolded(copy.program, ruleId, copy.functions);
  return withCopyReplaced(state, run, { ...copy, program });
}

/** `edited` with `content`, checked; content that names no variables leaves those of the function. */
function edition(
  edited: ProgramFunction,
  content: FunctionContent,
  run: OutingRun | null,
): ProgramFunction {
  const {
    variables = edited.variables,
    nextVariableId = edited.nextVariableId,
  } = content;
  const whole = { ...content, variables, nextVariableId };
  return {
    ...edited,
    ...checkFunctionContent(whole, run, edited, edited.kind),
  };
}

/**
 * Changes the rules and the variables of a function of the player's list. Every use of it gets exactly the
 * variables it has then (D-1204), a program whose rules differ with the values of its uses written in gets
 * a content revision one higher (D-442), and the counts beside a program after „Zakończ” are reconciled in
 * the same measure. A map run going on and an earning loop keep their copies.
 */
export function editFunction(
  state: GameState,
  functionId: FunctionId,
  content: FunctionContent,
): GameResult {
  const before = requireFunction(state.functions, functionId, "editFunction");
  const edited = edition(before, content, null);
  const functions = withFunction(state.functions, edited);
  const programs = withFunctionsChanged(state.programs, {
    before: state.functions,
    now: functions,
    discovered: { items: state.understanding.items },
  });
  const counted = programById(state.programs, state.countsProgram);
  const written = programById(programs, state.countsProgram);
  return {
    state: rejudgedFaults({
      ...state,
      functions,
      programs,
      ...(counted &&
        written && {
          ruleCounts: reconcileWritten(
            state.ruleCounts,
            { program: counted.program, functions: state.functions },
            { program: written.program, functions },
          ),
        }),
    }),
    events: [],
  };
}

/**
 * Changes the rules and the variables of a function in the map run alone, in every use of it there (D-164).
 * The progress of the map run goes only where a rule differs with the values of its use written in (D-131).
 */
export function editFunctionInCopy(
  state: GameState,
  functionId: FunctionId,
  content: FunctionContent,
): GameResult {
  const run = requireRun(state, "editFunctionInCopy");
  const { copy } = run;
  const before = requireFunction(
    copy.functions,
    functionId,
    "editFunctionInCopy",
  );
  const functions = withFunction(copy.functions, edition(before, content, run));
  const change: FunctionChange = {
    before: copy.functions,
    now: functions,
    discovered: { items: state.understanding.items, run },
  };
  const program = programBroughtTo(copy.program, change);
  return withCopyReplaced(state, run, { ...copy, program, functions });
}

/** Renames a function of the list to the name `programName` gives for `text` among the functions (D-169). */
export function renameFunction(
  state: GameState,
  functionId: FunctionId,
  text: string,
): GameResult {
  const named = requireFunction(state.functions, functionId, "renameFunction");
  const checked = programName(state.functions ?? [], text, functionId);
  if (!checked.ok)
    throw new Error(`renameFunction: the name is refused as ${checked.reason}`);
  const functions = withFunction(state.functions, {
    ...named,
    name: checked.name,
  });
  return { state: { ...state, functions }, events: [] };
}

/** A program that uses a function, with the places of the rules that use it. */
export type FunctionUser = {
  program: SavedProgram;
  places: { groupIndex: number; ruleIndex: number }[];
};

/** The programs of the list that use the function numbered `functionId`, in the order of the list. */
export function functionUsers(
  programs: readonly SavedProgram[],
  functionId: FunctionId,
): FunctionUser[] {
  return programs.flatMap((program) => {
    const places = program.program.groups.flatMap((group, groupIndex) =>
      group.rules.flatMap(({ action }, ruleIndex) =>
        isFunctionUse(action) && action.use === functionId
          ? [{ groupIndex, ruleIndex }]
          : [],
      ),
    );
    return places.length > 0 ? [{ program, places }] : [];
  });
}

/**
 * What holds a function back from being deleted (D-1144): programs, or an ended run alone, a map run or,
 * where `journey` is set, a journey.
 */
export type DeleteRefusal =
  { kind: "programs"; count: number } | { kind: "endedRun"; journey?: true };

/**
 * Why the function is not deleted. A map run or a journey going on counts as the program its copy belongs
 * to, a deleted one told by its name, once where that program of the list or the other of the two uses the
 * function too. The base of the copy holds it as well, since „Porzuć zmiany” gives the base back.
 */
export function deleteRefusal(
  state: GameState,
  functionId: FunctionId,
): DeleteRefusal | null {
  const usedBy = (program: Program) =>
    usedFunctions(program, state.functions).some(({ id }) => id === functionId);
  const users = new Set<ProgramId | string | null>(
    state.programs.filter(({ program }) => usedBy(program)).map(({ id }) => id),
  );
  const holding = [state.run, state.journey]
    .filter((run) => !!run)
    .filter(({ copy }) => usedBy(copy.program) || usedBy(copy.base));
  for (const run of holding)
    if (!mapRunEnded(run))
      users.add(run.copy.programId ?? run.copy.deletedName);
  if (users.size > 0) return { kind: "programs", count: users.size };
  const [ended] = holding;
  if (!ended) return null;
  return "world" in ended
    ? { kind: "endedRun", journey: true }
    : { kind: "endedRun" };
}

/**
 * Deletes a function nothing uses. A copy that holds it unused lets it go too, so that no change made to
 * it in the map run or the journey brings a deleted function back.
 */
export function deleteFunction(
  state: GameState,
  functionId: FunctionId,
): GameResult {
  requireFunction(state.functions, functionId, "deleteFunction");
  const refusal = deleteRefusal(state, functionId);
  if (refusal !== null)
    throw new Error(`deleteFunction: the act is refused as ${refusal.kind}`);
  const without = (functions: readonly ProgramFunction[] = []) =>
    functions.filter(({ id }) => id !== functionId);
  const letGo = <Run extends Pick<GameMapRun, "copy">>(run: Run): Run => {
    const { copy } = run;
    if (!functionById(copy.functions, functionId)) return run;
    return {
      ...run,
      copy: {
        ...copy,
        functions: without(copy.functions),
        baseFunctions: without(copy.baseFunctions),
      },
    };
  };
  const { run, journey } = state;
  return {
    state: {
      ...state,
      functions: without(state.functions),
      run: run && letGo(run),
      ...(journey && { journey: letGo(journey) }),
    },
    events: [],
  };
}
