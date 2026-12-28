# Return step of praca-w-obozie

**Status:** done with concerns (see "For the request" and "Problems")

**Commits:** 9bd688f5, f1cc15a8, 62283d20 on `task/praca-w-obozie`, on top of c0d4f3ed.

## Settlements written, and where each went

| Settlement | Place |
|---|---|
| With what satiety and nature energy a character comes back to the camp (task "To do" 8 and its question; held by code, no entry had it) | new decision **D-1010**, after D-1005 |
| What a reset does to the camp (task "To do" 11; the campfire that burns on is the cycle's) | new decision **D-1011**, after D-402 (a paragraph in D-402 passed 600 words) |
| The game shows no result and takes no act until a catch-up ends (plan choice) | new sentence of **D-240** |
| A document saved during a catch-up carries the save time the game came with (D-248 said the moment of saving) | new paragraph of **D-248** |

D-1010 and D-1011 need renumbering with D-1002..D-1009.

## For the request (the human accepts at the merge)

- D-1010, D-1011, the new sentence of D-240 and the new paragraph of D-248: written by the cycle. D-250 was changed by the fix, as its report says.
- D-240 gives the wait of a catch-up with no `narrows` of D-409: the task accepts the notice, not the refusal of acts, so no precedence is recorded.

## Verification and pairs taken out or narrowed

D-22, D-166, D-207, D-240, D-242, D-446, D-447, D-503, D-560, D-991 to D-1005, D-1007 to D-1009 now name as unchecked only what is listed below. The `tests:` description of D-248 is gone. Lines `decision:` were added where a test held a sentence without one.

## Parts and their checks

- D-22: draws of the camp from the camp seed, one generator for each kind, no draw of a map run moved: tests with `decision:` (camp-landing, saved-game-camp, simulation-randomness), invariant simulation-randomness. Numbers of a piece made at the camp: camp-landing.
- D-166: no sentence above the editor of a camp program: camp-programs test. Where the list and editor stand: unchecked.
- D-206: the camp's values carried: invariant saved-game-reader.
- D-207: save every 5 real minutes: camp-saving. One save for several loops' ends, and nothing waiting at the closing of a tab: unchecked.
- D-240: campfire found by later minutes and characters: camp-together, invariant catch-up-state. Notice over half a second, no result and no act until the end: catching-up.
- D-242: clock runs with no loop: camp-together, camp-saving, clock, catch-up tests. Completion settled after the minutes, and the one shared computation: unchecked.
- D-246: the sentence counts loop lines only: camp-report.
- D-248: save time during a catch-up: catching-up; the two older sentences: their existing tests.
- D-250: a pause holds neither loops nor camp: catch-up test. Stop at a discovery and end screen: unchecked.
- D-446: no sentence under either list: camp-programs.
- D-447: what stands after „W obozie”: camp-lines. That it does so also after a loop stopped, and where the header card's button stands: unchecked.
- D-503: one „Zostaw co najmniej” for a kind: view chest-leave. Shape of a tile: unchecked.
- D-560: who lights and feeds the campfire of the camp and with what: camp-pick, camp-landing. Map campfire open to every archetype with the skill: unchecked.
- D-991: a character works by its camp program: camp-together.
- D-992: stock reads the chest, fire time reads the camp's campfire: camp-pick. „Wytwórz” with every thing needing no furnace and none needing one: unchecked.
- D-1002: camp-together. D-1003: camp-landing. D-1004: camp-minutes, camp-pick, camp-landing. D-1005: camp-return. D-1007: camp-data, camp-landing, camp-pick, camp-minutes. D-1008: camp-pick, camp-landing, chest-leave. D-1009: camp-report, camp-together, camp-minutes.
- D-1006: unchecked (no test breaks on a discovery made by work at the camp).
- D-1010: camp-return, saved-game-camp. D-1011: reset-scope.
- Invariants catch-up-state and simulation-randomness: their tests.

## Files changed

`git diff --numstat c0d4f3ed..HEAD`: `foundations/decisions.md`; `src/browser/sim/` camp-pick.ts, data/actions.ts, run.ts, skills.ts; tests in `tests/sim/` and `tests/view/`; new `tests/sim/frozen.mjs`, `tests/sim/completion-fixture.mjs`, `tests/view/chest-mount.mjs`.

## Other places that state what changed

Searched the binding sentences of the decision log for the camp, resets, the loop clock, the save time and the catch-up; the glossary, invariants and part map for the camp; tracked files for phrases on earning loops alone, the flint of the backpack and the old sentence of the camp.

- Changed: the entries above; the comment of `flintCampfire` in `data/actions.ts`, which named the backpack's flint alone.
- Left, true: `program.ts` (price of a map run), `types.ts` line of `flintItem`, the old sentence in camp-programs.test.mjs, which asserts its absence.

Repeats named by the executors:

- Merged: the minutes the data give an action (`dataMinutes` in skills.ts, used by run.ts and camp-pick.ts); the deep freeze of the tests, 20 copies (the variant that skipped frozen objects now walks them); the mount of the chest in chest-discard and chest-leave; the run short of a completion in camp-together and catch-up.
- Left apart as deliberately different: `game()` of camp-together, camp-minutes and camp-return (different states); the store harness `onStore` of camp-saving and state-store (one moves the date, the other the browser's clock); the one-line constants `ALWAYS`, `rule`, `DYING` that test files state each for itself.

## Checks

- `node --test --test-concurrency=2 "tests/sim/*.test.mjs" "tests/view/*.test.mjs"` through heavy.py: exit 0, 7550 tests, 0 fail, on the code of f1cc15a8. A first start asking for 10 GB free and 6 processes waited in the queue (9 GB free) and was stopped by me before any test ran.
- `npm run typecheck`, `npm run build`: passed. ESLint and Prettier on the changed files other than markdown: passed (`decisions.md` fails Prettier since before the change).
- `foundation_check.py`: 0 errors, after the last commit too. `check_instructions.py`: 0 errors, 0 warnings.
- `python -m unittest tests/quality/test_guideline_tables.py tests/quality/test_function_and_file_size.py`: OK.
- Not run: `npm test` and mutation (handoff), `tests/browser/`, the other python tests. No `sweep` proof for the change of run.ts: this change is one that changes play, and the tests of the simulation passed.

**Own-work check:** most likely missed: an added `decision:` line on a test that does not hold the sentence. I read the names of the cases and the assertions of the ones I chose by; one line, on a save made before a catch-up and not during it, I took out again. No added line was proven by breaking the code.

**Walk:** none; the return step changes no behaviour a user sees.

## Reaches beyond the dispatch

The reports of the reviews and of the fix, D-23, D-60, D-248, D-402, D-546, the skill's decision template.

**Working copies:** `.runs/return-step/` with the test log, removed. Edit scripts stand in the session's scratchpad.

**Unread material:** `plan.md` and the entries read whole; of the executor reports, the sections on unchecked parts and other places; of cycle.md, the table of questions.

**Searches not found or unclear:** none.

## Problems

- Unverified, from reading D-209 beside D-248: a save made during a long catch-up carries the save time of the document it came from, so where the outcome of that save is unknown, the server's older state with the same save time would read as the game's own. I did not reproduce it, and did not check that such a save can be sent while the state is unchanged.

## Fix of the review of this return step

Status: done. The blocking finding of `return-findings.md` (D-1010 said of every carried game what the reader does only for a document with a camp) is fixed. The two Minor findings are left, as instructed.

- D-1010: the first sentence now speaks of a carried game "of a saved game state that holds a camp"; a third sentence says that a game carried from a saved game state with no camp starts every character at the camp full; *Rejected* says that what was weighed for it is unknown.
- The five `decision:` lines that quote the first sentence follow it (camp-return: 4, saved-game-camp: 1).
- New case in `tests/sim/saved-game-camp.test.mjs`: a completed manual run of a document of version 35 comes back full; it holds the third sentence.
- No product code changed.
- Seen failing: with the guard of a document with no camp removed in the built `dist/browser/sim/carried-save.js`, `node --test tests/sim/saved-game-camp.test.mjs` failed on the new case alone (13 pass, 1 fail); after `npm run build`, `node --test tests/sim/saved-game-camp.test.mjs tests/sim/camp-return.test.mjs` passed 22 of 22.
- `foundation_check.py`: 0 errors. Prettier and ESLint on the changed tests: passed. 13 GB free before the runs.
