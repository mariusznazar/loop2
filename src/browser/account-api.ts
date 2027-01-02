// The browser's client of the account API: relative requests, a bounded wait, and one typed result
// for every outcome. It holds no identity, reads no cookie and touches no DOM or game state.

import { gzipSync } from "fflate";

import {
  hasExactKeys,
  isPlainObject,
  listWithoutHoles,
  ownData,
} from "./sim/document-checks.js";

/** The role of an account: only the exact word `owner` makes an owner (D-410). */
export type AccountRole = "player" | "owner";

/** The account the server names; the client keeps nothing else of a response. */
export interface Account {
  readonly id: string;
  readonly email: string;
  readonly emailConfirmed: boolean;
  /** Whether the account holds the previous-save privilege (D-400). */
  readonly previousSaveAllowed: boolean;
  /** The role of the account; an answer without `owner` in it is a player's (D-410). */
  readonly role: AccountRole;
}

/** One entry of the owner panel's list: the four fields the server sends and nothing more (D-411). */
export interface PanelAccount {
  readonly email: string;
  readonly role: AccountRole;
  readonly blocked: boolean;
  readonly previousSaveAllowed: boolean;
}

/** The words an operation of the owner panel answers with (D-137, D-400). */
export const panelOutcomes = [
  "blocked",
  "already-blocked",
  "unblocked",
  "not-blocked",
  "granted",
  "already-granted",
  "revoked",
  "not-granted",
] as const;

export type PanelOutcome = (typeof panelOutcomes)[number];

/** What the server reports of the confirmation message it was asked to send. */
export type ConfirmationMessage = "sent" | "limited" | "failed";

/** The account just created, with the outcome of its first confirmation message. */
export interface RegisteredAccount extends Account {
  readonly confirmationMessage: ConfirmationMessage;
}

/** The codes the account routes put on a refusal of their own. */
export const refusalCodes = [
  "invalid-request",
  "invalid-email",
  "invalid-password",
  "password-mismatch",
  "invalid-credentials",
  "account-blocked",
  "unauthenticated",
  "account-exists",
  "too-many-attempts",
  "session-unavailable",
  "logout-failed",
  "invalid-link",
  "email-already-confirmed",
  "save-conflict",
  "save-outdated",
  "save-too-large",
  "previous-save-forbidden",
  "owner-forbidden",
  "owner-not-blockable",
  "unknown-account",
] as const;

export type RefusalCode = (typeof refusalCodes)[number];

export type AccountFailure =
  /** The server answered with an error status. `code` is null for a refusal without a known code. */
  | {
      readonly kind: "refused";
      readonly status: number;
      readonly code: RefusalCode | null;
      readonly message: string;
    }
  /** No answer within the time limit, or the connection failed. */
  | {
      readonly kind: "unreachable";
      readonly reason: "timeout" | "network";
      readonly message: string;
    }
  /** The server answered, but not with the status and body the request's success has. */
  | {
      readonly kind: "unexpected";
      readonly status: number;
      readonly message: string;
    };

/** The server's answer that this browser has no valid session: the player is signed out. */
export function signedOut(failure: AccountFailure): boolean {
  return failure.kind === "refused" && failure.status === 401;
}

export type AccountResult<Value> =
  | { readonly ok: true; readonly value: Value }
  | { readonly ok: false; readonly failure: AccountFailure };

/** The saved game state the server holds, as it answered: the game is handed on unread. */
export interface SavedGame {
  readonly version: number;
  readonly revision: number;
  readonly game: object;
}

/** The previous save the server holds: the game is handed on unread. */
export interface PreviousSavedGame {
  readonly version: number;
  readonly game: object;
}

/** What the browser sends to replace the saved game state. */
export interface SavedGameSubmission {
  /** The version of the shape of `game`. */
  readonly version: number;
  /** The revision of the saved game state the browser last saw; 0 when it saw none. */
  readonly basedOn: number;
  readonly game: object;
  /** Marks the first save after a refused load; sent only when `true` (D-204, D-206). */
  readonly afterRefusedLoad?: boolean;
}

