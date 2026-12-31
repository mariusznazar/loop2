# Author fix report — `zasady-z-kafelka`

**Status:** done

**Commit:** `74547aedb`, from the reviewed head `68c9f7d20`.

## Findings

1. **Fixed.** `tests/sim/carried-decisions.test.mjs` hands `suppressedOn(MAP)` to `programOf` in place of the map's name. Check: `npm test -- tests/sim/carried-decisions.test.mjs`, exit 0, 9 pass.
2. **Fixed.** The comments of `SUPPRESSED_ON_MAP` and `CAUSES` in `src/browser/sim/understanding.ts` and of `actionCells` in `src/browser/view/rule-picks.ts` say that the skill is suppressed where the character stands. Check: read, and a search of `src/browser` for the old wording found no other place about a going run.
3. **Fixed.** *Verification* of D-791 no longer names the turns that „szron” takes; its two other items stay. The whole part is held by an older test, "„szron” takes the creature's next turn, whatever the branches of „Szron”" in `tests/sim/weapon-powers.test.mjs`: one lost turn, also with „Dłuższy szron” bought. It carried no line `decision:`, and without one a test does not count, so I added the line there. The test of Martwa strefa and Las that the finding names shows the lost turn but not that the wolf acts again after it, so it holds the part only partly. Check: with „szron” taking one turn more in the built game, that test fails, with four others; restored after it.

## Files (added/removed)

`foundations/decisions.md` 1/1, `src/browser/sim/understanding.ts` 3/3, `src/browser/view/rule-picks.ts` 2/2, `tests/sim/carried-decisions.test.mjs` 2/1, `tests/sim/weapon-powers.test.mjs` 1/0.

## Checks

- `npm test -- tests/sim/carried-decisions.test.mjs`: exit 0, 9 pass; `npm test -- tests/sim/weapon-powers.test.mjs`: exit 0, 22 pass.
- ESLint and Prettier on the four changed code files, and `node scripts/build.mjs`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors, exit 0; `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- **The comparison of runs was not run again:** the fix changes no code that runs. The builds before and after it differ in comments alone, in `sim/understanding.js` and `view/rule-picks.js`.
- Not run: the full `npm test` and `tests/quality` (CI does).

The fix changes no behaviour a user sees, so there is no walk. It changes no binding sentence of D-791.

**Other places that state what changed:** none beside the findings.

**Reaches beyond the dispatch:** `tests/sim/weapon-powers.test.mjs`, for the line `decision:` that finding 3 needs; `tests/sim/fight-turns.test.mjs`, read only.

**Working copies:** copies of the build and of one file in `.runs/author/`, removed. A probe file made for one run in `tests/sim/` was removed at once and never committed.

**Defects left uncorrected:** none

**Unread material:** none

**Searches not found or unclear:** none
