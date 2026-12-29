/**
 * The entry of the screen Postać in the registry of screens (D-56, D-280): built on entering it and
 * taken down on leaving, built anew where the address names another character. A new screen copies
 * this entry. Nothing here runs when the module is imported.
 */
import { putOnPiece, takeOffPiece } from "../sim/gear.js";
import { stopLoop } from "../sim/loop.js";
import { pickCampProgram, pickProgram } from "../sim/programs.js";
import { buyBranch, takeBackBranch } from "../sim/branch-ranks.js";
import { createCharacterScreen } from "./character-screen.js";
import type { ScreenEntry } from "./screen-registry.js";
import type { StateStore } from "./state-store.js";

export type CharacterEntryOptions = {
  readonly store: Pick<
    StateStore,
    "get" | "moment" | "act" | "actWithoutCatchUp"
  > &
    Partial<Pick<StateStore, "hints">>;
};

/** Makes the entry of Postać. */
export function createCharacterEntry(
  options: CharacterEntryOptions,
): ScreenEntry {
  const { store } = options;
  return {
    kinds: ["character"],
    lives: "while-shown",
    key: (screen) =>
      screen.kind === "character" ? `${screen.characterId}` : "",
    build(_port, screen) {
      if (screen.kind !== "character")
        throw new Error("the entry of Postać is built for its own screen only");
      const { characterId } = screen;
      const props = () => ({
        state: store.get(),
        nowMs: store.moment(),
        characterId,
      });
      const character = createCharacterScreen({
        // A bought rank does not catch up time: the screen draws what the state holds (D-409).
        onBuy(branch) {
          store.actWithoutCatchUp((take) =>
            take(buyBranch(store.get(), characterId, branch)),
          );
        },
        // A take-back does not catch up time either (D-409); the game refuses it where it refuses a purchase.
        onTakeBack(branch) {
          store.actWithoutCatchUp((take) =>
            take(takeBackBranch(store.get(), characterId, branch)),
          );
        },
        onStop() {
          store.act((take) => take(stopLoop(store.get(), characterId)));
        },
        // A change of the gear depends on the time passed, since a death in it may settle the gear, so the
        // store counts the time first and the body reads the state after that (D-409).
        onPutOn(slot, item, chosen) {
          store.act((take) =>
            take(putOnPiece(store.get(), characterId, slot, item, chosen)),
          );
        },
        onTakeOff(slot) {
          store.act((take) =>
            take(takeOffPiece(store.get(), characterId, slot)),
          );
        },
        onPickProgram(programId) {
          store.act((take) =>
            take(pickProgram(store.get(), characterId, programId)),
          );
        },
        onPickCampProgram(programId) {
          store.act((take) =>
            take(pickCampProgram(store.get(), characterId, programId)),
          );
        },
        // The step „Wyposażenie” of the first visit picks the tab it lights up (D-522).
        ...(store.hints === undefined ? {} : { hints: store.hints }),
        props: props(),
      });
      return {
        element: character.element,
        drawResult: () => character.update(props()),
        drawReading: () => character.update(props()),
        dispose: () => character.dispose(),
      };
    },
  };
}
