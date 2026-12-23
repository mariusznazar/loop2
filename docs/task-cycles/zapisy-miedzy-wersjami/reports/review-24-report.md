PASS 78b56570eee481687e15103749160c96beb3bb8c

# Review of slice 24 — one place on the server that says who may restore and start anew

Range reviewed: `3e8ac6d9..78b56570` (one commit, `78b56570`). Head confirmed with `git rev-parse HEAD`. Reviewer did not make the change.

## Findings by grade

### Critical
none

### Important
none

### Minor

1. **The comment at the mark lists "a rescue" and "a carrying" as cases of the wider meaning, which the foundation entry D-399 does not state in the same form.**
   - Place: `src/server/database.ts:110-114` (the comment on `SaveRequest.afterRefusedLoad`): "the first save after a refused load, a carrying, a rescue, a restore or a partial reset".
   - What is wrong: D-399 (`foundations/decisions.md:4381`, `:4391`) lists the marked saves as "the first after a refused load, a carried game included (D-206, D-213), after a restore (D-544) or after a reset of a part of the game (D-402)". It does not name "a rescue" as a separate case, and it counts a carrying inside the first save after a refused load rather than as its own case.
   - Why it matters: low. A reader who compares the comment with D-399 finds two lists that differ in shape. The code does not change; the browser sends the mark for the rescued and carried cases (`src/browser/view/app.ts:104`, `:111`, `:228`), so the comment is not false about behaviour. The wording comes from the spec passage at `spec.md:248`, which the executor followed.
   - Evidence: `foundations/decisions.md:4381` and `:4391`; `src/server/database.ts:110-114`; `src/browser/view/app.ts:104,111,228`.
   - Not blocking; no contradiction mark needed.

## Declined to judge

- The size of `src/server/database.ts`. The handoff gives 799 counted lines of 800 and asks to split the file if the slice grows it beyond the limit. The file is 1011 physical lines now. The quality test that counts lines passes (`tests/quality/test_function_and_file_size.py`, 2 of 2 OK), and the slice adds only the one import line, so the count stays within the limit. Not a finding.
- The 30 errors of `python -B .the-way/elements/common/foundation_check.py`. None names a file of this slice's *Change* (`src/server/previous-save-access.ts`, `src/server/account-routes.ts`, `src/server/database.ts`, `src/server/account-previous-save.ts`, `tests/account-owner.test.mjs`). They name `guidelines/coding-saved-game.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `tests/sim/carried-trees.test.mjs`, `tests/view/*.test.mjs` and `foundations/invariants.md:987,1187`. Not in this slice's scope; the handoff's rule ("none may stand" for reports naming a file of the *Change*) is met. I did not check these 30 against the base commit.
- The text "starting its own account's game from zero" in `tests/http.test.mjs:4546` is a quotation of D-109 inside a test comment. The slice does not change it, and it is outside the *Change*.
- Stale operator wording in `.claude/skills/loop2-deploy/SKILL.md` and `.agents/skills/loop2-deploy/SKILL.md` (the "pull ... from zero" sentences), named by the executor. Outside the slice's *Change*. Not graded here; the cycle should carry it to the slice that owns those files.
- The spec's "Logging scope" list in `guidelines/coding.md`, which the spec says must change after this slice. Not in this slice's *Change*. Left for the owning slice.

## Checks run

All run one at a time, in the review worktree at head `78b56570`, output in `.runs/review-24-*.log` of the worktree (ignored).

