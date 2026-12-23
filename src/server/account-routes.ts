import express from "express";
import type { Request, RequestHandler, Response, Router } from "express";
import {
  composeConfirmationMessage,
  composePasswordResetMessage,
} from "./account-mail.js";
import type { AccountMessage, SendOutcome } from "./account-mail.js";
import {
  AccountPolicy,
  accountMessageLimits,
  checkLogin,
  checkNewPassword,
  checkRegistration,
  confirmationLinkLifetime,
  createLinkToken,
  isBrowserReport,
  isLinkToken,
  linkTokenDigest,
  normalizeEmail,
  passwordResetLinkLifetime,
} from "./account-policy.js";
import type { AccountRuntime } from "./configuration.js";
import type { Account, IssueOutcome, LinkPurpose } from "./database.js";
import { mayRestoreAndStartAnew } from "./previous-save-access.js";
import {
  hashPassword,
  PasswordCapacityError,
  verifyPassword,
} from "./passwords.js";
import {
  ReasonedFailure,
  writeBrowserFailure,
  writeEvent,
  writeFailure,
} from "./log-line.js";
import type { LineFields } from "./log-line.js";
import { mutationGuards } from "./transport.js";

export const sessionCookieName = "__Host-loop2.sid";

// One scope for issuing and clearing, so logout clears the cookie it issued.
export const sessionCookieScope = {
  path: "/",
  secure: true,
  httpOnly: true,
  sameSite: "strict",
} as const;

const paths = {
  accounts: "/api/accounts",
  session: "/api/session",
  account: "/api/account",
  logout: "/api/logout",
  emailConfirmation: "/api/email-confirmation",
  confirmationMessage: "/api/email-confirmation-message",
  passwordResetMessage: "/api/password-reset-message",
  passwordReset: "/api/password-reset",
  savedGame: "/api/saved-game",
  previousSavedGame: "/api/previous-saved-game",
  savedGameReset: "/api/saved-game-reset",
  browserFailure: "/api/browser-failure",
};

// The body limit of the thirteen small routes (the nine POST routes here and
// the four of the owner panel in owner-routes.ts) and of the save route, and the
// most the server stores of one player's game, all in bytes (D-104).
export const accountBodyLimit = 16 * 1024;
const savedGameLimit = 64 * 1024;

// The outcome of one link message, as the confirmation routes report it; the
// password reset's sending produces it too and ignores it.
type LinkMessageOutcome = "sent" | "limited" | "failed";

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
const emptyBodyOnly: RequestHandler = (request, response, next) => {
  if (Object.keys(request.body as object).length > 0) {
    invalidRequest(response);
    return;
  }
  next();
};

// The account of the stored session, or the answer that there is none, which
// is given here, so a caller that gets null has nothing left to answer.
function signedInAccount(
  runtime: AccountRuntime,
  request: Request,
  response: Response,
): Account | null {
  const account = sessionAccount(runtime, request);
  if (!account) unauthenticated(response);
  return account;
}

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

function limited(response: Response): void {
  refuse(
    response,
    429,
    "too-many-attempts",
    "Za dużo prób. Spróbuj ponownie za kilka minut.",
  );
}

function accountLimited(response: Response): void {
  refuse(
    response,
    429,
    "too-many-attempts",
    "Z tej sieci założono już kilka kont. Spróbuj ponownie za godzinę.",
  );
}

function invalidCredentials(response: Response): void {
  refuse(
    response,
    401,
    "invalid-credentials",
    "Nieprawidłowy adres e-mail lub hasło.",
  );
}

// Only after the password is checked: the block is no clue for an address alone.
function accountBlocked(response: Response): void {
  refuse(response, 403, "account-blocked", "To konto jest zablokowane.");
}

// One answer for every token that confirms nothing, so it tells nothing of
// why: malformed, unknown, used, expired, of another kind or of a blocked
// account (D-156, D-160).
function invalidLink(response: Response): void {
  refuse(response, 400, "invalid-link", "Odnośnik jest nieważny albo wygasł.");
}

// The account answer carries the privilege and nothing of the previous save, so
// it does not change as the slot does (D-400). It carries the role of an owner
// and no field of the role for a player (D-410).
function accountBody(account: Account) {
  return {
    id: account.id,
    email: account.email,
    emailConfirmed: account.emailConfirmed,
    previousSaveAllowed: account.previousSaveAllowed,
    ...(account.role === "owner" ? { role: account.role } : {}),
  };
}

