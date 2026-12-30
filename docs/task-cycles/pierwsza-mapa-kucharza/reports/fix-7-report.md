# Fix report — review of slice 7

**Status:** done

**Commit:** `773cc66c8` on `task/pierwsza-mapa-kucharza` (on `8b95b4224`).

## Findings

### 1. The reader refuses a satiety of the fed above the starting satiety — fixed

- `src/browser/sim/saved-game.ts`, `fedPeople`: the upper bound is removed; the satiety is read with `finite(read.satiety, 0)`, and the comment says that a satiety above the starting one loads as it stands (D-386).
- Check that shows it: the new case in `tests/sim/fed.test.mjs`, "a saved game whose fed stand above the starting satiety loads as it stands" (150 and 100.5 load unchanged). Before the fix it failed with `actual: false, expected: true`; after, it passes.
- Slice 24's refusal tests must not require a refusal for a satiety of the fed above 100, though the Goal of slice 7 says "from 0 to 100". This fix does not change the plan; it is for the orchestrator to carry.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/saved-game.ts` | 3 | 4 |
| `tests/sim/fed.test.mjs` | 21 | 0 |

## Checks (command → exit code)

- `npm run build && node --test --test-concurrency=2 tests/sim/fed.test.mjs` → 1 before the fix (15 pass, 1 fail, the new case).
- `npm run build` → 0.
- `node --test --test-concurrency=2 tests/sim/fed.test.mjs tests/sim/loop.test.mjs tests/sim/carried-save.test.mjs tests/sim/import-cycles.test.mjs` → 0 (121 pass).
- `npx prettier --check` and `npx eslint` on the two changed files → 0.
- `python -B -m unittest tests.quality.test_function_and_file_size` → 0.
- `python -B .the-way/elements/common/foundation_check.py` → 1, the two `D-466` quotations of the base only.
- `tests/sim/saved-game.test.mjs` (35 fail) and `tests/sim/carried-fields.test.mjs` (1 fail): the same counts as on the slice's base.
- Not run: `npm test`, the other test files.

## Other places that state what changed

Searched "to the starting one" and "satiety from 0 to" over the tracked files: only the comment of `fedPeople`, changed.

## Defects left uncorrected

`none` beside those the review and the slice's report already name (`mushroomsWithBerries` missing from `tests/sim/content-identifiers.test.mjs` and `tests/sim/former-names.test.mjs`).

## Unread material

`none`.

## Searches not found or unclear

`none`.

## Working copies

No worktree or probe made.
