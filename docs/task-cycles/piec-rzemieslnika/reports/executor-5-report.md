# Report: executor of slice 5

- **Status:** done

## Files and commits

- `tests/sim/saved-game.test.mjs`: +37 -5
- Commit `7d0775c2e7471fa2de5194acd035bb822ab84e63` (base `db450362`): `test: :white_check_mark: hold version 35 and the furnace of a map run in the tests of the strict load`

What the file holds now:

- `CRAFTED`: the furnace missing from the manual map run and from an earning loop's run; a furnace of the right shape on each of the two, on a map without one; the furnace as `[]` and as `false`. Each is refused as `shape`.
- The documents of versions 33 and 34 in `DOCUMENT_OF_VERSION`; 34 in the list of other versions and in the test of the server's save; the comments name 35 as the current version.
- The comment over `DOCUMENT` says why its map runs hold a null furnace.
- "Version 35" and "null on a map without a furnace" were already held by `DOCUMENT` and `HEADQUARTERS` of `tests/sim/saved-game-fixture.mjs` through the existing load and version tests (slice 4).

## Checks

- `npm test -- tests/sim/saved-game.test.mjs`: exit 0, 91 tests passed, 0 failed (about 2 minutes).
- The new cases seen failing: with `if (value !== null) refuse();` in `furnace()` of `src/browser/sim/saved-game.ts` replaced by `void value;`, `npm run build` and `node --test --test-name-pattern="crafted document of the current version" tests/sim/saved-game.test.mjs` gave exit 1 ("a furnace on a map without one"). After `git checkout` of that file and a rebuild, the same command gave exit 0.
- The cases of a missing furnace were not seen failing: the exact-keys reading (`fields`) and `furnace()` both refuse an absent key, so no single break shows them.
- `npx --no-install prettier --check` and `npx --no-install eslint` on the changed file: exit 0 both.
- Not run: the full gate (the cycle's run), the foundation check (no `decision:` line added or changed).

## Own-work check

The requirement most likely to be missed: "of another shape" covering more than one wrong value, and an earning loop's run beside the manual one. The crafted cases cover both runs for absent and for not null, and a list and `false` beside the object; the temporary break above shows the not-null cases bite.

## Walk

The slice changes tests only, so no behaviour a user sees changes and there is no walk.

## Choices

- Added the small document of version 33 beside that of 34. The list ended at 32, while the file's comment says each earlier version has one. Rejected: adding 34 alone, which would leave a gap. Cost if wrong: four lines to remove.
- The furnace cases stand in `CRAFTED` of this file, as the plan's *Goal* asks, although `tests/sim/furnace.test.mjs` holds a similar test (see below).

## Reaches beyond the dispatch

- `tests/sim/furnace.test.mjs`, whole: to learn what already covers the furnace in the load.
- `tests/sim/saved-game-fixture.mjs`, the places around `furnace` and the header of `DOCUMENT`: the documents the tests build on.
- `src/browser/sim/saved-game.ts`, `furnace()` and the lines around it: the code under test.
- `src/browser/sim/data/furnace.ts` and places in `types.ts` and `maps.ts` naming the furnace: whether any map of the data places one (none does).
- the author's private rules for commits and scripts, `git.md` and `scripts.md`.

## Working copies

None made. `.runs/executor-5/` was not used. The temporary break was made in the worktree and restored before the commit.

## Other places that state what changed

The change alters no count, name, list or path that another file states, so no search was run. One repeat, named and not merged, since the file is outside *Change*:

- `tests/sim/furnace.test.mjs`, test "a saved map run with a furnace on a map without one is refused" (end of the file): it asserts the same refusal for a furnace object, `0` and `{}`, on the manual run of `DOCUMENT` and on an earning loop's run of `HEADQUARTERS`. The new `CRAFTED` cases cover the object on both kinds of run of `DOCUMENT`; `0`, `{}` and `HEADQUARTERS` stand only in `furnace.test.mjs`. Merging would mean moving those values into the strict load's tests and removing that test.

## Unread material

- `guidelines/coding.md`, `guidelines/testing.md`: read whole after the commit; the commit needed no change. The file-size rule is off under `tests/` (`tests/quality/eslint-size-rules.mjs`, read for this).
- `guidelines/coding-saved-game.md`, `foundations/part_map.md:37-53`, `foundations/invariants.md:1428-1437`: read.
- `docs/task-cycles/piec-rzemieslnika/task.md` and `plan.md`: not opened; the handoff carries the section word for word.

## Searches not found or unclear

none
