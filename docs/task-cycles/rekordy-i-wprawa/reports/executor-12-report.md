# Report: executor of slice 12

**Status:** done

## Commits and files

`29422a254` feat: raise the version of the saved game to 57 and keep the document of version 56
(branch `merge/rekordy-main`, base `71e99b97a`, not pushed).

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/sim/saved-game.ts` | 1 | 1 |
| `tests/sim/carried-document-56.mjs` (new) | 4352 | 0 |
| `tests/sim/carried-fields-56.test.mjs` (new) | 8 | 0 |
| `tests/sim/carried-journey.test.mjs` | 16 | 2 |
| `tests/sim/carried-versions.test.mjs` | 26 | 3 |
| `tests/sim/saved-game-fixture.mjs` | 3 | 3 |

`carried-document-56.mjs` is `WITH_JOURNEY` of the fixture at `3b3b8d345`, written by a one-time
script and Prettier; a deep comparison with that fixture gave `equal true 56`.

Two files of the slice's *Change* are left as they were:

- `tests/sim/carried-fields-versions.test.mjs`: it already demands 26 to 56 once the number is 57, and
  its list `[54]` is kept as the main branch has it. Version 54 has no document: by that file's
  comment it was the number of a change that took 56, so no server saved it. No other version from 26
  to 56 is without a document.
- `guidelines/coding-saved-game.md`: I found no sentence in it that this slice alters (it names no
  current version). The checks of the records and the two bound numbers already stand there.

## The reading of the merge

- `passMinutes` calls `withPracticeCounted` and then `reached(run)` after every minute. The first
  reads the tile of the character and the journey's `practiceFrom`, not `farthest`, so the order of
  the two does not change the result.
- `advanceJourney` spreads `span.run`, so `farthest`, into the journey and then calls
  `teamHavingBeen`, so „Najdalej” of the character still rises with it.
- A blow of a fight counts by the tile of the character at the end of its minute. A search of
  `src/browser/sim/combat.ts` for a change of the place of the character found none, and
  `tests/sim/journey-practice.test.mjs` („a blow of a fight counts by the same rule”) passed.
- No code of the merge needed a change.

## Checks

| Command | Result |
| --- | --- |
| `npm run build`, then `node --test --test-concurrency=2 tests/sim/carried-fields-versions.test.mjs` with only the number raised (the test written first) | build 0, test 1: versions with no file `[56]` |
| `npm run build` | 0 |
| `node --test --test-concurrency=2` of `carried-fields-versions`, `carried-fields-56`, `carried-versions`, `carried-journey`, `saved-game-records` | 0; 164 passed |
| `heavy.py -- node --test --test-concurrency=2` of `carried-fields`, `carried-version-groups`, `saved-game-journey`, `journey-practice`, `journey-pace`, `journey-attacks`, `journey-signposts` | 0; 94 passed, 733 s |
| `npm run typecheck` | 0 |
| `npx eslint` of the six changed files | 0 |
| `npx prettier --check` of the six changed files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0; 0 errors |

The second batch ran about 12 minutes, under the 15 that would call for a note.

Invariant tests seen failing once (the code broken for a moment, then restored with `git checkout`):

- `carried-versions`, „start from 0 and 0” (55 and 56): with the default of a missing record set to 1
  in `carried-team.ts`, `node --test --test-name-pattern="start from 0 and 0" tests/sim/carried-versions.test.mjs`
  exit 1, 2 failed; restored, exit 0.
- `carried-fields-56`: with `if (version === 56) (field("pace") as number).toFixed();` added to
  `carried-save.ts`, `node --test tests/sim/carried-fields-56.test.mjs` exit 1
  („game.pace: missing, the reader throws”); restored, exit 0.
- Two attempts at a break of the second test did not count. One did not compile (so the run failed on
  a missing module). One made the reader ignore `journeyPace`, and `carried-fields-56` still passed:
  the file of an older version takes a field that the full documents of the current version hold as
  shown there. The pace of a version 56 document is held by `carried-versions` and `carried-journey`,
  which list it with pace 2.

## Not run

- The tests the plan leaves to Slice 13: `saved-game`, `saved-game-dish`, `saved-game-fight`,
  `saved-game-pieces`, `saved-game-spells`, `carried-save`. Several assert or set the literal 56
  (`saved-game-pieces.test.mjs:284`, `saved-game-spells.test.mjs:264` and `:767`,
  `saved-game-fight.test.mjs:148`, `saved-game-dish.test.mjs:25`), so expect failures there until
  that slice. I did not run them to confirm it.
- The full set, whole directories, `tests/quality`, browser tests: limits of the user.

## Own-work check

The requirement judged most likely to be missed: a journey going on in a version 56 document pays all
its practice, that of the camp tile too, and raises both records, while the other characters get 0
and 0. Checks: the new case `DOCUMENT_OF_56` in the practice-and-records test of `carried-journey`
and the new test of the records in `carried-versions`. Both passed.

## Walk

The slice alters one behaviour a player can meet: a save of version 56 is now carried (characters
start at 0 and 0, a going journey ends and pays). No walk was made: the slice's *Checks* give none, no
screen changed, and another agent walks the game in the task worktree. The requirement is held by the
tests above; a walk with a real version 56 save stays unchecked.

## Choices

- A separate test for the records of all four characters in `carried-versions`, for 55 and 56, rather
  than an assertion inside the long loop over versions 50 to 56, whose older documents have other
  records. Cost if wrong: one test to move.
- `DOCUMENT_OF_56` was also added to the lists of `carried-journey` that hold 55 (pace, same as the
  current version, „Idź — obóz”, the conditions of a journey).

## Reaches beyond the dispatch

- `plan.md`, lines 80-92 and 398-403 and a search for `coding-saved-game`: to learn what change the
  guideline was listed for.
- `tests/sim/carried-fields-fixture.mjs`, whole: to find a break that the test of the fields catches.
- Parts of `journey.ts`, `journey-records.ts`, `journey-tiles.ts`, `carried-save.ts`,
  `carried-team.ts`, `journey-practice.test.mjs`: the reading of the merge and the breaks.

## Working copies

`.runs/wt-merge/.runs/executor-12/` under the task worktree (a script, a copy of the fixture at
`3b3b8d345`, logs): removed.

## Other places that state what changed

Searched the tracked files for „wersja/version” followed by 54 to 57 and for ranges „24 to 55” and
„26 to 55”, without the kept documents. Changed: the head comment of `carried-versions.test.mjs` and of
`DOCUMENT` in `saved-game-fixture.mjs`. Named only, outside my *Change* (Slice 13):
`tests/sim/saved-game-spells.test.mjs:261` („the current version 56”), and
`tests/sim/saved-game.test.mjs:339` and `:879` (seen in the first search of the reading).

## Unread material

`foundations/decisions.md` D-206, `foundations/invariants.md` save-version and saved-game-reader,
`carried-document-52.mjs` (read the head of 53 and 55 instead), `carried-fields-52.test.mjs` (read 53
and 55 instead).

## Searches not found or unclear

- The plan lists `guidelines/coding-saved-game.md` in the slice's *Change* without saying what to
  change there, and I found nothing to change.
