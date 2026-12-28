# Slice 5 - A character at the camp picks its next action or the reason why its work stops

**Status:** done

## Files and commit

- `src/browser/sim/camp-pick.ts` - new, 351 lines added, 0 removed.
- `tests/sim/camp-pick.test.mjs` - new, about 620 lines added, 0 removed, 21 cases.
- Commit `8e4bfdea` "feat: :sparkles: pick the next action of a character at the camp or the reason its work stops".

Exports: `campProgramFor(state, character)`, `campPick(store, character, campCharacter, program)`, `campPickReads(program, character)`, types `CampStore` (`chest`, `chestPieces`, `campfireMinutes`, `leaveAtLeast`), `CampPick` (`{ action, minutes }`, `CampStop` or `null`), `CampPickReads` (`satiety`, `natureEnergy`, `campfireMinutes`).

## Checks

- Failing run first, against a stub returning null: `npm test -- tests/sim/camp-pick.test.mjs` - exit 1, 18 of 21 failed (the 3 that passed assert "neither").
- First run with the code: same command - exit 1, 13 failed. Causes lay in my own test: the helper took a character from a new game, which has none; two expected values assumed a wrong recipe of the club (it is stone, stick, rope). Both corrected in the test, the code unchanged for them.
- Same command, final - exit 0, 21 of 21 (run again after the cases the mutation test asked for).
- `npm run typecheck` - exit 2 once (`mapId: undefined` in the view), exit 0 after.
- `python -B .the-way/elements/common/foundation_check.py` - exit 0, 0 errors.
- `npx eslint` and `npx prettier --check` on both files - exit 0.
- `npm test -- tests/invariants/test_simulation_isolation.py` - exit 0, 6 tests (beyond the slice's checks).
- `node tests/quality/eslint-size-rules.mjs` - exit 0, no line names the new files.
- Full `npm test` and `tests/quality`: not run (handoff; CI runs them).

### Mutation test

StrykerJS on `camp-pick.ts` by line ranges, concurrency 2, with a copy of the config whose `testFiles` is `tests/sim/camp-pick.test.mjs` alone (no other test imports the module).

- Three ranges held 27, 28 and 31 mutants, over 25; at most 2 ran at once. The other ranges held 25 or fewer.
- Mutants spanning two ranges (some function bodies and block statements) were not run.
- Five real gaps found, four closed with cases and their ranges run again with no survivor: the second ingredient missing while the first is there; a program with two meals of which the chest holds one; the order of rules not moving the order of reasons; a gone part given to `campPickReads`.
- Left, all equivalent or unreachable: `HERE = {}` (both sides of the view use the same object); the `hunger` object of a hungry making (3 mutants, the stop is computed again by `hungerOf`); `"hunger"` and `"fire"` emptied in `RANKS` (`-1` still ranks first); the `default` branch of `refusalOf` (NoCoverage: a camp program holds no other action).

## Own-work check

Requirement most likely unmet: `campPickReads` names every number the pick compares satiety, nature energy and the burning time with. Check: a script with 20000 random programs (both directions, with and without a program); for pairs of bodies and fires lying on the same side of every named number, compare the picks. Result: 993157 pairs compared, 0 differing.

## Walk

The slice alters no behaviour a user sees: nothing calls the new module yet.

## Parts that *Verification* calls unchecked and a test now holds

No entry was changed, as the plan says. All hold at the level of the pick only.

- D-1004: the work stops without food or fire save lighting and feeding (below 30 satiety eating starts too, and at an extinguished campfire feeding does not, as the plan's rules give); a character with a camp program eats by its rule and one with none by itself; a making starts only where its result fits. Still unchecked: satiety falling, no death, ingredients leaving at the end, no action broken off.
- D-1007: the lack of nature energy named as the reason of the stop (not the regain from 60 satiety, not the card).
- D-1008: the camp leaving at least the number set, in the pick of the next action.
- D-560: the camp's campfire lit only with a skill of lighting and what it takes, the flint from the chest; every character may feed it. Still unchecked: the practice of feeding.

## Choices (way rejected; cost if wrong)

- The result is a union of `{ action, minutes }`, `CampStop` and `null`, the camp's part one `CampStore` object (rejected: seven positional arguments). Cost: slices 6 and 7 adapt the call.
- `campProgramFor` cuts with the archetype's predispositions plus the skills growing „Zasil”, then keeps the other rules only where the archetype's own repertoire holds them (rejected: a filter of its own repeating `programInRepertoire`). No archetype lacks that skill today, so the test takes it from the craftsman for one case and restores it.
- The view is cast to `RunView` without `mapId`; the camp is on no map (rejected: making `mapId` optional in `program.ts`, which stays untouched).
- Satiety and energy are not clamped to their caps: the numbers of the two conditions go up to 100, so a value above reads as full already.
- `campPickReads` gives the price of a lighting where the program holds „Zapal — ognisko”; „Skrzesaj” costs no energy and adds no number (rejected: the price always). Cost: none seen; the own-work check covers it.
- The cause of hunger is read from the cut program, so a „Zjedz” rule cut away by the repertoire reads as `noRule`.
- Below 30 satiety a making is refused before its ingredients are read, since the stop is hunger whatever they give.

## Reaches beyond the dispatch

To name types, data ids and existing helpers, read or searched: `camp-programs.ts`, `data/camp-programs.ts`, `camp-state.ts`, `chest-leave.ts`, `data/camp.ts`, `data/campfire.ts`, `data/balance.ts`, parts of `data/actions.ts`, `data/items.ts`, `data/archetypes.ts`, `data/skills.ts`, `data/conditions.ts`, `rule-conditions.ts`, `action-targets.ts`, `body.ts`, `programs.ts` (`campProgramOf`), `run.ts` (the minutes of an activity), `pieces.ts` (the chest's counts), `tests/sim/chest-leave.test.mjs`, `stryker.config.json`, and the *Verification* part of `elements/decisions/template.md` (for the lines `decision:`).

## Working copies

`.runs/executor-5/` (the own-work script, logs, the Stryker config and its reports) - removed. `.stryker-tmp/` is gone too.

## Other places that state what changed

none - the slice adds a module and alters nothing a file states. Named only, outside my *Change*:

- `guidelines/coding-simulation-module.md`, table "Files of this kind": no row for `camp-pick.ts` (nor for `camp-state.ts` and `chest-leave.ts` of earlier slices). The foundation check reports no error.
- Repeat: the base minutes of an action from the data (`ACTIONS[kind].minutes`, or the recipe or food row of its target) stands in `src/browser/sim/run.ts` around lines 195-220 as a switch over every kind, and narrower in `camp-pick.ts` (`starting`). Not merged: `run.ts` is outside my *Change*.

**Unread material:** none.

**Searches not found or unclear:** none.

## Problems observed

none.
