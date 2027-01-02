// What the routes of the server share: the refusals they answer with, the
// account their session names and the guards that stand before every one.
import type { Request, RequestHandler, Response } from "express";
import type { AccountRuntime } from "./configuration.js";
import type { Account } from "./database.js";

// The body limit of the thirteen small routes (the eight POST routes of
// account-routes.ts, the reset route of saved-game-routes.ts and the four of
// the owner panel in owner-routes.ts), in bytes (D-104).
export const accountBodyLimit = 16 * 1024;

export function refuse(
  response: Response,
  status: number,
  code: string,
  message: string,
): void {
  response.status(status).json({ code, error: message });
}

// Only the stored session names the account; nothing the request supplies does.
// Blocking deletes an account's sessions; a session read just before the block
// committed still finds the account blocked here, and authorizes nothing.
export function sessionAccount(
  runtime: AccountRuntime,
  request: Request,
): Account | null {
  const accountId: unknown = request.session?.accountId;
  if (typeof accountId !== "string") return null;
  const account = runtime.database.findAccountById(accountId);
  return account && !account.blocked ? account : null;
}

export function unauthenticated(response: Response): void {
  refuse(
    response,
    401,
    "unauthenticated",
    "Sesja wygasła albo nie istnieje. Zaloguj się.",
  );
}

export function invalidRequest(response: Response): void {
  refuse(response, 400, "invalid-request", "Nieprawidłowe żądanie.");
}

// The routes that take an empty object, so no field may name an account, an
// address or a session. It stands before the session check, so a request with
// a field gets 400 whatever its session.
export const emptyBodyOnly: RequestHandler = (request, response, next) => {
  if (Object.keys(request.body as object).length > 0) {
    invalidRequest(response);
    return;
  }
  next();
};

// The account of the stored session, or the answer that there is none, which
// is given here, so a caller that gets null has nothing left to answer.
export function signedInAccount(
  runtime: AccountRuntime,
  request: Request,
  response: Response,
): Account | null {
  const account = sessionAccount(runtime, request);
  if (!account) unauthenticated(response);
  return account;
}

// What every route of the account server does first: nothing is cached, an
// unconfigured server is unavailable, and a request whose transport metadata
// the server refused is answered before any session is read (D-110).
export function accountPrelude(runtime: AccountRuntime | null): RequestHandler {
  return (_request, response, next) => {
    response.setHeader("Cache-Control", "no-store");
    if (!runtime) {
      response.status(503).json({ error: "Accounts unavailable" });
      return;
    }
    if (!response.locals.accountClientAddress) {
      response.status(403).json({ error: "Invalid request transport" });
      return;
    }
    next();
  };
}
