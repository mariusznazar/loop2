/**
 * The acts of the program panels, that of Programy, that of Przejście and that of a journey (D-166,
 * D-342): what each panel asks for goes to the simulation through the store, which reads the clock first,
 * so that the act runs under the program it ran under. Programy and Przejście share one object of them,
 * and the panel of a journey has one whose acts on the copy go to the journey (D-164), each
 * with the page's setting of the switch „Objaśnienia” of the editing of a rule (D-486). An act on the copy says what it was,
 * for the chronicle. Nothing here runs when the module is imported.
 */
import {
  editFunction,
  editFunctionInCopy,
  makeFunction,
  makeFunctionInCopy,
  unfoldUse,
  unfoldUseInCopy,
} from "../sim/function-acts.js";
import { setProgram } from "../sim/game.js";
import {
  createProgram,
  deleteProgram,
  discardCopyChanges,
  editProgram,
  renameProgram,
  saveCopyAsNewProgram,
  saveCopyIntoProgram,
  switchProgram,
} from "../sim/programs.js";
import type { DescriptionsSetting } from "./descriptions-setting.js";
import type { ProgramPanelControls } from "./program-panel.js";
import type { StateStore } from "./state-store.js";

/**
 * The acts of the program panels, made over the store of the game, with the page's setting of the
 * switch „Objaśnienia”, which the game always gives, so that no caller leaves the editing without it (D-486).
 * `copies` is the store of the run whose copy the panel shows; left out, that of the map run.
 */
export function createProgramPanelActs(
  store: Pick<StateStore, "act" | "get" | "hints">,
  descriptions: DescriptionsSetting,
  copies: Pick<StateStore, "act" | "get"> = store,
): ProgramPanelControls {
  return {
    descriptions,
    // The editing of a rule tells the tracker which action the player picks (D-482).
    hints: store.hints,
    // `move` is the hint of the editor's move sites; it goes to the chronicle and never into the
    // simulation (D-342).
    editCopy(program, move) {
      copies.act((take) => {
        const state = copies.get();
        if (state.run)
          take(setProgram(state, program), {
            kind: "edit",
            move: move ?? null,
          });
      });
    },
    editProgram(programId, program) {
      store.act((take) => take(editProgram(store.get(), programId, program)));
    },
    editFunctionInCopy(functionId, content, move) {
      copies.act((take) =>
        take(editFunctionInCopy(copies.get(), functionId, content), {
          kind: "edit",
          move: move ?? null,
        }),
      );
    },
    editFunction(functionId, content) {
      store.act((take) => take(editFunction(store.get(), functionId, content)));
    },
    makeFunctionInCopy(groupId, chosen) {
      copies.act((take) =>
        take(makeFunctionInCopy(copies.get(), groupId, chosen), {
          kind: "edit",
          move: null,
        }),
      );
    },
    makeFunction(programId, groupId, chosen) {
      store.act((take) =>
        take(makeFunction(store.get(), programId, groupId, chosen)),
      );
    },
    unfoldUseInCopy(ruleId) {
      copies.act((take) =>
        take(unfoldUseInCopy(copies.get(), ruleId), {
          kind: "edit",
          move: null,
        }),
      );
    },
    unfoldUse(programId, ruleId) {
      store.act((take) => take(unfoldUse(store.get(), programId, ruleId)));
    },
    createProgram() {
      store.act((take) => take(createProgram(store.get())));
    },
    renameProgram(programId, name) {
      store.act((take) => take(renameProgram(store.get(), programId, name)));
    },
    deleteProgram(programId) {
      store.act((take) => take(deleteProgram(store.get(), programId)));
    },
    saveCopy() {
      copies.act((take) =>
        take(saveCopyIntoProgram(copies.get()), { kind: "save" }),
      );
    },
    saveCopyAsNew(name) {
      copies.act((take) =>
        take(saveCopyAsNewProgram(copies.get(), name), { kind: "saveAsNew" }),
      );
    },
    discardCopy() {
      copies.act((take) =>
        take(discardCopyChanges(copies.get()), { kind: "discard" }),
      );
    },
    switchProgram(programId) {
      copies.act((take) =>
        take(switchProgram(copies.get(), programId), { kind: "switch" }),
      );
    },
  };
}
