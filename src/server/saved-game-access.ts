import type { DatabaseSync } from "node:sqlite";
import { mayRestoreAndStartAnew } from "./previous-save-access.js";

// The saved game state of each account and its previous save: the part of the
// account database that changes with the game's saves. The connection, the
// schema of both tables and the transactions stay with the class that extends
// this one.

// A player's saved game state as the server holds it: the version of its
// shape and its revision, both from 1, and the game's text, which the server
// stores and returns without reading inside it (D-07).
export interface SavedGame {
  version: number;
  revision: number;
  game: string;
}

// A save names the version of its shape (D-210) and the revision it is based
// on, 0 when its browser saw no saved game state (D-209). The mark is absent
// where the caller sends none.
export interface SaveRequest {
  version: number;
  basedOn: number;
  game: string;
  // The mark (D-399, D-435) says this save replaces the stored game by another
  // game, so the stored one is kept as the previous save: the first save after
  // a refused load, a carrying, a rescue, a restore or a partial reset. The
  // name stays, since an open older tab sends it.
  afterRefusedLoad?: boolean;
}

export type SaveOutcome =
  | { outcome: "saved"; revision: number }
  | { outcome: "blocked" | "outdated" | "conflict" };

export type ResetSavedGameOutcome = {
  outcome: "moved" | "nothing-to-move" | "blocked" | "unprivileged";
};

export abstract class SavedGameAccess {
  protected abstract readonly connection: DatabaseSync;
  // One write transaction: it commits whole or rolls back whole.
  protected abstract transaction<Result>(work: () => Result): Result;

  readSavedGame(accountId: string): SavedGame | null {
    return this.readStoredGame("saved_games", accountId);
  }

  readPreviousSavedGame(accountId: string): SavedGame | null {
    return this.readStoredGame("previous_saves", accountId);
  }

  // Both tables hold the same fields, so one reader validates both (D-399).
  private readStoredGame(
    table: "saved_games" | "previous_saves",
    accountId: string,
  ): SavedGame | null {
    const row = this.connection
      .prepare(
        `SELECT version, revision, game FROM ${table} WHERE account_id = ?`,
      )
      .get(accountId);
    if (!row) return null;
    if (
      typeof row.version !== "number" ||
      !Number.isSafeInteger(row.version) ||
      typeof row.revision !== "number" ||
      !Number.isSafeInteger(row.revision) ||
      typeof row.game !== "string"
    ) {
      throw new Error("Invalid stored saved game");
    }
    return { version: row.version, revision: row.revision, game: row.game };
  }

  // The block, the stored version and the stored revision are read in the transaction that writes,
  // which holds the write lock from its start, so a block or another browser's save committed
  // through another connection either comes first and is seen here or waits until this save is
  // committed. The refusals come in the order of block, stored version greater than the save's
  // (D-210), stored revision other than its basis (D-209), no saved game state counting as revision
  // 0; each writes nothing. Blocking leaves the saved game state where it is.
  writeSavedGame(accountId: string, save: SaveRequest): SaveOutcome {
    if (
      !Number.isSafeInteger(save.version) ||
      save.version < 1 ||
      !Number.isSafeInteger(save.basedOn) ||
      save.basedOn < 0 ||
      typeof save.game !== "string" ||
      (save.afterRefusedLoad !== undefined &&
        typeof save.afterRefusedLoad !== "boolean")
    ) {
      throw new Error("Invalid saved game");
    }
    return this.transaction((): SaveOutcome => {
      const account = this.connection
        .prepare("SELECT blocked FROM accounts WHERE id = ?")
        .get(accountId);
      if (!account) throw new Error("Unknown account");
      if (account.blocked !== 0) return { outcome: "blocked" };
      const stored = this.readSavedGame(accountId);
      if (stored && stored.version > save.version)
        return { outcome: "outdated" };
      const storedRevision = stored?.revision ?? 0;
      if (storedRevision !== save.basedOn) return { outcome: "conflict" };
      // An accepted save of a higher version (D-210), or a save marked as
      // replacing the stored game by another game (D-399: the first save after a
      // refused load, a carrying, a restore or a partial reset), replaces the
      // stored one, which becomes the previous save first, in this same
      // transaction. The server reads nothing of the game (D-07).
      if (
        stored &&
        (stored.version < save.version || save.afterRefusedLoad === true)
      )
        this.movePreviousSave(accountId);
      const revision = storedRevision + 1;
      this.connection
        .prepare(
          `
      INSERT INTO saved_games (account_id, version, revision, game)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(account_id) DO UPDATE SET version = excluded.version,
        revision = excluded.revision, game = excluded.game
    `,
        )
        .run(accountId, save.version, revision, save.game);
      return { outcome: "saved", revision };
    });
  }

  // Copies the stored saved game state into the previous slot, replacing what
  // the slot held. It is SQL over the stored row, so the game's text is not
  // read here (D-07). Callers run it inside their transaction.
  private movePreviousSave(accountId: string): void {
    this.connection
      .prepare(
        `
      INSERT INTO previous_saves (account_id, version, revision, game)
      SELECT account_id, version, revision, game FROM saved_games
      WHERE account_id = ?
      ON CONFLICT(account_id) DO UPDATE SET version = excluded.version,
        revision = excluded.revision, game = excluded.game
    `,
      )
      .run(accountId);
  }

  // The reset (D-402) reads the block, then the privilege, then the current
  // save, in the transaction that moves the save: a block or a grant committed
  // through another connection is seen here or waits. It moves nothing for a
  // blocked account, an account without the privilege or one with no current
  // save, and each of those answers its own outcome.
  resetSavedGame(accountId: string): ResetSavedGameOutcome {
    return this.transaction((): ResetSavedGameOutcome => {
      const account = this.connection
        .prepare(
          "SELECT blocked, previous_save_allowed FROM accounts WHERE id = ?",
        )
        .get(accountId);
      if (!account) throw new Error("Unknown account");
      if (account.blocked !== 0) return { outcome: "blocked" };
      if (!mayRestoreAndStartAnew(account.previous_save_allowed === 1))
        return { outcome: "unprivileged" };
      if (this.readSavedGame(accountId) === null)
        return { outcome: "nothing-to-move" };
      this.movePreviousSave(accountId);
      this.connection
        .prepare("DELETE FROM saved_games WHERE account_id = ?")
        .run(accountId);
      return { outcome: "moved" };
    });
  }
}
