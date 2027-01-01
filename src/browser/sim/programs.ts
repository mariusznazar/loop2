import { noFaults, rejudgedFaults } from "./fault-marks.js";
import {
  changedInCopy,
  discardedCopy,
  savedAsNew,
  savedIntoProgram,
  unchangedCopy,
  type FunctionList,
} from "./function-copy.js";
import {
  programBroughtTo,
  sameRules,
  sameUse,
  type FunctionChange,
  type WrittenProgram,
} from "./function-uses.js";
import type { GameResult } from "./game.js";
import { newCampProgram } from "./camp-programs.js";
import { CAMP_PROGRAM_NAME } from "./data/camp-programs.js";
import { checkProgram } from "./program-check.js";
import { expandedProgram, innerRuleOf } from "./program-functions.js";
import { numberedGroup } from "./numbered-group.js";
import type { GameEvent } from "./run.js";
import { withFedStreakZeroed } from "./fed.js";
import { nothingCounted } from "./made-here.js";
import { mapRunEnded } from "./run-end.js";
import { programById, sameData } from "./program-lookup.js";
import type {
  CharacterId,
  GameMapRun,
  GameState,
  Program,
  ProgramId,
  ProgramCopy,
  ProgramKind,
  ProgramNameCheck,
  SavedProgram,
} from "./types.js";

/**
 * The counts of the rules of `previous` carried over to the rules of `program`: counts follow rule
 * identity and canonical validated content, never group or position.
 */
export function reconcileCounts(
  counts: GameState["ruleCounts"],
  previous: Program,
  program: Program,
): GameState["ruleCounts"] {
  if (counts === null) return null;
  const before = new Map(
    previous.groups.flatMap((group) =>
      group.rules.map((rule) => [rule.id, rule] as const),
    ),
  );
  return Object.fromEntries(
    program.groups.flatMap((group) =>
      group.rules.map((rule) => {
        const old = before.get(rule.id);
        const unchanged =
          old &&
          JSON.stringify([old.condition, old.action]) ===
            JSON.stringify([rule.condition, rule.action]);
        return [rule.id, unchanged ? (counts[rule.id] ?? 0) : 0];
      }),
    ),
  );
}

/**
 * `reconcileCounts` for programs that may use functions, the counts standing beside each rule of a
 * function in each use of it and judged by that rule with the values of the use written in. A rule that now
 * uses another function starts all of them anew, also those of a rule the two functions share, and so does
 * one that hands a rule of its function another value (D-93).
 */
export function reconcileWritten(
  counts: GameState["ruleCounts"],
  before: WrittenProgram,
  after: WrittenProgram,
): GameState["ruleCounts"] {
  if (counts === null) return null;
  const ofSameUse = Object.entries(counts).filter(([id]) => {
    const inner = innerRuleOf(Number(id));
    return inner === null || sameUse(before, after, inner.user);
  });
  return reconcileCounts(
    Object.fromEntries(ofSameUse),
    expandedProgram(before.program, before.functions),
    expandedProgram(after.program, after.functions),
  );
}

/** The name of the program a new game holds. */
export const FIRST_PROGRAM_NAME = "Program";

/** The content of a new program: the empty rule group „Grupa 1” under „Zawsze” (D-91). */
export function emptyProgram(): Program {
  return {
    tripPlan: { take: [], bring: [] },
    groups: [numberedGroup(1)],
    nextGroupId: 2,
    nextRuleId: 1,
  };
}

/** The programs of one kind, in the order of the list. */
export function programsOfKind(
  programs: readonly SavedProgram[],
  kind: ProgramKind,
): SavedProgram[] {
  return programs.filter((saved) => saved.kind === kind);
}

/** The map program of the list numbered `id`, or undefined where none is or the number is a camp program's. */
export function mapProgramById(
  programs: readonly SavedProgram[],
  id: ProgramId | null | undefined,
): SavedProgram | undefined {
  return programById(programsOfKind(programs, "map"), id);
}

