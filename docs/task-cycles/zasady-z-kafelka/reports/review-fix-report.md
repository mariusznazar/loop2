PASS 74547aedb287e7755b6f79a717dae89437757ee1

# Review of the fix — `zasady-z-kafelka`

Range `68c9f7d20..74547aedb`, one commit, 5 files, 9 lines added and 7 removed. No finding remains, and the fix brings no new one.

## Findings of `review-whole-findings.md`

1. **A test hands a map's name where the list of suppressed skills belongs: fixed.** `tests/sim/carried-decisions.test.mjs:295` hands `suppressedOn(MAP)`, imported from the common point `surroundings.js`. The file passes.
2. **Three comments say that the map suppresses: fixed.** `SUPPRESSED_ON_MAP` and `CAUSES` in `src/browser/sim/understanding.ts` and `actionCells` in `src/browser/view/rule-picks.ts` now say "suppressed where the character stands". The text on the screen, „wygaszone na tej mapie”, is unchanged. A search of `src`, `balance` and `guidelines` found no other comment about a going run with the old wording. Those that still name the map speak of a map before a run or of the map's data, which is right.
3. **The *Verification* of D-791 says that no test checks the turns „szron” takes: fixed.** The item is gone and the other two stay. The fix rests on an older test, "„szron” takes the creature's next turn, whatever the branches of „Szron”" in `tests/sim/weapon-powers.test.mjs`, and adds the line `decision:` to it. I checked that this test holds both halves of the part, on my own copy of the build:
   - one lost turn: with one turn more for every „szron” the test fails, with 4 others of the file;
   - unchanged by the branches: with one turn more only where „Dłuższy szron” is bought, this test alone fails, of 22 in the file.

   The quoted sentence stands word for word in D-791. The quote also names the burning of 5 damage for 4 turns. This test does not check that; "„żar” burns for its value over 4 turns, whatever the branches of „Żar”, and gives no practice" in the same file does.

The author contests no finding.

## New findings

- Critical: none.
- Important: none.
- Minor: none.
- Out of scope: none.

**Declined to judge:** none.

## Checks

- `git rev-parse HEAD`: the given head; worktree clean before and after; `.the-way` at the pinned commit `05c7b272`.
- `node --test --test-concurrency=2` on `carried-decisions`, `weapon-powers` and `suppression-reasons` of `tests/sim`, on the build already in the worktree, whose comments are those of the new head: 41 pass, exit status not captured (the output went through a pipe).
- The two breaks above, `node --test` on `weapon-powers.test.mjs` in the copy: 5 fail and 17 pass; 1 fails and 21 pass. An earlier form of the second break had no effect, since it read a field the fight does not have; its 22 passes prove nothing and are not counted.
- `suppression-effects.test.mjs` in the copy under the second break: 20 pass, so it does not hold the half about the branches, as the author's report says.
- `understanding.ts` without its comment lines is the same text at both ends of the range; the diff of `rule-picks.ts`, read, is in comments alone.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors. `python -B .the-way/instruction-files/check_instructions.py`: exit 0.
- `npx eslint` on the four changed code files: exit 0. `npx prettier --check` on the five changed files: exit 1, for `foundations/decisions.md` alone; the version before the fix gives the same warning, so it is not of the fix.

**Not run:** the full `npm test` and `tests/quality` (CI runs them); the build anew (the fix changes no code that runs); mutation testing (not run in the review of a fix); the comparison of runs and a browser (no behaviour changes).

**Commands over 15 minutes:** none.

**Reaches beyond the dispatch:** none.

**Working copies:** `.runs/review-whole/probe` in the worktree, a copy of the build and of `tests/sim`, no git worktree; removed with `.runs/review-whole`.

**Unread material:** `guidelines/styleguide-browser-view.md`; the fix changes only a comment in a file of that part.

**Searches not found or unclear:** none.
