// The uses of a function in the programs (D-1141): the values a new use begins with, a use brought to the
// variables its function has now, what a program means with its values written in, by which every change is
// judged (D-131, D-442), and the uses in which a thing does not fit a rule (D-1202).
import {
  filledRule,
  standsAtResource,
  thingsFitting,
  unfitRules,
} from "./function-variables.js";
import { allowedResources } from "./program-check.js";
import { expandedProgram, isFunctionUse } from "./program-functions.js";
import { sameData } from "./program-lookup.js";
import type {
  FunctionId,
  FunctionUse,
  FunctionVariable,
  OutingRun,
  Program,
  ProgramFunction,
  RuleGroup,
  RuleId,
  SavedProgram,
  VariableValue,
} from "./types.js";

/** What may stand in for an initial value that does not fit: the things discovered, and the map run. */
export type Discovered = {
  items: readonly string[];
  /** The run the use stands in; the map of a map run has to have a resource asked of it (D-990). */
  run?: OutingRun | null;
};

const NOTHING_DISCOVERED: Discovered = { items: [] };

/** A program as the player wrote it, with the functions its uses name. */
export type WrittenProgram = {
  program: Program;
  functions?: readonly ProgramFunction[];
};

/** The functions that the uses of a program are matched to, and those they are to match. */
export type FunctionChange = {
  before?: readonly ProgramFunction[];
  now?: readonly ProgramFunction[];
  /** Absent, an initial value stays also where it does not fit. */
  discovered?: Discovered;
};

/** Whether two variables are one: a value stays with it, whatever name either bears. */
export function sameVariable(
  one: FunctionVariable,
  other: FunctionVariable,
): boolean {
  return sameData({ ...one, name: "" }, { ...other, name: "" });
}

/**
 * The value a use of `used` begins with in `variable` (D-1201): the initial one, or, where that thing does
 * not fit the rules or is gone, the first fitting thing the player has discovered, if there is one.
 */
function firstValue(
  used: ProgramFunction,
  { id, kind, initial }: FunctionVariable,
  { items, run }: Discovered,
): VariableValue {
  if (kind === "number") return initial;
  const fitting = thingsFitting(used, id);
  if (fitting.some((thing) => thing === initial)) return initial;
  const resources = run ? allowedResources(run) : null;
  const found = fitting.find(
    (thing) =>
      items.includes(thing) &&
      (resources === null ||
        resources.has(thing) ||
        !standsAtResource(used.rules, id, thing)),
  );
  return found ?? initial;
}

function useOf(
  { id, variables }: ProgramFunction,
  valueOf: (variable: FunctionVariable) => VariableValue,
): FunctionUse {
  if (variables === undefined) return { use: id };
  return {
    use: id,
    values: Object.fromEntries(
      variables.map((variable) => [variable.id, valueOf(variable)]),
    ),
  };
}

/** A new use of `used`, with the value of each of its variables (D-1201). */
export function newUse(
  used: ProgramFunction,
  discovered: Discovered,
): FunctionUse {
  return useOf(used, (variable) => firstValue(used, variable, discovered));
}

/**
 * `use`, matched to the function `before`, with exactly the variables of `now`: a value stays where both
 * have the variable, and every other variable begins as in a new use (D-1204).
 */
function useBroughtTo(
  use: FunctionUse,
  before: ProgramFunction,
  now: ProgramFunction,
  discovered: Discovered,
): FunctionUse {
  return useOf(now, (variable) => {
    const value = use.values?.[variable.id];
    const stays = before.variables?.some((each) =>
      sameVariable(each, variable),
    );
    return stays && value !== undefined
      ? value
      : firstValue(now, variable, discovered);
  });
}

function functionOf(
  functions: readonly ProgramFunction[] | undefined,
  id: FunctionId,
): ProgramFunction | undefined {
  return functions?.find((each) => each.id === id);
}