/**
 * The program suggested to a character with no map program assigned (D-170): the program
 * with which a character last entered a map while it is on the list, or else the first map program of
 * the list.
 */
export function teamProgram(state: GameState): SavedProgram {
  return (
    mapProgramById(state.programs, state.lastEnteredProgram) ??
    programsOfKind(state.programs, "map")[0]
  );
}

/**
 * The map program of a character, with which it enters a map when the send names none (D-170): the one
 * assigned to it while it is on the list, or else the suggested one.
 */
export function rowProgram(
  state: GameState,
  characterId: CharacterId,
): SavedProgram {
  return (
    mapProgramById(state.programs, state.mapPrograms[characterId]) ??
    teamProgram(state)
  );
}

/** The camp program assigned to a character, or undefined where it has none, such as after its deletion. */
export function campProgramOf(
  state: GameState,
  characterId: CharacterId,
): SavedProgram | undefined {
  return programById(
    programsOfKind(state.programs, "camp"),
    state.campPrograms[characterId],
  );
}

/**
 * Whether two contents differ in what a character does by a program: the rules with the values of the
 * uses written in, the rule groups in their order or the trip plan, compared as plain data, so the order
 * in which an object's keys were made counts for nothing. The identity counters of the program decide no
 * behaviour and are left out (D-442).
 */
function contentDiffers(
  before: WrittenProgram,
  after: WrittenProgram,
): boolean {
  return (
    !sameData(before.program.tripPlan, after.program.tripPlan) ||
    !sameRules(before, after)
  );
}

/** `saved` with the content `program`, its content revision one higher where the two differ (D-442). */
function rewrittenProgram(
  saved: SavedProgram,
  program: Program,
  { before, now }: FunctionChange,
): SavedProgram {
  const differs = contentDiffers(
    { program: saved.program, functions: before },
    { program, functions: now },
  );
  if (program === saved.program && !differs) return saved;
  const contentRevision = saved.contentRevision + (differs ? 1 : 0);
  return { ...saved, program, contentRevision };
}

/**
 * The list after the player's functions changed as `change` gives: each use has the variables its function
 * has now, and the content revision of each program rises by one where its rules, with the values of its
 * uses written in, differ from what they were (D-442).
 */
export function withFunctionsChanged(
  programs: readonly SavedProgram[],
  change: FunctionChange,
): SavedProgram[] {
  return programs.map((saved) =>
    rewrittenProgram(saved, programBroughtTo(saved.program, change), change),
  );
}

/**
 * `withFunctionsChanged` with the content of the program numbered `id` replaced by `program`, whose uses
 * have the variables of the functions as they are now. Where the same save changes no function and no
 * value, `change` may be left out, and the other programs stay.
 */
export function withProgramContent(
  programs: readonly SavedProgram[],
  id: ProgramId,
  program: Program,
  change: FunctionChange = {},
): SavedProgram[] {
  return programs.map((saved) =>
    rewrittenProgram(
      saved,
      saved.id === id ? program : programBroughtTo(saved.program, change),
      change,
    ),
  );
}

/**
 * The name a program takes from typed text (D-169): the text without white space at its start and
 * end. It is refused as `empty` where nothing is left, and as `taken` where the name of a program
 * other than `ownId` equals it regardless of letter case; a program's own name in another letter
 * case does not block its rename. The length is not limited. The functions of the player are named by
 * the same rules among themselves.
 */
export function programName(
  programs: readonly Pick<SavedProgram, "id" | "name">[],
  text: string,
  ownId?: ProgramId,
): ProgramNameCheck {
  const name = typeof text === "string" ? text.trim() : "";
  if (name === "") return { ok: false, reason: "empty" };
  const folded = name.toLowerCase();
  const taken = programs.some(
    (saved) => saved.id !== ownId && saved.name.toLowerCase() === folded,
  );
  return taken ? { ok: false, reason: "taken" } : { ok: true, name };
}

/**
 * The name of a new program, on a list where no program has it, letter case ignored: „Program n” for
 * the smallest free n from 2, and of a camp program „Obóz”, else „Obóz n” for the same n.
 */
