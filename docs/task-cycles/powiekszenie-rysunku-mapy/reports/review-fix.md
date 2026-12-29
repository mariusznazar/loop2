PASS e5605d8d4b348cedae3e2b9c0a597a8c66fc4cab

Review of the fix, `54455f7043d2b99f951883e9f00c5e13859ed943..e5605d8d4b348cedae3e2b9c0a597a8c66fc4cab`, one commit, two files.

## Findings of the findings file

1. **Important, no test holds that leaving the screen closes the window of the large map: fixed.** The new case of `tests/view/map-window.test.mjs` (line 390) builds the game with `createGameView`, opens the window, follows the address to Siedziba and reads that the window is gone, then goes back and reads that none stands. I removed `runScreen.leave();` from `src/browser/view/run-entry.ts` of a working copy and rebuilt it: the new case alone failed, at line 421, the check after leaving, and the other 11 passed. With the line in place all 12 pass. *Verification* of D-1100 needs no change, since this part is now tested.
2. **Minor, the comment of the phone block does not name D-396: fixed.** `src/browser/run-screen.css:1598` names it. The rules of the block are unchanged.

## New findings in the fix

**Minor (not blocking), 3. The new case writes a helper that already exists.** `tests/view/map-window.test.mjs:363-386` defines its own `fakeAddress`. `tests/view/page-setup.mjs:363` exports one with `hash`, `go`, `replace`, `reload`, `onChange` and `follow`, everything the case uses. Importing it would take about 24 lines off the file and leave one stand-in fewer to change when the address gains a method. Other test files of the directory hold copies of their own too, so this follows a habit already there; those are outside the task.

**Declined to judge:** none.

## Checks run

In a working copy at the head of the fix.

| Check | Result |
| --- | --- |
| `npm ci`, `npm run build` | exit 0 |
| `node --test --test-concurrency=2 tests/view/map-window.test.mjs` | exit 0, 12 pass |
| The same with `runScreen.leave();` removed from the source and the copy rebuilt | exit 1, the new case alone fails, as it should |
| `npx eslint tests/view/map-window.test.mjs` | exit 0 |
| `npx prettier --check` on both changed files | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `python -B -m unittest test_function_and_file_size` in `tests/quality` | OK, 2 tests |

**Not run:** the full gate `npm test` (the handoff forbids it here; CI runs it); the other view tests and `tests/browser`, since the fix changes one test file and one CSS comment. The fix report gives all of `tests/view` as passed; I did not repeat that run.

No check ran longer than 15 minutes.

**Reaches beyond the dispatch:** none.

**Working copies:** `.runs/review-whole/head`, removed with `git worktree remove --force` and `git worktree prune`, and `.runs/review-whole` deleted. The reviewed tree is clean at the head.

**Unread material:** none.

**Searches not found or unclear:** none.