/** The outcome of one save; only `failed` carries the account client's failure. */
export type SaveOutcome =
  /** The server stored the save and gave it this revision. */
  | { readonly kind: "saved"; readonly revision: number }
  /** The server holds a revision other than the one the save was based on (409 `save-conflict`). */
  | { readonly kind: "conflict" }
  /** The server holds a save of a higher version (409 `save-outdated`). */
  | { readonly kind: "outdated" }
  /** The save is over the limit: refused by the server (413 `save-too-large`) or measured and never sent. */
  | { readonly kind: "too-large" }
  /** There is no valid session (401). */
  | { readonly kind: "signed-out" }
  /** Any other answer, a failed connection or no answer within the time limit. */
  | {
      readonly kind: "failed";
      readonly failure: AccountFailure;
      /** Present where a packed save was refused with 400 or 415 (D-207). */
      readonly packedRefusal?: PackedRefusal;
    };

/** A refusal of a packed save, which a server that takes no gzip gives. */
export interface PackedRefusal {
  readonly status: number;
  /** The same save fits in a plain body, which can be sent with `keepalive`. */
  readonly fitsPlain: boolean;
}

export interface AccountClient {
  /** POST /api/accounts: creates the account and signs this browser in. */
  register(
    email: string,
    password: string,
    passwordConfirmation: string,
  ): Promise<AccountResult<RegisteredAccount>>;
  /** POST /api/session */
  login(email: string, password: string): Promise<AccountResult<Account>>;
  /** GET /api/account */
  currentAccount(): Promise<AccountResult<Account>>;
  /** POST /api/logout */
  logout(): Promise<AccountResult<null>>;
  /** POST /api/email-confirmation: spends the link's token; needs no session. */
  confirmEmail(token: string): Promise<AccountResult<null>>;
  /** POST /api/email-confirmation-message: asks for a new link for the signed-in account. */
  sendConfirmationMessage(): Promise<AccountResult<ConfirmationMessage>>;
  /** POST /api/password-reset-message: asks for a link to set a new password; needs no session. */
  requestPasswordReset(email: string): Promise<AccountResult<null>>;
  /** POST /api/password-reset: spends the link's token to set a new password; needs no session. */
  setPassword(
    token: string,
    password: string,
    passwordConfirmation: string,
  ): Promise<AccountResult<null>>;
  /** GET /api/saved-game: the account's saved game state, or null when it has none. */
  loadSavedGame(): Promise<AccountResult<SavedGame | null>>;
  /** GET /api/previous-saved-game: the previous save, or null when the account has none. */
  loadPreviousSavedGame(): Promise<AccountResult<PreviousSavedGame | null>>;
  /** POST /api/saved-game-reset: moves the current save to the previous slot. */
  resetSavedGame(): Promise<AccountResult<null>>;
  /**
   * PUT /api/saved-game: replaces the saved game state, sent with `keepalive` and packed with
   * gzip, or as plain JSON where `plain` asks for it and the save fits in a plain body.
   */
  saveGame(
    submission: SavedGameSubmission,
    options?: { readonly plain?: boolean },
  ): Promise<SaveOutcome>;
  /** POST /api/browser-failure: reports one line of the browser's last-resort handling. */
  reportBrowserFailure(
    kind: string,
    code: string,
    place: string,
  ): Promise<AccountResult<null>>;
  /** GET /api/owner/accounts: every account, sorted by address, for the owner panel. */
  listAccounts(): Promise<AccountResult<readonly PanelAccount[]>>;
  /** POST /api/owner/block: blocks the account at the address (D-137). */
  blockAccount(email: string): Promise<AccountResult<PanelOutcome>>;
  /** POST /api/owner/unblock: unblocks the account at the address (D-137). */
  unblockAccount(email: string): Promise<AccountResult<PanelOutcome>>;
  /** POST /api/owner/grant-previous-save: grants the previous-save privilege (D-400). */
  grantPreviousSave(email: string): Promise<AccountResult<PanelOutcome>>;
  /** POST /api/owner/revoke-previous-save: revokes the previous-save privilege (D-400). */
  revokePreviousSave(email: string): Promise<AccountResult<PanelOutcome>>;
}