// The sentences of the problems of an address and a password, which the
// registration and the password reset both answer with.
const registrationAndResetProblems = {
  "invalid-email": "Podaj adres e-mail w postaci nazwa@domena.",
  "invalid-password": "Hasło musi mieć od 12 do 128 znaków.",
  "password-mismatch": "Powtórzone hasło różni się od hasła.",
};

// The body holds exactly the named fields, each a string; nothing is coerced.
export function stringFields<Name extends string>(
  body: unknown,
  names: readonly Name[],
): Record<Name, string> | null {
  const record = body as Record<string, unknown>;
  const keys = Object.keys(record);
  if (
    keys.length !== names.length ||
    !names.every(
      (name) => Object.hasOwn(record, name) && typeof record[name] === "string",
    )
  )
    return null;
  return record as Record<Name, string>;
}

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

// Replaces this browser's session and stores it before the caller answers.
// On failure no session remains attached, so no cookie is issued. The session
// stands on the password hash named by the caller (the one a login checked the
// password against, the one a registration made), and the store keeps it
// for every write of that session object, so a password reset committed at any
// point leaves no session behind (D-435).
function establishSession(
  runtime: AccountRuntime,
  request: Request,
  accountId: string,
  passwordHash: string,
): Promise<boolean> {
  const place = "account-routes.establishSession";
  return new Promise((resolve) => {
    const abandon = (cause: unknown) => {
      writeFailure("session", place, cause, { accountId });
      request.session.destroy((destroyed: unknown) => {
        if (destroyed) writeFailure("session", place, destroyed, { accountId });
        resolve(false);
      });
    };
    request.session.regenerate((regenerated: unknown) => {
      if (regenerated) {
        abandon(regenerated);
        return;
      }
      request.session.accountId = accountId;
      runtime.store.expectPasswordHash(request.session, passwordHash);
      request.session.save((saved: unknown) => {
        if (saved) abandon(saved);
        else resolve(true);
      });
    });
  });
}

// Answers the refusal itself when the session cannot be stored.
async function signIn(
  runtime: AccountRuntime,
  request: Request,
  response: Response,
  account: Account,
  passwordHash: string,
): Promise<boolean> {
  if (await establishSession(runtime, request, account.id, passwordHash)) {
    writeEvent("signed-in", { accountId: account.id });
    return true;
  }
  refuse(
    response,
    503,
    "session-unavailable",
    "Nie udało się zalogować. Spróbuj zalogować się ponownie.",
  );
  return false;
}

// The mailer's answer, or "failed" once the deadline passes or if the mailer
// breaks its promise never to reject; a late answer is ignored.
function boundedSending(
  sending: Promise<SendOutcome>,
  deadline: number,
  fields: LineFields,
): Promise<SendOutcome> {
  const place = "account-routes.boundedSending";
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      writeFailure("mail", place, new ReasonedFailure("DEADLINE"), fields);
      resolve("failed");
    }, deadline);
    timer.unref();
    sending.then(
      (outcome) => {
        clearTimeout(timer);
        resolve(outcome === "sent" ? "sent" : "failed");
      },
      (error: unknown) => {
        clearTimeout(timer);
        writeFailure("mail", place, error, fields);
        resolve("failed");
      },
    );
  });
}

// What differs between the messages one link can come in: the purpose of the
// link, its lifetime, the fragment of its address and the function that
// composes the message (D-156, D-224, D-155, D-158, D-227).
interface LinkKind {
  readonly purpose: LinkPurpose;
  readonly lifetimeMs: number;
  readonly fragment: string;
  readonly compose: (address: string, link: string) => AccountMessage;
}

const linkKinds = {
  confirmation: {
    purpose: "email-confirmation",
    lifetimeMs: confirmationLinkLifetime,
    fragment: "confirm-email",
    compose: composeConfirmationMessage,
  },
  reset: {
    purpose: "password-reset",
    lifetimeMs: passwordResetLinkLifetime,
    fragment: "reset-password",
    compose: composePasswordResetMessage,
  },
} as const satisfies Record<string, LinkKind>;

