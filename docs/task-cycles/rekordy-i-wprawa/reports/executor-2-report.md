# Report: executor of slice 2

## Status

done with concerns

- `tests/sim/journey-run.test.mjs`, named in the slice's *Checks*, has 2 failing cases. They fail because „Najdalej” now rises, as the *Goal* asks. The file is neither in my *Change* nor in the *Goal*'s list of files left failing, so I did not change it.
- Five test files that read the kept documents are missing from the *Goal*'s list (see "Tests that may fail outside the list").
- The *Verification* of D-1531 now says something that is no longer true.

## Commits and files

- `453f14629` feat: :sparkles: hold the records of journeys in the game state and load them strictly
- `0c5b56a1c` test: :white_check_mark: quote the sentence the death case of the records holds

| File | Added | Removed |
| --- | --- | --- |
| `guidelines/coding-saved-game.md` | 11 | 1 |
| `src/browser/sim/carried-team.ts` | 17 | 0 |
| `src/browser/sim/game.ts` | 2 | 0 |
| `src/browser/sim/journey.ts` | 21 | 1 |
| `src/browser/sim/saved-game.ts` | 40 | 2 |
| `src/browser/sim/types.ts` | 17 | 0 |
| `tests/sim/carried-team.test.mjs` | 29 | 0 |
| `tests/sim/saved-game-records.test.mjs` (new; counts of the first commit) | 276 | 0 |

The second commit changes one line of the new test file. Not pushed. `SAVED_GAME_VERSION` is unchanged.

## Checks

Free memory before the runs was about 14.6 GB.

- Test first: `npm run build` (0), then `node --test --test-concurrency=2 tests/sim/saved-game-records.test.mjs` before the code: 13 of 13 failed (non-zero exit). After the code, with the final test file: 13 of 13 passed. Between these two runs I changed the test itself: the journey program went from „Eksploruj” to „Wędruj”, because with „Eksploruj” the fixture's character never leaves the camp.
- Each refusal seen failing with its check removed, by breaking `dist/browser/sim/saved-game.js` and running only `tests/sim/saved-game-records.test.mjs` (exit 1 each, the expected case failing, file restored):
  - `farthestReturn > farthest` removed;
  - `practiceFrom > farthestBefore` removed;
  - character's `farthest` below `farthestBefore` removed;
  - character's `farthest` below the journey's removed;
  - `count` removed from each of `farthest`, `farthestReturn`, `practiceFrom`, `farthestBefore`;
  - the exact-keys check loosened for a missing key.
  - The first round showed that removing `count` from `farthestBefore` failed nothing, because other checks caught every wrong value. I changed the case's fraction from 0.5 to 6.5, and the second round failed as expected.
