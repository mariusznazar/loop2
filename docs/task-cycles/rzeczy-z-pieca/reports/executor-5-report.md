# Executor report — slice 5

**Status:** done

## Files and commits

Commit `e40f571a` test: hold the breastplate and the iron pickaxe in saved games of version 37 (not pushed).

| File | Added | Removed |
| --- | --- | --- |
| `tests/sim/camp-programs.test.mjs` | 1 | 1 |
| `tests/sim/saved-game-pieces.test.mjs` | 178 | 4 |
| `tests/sim/saved-game-spells.test.mjs` | 8 | 3 |

- pieces: version 36 to 37, with 36 added to the refused former versions; header comment names D-1021 and D-953; three new `save-version` tests (breastplate loads with reduction, insulation, blows at six places and at edges; crafted breastplate, enchantment and wrong slot refused; worn iron pickaxe in each main hand, shortening and wear at uses refused).
- spells: version 36 to 37 (two assertions, one comment), a refusal case for version 36, and the now-false assertion message "no second raise of the version" removed (the assertion stays).
- camp-programs: the literal version 36 to 37. Cause in the requirement: slice 3 raised the saved game version.

The other six files of the slice (`carried-save`, `enchanted-piece`, `furnace-walk`, `saved-game-extracted-here`, `saved-game-made-here`, `saved-game-meal`) needed no edit: they pass on this base, as they read `DOCUMENT` of `saved-game-fixture.mjs`, already at version 37 in the base.

## Checks

| Command | Exit |
| --- | --- |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` (30 tests) | 0 |
| `npm test -- tests/sim/saved-game-spells.test.mjs` (16) | 0 |
| `npm test -- tests/sim/camp-programs.test.mjs` (23) | 0 |
| `npm test -- tests/sim/carried-save.test.mjs` (51) | 0 |
| `npm test -- tests/sim/enchanted-piece.test.mjs` (8) | 0 |
| `npm test -- tests/sim/furnace-walk.test.mjs` (4) | 0 |
| `npm test -- tests/sim/saved-game-extracted-here.test.mjs` (2) | 0 |
| `npm test -- tests/sim/saved-game-made-here.test.mjs` (8) | 0 |
| `npm test -- tests/sim/saved-game-meal.test.mjs` (4) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `npx prettier --check tests/sim/*.test.mjs` | 0 (after one `--write` of the pieces file) |
| `npx eslint` on the three changed files | 0 |

Not run: the whole gate (CI runs it); no mutation tool (tests only changed).

The `npm test --` runs above ran after the prettier fix, on the committed text.

## New invariant tests seen failing

The behaviour already existed, so it was broken for a moment in the built copy `dist/browser/sim/` (source untouched), with `node --test --test-name-pattern=... tests/sim/saved-game-pieces.test.mjs`, then restored:

| Break | Failing test | Exit | Restored |
| --- | --- | --- | --- |
| `saved-game.js`: insulation `most: 100` to `1000` | crafted breastplate refused (assertion "an insulation above 100, at the chest") | 1 | 0 |
| `saved-game.js`: insulation `most: 100` to `5` | breastplate loads, and the refused test's precondition | 1 | 0 |
| `saved-game.js`: `wear >= wearLimit` to `wear > wearLimit` | worn iron pickaxe (assertion "a wear at its uses") | 1 | 0 |

A first break (armour names without `insulation` in `pieces.js`) failed with a thrown Error and not an assertion, so it is not counted.

## Own-work check

Requirement most likely unmet: the new tests might not fail on a load that reads armour wrongly. Check: the breaks above. Each new test failed on an assertion and passed restored.

## Walk

No behaviour a user sees changes: tests only.

## Deviation from the handoff's running rules

My first run waited about 10 minutes in the queue behind another session's `--free 10` entry, and I stopped it (TaskStop) before it started; later runs all went through the queue with the default 5 GB threshold, at most 2 test processes. No run of mine used `--free 10` or 6 processes.

## Reaches beyond the dispatch

- Decisions D-1021 and D-953 (`foundations/decisions.md`), D-425 (same): for the `decision:` lines and whether the file-size limit covers tests (it does not).
- `tests/sim/furnace-things.test.mjs` (search by word): what it already holds of the breastplate.
- `heavy.py`: why the queue did not start.

## Working copies

`.runs/executor-5/` (in the worktree) held the run scripts, logs and backup copies of two built files; removed. The built files were restored before that. No worktree or clone made. No command of mine is left queued or running (the queue's `line` and `run` were empty).

## Other places that state what changed

Searched the tracked files (without `.the-way` and `carried-document-36.mjs`) with `version\s+36|36\s+is\s+the\s+current|wersj\w+\s+36|VERSION\W+36|version:\s+36`. Hits: `saved-game.test.mjs:314,926`, `carried-versions.test.mjs:200`, `carried-fields-36.test.mjs:5`, `carried-document-35.mjs:3` — all state 36 as a former version and are right; `saved-game-spells.test.mjs:340-341` is the case added here. Nothing changed outside the slice. No code taken over from elsewhere beyond the shape of the neighbouring test helpers (`plate`, `PLATE_AT` follow `coat`, `COAT_AT`, as the file's own pattern).

**Unread material:** `guidelines/coding.md`, `coding-saved-game.md`, `testing.md` and the invariant `save-version` read whole. Of the changed files, `camp-programs` and `saved-game-pieces` and `saved-game-spells` read whole; the six unchanged files of the slice only searched.

**Searches not found or unclear:** none.