// The send step of every route that sends a message. It records the link
// before the message is handed on, so the message counts against D-105
// whatever its sending does (D-161), and recording stops the account's earlier
// links of the kind (D-155). It never throws: "blocked" is a block committed
// after the caller read the account, which a route that answers on it answers
// itself.
async function sendLinkMessage(
  runtime: AccountRuntime,
  policy: AccountPolicy,
  account: Account,
  kind: keyof typeof linkKinds,
): Promise<LinkMessageOutcome | "blocked"> {
  const { purpose, lifetimeMs, fragment, compose }: LinkKind = linkKinds[kind];
  const place = "account-routes.sendLinkMessage";
  const fields = { accountId: account.id, linkPurpose: purpose };
  const token = createLinkToken();
  let issued: IssueOutcome;
  try {
    issued = runtime.database.issueLink(
      {
        accountId: account.id,
        purpose,
        tokenDigest: linkTokenDigest(token),
        lifetimeMs,
      },
      accountMessageLimits,
    );
  } catch (error) {
    // A message whose link has no row could never work, so none is sent.
    writeFailure("link-record", place, error, fields);
    return "failed";
  }
  if (issued !== "issued") return issued;
  writeEvent("link-issued", fields);
  const link = `${runtime.configuration.publicOrigin}/#${fragment}=${token}`;
  let sending: Promise<SendOutcome>;
  try {
    sending = runtime.mailer.send(compose(account.email, link), fields);
  } catch (error) {
    writeFailure("mail", place, error, fields);
    return "failed";
  }
  const outcome = await boundedSending(sending, policy.sendingDeadline, fields);
  if (outcome === "sent") writeEvent("message-sent", fields);
  return outcome;
}

