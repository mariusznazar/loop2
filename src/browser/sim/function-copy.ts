// The functions in the copy of a map run (D-164): what enters it from the player's list, what was changed
// in it, and what a discard, a save into the program and a save as a new program make of that. What needs
// the list of programs' names takes the choice of a free name as a parameter, since `programs.ts` calls
// this file.
import { functionsOfCopy, isFunctionUse } from "./program-functions.js";
import { sameData } from "./program-lookup.js";
import type {
  FunctionId,
  GameState,
  Program,
  ProgramCopy,
  ProgramFunction,
  ProgramId,
  SavedProgram,
} from "./types.js";

/** The player's functions with the number the next one takes, both absent before the first one. */
export type FunctionList = Pick<GameState, "functions" | "nextFunctionId">;

/** The name of a function whose own, or whose group's, holds nothing to read. */
export const UNNAMED_FUNCTION = "Funkcja";

/** The name a new thing takes where the names of `taken`, in lower case, are borne already. */
export type FreeName = (taken: ReadonlySet<string>, name: string) => string;

/** The names of `functions` as `FreeName` compares them. */
export function takenNames(
  functions: readonly ProgramFunction[] = [],
): Set<string> {
  return new Set(functions.map(({ name }) => name.toLowerCase()));
}

export function functionById(
  functions: readonly ProgramFunction[] | undefined,
  id: FunctionId,
): ProgramFunction | undefined {
  return functions?.find((each) => each.id === id);
}

/** Those of `functions` that `program` uses, in their order. */
export function usedFunctions(
  program: Program,
  functions: readonly ProgramFunction[] | undefined,
): ProgramFunction[] {
  return functionsOfCopy(program, functions).functions ?? [];
}

/** The copy of a program just taken or saved, with nothing changed in it. */
export function unchangedCopy(
  programId: ProgramId | null,
  program: Program,
  functions: readonly ProgramFunction[] | undefined,
): ProgramCopy {
  return {
    program,
    programId,
    deletedName: null,
    base: program,
    ...functionsOfCopy(program, functions),
  };
}

/** The functions made in the map run and those whose rules differ there from the base of the copy. */
export function changedInCopy(copy: ProgramCopy): ProgramFunction[] {
  return (copy.functions ?? []).filter((held) => {
    const before = functionById(copy.baseFunctions, held.id);
    return before === undefined || !sameData(held.rules, before.rules);
  });
}

/**
 * The functions a rule of the copy may use: those it holds, and those of the player's list as they are
 * saved now. One the copy holds unchanged and no longer uses is read from the list again, since a use
 * added anew enters at the version saved by then (D-164); one its base uses stays as the base has it.
 */
export function usableInCopy(
  copy: ProgramCopy,
  listed: readonly ProgramFunction[] | undefined,
): ProgramFunction[] {
  const held = copy.functions ?? [];
  const kept = new Set([
    ...usedFunctions(copy.program, held),
    ...usedFunctions(copy.base, held),
    ...changedInCopy(copy),
  ]);
  const own = held.filter((each) => kept.has(each));
  const others = (listed ?? []).filter(
    ({ id, kind }) => kind === "map" && functionById(own, id) === undefined,
  );
  return [...own, ...others];
}

/**
 * The copy with its program replaced by `program`; a function of `usable` it uses and the copy does not
 * hold enters the copy and its base, so that the pick alone is no change of that function.
 */
export function copyWithProgram(
  copy: ProgramCopy,
  program: Program,
  usable: readonly ProgramFunction[],
): ProgramCopy {
  const held = new Set(copy.functions);
  const picked = usedFunctions(program, usable).filter(
    (each) => !held.has(each),
  );
  if (picked.length === 0) return { ...copy, program };
  const withPicked = (functions: readonly ProgramFunction[] = []) => [
    ...functions.filter(({ id }) => functionById(picked, id) === undefined),
    ...picked,
  ];
  return {
    ...copy,
    program,
    functions: withPicked(copy.functions),
    baseFunctions: withPicked(copy.baseFunctions),
  };
}

/** The copy with `program`, which uses the function `made` in the map run: its base has none such. */
export function copyWithFunctionMade(
  copy: ProgramCopy,
  program: Program,
  made: ProgramFunction,
): ProgramCopy {
  return {
    ...copy,
    program,
    functions: [...(copy.functions ?? []), made],
    baseFunctions: copy.baseFunctions ?? [],
  };
}

/** The copy as „Porzuć zmiany” leaves it: its base, without the functions made in the map run. */
export function discardedCopy(copy: ProgramCopy): ProgramCopy {
  return unchangedCopy(copy.programId, copy.base, copy.baseFunctions);
}

/** What „Zapisz w programie” makes of the functions. */
export type SavedFunctions = {
  copy: ProgramCopy;
  /** The player's functions after the save; absent where there are still none. */
  functions: ProgramFunction[] | undefined;
  /** The functions of the list whose rules the save changes. */
  rewritten: ProgramFunction[];
};

