import { savedAsNew, type FunctionList } from "./function-copy.js";
import {
  appendPrograms,
  copyDiffers,
  freeName,
  suggestedProgramName,
} from "./programs.js";
import { programById } from "./program-lookup.js";
import type { ProgramCopy, ProgramId, SavedProgram } from "./types.js";

/** What follows the name of the program a kept copy becomes, by the outing it was the copy of (D-169). */
export const KEPT_FROM = {
  run: "(z wyprawy)",
  journey: "(z podróży)",
} as const;

export type KeptFrom = keyof typeof KEPT_FROM;

/**
 * The list after the copy of a closed map run or journey was kept, and the name of the new program, if one was made. The
 * functions stand in it only where the copy brought new ones.
 */
export type KeptCopy = FunctionList & {
  programs: SavedProgram[];
  nextProgramId: ProgramId;
  /** The name of the new program, or null where the copy had no unsaved changes and none was made. */
  name: string | null;
};

/**
 * Keeps the unsaved changes of the copy of a closed map run or journey as a new program at the end of the list
 * (D-546): where the copy differs from its base or its program is gone (`copyDiffers`), it appends
 * the copy's content under the next number, at content revision 0, named as `KEPT_FROM` gives for `from`. The
 * name is that of the copy's program, else the name the program had when it was deleted, else the
 * name of a new program. A function changed in the copy is kept as a new one of `list`, the player's
 * functions (D-1145). Nothing else changes: the source program stays as it was.
 */
export function keepCopy(
  programs: readonly SavedProgram[],
  nextProgramId: ProgramId,
  copy: ProgramCopy,
  from: KeptFrom,
  list: FunctionList = {},
): KeptCopy {
  if (!copyDiffers(programs, copy))
    return { programs: [...programs], nextProgramId, name: null };
  const base =
    programById(programs, copy.programId)?.name ??
    copy.deletedName ??
    suggestedProgramName(programs);
  const made = savedAsNew(copy, list, freeName);
  const appended = appendPrograms({ programs: [...programs], nextProgramId }, [
    { name: `${base} ${KEPT_FROM[from]}`, program: made.program },
  ]);
  return {
    ...made.list,
    programs: appended.programs,
    nextProgramId: appended.nextProgramId,
    name: appended.programs.at(-1)?.name ?? null,
  };
}
