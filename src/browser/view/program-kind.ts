/**
 * The kind of the program an editor shows, for the parts that word a rule or draw its picks: the
 * program panel gives it over its list and its editing, so no part between passes it on. A part drawn
 * outside a panel reads a map program. Nothing runs when the module is imported.
 */
import { createContext, useContext } from "react";
import type { ProgramKind } from "../sim/types.js";

export const ProgramKindContext = createContext<ProgramKind>("map");

/** The kind of the program the panel round the part shows. */
export function useProgramKind(): ProgramKind {
  return useContext(ProgramKindContext);
}