/**
 * The functions after a save of the copy into its program (D-164): only those the map run changed and
 * the program still uses are written, by their rules alone, so that a name given on the list meanwhile
 * stays. The others the copy holds stay in its version, which the next „Porzuć zmiany” goes back to.
 */
export function savedIntoProgram(
  copy: ProgramCopy,
  listed: readonly ProgramFunction[] | undefined,
  freeName: FreeName,
): SavedFunctions {
  const functions = [...(listed ?? [])];
  const rewritten: ProgramFunction[] = [];
  const changed = new Set(changedInCopy(copy));
  const held = usedFunctions(copy.program, copy.functions).map((each) => {
    if (!changed.has(each)) return each;
    const at = functions.findIndex(({ id }) => id === each.id);
    if (at < 0) {
      const name = freeName(takenNames(functions), each.name);
      const added = { ...each, name };
      functions.push(added);
      return added;
    }
    if (!sameData(functions[at].rules, each.rules)) {
      functions[at] = {
        ...functions[at],
        rules: each.rules,
        nextRuleId: Math.max(functions[at].nextRuleId, each.nextRuleId),
      };
      rewritten.push(functions[at]);
    }
    return each;
  });
  return {
    copy: unchangedCopy(copy.programId, copy.program, held),
    functions: listed || functions.length > 0 ? functions : undefined,
    rewritten,
  };
}

/** What a save of a copy as a new program makes: the program, its functions and the player's list. */
export type NewProgramFunctions = {
  program: Program;
  /** The functions the new program uses, in the version of the copy. */
  held: ProgramFunction[];
  /** The fields of the list that change; none where no function is new. */
  list: FunctionList;
};

/** `program` with each use of a function renumbered as `numbers` gives. */
function withUsesRenumbered(
  program: Program,
  numbers: ReadonlyMap<FunctionId, FunctionId>,
): Program {
  return {
    ...program,
    groups: program.groups.map((group) => ({
      ...group,
      rules: group.rules.map((rule) =>
        isFunctionUse(rule.action)
          ? {
              ...rule,
              action: {
                ...rule.action,
                use: numbers.get(rule.action.use) ?? rule.action.use,
              },
            }
          : rule,
      ),
    })),
  };
}

/**
 * The functions of a copy saved as a new program (D-1145): each the map run changed, and each the list no
 * longer holds, becomes a new function with a number of its own, so that no old program changes; the
 * others stay shared.
 */
export function savedAsNew(
  copy: ProgramCopy,
  { functions: listed = [], nextFunctionId = 1 }: FunctionList,
  freeName: FreeName,
): NewProgramFunctions {
  const used = usedFunctions(copy.program, copy.functions);
  const changed = new Set(changedInCopy(copy));
  const functions = [...listed];
  const numbers = new Map<FunctionId, FunctionId>();
  let next = nextFunctionId;
  const held = used.map((each) => {
    const saved = functionById(listed, each.id);
    if (saved && !changed.has(each)) return each;
    const name = freeName(takenNames(functions), saved?.name ?? each.name);
    const added = { ...each, id: next, name };
    numbers.set(each.id, next);
    next += 1;
    functions.push(added);
    return added;
  });
  if (numbers.size === 0) return { program: copy.program, held, list: {} };
  return {
    program: withUsesRenumbered(copy.program, numbers),
    held,
    list: { functions, nextFunctionId: next },
  };
}

/** What the player reads beside the save buttons of a map run (D-164, D-172). */
export type SaveOutcome = {
  /** The other programs of the list that „Zapisz w programie” changes with their functions. */
  changes: SavedProgram[];
  /** The functions changed or made in the map run that its program does not use, lost at a save. */
  lost: ProgramFunction[];
  /**
   * The functions of the program whose rules changed on the list since the copy took them, as the list
   * holds them, and whether „Zapisz w programie” replaces that change.
   */
  outside: { saved: ProgramFunction; replaced: boolean }[];
};

export function saveOutcome(
  copy: ProgramCopy,
  programs: readonly SavedProgram[],
  listed: readonly ProgramFunction[] | undefined,
): SaveOutcome {
  const { rewritten } = savedIntoProgram(copy, listed, (_, name) => name);
  const used = usedFunctions(copy.program, copy.functions);
  const changed = changedInCopy(copy);
  return {
    changes: programs.filter(
      ({ id, program }) =>
        id !== copy.programId && usedFunctions(program, rewritten).length > 0,
    ),
    lost: changed.filter((each) => !used.includes(each)),
    outside: used.flatMap((each) => {
      const saved = functionById(listed, each.id);
      const before = functionById(copy.baseFunctions, each.id);
      const lacked =
        saved &&
        before &&
        !sameData(saved.rules, before.rules) &&
        !sameData(saved.rules, each.rules);
      return lacked ? [{ saved, replaced: changed.includes(each) }] : [];
    }),
  };
}
