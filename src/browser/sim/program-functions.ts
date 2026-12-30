// The functions of the programs (D-1140) as the rules of the game read them. A program that uses
// functions is judged and carried out as the program with the rules of each function, filled with the
// values of the use, in the place of the rule that uses it (D-1141), so that no other file has to know
// what a use or a variable is. A screen that shows a use as one row reads it whole here.
import { filledRule } from "./function-variables.js";
import { holdsMisfit } from "./gone-parts.js";
import type { JoinedMark, ProgramJudgement, RuleJudgement } from "./program.js";
import type {
  FunctionId,
  FunctionUse,
  JoinedCondition,
  Program,
  ProgramCopy,
  ProgramFunction,
  ProgramRule,
  RuleAction,
  RuleId,
} from "./types.js";

/** Whether what stands as the action of a rule is a use of a function. */
export function isFunctionUse(action: RuleAction): action is FunctionUse {
  return "use" in action;
}

/**
 * The numbers of a using rule and of a rule of a function lie below it, so that the two compose into
 * one safe integer and are read back from it without a loss.
 */
export const COMPOSED_NUMBER_BOUND = 2 ** 26;

/** A rule of a function in one place of its use: the rule that uses it and its number in the function. */
export type InnerRule = { user: RuleId; inner: RuleId };

/**
 * The number of a rule of a function inside one use of it. It is negative, so it never meets the number
 * of a rule of the program, and two uses never share one.
 */
export function innerRuleId({ user, inner }: InnerRule): RuleId {
  return -(user * COMPOSED_NUMBER_BOUND + inner);
}

/** The two rules the number `id` was composed of; null for the number of a rule of the program. */
export function innerRuleOf(id: RuleId): InnerRule | null {
  if (id >= 0) return null;
  const inner = -id % COMPOSED_NUMBER_BOUND;
  return { user: (-id - inner) / COMPOSED_NUMBER_BOUND, inner };
}

function isAlways(condition: JoinedCondition): boolean {
  return "kind" in condition && condition.kind === "always";
}

/**
 * The condition of a rule of a function joined by „i” with that of the rule that uses the function
 * (D-1143): the parts of a list „wszystkie” join the one level, a list „którykolwiek” stays a bracket,
 * and „Zawsze” goes only where it is a whole condition.
 */
function joinedWithUse(
  using: JoinedCondition,
  own: JoinedCondition,
): JoinedCondition {
  if (isAlways(using)) return own;
  if (isAlways(own)) return using;
  const partsOf = (condition: JoinedCondition): JoinedCondition[] =>
    "parts" in condition && condition.connective === "all"
      ? condition.parts
      : [condition];
  return { connective: "all", parts: [...partsOf(using), ...partsOf(own)] };
}

/**
 * The mark beside the own condition of a rule of a function, read from `joined`, the mark the judging
 * gave its condition joined with that of the use (`joinedWithUse`), whose last parts are its own.
 */
export function ownMark(
  using: JoinedCondition,
  own: JoinedCondition,
  joined: JoinedMark,
): JoinedMark {
  if (isAlways(using)) return joined;
  if (isAlways(own)) return true;
  const { parts } = joined as Extract<JoinedMark, object>;
  return "parts" in own && own.connective === "all"
    ? { parts: parts.slice(-own.parts.length) }
    : parts[parts.length - 1];
}

/** The functions `program` uses, by their numbers. */
function usedIds(program: Program): Set<FunctionId> {
  return new Set(
    program.groups.flatMap((group) =>
      group.rules.flatMap(({ action }) =>
        isFunctionUse(action) ? [action.use] : [],
      ),
    ),
  );
}

type Expansion = {
  functions: readonly ProgramFunction[] | undefined;
  expanded: Program;
};

/**
 * The last expansion of each program: the game asks for it at every game minute, and what is found for
 * a program is kept by the program itself, so the same content has to come back as the same object.
 */
const expansions = new WeakMap<Program, Expansion>();

/**
 * `program` with the rules of each function in the place of the rule that uses it, each filled with the
 * values of that use (`filledRule`), under the condition of that rule joined with its own and with a
 * number of its own (`innerRuleId`). A program that uses no function comes back as the very object it
 * is. A use of a function that is not among `functions` stands for no rule, as an empty function does.
 */
