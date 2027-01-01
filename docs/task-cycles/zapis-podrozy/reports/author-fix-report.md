# Author's report: fix of the review's findings, zapis-podrozy

**Status:** done

Commit: `afe01c778` on `task/zapis-podrozy`, pushed; reviewed head was `46272d243`. All six Minor findings are fixed, none contested. No behaviour of the game changed: in `src/` only comments did.

## Findings

1. **The version rule of `guidelines/coding-saved-game.md`**: fixed. The older passage now says, before "Niczego innego z danymi gry nie porównuje", that the load compares a journey's missing pieces with what the seed puts on the tile by `src/browser/sim/data/lands.ts`, and that a change of that raises the version. The list of exceptions names it too.
2. **D-208, the Rationale**: fixed. The comma stands, and "those two ways" reads "those three ways". The binding text is untouched.
3. **The comment over `DOCUMENT`**: fixed, "a manual map run, two earning loops and a report", as at the base.
4. **The clamp in `revealedTile`**: fixed. The test on more pieces missing than the tile had now also reads the stock of the stick through `revealedTile` and expects 0. Seen failing with the clamp taken out of `dist/`.
5. **Two unsettled deaths**: fixed by a new test in `tests/sim/carried-journey.test.mjs`. With one use left the map run takes it, the journey's character comes back bare, and its unknown gear is not named as lost; with two left the gear comes back and the unknown piece is named. Seen failing with `team.team` in place of `teamAfterRun(...)` in `dist/`.
6. **Comments not wrapped**: fixed in every comment the change had made longer than about 110 characters: `carried-closing.ts`, `carried-outings.ts`, `closed-outings.ts`, `kept-copy.ts`, `saved-game.ts`, and four test files. The one left, `tests/sim/saved-game.test.mjs:335`, is a list of version numbers that was as long before the change.

## Checks

- `python .runs/author/brk.py` (each break run with its one test alone): both tests exit 1 on the broken code, as they should.
- `node --test --test-concurrency=2` on the eight test files of the journey, the carrying, the closing and the size: 157 pass, 0 fail, exit 0.
- `npx eslint src/browser tests/sim`, `npm run typecheck`, `node tests/quality/eslint-size-rules.mjs`, `npx prettier --check` of the changed files: exit 0.
- `foundation_check.py`: 0 errors. `check_instructions.py`: 0 error, 0 warn.
- Not run: the whole set on GitHub for this commit. The fix changes comments, documents and tests only, and the pull request's CI runs the whole set. No command ran over 15 minutes; no long measurement is left.

Reaches beyond the dispatch: none. Choices: none beyond the findings; no invariant's test was changed, one was added.

Working copies: two scripts in `.runs/author/`, removed.

**Other places that state what changed:** none beyond the places above; the new section "Podróż po wczytaniu" of the same guideline already said the same of the version.

**Defects left uncorrected:** none

**Unread material:** none

**Searches not found or unclear:** none
