# Report: executor-11 (Slice 11)

- **Status:** done with concerns (5 tests fail for a reason outside this slice: the saved-game reader)

## Commit and files

`d1920d29a` test: :white_check_mark: hold the tests of weapons and armour to the new rounds of a fight

All under `tests/sim/` (added / removed): `breastplate.test.mjs` 38/66, `gear-combat-wear.test.mjs` 29/40, `gear-combat.test.mjs` 17/16, `piece-wear.test.mjs` 4/4, `shield.test.mjs` 60/152, `sword.test.mjs` 6/6, `throw.test.mjs` 28/25, `weapon-powers.test.mjs` 116/197, `weapon-wear.test.mjs` 11/9. `pieces-run.test.mjs` of the *Change* needed no edit. No product code changed.

## For the orchestrator: failing for another reason

`src/browser/sim/saved-game.ts` (`exchange`, `characterAction`, `CREATURE_ACTIONS`) still reads the old record of a turn: no `announced`, `defends`, `strengths`, `missed`, `reaction` or `defence`. A record the game writes today is therefore refused on load. All five fail at a load assertion, and all five also failed on the base (run before any edit), so none is a failing check of this slice. The slice that carries saved-game version 46 should make them pass:

- `tests/sim/throw.test.mjs`: „the record of a fight with a throw is saved and loaded as it was”
- `tests/sim/throw.test.mjs`: „a throw that carried the power of the weapon is loaded, and refused where it beat the creature” (its inputs are already moved to the new numbers: bear survives, fox is beaten, knife of damage 12)
- `tests/sim/weapon-wear.test.mjs`: „the counts of blows load back …”, „a count of blows below 0 …”, „the mark of a broken weapon of a turn …” (the last two hand-edit the record, so the new shape of the reader may ask them for a further change)

Their assertions after the load have not run.

## Checks

- Before the edits: `npm run build` through the heavy queue (ran; output showed no error), then the eleven test files of *Checks*: exit 1, 134 tests, 77 failed. The failures were in every file of *Change* but `pieces-run.test.mjs` (`piece-wear`, `sword` among the failing). `made-here.test.mjs` passed. `pieces-run.test.mjs` was therefore not seen failing.
- After, on the committed content, the same eleven files through the heavy queue with `--test-concurrency=2`: exit 1, 121 tests, 116 passed, 5 failed (the five above).
- `prettier --check` on the changed files: exit 0 (first run exit 1 on `gear-combat-wear.test.mjs`, fixed with `--write`). `eslint` on the changed files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 59 errors, all "quotation stands in no binding sentence" in files outside this slice's *Change*; none in the files of *Change*.
- Free memory read once before the first build: 11.4 GB; later runs went through the heavy queue without a separate reading.
- Full gate not run (CI on the request).
- No walk: tests only, no behaviour a user sees changes.

## Own-work check

Requirement most at risk: "a blow the wolf dodged wounds nobody, wears no weapon and starts no power but costs the resource". Case `weapon-powers.test.mjs` „a blow the wolf dodged wears no weapon and starts no power, and it is paid all the same” asserts damage 0, no power, wear 1 after one miss and one hit, and nature energy 92. It first failed (wear 2 instead of 1: the waiting „płomyk” let the character live a third round at health 14); with health 10 it passes.

## Choices

- Cases about protection, wear and powers fight the fox (no defence) instead of the wolf, which now dodges a strike by a draw; where a dodge is the point, a fixed seed is used (26 for the wolf's, 2 and 1 for the character's) with a precondition assertion. Rejected: searching a seed with `dodgeDraw` in each file. Cost if wrong: a change of the draw breaks the precondition, visibly.
- Deleted, rule gone:
  - `breastplate`: the two cases of a blow lowered by a dodge (replaced by one case of the breastplate alone on a blow below its protection), the cut of „Kopnij w łapę”, "a blow that a dodge brought to 0 wears no breastplate".
  - `shield`: the weakening of „Podcięcie”; the four cases of the dodge's reduction with a shield; the practice of the dodge by reduction (the new rules are held in `fight-turns.test.mjs`).
  - `weapon-powers`: „płomyk” at 0 after a waiting reduction; the order of reduction, „płomyk”, shield and „Kopnij w łapę” (with the only mention of D-771); „Rozbłysk” acting first. „płomyk waits while the creature dodges” became the miss case above.
  - `gear-combat-wear`: "a character the wolf kills before its action puts nothing on" (the character's turn now comes first).
  - `throw`: the „Parowanie” part of the throw's bonus case.
- The table „throwing first and then striking” lost its wolf column: a strike at the wolf hangs on a draw.
- No new case of the counterattack in the shield, breastplate or wear files: `fight-turns.test.mjs` already holds it for the shield, the breastplate, „płomyk”, Otulina, the wear and the break, and no dodge before it. A second copy would add no proof; the Goal's sentence on the counterattack is met there, not in the files of *Change*.
- Quotations of D-140, D-144, D-150, D-193, D-496, D-582 and D-791 in the changed files are now the current sentences; the thresholds of „Walka bronią jednoręczną” in `throw.test.mjs` are 550 and 870 (D-495).

## Other places that state what changed

none. The slice changes only what its tests expect. The stale quotations the foundation check lists in other test files belong to later slices.

## Reaches beyond the dispatch

- `tests/sim/fight-turns.test.mjs` (parts): how Slice 10 writes the same rules, and to avoid duplicates.
- `src/browser/sim/data/creatures.ts`, `combat-spells.ts`, `fight-resources.ts`, `random.ts`, parts of `data/skills.ts`, `data/enchanting.ts`, `data/balance.ts`, `data/actions.ts`, `program.ts`, `run.ts`: the numbers the expected values are reckoned from.
- `src/browser/sim/saved-game.ts` (the combat record reader): cause of the five failures.
- `foundations/decisions.md`: D-140, D-145, D-150, D-481, D-495, D-496, D-582 for quoted sentences (not named by the dispatch); D-144, D-774, D-791, D-1021, D-1262 named.
- `tests/sim/program-fixture.mjs`; the hook's rule files on scripts and git.

## Working copies

`.runs/executor-11/` (edit scripts, a seed probe, test logs): removed. No worktree or clone made.

**Unread material:** `foundations` entry D-771 (the slice only removes its mention). The method, handoff, guidelines, `src/browser/AGENTS.md`, `combat.ts`, `enchanting.ts`, `worn.ts`, `attack-fixture.mjs` and the entries of rows 3, 10, 29, 30 and 41 were read whole.

**Searches not found or unclear:** none