- Reader case in `carried-team.test.mjs`: written after the code; seen failing (exit 1, 31 pass, 1 fail) with the raise of `farthest` removed in `dist/browser/sim/carried-team.js`, passing after a rebuild.
- `npm run build`: 0.
- `node --test --test-concurrency=2 tests/sim/saved-game-records.test.mjs tests/sim/carried-team.test.mjs tests/sim/journey-pace.test.mjs tests/sim/journey-run.test.mjs`: non-zero, 74 tests, 72 pass, 2 fail (below).
- `npm run typecheck`: 0.
- `npx eslint <changed code and test files>`: 0.
- `npx prettier --check <changed files>`: 0.
- `node tests/quality/eslint-size-rules.mjs` (extra): 0 functions and files over a threshold.
- `python -B .the-way/elements/common/foundation_check.py`: 1, 8 errors: the 7 broken quotations of D-546 and D-200 and the missing test of `journey-practice`. These are the errors the *Checks* allow.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors.
- Not run: the full set of tests and any directory of tests (the user's limit; CI runs them).

### The 2 failing cases of `journey-run.test.mjs`

- "a program leads the character from the camp over the border of two lands and back, and its loot goes to the chest": `assert.deepEqual(last.team.characters, start.team.characters)` (line 93) now sees `farthest` 5 against 0.
- "a program that never turns back leads to a death, …": `assert.deepEqual(settled.team.characters, start.team.characters)` (line 169) now sees `farthest` 6 against 0.
- On the base `ac5ee845a`: 22 of 22 pass.
- Suggested repair for the slice the orchestrator chooses: expect the start's characters with Ala's `farthest` raised to the journey's `farthest`. The same shape of assertion at lines 211 and 241 passes today only because the character does not leave the camp there.

### Tests that may fail outside the list

Found by search, **not run** (not in my *Checks*). These import `saved-game-fixture`, `saved-game-documents` or a kept document and are not in the *Goal*'s list:

- `tests/sim/carried-combat-set.test.mjs`
- `tests/sim/carried-decisions.test.mjs`
- `tests/sim/carried-trees.test.mjs`
- `tests/view/page-carried-save.test.mjs`
- `tests/view/page-restore.test.mjs`

`tests/sim/carried-outings.test.mjs` and `tests/sim/closed-outings.test.mjs` compare characters and may also be affected; I did not check their assertions.

## Own-work check

- Requirement most likely missed: „Najdalej” stays after a reset that keeps the character (task, item 1), which no case of mine reaches.
- Check: `resetByScope` with „Mapy” alone and with programs alone, on a state whose characters hold 9 and 4, then save and strict load. Both kept 9 and 4 and loaded.
- Also checked: a version 52 document with a journey, without the new keys, carried by `carriedSave`, gave 0 and 0, no journey, and loaded strictly. Counting that journey for the records is Slice 8's.
- A first probe of a reset with a journey refused to load because the probe itself had no `saveTimeMs`; with it, it loaded.

## Walk

The slice alters no behaviour a user sees: no screen or answer shows the new numbers. One effect of the unfinished branch: a version 53 save written without the new keys is refused as `shape` and goes to the reader until Slice 12 raises the version.

Requirements left to later slices: „Najdalej z powrotem” rising and the practice paid (Slice 4), the closing of a carried journey (Slice 8), the version (Slice 12).

## Choices

- `advanceJourney` returns the same `team` object where the record does not rise. Rejected: a new team on every call. Cost if wrong: none known.
- The load's checks stand in two helpers, `characterRecords` and `startRecords`, in `saved-game.ts`. Rejected: inline in `team` and `journeyOf`.
- Nothing sets `farthestReturn` to 0 at a death; nothing raises it yet either. I read that as Slice 4's.
- Three cases carry a `decision: D-1531` line, as the method asks for a test that holds a sentence.

## Other places that state what changed

- Searched: the constructions of `Character` (`completedMaps: [`, spreads of a character) and „Najdalej”, `farthest`, `najdalsze pole` outside tests and the foundation.
- Changed: `guidelines/coding-saved-game.md` ("Odmowa zamiast wyjątku" and "Podróż po wczytaniu").
- Looked at, nothing to change: `reset-scope.ts`, `resurrection.ts` and `balance/engine.mjs` spread the character, so they keep the records; `carried-outings.ts` builds a document for the reader, which gives 0 and 0.
- Named, outside my *Change*: `foundations/decisions.md`, D-1531, *Verification* ("No invariant and no test checks any part of this decision"). It is now untrue: tests hold „„Najdalej” rises as the character goes and stays after every end of a journey” (not the reset part) and „Both records stay with the character when its saved game state is carried to a new version”.

## Reaches beyond the dispatch

- `src/browser/sim/outing.ts` (`besideJourney`): where the team of a span comes from.
- `carried-outings.ts`, `carried-save.ts`, `reset-scope.ts`, `balance/engine.mjs`: other places that build characters.
- `tests/sim/journey-run.test.mjs`: the fixture program for a return, and the failing assertions.
- `.the-way/elements/decisions/template.md`, "Verification": the form of the `decision:` line.
- `.the-way/task-cycle/change/walkthrough.md` and `slice.md`: the method names them.

## Working copies

- `.runs/executor-2/base`, a worktree of `ac5ee845a`, with a junction `node_modules` to the task worktree's. The junction was removed first, then the worktree; `git worktree prune` run; `.runs/executor-2/` removed. The task worktree's `node_modules` is intact.
- Small scripts and probes directly in `.runs/` (`executor-2-edit.py`, `executor-2-mutate.py`, `executor-2-probe.mjs`): removed. They stood outside the directory the handoff names.

## Unread material

The foundation entries, guidelines and task passages were read whole. Of the files I changed, `saved-game.ts`, `game.ts`, `types.ts` and `carried-team.ts` were read only by ranges and searches, not whole.

## Searches not found or unclear

- The *Goal* lists the tests left failing and also says "every test that reads `saved-game-fixture.mjs` or compares a whole created character". The list misses files that meet that description, and `journey-run.test.mjs` meets it while standing in *Checks*.
