PASS 48fe1e4569fe50b3bcd144d42f3adb9873168a8d

# Review: Slice 15 — the save route takes the mark (review-change)

Range: `3cc99126aae8dbe7f108b72f3a0f52cf6f050df4..48fe1e45`, one commit `48fe1e45`. `git rev-parse HEAD`
in the worktree gives `48fe1e4569fe50b3bcd144d42f3adb9873168a8d`, the head given. `.the-way` at
`fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f`, equal to the gitlink. Files: `src/server/account-routes.ts`
(+14 −4), `tests/http.test.mjs` (+144 −1), exactly the slice's *Change*.

Trust boundary: yes (the save route). Irreversible operation: none.

## Findings

### Critical

none

### Important

none

### Minor

1. `src/server/account-routes.ts:187-189` — the comment over `saveFields` now reads "The body holds
   exactly `version`, `basedOn` and `game` … and may hold `afterRefusedLoad` as a boolean beside
   them". "Holds exactly" followed by "may hold" a fourth reads as a contradiction at first sight;
   "holds `version`, `basedOn` and `game` and nothing else but, optionally, `afterRefusedLoad` as a
   boolean" would say the same without it. Polish only: the code under it is right (see the checks).
2. `foundations/decisions.md:2750-2752` (D-104 *Verification*) — "a save body with a field missing,
   added, naming an account or of another type … refused with nothing stored or moved" now has one
   admitted added field, `afterRefusedLoad` (D-204 as amended). The orchestrator's handoff to the
   executor settled that the sentence stays true for a foreign field, and the foundation step named
   the same place; a reader of D-104 alone could still take a marked body for a refused one. The
   words "a foreign field added" would remove the doubt. Outside this slice's *Change* (a foundation
   entry); left for the return step or the orchestrator.

Counts: blocking 0, Minor 2, out of scope 0.

## What was checked, and how

- **The requirement (plan Choice 1 / D-204 third sentence, word for word).** `saveFields`
  (`src/server/account-routes.ts:190-219`) accepts exactly three keys when the body has no own
  `afterRefusedLoad`, and exactly four when it has one, that value having to be `typeof "boolean"`;
  anything else returns `null`, which the route answers `invalidRequest` (400 `invalid-request`,
  line 510-514) before the session and before any write. A missing mark returns `false`. The route
  passes `fields.afterRefusedLoad` (always a boolean) to `writeSavedGame` (line 538), and
  `database.ts:814-818` moves only on `=== true`, so the database moves the stored save only where the
  body held `true` — the carry from Slice 14's review holds. `database.ts` is untouched.
- **Hostile input at the boundary.** The body reaching `saveFields` is always a plain JSON object
  (`src/server/transport.ts:93-99` refuses anything else with 400 first). Keys: the count uses
  `Object.keys` (own enumerable) and the mark's presence `Object.hasOwn`, so an inherited
  `afterRefusedLoad` cannot mark a save. A body with an own `__proto__` key carrying
  `{"afterRefusedLoad":true}`: probe with `node -e` on `JSON.parse` of that text gave
  `4 false undefined true` (four own keys, no own mark, the mark reads `undefined`, prototype
  unchanged), so `saveFields` asks for three keys and refuses it. Values of other types for the mark
  (string `"true"`/`"false"`, `1`, `null`, `{}`, `[true]`) are refused by the new case 2. Nothing new
  can throw: the added expressions are `Object.hasOwn`, `typeof` and `===` on a value of a plain
  object.