export function suggestedProgramName(
  programs: readonly SavedProgram[],
  kind: ProgramKind = "map",
): string {
  const taken = new Set(programs.map((saved) => saved.name.toLowerCase()));
  const base = kind === "camp" ? CAMP_PROGRAM_NAME : FIRST_PROGRAM_NAME;
  if (kind === "camp" && !taken.has(base.toLowerCase())) return base;
  let n = 2;
  while (taken.has(`${base} ${n}`.toLowerCase())) n += 1;
  return `${base} ${n}`;
}

function requireProgram(
  state: GameState,
  programId: ProgramId,
  operation: string,
): SavedProgram {
  const saved = programById(state.programs, programId);
  if (!saved)
    throw new Error(
      `${operation}: no program ${String(programId)} on the list`,
    );
  return saved;
}

/** `requireProgram`, and throws on a program of the other kind too. */
function requireProgramOfKind(
  state: GameState,
  programId: ProgramId,
  kind: ProgramKind,
  operation: string,
): SavedProgram {
  const saved = requireProgram(state, programId, operation);
  if (saved.kind !== kind)
    throw new Error(
      `${operation}: program ${String(programId)} is no ${kind} program`,
    );
  return saved;
}

/**
 * Creates a program of `kind` with the suggested name and the next program number at the end of the
 * list: a map program with one empty rule group „Grupa 1” under „Zawsze”, a camp program with the
 * content `newCampProgram` gives. The caller finds its number as the last
 * program of the new list, or as the previous `nextProgramId`.
 */
export function createProgram(
  state: GameState,
  kind: ProgramKind = "map",
): GameResult {
  return {
    state: {
      ...state,
      programs: [
        ...state.programs,
        {
          id: state.nextProgramId,
          name: suggestedProgramName(state.programs, kind),
          kind,
          program:
            kind === "camp"
              ? newCampProgram(state.understanding)
              : emptyProgram(),
          contentRevision: 0,
        },
      ],
      nextProgramId: state.nextProgramId + 1,
    },
    events: [],
  };
}

/**
 * The name a program takes when it is copied (D-167) or appended to the list (D-169), and a rule group
 * when it is copied (D-987), on a list whose names, in lower case, are `taken`: its own name where none
 * of them is it, letter case ignored, else the name, a space and „(n)” for the smallest n from 2 that
 * makes it free (D-169).
 */
export function freeName(taken: ReadonlySet<string>, name: string): string {
  if (!taken.has(name.toLowerCase())) return name;
  let n = 2;
  while (taken.has(`${name} (${n})`.toLowerCase())) n += 1;
  return `${name} (${n})`;
}

/**
 * Appends map programs to the end of the list, in order, each with the next program number
 * (`nextProgramId` rises by their count, D-165). Each name is numbered against the list including
 * the programs appended before it (D-169). Nothing else of the state changes. Its caller is
 * `keepCopy` in `kept-copy.ts`, which appends the one program a closed map run's copy becomes.
 */
export function appendPrograms<
  State extends Pick<GameState, "programs" | "nextProgramId">,
>(state: State, read: readonly { name: string; program: Program }[]): State {
  const taken = new Set(
    state.programs.map((saved) => saved.name.toLowerCase()),
  );
  const appended: SavedProgram[] = [];
  let id = state.nextProgramId;
  for (const { name, program } of read) {
    const named = freeName(taken, name);
    taken.add(named.toLowerCase());
    appended.push({
      id,
      name: named,
      kind: "map",
      program,
      contentRevision: 0,
    });
    id += 1;
  }
  return {
    ...state,
    programs: [...state.programs, ...appended],
    nextProgramId: id,
  };
}

/**
 * „Kopiuj” (D-167): appends to the end of the list a new program holding the saved content of the
 * program numbered `programId` and its kind, with the next program number (D-165) and the content revision 0
 * (D-442), named as `freeName` gives it against the list (D-169), so the program it makes from „Las”
 * is „Las (2)” and the one it makes from „Las (2)” is „Las (2) (2)”. The two programs share no record that an
 * act on one changes. The caller finds the new program's number as the previous `nextProgramId`. Throws on
 * a program not on the list.
 */