export interface AccountClientOptions {
  /** The longest wait for one request, answer body included. */
  readonly timeoutMs?: number;
}

export const defaultTimeoutMs = 15_000;

/** The most bytes of a save before it is packed: what the server takes once unpacked (D-104). */
export const maxSaveBodyBytes = 524_288;
/** The most bytes a save sends: the page's quota of `keepalive` bodies. */
export const maxSentSaveBytes = 65_536;

const tooManyAttempts = "Za dużo prób. Spróbuj ponownie za kilka minut.";
const unreachableMessage = "Brak połączenia z serwerem. Spróbuj ponownie.";
const serverErrorMessage =
  "Serwer nie mógł obsłużyć żądania. Spróbuj ponownie.";

interface Reply {
  readonly status: number;
  readonly text: string;
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return undefined;
  }
}

/** The value of an own key of a checked object; an inherited key gives undefined. */
function fieldOf(object: object, key: string): unknown {
  return ownData(object, key)?.value;
}

function isRefusalCode(value: unknown): value is RefusalCode {
  return refusalCodes.some((code) => code === value);
}

/** The server's own message is shown only with a known code; otherwise the status chooses. */
function refusal(reply: Reply): AccountFailure {
  const body = parseJson(reply.text);
  if (isPlainObject(body)) {
    const code = fieldOf(body, "code");
    const error = fieldOf(body, "error");
    if (isRefusalCode(code) && typeof error === "string" && error !== "") {
      return { kind: "refused", status: reply.status, code, message: error };
    }
  }
  return {
    kind: "refused",
    status: reply.status,
    code: null,
    message: reply.status === 429 ? tooManyAttempts : serverErrorMessage,
  };
}

function unexpected(reply: Reply): AccountFailure {
  return {
    kind: "unexpected",
    status: reply.status,
    message: serverErrorMessage,
  };
}

function objectOf(text: string): object | null {
  const body = parseJson(text);
  return isPlainObject(body) ? body : null;
}

function isConfirmationMessage(value: unknown): value is ConfirmationMessage {
  return value === "sent" || value === "limited" || value === "failed";
}

/** Only the exact word `owner` is an owner; any other value, or none, is a player (D-410). */
function roleOf(value: unknown): AccountRole {
  return value === "owner" ? "owner" : "player";
}

/** The fields of an account, copied; any other property is dropped. */
function accountOfBody(body: object): Account | null {
  const id = fieldOf(body, "id");
  const email = fieldOf(body, "email");
  const emailConfirmed = fieldOf(body, "emailConfirmed");
  const previousSaveAllowed = fieldOf(body, "previousSaveAllowed");
  if (typeof id !== "string" || id === "") return null;
  if (typeof email !== "string" || email === "") return null;
  if (typeof emailConfirmed !== "boolean") return null;
  if (typeof previousSaveAllowed !== "boolean") return null;
  const role = roleOf(fieldOf(body, "role"));
  return { id, email, emailConfirmed, previousSaveAllowed, role };
}

function isAccountRole(value: unknown): value is AccountRole {
  return value === "player" || value === "owner";
}

/** One entry of the list: exactly its four fields, each of its own kind (D-411). */
function panelAccountOf(value: unknown): PanelAccount | null {
  if (!isPlainObject(value)) return null;
  if (
    !hasExactKeys(value, ["email", "role", "blocked", "previousSaveAllowed"])
  ) {
    return null;
  }
  const email = fieldOf(value, "email");
  const role = fieldOf(value, "role");
  const blocked = fieldOf(value, "blocked");
  const previousSaveAllowed = fieldOf(value, "previousSaveAllowed");
  if (typeof email !== "string" || email === "") return null;
  if (!isAccountRole(role)) return null;
  if (typeof blocked !== "boolean") return null;
  if (typeof previousSaveAllowed !== "boolean") return null;
  return { email, role, blocked, previousSaveAllowed };
}