export function expandedProgram(
  program: Program,
  functions: readonly ProgramFunction[] | undefined,
): Program {
  const last = expansions.get(program);
  if (last && last.functions === functions) return last.expanded;
  if (usedIds(program).size === 0) return program;
  const byId = new Map(functions?.map((each) => [each.id, each]));
  const rulesOf = (rule: ProgramRule): ProgramRule[] => {
    const { action } = rule;
    if (!isFunctionUse(action)) return [rule];
    const used = byId.get(action.use);
    if (used === undefined) return [];
    return used.rules.map((own) => {
      const filled = filledRule(own, used, action);
      return {
        id: innerRuleId({ user: rule.id, inner: own.id }),
        condition: joinedWithUse(rule.condition, filled.condition),
        action: filled.action,
      };
    });
  };
  const expanded = {
    ...program,
    groups: program.groups.map((group) => ({
      ...group,
      rules: group.rules.flatMap(rulesOf),
    })),
  };
  expansions.set(program, { functions, expanded });
  return expanded;
}

/**
 * The functions a copy of `program` takes with it from `functions` (D-164), for the copy and its base
 * alike; no field where the program uses none, so that such a copy keeps its shape.
 */
export function functionsOfCopy(
  program: Program,
  functions: readonly ProgramFunction[] | undefined,
): Pick<ProgramCopy, "functions" | "baseFunctions"> {
  const used = usedIds(program);
  const taken = (functions ?? []).filter(({ id }) => used.has(id));
  return taken.length === 0 ? {} : { functions: taken, baseFunctions: taken };
}

/** Whether a condition holds, read from the mark the judging gave it (D-300). */
function markHolds(condition: JoinedCondition, mark: JoinedMark): boolean {
  if (typeof mark === "boolean") return mark;
  // A mark of parts stands beside a list alone.
  const { connective, parts } = condition as Extract<
    JoinedCondition,
    { parts: unknown }
  >;
  const holds = (part: JoinedMark, at: number) => markHolds(parts[at], part);
  return connective === "all"
    ? mark.parts.every(holds)
    : mark.parts.some(holds);
}

/**
 * What the whole use of a function by rule `user` shows (D-1147), read from `judgement`, the judging of
 * every rule of `expanded`: `go` where a rule of the function can; else `blocked` with the reason of the
 * first from the top whose condition, joined with that of the use, holds; else `unmet`, where the
 * condition of the use does not hold, no rule of the function has a holding one or there is none. A
 * thing that does not fit a rule blocks that rule alone, so its reason may be missing here; the row
 * shows it always (D-310) and takes it from `unfitRules`.
 */
export function useJudgement(
  user: RuleId,
  expanded: Program,
  judgement: ProgramJudgement,
): RuleJudgement {
  const rules = expanded.groups
    .flatMap((group) => group.rules)
    .filter(({ id }) => innerRuleOf(id)?.user === user);
  if (rules.some(({ id }) => judgement.rules[id].bar === "go"))
    return { bar: "go", reason: null };
  const stuck = rules.find(
    ({ id, condition }) =>
      judgement.rules[id].bar === "blocked" &&
      markHolds(condition, judgement.marks.rules[id]),
  );
  return stuck ? judgement.rules[stuck.id] : { bar: "unmet", reason: null };
}

/** The starts counted for the whole use of a function by rule `user`: the sum over its rules. */
export function useCount(
  counts: Readonly<Record<RuleId, number>>,
  user: RuleId,
): number {
  return Object.entries(counts).reduce(
    (sum, [id, count]) =>
      innerRuleOf(Number(id))?.user === user ? sum + count : sum,
    0,
  );
}

/**
 * `expandedProgram` as a program of its own, such as an earning loop stores: each rule of a function
 * under a new number of the program's, so that no use and no composed number is left in it. A rule that
 * the thing of its use does not fit is left out: it never acts, and no stored program holds a misfit
 * part. A program that uses no function comes back as the very object it is.
 */
export function plainProgram(
  program: Program,
  functions: readonly ProgramFunction[] | undefined,
): Program {
  const expanded = expandedProgram(program, functions);
  if (expanded === program) return program;
  let { nextRuleId } = program;
  const numbered = (rule: ProgramRule): ProgramRule =>
    innerRuleOf(rule.id) === null ? rule : { ...rule, id: nextRuleId++ };
  const groups = expanded.groups.map((group) => ({
    ...group,
    rules: group.rules.filter((rule) => !holdsMisfit(rule)).map(numbered),
  }));
  return { ...expanded, groups, nextRuleId };
}