// Runs after the request for a link was answered (D-222), with no
// request to fall back on: a throw here would end the process, so it never
// rejects. A message goes only to a confirmed address; whether it goes at all
// is shown to nobody, so the outcome is ignored. A blocked account reaches
// the recording, which answers "blocked" and records nothing, and a limit
// leaves no trace beyond the count (D-222).
async function sendResetMessage(
  runtime: AccountRuntime,
  policy: AccountPolicy,
  email: string,
): Promise<void> {
  try {
    const account = runtime.database.findAccountByEmail(email);
    if (!account?.emailConfirmed) return;
    await sendLinkMessage(runtime, policy, account, "reset");
  } catch (error) {
    writeFailure("reset-request", "account-routes.sendResetMessage", error);
  }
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

export function accountRoutes(
  runtime: AccountRuntime | null,
  policy: AccountPolicy = new AccountPolicy(),
): Router {
  const router = express.Router();

  router.all(Object.values(paths), accountPrelude(runtime));
  if (!runtime) return router;

  router.post(
    [
      paths.accounts,
      paths.session,
      paths.logout,
      paths.emailConfirmation,
      paths.confirmationMessage,
      paths.passwordResetMessage,
      paths.passwordReset,
      paths.savedGameReset,
      paths.browserFailure,
    ],
    ...mutationGuards(runtime.configuration.publicOrigin, accountBodyLimit),
  );
  router.put(
    paths.savedGame,
    ...mutationGuards(runtime.configuration.publicOrigin, savedGameLimit),
  );

  // The page reports a failure no code of the game handled (D-356). No session
  // is needed, because a failure can strike on the login card, and the body
  // never names an account: the line carries the `accountId` of the stored
  // session when there is one. The limit counts the reports whose bodies passed
  // their patterns, and the first refusal of an hour leaves one line of its own.
  router.post(paths.browserFailure, (request, response) => {
    const input = stringFields(request.body, [
      "kind",
      "code",
      "place",
    ] as const);
    if (!input || !isBrowserReport(input)) {
      invalidRequest(response);
      return;
    }
    const admission = policy.admitBrowserReport();
    if (admission !== "admitted") {
      if (admission === "refused-first")
        writeFailure(
          "browser",
          "account-routes.browserFailure",
          new ReasonedFailure("LIMITED"),
        );
      limited(response);
      return;
    }
    const accountId: unknown = request.session?.accountId;
    writeBrowserFailure(
      input,
      typeof accountId === "string" ? accountId : undefined,
    );
    response.status(204).end();
  });

  router.get(paths.account, (request, response) => {
    const account = signedInAccount(runtime, request, response);
    if (!account) return;
    response.json(accountBody(account));
  });

  // The stored text is the game's text as the server keeps it, embedded as it
  // is: the server reads nothing inside it (D-07).
  router.get(paths.savedGame, (request, response) => {
    const account = signedInAccount(runtime, request, response);
    if (!account) return;
    const saved = runtime.database.readSavedGame(account.id);
    response
      .type("json")
      .send(
        saved
          ? `{"save":{"version":${saved.version},"revision":${saved.revision},"game":${saved.game}}}`
          : '{"save":null}',
      );
  });

  // The checks come in this order: the guards, the fields, the session, the
  // size of the stored text, then one write that checks the block, the version
  // and the revision (D-104 for the guards, the fields and the size, D-435,
  // D-209 and D-210 for the write).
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
    if (Buffer.byteLength(game, "utf8") > savedGameLimit) {
      saveTooLarge(response);
      return;
    }
    const outcome = runtime.database.writeSavedGame(account.id, {
      version: fields.version,
      basedOn: fields.basedOn,
      game,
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
  // The stored text is embedded as it is, as GET /api/saved-game does (D-07).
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
          ? `{"previous":{"version":${previous.version},"game":${previous.game}}}`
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

  // The link alone authorizes confirming its own account (D-109): no session
  // is needed, and a session sent along neither helps nor is changed.
  router.post(paths.emailConfirmation, (request, response) => {
    const input = stringFields(request.body, ["token"] as const);
    if (!input) {
      invalidRequest(response);
      return;
    }
    const confirmed = isLinkToken(input.token)
      ? runtime.database.confirmEmailAddress(linkTokenDigest(input.token))
      : null;
    if (confirmed?.outcome !== "confirmed") {
      invalidLink(response);
      return;
    }
    writeEvent("email-confirmed", { accountId: confirmed.accountId });
    response.status(204).end();
  });

  // A session asks for a message only to its own account's address; the body
  // is an empty object, so no field may name an address or an account.
  router.post(
    paths.confirmationMessage,
    emptyBodyOnly,
    async (request, response) => {
      const account = signedInAccount(runtime, request, response);
      if (!account) return;
      if (account.emailConfirmed) {
        refuse(
          response,
          409,
          "email-already-confirmed",
          "Adres e-mail jest już potwierdzony.",
        );
        return;
      }
      // Above the limit of its client address the answer is the one of the
      // limits of D-105, with no work on the account (D-223).
      const address = response.locals.accountClientAddress as string;
      if (!policy.admitMessageRequest(address)) {
        response.json({ confirmationMessage: "limited" });
        return;
      }
      const outcome = await sendLinkMessage(
        runtime,
        policy,
        account,
        "confirmation",
      );
      // A block committed after the session was read: answered as every request
      // of a blocked account's deleted session is (D-137).
      if (outcome === "blocked") {
        unauthenticated(response);
        return;
      }
      response.json({ confirmationMessage: outcome });
    },
  );

  // No session is needed, and the address names only the account whose own
  // confirmed address a link may go to (D-109). The handler reads the request's
  // own text and answers, so the answer holds nothing of any account; the work
  // on an account starts in a later turn of the event loop (D-222).
  router.post(paths.passwordResetMessage, (request, response) => {
    const input = stringFields(request.body, ["email"] as const);
    if (!input) {
      invalidRequest(response);
      return;
    }
    const email = normalizeEmail(input.email);
    if (!email) {
      refuse(
        response,
        400,
        "invalid-email",
        registrationAndResetProblems["invalid-email"],
      );
      return;
    }
    // Above the limit of its client address the request gets the same answer
    // and nothing follows it (D-222, D-223).
    const address = response.locals.accountClientAddress as string;
    const admitted = policy.admitMessageRequest(address);
    response.status(204).end();
    if (!admitted) return;
    setImmediate(() => {
      void sendResetMessage(runtime, policy, email);
    });
  });

  // The link alone authorizes setting its own account's password (D-109): no
  // session is needed, and the route never touches the one a request brings
  // with it, so the reset's deletion of the account's sessions is the end of
  // that one too (D-226). The order is the point of this route: the fields,
  // the password rules, then the link read before any password work, so that a
  // bad password tells nothing of a token and a bad token never reaches the
  // password gate; then the hashing, then the one transaction that reads the
  // link again and sets the password, and only after the commit, in the same
  // turn, the clearing of the address's failed logins and the answer.
  router.post(paths.passwordReset, async (request, response) => {
    const input = stringFields(request.body, [
      "token",
      "password",
      "passwordConfirmation",
    ] as const);
    if (!input) {
      invalidRequest(response);
      return;
    }
    const checked = checkNewPassword(input);
    if (!checked.ok) {
      refuse(
        response,
        400,
        checked.problem,
        registrationAndResetProblems[checked.problem],
      );
      return;
    }
    if (!isLinkToken(input.token)) {
      invalidLink(response);
      return;
    }
    const tokenDigest = linkTokenDigest(input.token);
    if (!runtime.database.resetLinkWorks(tokenDigest)) {
      invalidLink(response);
      return;
    }
    let hash: string;
    try {
      hash = await hashPassword(checked.password);
    } catch (error) {
      if (error instanceof PasswordCapacityError) {
        limited(response);
        return;
      }
      throw error;
    }
    const outcome = runtime.database.resetPassword(tokenDigest, hash);
    if (outcome.outcome !== "reset") {
      invalidLink(response);
      return;
    }
    policy.clearEmailAttempts(outcome.email);
    writeEvent("password-set", { accountId: outcome.accountId });
    response.status(204).end();
  });

  router.post(paths.logout, emptyBodyOnly, (request, response) => {
    const account = signedInAccount(runtime, request, response);
    if (!account) return;
    const accountId = account.id;
    request.session.destroy((error: unknown) => {
      if (error) {
        writeFailure("logout", "account-routes.logout", error, { accountId });
        refuse(
          response,
          500,
          "logout-failed",
          "Nie udało się wylogować. Spróbuj ponownie.",
        );
        return;
      }
      response.clearCookie(sessionCookieName, sessionCookieScope);
      writeEvent("signed-out", { accountId });
      response.status(204).end();
    });
  });

  router.post(paths.accounts, async (request, response) => {
    const input = stringFields(request.body, [
      "email",
      "password",
      "passwordConfirmation",
    ] as const);
    if (!input) {
      invalidRequest(response);
      return;
    }
    const checked = checkRegistration(input);
    if (!checked.ok) {
      refuse(
        response,
        400,
        checked.problem,
        registrationAndResetProblems[checked.problem],
      );
      return;
    }
    const address = response.locals.accountClientAddress as string;
    const ticket = policy.admitRegistration(address);
    if (ticket === "accountLimit") {
      accountLimited(response);
      return;
    }
    if (!ticket) {
      limited(response);
      return;
    }
    let account: Account | null;
    try {
      if (runtime.database.findAccountByEmail(checked.email)) {
        account = null;
      } else {
        const hash = await hashPassword(checked.password);
        account = runtime.database.createAccount(checked.email, hash);
      }
    } catch (error) {
      ticket.release();
      if (error instanceof PasswordCapacityError) {
        limited(response);
        return;
      }
      throw error;
    }
    if (!account) {
      ticket.release();
      refuse(
        response,
        409,
        "account-exists",
        "Konto z tym adresem już istnieje.",
      );
      return;
    }
    ticket.created();
    writeEvent("account-created", { accountId: account.id });
    if (
      !(await signIn(runtime, request, response, account, account.passwordHash))
    )
      return;
    // The account exists and the player is signed in whatever the sending
    // does, so every outcome is a 201; a block committed meanwhile sent
    // nothing.
    const outcome = await sendLinkMessage(
      runtime,
      policy,
      account,
      "confirmation",
    );
    response.status(201).json({
      ...accountBody(account),
      confirmationMessage: outcome === "blocked" ? "failed" : outcome,
    });
  });

  router.post(paths.session, async (request, response) => {
    const input = stringFields(request.body, ["email", "password"] as const);
    if (!input) {
      invalidRequest(response);
      return;
    }
    const checked = checkLogin(input);
    if (!checked) {
      invalidCredentials(response);
      return;
    }
    const address = response.locals.accountClientAddress as string;
    const ticket = policy.admitLogin(checked.email, address);
    if (!ticket) {
      limited(response);
      return;
    }
    let account: Account | null;
    let verified: boolean;
    let checkedHash: string | undefined;
    try {
      account = runtime.database.findAccountByEmail(checked.email);
      checkedHash = account?.passwordHash;
      // An unknown address is checked against the startup hash through the same gate.
      verified = await verifyPassword(
        account?.passwordHash ?? runtime.dummyHash,
        checked.password,
      );
      // A block committed while the password was checked counts as a block.
      if (account && verified)
        account = runtime.database.findAccountById(account.id);
    } catch (error) {
      ticket.release();
      if (error instanceof PasswordCapacityError) {
        limited(response);
        return;
      }
      throw error;
    }
    if (!account || !verified) {
      ticket.fail();
      invalidCredentials(response);
      return;
    }
    // The password was replaced while it was checked: the old one proves
    // nothing now and the block is none of its business. It was right when
    // checked, so no wrong guess is counted, and it is no sign-in either.
    if (account.passwordHash !== checkedHash) {
      ticket.release();
      invalidCredentials(response);
      return;
    }
    // Neither a guess of credentials nor a sign-in: it adds no failure and
    // clears none.
    if (account.blocked) {
      ticket.release();
      accountBlocked(response);
      return;
    }
    ticket.succeed();
    if (await signIn(runtime, request, response, account, checkedHash))
      response.status(200).json(accountBody(account));
  });

  return router;
}