export function copyProgram(
  state: GameState,
  programId: ProgramId,
): GameResult {
  const copied = requireProgram(state, programId, "copyProgram");
  const taken = new Set(
    state.programs.map((saved) => saved.name.toLowerCase()),
  );
  return {
    state: {
      ...state,
      programs: [
        ...state.programs,
        {
          id: state.nextProgramId,
          name: freeName(taken, copied.name),
          kind: copied.kind,
          program: copied.program,
          contentRevision: 0,
        },
      ],
      nextProgramId: state.nextProgramId + 1,
    },
    events: [],
  };
}

/**
 * Renames the program numbered `programId` to the name `programName` gives for `text`, keeping its
 * place; throws on a program not on the list and on a refused name.
 */
export function renameProgram(
  state: GameState,
  programId: ProgramId,
  text: string,
): GameResult {
  requireProgram(state, programId, "renameProgram");
  const checked = programName(state.programs, text, programId);
  if (!checked.ok)
    throw new Error(`renameProgram: the name is refused as ${checked.reason}`);
  return {
    state: {
      ...state,
      programs: state.programs.map((saved) =>
        saved.id === programId ? { ...saved, name: checked.name } : saved,
      ),
    },
    events: [],
  };
}

/** Whether `saved` is the only map program of the list, which cannot be deleted (D-167). */
export function isLastMapProgram(
  programs: readonly SavedProgram[],
  saved: SavedProgram,
): boolean {
  return saved.kind === "map" && programsOfKind(programs, "map").length === 1;
}

/**
 * Deletes the program numbered `programId`; throws on a program not on the list and on the last map
 * program; the last camp program goes as any other. Where the copy of the map run or of the journey
 * belongs to it, the copy's number becomes none and the copy keeps the name the program had; where the counts stand beside it after „Zakończ”, they are
 * cleared, and the entries of the faults with them. Records that name it find no program from then on.
 */
export function deleteProgram(
  state: GameState,
  programId: ProgramId,
): GameResult {
  const deleted = requireProgram(state, programId, "deleteProgram");
  if (isLastMapProgram(state.programs, deleted))
    throw new Error("deleteProgram: the last map program of the list stays");
  const { run, journey } = state;
  const orphaned = (copy: ProgramCopy): ProgramCopy =>
    copy.programId === programId
      ? { ...copy, programId: null, deletedName: deleted.name }
      : copy;
  const countsLoseProgram = state.countsProgram === programId;
  return {
    state: {
      ...state,
      programs: state.programs.filter((saved) => saved.id !== programId),
      run: run && { ...run, copy: orphaned(run.copy) },
      ...(journey && {
        journey: { ...journey, copy: orphaned(journey.copy) },
      }),
      ...(countsLoseProgram && {
        ruleCounts: null,
        countsProgram: null,
        ruleFaults: noFaults(),
      }),
    },
    events: [],
  };
}

/**
 * The state with the content of `edited`, a program of the list, replaced by `program`, already checked,
 * and the player's functions by those `list` gives. Where the counts stand beside that program after
 * „Zakończ”, they are reconciled with the new content.
 */
export function withSavedProgram(
  state: GameState,
  edited: SavedProgram,
  program: Program,
  list: FunctionList = {},
): GameResult {
  const next = { ...state, ...list };
  const change = { before: state.functions, now: next.functions };
  return {
    state: rejudgedFaults({
      ...next,
      programs: withProgramContent(state.programs, edited.id, program, change),
      ...(state.countsProgram === edited.id && {
        ruleCounts: reconcileWritten(
          state.ruleCounts,
          { program: edited.program, functions: state.functions },
          { program, functions: next.functions },
        ),
      }),
    }),
    events: [],
  };
}

