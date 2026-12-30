FAIL 3bba6534e3ff79226789f39c150f5f8fa76534d3

Review of the whole change, `b287155ad..3bba6534e`.

## Findings

### Critical

None.

### Important

**I1 (blocking, within the task; slice 4, commit `1f642366f`). The new browser test breaks the blocking ESLint rule, so the required test run is red.**

- Place: `tests/browser/screen-layout.test.mjs:352`, `const width = await page.evaluate(() => innerWidth);`.
- What is wrong: ESLint reports `352:45 error 'innerWidth' is not defined no-undef`. The configuration gives these files no browser globals; the neighbouring tests read them from `globalThis` (`tests/browser/credits-window.test.mjs:27`, `tests/browser/local-game.mjs:246`, `:269`, `:282`).
- Why it matters: it breaks the invariant `eslint-source-rules` (D-29, `guidelines/coding.md`, "Linter"), and the change cannot be merged while the run fails.
- Evidence: `npx eslint tests/browser/screen-layout.test.mjs` on the head, exit 1, that one error. The same error fails `test_eslint_source_rules` in part (2) of GitHub run 52705506512, whose conclusion is `failure`. The slice 4 report lists Prettier only and says `tests/quality` was not run; ESLint was not run.
- Way out: read the width as `globalThis.innerWidth`, with no silencing comment.

### Minor

**M1 (within the task; slices 3 and 5 and the Foundation entries). Two *Verification* fields say a test is missing that now stands.**

- Places: `foundations/decisions.md`, D-302, *Verification* ("No invariant and no test checks the sentence of a map that asks that those fed stay fed" and its pair), and D-131, *Verification* ("the count of those fed at a discard", with „Porzuć zmiany” in its pair).
- The tests stand: `tests/view/rule-editing.test.mjs`, the two cases on a map that asks that those fed stay fed (rule and group), and `tests/sim/fed.test.mjs`, "discarding the copy's rule changes ends the count of the fed, …".
- Graded Minor and not blocking because the binding sentences agree with the code and the cycle gives this correction to its return step, which follows this review. It has to be made there: left in place after the return step, it would be an Important finding.

**M2 (within the task; slice 5). A doc comment runs far past the width of its paragraph.** `src/browser/view/rule-editing.tsx:341`, "is the copy, which names the count of an order, of extraction or the time of those fed too where the map asks for one (D-302), the". Reading only; Prettier does not wrap comments.

## Declined to judge

- With the sheet „Autorzy grafiki” open, a step of the first visit now lies over it, dims it, and the sheet covers part of the lit element (seen by executor 2). It follows from what point 4 asks, and the look of hints is out of the task's scope. The sheet can still be closed. Worth a mention to the human in the merge request.
- The function editor (`src/browser/view/function-list.tsx:351`, `copy={false}`) shows no sentence about zeroing. It comes from `main` (PR 308), and D-302 speaks of the rule panel of the copy.
- Three surviving mutants of the refusal in `feedLanded` and one in `portionGivenEvent` (see Checks): the condition was moved word for word and had no test before the move.
- „wędrowców” in the sentence of point 8 fits only today's one map with those fed; the task settles the words (its question 2).

## Against the task

- Point 1: met. `landUse` only calls `feedLanded`, whose body is the old branch.
- Point 2: met. `usedHere` only calls `portionGivenEvent`; the condition is the old one.
- Point 3: met. `withNoPlace` answers in all three places, with the same `otherwise` in each as before.
- Point 4: met. Reproduced by executor 2, fixed, guarded by two tests; the table for the merge request is in the slice 2 report. The mark of a hint's scroll ends at `scrollend` or at the player's act.
- Point 5: met. `zeroedProgress` is called by both places; `made-here.ts` no longer names the count of those fed. After the merge, the edits of functions in a map run reach it through `withCopyReplaced`.
- Point 6: met. The removed condition refused nothing: `campProgramFor` keeps a cooking only where a skill of the character's archetype grows it and its branch is bought, which is what `cooksAt` asks.
- Point 7: the behaviour is met; its test carries I1.
- Point 8: met, at a rule and at a group; the other sentences are unchanged.
- The saved game has no new version: no file of the save is in the diff.
- The merge of `main` and the change hold together; nothing found between them.
- `src/browser/sim/character.ts`, outside the *Change* of slice 1: the two helpers `using` and `without` moved unchanged, and both `landing.ts` and `fed.ts` use them. A sound place, no copy, no import circle.
- No reserved choice is taken, no screenshot is committed, no invariant test is changed. No code made only to pass a test was found.

## Structure