/** The `accounts` of the list answer: exactly that one field, each entry read by `panelAccountOf`. */
function panelAccountsOf(text: string): PanelAccount[] | null {
  const body = objectOf(text);
  if (body === null || !hasExactKeys(body, ["accounts"])) return null;
  const accounts = listWithoutHoles(fieldOf(body, "accounts"));
  if (accounts === undefined) return null;
  const list: PanelAccount[] = [];
  for (const entry of accounts) {
    const account = panelAccountOf(entry);
    if (account === null) return null;
    list.push(account);
  }
  return list;
}

function isPanelOutcome(value: unknown): value is PanelOutcome {
  return panelOutcomes.some((word) => word === value);
}

/** The `outcome` of an operation's answer: exactly that field, one of the eight words. */
function panelOutcomeOf(text: string): PanelOutcome | null {
  const body = objectOf(text);
  if (body === null || !hasExactKeys(body, ["outcome"])) return null;
  const outcome = fieldOf(body, "outcome");
  return isPanelOutcome(outcome) ? outcome : null;
}

function accountOf(text: string): Account | null {
  const body = objectOf(text);
  return body === null ? null : accountOfBody(body);
}

function registeredAccountOf(text: string): RegisteredAccount | null {
  const body = objectOf(text);
  if (body === null) return null;
  const account = accountOfBody(body);
  const confirmationMessage = fieldOf(body, "confirmationMessage");
  if (account === null || !isConfirmationMessage(confirmationMessage)) {
    return null;
  }
  return { ...account, confirmationMessage };
}

function messageOf(text: string): ConfirmationMessage | null {
  const body = objectOf(text);
  const confirmationMessage =
    body === null ? undefined : fieldOf(body, "confirmationMessage");
  return isConfirmationMessage(confirmationMessage)
    ? confirmationMessage
    : null;
}

async function exchange(
  path: string,
  method: "GET" | "POST" | "PUT",
  // Bytes are a body packed with gzip.
  body: string | Uint8Array<ArrayBuffer> | undefined,
  timeoutMs: number,
  keepalive = false,
): Promise<Reply | AccountFailure> {
  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);
  try {
    const headers: Record<string, string> = { Accept: "application/json" };
    if (body !== undefined) headers["Content-Type"] = "application/json";
    if (body instanceof Uint8Array) headers["Content-Encoding"] = "gzip";
    const response = await fetch(path, {
      method,
      headers,
      body,
      keepalive,
      credentials: "same-origin",
      cache: "no-store",
      redirect: "error",
      signal: controller.signal,
    });
    // The time limit covers reading the body, so a stalled answer ends here too.
    return { status: response.status, text: await response.text() };
  } catch {
    return {
      kind: "unreachable",
      reason: timedOut ? "timeout" : "network",
      message: unreachableMessage,
    };
  } finally {
    clearTimeout(timer);
  }
}

function isReply(outcome: Reply | AccountFailure): outcome is Reply {
  return "text" in outcome;
}

/** Success only for the request's own status and a body `read` accepts. */
async function request<Value>(
  path: string,
  method: "GET" | "POST",
  payload: unknown,
  successStatus: number,
  read: (text: string) => Value | null,
  timeoutMs: number,
): Promise<AccountResult<Value>> {
  const body = method === "POST" ? JSON.stringify(payload) : undefined;
  const outcome = await exchange(path, method, body, timeoutMs);
  if (!isReply(outcome)) return { ok: false, failure: outcome };
  if (outcome.status >= 400) return { ok: false, failure: refusal(outcome) };
  const value = outcome.status === successStatus ? read(outcome.text) : null;
  if (value === null) return { ok: false, failure: unexpected(outcome) };
  return { ok: true, value };
}

/** A success with no body: only the 204 status counts. */
async function noContentRequest(
  path: string,
  payload: unknown,
  timeoutMs: number,
): Promise<AccountResult<null>> {
  const outcome = await exchange(
    path,
    "POST",
    JSON.stringify(payload),
    timeoutMs,
  );
  if (!isReply(outcome)) return { ok: false, failure: outcome };
  if (outcome.status >= 400) return { ok: false, failure: refusal(outcome) };
  if (outcome.status !== 204)
    return { ok: false, failure: unexpected(outcome) };
  return { ok: true, value: null };
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}

