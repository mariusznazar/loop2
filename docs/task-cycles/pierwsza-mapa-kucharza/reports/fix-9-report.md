# Report — fix of the review of slice 9

**Status:** done

## Commit and files

`d234973d1` — test: :white_check_mark: lay the fed on the map of the loop that is to reveal nothing

`tests/sim/feed.test.mjs`: +5 -6. No product code changed.

## Findings

**I-1, the loop case laid those fed on a map the loop does not run on — fixed.** The case "a loop on a map with those fed reveals nothing" now lays them on `forestEdge`, the map the loop runs on, and asserts as a precondition that the run of the loop holds them (`passed.loops[1].run.fed`).

Shown to catch the break: with the built `dist/browser/sim/loop.js` changed on trial so that a loop takes in what its minutes reveal, the case fails (exit 1) with `walkToWanderers`, `feed` and `fedSatietyBelow` in the Understanding. `npm run build` removed the break.

## Checks

| Command | Result |
| --- | --- |
| `node --test --test-concurrency=2 --test-name-pattern="a loop on a map" tests/sim/feed.test.mjs`, on the trial break | exit 1 |
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2 tests/sim/feed.test.mjs` | 19 pass, 0 fail |
| prettier `--check` and eslint on `tests/sim/feed.test.mjs` | exit 0 |

Not run: any other test file, since only this one changed.

## Other places that state what changed

none — the fix alters nothing a file states.

## Defects left uncorrected

none met beside the finding. What the slice's report names as left (among them `tests/sim/rule-pick-data.test.mjs:80`) stands as it was.

## Working copies

No directory or worktree. Two trial scripts and two output files stood directly in `.runs/` of the worktree and were removed.

## Unread material

`tests/sim/feed.test.mjs`: written by me as the executor; re-read only at its head and at the changed case.

## Searches not found or unclear

none
