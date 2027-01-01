FAIL 2efc9e32823618fd3b9e15ccc69490dbd7ac8f6b

# Review of the merge of the main branch (22ba8b964) into the task branch (78490a403)

The resolution of the conflicts keeps both sides, and the product code of the two sides holds together in everything I ran. The tests do not: since a journey has real attacks, three tests of the task branch fail and a fourth passes without reaching what it is to hold.

## Findings

### Important

**1. Three tests of the task branch fail after the merge, the test of the invariant `journey-practice` among them. Blocking.**

- `tests/sim/journey-practice.test.mjs:137` „a return pays the practice of the actions farther from the camp than the threshold, once” (`invariant: journey-practice`), fails with „precondition: the return”.
- `tests/sim/journey-practice.test.mjs:252` „the next journey takes its threshold from the record the return raised, „Restart” included”, fails with „precondition: the return”.
- `tests/sim/saved-game-records.test.mjs:172` „a journey that returned to the camp leaves „Najdalej” and saves with it”, fails with „precondition: the journey returned”.

Cause: main gave the lands attackers (D-1161), and the characters of these walks now die in a fight before they reach the camp. Main brought `nobodyAttacks(t)` in `tests/sim/journey-fixture.mjs` for its own tests of this kind (`tests/sim/journey-run.test.mjs`). The merge did not apply it to the task's tests, which main did not have.

Why it matters: the change cannot pass the full run, and the payment of a return, the next threshold and a saved returned journey are not held by any of these tests now.

Evidence: run of 18 files of `tests/sim`, 469 tests, 466 pass, 3 fail. A probe in a scratch copy of `dist/` and `tests/sim` logged an attack and `death.cause` „combat” in these walks. In the same copy, with every land's `attackers` emptied in `journey-fixture.mjs`, `journey-practice` and `saved-game-records` pass 23 of 23.

Fix: call `nobodyAttacks(t)` in these tests (and in the one of finding 2).

**2. `tests/sim/journey-practice.test.mjs:274` „one span pays as the same span minute by minute” passes without any payment. Blocking.**

The journey it builds (`THERE_AND_BACK`, threshold 2) now ends in a death from combat. So it compares one span with minute by minute over a journey that never returns and pays nothing. It has no precondition on `completion`, so it stays green.

Why it matters: a return that paid differently within one span than minute by minute would not be seen, which is the only thing the test is named for.

Evidence: the probe logged „attacked” and `combat` for the calls of this test (the walk by `toItsEnd` and the one span).

Fix: `nobodyAttacks(t)`, and assert `last.journey.completion` as a precondition.

### Minor

**3. `tests/sim/journey-practice.test.mjs:224`, „a blow of a fight counts by the same rule”, builds a fight that the game can no longer hold.** The fight of a journey now carries `tilesToCamp` (D-1162). The built one has none, 2 tiles from the camp, so `opponentOf` gives the camp's numbers and the strict load would refuse the state. The rule of practice under test does not depend on it. Adding `tilesToCamp: 2` to `combat` brings the state to what the game makes.

**4. `tests/sim/saved-game-records.test.mjs:127`, „a span of many minutes raises „Najdalej”…”, now loses part of its ten spans.** The character dies in a fight on the way, and the later spans do nothing. The test still asserts `farthest` and passes. `nobodyAttacks(t)` restores the full length.

## What holds

- `src/browser/sim/saved-game.ts` `journeyOf`: both sets of checks stand, main's of the distances of the fights and the task's `startRecords`. Only the comment was merged by hand.
- `withPracticeCounted` with real fights: an attack and its resolution do not move the character, so a blow counts by the tile it was struck on. No run of a fight's practice outside `passMinutes` was found.
- D-1470, merged by hand: the sentences, the relations, the rationale and the rejected ways of both sides are all there. D-1510 to D-1513 and D-1530 to D-1533 do not collide.
- `journey-page.tsx`, `journey-page.css`, `guidelines/coding-saved-game.md`, `tests/view/journey-page.test.mjs`, `tests/sim/journey-purchases.test.mjs`: the resolutions keep both sides. `opponent.ts` and `journey-records.ts` are both in the table of `guidelines/coding-simulation-module.md`.