| Check | Command | Exit | Result |
|---|---|---|---|
| Typecheck | `npm run typecheck` | 0 | clean |
| Owner test | `npm test -- tests/account-owner.test.mjs` | 0 | 15 of 15 pass; grant sentence with "restore ... start the game anew" matches |
| Storage test | `npm test -- tests/account-storage.test.mjs` | 0 | 98 of 98 pass |
| HTTP test | `npm test -- tests/http.test.mjs` | 0 | 97 of 97 pass; 403 and reset tests unchanged and passing |
| Transport test | `npm test -- tests/transport.test.mjs` | 0 | 13 of 13 pass. Not in the handoff's check list, but named as a check of foundation row 36 (previous-save-slot), so I ran it; the executor did not |
| Size quality test | `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 of 2 OK |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 1 | 30 errors, none naming a file of this slice's *Change* (see Declined to judge) |

Not run: the full gate (`npm test` as a whole) and the full `progression` measurement. Per the handoff, the full gate is not run by this reviewer. No mutation run: the slice touches a one-line predicate and the 403 and reset tests reach it.

Own checks of the code:
- The reset transaction (`src/server/database.ts:861-877`) passes `account.previous_save_allowed === 1` to the function, and the route (`src/server/account-routes.ts:591`) passes the boolean from the row mapping (`src/server/database.ts:462`, which accepts only 0 or 1, `:450`). A crafted flag value cannot reach the function as anything but a boolean. The flag is set only by `setPreviousSavePrivilege`, which is reached from the owner panel and the operator command (`src/server/owner-routes.ts:158-166`, `src/server/account-previous-save.ts:39`), both existing paths of D-400.
- Readers of the flag on the server (`grep previousSaveAllowed|previous_save_allowed src/server`): the function's two callers, the row mapping, the account answer (`account-routes.ts:185`, the browser answer D-400 allows), and the grant/revoke idempotence check (`database.ts:892`, not restore or reset). Nothing else gates restore or reset, which matches the spec's "nothing else on the server reads the flag for that purpose".
- `readPreviousSavedGame` has one caller, the route, which checks the flag first (`account-routes.ts:591-595`).
- The route's D-401 citation was changed to D-544; `foundations/decisions.md:15071` (the withdrawn table) gives D-401's successor as D-544, and D-544 (`decisions.md:4436`) covers the restore. Correct.
- The operator command's two messages match the slice's text and the revoke message states the previous save stays in place.

## Reaches beyond the dispatch

- `foundations/decisions.md:4377-4412` (D-399, D-400) and `:3094-3116` (D-435), read whole, to check the comment at the mark (Minor finding 1).
- `foundations/decisions.md:4436` (D-544 heading) and `:15071` (withdrawn table row for D-401), by search.
- `foundations/invariants.md:1377-1386` (previous-save-slot) and `:1007-1016` (player-save-isolation), read whole.
- `src/server/account-routes.ts:586-625` (the route and reset handler), `src/server/database.ts:760-770`, `:842-905`.
- Search for "rescue" across `foundations/`, `src/`, `guidelines/` (the browser uses "rescued" for a save repaired from a refused load: `src/browser/view/carried-notice.ts`, `src/browser/view/app.ts`).
- Search for "pull", "from zero", "D-401", "Wciąg" in `src/server`, `tests/account-*.mjs`, `tests/http.test.mjs`.
- `tests/http.test.mjs:4546`, `:4621` (the test decision comments quoting D-400).

## Unread material

- Count of decisions of my selection read whole: not applicable; this is a slice review, not a whole-change review.
- `guidelines/coding.md`, `guidelines/coding-http-application.md`, `guidelines/coding-database-access.md`, `guidelines/testing.md`: not read whole. The handoff's copied passages and the code's own conventions were used. This is a gap; the guideline rules on size and on test form were not compared line by line against the diff.
- `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md` and `task.md`: not opened; the handoff's copied passages (`spec.md:248`, `:280`, `task.md:58`) were used.
- `foundations/decisions.md:4407-4422` and `:4424-4439` as the handoff wrote them (D-399, D-400 ranges): read at the current ranges given in the handoff (`:4377-4393`, `:4394-4412`), which cover the same text.
- Foundation glossary row 40 (`foundations/glossary.md:280-285`): not read; not in the *Change*.

## Searches not found or unclear

- "rescue" is not a term in the foundation entries D-399 or D-435. It appears only in browser code and in the spec and plan wording. I took it as the spec's term, which the comment repeats; flagged as Minor finding 1.
- Nothing else unclear.

## Working copies and removal

No worktree, clone or screenshot was made. The `.runs/review-24-*.log` files in the review worktree hold the outputs of the checks above; they are command logs, not working copies, and remain in the ignored `.runs/` directory. No process is left running; every command ended in the foreground. Worktree status is clean apart from the ignored logs.

## Counts

Blocking: 0 (Critical 0, Important 0). Minor: 1. Out of scope: 0 findings; the Declined-to-judge list above holds the set-aside items.
