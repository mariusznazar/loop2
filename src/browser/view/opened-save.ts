// The opening of a saved document (D-96, D-206, D-213): the game it gives and what the player is told
// about it. The strict load comes first, the reader carries what it refuses from version 24 up, and a
// document neither takes is discarded for a new game. An error of the code is an outcome of its own, so
// that a caller keeps the save, or the game it has, instead of putting a new game in its place. A plain
// function that draws nothing and writes nothing.
import { carriedSave } from "../sim/carried-save.js";
import { ownField } from "../sim/document-checks.js";
import { newGame } from "../sim/game.js";
import {
  loadSavedGame,
  SAVED_GAME_VERSION,
  type SavedGameRefusal,
} from "../sim/saved-game.js";
import type { GameState } from "../sim/types.js";
import { carriedNotice } from "./carried-notice.js";

/** The one-time sentences above a new game that replaces a discarded save (D-96). */
const OTHER_VERSION =
  "Zapis pochodził z innej wersji gry i nie dał się wczytać. Zaczynasz od nowa.";
const DAMAGED =
  "Zapis był uszkodzony i nie dał się wczytać. Zaczynasz od nowa.";

/** What a saved document gives. A carried and a discarded game take the moment they are made at. */
export type OpenedSave =
  | { readonly kind: "loaded"; readonly state: GameState }
  | {
      readonly kind: "carried";
      readonly state: GameState;
      /** The sentences of the notice above the game, in their order. */
      readonly sentences: readonly string[];
      /** Why the load refused a document of the current version, which was so rescued; else none. */
      readonly rescuedFrom: SavedGameRefusal | null;
    }
  | {
      readonly kind: "discarded";
      /** The new game in place of the save. */
      readonly state: GameState;
      readonly sentence: string;
    }
  | { readonly kind: "failed"; readonly error: unknown };

/**
 * The sentence of a discarded document: one of a version the game does not carry, or else one with no
 * version or no game it can read (D-96).
 */
function discardedSentence(document: unknown, tooOld: boolean): string {
  const version = ownField(document, "version");
  const newer =
    Number.isSafeInteger(version) && Number(version) > SAVED_GAME_VERSION;
  return tooOld || newer ? OTHER_VERSION : DAMAGED;
}

/** Opens a saved document at the real moment `nowMs`. The document is not changed. */
export function openedSave(document: unknown, nowMs: number): OpenedSave {
  try {
    const loaded = loadSavedGame(document);
    if (loaded.ok) return { kind: "loaded", state: loaded.state };
    const carried = carriedSave(document, nowMs);
    if (carried.kind !== "carried")
      return {
        kind: "discarded",
        state: newGame(nowMs),
        sentence: discardedSentence(document, carried.kind === "tooOld"),
      };
    return {
      kind: "carried",
      state: carried.state,
      sentences: carriedNotice(carried.report),
      rescuedFrom: carried.report.rescued ? loaded.reason : null,
    };
  } catch (error) {
    return { kind: "failed", error };
  }
}
