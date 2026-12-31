# Report: executor-12 (Slice 12)

- **Status:** done with concerns (3 tests fail for a reason outside this slice: the saved-game reader)

## Commit and files

`5cb04d001` test: :white_check_mark: hold the tests around the fight to the new rules of a round

All under `tests/sim/` (added / removed): `encounter-gear.test.mjs` 39/50, `held-items.test.mjs` 2/2, `judging.test.mjs` 27/14, `pressure.test.mjs` 50/38, `spells-data.test.mjs` 25/33, `suppression-effects.test.mjs` 48/42, `tiers.test.mjs` 1/4. No product code changed.

## For the orchestrator: failing for another reason

`src/browser/sim/saved-game.ts` does not read the new record of a turn yet (the same cause executor-11 reported; saved-game version 46), so a record the game writes is refused on load. All three fail at a load assertion, and all three failed on the base too:

- `tests/sim/encounter-gear.test.mjs`: "a fight that broke a shield leaves the saved game, the events and the records of the turns as before". Its assertions after the load were run once with the load assertion replaced by a comment: the test passed; the file was then restored.
- `tests/sim/pressure.test.mjs`: "a saved game whose fight holds turns of „Ucisk”, ... loads with those turns as they were". The turns before the load are asserted and pass; the two assertions on the loaded state have not run.
- `tests/sim/pressure.test.mjs`: "a saved turn of „Ucisk” that names an item with no healing, ... are refused as shape". Only the load results are asserted, so none of it is verified against the new record.

## Checks

- Free memory read before the first build: 12.3 GB; later test runs went through the heavy queue.
- `heavy.py -- npm run build`: exit 0.
- Before the edits, the eight files of *Checks* through the heavy queue with `--test-concurrency=2`: exit 1, 110 tests, 79 passed, 31 failed (in `encounter-gear`, `judging`, `pressure`, `spells-data`, `suppression-effects`, `tiers`). `held-items` passed, so it was not seen failing; its only change is a stale comment.
- After, same command: exit 1, 109 tests, 106 passed, 3 failed (the three above). `suppression.test.mjs` passed.
- `prettier --check` and `eslint` on the seven files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 55 errors, none in the files of *Change*.
- Full gate not run (CI on the request).
- No walk: tests only, no behaviour a user sees changes.

## Own-work check

Requirement at risk: the rewritten cases of a suppressed map must still tell a map that suppresses from one that does not. In the built `dist/browser/sim/combat.js` I let the fight read the character's skills whatever the map, ran only `suppression-effects.test.mjs`, and 8 cases failed, "Rozbłysk", "Dłuższy szron" and "Kruchy lód" among them. The built file was restored.

## Choices

- `encounter-gear`: `forestDeep` is attacked by the fox and `forestRavine` by the wolf now, so `MAP_OF` is swapped and a precondition on the attacking creature is added. The fights of the other cases stay on `forestDeep` (the fox has no defence, so no draw). The case "with the character acting first ... a shield broken by the bite" and the variant "either side first" are removed: the character now always acts first, and the shield cases assert what the removed case held. Cost if wrong: none beyond a duplicate case.
- `suppression-effects`: „Rozbłysk” no longer gives the first blow, so its case asserts the drain of the creature's defence by „Iskra” on both maps. The craftsman of the two enchanted-piece cases now has `hasNatureEnergy: false`, so that it has stamina to strike.
- `judging`: `forestDeep` is the fox's map, so the health is quoted from D-1240. The empty program no longer dies of cold there, so the case "combat and cold" uses `forestDeepDecent`. No seed of that program dies in its first fight now, so the case "a fight in which the character died" uses a program that kicks only below 10 health (a precondition asserts that the fight took health). The cut fight is the first fight of seed 2, found by stepping the run (`passed` got a stop condition).
- `pressure`: the case "at full health in a turn" now shows it on turn 0 (strike in place of „Ucisk”, then „Ucisk” with the bandage still in the pocket). The old condition on the wolf's health cannot hold at full health any more, since the wolf strikes every round.
- Expected values that hang on a draw (which strikes the wolf dodges on seed 1 in `pressure` and in the club case) were read from a run of the game and checked by hand against the damages and costs of the data; a comment names the dodged turns. Rejected: searching for seeds with no dodge. Cost if wrong: a change of the draw breaks these cases visibly.
- `tiers`: the rows `parry`, `pawKick`, `agileDodge` are removed, and „Kontra” is at tier 1 (D-496).
- `spells-data`: four actions with their own icon (no „Kopnij w łapę”), 17 inflecting units, the new numbers, descriptions and effects; the quotations of D-290 are the current sentence.

## Other places that state what changed

none. The slice changes only what its tests expect. The other errors of the foundation check are in files outside this slice's *Change*.

## Reaches beyond the dispatch

- `src/browser/sim/data/` (`creatures.ts`, `actions.ts`, `skills.ts`, `maps.ts`), `fight-resources.ts`, `combat-spells.ts`, `worn.ts`, `types.ts`: the numbers and record shapes the expected values are reckoned from.
- `tests/sim/reference-programs.mjs` (names of the programs): the judging cases.
- `foundations/decisions.md`: D-140, D-144, D-498 (rows of the section); D-290, D-496, D-582, D-1240, D-1260, D-1262 for the quoted and current sentences (not named by the dispatch).
- `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-11-report.md`: how the earlier slice treated the saved-game failures.
- The hook's rule files on scripts and git.

## Working copies

`.runs/executor-12/` (probe scripts, edit scripts, test logs, a copy of one built file and of one test file): removed. No worktree or clone made.

**Unread material:** none of what the dispatch names. `guidelines/testing.md`, `guidelines/coding.md`, `combat.ts`, `attack-fixture.mjs` were read whole.

**Searches not found or unclear:** none
