# Fix of the review of the whole change

Status: DONE_WITH_CONCERNS. Findings 1-9 and 11 are fixed. Finding 10 is fixed for line 98 and contested for line 100. No mutation run was made. `npm test` was not run.

Branch head before: cc456451. Commits: e38892d5, 345bb7fd, 5836a56c, f3066b4f, 353c48f8, c0d4f3ed.

## Findings

1. Fixed (e38892d5). The local `flint` in `lightingRefusal` is now `struck`. `tests/sim/content-identifiers.test.mjs` passes, alone and in the batch.
2. Fixed (345bb7fd). New case in `tests/sim/saved-game-camp.test.mjs`: an entry under "01" beside the entry of character 1. It was not seen failing: the code already holds the check, and I ran no mutant (no memory cap available). By reading: without the check, "01" comes after "1" among the keys, is read as character 1 and writes satiety 3 over 41.5.
3. Fixed (345bb7fd). `carriedReturn` in `carried-save.ts` gives the character of a completed manual run the run's satiety and nature energy, settled or not, as `returnedToCamp` does after „Zakończ” and after a reset. A document with no camp is left as it was (everyone full, To do 14). The new case failed first (41.5 against 79.4).
   - This made three rows of `tests/sim/carried-fields-fixture.mjs` false for the manual run (`game.run.body`, `game.run.body.satiety`, `game.run.natureEnergy` listed as skipped). They now stand for the loops' runs only. The 11 tests of the fields failed in the batch before that and pass after it.
4. Fixed (c0d4f3ed). Row `src/browser/sim/data/camp.ts | copy | —` added. `test_guideline_tables.py` passes.
5. Fixed (c0d4f3ed). `chest` calls `byItem(read.pieces, count)`.
6. Fixed (c0d4f3ed). `caughtUp` stands above the comment, which is over its test again.
7. Fixed (345bb7fd). The quotation ends at "one generator for each kind of draw".
8. Fixed (5836a56c), and confirmed in a browser. `holdPage` stops `wheel` and `touchmove` on `window` (capture, not passive) and gives them back with the rest. The jsdom case fails on the code of cc456451 (15 pass, 1 fails) and passes now.
9. Fixed (f3066b4f). New `tests/sim/camp-fixture.mjs` holds `frozen`, `flint`, `campStore`, `campCharacter`, `campEntry`, `campProgramsOf`, `rule`, `under`, `ALWAYS`. The four camp test files use it. `game` stays local where two files build different states.
10. Line 98 fixed (c0d4f3ed): the comment names the flint of the chest at the camp. Line 100 contested: it is the comment of `flintItem` („Skrzesaj — {rzecz}”), which is no camp action. D-992 lists the actions of a camp program ("„Zjedz”, „Zapal — ognisko”, „Skrzesaj — ognisko”, „Zasil” and „Wytwórz”") and the program check refuses every other, so only the backpack's flint serves that action.
11. Fixed (353c48f8), by the record-decision skill. D-250 now says that the earning loops of other characters and the work at the camp go on through a pause, a stop at a discovery and an end screen.
    - Relations gains `derives from D-1002`. The description "tests:" is gone, as the template says; Verification names the unchecked part (the stop and the end screen) and its pair of examples covers the camp. Rationale names the camp. Rejected gains "For the work at the camp going on through them: unknown."
    - The case of `tests/sim/catch-up.test.mjs` quotes the new sentence and now holds a character at the camp through the pause, in the open game and in the catch-up.
    - The cycle wrote this sentence on its own, so the request names the changed decision for the human to accept at the merge.

## The walk in the browser

One headless browser, phone layout 360 x 740, `npm run local`, a composed state of 8 characters, over 6 GB free (13-16 GB). Playwright CLI.

Finding 8, the notice held by a save 20 days back and the processor slowed 20 times; touch was sent as touch events through the protocol of the browser:

| | page under the notice, scrollY | after the notice |
|---|---|---|
| code of cc456451, wheel | 300 | scrolls |
| code of cc456451, finger drag | 385 | scrolls |
| fixed, wheel | 0 | 300 |
| fixed, finger drag | 0 | 2150 |

The wheel was tried in the phone layout only, not at 1280 x 720. The notice looks as before (no style changed).

To do 8, team card. **Verdict: what the card shows is right.**

- In the camp before sending: „W obozie · robi: Zapal — ognisko”.
- Sent to Skraj lasu: „Przejście: Skraj lasu · minuta 0”, the foot „Podejrzyj wyprawę”, no line of the camp.
- Right after „Zakończ”: „W obozie”, the foot „Wybierz mapę →”, no stale action or stop.
- Within the next minute: „W obozie · robi: Zapal — ognisko”.

The card shows no satiety or nature energy, so those values of To do 8 cannot be read from it; tests hold them. A completed run and a return from a loop were not walked. The run was ended at minute 0.

