PASS 29422a254536df076e70f9714e6453948280114b

# Review of slice 12: range `71e99b97a..29422a254`

Blocking: 0. Minor: 1. Out of scope: 0.

## Findings

### Minor 1: the new test cites a sentence of D-1531 it cannot see broken

- **Place:** `tests/sim/carried-versions.test.mjs:1498-1514`.
- **What:** the test carries the `# decision: D-1531 "Both records stay with the character when its saved game state is carried to a new version"` line. The documents of versions 55 and 56 hold no records on any character. The test asserts 0 and 0 for three characters, and 5 and 5 for the journey's character, which `teamCarriedHome` gives.
- **Why it matters:** if `carriedRecords` in `src/browser/sim/carried-team.ts:537-547` dropped every record, this test would still pass. A reader would take the cited sentence as held here. The assertion itself holds item 11 of the task ("start from 0 and 0"), which is correct.
- **Evidence:** read of the two kept documents (`compare.mjs` printed no `farthest*` key on any of the four characters of version 56) and of `carriedRecords`.
- **Not blocking:** the sentence is held elsewhere, by the `WITH_JOURNEY` case of `tests/sim/carried-journey.test.mjs:464` (9 and 5 carried), under a D-1530 line. The slice does not write D-1531.

## What was checked and holds

- `SAVED_GAME_VERSION` is 57. The reader has no new comparison with a version. `rescued` now means version 57 alone.
- `DOCUMENT_OF_56` is deeply equal to `WITH_JOURNEY` of `tests/sim/saved-game-fixture.mjs` at `3b3b8d345`, the second parent of the merge `71e99b97a`.
- Carrying of versions 55 and 56 into 57: three characters get 0/0, the journey's character gets 5/5 and is paid the practice of the journey, and the strict load refuses both documents with `version`.
- Crafted input, versions 55 and 56: a journey with `farthest`, practice and `practiceFrom` at the largest safe integer; records that are negative, text, fractional, over the safe range or out of order; a journey with unreadable `farthest` and `practice`; a journey of a character the team does not list. None threw, and each carried game loads.
- A document of version 55 or 56 that names record fields has them carried (`carriedRecords` compares no version). The player's own save is the only thing it reaches, as with a document of the current version.
- `carried-fields-versions.test.mjs` is unchanged, as it may be: it demands 26 to 56, and `[54]` has no document by its own comment. The executor's report names it.
- The reading of the merge in `passMinutes`: `withPracticeCounted` reads the character's tile and `practiceFrom`, not `farthest`, so its order with `reached` changes nothing. `advanceJourney` still raises „Najdalej” from the journey's `farthest`. A blow counts by the tile at the end of its minute.
- `guidelines/coding-saved-game.md`: unchanged. I found no sentence in it that the slice makes false.
- Places that still name 56: only the Slice 13 tests (`saved-game.test.mjs`, `saved-game-dish`, `saved-game-fight`, `saved-game-spells`), no finding by the dispatch.
- The executor made no walk and says that a walk with a real version 56 save stays unchecked, with a reason.
- The handoff's row 7 (D-546) has no current range. I read the entry whole. The reader agrees with its sentence on the camp tile of a save from before the records.

## Declined to judge

none

## Checks run

All in a worktree of `29422a254` under `.runs/review-slice-12/wt`.

| Check | Result |
| --- | --- |
| `npm run build` | 0 |
| `npm run typecheck` | 0 |
| `node --test --test-concurrency=2` of `carried-fields-versions`, `carried-fields-56`, `carried-versions`, `carried-journey`, `saved-game-records` | 0; 164 passed, 8 s |
| `node --test --test-concurrency=2` of `journey-practice`, `journey-attacks` | 0; 25 passed |
| `heavy.py -- node --test --test-concurrency=2` of `carried-version-groups`, `journey-signposts` | 0; 18 passed, 577 s |
| `npx eslint` of the six changed files | 0 |
| `npx prettier --check` of the six changed files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (task worktree) | 0 errors |
| `node compare.mjs` (the kept document against the fixture of `3b3b8d345`) | equal, both 56 |
| `node probe.mjs` (the crafted documents above) | all carried, all load, all refused by the strict load as `version` |

The first attempt of the build and of the probe failed because the new worktree had no `node_modules`. A junction to the task worktree's `node_modules` fixed it.

## Not run

- `tests/sim/carried-fields.test.mjs`, `saved-game-journey.test.mjs`, `journey-pace.test.mjs`: the executor reports them passed on this commit; I did not repeat them.
- The Slice 13 tests, the full set, whole directories, `tests/quality`, browser tests: limits of the dispatch.
- No walk in the running game.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- Beyond the handoff I read `src/browser/sim/carried-team.ts`, parts of `carried-save.ts`, `closed-outings.ts`, `journey-records.ts` and `game.ts`, to check the trust boundary and the merge.
- The diff `be956b653..71e99b97a` of `src/browser/sim`, searched for practice, distance and place: the reading of the merge.
- D-546, whole: row 7 of the plan's entries and the payment of a carried journey.

## Working copies

- `.runs/review-slice-12/wt` (worktree of `29422a254`, with `probe.mjs` and the `node_modules` junction): the junction was removed first, then the worktree, then `git worktree prune`. The task worktree's `node_modules` is intact.
- `.runs/review-slice-12/` (copy of the fixture at `3b3b8d345`, `compare.mjs`, logs): removed.

## Unread material

`plan.md` beyond the section in the handoff; `tests/sim/carried-document-52.mjs` of the plan's *Read* (I read the heads of 55 and 56 instead); `src/browser/sim/saved-game.ts` only around the version constant, as the diff changes one line. The kept document of version 56 was compared by script, not read line by line.

## Searches not found or unclear

none