/**
 * `program` with each use brought from the functions `before` to those of `now`; the very object where no
 * use changes. A use of a function that either lacks stays as it is.
 */
export function programBroughtTo(
  program: Program,
  { before, now, discovered = NOTHING_DISCOVERED }: FunctionChange,
): Program {
  let changed = false;
  const groups = program.groups.map((group) => ({
    ...group,
    rules: group.rules.map((rule) => {
      const { action } = rule;
      if (!isFunctionUse(action)) return rule;
      const [held, used] = [before, now].map((functions) =>
        functionOf(functions, action.use),
      );
      if (!held || !used || held === used) return rule;
      const brought = useBroughtTo(action, held, used, discovered);
      if (sameData(brought, action)) return rule;
      changed = true;
      return { ...rule, action: brought };
    }),
  }));
  return changed ? { ...program, groups } : program;
}

/** The rule groups as they stand, a use without its values, which say nothing by themselves. */
function withoutValues(groups: readonly RuleGroup[]): RuleGroup[] {
  return groups.map((group) => ({
    ...group,
    rules: group.rules.map((rule) =>
      isFunctionUse(rule.action)
        ? { ...rule, action: { use: rule.action.use } }
        : rule,
    ),
  }));
}

/**
 * Whether two programs have the same rule groups and rules once the values of their uses are written in,
 * so that the one does what the other does (D-131, D-442). The trip plan is no part of it.
 */
export function sameRules(
  before: WrittenProgram,
  after: WrittenProgram,
): boolean {
  const meaning = ({ program, functions }: WrittenProgram) => [
    withoutValues(program.groups),
    expandedProgram(program, functions).groups,
  ];
  return sameData(meaning(before), meaning(after));
}

/** The use at the rule `user` with its function; undefined where that rule is none. */
function useAt({ program, functions }: WrittenProgram, user: RuleId) {
  const action = program.groups
    .flatMap((group) => group.rules)
    .find(({ id }) => id === user)?.action;
  if (action === undefined || !isFunctionUse(action)) return undefined;
  const used = functionOf(functions, action.use);
  return used && { use: action, used };
}

/**
 * Whether the rule `user` uses the same function with no value changed that a rule of the function reads:
 * the counts of the whole use start anew otherwise (D-93). A change of the function itself is no such
 * change, so the values are compared in the rules the function had before.
 */
export function sameUse(
  before: WrittenProgram,
  after: WrittenProgram,
  user: RuleId,
): boolean {
  const [old, now] = [useAt(before, user), useAt(after, user)];
  if (!old || !now || old.use.use !== now.use.use) return false;
  const { used } = old;
  const written = (use: FunctionUse) =>
    used.rules.map((rule) => filledRule(rule, used, use));
  return sameData(
    written(old.use),
    written(useBroughtTo(now.use, now.used, used, NOTHING_DISCOVERED)),
  );
}

/** A use in which a rule of the function does not work, since a thing does not fit it (D-1202). */
export type UnfitUse = {
  program: SavedProgram;
  /** The place of the rule that uses the function. */
  groupIndex: number;
  ruleIndex: number;
  /** The number of the rule in the function, from 1. */
  ruleNumber: number;
  reason: string;
};

/**
 * What a thing that does not fit stops in the uses of `used` in `programs` (D-1148), from the top; nothing
 * is said of the map or of the character. `used` is the version the uses are matched to.
 */
export function unfitUses(
  programs: readonly SavedProgram[],
  used: ProgramFunction,
): UnfitUse[] {
  return programs.flatMap((program) =>
    program.program.groups.flatMap(({ rules }, groupIndex) =>
      rules.flatMap(({ action }, ruleIndex) =>
        isFunctionUse(action) && action.use === used.id
          ? unfitRules(used, action).map(({ ruleId, reason }) => ({
              program,
              groupIndex,
              ruleIndex,
              ruleNumber: used.rules.findIndex(({ id }) => id === ruleId) + 1,
              reason,
            }))
          : [],
      ),
    ),
  );
}
