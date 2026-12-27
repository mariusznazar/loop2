# Report — executor of slice 13

**Status:** done with concerns

## Concern

The *Goal* says the reader accepts a count of ore "on a map that asks for it alone ... or as today's
rule for made pieces says". I took the second limb: the reader does **not** compare the count with the
map's condition, as for made pieces (comment of `madeHereCounts` in `saved-game.ts`: "Whether the map
asks for the item is not compared"). A count of ore on a map that asks for no ore therefore loads as
it stands. A refusal would compare a well-formed document with today's data of the game, which D-213
refuses ("The load refuses a document only where it is badly formed"). The spec's section 5 puts "It
counts a material only on a map that asks for it" in a sentence of its own, which the simulation
holds (`tests/sim/extraction.test.mjs`, case "another map"). The accept test in
`saved-game-extracted-here.test.mjs` runs on the fixture's maps, which ask for no ore, so it pins
this reading. If the reader was meant to refuse there, that needs a change of D-213.

## Result

No behaviour of the product code needed a change: every rule of the *Goal* already held. The slice adds
tests and changes one comment and one guideline paragraph.

## Files (commit `c738f696`)

| File | + | - |
| --- | --- | --- |
| `tests/sim/extracted-here.test.mjs` (new) | 198 | 0 |
| `tests/sim/saved-game-extracted-here.test.mjs` (new) | 43 | 0 |
| `stryker.config.json` (both new files in `tap.testFiles`) | 2 | 0 |
| `guidelines/coding-saved-game.md` | 4 | 2 |
| `src/browser/sim/saved-game.ts` (comment only) | 3 | 3 |

Where each rule of the *Goal* is held:

- change of rules or groups, discard, switch: `extracted-here.test.mjs`, first test;
- edit and discard of the trip plan alone (`trip-plan-progress`, row 36 of *Foundation entries*): second test;
- new map run: third test (`restart`);
- brought ore never counts, „Rozłup” counts 2, „Wyrzuć” takes the brought ore first: fourth test;
- whetstone: fifth test;
- a map that asks for no ore counts none: already held by `tests/sim/extraction.test.mjs`
  ("the ore an extraction brings is counted where the map asks for it ..."), not repeated;
- reader: `saved-game-extracted-here.test.mjs`.

## Checks

| Command | Exit |
| --- | --- |
| `npm test -- tests/sim/extracted-here.test.mjs` (5 tests) | 0 |
| `npm test -- tests/sim/saved-game-extracted-here.test.mjs` (2 tests) | 0 |
| `npm test -- tests/sim/saved-game-made-here.test.mjs` (8 tests) | 0 |
| `npm test -- tests/sim/extraction.test.mjs` (21 tests) | 0 |
| `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_mutation_test_selection.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |
| `npx prettier --check` and `npx eslint` on the changed code files | 0 |

Failing runs. The code already had the behaviour, so each was seen by breaking the source for a
moment, then `git checkout -- src` (all run before the commit):

| Break | Test file | Exit | Failed test |
| --- | --- | --- | --- |
| reader drops `made > held[item]` | `saved-game-extracted-here` | 1 | "a count of ore that the backpack cannot hold is refused" (`save-version`; the first failing test the *Goal* names) |
| trip-plan edit calls `nothingCounted` in `programs.ts` | `extracted-here` | 1 | "an edit and a discard of the trip plan alone ..." (`trip-plan-progress`) |
| `nothingCounted` keeps the counts | `extracted-here` | 1 | "a change of rules or groups ..." |
| `countsAfterPiecesWent` does not lower | `extracted-here` | 1 | the „Rozłup”/„Wyrzuć” test and the whetstone test |

The restart test and the accept test of the reader were not seen failing; neither holds an invariant.

The first run of `extracted-here.test.mjs` failed one test on its own setup (the chest is
`{ pieces: ... }`, and I had written the ore beside `pieces`); fixed in the test, then 5 of 5.

Not run: the full suite (not the slice's to run).

## Own-work check

- Requirement most likely not met: the reader "on a map that asks for it alone". Check: the accept
  test loads an ore count on maps that ask for no ore; it passes, so the reader does not refuse there.
  See *Concern*.

## Walk

The slice alters no behaviour a user sees: tests, one comment and one guideline paragraph.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-213 and D-136, whole: the reader clause and the sentence the tests quote.
- `grep` of `task.md` and `spec.md` for the reader and the count: to settle the reader clause.
- `tests/sim/laid-map.mjs`, `saved-game-fixture.mjs` (`mapId` lines), parts of `extraction.test.mjs`,
  `extracted-here-data.test.mjs`, `order-run.test.mjs`, `trip.test.mjs`: how to set up the cases.
- `src/browser/sim/landing.ts`, `extraction.ts`, `run.ts`, `programs.ts`, passages: where ore leaves or
  enters the backpack and where the count is reset.

## Working copies

`.runs/executor-13/` held the break script and a test output; removed with
`rm -r ".runs/executor-13"`. No worktree
or clone made.

## Other places that state what changed

What changed is the wording "pieces made" to "made or extracted" for counted items. Searched over the
files git lists: `madeHere` in `src` and `tests`; `madeHereCounts` with "przebiegu" / "of a map run",
"number(s) of made pieces/cords", "liczby zrobionych".

- Changed: `src/browser/sim/saved-game.ts` (comment of `madeHereCounts`),
  `guidelines/coding-saved-game.md` (paragraph on `madeHere`).
- Only named, outside my *Change*:
  - `src/browser/sim/types.ts:499-502`: "For each counted item made in this map run that still counts
    as made here" omits extracted ore. It is the one place I would change.
  - `tests/sim/carried-fields.test.mjs:206`: label "the number of made pieces end with the map run".
  - `tests/sim/saved-game-made-here.test.mjs:1-3` and `made-here-leaves.test.mjs:5`: headers about
    made pieces; still true of their own cases.

Repeats (code of the same shape, not merged because the other files are outside my *Change*):

- `onRun` and `BASE` in `tests/sim/extracted-here.test.mjs` follow `sent()` and `BASE` in
  `tests/sim/made-here-reset.test.mjs:22-55`. Difference: mine takes ore from the chest by the trip plan.
- `stepped` in `tests/sim/extracted-here.test.mjs` follows `stepped` in
  `tests/sim/order-run.test.mjs:46-60`. Difference: mine always takes an action and starts it at the
  current minute.

## Unread material

- `src/browser/sim/saved-game.ts`: I did not read it whole before changing it. I read the list of its
  top-level declarations and lines 1440-1660; the change is one comment there.
- `stryker.config.json`: not read whole; changed by search.
- All else my section names was read.

## Searches not found or unclear

- The *Goal*'s clause "on a map that asks for it alone" of the reader (see *Concern*).

## Choices

- Reader without a comparison with the map. Rejected: refusing a count on a map that asks for none —
  against D-213. Cost if wrong: one condition in `madeHereCounts` and a change of D-213.
- No test repeats „a map that asks for no ore counts none”. Rejected: a second copy of the case. Cost
  if wrong: one short test.
- I staged with `git add -A` over named directories once; `git status` showed only my five files.

No changed invariant test; no adaptation of the plan beyond the reading above.
