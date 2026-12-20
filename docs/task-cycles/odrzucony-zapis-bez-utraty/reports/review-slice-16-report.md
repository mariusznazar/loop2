PASS e1fba4b34ce8e528c227f72b1c061f02450b1732

# Review of Slice 16 — the account client sends the mark and checks answers with the shared functions

Range: `48fe1e4569fe50b3bcd144d42f3adb9873168a8d..e1fba4b3` (one commit, `e1fba4b3`). `git rev-parse HEAD` = `e1fba4b34ce8e528c227f72b1c061f02450b1732`, the head given. `.the-way` at `fad4c659…`, the commit the gitlink records.

Files: `src/browser/account-api.ts` (+60/-48), `tests/account-api.test.mjs` (+96).

## Findings

### Critical

none

### Important

none

### Minor

1. `tests/account-api.test.mjs:1053-1058` (the last part of "an answer is no success when a key it must hold is only inherited, and an own __proto__ key counts as a key"). The check that a save answer `{"revision":1,"__proto__":1}` is `unexpected` passes on the base code too: `JSON.parse` makes `__proto__` an own enumerable key, so the old local `hasExactKeys` (`Object.keys` + `in`) already counted it. More broadly, with `fieldOf` in place, putting the old `in`-based `hasExactKeys` back into `document-checks.js` leaves the whole case green (probe below, 1 pass / 0 fail): the case guards the behaviour the task asks for — an answer whose expected key is only inherited is no success — and not the absence of a copy of a shared check, which stays a matter of review and of `tests/sim/document-checks.test.mjs`. Nothing is wrong in the product; the half of the test name about an own `__proto__` describes a property the client already had, so a reader may take it for a protection this slice added. Polish only.
2. `src/browser/account-api.ts:234-242` (`refusal`). The own-read of `code` and `error` through `fieldOf` has no case of its own (an error answer whose `code` is only inherited, with an own `error`). A JSON body cannot produce it without a polluted prototype, and the read is the same `fieldOf` the tested readers use, so this is broader coverage that would be nice, not a gap in a requirement of the task.

## Review against the task, the foundation and the guidelines

- **Task, To do 5 / Settlements row 6 / Choice 4.** The local `hasExactKeys` (inherited keys passed through `key in value`) and `isGameObject` are gone; every reader of a server answer goes through `isPlainObject`, `hasExactKeys`, `listWithoutHoles` and `ownData` of `src/browser/sim/document-checks.ts` (`account-api.ts:4-9`), and each answers a failure with `null`, as Choice 4 gives for `account-api.ts`. `fieldOf` (`account-api.ts:225-227`) is a thin form over `ownData`, the same kind of thin form Choice 4 allows `saved-game.ts`; it repeats no shared check. No `Array.isArray`, `typeof … object` or `Record<string, unknown>` cast is left on an answer; the remaining `in` (`isReply`, `account-api.ts:402`) reads the client's own internal object.
- **Choice 1 / D-204 third sentence.** `saveGame` sends `afterRefusedLoad: true` beside `version`, `basedOn`, `game` only when the submission holds `true` (`afterRefusedLoad === true`, literal `true` sent), and the three fields alone for `false` or a missing field (`account-api.ts:526-532`). The byte limit is measured on the body actually sent, mark included, which matches the server's limit on the whole body and the keepalive quota. No caller sets the field yet; Slices 17-19 do (plan headings).
- **D-204 Verification** ("the browser's client, which sends the load with no body and an unmarked save with exactly those three fields"; complies "a marked save sent with `afterRefusedLoad: true` beside the three fields"): held by the existing case at `tests/account-api.test.mjs:672` and the new case at `:965`.
- **D-117 / account-client-outcomes.** An inherited `id` gives no account, an inherited `version` gives no load success, an inherited `role` of `owner` gives a player (D-410) — the last one was a real fault of the base code (`body.role` read through the prototype). Invariant tests added (not changed): the new case tagged `saved-state-http-exchange` (`:964`) and the new case tagged `account-client-outcomes` (`:1009`).
- **Trust boundary (crafted answers).** Inherited and foreign keys: refused through `hasExactKeys` on `Reflect.ownKeys` and `ownData`; an own `__proto__` counts as a key. Holes and extra keys in the `accounts` list: `listWithoutHoles`. Accessors: `ownData` gives `undefined`. Other prototypes: `isPlainObject`. Numbers out of range: `isPositiveInteger` (unchanged). Nothing reached from a value a JSON answer can hold throws: `getOwnPropertyDescriptor` and `Reflect.ownKeys` on parsed JSON objects and arrays do not throw. Irreversible operation: none.
- **Guidelines.** `guidelines/coding.md` "Checking a document from outside": met (the client uses the four shared functions, no copy). "Comments": the two new comments say why (`account-api.ts:126`, `:527`). "Size of a function and a file": `account-api.ts` is 670 lines with comments, under the 800 of D-425. `guidelines/coding-browser-api-client.md`: relative paths, no redirect, success only for its own status and shape, client copies only fields it named — unchanged or strengthened. `guidelines/testing.md`: the cases run against the real local server (no fetch stand-in); expected values come from D-204/D-117/D-410; the inherited-key case mutates `Object.prototype` for one call with a `finally` that removes the key — the only way a parsed JSON answer can hold an inherited key, and node:test runs the cases of a file one after another, so no other case sees the key.
- **Reserved choice:** none taken.
- **Code made for a test:** none found; no branch or value in `account-api.ts` matches a test input.
- **Executor's walk:** no user-visible change in this slice (no caller sets the mark; the client's outcomes are unchanged for every answer a server sends as JSON); agrees with the diff.
- **Executor's own-work check:** it names the two weakest points (mark only where true; no inherited key read) and its cases catch both — confirmed by the mutation probes below.
- **Other places that state what changed** (search repeated by the old values `isGameObject`, `version, basedOn`, "exactly … three", "trzy pola", over the files git tracks outside `.the-way`): `src/server/account-routes.ts:187-189` already names the mark (Slice 15); `foundations/decisions.md:3889` says "an unmarked save with exactly those three fields" (row 8, correct); `tests/account-api.test.mjs:672`'s name still holds for an unmarked save; `guidelines/testing.md:231` (server table row of `PUT /api/saved-game`) — see Declined to judge. No other place found.

