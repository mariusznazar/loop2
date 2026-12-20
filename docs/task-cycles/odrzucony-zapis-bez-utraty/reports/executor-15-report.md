Status: done with concerns (the guard case of the bad mark passes on the base; see Own-work check and Choices)

# Report: Slice 15 — the save route takes the mark (make-change, executor)

Worktree: `the ignored working directory of the main checkout worktrees/odrzucony-zapis-bez-utraty`, branch `task/odrzucony-zapis-bez-utraty`.
Slice base: `3cc99126aae8dbe7f108b72f3a0f52cf6f050df4`. `.the-way` at `fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f`, equal to the gitlink.

## Commits

- `48fe1e45` feat: :sparkles: accept the mark of the first save after a refused load on the save route, a boolean beside the three fields, and test that a marked save moves the stored save of the same version into the previous slot

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/server/account-routes.ts` | 14 | 4 |
| `tests/http.test.mjs` | 144 | 1 |

`src/server/account-routes.ts`: `saveFields` takes an optional `afterRefusedLoad`, a body of exactly the three fields or of the three and that field; a non-boolean value gives `null`, which the route answers 400 `invalid-request`; a missing mark reads as `false`. The route passes `fields.afterRefusedLoad` to `writeSavedGame`, so the database sees `true` only where the body holds `true`. `database.ts` is untouched.

`tests/http.test.mjs`: two new cases (before the reset case, after the previous-slot case); the D-399 `decision:` line of the previous-slot case quotes the new first sentence of D-399; the new cases quote D-204 (the paragraph with `afterRefusedLoad`), D-399 and D-104.

Line count: `src/server/account-routes.ts` has 784 code lines (non-blank, non-comment), was 775 at the slice base; within the 800 limit.

## Checks

Each check, command and exit code:

1. The failing case first, before the route change: `npm test -- tests/http.test.mjs` exit 1, run 08:33:56 to 08:34:54. `fail 1`: "a save marked as the first after a refused load moves the stored save of the same version into the previous slot, while an unmarked save and one marked false move nothing" failed at its `afterRefusedLoad: false` save: `invalid-request` where `{ revision: 3 }` was expected. The four-field body was refused, which is the expected reason. The marked-true save was not reached on this run.
2. After the route change: `npm test -- tests/http.test.mjs` exit 0, `tests 97 pass 97 fail 0`.
3. Mutation of the guard, the boolean check removed for a moment in `saveFields`: `npm test -- tests/http.test.mjs` exit 1, `pass 96 fail 1`; the failing case is "a save whose mark is no boolean is a 400 invalid-request that stores and moves nothing, and the three fields alone are accepted". Restored at once.
4. After the restore and the prettier pass: `npm test -- tests/http.test.mjs` exit 0, `tests 97 pass 97 fail 0`.
5. `npm test -- tests/transport.test.mjs` exit 0, `tests 13 pass 13 fail 0`.
6. `python -B .the-way/elements/common/foundation_check.py` exit 0, `0 errors`.
7. `npx prettier --check src/server/account-routes.ts tests/http.test.mjs`: exit 1 before the formatter (both files warned; the base of both was clean); then `npx prettier --write` on both, and `npx prettier --check` exit 0, "All matched files use Prettier code style!".
8. `npm test -- tests/quality/test_function_and_file_size.py` (the size rule, one file only, not the full gate): exit 0, 2 tests OK.

Not run: the full gate `npm test` without a file (held back by the handoff). Not run: `tests/account-storage.test.mjs`, `tests/account-api.test.mjs` and the other suites that quote the save route, since the handoff names only the checks above.

Working copies: `.runs/executor-15/` held the run logs and two copies of the base files (`base-account-routes.ts`, `base-http.test.mjs`, from `3cc99126`). Removed before this report was written; the directory no longer exists.

## Own-work check

- Requirement 1 (Choice 1 of the plan): a body whose `afterRefusedLoad` is not a boolean is refused with 400 `invalid-request`, and nothing is stored or moved. Check: the second new case, six bad values (`"true"`, `"false"`, `1`, `null`, `{}`, `[true]`), then `savesOf` compared before and after, then a control body of the three fields alone accepted with `revision: 2`. Result: the case passes; under mutation 3 it fails, so it catches the break.
- Requirement 2: a marked save of the same version moves the stored save into the previous slot, which the privileged account reads; an unmarked save and one marked `false` move nothing; a marked save refused as a conflict moves nothing. Check: the first new case, with the previous slot read through `GET /api/previous-saved-game` after each step. Result: passes after the change; failed before it (run 1).
- Requirement 3 (the carry from Slice 14): no case had sent `afterRefusedLoad: false` over an existing stored save. Now it does (the first new case, `revision: 3`), and the previous slot stays `null`.
- Requirement 4 (route): the database receives `true` only where the body holds `true`. Covered by requirement 2 (false and unmarked move nothing).
- Existing malformed-body case still passes: the extra-field and account-field refusals hold, since a four-key body without the mark is still refused.

## Other places that state what changed

- Searched: `git ls-files -- ':!.the-way'` with `rg` for `basedOn`, `afterRefusedLoad`, and `PUT /api/saved-game`; the hits read.
- Changed: `src/server/account-routes.ts` and `tests/http.test.mjs` (the Change of the slice); the D-399 `decision:` line in `tests/http.test.mjs` (line 4619 at the time of the edit) now quotes the new first sentence of D-399. The D-204 and D-399 foundation entries were already written by the foundation step (commit `872fcaaf`), and `foundation_check.py` shows them matching.
- Named, not changed (outside the Change of this slice):
  - `guidelines/testing.md` line 231 (Trust boundaries table, the row "Własny zapis stanu gry", the case `PUT /api/saved-game z version, basedOn i game`): it lists the three body fields; the body now also admits `afterRefusedLoad`. Not false as a count of the required fields, but incomplete.
  - `.claude/skills/loop2-play/SKILL.md` line 420 and `.agents/skills/loop2-play/SKILL.md` line 420: "`PUT /api/saved-game` takes `version`, `basedOn` ... and `game`". Describes the running client's request, which sends no mark yet; no change needed until the client sends the mark.
  - `foundations/decisions.md` D-204 *Verification*, line ~3888: "taking the version, the basis and the game ... an unmarked save with exactly those three fields" describes the client; still true.
- Repeats of code: none taken over.

## Walk

Not performed, with one sentence why: the change alters the save route's answer only for a body with the new mark, which the running game does not send (the client sends none until a later slice), so no walk case in normal play changes; the handoff's Walk note (no game run in a browser) applies. The cases are checked by the HTTP tests against the real server and SQLite.

## Choices

- The route passes the boolean through (`afterRefusedLoad: fields.afterRefusedLoad`, always a boolean after `saveFields`) rather than sending `true` only; `false` and a missing mark are the same to the database, so the move is unchanged. Way rejected: passing `undefined` for an unmarked body (needs a branch in the route). Cost if wrong: none observed.
- `saveFields` returns `afterRefusedLoad: afterRefusedLoad === true` after the type check, so a missing mark is `false` in the returned object. Way rejected: returning `undefined` (would make the field optional in the type). Cost if wrong: none.
- The new bad-mark case is marked `invariant: account-mutation-request-guards` and also quotes D-104 for the explicit type check; the previous-slot case is marked `invariant: previous-save-slot`. Cost if wrong: a reviewer may move the bad-mark case to the malformed-body test; it is a body-shape refusal.
- Test 2 passes on the base, since the base refuses any body with a fourth field. It is a guard that holds before and after the change, so it was not red first; the mutation run (3) is the evidence that it catches the break. Left as is, named here.
- Prettier was applied to both changed files; base was clean, so only my lines moved.

## Unread material

- `tests/http.test.mjs`: read in the ranges the handoff names (1-140, 404-463, 3939-4068, 4170-4330, 4398-4443, 4614-4735) and the new cases; not read whole (5991 lines). The rest of the file is unread.
- `tests/transport.test.mjs`: not read; run only.
- `foundations/decisions.md` D-104 (the binding text at 2699-2721) and D-210 (4116-4150): not read in full; the D-104 sentence quoted in my new decision line is the one the existing test already quotes at line 4251.
- `foundations/invariants.md` `account-mutation-request-guards` (758-767) and `previous-save-slot` (1378): not read; the invariant markers were taken from the plan and the handoff.
- `reports/executor-5-report.md` through `-fix4-report.md`, `reports/executor-6-report.md`, `reports/executor-14-report.md`: not read (the handoff did not name them for this slice).
- `reserved_choices.md`, `ui_check.md`: not read; no language, library or screen is involved.
- Read whole: `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`; `guidelines/testing.md`, `coding.md`, `coding-http-application.md`; `src/server/account-routes.ts`; `reports/foundation-report.md`.

## Searches not found or unclear

- The method's "Every file you change, whole, before you change it" conflicts with a 5991-line test file; I read the named ranges (above). Flagged so the orchestrator sees the gap.
- `foundation_check.py` shows 0 errors now; the handoff expected the D-386 and `over-limit-game-state` errors to remain until later slices. Not investigated; the output is as shown.
- No other unclear items.
