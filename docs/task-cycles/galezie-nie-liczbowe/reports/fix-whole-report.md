# Fix of the findings of the whole-change review

**Status:** done

## Commits and files

Range from cc71bc48:

- e0a8323b — code and tests
- 467cec9c — foundation

| file | added | removed |
|---|---|---|
| foundations/decisions.md | 140 | 140 |
| src/browser/sim/body.ts | 17 | 17 |
| src/browser/sim/branch-actions.ts | 2 | 2 |
| src/browser/sim/combat-spells.ts | 7 | 5 |
| src/browser/sim/combat.ts | 15 | 16 |
| src/browser/sim/data/items.ts | 4 | 1 |
| src/browser/sim/data/resources.ts | 4 | 1 |
| src/browser/sim/run.ts | 9 | 9 |
| src/browser/sim/understanding.ts | 6 | 7 |
| src/browser/view/combat-line.ts | 4 | 3 |
| tests/sim/attack-possible.test.mjs | 9 | 7 |
| tests/sim/branch-condition.test.mjs | 3 | 0 |
| tests/sim/dismantle.test.mjs | 1 | 0 |
| tests/sim/great-renewal.test.mjs | 2 | 0 |
| tests/sim/paw-kick.test.mjs | 12 | 5 |
| tests/sim/saved-game-fixture.mjs | 7 | 12 |
| tests/sim/saved-game.test.mjs | 4 | 4 |
| tests/sim/skills.test.mjs | 1 | 0 |
| tests/sim/spells-data.test.mjs | 2 | 0 |
| tests/sim/summon.test.mjs | 40 | 3 |
| tests/sim/throw.test.mjs | 9 | 4 |
| tests/sim/warm-meal.test.mjs | 1 | 0 |
| tests/view/branch-picks.test.mjs | 6 | 0 |
| tests/view/discovery-band.test.mjs | 15 | 0 |

Product code changes are comments only.

## Findings

All ten are fixed; none is contested.

1. Four unheld behaviours. great-renewal gained the case `[7, 2]` (a piece worn by half or less stays). summon gained a test of a landing with exactly the price left (and one short of it), with the events of both, and a test of the reason "jeszcze nieodkryte: grzyb" for „Przywołaj". Check: each of five mutants of the built code (the `wear > half` condition, `<` to `<=` in `summonedHere`, the `summon` kind dropped from the undiscovered part, an event on success, an event on refusal) made its test file exit 1.
2. Verification sentences in `foundations/decisions.md`. Only Verification text changed. Parts a test holds moved to the `tests:` clause; a pair stays for unheld parts only. `decision:` lines were added to tests that held a sentence without saying so (D-119, D-140, D-150, D-289, D-290, D-300, D-306, D-309, D-363, D-495, D-496). Check: foundation check, 0 errors.
3. Header of `branch-actions.ts` names the hex grid.
4. The two false-equals-false assertions of paw-kick and throw now lay a map of the test's own that suppresses the tree and assert `true`; the paw-kick title changed with it.
5. The three comments name the throw beside the blow.
6. attack-possible lays `MAPS.twoAttackers` and deletes it; no map of the data is changed.
7. Last fight of the full saved game: practice `{oneHandedCombat: 3, tending: 2, kicking: 1}`, health 88, the second stick breaks too, the throw takes a club from the backpack (`refill: true`), the main hand is empty after it, the stick's wear is 0. One club stays in the backpack, so the record had two before the fight. The assertions of `saved-game.test.mjs` on this record follow it.
8. Both spells-data tests of D-290 quote its second paragraph too.
9. discovery-band has a case for the band that names „Napaść możliwa za mniej niż".
10. The listed comments were re-wrapped to 100 columns; their wording is unchanged.

## Checks

| command | exit | note |
|---|---|---|
| `npm run build` | 0 | |
| `npm run typecheck` | 0 | |
| `node --test --test-concurrency=2 <changed *.test.mjs>` | 0 | 154 pass; run before the later edits of the fixture and saved-game.test |
| queue: `node --test --test-concurrency=2 tests/sim/saved-game*.test.mjs tests/sim/carried-*.test.mjs` | 1 | my first fixture edit (`wear: {}`, the loader wants every counted weapon) |
| same, second run | 1 | 348 pass, 2 fail: my removal of the backpack club broke two tests that need it |
| `node --test tests/sim/saved-game.test.mjs` | 0 | 84 pass |
| same queue batch, third run | 0 | 350 pass |
| `npx prettier --check` and `npx eslint` on the changed src and test files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | |

Not run: `npm test` and the whole gate (the handoff: CI is the gate); no `progression` measurement (the human gives its start); no browser (comments, tests and Verification only).

The new tests and assertions were not run failing first, since the behaviour was already right; finding 1 is covered by the mutants above instead. The other new assertions have no mutant run.

No check ran longer than 15 minutes; the queue batch took about 9 minutes of test time.

## Own-work check

Requirement most likely unmet: finding 2 across all changed entries (a sentence still saying no test holds what a test holds, or the reverse). Check: I read the added Verification lines and the remaining "which no test holds" passages of the changed entries, and ran the foundation check (0 errors). The reading found the wording consistent; it did not prove each held part by a mutant.

## Choices

- D-771, D-773, D-774, D-775 and D-772: the pair that compared "with the decision" now covers only the part no test holds. Rejected: keeping the whole-decision pair. Cost if wrong: a reviewer loses a broader comparison.
- Finding 6: a map of the test's own, rather than contesting. Cost if wrong: none seen.
- Finding 7: changed the record and its two assertions rather than removing the throw from the record. Cost if wrong: the fixture no longer holds a turn whose strike took a stick and did not break it.

## Reach beyond the dispatch

`tests/sim/saved-game.test.mjs`, two assertions and a comment, because they describe the record of finding 7.

## Working copies

`.runs/fix-whole/` under the worktree (helper scripts and logs, no copy of the tree); removed. Mutants were written into the ignored `dist/` and the original text written back. Nothing from it needs keeping.

## Other places that state what changed

`git grep -n "weapon of a blow\|for a strike, which takes\|closed with its tree on Martwa\|imports only the data"`. Found and left: `foundations/decisions.md:7631`, a rationale about the instrumental naming "what a blow is struck with" (a rationale, outside the findings); `tests/sim/great-renewal.test.mjs:277`, a title naming Martwa strefa, which that map does suppress.

## Defects left uncorrected

- `tests/sim/warm-meal.test.mjs`, the D-71 `decision:` line on "a minute of the meal passes at a fire and on a map that does not cool": its quotation also speaks of clothing wearing, which that test does not assert. D-71's pair now names the wear in that step as unheld.

## Unread material

none (task.md was read in two parts)

## Searches not found or unclear

none

## Problems observed

A `decision:` quotation may quote a whole two-part sentence while its test asserts one part; the foundation check does not see that (the case above).
