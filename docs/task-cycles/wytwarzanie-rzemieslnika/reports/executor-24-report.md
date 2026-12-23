# Executor report — slice 24: the first stone brings the flint, and an older save does not

**Status:** done

**Commit:** `cc4b3ec4` (on `task/wytwarzanie-rzemieslnika`, on top of the slice base `5ce5e0a5`; no rebase, no amend)

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/sim/discovery.test.mjs` | 4 | 2 |
| `tests/sim/former-names.test.mjs` | 1 | 0 |
| `tests/sim/carried-save.test.mjs` | 97 | 0 |

No product code changed (`src/` untouched); slice 23 already brought the item.

## What the slice holds

- **Discovery (D-121):** the stone row of the table in `tests/sim/discovery.test.mjs` now expects `items: ["club", "stoneKnife", "spear", "stoneHatchet", "flint"]`, in the order of the data. The comment above it cites D-121 "The first gathered stone brings the hatchet and the flint as well."
- **Register:** `tests/sim/former-names.test.mjs` `REGISTER.items` gains `"flint"`, between `stoneHatchet` and `hideCarrier`.
- **Carried save (D-469, D-206, D-548)**, four new tests in `tests/sim/carried-save.test.mjs`, inserted after the test "a chest beside characters nobody can read is kept":
  1. a flint in the chest of a version-27 save (`DOCUMENT`) is kept with its uses 18, its shortening 0 and its wear 6;
  2. the same flint, in a version-27 save with the loops unreadable (`game.loops = 5`), is carried exactly as the chest's own pieces are carried, and the loops are named;
  3. a damaged flint is carried as a damaged club is: a wear of 99 is kept as wear 0, and a shortening or damage of -1 is lost and named (`krzesiwo` / `tłuk`, count 1);
  4. a save before the flint (version 25 via `fromHome`) with 3 stones in the chest gives no flint in the chest and none in the Understanding.

## Checks

| Check | Command | Exit | Result |
|---|---|---|---|
| Discovery, on the slice base | `npm test -- tests/sim/discovery.test.mjs` | 1 | 66 pass, 1 fail: "the first gathered stone reveals exactly its row…" (flint missing from `items`). This is the red run. |
| Discovery, after the change | same | 0 | 67 pass, 0 fail |
| Former names, with the register line removed (temporary, restored) | `npm test -- tests/sim/former-names.test.mjs` | 1 | "the register, the data and the former names agree" fails. This is the red run for the register. |
| Former names, after the change | same | 0 | 17 pass, 0 fail |
| Carried save, after the change | `npm test -- tests/sim/carried-save.test.mjs` | 0 | 49 pass, 0 fail |
| Prettier | `npx prettier --check` on the three files | 0 | all formatted |
| ESLint | `npx eslint` on the three files | 0 | clean |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 0 | 0 errors |

Test-first notes:
- The discovery stone row and the register check failed first, as above.
- The four carried-save tests passed against the existing product code on their first complete run. They pin behaviour that slice 23 and the existing reader already have, so they could not be red on the base. The red runs I did see there were mistakes in my own expectations: the loops' pieces also reach the chest, and the report merges equal losses with `count: 1`. I fixed the expectations, not the product. The mutation of the reader that these tests would catch is: a reader that drops a flint piece, keeps a shortening below 0, or brings `flint` into the Understanding from stones in the chest.

Not run:
- The full gate (`npm test` with no argument), per the handoff.
- `tests/sim/content-identifiers.test.mjs` and `tests/sim/rules.test.mjs`: not required, since no TypeScript under `src/browser/` changed.
- `python -B .the-way/instruction-files/check_instructions.py`: not part of the slice's checks and not run.
- No browser was opened.

Memory: 8.3 GB free when I started; one test file at a time, no concurrency flag needed (each `npm test -- <file>` runs one file).

## Plan and handoff mismatches

1. **Rows 14 and 17 of the *Settlements to record* table** are listed in my handoff as named by my section, but neither is in slice 24's *Goal* or *Change*, and I did not implement them:
   - Row 14 (`Naostrz`, `Załataj`) needs product code that does not exist yet.
   - Row 17 (the first finished `Skrzesaj` reveals `Zasil`, not the condition `Energia natury poniżej`) needs an action `Skrzesaj`, which the data does not have yet (`grep` finds it only in decision text and view tests).
   The orchestrator should decide whether row 17 is a later slice. Nothing in this slice tests it.
2. **"whichever character gathers it"** (*Goal*): the stone rows of the discovery test use the one character sent. The discovery code does not read the character's identity, but I added no test with a second character. This is a gap the orchestrator may want covered.

## Reads beyond the handoff

- `.the-way/task-cycle/change/SKILL.md` and `.the-way/task-cycle/change/slice.md`, whole (method).
- `guidelines/testing.md` and `guidelines/coding-saved-game.md`, whole.
- `src/browser/sim/data/items.ts` (the flint entry, around lines 650–675), `src/browser/sim/completed-understanding.ts`, whole, and `src/browser/sim/carried-team.ts` (`carriedChest`, `carriedPiece`, around lines 147–156 and 530–573), to understand what the reader does with a flint.
- `tests/sim/carried-save.test.mjs`, in parts: lines 1–125, 186–290, 555–622, 751–775, 846–866, 939–997.
- `tests/sim/former-names.test.mjs`, lines 1–130 only (the rest not read).
- `tests/sim/saved-game-fixture.mjs`, only the flint entries and `DOCUMENT`'s chest, around lines 420–450 and 1700–1712.

Unread material: the plan (not opened, per the handoff), `foundations/decisions.md` D-121 and D-469 (their text is taken from quotes already in the tests), and the task file passages beyond those the handoff copied.

## Working copies

- `.runs/executor-24/` (run logs and one temporary copy of `tests/sim/former-names.test.mjs`): removed with `rm -rf` on its full path. No worktree was made.

## Searches not found or unclear

- `Skrzesaj` as an action identifier: not in `src/` or `tests/` (only in decision quotes and view tests).
- No other place in the repository states the flint's register entry or the stone row as a count or list that needed changing; the search in the register and in the discovery test was the only place.