/**
 * Replaces the content of the program numbered `programId`, checked against the resources of every
 * map; throws on a program not on the list and on a program outside the closed lists of its kind. Where the
 * counts stand beside that program after „Zakończ”, they are reconciled with the new content. It
 * never changes the map run, its copy, its streak, its beaten attacks or its counts during one.
 */
export function editProgram(
  state: GameState,
  programId: ProgramId,
  program: Program,
): GameResult {
  const edited = requireProgram(state, programId, "editProgram");
  const checked = checkProgram(
    program,
    null,
    edited.program,
    edited.kind,
    state.functions,
  );
  return withSavedProgram(state, edited, checked);
}

function requireCharacter(
  state: GameState,
  characterId: CharacterId,
  operation: string,
): void {
  if (!state.team.characters.some((listed) => listed.id === characterId))
    throw new Error(
      `${operation}: no character ${String(characterId)} in the team`,
    );
}

/**
 * Assigns a map program to a character, on the screen Postać or in the card „Wyślij na wyprawę” of the
 * page of a map (D-170). A map run or an earning loop going on keeps its own copy. Throws on a character
 * not in the team, on a program not on the list and on a camp program.
 */
export function pickProgram(
  state: GameState,
  characterId: CharacterId,
  programId: ProgramId,
): GameResult {
  requireCharacter(state, characterId, "pickProgram");
  requireProgramOfKind(state, programId, "map", "pickProgram");
  return {
    state: {
      ...state,
      mapPrograms: { ...state.mapPrograms, [characterId]: programId },
    },
    events: [],
  };
}

/**
 * Assigns a camp program to a character, or none where `programId` is null (D-170). Throws on a
 * character not in the team, on a program not on the list and on a map program.
 */
export function pickCampProgram(
  state: GameState,
  characterId: CharacterId,
  programId: ProgramId | null,
): GameResult {
  requireCharacter(state, characterId, "pickCampProgram");
  const campPrograms = { ...state.campPrograms };
  if (programId === null) delete campPrograms[characterId];
  else {
    requireProgramOfKind(state, programId, "camp", "pickCampProgram");
    campPrograms[characterId] = programId;
  }
  return { state: { ...state, campPrograms }, events: [] };
}

/** The counts of a copy that has not yet fired: every rule of `program` at zero. */
export function zeroCounts(program: Program): GameState["ruleCounts"] {
  return Object.fromEntries(
    program.groups.flatMap((group) => group.rules.map((rule) => [rule.id, 0])),
  );
}

/**
 * The map run with the counts that a change or a switch of the program zeroes (D-131): the streak,
 * the beaten attacks, the pieces made and extracted on the map and the count of those fed. The run
 * given is not changed.
 */
function zeroedProgress<Run extends GameMapRun>(run: Run): Run {
  return {
    ...withFedStreakZeroed(nothingCounted(run)),
    streak: 0,
    defeatedAttacks: 0,
  };
}

/**
 * The event of the streak lost at a change or a switch of the program, where it stood above zero; a
 * journey, which no streak ends, tells of none.
 */
function streakLost(
  run: GameMapRun,
  cause: "programChanged" | "programSwitched",
): GameEvent[] {
  if (run.streak === 0 || "world" in run) return [];
  const { minute, streak } = run;
  return [{ kind: "streakLost", minute, streak, cause }];
}

/**
 * The state with the map run's copy replaced by `copy`, already checked: the counts are
 * reconciled with it and, where it differs from the copy before it — the rule groups, each whole
 * and in order with its identity, name, condition and rules, the rules of the functions they use with
 * the values of each use written in, and the identity counters of the program — the streak and the
 * beaten attacks of a map run not ended become 0, paused or not, nothing made there counts any more
 * and the count of the fed becomes 0 (`zeroedProgress`, D-131), and a streak that stood above zero is
 * reported as one event of its loss, at the map run's minute. A trip-plan-only change leaves that
 * progress and the counts.
 */
