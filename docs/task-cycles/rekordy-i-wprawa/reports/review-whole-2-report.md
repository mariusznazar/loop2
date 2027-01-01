PASS 219366eede755e1eaa15f72c8615e988e8b1d3cb

Review of the fix `a0564dd5c..219366eed`. All 14 findings of the findings file are fixed. New in the fix: 0 blocking, 2 Minor. Out of scope: 0.

## Each finding

| Finding | State | Evidence |
|---|---|---|
| I1 focus | **fixed** | `BranchTile` gives the focus to the other button while that one is active, else to the collapser of the tree. The browser test „the last point spent on a journey leaves the focus on the collapser of the tree” passes here. On `a0564dd5c` my own probe of the same case found the focus on `BODY`. The styleguide sentence names the case. |
| I2 death and „Najdalej z powrotem” | **fixed** | Both copies of `loop2-play` carry the exception as D-1531 gives it; the copies are the same. |
| M1 ended journey composed | **fixed** | The skill says such a journey loads where the fields of its end agree. |
| M2 carrying; manual map run | **fixed** | Both exceptions stand in the skill. |
| M3 doubled `/**` | **fixed** | Gone. |
| M4 *Verification* of D-201 and D-200 | **fixed** | Each names only the part no test holds; the sentence of D-201 on the journey is now quoted by three tests. |
| M5 stale marks at a purchase | **fixed** | With the fix undone in the built file, the new test fails; with it, it passes. |
| M6 guideline passage | **fixed** | One statement for each button, wrapped. |
| M7 blank lines | **fixed** | Gone in all three places. |
| M8 marker of the reset test | **fixed** | Title and marker say the reset. |
| M9 versions 50 and 51 | **fixed** | The exception is a sentence of D-1530, D-546 points there, and the test that holds it quotes it. |
| M10 character of the journey | **fixed** | With the other number put in the built file, the new test fails; with the product's, it passes. |
| M11 D-1531 quoted in vain | **fixed** | Line removed; `carried-team.test.mjs` holds the sentence. |
| M12 two weakened tests | **fixed** | `tilesToCamp: 2` and `nobodyAttacks(t)` are in place. |

The author contests no finding.

## Critical, Important

None.

## Minor (new, in the fix, inside the task)

1. `foundations/decisions.md`, D-1530 *Verification*: „No invariant and no test checks that a step onto the tile of the camp ends a journey well with its loot in the chest, or what „Zakończ” and „Restart” cost.” Tests do check both: `tests/sim/journey-run.test.mjs:76` (the return, its loot in the chest) and `:499` („Zakończ” in the middle loses the backpack and the practice). They quote other decisions, not D-1530. The entry claims less than is held, so nothing is left unguarded. Either the sentence says „no test quotes”, or those tests get the line of D-1530.
2. `src/browser/sim/closed-outings.ts:137` and `:236`: the comments say the carrying raises „both records”, without the exception the fix wrote into D-1530. The code is right: a distance of 0 raises nothing. The fix report names the two lines and leaves them.

## Declined to judge

- The author's choice in M9, to put the exception into D-1530 and shorten D-546 because that entry is at its limit of words. The sense is kept and both entries agree; the edit of the two decisions is the human's to accept at the merge.
- The remark of the fix report on *Verification* of D-447, D-1470 and D-1531 naming tests by path: outside the findings file and the fix diff.

**Parts neither checked nor named:** none.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD`, `git status --short` | the head above, clean, before and after |
| `foundation_check.py` | 0 errors |
| `check_instructions.py` | 0 errors, 0 warnings |
| `cmp` of the two copies of `loop2-play/SKILL.md` | the same |
| `npm run build` in the copy | exit 0 |
| `node tests/quality/eslint-size-rules.mjs` | none over a threshold in 1475 files |
| `node --test --test-concurrency=2` on carried-journey, carried-versions, fault-marks-kept, closed-outings, journey-practice, saved-game-records, journey-purchases, take-back, journey-practice-line, journey-skills-tab, character-screen | 286 of 286 passed |
| `node --test tests/browser/journey.test.mjs`, headless | 7 of 7 passed |
| two deliberate breaks of the built files (M5, M10) | each new test fails, as named above |

Not run: the full set, the whole of `tests/sim` and `tests/view`, and `tests/quality` beyond the size rule, which CI runs on this commit by the dispatch; I did not read its result. Linters and type check: the same. Mutation testing: once for the whole change, done in the first review; a fix does not repeat it.

Long checks: none. Reaches beyond the dispatch: none. Invariant tests: one test added under `saved-game-reader`, no expectation of an invariant changed.

Working copy: one worktree in `.runs/review-whole-2/`, removed with its links first; `git worktree prune` run.

**Unread material:** nothing of the diff, the findings file or the fix report. No decision index was made for this review; D-201 and D-1530 were read as changed.

**Searches not found or unclear:** other places that state what the fix altered („both records”, „oba rekordy”, „both its records” in the code, guidelines, skills and decisions): only the two comments of Minor 2.
