FAIL 7405ddd25b38e31e5ee962c6368fc9e9b7dd59c8

Review of the whole change, range 80866e7c..7405ddd2. Two blocking findings, one Minor, none out of scope. One author, no plan, so no slice is named.

## Critical

None.

## Important

### I1. The scroll scenario passes when the bar of tabs scrolls out of the window

- **Place:** `tests/browser/screen-acts.test.mjs`, `scrollUnderTabs` and `tabsScrolled`; the test "every screen longer than the window keeps each tab in sight on top and open to a tap as it scrolls".
- **What is wrong:** `tabsScrolled` leaves out every tab outside the window. When the bar leaves the window, each height gives an empty list, `covered` stays empty and the loop that taps runs over nothing, so the test passes with no check made. The only guard, `long > 0`, counts long screens and not tabs seen.
- **Why it matters:** the name of the test says "keeps each tab in sight", and its `decision:` line quotes D-276 "The bar of tabs stays at the top of the window while the content under it scrolls". That sentence can be false on every screen while the test is green. The stylesheet test cannot stand in for it: whether a sticky bar really sticks depends on its ancestors, which only a browser shows. D-75 and the skill `loop2-play` now tell people that the permanent tests hold the tabs while a screen scrolls. The task's words "każda widoczna zakładka" let an unseen tab of a wide bar be skipped, not every tab at once.
- **Evidence:** in a worktree of the head, `.tab-bar` in `src/browser/styles.css` changed from `position: sticky` to `position: relative`, `npm run build`, then `node --test --test-name-pattern "longer than the window" tests/browser/screen-acts.test.mjs`: **pass, 1 of 1**. With one line added after `seen` is read, `for (const [step, all] of seen.entries()) assert.ok(all.length > 0, …)`, the healthy game passes, and the broken game fails with "character tab 1: no tab in sight at 480 of 930". The replacement was made with `reports/review-whole-replace.mjs <file> <old> <new>`.
- **Mend:** require at each height at least one tab in sight, better the bar at the top of the window, with a message that names the screen and the height.

Contradiction: no

### I2. The check of the instruction files gives three new warnings

- **Place:** `guidelines/testing.md:465`, the *Files* line of the recipe `browser test`.
- **What is wrong:** `python -B .the-way/instruction-files/check_instructions.py` reports `WARN dead-path` for `local-game.mjs`, `known-game.mjs` and `screens.mjs`, "does not exist". The base has 0 warnings, the head 3. The author's report names the count and does not mend it.
- **Why it matters:** the repository keeps this check at no warning, and the method of this review grades a warning Important and in scope. Standing warnings hide the next real dead path.
- **Mend:** write the paths whole, `tests/browser/local-game.mjs` and so on.

Contradiction: no

## Minor

### M1. The reason the local game did not start is lost in a fresh checkout

- **Place:** `tests/browser/local-game.mjs`, `directory()` as `stop()` calls it from the `catch` of `startLocalGame`.
- **What is wrong:** where the start ends before it makes its directory, `.runs/local-start` may not exist. `readdirSync(STARTS)` then throws inside `stop()`, so the error that carries the output of the start is never thrown.
- **Why it matters:** the run still fails, but the author reads `ENOENT … scandir '….runs\local-start'` in place of the cause. `README.md` now names `openssl` as needed for these tests, and its absence on a new machine or runner is this very case.
- **Evidence:** worktree of the head with no `.runs/local-start` and a PATH holding only Node: `Error: ENOENT: no such file or directory, scandir …`. With the empty directory made first, the same run says `openssl was found neither on PATH nor beside Git`.
- **Mend:** let `directory()` give `undefined` where `STARTS` does not exist.
- Within the task.

## The task, item by item

- **1, 2, 3:** met. The run is in `node --test`; `playwright-core` is exactly 1.66.0, a development dependency, and the lock file's integrity equals the registry's; it has no install script, so `npm ci` downloads no browser, and `npm prune --omit=dev` keeps it out of the image. The gate order, the download only where needed, the one sentence and one file at a time are held by tests. After a failed launch of the browser no server and no directory of the start stayed.
- **4 to 8:** met. The state holds every action and condition of the data, all 28 items, six groups of rules with 2 to 10 rules, and loads whole; its game is 20,388 bytes, under the 64 KiB of D-104. The two exceptions of the measure are named with their decisions.
- **9:** met by its letter; see I1.
- **10, 11, 12:** met. I also saw the landing of the dragged rule fail in the computer layout, which the author had seen only in the phone layout.
- **13, 14, 15:** met. No content of the game is named but the first map; both kinds of console line and `pageerror` fail a page; no test retries.
- **16, 17:** met; the two copies of `phone-measure.js` are byte-equal and the tests read one of them.
- **18:** met, save I2. **19:** met.
- **Settlements 1 to 7:** all recorded where the task says. The rationales of D-75 and D-88 say that the adviser, not the game's author, derived the end of the wait, as the task asks.
- **Acceptance:** the 10 runs on GitHub, the time there and the request's description are the orchestrator's; not judged here.
- **Reserved choice:** the library was settled by the task (P2); none taken beside it.
- **Code made to pass a test:** none; `src/` has no change.
- **Author's own-work check and walk:** "no walk" agrees with the change, since no file of `src/` changed. The own-work check missed I1.
- **Changed invariant test:** `tests/quality/test_node_test_selection.py` (`node-test-selection`), only its quotation of D-405; its assertions are the same.