export function withCopyReplaced(
  state: GameState,
  run: GameMapRun,
  copy: ProgramCopy,
): GameResult {
  const counters = ({ program }: ProgramCopy) => [
    program.nextGroupId,
    program.nextRuleId,
  ];
  const ruleContentChanged =
    !sameData(counters(run.copy), counters(copy)) || !sameRules(run.copy, copy);
  const zeroed = !mapRunEnded(run) && ruleContentChanged;
  return {
    state: rejudgedFaults({
      ...state,
      ruleCounts: reconcileWritten(state.ruleCounts, run.copy, copy),
      run: {
        ...(zeroed ? zeroedProgress(run) : run),
        copy,
      },
    }),
    events: zeroed ? streakLost(run, "programChanged") : [],
  };
}

/**
 * The measure „the copy has unsaved changes” on a list and a copy, with no map run around them: the
 * copy differs from its base, compared as whole data (trip plan and identity counters included), a
 * function was made or had its rules or variables changed in it, or its program is gone from the list.
 */
export function copyDiffers(
  programs: readonly SavedProgram[],
  copy: ProgramCopy,
): boolean {
  return (
    !sameData(copy.program, copy.base) ||
    changedInCopy(copy).length > 0 ||
    programById(programs, copy.programId) === undefined
  );
}

/**
 * The measure „the copy has unsaved changes”: the map run's copy differs from its base, or its
 * program is gone from the list (`copyDiffers`). False without a map run.
 */
export function copyHasUnsavedChanges(state: GameState): boolean {
  const run = state.run;
  if (!run) return false;
  return copyDiffers(state.programs, run.copy);
}

/**
 * The measure „the copy's program has changes the copy lacks”: the copy's program is on the list
 * and its content differs from the copy's base, compared as `setProgram` compares programs. A value of a
 * variable that only one of the two versions of a function has is no such change: it came with a change of
 * the function, which `saveOutcome` tells. False without a map run and where the program is gone.
 */
export function programHasChangesCopyLacks(state: GameState): boolean {
  const run = state.run;
  if (!run) return false;
  const { programId, base, baseFunctions } = run.copy;
  const owner = programById(state.programs, programId);
  if (owner === undefined) return false;
  const toList = { before: baseFunctions, now: state.functions };
  const toBase = { before: state.functions, now: baseFunctions };
  // The base goes to the list and back, so that both sides hold the shared values alone.
  return !sameData(
    programBroughtTo(owner.program, toBase),
    programBroughtTo(programBroughtTo(base, toList), toBase),
  );
}

function requireMapRun(state: GameState, operation: string): GameMapRun {
  if (!state.run) throw new Error(`${operation}: there is no map run`);
  return state.run;
}

/**
 * Saves the map run's copy into its program: the program's content and the copy's base become the
 * copy, each use on the list with the variables its function has there, and the functions changed in the
 * map run that it still uses go to the player's list with it
 * (D-164). The copy, the streak, the beaten attacks and the counts stay, and nothing asks for
 * confirmation where the program has changes the copy lacks. Allowed also in a map run ended in
 * death or a completion. Throws without a map run, without unsaved changes and with the copy's
 * program gone.
 */
export function saveCopyIntoProgram(state: GameState): GameResult {
  const run = requireMapRun(state, "saveCopyIntoProgram");
  const owner = programById(state.programs, run.copy.programId);
  if (!owner)
    throw new Error("saveCopyIntoProgram: the copy's program is gone");
  if (!copyHasUnsavedChanges(state))
    throw new Error("saveCopyIntoProgram: the copy has no unsaved changes");
  const discovered = { items: state.understanding.items };
  const saved = savedIntoProgram(
    run.copy,
    state.functions,
    freeName,
    discovered,
  );
  return {
    state: {
      ...state,
      ...(saved.functions && { functions: saved.functions }),
      programs: withProgramContent(state.programs, owner.id, saved.program, {
        before: state.functions,
        now: saved.functions,
        discovered,
      }),
      run: { ...run, copy: saved.copy },
    },
    events: [],
  };
}