## Declined to judge

- `guidelines/testing.md:231`, the trust-boundary table row of `PUT /api/saved-game`, names only `version`, `basedOn` and `game` and no row for a marked save: it describes the server route (Slices 14-15, reviewed PASS), not the account client; outside this slice.
- The rule "Checking a document from outside" in `guidelines/coding.md:340-341` names the answer to a failure of `saved-game.ts` and `previous-programs.ts` but not of `account-api.ts` (`null`, as Choice 4 gives): written by Slice 2, not by this slice; outside this slice.

## Checks run

| Check | Exit | Result |
|---|---|---|
| `npm test -- tests/account-api.test.mjs` (08:56:05-08:56:16) | 0 | 41 pass, 0 fail |
| `npm test -- tests/invariants/test_cross_part_imports.py` | 0 | Ran 10 tests, OK |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | `0 errors` |
| Probe M1: in a copy of the built `dist/browser/account-api.js`, `roleOf(fieldOf(body, "role"))` replaced with `roleOf(body.role)`; `node --test` of a copy of `tests/account-api.test.mjs` | 1 | the inherited-key case fails: actual `role: 'owner'`, expected `role: 'player'` |
| Probe M2: `afterRefusedLoad === true` replaced with `afterRefusedLoad !== undefined` (mark sent for `false`) | 1 | the mark case fails |
| Probe M3: the shared `hasExactKeys` in a copy of `dist/browser/sim/document-checks.js` replaced with the old `Object.keys` + `in` version, client unchanged | 0 | the inherited-key case passes (1 pass, 0 fail) — basis of Minor 1 |
| Control: the unmutated copies | 0 | 41 pass, 0 fail |

The full gate (`npm test` without a file) was not run: the handoff holds it back. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md:3871-3900` (D-204 whole entry up to its Rationale) — to compare the client with the third sentence and its Verification.
- `foundations/decisions.md:890-894` (D-425) — the size rule's threshold for `account-api.ts`.
- `src/server/account-routes.ts:185-198` — to see whether the server comment found by the search of other places is stale (it is not).
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md` slice headings and the lines naming `afterRefusedLoad` — to confirm which slices set the mark.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/foundation-report.md:140-153` (row 8).

## Working copies

- `.runs/review-slice-16/` in the worktree held `cross.txt`, `fc.txt` (check outputs) and `probe/` (copies of the built client, the shared checks file and the test file for the mutation probes). All removed before returning.
- A log of the first test run was written by mistake to `the ignored working directory of the main checkout review-slice-16-acct.txt` (the main checkout's ignored `.runs/`); it was removed at once.
- `npm test -- tests/account-api.test.mjs` rebuilt the ignored `dist/` of the reviewed worktree, as its command does; no tracked file, index or branch changed (`git status --short` empty).

## Unread material

- `guidelines/styleguide-browser-view.md` (174 KB): not read whole. Searched only its headings for API, client, request words (no hit). The slice changes no screen, style or token.
- `tests/account-api.test.mjs`: read lines 1-135 and 660-1060; the rest not read.
- `foundations/part_map.md`: lines 1-70 read (browser-view and simulation); the rest not read.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md`: only the slice's section (as carried by the executor's handoff) and the lines found by search.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/task.md`: line 33 (To do 5) only.
- Read whole: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-api-client.md`, `src/browser/AGENTS.md`, `src/browser/sim/document-checks.ts`, `src/browser/account-api.ts`, D-117, invariants `account-client-requests`, `account-client-outcomes`, `saved-state-http-exchange`.

## Searches not found or unclear

none
