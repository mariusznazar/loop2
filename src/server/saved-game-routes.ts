import express from "express";
import type { ErrorRequestHandler, Response, Router } from "express";
import type { AccountRuntime } from "./configuration.js";
import { writeEvent } from "./log-line.js";
import { mayRestoreAndStartAnew } from "./previous-save-access.js";
import {
  accountBodyLimit,
  accountPrelude,
  emptyBodyOnly,
  invalidRequest,
  refuse,
  signedInAccount,
  unauthenticated,
} from "./route-answers.js";
import { gameTextLimit, gameTextOf, storedTextOf } from "./saved-game-text.js";
import { mutationGuards } from "./transport.js";

// The routes of an account's saved game state and of its previous save.
const paths = {
  savedGame: "/api/saved-game",
  previousSavedGame: "/api/previous-saved-game",
  savedGameReset: "/api/saved-game-reset",
};

// The account lacks the previous-save privilege (D-400). The answer is the same
// whatever its previous save holds, so it tells nothing of the slot.
function previousSaveForbidden(response: Response): void {
  refuse(
    response,
    403,
    "previous-save-forbidden",
    "Konto nie ma uprawnienia do poprzedniego zapisu.",
  );
}

function saveTooLarge(response: Response): void {
  refuse(response, 413, "save-too-large", "Zapis gry jest za duży.");
}

// What the reading of a save's body refuses, answered with the save route's
// own codes: a body over the limit, so that the game does not send it again and
// again (D-208), and a gzip that is broken or cut short, which is the sender's
// fault and leaves no line of a failure.
const unreadableSave: ErrorRequestHandler = (
  error,
  _request,
  response,
  next,
) => {
  const { type, code } = error as { type?: unknown; code?: unknown };
  if (type === "entity.too.large") saveTooLarge(response);
  else if (code === "Z_DATA_ERROR" || code === "Z_BUF_ERROR")
    invalidRequest(response);
  else next(error);
};

// The body holds `version`, `basedOn` and `game`, each of the kind the save
// route accepts, and besides them at most `afterRefusedLoad` as a boolean
// (D-204); nothing is coerced and no field can name an account.
function saveFields(body: unknown): {
  version: number;
  basedOn: number;
  game: object;
  afterRefusedLoad: boolean;
} | null {
  const record = body as Record<string, unknown>;
  const { version, basedOn, game, afterRefusedLoad } = record;
  const marked = Object.hasOwn(record, "afterRefusedLoad");
  if (
    Object.keys(record).length !== (marked ? 4 : 3) ||
    (marked && typeof afterRefusedLoad !== "boolean") ||
    typeof version !== "number" ||
    !Number.isSafeInteger(version) ||
    version < 1 ||
    typeof basedOn !== "number" ||
    !Number.isSafeInteger(basedOn) ||
    basedOn < 0 ||
    typeof game !== "object" ||
    game === null ||
    Array.isArray(game)
  )
    return null;
  return {
    version,
    basedOn,
    game,
    afterRefusedLoad: afterRefusedLoad === true,
  };
}

export function savedGameRoutes(runtime: AccountRuntime | null): Router {
  const router = express.Router();

  router.all(Object.values(paths), accountPrelude(runtime));
  if (!runtime) return router;

  router.post(
    paths.savedGameReset,
    ...mutationGuards(runtime.configuration.publicOrigin, accountBodyLimit),
  );
  // The save's body is up to 512 KiB once unpacked, so a request with no valid
  // session is answered before any of it is read: a sender with no account
  // could otherwise make the server hold it by never ending the request.
  router.put(
    paths.savedGame,
    ...mutationGuards(runtime.configuration.publicOrigin, gameTextLimit, {
      gzip: true,
      beforeBody: (request, response, next) => {
        if (signedInAccount(runtime, request, response)) next();
      },
    }),
    unreadableSave,
  );

  // The game's text is embedded as it is, unpacked where it is kept packed:
  // the server reads nothing inside it (D-07).
  router.get(paths.savedGame, (request, response) => {
    const account = signedInAccount(runtime, request, response);
    if (!account) return;
    const saved = runtime.database.readSavedGame(account.id);
    response
      .type("json")
      .send(
        saved
          ? `{"save":{"version":${saved.version},"revision":${saved.revision},"game":${gameTextOf(saved.game)}}}`
          : '{"save":null}',
      );
  });

  // The checks come in this order: the guards of the headers, the session, the
  // body, the fields, the session as it stands once the body has come, the size
  // of the game's text and of its kept form, then one write that checks the
  // block, the version and the revision (D-104 for the guards, the fields and
  // the size, D-435, D-209 and D-210 for the write).
  router.put(paths.savedGame, (request, response) => {
    const fields = saveFields(request.body);
    if (!fields) {
      invalidRequest(response);
      return;
    }
    const account = signedInAccount(runtime, request, response);
    if (!account) return;
    // Serializing the parsed game, not the request's text, fixes what is stored
    // and measured: re-serializing can lengthen numbers (1e21 becomes 1e+21).
    let game: string;
    try {
      game = JSON.stringify(fields.game);
    } catch {
      // Nesting too deep to serialize is no game this server can keep.
      invalidRequest(response);
      return;
    }
    const kept = storedTextOf(game);
    if (kept === null) {
      saveTooLarge(response);
      return;
    }
    const outcome = runtime.database.writeSavedGame(account.id, {
      version: fields.version,
      basedOn: fields.basedOn,
      game: kept,
      afterRefusedLoad: fields.afterRefusedLoad,
    });
    switch (outcome.outcome) {
      case "saved":
        response.json({ revision: outcome.revision });
        return;
      case "blocked":
        unauthenticated(response);
        return;
      case "outdated":
        refuse(
          response,
          409,
          "save-outdated",
          "Zapis pochodzi ze starszej wersji gry.",
        );
        return;
      case "conflict":
        refuse(
          response,
          409,
          "save-conflict",
          "Zapis na serwerze jest nowszy niż ten, z którego wyszedł zapis.",
        );
        return;
    }
  });

  // The previous save of the session's account, for an account with the
  // privilege (D-544). The privilege is read at this request, after the session.
  // The game is given as GET /api/saved-game gives it (D-07).
  router.get(paths.previousSavedGame, (request, response) => {
    const account = signedInAccount(runtime, request, response);
    if (!account) return;
    if (!mayRestoreAndStartAnew(account.previousSaveAllowed)) {
      previousSaveForbidden(response);
      return;
    }
    const previous = runtime.database.readPreviousSavedGame(account.id);
    response
      .type("json")
      .send(
        previous
          ? `{"previous":{"version":${previous.version},"game":${gameTextOf(previous.game)}}}`
          : '{"previous":null}',
      );
  });

  // The reset (D-402) takes an empty object, so no field names an account. The
  // session names the account; the one write checks the block and the privilege
  // before it moves anything. Nothing to move answers 204 as a move does, and
  // only a move writes its business event.
  router.post(paths.savedGameReset, emptyBodyOnly, (request, response) => {
    const account = signedInAccount(runtime, request, response);
    if (!account) return;
    const outcome = runtime.database.resetSavedGame(account.id);
    switch (outcome.outcome) {
      case "moved":
        writeEvent("saved-game-reset", { accountId: account.id });
        response.status(204).end();
        return;
      case "nothing-to-move":
        response.status(204).end();
        return;
      case "blocked":
        unauthenticated(response);
        return;
      case "unprivileged":
        previousSaveForbidden(response);
        return;
    }
  });

  return router;
}