/**
 * Saves the map run's copy as a new program named by `programName` for `text`, at the end of the
 * list with the next program number and the copy's content; the functions changed in the map run become
 * new ones, which the new program and the copy use (D-1145). The copy takes the new program's number
 * and its base becomes the copy; the character's map program becomes the new program. The
 * copy's content, the streak, the beaten attacks and the counts stay, and this is no switch.
 * Allowed also in a map run ended in death or a completion and with the copy's program gone. Throws
 * without a map run, without unsaved changes and on a refused name.
 */
export function saveCopyAsNewProgram(
  state: GameState,
  text: string,
): GameResult {
  const run = requireMapRun(state, "saveCopyAsNewProgram");
  if (!copyHasUnsavedChanges(state))
    throw new Error("saveCopyAsNewProgram: the copy has no unsaved changes");
  const checked = programName(state.programs, text);
  if (!checked.ok)
    throw new Error(
      `saveCopyAsNewProgram: the name is refused as ${checked.reason}`,
    );
  const id = state.nextProgramId;
  const { program, copied, held, list } = savedAsNew(
    run.copy,
    state,
    freeName,
    { items: state.understanding.items },
  );
  return {
    state: {
      ...state,
      ...list,
      programs: [
        ...state.programs,
        {
          id,
          name: checked.name,
          kind: "map",
          program,
          contentRevision: 0,
        },
      ],
      nextProgramId: id + 1,
      mapPrograms: { ...state.mapPrograms, [run.character.id]: id },
      run: { ...run, copy: unchangedCopy(id, copied, held) },
    },
    events: [],
  };
}

/**
 * Discards the changes of the map run's copy: the copy becomes its base, the functions of the base
 * included, so that those made in the map run go, as an edit of the copy does — the counts are
 * reconciled and, where the copy changes in a map run not ended, the streak, the beaten attacks and
 * the count of the fed become 0 and nothing made there counts any more, a streak above zero being
 * reported as its loss. Allowed also in a map run ended in death or a completion. Throws without a
 * map run, without unsaved changes and with the copy's program gone.
 */
export function discardCopyChanges(state: GameState): GameResult {
  const run = requireMapRun(state, "discardCopyChanges");
  if (programById(state.programs, run.copy.programId) === undefined)
    throw new Error("discardCopyChanges: the copy's program is gone");
  if (!copyHasUnsavedChanges(state))
    throw new Error("discardCopyChanges: the copy has no unsaved changes");
  return withCopyReplaced(state, run, discardedCopy(run.copy));
}

/**
 * Switches the character of the map run to the program numbered `programId`: the map run gets a
 * fresh copy record of that program, the streak, the beaten attacks and the count of the fed become
 * 0, nothing made there counts any more (D-131), every count of the new copy's rules starts from
 * zero and the character's map program becomes it. The seed, the minute, the map, the body, the backpack
 * with its pieces, the action in progress and the pause, a pause at a discovery included, stay. The
 * entries of the faults of rules go, and a contradiction of the new copy begins one. A streak above zero is reported as its loss, at the map
 * run's minute. Throws without a map run, with a map run ended in death or
 * a completion, on a program not on the list, on a camp program and on the program the copy belongs to.
 */
export function switchProgram(
  state: GameState,
  programId: ProgramId,
): GameResult {
  const run = requireMapRun(state, "switchProgram");
  if (mapRunEnded(run)) throw new Error("switchProgram: the map run has ended");
  const chosen = requireProgramOfKind(state, programId, "map", "switchProgram");
  if (run.copy.programId === programId)
    throw new Error("switchProgram: the copy already belongs to that program");
  const { program } = chosen;
  const { functions } = state;
  return {
    state: rejudgedFaults({
      ...state,
      ruleCounts: zeroCounts(expandedProgram(program, functions)),
      ruleFaults: noFaults(),
      mapPrograms: { ...state.mapPrograms, [run.character.id]: chosen.id },
      run: {
        ...zeroedProgress(run),
        copy: unchangedCopy(chosen.id, program, functions),
      },
    }),
    events: streakLost(run, "programSwitched"),
  };
}