/** The `save` of a load answer: null, or exactly a version, a revision and a game object. */
function savedGameOf(text: string): { readonly save: SavedGame | null } | null {
  const body = objectOf(text);
  if (body === null || !hasExactKeys(body, ["save"])) return null;
  const save = fieldOf(body, "save");
  if (save === null) return { save: null };
  if (!isPlainObject(save)) return null;
  if (!hasExactKeys(save, ["version", "revision", "game"])) return null;
  const version = fieldOf(save, "version");
  const revision = fieldOf(save, "revision");
  const game = fieldOf(save, "game");
  if (!isPositiveInteger(version) || !isPositiveInteger(revision)) return null;
  if (!isPlainObject(game)) return null;
  return { save: { version, revision, game } };
}

function revisionOf(text: string): number | null {
  const body = objectOf(text);
  if (body === null || !hasExactKeys(body, ["revision"])) return null;
  const revision = fieldOf(body, "revision");
  return isPositiveInteger(revision) ? revision : null;
}

async function loadSavedGame(
  timeoutMs: number,
): Promise<AccountResult<SavedGame | null>> {
  const outcome = await exchange(
    "/api/saved-game",
    "GET",
    undefined,
    timeoutMs,
  );
  if (!isReply(outcome)) return { ok: false, failure: outcome };
  if (outcome.status >= 400) return { ok: false, failure: refusal(outcome) };
  const loaded = outcome.status === 200 ? savedGameOf(outcome.text) : null;
  if (loaded === null) return { ok: false, failure: unexpected(outcome) };
  return { ok: true, value: loaded.save };
}

/** The `previous` of a previous-save answer: null, or exactly a version and a game object. */
function previousSavedGameOf(
  text: string,
): { readonly previous: PreviousSavedGame | null } | null {
  const body = objectOf(text);
  if (body === null || !hasExactKeys(body, ["previous"])) return null;
  const previous = fieldOf(body, "previous");
  if (previous === null) return { previous: null };
  if (!isPlainObject(previous)) return null;
  if (!hasExactKeys(previous, ["version", "game"])) return null;
  const version = fieldOf(previous, "version");
  const game = fieldOf(previous, "game");
  if (!isPositiveInteger(version) || !isPlainObject(game)) return null;
  return { previous: { version, game } };
}

async function loadPreviousSavedGame(
  timeoutMs: number,
): Promise<AccountResult<PreviousSavedGame | null>> {
  const outcome = await exchange(
    "/api/previous-saved-game",
    "GET",
    undefined,
    timeoutMs,
  );
  if (!isReply(outcome)) return { ok: false, failure: outcome };
  if (outcome.status >= 400) return { ok: false, failure: refusal(outcome) };
  const loaded =
    outcome.status === 200 ? previousSavedGameOf(outcome.text) : null;
  if (loaded === null) return { ok: false, failure: unexpected(outcome) };
  return { ok: true, value: loaded.previous };
}

function failed(failure: AccountFailure): SaveOutcome {
  return { kind: "failed", failure };
}

