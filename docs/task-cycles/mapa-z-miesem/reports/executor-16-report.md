# Executor report — Slice 16: the tests of the saved game know version 51

**Status:** done with concerns. The five files of *Checks* pass. One line outside the slice still
calls 50 the current version (`tests/sim/saved-game-fight.test.mjs:148`, Slice 21's), so the last
check of *Checks* is not clean.

## Commits and files

`28b63ade8bd4bdc8ae3c87492d4aad737139c545` on `task/mapa-z-miesem`, on the base `a3ac6e7eb`.

| File | Added | Removed |
|---|---|---|
| `tests/sim/carried-save.test.mjs` | 1 | 1 |
| `tests/sim/carried-versions.test.mjs` | 49 | 3 |
| `tests/sim/saved-game-pieces.test.mjs` | 2 | 2 |
| `tests/sim/saved-game-spells.test.mjs` | 4 | 4 |
| `tests/sim/saved-game.test.mjs` | 22 | 12 |

- Current version is 51 in every literal of these files. 50 joins the refused versions (lists and the
  `DOCUMENT_OF_VERSION` table) and the carried ones (a new case for `DOCUMENT_OF_50`, on the pattern
  of the case of 49). 49 was missing from the list of `saved-game-pieces` and is added with 50.
- `withCatalogItems` gives `stew: 0`; the two comments count four dishes.
- In the edge case of the gear, the fixture's combat result now holds 8 places beside its sticks
  (7 before the stew of Slice 15). The two cases "a combat result's backpack of the whole height" set
  13 sticks, which gave 21 places over a height of 20. They now set 12, and the comment says 8. No
  assertion changed.

## Checks

| Command | Result |
|---|---|
| `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | both `05c7b272` |
| `npm test -- tests/sim/carried-versions.test.mjs` | exit 0, 104 of 104 |
| `npm test -- tests/sim/saved-game.test.mjs` | exit 0, 110 of 110 |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | exit 0, 31 of 31 |
| `npm test -- tests/sim/saved-game-spells.test.mjs` | exit 0, 14 of 14 |
| `npm test -- tests/sim/carried-save.test.mjs` | exit 0, 55 of 55 |
| `git grep -n '\b50\b' -- tests/sim` | one line left that calls 50 current: `saved-game-fight.test.mjs:148` |
| `npx eslint` and `npx prettier --check` on the five files | exit 0; passed |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| break: `dist` version constant set to 50, `node --test --test-name-pattern="document of version 50 is carried" tests/sim/carried-versions.test.mjs` | exit 1 |
| the same after `npm run build` | exit 0, 1 of 1 |

The five runs took 3 minutes together. Free memory before them was about 17 GB. Not run: the whole
set, `tests/quality`, other test files. The base run of the five files was not made, as nothing fails
after the change.

## Own-work check

Requirement: no assertion about what is carried is weakened, and the edge case still tests the edge.
The diff only adds assertions or moves a version literal. The probe
`reports/executor-16-probe.mjs` (run from `.runs/executor-16/`, its imports are relative to that
place) shows for the combat result: 12 sticks take 20 places of a cap of 20; 13 take 21.

## Walk

The change alters no behaviour a user sees: it changes test files only.

## Choices

- The two stick counts went from 13 to 12 instead of leaving a passing case that stood one place over
  the height. Rejected: leaving 13. Cost if wrong: one line each.
- The new case of 50 repeats the case of 49, as the other version cases of the file do. The document
  of 50 holds no journey, so its journey assertions are those of 49.

## Other places that state what changed

Searched the tracked files (without `.the-way`), whitespace including line breaks, for `three dishes`,
`trzy potrawy`, `current version 50`, `version 50 is the current`, `versions 24 to 49`, `30 to 49`,
`SAVED_GAME_VERSION = 50`, `DOCUMENT.version, 50` and `do 49 podróży`.

- Changed: the places in the five files of *Change*.
- Named only, outside *Change* (Slice 21): `tests/sim/saved-game-fight.test.mjs:148` asserts
  `DOCUMENT.version` is 50.
- Named only, outside *Change*: `guidelines/testing.md:191` gives "wersje do 49 podróży nie mają" as
  the reason the journey places are walked for the current version only; 50 is now a carried version
  with journeys (also M2 of the review of Slice 15).
- Named only, stale before this task (the lantern, saved game version 38):
  `tests/sim/saved-game.test.mjs`, the edge case of the gear. The comment says the manual map run holds
  8 places beside its sticks; the fixture holds 9. So the case "the map run's backpack of the whole
  height with „nosidło ze skóry”" (12 sticks) stands one place over the height, and the "nothing on
  „Plecy”" cases that rest on the same count may too (not measured).
- Repeats of code: none merged.

## Reaches beyond the dispatch

- `src/browser/sim/places.ts`, `character.ts` (`backpackCap`) and the dish row of the items: to count
  the places of the combat result's backpack.
- `tests/sim/saved-game-fixture.mjs` around the backpacks: to say where the stew lies.

## Working copies

No worktree. `.runs/executor-16/` held an edit script, probes, logs and two old copies of the fixture;
it is removed. The probe is kept as `reports/executor-16-probe.mjs`.

## Unread material

- `guidelines/testing.md` and `guidelines/coding.md`: read whole (the rest of `testing.md` after
  the commit).
- `foundations/decisions.md` D-206, `foundations/invariants.md` save-version,
  `foundations/part_map.md` simulation, `coding-saved-game.md` 136-285, `task.md` To do 11: read.
- The five test files were read at the places found by search, not whole.

## Searches not found or unclear

None.
