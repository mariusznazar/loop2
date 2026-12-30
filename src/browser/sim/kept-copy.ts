import { savedAsNew, type FunctionList } from "./function-copy.js";
import {
  appendPrograms,
  copyDiffers,
  freeName,
  suggestedProgramName,
} from "./programs.js";
import { programById } from "./program-lookup.js";
import type { ProgramCopy, ProgramId, SavedProgram } from "./types.js";

/**
 * The list after a closed map run's copy was kept, and the name of the new program, if one was made. The
 * functions stand in it only where the copy brought new ones.
 */
export type KeptCopy = FunctionList & {
  programs: SavedProgram[];
  nextProgramId: ProgramId;
  /** The name of the new program, or null where the copy had no unsaved changes and none was made. */
  name: string | null;
};

/**
 * Keeps the unsaved changes of a closed map run's copy as a new program at the end of the list
 * (D-546): where the copy differs from its base or its program is gone (`copyDiffers`), it appends
 * the copy's content under the next number, at content revision 0, named „{name} (z wyprawy)”. The
 * name is that of the copy's program, else the name the program had when it was deleted, else the
 * name of a new program. A function changed in the map run is kept as a new one of `list`, the player's
 * functions (D-1145). Nothing else changes: the source program stays as it was.
 */
export function keepCopy(
  programs: readonly SavedProgram[],
  nextProgramId: ProgramId,
  copy: ProgramCopy,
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
    { name: `${base} (z wyprawy)`, program: made.program },
  ]);
  return {
    ...made.list,
    programs: appended.programs,
    nextProgramId: appended.nextProgramId,
    name: appended.programs.at(-1)?.name ?? null,
  };
}
