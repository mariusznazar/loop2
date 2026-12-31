PASS 7930d9bb353afaf9aecc843fb302c20d11a30081

Review of the return step, `c839ff90aaefba5b3721a1d1d32eca37edc28dfe..7930d9bb3` (one commit, no file of `src`). Read and checked in a worktree of `7930d9bb3`. No blocking finding, 1 Minor, 0 out of scope.

## Critical, Important

None.

## Minor

**M1. The return step leaves entries that define the program and the plan of a map run, but not of a journey, which now uses the same things.** Not caused by a line of this range; it is what the return step's comparison missed. Its report names no such place and says "None missed".

- `foundations/glossary.md:207`, "copy": "A copy is the program a map run carries out, taken … at the start of the map run, at a switch … or at the start of an earning loop … on which a map run restart carries on." `GameJourney` in `src/browser/sim/types.ts:942` has a `copy` of the same type, taken at the start of a journey, and „Restart” of a journey carries on it.
- `foundations/glossary.md:232`, "trip plan": "what a character takes into a map run and what it brings out of it". A journey takes and brings by the same plan.
- `foundations/glossary.md:34`, "camp program": a map program is one "by which a character acts in a map run or an earning loop". D-170 now has a character set off on a journey with it.
- `foundations/decisions.md`, D-164 (section "Programs: ownership, names and the copy"): "a manual map run or an earning loop carries out a copy taken at its start, except that a map run restart carries on the copy …, its unsaved changes included". That „Restart” of a journey keeps the program with its unsaved changes ("To do" 7 and question 5 of the task) stands in no entry found; D-200 gives only the skills. A test in `tests/sim/journey-run.test.mjs` holds the behaviour. The author's list of choices that stay in the questions table does not name it.

Why it matters: the tasks that save and show the journey build on "copy" and "trip plan" and find in the glossary only map runs. Why Minor: the entries are silent on the journey, no sentence forbids or contradicts what the code does, the change does not write these entries, and D-170 and D-200 give the neighbouring rules of a journey. Remedy: add the journey to the three definitions and one clause on its copy and „Restart” to D-164.

## What was checked and holds

- **D-1166.** "„Wyczuj” reveals" agrees with the code: `sensed` (`spells.ts`) sorts by distance alone, stably, over `tilesWithin`, which gives a journey's tiles by row and then column. „Przywołaj” uses `nearestRevealed` with `comesBefore`. The entry it departs from, D-25 ("the one earlier in the list of the map's tiles"), is now in *Relations*. This is the only binding sentence the range alters; both its parts, row and column, are held by `journey-tiles-run`, shown by breaking them.
- ***Rejected* of D-71, D-128, D-200, D-387, D-389, D-1166.** Agrees with the task: the way in D-200 and its cost are those of question 3; the others say what was weighed is unknown, and the task keeps no way not chosen for them. The derived way in D-71 is gone.
- **Part map.** "the journey and its world" is what `journey.ts` and `journey-world.ts` compute.
- **`guidelines/coding-browser-module.md:349`.** Agrees with `purchaseOpen` (a manual map run of any character, a journey of this one) and with `character-trees.tsx`, which disables both buttons by it.
- **The new assertions.** Each required behaviour, no expected value computed by the code: hunger, the values at the camp after „Zakończ” in the middle, the rank in the next map run, the picture band. The new `decision:` quotations match the entries word for word. The camp picture's test does not take a journey ended by the return; `journey-beside` holds that `isAtCamp` counts it as away.
- **The author's table of parts.** Tests were found by their `decision:` lines for the sentences of D-71, D-128, D-170, D-200, D-443, D-453, D-720, D-1010, D-1160 and D-1166. I did not open the tests the table names for D-290 and D-368, whose sentences this range does not alter.
- **The author's own-work check.** Its breaks of `camp-picture`, `journey-run` and `journey-tiles-run` were made again in kind; the hunger check, which it had not broken, was broken too and fails.
- **Saved game, trust boundary.** The range changes nothing of it: no file of `src`.
- No reserved choice, no changed invariant, no screenshot among the commits, no code made for a test. No walk is due, since the range alters no behaviour.

**Declined to judge:** none.

## Checks run

| Check | Result |
|---|---|
| `node <typescript-compiler>/bin/tsc -p tsconfig.browser.json` in the worktree of the head | exit 0 |
| `node --test --test-concurrency=2` on `tests/sim/camp-walk`, `journey-beside`, `journey-run`, `journey-tiles-run`, `tests/view/camp-picture` | 55 pass, 0 fail |
| `python reports/review-return-mutants.py`, run from a checkout with `dist/browser` built: 10 breaks, 1 of them also against a second set of files | 9 breaks fail the test file meant to hold them; the journey ended by the return passes `camp-picture` and fails `journey-beside` |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |

Not broken on purpose: the rank bought on a journey acting in the next map run; read only.

Not run: `npm run build` as a whole, since the worktree had no `node_modules` (the first try stopped on that) and the compile above was enough for these tests; ESLint and Prettier, which the author ran; the whole suite, by the limits of the handoff.

Commands over 15 minutes: none.

**Reaches beyond the dispatch:** `return_step.md` and `foundation_step.md` of the-way, for what the step owes; D-25, D-71, D-128, D-200, D-387, D-389, D-443, D-453, D-1010, D-386 and D-164 by search, to compare the corrected text and look for places missed; the glossary by "map run", which gave M1; `reports/author-fix-report.md` and `reports/review-fix-report.md`, for the defects the step says it corrects; the diff of the whole change in `loop-state.ts`, `gear.ts`, `programs.ts`, `saved-game.ts` and `understanding.ts`, for what the entries must match.

**Working copies:** `.runs/review-return/wt`, a worktree of `7930d9bb3`, and the scripts beside it: removed. The removal ran `git submodule deinit` in that copy, which also dropped the entry `submodule..the-way` from the git configuration all worktrees share; I put it back at once with `git submodule init -- .the-way`, and `.the-way` of this worktree stands at the pinned commit.

**Unread material:** `guidelines/coding-browser-module.md`, `guidelines/testing.md` and `guidelines/coding.md` were not read whole; of the first, the passage around the changed line. The dispatch named no guideline. Of the entries reached, D-71, D-128, D-200, D-387, D-443 and D-164 were read by the sentences on the journey, the *Relations* and the changed *Rejected*, not whole.

**Searches not found or unclear:** an entry that says „Restart” of a journey keeps the copy with its unsaved changes: not found (M1).
