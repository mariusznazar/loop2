PASS e229236d000ad94f72c57bdb429866a295273b30

# Review of correction 1 — report

- **Reviewed:** correction 1, made for the human's remarks (`reports/correction-1-remarks.md`), range 153b9a6f..e229236d (6 commits: af9746ed, 245cb0d0, ede63114, c234ba53, cfe71644, e229236d). `git rev-parse HEAD` = e229236d000ad94f72c57bdb429866a295273b30, the head given. `.the-way` at fad4c659, the commit the gitlink records.
- **Method:** `.the-way/task-cycle/review/SKILL.md` and `.the-way/task-cycle/review/fix.md` (variant: a correction for the human's remarks), both read whole.
- **Counts:** 0 blocking, 0 Minor, 0 out of scope (2 notes on the orchestrator's measurements, below, which are not findings of the diff).

## Findings

### Critical

none

### Important

none

### Minor

none

## The remarks, each as made or not

1. **Remark 1** (mutation testing goes to the queued task of group C) — asks nothing of this request; nothing in the range touches it. Not applicable, correctly left.
2. **Remark 2, first bullet** (measure the saved-game peak and the container test on both trees) — the orchestrator's, in `reports/correction-1-measurements.txt`: saved-game largest process 191/191/192 MiB on the base and 191/190/192 MiB on the head, 3 runs each; container test 16.2 s base / 104.6 s head in the first pair, 8.6 s / 6.4 s in the second. Made as a measurement; neither number got worse on the head beyond the one cold first run, so no fix of a cause was owed. See the two notes below for what the request's description should say with these numbers.
3. **Remark 2, second bullet** (correct the inexact comments and the test name, Minor findings 1 to 5 and the outside-scope `tests/transport.test.mjs` item of `request.md`) — **made**, each item checked against the code:
   - **Minor 1** (`guidelines/coding.md:354`, `:360`) — made. `src/server/operator-command.ts` exports `stop`, `existingFile`, `readArguments`, `changeAccountDatabase` and the one constant `exitNoAccount` (line 20); codes 1, 2, 3 are private and given by `readArguments` (2, line 49-56) and `changeAccountDatabase` (3, lines 69/78; 1, line 81). The new *Good* line (exit through `stop()` with `exitNoAccount` at an address no account has) is what `account-block.ts:45`, `account-previous-save.ts:45`/`:43`, `account-role.ts:45` do. The rule text at `:359-363` says the same. The *Bad* line still holds.
   - **Minor 2** (D-268 *Rationale*) — made. "Apart from the one case that makes it fire on purpose, the limit fired in none of these runs" reads true: `tests/view/page-document.test.mjs:107` ("a file that imports the harness is killed above 2 GiB …") makes it fire on purpose; in `reports/base-node-memory-perfile.txt` and `reports/head-node-memory-perfile.txt` that file is the largest process (1686 / 1831 MiB) and the next largest file on an imitation is 1279 MiB (base) and 644 MiB (head), well under 2048 MiB, and these two numbers agree with the 1279 and 644 MiB the *Rationale* already gives. Only *Rationale* text changed: the binding paragraph (`foundations/decisions.md:1487-1495`), fields, *Verification* and *Rejected* are untouched by the diff.
   - **Minor 3** (`react-tutorial-step.tsx:23`, `tutorial-step.test.mjs:808`, quote at `tutorial-step-place.test.mjs:150`) — made. `laterScroll` (`react-tutorial-step.tsx:275-291`) skips the scroll where `visible >= min(height, window)/2` and the frame's place lies whole in the window; the module comment (`:23-25`), the `laterScroll` doc (`:269-273`, whose last sentence already gave the taller case), the `measuredStandingScroll` doc (`:370-372`) and the effect comment (`:529-530`) now say that, in D-536's terms. The diff of the file is comment lines only (four hunks, all inside `/** */` or `//`); no code logic changed. The test name at `tutorial-step.test.mjs:808` now says "at an element shorter than the window … only where less than half of the element stands in the window"; its three elements are 80 px in a window 800 high, and its middle case (40 of 80 px in) sits on the half boundary and expects no scroll, which the name covers.
   - **Minor 4** (`tutorial-step-place.test.mjs`, the older test quoting the taller clause with no taller case) — made: name, comment and quote now claim only the shorter-element clause its three cases (187 px in 720) cover. The parts of D-536's sentence cut from the two quotes keep a test each: the taller clause at `tutorial-step-place.test.mjs:173-174` (program 1000 px in 720, cases 300 → 0, 400 → 400), the frame-with-no-room clause at `tutorial-step.test.mjs:843-844`. So no part of the binding sentence lost its test (WAY-419 not reached). The foundation check confirms the cut quotes still match D-536 (0 errors).
   - **Minor 5** (`login-card-focus.test.mjs` own `forms`; `campaign.test.mjs` not listed) — made. The local `forms` is deleted and `forms` is imported from `./page-setup.mjs` (`page-setup.mjs:258-285`), after the harness import, which stays first (D-268). The shared helper gives the same `form`, `inputs`, `button` under the same keys (`(heading ?? selected).textContent`, `childrenOf` = `[...element.children]`); the file's uses (`:178`, `:183`, `:200`, `:215`, `:235`, `:285`, `:300`) need nothing else. No test name of the file changed in the diff; the file runs 6 of 6. `tests/balance/campaign.test.mjs:362-366` starts a Node process with `spawnSync` and a 20 s limit; `guidelines/testing.md:404` now excludes it from `unit test` and `:416` lists it under `integration test`, next to `threads.test.mjs` and `map-run-repeatability.test.mjs`. The only other file that names those two, `stryker.config.json`, lists `tests/sim/` files alone and needs no entry.
   - **Outside-scope item** (`tests/transport.test.mjs:954`, `:1071`) — made. `guardedAccountPaths` (`:222-231`) holds 8 routes and leaves out `/api/saved-game-reset`; the server guards 9 POST routes with `accountBodyLimit` 16 KiB (`src/server/account-routes.ts:452-465`) and the save route with 64 KiB (`:466-469`), and the owner panel's POST routes use `accountBodyLimit` too (`src/server/owner-routes.ts:133`). The reset route's 16 KiB is checked at `transport.test.mjs:1305-1315`, the owner panel's four POST routes at `tests/owner-routes.test.mjs:955`. Both corrected comments say that; the case runs 13 of 13.
4. **Remark 3** (the 19-minute local run) — let through by the human; nothing owed.

## Review of the diff (section 2)

- Claim most likely false, taken first: that the `react-tutorial-step.tsx` change is comments only — confirmed hunk by hunk. Second: that cutting the two D-536 quotes leaves a part of D-536's binding sentence untested — refuted above (tests at `tutorial-step-place.test.mjs:173` and `tutorial-step.test.mjs:843` still quote and cover the taller and the frame clauses).
- Against the task and the foundation: the range writes only D-268's *Rationale*, and it now agrees with the code and the measurement files; no decision or invariant of the touched parts is contradicted; no invariant test changed.
- Against the guidelines: `guidelines/coding.md` and `guidelines/testing.md` are now consistent with `src/server/operator-command.ts` and `tests/balance/campaign.test.mjs`. The guideline edits keep the files' Polish wording and the form of their template rows; no new rule, so no template comparison beyond that was owed.
- No reserved choice; no code made to pass a test; no trust boundary or irreversible operation touched; no screenshot in the range; no user-visible behaviour changed (comments, names, quotes, one test import, prose).
- Repeated the author's search for the old phrasings ("most of its element", "mostly out of the window", "better part", "mostly in it", "eight other routes", "eight others", "limit fired", "stands out of the window", "stałe/stałymi kod…") over the tracked files outside `.the-way`, with a positive control ("less than half of its element" found 2 + 2 times in the two tutorial test files). Remaining hits are the new D-268 sentence and unrelated uses (`decisions.md:11642`, a region's border; `react-tutorial-step.tsx:238` and `tutorial-step-place.test.mjs:16`/`:103`, the first-visit cost and frame placement), none a stale statement of what this correction altered.
- The author's own-work check (no other place still saying the old thing) fits where this correction is weakest, and the repeated search confirms it.

## Notes on the orchestrator's measurements (not findings of the diff)

- `reports/correction-1-measurements.txt`: every saved-game line reads `exit=` with no value, so the file does not show that those six runs passed; the request's description should give their outcome from another source or say it was not recorded. The same empty `exit=` stands in `reports/base-node-memory-perfile.txt` and `reports/head-node-memory-perfile.txt`.
- The container test's slow first head run (104.6 s) came after a fast first base run (16.2 s), so "first run on a cold cache" holds per tree, not by order: `tests/invariants/test_loop2_container_icons.py:137-145` builds an image from each working tree as its context, and the head tree's layers were not yet cached. The second pair (8.6 s / 6.4 s) shows no lasting slowdown. Worth wording so in the description.

## Declined to judge

- The orchestrator's measurement method and its numbers (remark 2, first bullet): the handoff gives me the second bullet to judge; I only read the file and note the two points above.
- The defects the correction report lists as left (`tutorial-step.test.mjs:844` quote running through the taller clause; the other duplicated helpers of `login-card-focus.test.mjs`; `account-backup.ts:44-46` private exit-code numbers; the `transport.test.mjs:962` test name): none is in the request's list of Minor findings 1 to 5 or its outside-scope `transport.test.mjs` item, and each is accurate as stated or, for the `:962` name, not false.

## Checks run

- `python -B .the-way/elements/common/foundation_check.py` → exit 0, "0 errors", 0 lines with "warn".
- `python -B .the-way/instruction-files/check_instructions.py` → exit 0, "0 error, 0 warn, 134 info".
- `npm test -- tests/view/login-card-focus.test.mjs` → exit 0 (6 tests, 6 pass).
- `npm test -- tests/view/tutorial-step-place.test.mjs` → exit 0 (7 tests, 7 pass).
- `npm test -- tests/view/tutorial-step.test.mjs` → exit 0 (30 tests, 30 pass).
- `npm test -- tests/transport.test.mjs` → exit 0 (13 tests, 13 pass).
- `npm test -- tests/quality/test_quality_invariants.py` → exit 0 (8 tests OK, 42.4 s).
- Manual: reading of `laterScroll`, `operator-command.ts`, the route wiring in `account-routes.ts`, `campaign.test.mjs:340-375`, `page-setup.mjs:97`, `:258-285`, against each changed sentence (above).
- Not run, by the handoff: `npm test` without an argument, the whole of `tests/invariants`, `tests/sim/saved-game.test.mjs`, and the container, build and local-start files of `tests/invariants` (the orchestrator measures those); `tests/balance/campaign.test.mjs` (unchanged; only its listing changed). No check ran longer than 15 minutes (longest: the quality file, 43 s; all four Node files together 28 s, 19:01:59-19:02:27).

## Reaches beyond the dispatch

- `request.md`, section "Minor findings" and "Findings outside the task's scope" (`:144-158`): the handoff names "the request's list" as the yardstick.
- D-268 whole and D-536's two paragraphs and *Verification* (`foundations/decisions.md:1485-1564`, `:14903-14912`): to judge the *Rationale* edit and the cut quotes.
- `src/server/operator-command.ts` whole; `src/server/account-routes.ts:452-469`, grep of route methods; `src/server/owner-routes.ts:133`; grep of `exitNoAccount` users: to check the guidelines and transport comments.
- `tests/view/page-document.test.mjs` (grep, `:107-115`), `tests/view/memory-limit.mjs:1-20`: the on-purpose case of D-268.
- `tests/invariants/test_loop2_container_icons.py` (grep for build/tag): to read the container note.
- `stryker.config.json:1-60`: the only other file listing process-starting tests.

## Working copies

`.runs/review-correction-1/` under the worktree held the outputs of the checks above (`fc.txt`, `ci.txt`, four `*.mjs.txt`, `quality.txt`); removed before returning. No worktree, clone or screenshot was made. `.runs-npm.log` at the worktree root was untracked before this review and is not mine; left.

## Unread material

- `guidelines/coding.md` and `guidelines/testing.md`: read the changed sections (`coding.md:345-370`, `testing.md:401-420` through the diff) and not each file whole; the correction changes stated facts in one rule of each, and I compared those with the code.
- `tests/transport.test.mjs`: read `:222-231`, `:945-975`, `:1065-1095`, `:1300-1320` of 1440.
- `tests/view/page-setup.mjs`: read `:1-40` (imports), `:97`, `:258-300`.
- `tests/view/login-card-focus.test.mjs`: read `:1-20`, the diff and the `forms(` uses.
- `src/browser/view/controls/react-tutorial-step.tsx`: read `:1-30` via the diff, `:230-300`, `:365-400`, `:520-545`.
- `guidelines/styleguide-browser-view.md`, `src/browser/AGENTS.md`: not read; the change in `browser-view` is comments only and touches no look or behaviour.
- `reports/correction-1-measurements.txt`, both `*node-memory-perfile.txt`, the remarks, the correction report, `fix.md`, `SKILL.md`: whole.

## Searches not found or unclear

- The handoff says "the request's list"; the handoff does not name the file. I took `request.md` of the cycle, sections "Minor findings" and "Findings outside the task's scope", which match the remark's wording.
- Exit codes of the saved-game measurement runs: not found in `reports/correction-1-measurements.txt` (empty `exit=`).
