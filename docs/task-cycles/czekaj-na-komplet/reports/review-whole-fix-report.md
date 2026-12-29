PASS 7559bba9ca57d944e12e821b89c9aac1bf24d9b7

# Review of the fix of the whole change, range e9ed291ed..7559bba9c

17 of 17 findings fixed. New: 0 Critical, 0 Important, 0 Minor in the fix; 1 Minor note outside the fix diff.

## The findings of the findings file

| # | State | Evidence |
| --- | --- | --- |
| 1 | fixed | D-246 speaks of a `text` line; the stopped line stands in `danger`. The new test of `waiting-report.test.mjs` fails when the stopped line changes for a wait. |
| 2 | fixed | The example is gone from D-179; tests with `decision:` lines hold what it described. |
| 3 | fixed | D-244 and the comment in `waited-things.ts` say "wears out". |
| 4 | fixed | The Rationale of D-246 adds "and when it sets off after waiting". |
| 5 | fixed | D-246 says "as D-244 gives" and derives from D-244. |
| 6 | fixed | `textKeys` stands in `document-checks.ts`, unchanged in its body, with a test and in the list of `guidelines/coding.md`; no re-export. |
| 7 | fixed | The history is gone from the header of `carried-closing.ts`. |
| 8 | fixed | D-546, *Verification*, names only the unsaved changes of a death as unchecked. |
| 9 | fixed | The negative moment, the moment that is no number and the largest seed have cases. Breaking the bound of the moment and the bound of the seed each made the file fail; the author had not seen the seed test fail. |
| 10 | fixed | `readableWait` uses `uint32` of `saved-game.ts`; a refusal it throws is caught by `orNothing` as before. |
| 11 | fixed | `coding-saved-game.md` names `waiting` with `run: null` in both places, as the load reads it. |
| 12 | fixed | D-241 names no waiting loop as unchecked. |
| 13 | fixed | See the next section. |
| 14 | fixed | A test of the words on the tile; it fails with the words removed. |
| 15 | fixed | `enterActive` holds the whole condition for both buttons, its comment says so, and the header of `headquarters.tsx` says "that can be sent". |
| 16 | fixed | The parts of the window that do not scroll are observed. They stand for the whole life of the window, so taking them once at the start is enough. The walk of the author shows the property equal to the measured height in both layouts. |
| 17 | fixed | Doc lines wrapped with their words unchanged; `lacksWholeSet` is gone, and `send` and `restart` ask `waitsForWholeSet` the same question with the same height and chest. |

## The parts taken off the unchecked lists

The risk of finding 13 was a part called checked that no test holds. I went through each *Verification* the fix cut and matched each removed part with a test of the branch by its title and its `decision:` line, not by breaking the code for each. None was left without one. D-207 rests on one test, of a catch-up, while the entry also names a reading of the clock; both go through the one function `take` of `state-store.ts`, so the test covers the shared condition.

## Findings

### Critical

none

### Important

none

### Minor

1. **Outside the fix diff: „Zakończ” stands lower than „Restart” in the end window while the sentence of the missing things stands**, centred on the button and its sentence together. `src/browser/view/end-window.tsx`, `EndWindowButtons`, and its styles. The author of the fix saw it in the browser and did not know whether it is intended; I did not look at it in a browser. Appearance alone.

## Declined to judge

- The new clause of D-246, *Rejected*, that what was weighed for the stopped line is unknown: it is an honest record of a gap, not a rule.
- The 5 s limit of a catch-up (D-247): outside the task, named in the review of the whole change.

## Checks

| Check | Result |
| --- | --- |
| `git rev-parse HEAD`; `git status --short` | 7559bba9c at start and end; clean at the start and after the breaks. At the end six files stood changed and uncommitted (`foundations/decisions.md` and five test files), which no command of mine wrote: another agent works in the worktree. They are not reviewed; my build and tests ran in a worktree of the commit, but the search of the text and the reading of `foundations/decisions.md` late in the review were in the shared one |
| `npm ci`, `npm run build`, through the queue, in a worktree of the head | exit 0 |
| `node --test --test-concurrency=2`, 29 files of `tests/sim` and `tests/view` | exit 0, 558 of 558 |
| 10 breaks by hand, `reports/review-whole-fix-mutants.mjs`, run from a built worktree | all 10 caught |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| `tests.quality.test_function_and_file_size`, `tests.quality.test_guideline_tables` | OK |
| `npx eslint src/browser tests/sim tests/view` | exit 0 |
| `npx prettier --check src/browser guidelines tests` | clean |

Not run: StrykerJS (the orchestrator runs it); `npm test` and the full gate (forbidden); a browser (the walk of the author was read from its output).

## Checks longer than 15 minutes

none

## Reach beyond the dispatch

none

## Working copies

`.runs/review-fix/wt`, worktree of the head, and its directory: removed, `git worktree prune` run. The script of the breaks stays in `reports/`.

## Unread material

none; the fix diff, the findings file and the fix report were read whole.

## Searches not found or unclear

none