Sizes by `change_file_sizes.py b287155ad 3bba6534e`. Largest growth in product code: `fed.ts` 159 to 203 lines, `tutorial-reach.ts` 274 to 305, `character.ts` 150 to 168, `programs.ts` 790 to 800 (all lines; comments and blank lines do not count for D-425). The test of `function-and-file-size` passes on the head, so nothing stands over a threshold and no run on the base was due. No code without a user, and no new repeat, was found.

## Parts neither checked nor named

None. The altered sentence of D-302 is held by tests for each of its four sentences (`program-panel.test.mjs`, `rule-editing.test.mjs`, `extraction-words.test.mjs`).

## Checks the product gives this review

- Mutation testing of changed rules of `simulation` (`guidelines/testing.md`, "Mutation testing"): run once, on the changed statements of `fed.ts`, `programs.ts`, `landing.ts`, `run.ts`, `waited-things.ts` and `character.ts`, with seven test files (`fed`, `feed`, `feed-skill`, `streak-program-change`, `made-here-reset`, `copy-actions`, `waited-things`), 2 processes. Exit 0, 16 s, 45 mutants, 41 killed, 4 survived. Survivors, all in `fed.ts`: three at line 180 (the refusal where nobody is fed or no portion is left) and one at line 201 (`landed === before`). Class: behaviour not worth fixing in a test in this task. `feedRefusal` refuses the action at its start in the same cases, I found no way for a running game to reach the landing in them, and the code is moved, not new. The guidelines also ask for this run before code is moved, by the one who moves it; the slice 1 report says no mutation probe was made.
- A change of a screen read in the phone measure in states other than the measured ones (styleguide, "Nothing scrolls to the side …"): not run by me. The new test measures both screens with the long name.
- Real browser events, by hand after a change (D-88): the walk of executor 2 covers them; I checked only the platform's part, below.

## Checks run

| Check | Result |
|---|---|
| `npx eslint` on the changed `.ts`, `.tsx`, `.mjs` files | exit 1, the error of I1 only |
| `npx prettier --check` on the same files | clean |
| GitHub run 52705506512 on the head | `failure`. Parts 1, 3 and 4 passed, part 4 with the browser tests, the new case of the long name among them. Part 2: its Node tests passed, `tests/quality` ran 128 tests with 1 failure (I1), 5 skipped as Windows only |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0 |
| `npm test -- tests/sim/fed.test.mjs`, `tests/view/over-screen.test.mjs`, `tests/view/rule-editing.test.mjs`, each on its own | exit 0 each |
| Scratch page in headless Chromium at 360 x 740: `scrollTo` with smooth and with instant scrolling, a mark taken off at `scrollend` on `window` | every `scroll` event came before `scrollend` (29 smooth, 1 instant), the mark was gone after it; a `scrollTo` that moves nothing fires no `scrollend`, so the mark then waits for the player's next act |
| Stryker | above |

The tests ran in the reviewed worktree, which stood clean at the head and was changed in nothing git tracks.

Not run: my own walk of the game in the browser for points 4, 7 and 8 (verified by the reports, the tests and the code); the `sweep` proofs of slices 1 and 3, which I took from the reports. No check of mine ran longer than 15 minutes.

## Reaches beyond the dispatch

None beyond my own selection.

## Working copies

- `.runs/review-whole/` (decision index, logs, the scratch page): removed.
- `.runs/stryker/` (the report of Stryker): removed.
- Not mine, still there under `.runs/` of the worktree: `base/`, `executor-3/`, `executor-3-fed-before.log`, `foundation/`, `local-start/`, `overlays/`, `planner/`, `sweep-after/`.

## Unread material

Decisions read whole: 9 of the 50 listed in full in the index (D-302, D-131, D-1097, D-396, D-126, D-1091, D-1130, D-136, and D-479, reached from the code).

- The index: 50 decisions in full (sections "Rule panel and the signs of a rule" and "Tutorial" and the decisions named by the task and the tests) and 533 by heading. Most of the full part was read; the decisions of the rule panel after D-1111 were not all read, and the end of the list of headings was cut off in my reading.
- `guidelines/styleguide-browser-view.md`: not read whole. Read: the rules on the two layouts, on scrolling to the side, on touch, on checking both layouts, on names typed by the player, on focus, and on a block over the screen, and the start of the rule on the program editor.
- `guidelines/coding.md`, `coding-simulation-module.md`, `coding-browser-module.md` and `testing.md`: read whole.
- Invariants: the sentences of those of the touched parts were read from a list cut off near its end; streak-program-change, saved-program-edit, copy-save, trip-plan-progress, simulation-import-cycles, new-mechanic-entries, simulation-inputs and function-and-file-size whole.
- Glossary: searched only, no entry read whole. Part map: browser-view and simulation read.

## Searches not found or unclear

None.