The console held no line `uncaught`, `saved-game-load` or `scene-not-drawn`.

## Checks

| Check | Exit | Result |
|---|---|---|
| failing first: `saved-game-camp.test.mjs` before the fix of 3 | 1 | 12 pass, 1 fails |
| failing first: `catching-up.test.mjs` on the old `catching-up.tsx` | 1 | 15 pass, 1 fails |
| camp, saved-game, catch-up, content-identifiers files and `page-saved-game` | 0 | 284 pass |
| all `tests/sim`, `tests/view`, `tests/quality/*.test.mjs`, 2 processes, through heavy.py | 1 | 7550 tests, 11 fail: the tests of the fields, named in finding 3 |
| `tests/sim/carried-fields*.test.mjs` after their fix | 0 | 13 pass |
| `catching-up.test.mjs` at the head | 0 | 16 pass |
| `npm run typecheck` | 0 | |
| eslint on the changed files | 0 | |
| prettier on the changed files but `foundations/decisions.md` | 0 | |
| prettier on `foundations/decisions.md` | 1 | fails on cc456451's version too |
| `tests/quality/eslint-size-rules.mjs` | 0 | 0 over a threshold |
| `foundation_check.py` | 0 | 0 errors |
| `check_instructions.py` | 0 | 0 errors, 0 warnings |
| python: guideline tables, function and file size, simulation isolation, simulation type check, cross-part imports, view framework, token values, focus outline | 0 | all OK |

Not run: `npm test` (CI runs it), `tests/browser/`, the other python tests, any mutation run.

After the whole batch only `carried-fields-fixture.mjs`, a comment of `types.ts` and nothing else of code changed; typecheck, eslint and the tests of the fields were run after the fixture, typecheck after the comment.

## Own-work check

Read the diff of `src/` and `guidelines/` before committing. `carriedReturn` covers: completed run settled and not; run going on; death; document with no camp; a value nobody can read; a character the team does not carry. The first four are held by tests (old versions by the tests of the fields); the last two by reading only.

Reaches beyond the dispatch: `tests/sim/carried-fields-fixture.mjs` (forced by finding 3), a camp character added to the D-250 case.

## Choices

- Finding 8: with Ctrl the wheel stays the browser's (zoom), as its shortcuts do. A pinch zoom is stopped while the notice stands. Rejected: letting two fingers through, which would let two fingers scroll the page too. Cost: no pinch zoom for the seconds of the notice. A drag of the desktop scrollbar still scrolls; the finding names wheel and finger.
- Finding 3: the run's values are applied after `carriedCamp`, not inside it, so the reading of the camp stays as it was.

Defects left uncorrected: none known.

Other places that state what changed: the header of `catching-up.tsx` (updated). D-206 lists "the satiety and nature energy of each character" of the camp as carried; still true, the completed run only decides which values the camp holds. No other decision or comment found that lists what the notice holds off.

Unread material: none that the record-decision skill asks for (`projected_mode.md` does not apply).

Lines per file, added / removed, and length now (all in the commits above):

| File | +/- | Lines |
|---|---|---|
| `foundations/decisions.md` | 11 / 11 | 16183 |
| `guidelines/coding-content-data.md` | 1 / 0 | 120 |
| `src/browser/sim/camp-pick.ts` | 3 / 3 | 366 |
| `src/browser/sim/carried-save.ts` | 37 / 1 | 946 |
| `src/browser/sim/saved-game.ts` | 1 / 4 | 2290 |
| `src/browser/sim/types.ts` | 2 / 1 | 955 |
| `src/browser/view/catching-up.tsx` | 19 / 3 | 145 |
| `tests/sim/camp-fixture.mjs` | 91 / 0 | 91 |
| `tests/sim/camp-landing.test.mjs` | 75 / 99 | 348 |
| `tests/sim/camp-minutes.test.mjs` | 13 / 45 | 589 |
| `tests/sim/camp-pick.test.mjs` | 107 / 120 | 608 |
| `tests/sim/camp-together.test.mjs` | 14 / 35 | 591 |
| `tests/sim/carried-fields-fixture.mjs` | 7 / 3 | 377 |
| `tests/sim/catch-up.test.mjs` | 6 / 1 | 1234 |
| `tests/sim/saved-game-camp.test.mjs` | 45 / 2 | 348 |
| `tests/view/catching-up.test.mjs` | 17 / 0 | 426 |
| `tests/view/page-saved-game.test.mjs` | 2 / 2 | 1305 |

Searches not found or unclear: none that a claim rests on.

Working copies: `.runs/whole-fix/` (edit scripts, composed state, browser scripts, logs), removed. `.playwright-cli/` removed. The local start was stopped. `.runs/checks/whole-fix-console.txt` stays until the end of the task's cycle, as the skill loop2-play says.

Problems observed: `foundations/decisions.md` does not pass prettier before this change.
