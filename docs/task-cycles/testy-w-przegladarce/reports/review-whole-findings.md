# Findings of the review of the whole change (round 1)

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