- **Against the foundation.** D-204 (row 8), D-399 and `previous-save-slot` (rows 4, 5), D-206's
  paragraph (row 7 — "the server knows that save by its mark, not by its version, reading nothing of
  the game"): the route reads only the field, nothing of `game`, and the move happens whatever the
  versions (in `database.ts` from Slice 14). D-104's "explicit type checks rather than coercion":
  `"true"` and `1` are refused, not coerced (D-204 `violates:` example). D-210 is unchanged and the
  code keeps its order (outdated before conflict, both before the move). Invariant
  `account-mutation-request-guards`: the bad mark is refused before mutation; `previous-save-slot`:
  the move only at the accepted marked save. No invariant test changed in meaning; the D-399 quote
  of the existing case at `tests/http.test.mjs:4619` was updated to the new first sentence of D-399
  (row 4), and the foundation check matches it.
- **The tests.** Case 1 ("a save marked as the first after a refused load moves …") goes through:
  two unmarked saves, a save marked `false` (the first case to send `false` over a stored save, as
  Slice 14's review asked), the previous slot `null`; a marked save on a stale basis refused 409
  `save-conflict` with the slot still `null`; a marked save accepted, the slot then holding the
  stored save of the same version (`{ version: 1, game: { steps: [3] } }`), read through the
  privileged `GET /api/previous-saved-game`, and the current save `revision: 4`. Expected values come
  from D-399/D-204 and the inputs the case writes, not from product code. Case 2 sends six non-boolean
  marks, asserts 400 `invalid-request` for each, compares the current and previous rows before and
  after (`savesOf`), then a control of the three fields alone accepted. Both carry `decision:` lines
  of sentences whose break makes them fail (change/SKILL.md, the rule at its line 140-142): case 1
  fails if the marked move or the reading of a missing/false mark breaks (D-399 paragraph, D-204);
  case 2 if a non-boolean is coerced or stored (D-204, D-104).
  - Mutations I ran (all in a worktree of the head, see Working copies), each with
    `npm test -- tests/http.test.mjs`: the base `account-routes.ts` (red first) — exit 1, `pass 96 fail
    1`, case 1 fails; `saveFields` returning `afterRefusedLoad: marked` (a `false` mark read as a mark)
    — exit 1, case 1 fails; the route passing `afterRefusedLoad: false` always (mark dropped) — exit
    1, case 1 fails. The executor's mutation of the boolean check (case 2 red) I did not repeat: by
    reading, with the check removed a `"true"` body passes `saveFields` (four keys, mark own) and is
    stored with revision 2, which case 2's `assertSaveRefusal(…, 400, …)` refuses.
  - Case 2 passes on the base too (the base refuses any fourth key); the guard was seen failing
    under mutation, which is what the rule "Trust boundaries" of `guidelines/testing.md` asks ("raz
    widziany z porażką"). Not a finding.
  - Existing case "each malformed save body is a 400 …" (`tests/http.test.mjs:4247-4324`): the
    "extra field" and "account field" bodies are still four keys without the mark and are still
    refused; it passes at the head.
- **Code passing a test without meeting the requirement (WAY-409).** No branch, value or comment in
  `saveFields` or the route is made for the inputs of the tests; the check is by type, not by value.
  None.
- **Guidelines.** `guidelines/coding.md`: size — `tests/quality/test_function_and_file_size.py` passes
  (the file stays within D-425's limit; the plan's 800-line cap); Formatter — `npx prettier --check`
  on both files passes; Comments — the new comment states the field and its decision beside it (see
  Minor 1). `guidelines/coding-http-application.md`: the route stays on Express 5. `guidelines/testing.md`:
  level (integration on real HTTP and SQLite), expected values from the foundation, `invariant:`
  lines on each new case, one behaviour per case with a named table of bad values.
- **Reserved choice.** None: no language, library, store or place to run is settled.
- **The executor's own-work check.** It names the bad-mark refusal and the marked move with the
  unmarked/false saves, which are where the change is weakest; its checks would catch them unmet (my
  mutations confirm for the second).
- **The walk.** The executor did not walk the game and gave the reason (the running client sends no
  mark until Slice 16, so no case a player reaches in normal play changes); `src/browser/account-api.ts:519-520`
  still sends only `{ version, basedOn, game }`, which agrees.
- **Other places that state what changed.** I repeated the search: `rg` over the tracked files outside
  `.the-way` for `afterRefusedLoad`, "three fields", "exactly those three", "version, basedOn" and
  "`basedOn` i `game`". Hits outside the slice: `foundations/decisions.md` D-204 (already amended),
  `guidelines/testing.md:231` (permission table — see Declined to judge), `src/browser/account-api.ts:519-520`
  and `tests/account-api.test.mjs:672` (the client, which sends no mark until Slice 16),
  `tests/account-storage.test.mjs` (Slice 14's database cases). The executor's list agrees; D-104
  *Verification* is Minor 2.

## Declined to judge

- `guidelines/testing.md:231`, the permission-table row "PUT /api/saved-game z `version`, `basedOn`
  i `game`": it lists the three fields and not the mark — the task's *To do* 9 keeps the permission
  table unchanged (WAY-235), and the row is not false for the save it describes.
- The rule "Checking a document from outside" of `guidelines/coding.md` (shared functions of
  `src/browser/sim/document-checks.ts`): it names readers of documents in the browser; the server's
  `saveFields` keeps the approach of `stringFields` beside it, and the change adds no copy of a
  shared function. Set aside as outside this slice.
- The browser sending the mark (D-206's paragraph, the client's `saveGame`): Slices 16 to 19.

## Checks run

| Command / method | Where | Exit | What it showed |
|---|---|---|---|
| `npm test -- tests/http.test.mjs` | worktree of the head | 0 | `tests 97 pass 97 fail 0`, about 52 s |
| the same, with `src/server/account-routes.ts` of `3cc99126` | worktree of the head | 1 | `pass 96 fail 1`: case 1 fails |
| the same, `saveFields` returning `afterRefusedLoad: marked` | worktree of the head | 1 | `pass 96 fail 1`: case 1 fails |
| the same, the route passing `afterRefusedLoad: false` | worktree of the head | 1 | `pass 96 fail 1`: case 1 fails |
| `npm test -- tests/transport.test.mjs` | worktree of the head | 0 | `tests 13 pass 13 fail 0` |
| `npm test -- tests/quality/test_function_and_file_size.py` | worktree of the head | 0 | `Ran 2 tests … OK` |
| `npx prettier --check src/server/account-routes.ts tests/http.test.mjs` | reviewed worktree (read only) | 0 | "All matched files use Prettier code style!" |
| `python -B .the-way/elements/common/foundation_check.py` | reviewed worktree (read only) | 0 | `0 errors` (the errors the handoff expected are already gone, made to pass by earlier slices) |
| `node -e` probe of `JSON.parse` with an own `__proto__` key carrying the mark | Bash | 0 | `4 false undefined true` |

Not run: the full gate `npm test` without a file (held back by the handoff). No check ran longer
than 15 minutes.

## Reaches beyond the dispatch

- `src/server/database.ts:780-829` (`writeSavedGame`) — to confirm what the route's boolean does in
  the transaction (move only on `=== true`, after the outdated and conflict refusals).
- `src/server/transport.ts:70-102` — to confirm the body reaching `saveFields` is always a plain JSON
  object.
- `.the-way/task-cycle/change/SKILL.md:138-144` — the rule on `decision:` lines, to judge the new
  quotes.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/plan.md:7-29` — the table of *Foundation entries*, to
  map rows 4, 5 and 8 to D-399, `previous-save-slot` and D-204.
- `foundations/decisions.md` D-206 (row 7 of the plan; the dispatch named rows 4, 5 and 8) — read
  whole, for "the server knows that save by its mark … reading nothing of the game".

## Working copies

- `.runs/review-slice-15/` held a
  detached Git worktree of `48fe1e45` (`wt/`, with a junction `wt/node_modules` to the worktree's
  `node_modules`), the run logs and the mutations (each restored with `git checkout HEAD --` or by
  writing back the original text, `git status` clean after each). The junction was removed with
  `rmdir` (link only; the reviewed worktree's `node_modules` checked present), the worktree with
  `git worktree remove --force` and `git worktree prune`, and the directory deleted; it no longer
  exists. The reviewed worktree's files, index and branch were not changed.

## Unread material

- `tests/http.test.mjs`: not read whole (about 6 000 lines). Read: the diff of the range,
  3935-3980 (save helpers), 4170-4460 (save routes, malformed bodies, previous-save helpers), and the
  new cases at the head. Not read: lines 1-140 (the file's helpers, which the executor's *Read*
  named), `accountFixture` and `seed` (272, 426) — their use in the new cases matches the existing
  ones.
- `.runs/task-cycles/odrzucony-zapis-bez-utraty/reports/executor-14-report.md` and
  `review-slice-14-report.md`: not read; the carry from Slice 14's review is quoted in the
  executor's handoff, which I read.
- `foundations/decisions.md` D-400, D-401, D-402: not read whole; only the passages seen while
  reading D-399 (D-400 and the head of D-401).
- Read whole: the handoff, `.the-way/task-cycle/review/SKILL.md`, the executor's handoff and report,
  the task, the foundation report, `guidelines/testing.md`, `guidelines/coding.md`,
  `guidelines/coding-http-application.md`, D-104, D-204, D-206, D-210, D-399, the invariants
  `account-mutation-request-guards`, `saved-state-http-exchange`, `previous-save-slot`,
  `src/server/account-routes.ts:150-230` and `490-565`.

## Searches not found or unclear

- The handoff expected the foundation check to report quotes of D-399, D-386 and the missing
  citation of `over-limit-game-state`; it reports `0 errors`. Earlier slices (14, 7, 10, on this
  branch) made them pass; not investigated further.
- none other
