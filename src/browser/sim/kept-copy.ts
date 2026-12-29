import {
  appendPrograms,
  copyDiffers,
  suggestedProgramName,
} from "./programs.js";
import { programById } from "./program-lookup.js";
import type { ProgramCopy, ProgramId, SavedProgram } from "./types.js";

/** The list after a closed map run's copy was kept, and the name of the new program, if one was made. */
export type KeptCopy = {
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
 * name of a new program. Nothing else changes: the source program stays as it was.
 */
export function keepCopy(
  programs: readonly SavedProgram[],
  nextProgramId: ProgramId,
  copy: ProgramCopy,
): KeptCopy {
  if (!copyDiffers(programs, copy))
    return { programs: [...programs], nextProgramId, name: null };
  const base =
    programById(programs, copy.programId)?.name ??
    copy.deletedName ??
    suggestedProgramName(programs);
  const appended = appendPrograms({ programs: [...programs], nextProgramId }, [
    { name: `${base} (z wyprawy)`, program: copy.program },
  ]);
  return {
    programs: appended.programs,
    nextProgramId: appended.nextProgramId,
    name: appended.programs.at(-1)?.name ?? null,
  };
}