## Declined to judge

All are outside the merge: they belong to slices not yet made.

- `SAVED_GAME_VERSION` is 55, main's number, while the branch's shape holds the records and main's 55 does not, so a game saved by main at 55 is not of the branch's shape. Slice 12 raises it to 57.
- `tests/sim/saved-game-fixture.mjs` says that no saved game of version 55 exists on any server, which stops being true once main runs it. Slice 12 rewrites the number.
- A carried journey still pays no practice, and `foundation_check.py` reports five quotations of D-546. Slice 8.
- The *Verification* of D-1470 says no test checks the records on the strip and the page, though tests do. Slice 11.

## Checks

All in the task worktree at the head unless said otherwise.

- `git rev-parse HEAD` = the head; `.the-way` at the pinned commit.
- `npm run build`: exit 0. `npm run typecheck`: no error printed.
- `python -B .the-way/elements/common/foundation_check.py`: 5 errors, all the quotations of D-546 left to Slice 8, nothing else.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0.
- `npx prettier --check` on `saved-game.ts`, `journey-page.tsx`, `journey-page.css`, `journey-page.test.mjs`, `journey-purchases.test.mjs`: exit 0. `npx eslint` on the same files without the CSS: exit 0.
- Through `heavy.py`, `node --test --test-concurrency=2`, `tests/sim/`: `journey-practice`, `journey-discoveries`, `journey-purchases`, `journey-beside`, `journey-run`, `journey-attacks`, `saved-game-records`, `saved-game-journey`, `carried-team`, `carried-journey`, `carried-versions`, `carried-fields-versions`, `carried-fields-53`, `carried-fields`, `carried-save`, `saved-game`, `saved-game-fight`, `import-cycles`: 469 tests, 3 fail (finding 1), about 13 minutes.
- Through `heavy.py`, `tests/view/`: `journey-page`, `journey-strip`, `journey-end-window`, `journey-practice-line`, `journey-records-card`, `journey-screen`, `journey-elsewhere`, `journey-clock`, `journey-hints`, `journey-saving`: 107 pass, 0 fail.
- Through `heavy.py`: `tests/sim/` `journey-pace`, `journey-size`, `journey-faults`, `journey-tiles-run`, `closed-outings`, `reset-scope`, `team`, `saved-game-pieces`, `saved-game-spells`, `saved-game-dish`, `encounters`, `dish-condition`, and `tests/view/` `combat-line`, `fight-strength`, `opponent-row`, `knowledge-card-facts`, `broth-and-pemmican`, `journey-body`: 236 pass, 0 fail.
- Not run: the full suite and the whole directories (the user's limit and the method), `tests/quality` (the size of files and functions is unverified here), and a walk in a browser.

## Reaches beyond the dispatch

- `src/browser/sim/journey.ts`, `journey-records.ts`, `passMinutes` of `game.ts`: to see how the records and the practice meet main's fights.
- D-1161, D-1162, D-1470 and D-1510 to D-1513 in `foundations/decisions.md`.
- `tests/sim/journey-practice.test.mjs` and `saved-game-records.test.mjs`, the parts around the failures.

## Working copies

- `.runs/review-merge/copy/` (scratch copy of `dist/` and `tests/sim` for the probe): removed.
- Three logs of test runs, `.runs/review-merge-sim.log`, `review-merge-view.log` and `review-merge-b2.log`, which I placed beside the assigned directory, not in it: removed.
- `dist/` of the task worktree was rebuilt by `npm run build`.

## Unread material

The frozen task and the plan were read whole. Of the combined diff and of what the merge brought in, I read the foundation, the guidelines of the saved game and of the simulation module, `src/browser/sim/` and the merged files; of the other files main brought (the balance scripts, the skills, the views, the new document of version 53 and most of main's tests) I read no diff and ran the tests named above. The guideline files were not read whole: the dispatch names none.

## Searches not found or unclear

none