async function saveGame(
  submission: SavedGameSubmission,
  timeoutMs: number,
  plain: boolean,
): Promise<SaveOutcome> {
  const { version, basedOn, game, afterRefusedLoad } = submission;
  // The mark travels only where it is true; a missing field reads as false on the server (D-204).
  const fields =
    afterRefusedLoad === true
      ? { version, basedOn, game, afterRefusedLoad: true }
      : { version, basedOn, game };
  const text = JSON.stringify(fields);
  const bytes = new TextEncoder().encode(text);
  if (bytes.length > maxSaveBodyBytes) return { kind: "too-large" };
  const fitsPlain = bytes.length <= maxSentSaveBytes;
  // Packed in the step that sends it: a hidden page, which a closing tab is, waits for nothing.
  const body = plain && fitsPlain ? text : gzipSync(bytes);
  // The browser refuses a larger keepalive body, so the limit is measured before sending.
  if (typeof body !== "string" && body.length > maxSentSaveBytes) {
    return { kind: "too-large" };
  }
  const outcome = await exchange(
    "/api/saved-game",
    "PUT",
    body,
    timeoutMs,
    true,
  );
  if (!isReply(outcome)) return failed(outcome);
  if (outcome.status === 200) {
    const revision = revisionOf(outcome.text);
    return revision === null
      ? failed(unexpected(outcome))
      : { kind: "saved", revision };
  }
  if (outcome.status === 401) return { kind: "signed-out" };
  if (outcome.status < 400) return failed(unexpected(outcome));
  const refused = refusal(outcome);
  if (refused.kind === "refused") {
    if (refused.status === 409 && refused.code === "save-conflict") {
      return { kind: "conflict" };
    }
    if (refused.status === 409 && refused.code === "save-outdated") {
      return { kind: "outdated" };
    }
    if (refused.status === 413 && refused.code === "save-too-large") {
      return { kind: "too-large" };
    }
  }
  if (
    typeof body !== "string" &&
    (outcome.status === 400 || outcome.status === 415)
  ) {
    return {
      kind: "failed",
      failure: refused,
      packedRefusal: { status: outcome.status, fitsPlain },
    };
  }
  return failed(refused);
}

export function createAccountClient(
  options: AccountClientOptions = {},
): AccountClient {
  const timeoutMs = options.timeoutMs ?? defaultTimeoutMs;
  return {
    register: (email, password, passwordConfirmation) =>
      request(
        "/api/accounts",
        "POST",
        { email, password, passwordConfirmation },
        201,
        registeredAccountOf,
        timeoutMs,
      ),
    login: (email, password) =>
      request(
        "/api/session",
        "POST",
        { email, password },
        200,
        accountOf,
        timeoutMs,
      ),
    currentAccount: () =>
      request("/api/account", "GET", undefined, 200, accountOf, timeoutMs),
    logout: () => noContentRequest("/api/logout", {}, timeoutMs),
    confirmEmail: (token) =>
      noContentRequest("/api/email-confirmation", { token }, timeoutMs),
    sendConfirmationMessage: () =>
      request(
        "/api/email-confirmation-message",
        "POST",
        {},
        200,
        messageOf,
        timeoutMs,
      ),
    requestPasswordReset: (email) =>
      noContentRequest("/api/password-reset-message", { email }, timeoutMs),
    setPassword: (token, password, passwordConfirmation) =>
      noContentRequest(
        "/api/password-reset",
        { token, password, passwordConfirmation },
        timeoutMs,
      ),
    loadSavedGame: () => loadSavedGame(timeoutMs),
    loadPreviousSavedGame: () => loadPreviousSavedGame(timeoutMs),
    resetSavedGame: () =>
      noContentRequest("/api/saved-game-reset", {}, timeoutMs),
    saveGame: (submission, options) =>
      saveGame(submission, timeoutMs, options?.plain === true),
    reportBrowserFailure: (kind, code, place) =>
      noContentRequest(
        "/api/browser-failure",
        { kind, code, place },
        timeoutMs,
      ),
    listAccounts: () =>
      request(
        "/api/owner/accounts",
        "GET",
        undefined,
        200,
        panelAccountsOf,
        timeoutMs,
      ),
    blockAccount: (email) =>
      request(
        "/api/owner/block",
        "POST",
        { email },
        200,
        panelOutcomeOf,
        timeoutMs,
      ),
    unblockAccount: (email) =>
      request(
        "/api/owner/unblock",
        "POST",
        { email },
        200,
        panelOutcomeOf,
        timeoutMs,
      ),
    grantPreviousSave: (email) =>
      request(
        "/api/owner/grant-previous-save",
        "POST",
        { email },
        200,
        panelOutcomeOf,
        timeoutMs,
      ),
    revokePreviousSave: (email) =>
      request(
        "/api/owner/revoke-previous-save",
        "POST",
        { email },
        200,
        panelOutcomeOf,
        timeoutMs,
      ),
  };
}
