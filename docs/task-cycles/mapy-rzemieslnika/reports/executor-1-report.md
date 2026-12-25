# Report: executor-1 (slice 1)

**Status:** done

## Files and commits

Commit `a28fed6a` on `task/mapy-rzemieslnika`, not pushed.

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/maps.ts` | 3 | 5 |
| `tests/balance/progression.test.mjs` | 38 | 2 |

- `maps.ts`: the sentence „That margin still read „yes”; it was taken as the check overturned, so the line is shortened (D-449, D-485).” is gone above `forestClearcut2` and `wastelandDen2`. The facts (the margin to 1 run of 500, and from 168 at `forestClearcut2`) stay. Comments only, no number changed.
- `progression.test.mjs`: „Skraj lasu opens no map” now reads „No map opens Skraj lasu”. The test „a map whose opener stands after other maps…” keeps its part on Las / Las — głębiej and gains a second measurement on the made-up maps Mid and Wall with 40 practice of gathering. It holds as a precondition that the opener's practice and the wall's own give different best shares, and asserts `withOpenerShare` equals the one with the opener's practice.

## Checks

The test command went through the shared queue (`python -B .runs/heavy/heavy.py -- …`).

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/balance/progression.test.mjs`, with `balance/progression.mjs` turned by hand to the map's own practice | 1 | 37 pass, 1 fail: the changed test, at the last assert, `50 !== 0`. Output: `reports/executor-1-red.txt` |
| `npm test -- tests/balance/progression.test.mjs`, after `git checkout -- balance/progression.mjs` | 0 | 38 pass, 0 fail, 0 skipped |
| `npm run typecheck` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `git ls-files -z -- ':!.the-way' \| xargs -0 rg -U 'margin\s+still\s+read\|lasu\s+opens\s+no\s+map'` | xargs 123 | no match printed |
| `npx prettier --check` on the two files | 0 | |
| `npx eslint` on the two files | 0 | |

The full suite was not run (not a slice's run).

The by-hand break: `withOpenerOf` also awaited `measure(mapId)` and gave the character `own.summary.practiceIn` in place of `openerSummary.practiceIn`. It was restored before the commit.

## Own-work check

- Requirement most likely unmet: the test fails where the comparison takes the map's own practice. On the old data it could not, because both practices buy the one patrol branch.
- Check: the by-hand break above. It failed on the new assert (opener's practice 0 %, map's own 50 %).

## Walk

The slice alters no behaviour a user sees: two source comments and one test.

## Choices

- **Second measurement inside the test, the first one kept.** The plan's Goal says the test runs on laid data. Only the added part does; the part on the game's maps still holds that the opener's practice and stock are used at all. Rejected: moving the whole test to the made-up maps. No reference program there gives one dataset where the opener buys something and the map's own practice buys more (the patrol branch is the only action branch those programs can buy, and it has one rank). Cost if wrong: the reviewer asks for one dataset, which needs new laid maps or programs.
- **Asserted value on the laid data is 0 %** (map's own: 50 %). A comparison that always gave 0 would pass this part but fail the first. Rejected: tuning a made-up map for a non-zero share, which adds data for no further break caught.
- **`(D-449, D-485)` left with the removed sentence.** Both references supported „so the line is shortened”, which rested on the overturned check. Cost if wrong: two references to add back.

## Reaches beyond the dispatch

- `src/browser/AGENTS.md`, because `AGENTS.md` asks for it under `src/browser/`.
- `balance/character.mjs`, `buildSkills` in `balance/engine.mjs`, `src/browser/sim/data/skills.ts` (up to line 235 and the action branches) and parts of `tests/sim/reference-programs.mjs`, to find laid data on which the two practices differ.
- D-425 and `tests/quality/eslint-size-rules.mjs`, to check the size limit for a test file.
- The headings and short passages of D-449, D-485, D-79 and D-234, for the references removed and for the search hits.
- `.the-way/task-cycle/change/slice.md`, as the method gives.

## Working copies

No worktree or clone was made. `.runs/executor-1/` held temporary edit scripts, a probe script and check outputs; the directory was removed. `reports/executor-1-red.txt` is kept.

## Other places that state what changed

Searched with line breaks allowed, outside `.the-way`: „margin still read”, „lasu opens no map”, „overturn”, „taken as (the) check”, „1 run of 500 / one run of 500”, „opens no map / no map opens”.

- No other place states that a margin of one run overturns the check, or that no map is opened by Skraj lasu in the reversed wording.
- The hits left as they are speak of other things: D-448 and D-449 on overturned checks in general, the two copies of the `loop2-balance` skill and `balance/progression-text.mjs` on a map no map opens.
- The two facts „1 run of 500” stay in `maps.ts`, as the task asks.
- No code was taken over, so no repeat to merge.

## Unread material

none

## Searches not found or unclear

none
