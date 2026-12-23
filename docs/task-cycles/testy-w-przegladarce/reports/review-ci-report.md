PASS 5c158a3c51daf3820f98b135064101834d0f13d7

Review of the fix of the red GitHub run, range 905abf80..5c158a3c (1 file, +19 -12). C1 is fixed. One new Minor note, outside the fix diff.

## Finding of the file

- **C1 — fixed.** A tab is asked for only at the heights where the bar's right place lies wholly in the window; the place of the bar is still held at every height.
  - On Linux: run 51374363359 on GitHub, on a commit whose parent is 5c158a3c and which adds only `.github/workflows/browser-repeat.yml`, has 10 of 10 jobs green, 1 min 25 s to 2 min 3 s each. The red run 51371275311 shows the message of the findings file.
  - Here: the healthy game passes as it is and with a line height of 1.9, the case the fix report gives as failing before.
  - The check does not run over nothing: once the page is scrolled past the bar, its place is 0 and lies in the window. The fifth break below shows it failing alone.
- The second mend, reckoning from the height the page reached, is sound: the place asked for still comes from the page's scroll and the bar's start, not from where the bar stands.

## Does the scenario still fail on a broken game

Each break was a rule added to the built stylesheet of my working copy, then the scroll scenario was run.

| Break | Result |
|---|---|
| bar not sticky | fails: `character, the tab 2, … scrolled by 440 px: the top of the bar of tabs` |
| bar not sticky, line height 1.9 | fails, at 480 px |
| `overflow: hidden` on the ancestor of the bar of Wiedza | fails: `knowledge, the tab 1, … 280 px` |
| content of every screen cut at the window | fails: `a screen with tabs is longer than the window` |
| tabs moved out of a bar that stays | fails: `no tab in sight` |
| `html { overflow: hidden }`: a finger can no longer scroll the page | **passes**, see M1 |
| `html, body { overflow: clip }` | **passes**, see M1 |

## Critical, Important

None.

## Minor

### M1. The scenario does not see a page the player cannot scroll

- **Place:** `tests/browser/screen-acts.test.mjs`, `tabsScrolled` and `barScrolled`, which scroll with `scrollTo`.
- **What is wrong:** `scrollTo` moves a page whose root has `overflow: hidden`, though a finger or a wheel does not. A game whose page is locked so passes.
- **Why it matters little here:** item 9 of the task asks what lies over the tabs after a scroll, not whether the player can scroll. Such a lock on every screen would show at the first look.
- **Not from this fix:** the test of 905abf80 passes under the same break. The issue lies outside the fix diff and blocks nothing.
- **A possible mend:** scroll once with a real gesture, as the drag scenario sends its finger, and require that the page moved.
- Outside the task: item 9 does not ask for it.

## Declined to judge

- Whether the taller text of Linux is what moved the bar: the fix report calls it an inference, and the mend does not hang on it.

## Checks

| Check | Result |
|---|---|
| `node --test tests/browser/screen-acts.test.mjs`, worktree of the head | 5 passed, 0 failed |
| the scroll scenario, healthy with line height 1.9, and under the seven breaks | as the table gives |
| the test of 905abf80 under `html { overflow: hidden }` | passes |
| `gh run view` of 51371275311 and 51374363359 | red with the known message; 10 of 10 green |
| `npx eslint tests/browser`, `npx prettier --check tests/browser` | no report; all files formatted |
| `check_instructions.py`, `foundation_check.py`, reviewed worktree | 0 errors, 0 warnings; 0 errors |

Not run: the full `npm test` (CI is the gate); the other two browser files here (unchanged by the fix, and green in the ten jobs); `ci-red-metrics.py` as a whole. No check ran longer than 15 minutes. Free memory before the browser runs: 11 GB.

## Reach beyond the dispatch

- The two runs on GitHub, read with `gh`: to see the failure and the mend on Linux.

## Working copies

`.runs/review-whole-3/head` (worktree of 5c158a3c), removed with its directory.

## Unread material

None of this dispatch.

## Searches not found or unclear

None.