## Trust boundary

- `package-lock.json`: one package added, from `registry.npmjs.org`, with an integrity equal to `npm view playwright-core@1.66.0 dist.integrity`.
- `.github/workflows/tests.yml` is unchanged: event `pull_request`, read-only token, no secret. The new code of the run downloads and starts a browser under that same token.
- The download comes from Playwright's own hosts for the revision the pinned library names; the part map records it as untrusted. The arguments of the installer are fixed and take no input from outside.
- The game and its server listen on 127.0.0.1 at a port the system picks; certificate errors are ignored only in the test's own contexts.

## Structure

- `change_file_sizes.py`: 22 files, +1604 lines; the largest new file is `tests/browser/screen-acts.test.mjs`, 286 lines; `phone-measure.js` 44 to 179; `scripts/test.py` 90 to 125.
- `node tests/quality/eslint-size-rules.mjs` on the head: 0 functions and files over a threshold in 771 files. Since the head has none, nothing was pushed over; I did not run it on the base.
- No dead code, no name made false and no repeated code found.

## Declined to judge

- The time of the step on GitHub and whether its runner has the libraries Chromium needs: the orchestrator's 10 runs show both.
- The look of the screens: no file of `src/` changed.

## Checks

| Check | Result |
|---|---|
| `node --test --test-concurrency=1 tests/browser/*.test.mjs`, worktree of the head | exit 0, 32 of 32, 118 s |
| the scroll scenario with the bar not sticky | passed though broken: I1 |
| the same with the added assertion, healthy and broken | passes, then fails |
| the landing of a dragged rule broken, computer layout | fails, as it should |
| start with no `openssl`, with and without `.runs/local-start` | M1 |
| browser missing at launch | fails; no server and no directory left |
| installer with the network cut, browser present / absent | exit 0 / exit 1 |
| `reports/review-whole-probe-state.mjs <root>` | state complete and loads whole |
| `npm test -- tests/quality/test_test_gate.py` | exit 0, 16 tests, 55 s |
| `npx eslint` on `tests/browser scripts .claude/skills/loop2-play`; `npx prettier --check tests/browser` | exit 0 |
| `foundation_check.py` in the reviewed worktree | 0 errors |
| `check_instructions.py` in the reviewed worktree / on the base | exit 0, 3 warnings / 0 warnings |

Not run: the full `npm test` (CI is the gate); the browser step on Linux (the orchestrator's); the mutation tests (D-94: no simulation code changed). No check ran longer than 15 minutes. Free memory was 7.8 GB or more before the browser runs for which it was read; it was not read again right before the first one, about eight minutes after a reading of 8.7 GB.

## Reach beyond the dispatch

- `src/browser/view/run-screen.tsx`, `tabs-area.tsx`, `controls/react-tab-bar.tsx`, `styles.css`, `knowledge-screen.css`: how the bars of tabs stand, for I1.
- `scripts/local-start.mjs`, `Dockerfile`, `.dockerignore`, `.github/workflows/tests.yml`: the start, the image and CI.
- The search for other places that state what changed, repeated by the old names of the lists, the levels, "real browser" and the end of the wait: no place left behind.

## Working copies

All under `.runs/review-whole/`: `head` (worktree of 7405ddd2), `base` (worktree of 80866e7c), `w` (scripts) and the index of decisions. All removed. Kept in `reports/`: `review-whole-replace.mjs`, `review-whole-probe-state.mjs`.

## Unread material

- **Decisions read whole from the log: 2** (D-690, D-691) of the 47 the index lists in full. The others the change alters (D-75, D-81, D-83, D-85, D-88, D-89, D-264, D-396, D-405, D-417) I read in their binding sentences in the index and in the changed lines of the diff, not whole. Of D-209, D-211 and D-276, which the tests cite, I read the binding sentences and part of *Verification*. The method asks for these whole.
- `guidelines/styleguide-browser-view.md`: only the changed passages; no file of `browser-view` changed.
- `guidelines/testing.md`: the end of the permission table under Trust boundaries and what follows it up to Mutation testing not read; the rest read.
- `guidelines/coding.md`: the last section, on commands of the operator, not read to its end.
- The invariants: only `node-test-selection` read.

## Searches not found or unclear

None.
