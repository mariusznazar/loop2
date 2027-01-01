PASS a3ac6e7ebeb93e0c00093444a68e692655e82737

# Review of the fix of Slice 15

Range `1e530a7af..a3ac6e7eb`: one commit, one file (`tests/sim/saved-game-fixture.mjs`, +11 -11). I1 is closed and the fix brings no new fault.

## Findings of the earlier review

**I1: fixed.** Rules 17 and 18 of "Trzy czasowniki" stand before rules 15 and 16, and `"stew"` stands before `"stone"` in `understanding.items`.
- The case "the dish, the actions and the condition of those fed ..." (`tests/sim/carried-versions.test.mjs`) and the case "the document of the current version holds counts of blows ..." (`tests/sim/saved-game.test.mjs`) pass in my own run. No test was edited.
- The probe shows that `DOCUMENT` on the head equals the old one with exactly these two moves: no entry added, removed or changed. The only other export that differs is `WITH_JOURNEY`, which is built from `DOCUMENT`.

## New findings of the fix diff

None, of any grade. The other reader of the end of `items` (`saved-game.test.mjs` near line 4647, `items.pop()` on the written document) checks that the state is not shared with it, so which item is popped does not matter. The 56-file run shows no other reader that depends on the old order. No text of the fixture states the order of the moved entries. No product code changed, so no code made for a test.

The Minor findings M1 to M3 of the earlier review are outside this fix and wait for the review of the whole change.

## Declined to judge

- The two failures that remain, both known and outside the fix: `saved-game-fight`, "the document of the current version loads with the rounds of its fights" (version 50 asserted), and `saved-game`, "a document at the edges of what the gear admits loads" (M1, given to Slice 16). Out of scope.

## Checks run

| Check | Result |
|---|---|
| `git rev-parse HEAD`; `.the-way` against the pinned commit | head `a3ac6e7eb`; both `05c7b272` |
| `node .runs/review-fix-15/probe.mjs` | exit 0 |
| `npm run build` | exit 0 |
| `heavy.py -- node --test --test-concurrency=2 <56 test files>`: every test file under `tests/` (browser tests aside) that names a saved-game fixture, a carried document or the sweep or reading fixtures | exit 1; 541 tests, 539 pass, 2 fail: the two known ones above |
| `npx --no-install prettier --check tests/sim/saved-game-fixture.mjs` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |

The long run took about 13.5 minutes (05:18 to 05:31), under 15, in 2 processes as the computer's rules require.

Not run: `npm test` whole, `tests/quality`, browser and balance tests, ESLint, typecheck.

The probe is kept as `reports/review-fix-15-probe.mjs`. To run it again, put it in a directory directly under `.runs/` beside `old-fixture.mjs`, made by `git show 1e530a7af:tests/sim/saved-game-fixture.mjs`.

## Reaches beyond the dispatch

- `tests/sim/saved-game.test.mjs` and `carried-versions.test.mjs`, the cases that read the ends of the two lists, and a search of `tests/sim` and `tests/view` for positional reads: to find readers the order could reach.
- The head of `tests/sim/carried-document-50.mjs`: to see that it does not import the changed fixture (it imports nothing).
- `guidelines/testing.md`, lines 150-230 of the section on trust boundaries, printed with the diff.

## Working copies

`.runs/review-fix-15/` held the old fixture, the probe, the file list and the run log; removed. No worktree was made.

## Unread material

`saved-game-fixture.mjs` was read only around the two changed places. The method files `SKILL.md` and `fix.md` were read whole. `task.md` was not opened: the findings file bounds this review.

## Searches not found or unclear

none
