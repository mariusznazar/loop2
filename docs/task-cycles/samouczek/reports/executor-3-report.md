Status: done
# Report of slice 3 — the screen of a map run without the old hints (executor-3)

## Status and commits

- **Status:** done
- **Commit:** `5bb697a1` `refactor: :recycle: the screen of a map run holds no hint of the old tutorial` on `task/samouczek`, on top of `ce7772fb`. Not pushed.
- **Files changed (added / removed lines):**
  - `src/browser/view/run-screen.tsx`: 1 / 73
  - `tests/view/hints-run-screen.test.mjs`: 0 / 423 (deleted with `git rm`)
  - `tests/view/run-screen-phone.test.mjs`: 6 / 115

## What changed

- `run-screen.tsx`: removed the imports of the hints' data (`HINTS`, `HintId`, `HintPlace`), of `ReactHints`, of `useStandingHints`, and the types `HintTracker` and `StandingHint`; removed the optional prop `hints` of `RunScreenControls` and the type `ScreenHints`; removed `hintStacks` and `HintStack`; removed from `RunScreenView` the tracker read, the standing hints, the stacks, the `HintStack` under the header, and the `underNow` and `underCells` props passed to `WorldArea`. The header comment's paragraph about the hints was removed. The layout rules, the program panel placement and the window logic are untouched.
- `hints-run-screen.test.mjs`: deleted.
- `run-screen-phone.test.mjs`: removed the section „the hints of the program's column” (former lines 595–678) with its helpers `drivenSizes` and `twoRulesSent`; removed the imports `HINTS`, `restoreHints`, `createHintTracker`; in `phoneScreen` removed the option `hints`, the tracker, the recorder `recorded`, the `calls` list and both `...(hints ? { hints: recorded } : {})` spreads (on the controls and on the panel options); the JSDoc of `phoneScreen` was reworded to match.

## Checks

Each check was run from the worktree root; the `npm test -- <file>` runs build the game first.

| Check | Exit | Result |
|---|---|---|
| `npm test -- tests/view/run-screen.test.mjs` | 0 | 25 pass, 0 fail |
| `npm test -- tests/view/run-screen-phone.test.mjs` | 0 | 11 pass, 0 fail |
| `npm test -- tests/view/run-screen-phone-acts.test.mjs` | 0 | 9 pass, 0 fail |
| `npx eslint src/browser/view/run-screen.tsx tests/view/run-screen-phone.test.mjs` | 0 | clean (no unused imports left) |
| `npx prettier --check src/browser/view/run-screen.tsx tests/view/run-screen-phone.test.mjs` | 0 | clean |

Logs of the runs are in `.runs/executor-3-run-screen.test.mjs.log`, `…/executor-3-run-screen-phone.test.mjs.log` and `…/executor-3-run-screen-phone-acts.test.mjs.log`. Each run took about 3 to 7 seconds; no check was long.

- No failing test, so no base measure was needed. No test was made to pass outside the slice.
- The full gate (`npm test` with no file) was not run, as the handoff says.
- The foundation check was not in the slice's *Checks* and was not run.

## Own-work check

- **Requirement:** `run-screen.tsx` holds no hint of the old tutorial, and no change a player sees. Test names of the slice's own check: the three test files above.
- **Check:** `rg -n "hints|Hint|HINT" src/browser/view/run-screen.tsx` returns nothing after the change.
- **No player-visible change:** `src/browser/view/run-entry.ts` builds the `controls` of `createRunScreen` at line 120 without any `hints` key, and `game-view.ts` does not pass one either. So in the running product the removed `HintStack`s already drew `null` (their `tracker` was `undefined`), and the removal draws nothing new or different. This comes from reading the code; I did not run the game in a browser, and no walk was needed (see below).
- **Walkthrough:** the slice alters no behaviour a user sees, so I did not read `walkthrough.md` or `ui_check.md` for it, and no screenshot was taken.

## Other places that state what changed

- Searched the tracked files (excluding `.the-way`) for `hints-run-screen` and `run-screen-phone.test`: no other reference to the deleted file.
- Searched the tracked files for the run screen's hint wording: found these places outside my *Change*, named but not changed:
  - `src/browser/view/world-area.tsx`, lines 21 and 74–76 and 95–96, 112, 119: the comment says the screen draws the hints under „Teraz” and under the body row cells, and the `underNow` and `underCells` props of `WorldArea` (they are optional `ReactNode`s, so the removed call site does not break the types). The props are now unused by any caller. Not my *Change*; left for the slice that owns `world-area.tsx` and its props.
  - `src/browser/view/now-rows.tsx` (line 141 comment and the `underNow` prop) and `src/browser/view/body-row-cells.tsx` (`underCells`, line 55 and 287): the same props, now without a caller from the run screen. Left as they are.
  - `guidelines/styleguide-browser-view.md`, line 1674 (the list of files of the screen Przejście): names `src/browser/view/controls/react-hint.tsx` as the hint frame of the screen. Left as it is; the styleguide rules on the run screen's stacks are for the later slices (the handoff says the rules in `src/browser/run-screen.css` stay for slices 4 and 5).
- `src/browser/view/program-panel.tsx` (its header comment lines 10–16 and the `hints` option near lines 92–104 and 351, and the D-517 reference near line 433): not changed; the handoff gives those to slice 6.
- Nothing else in the tracked files states the removed stacks.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–1350 of 1748 whole. Lines 1351–1748 were not read. This is the rest of the file, which the handoff names as read whole, so the reading is partial; the rules the slice touches (the run screen, the stacks, the hints' places) are in what I read.
- `.runs/task-cycles/samouczek/task-frozen.md`: read lines 38–45 only (the handoff names line 42); the rest was not needed for this slice.
- `tests/view/run-screen-phone.test.mjs`: read lines 1–45, 115–240 and 590–690 as the handoff names; the rest was not read, only grepped for the names of the removed parts.
- `src/browser/view/run-screen.tsx`: read whole.
- `.the-way/task-cycle/change/slice.md`, `.the-way/task-cycle/change/SKILL.md`, `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`: read whole.
- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: not read (the slice alters no behaviour a user sees, as above).
- `guidelines/styleguide-browser-view.md` section „Visible focus”, „Contrast of every pair”: read in the 1–930 part; not touched by the change.

## Searches not found or unclear

- The handoff says `src/browser/run-screen.css` rules of the stacks stay for slices 4 and 5; I did not open that stylesheet, as it is outside my *Change*.
- In production the run screen never receives a tracker (see the own-work check). The slice's Goal speaks of "the reading of the tracker" as if the screen drew hints in production; the code shows that path was already dead in `run-entry.ts`. The orchestrator may want to confirm this against slice 1's report, which I did not read.
- The deleted test file held a `decision:` line quoting D-482 („A hint counts as shown once it has stood on the screen”) for the count of hints on the run screen. Removing the test removes that line's test; the same decision is quoted by the remaining tests of the hint tracker or the program panel, which I did not check. The orchestrator's full gate and foundation check will show whether any quote now lacks a test.

## Reaches beyond the handoff

- Read `src/browser/view/run-entry.ts` around lines 120 and 225–260, and grepped `game-view.ts` and `run-entry.ts` for `hints`, to confirm the production controls carry no tracker. Reason: to make the own-work check and the no-visible-change claim.
- Read the styleguide's rules as the handoff names them (the whole file is 1748 lines; see unread material).

## Defects left uncorrected

- None found in my slice. Named items above are outside the slice's *Change* and were not changed.

## Working copies

- None made. The only files I left in the worktree's `.runs/` are the three test logs named above, which are ignored by git.
