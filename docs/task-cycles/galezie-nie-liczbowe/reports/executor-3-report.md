# Executor report — Slice 3: the row of an action can narrow the targets its property gives

**Status:** done

## Commit and files

- Commit `f6ce5125` on `task/galezie-nie-liczbowe`, base `faa9efc4`. Not pushed.
- `src/browser/sim/data/actions.ts`: +11 / −1 lines. Two optional marks on `ActionDef`: `itemTargets.keptPieceByPiece?: true` and a new `resourceTargets?: { food?: true }`. No action row carries either mark.
- `src/browser/sim/action-targets.ts`: +25 / −4 lines. `itemTargets` now also keeps only items with `keptPieceByPiece` (from `pieces.ts`) when the row asks it. New `resourceTargets(kind)`: resources that lie on a map of `MAPS`, in `RESOURCES` order, narrowed to items with a `food` row when the mark is present; `[]` for a kind with no such row. Imports added: `MAPS`, `RESOURCES`/`ResourceId`, `keptPieceByPiece`.
- `tests/sim/action-targets.test.mjs`: +62 lines. Helper `withActions` (lays action rows on `ACTIONS` and removes them afterwards, as `withItems` does for items) and two tests. Import of `ACTIONS` and `resourceTargets` added. File formatted with Prettier, which touched only the appended lines.

## Test first

- Two new tests written before the code, with a stub `resourceTargets` so the import resolved and the tests reached their assertions.
- Red run (`.runs/executor-3/test-red.log`, exit 1): both new tests failed on their assertion for the expected reason.
  - Weapon test: `actual: [ 'stick', 'club', 'stoneKnife', 'spear', 'fangKnife' ]`, expected without `stick`.
  - Resource test: `actual: []`, expected `[ 'berry', 'mushroom' ]`.
- Green after the change: the same file passes 23 of 23 (`.runs/executor-3/test-final.log`).
- Expected values were written by hand from the data: club (`items.ts` 323, `keeping` piece-by-piece at 333, `weapon` at 343), stoneKnife (477, 487, 490), spear (497, 507, 517), fangKnife (525, 535, 538); stick is counted (`weapon` at 287). Resources: `RESOURCES` order stick, berry, moss, fiber, stone, mushroom, herb; berry and mushroom appear in `maps.ts`; stick is not food.

## Checks

| Check | Result |
|---|---|
| `npm run build` (direct, as the coordinator's queue change allows) | exit 0 (run three times, the last after the final edit) |
| `npm run typecheck` (direct) | exit 0 |
| `node --test --test-concurrency=2 tests/sim/action-targets.test.mjs` | exit 0, 23 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, "0 errors" |
| `npx prettier --check` on the three changed files | exit 0 (after formatting the test file) |

Memory: at the start of the typecheck the free memory was 4.97 GB, below the 5 GB limit. I waited and checked again; it was 6.5 GB, and only then ran the typecheck.

Not run: `npm test` and the whole gate (forbidden for this slice), `tests/quality`, stryker, eslint on the changed files. Not checked by focused checks: `function-and-file-size` (actions.ts grew by 11 lines; the file is a data file, and the invariant was not run).

## Own-work check

- Requirement: with the first mark a weapon counted by number is not a target and one kept in pieces is; with the second a food of the map is a target and a stick is not.
- Check: the two new tests, which pass; the red run above shows they fail without the marks.
- Mutations I reasoned through: dropping the `keptPieceByPiece` filter makes the weapon test return `stick` (caught); dropping the `food` filter returns `stick`, `moss` and `herb` where present (caught by the stick and explicit list assertions); a `resourceTargets` that ignores the map would also return items not on maps (not separately caught; the `probeTake` case shows only that `stick` is included).

## Reaches beyond the dispatch

- `src/browser/sim/types.ts` (read whole; the `Action` union and `Understanding`), to confirm no resource-target type exists. Why: to place `resourceTargets`.
- `src/browser/sim/data/items.ts` lines 1–305 and grep of its rows; `src/browser/sim/data/resources.ts` and `maps.ts` by grep. Why: to derive the expected values by hand.
- `a note in the author's private notes`, read when the commit was blocked by the rules hook. Commit made by path with an English message.
- `guidelines/testing.md` read whole in both ranges.

## Working copies

- No worktree, clone or script copy was made. My directory `.runs/executor-3/` holds only logs: `build1.log`, `build2.log`, `build3.log`, `test-red.log`, `test-green.log`, `test-final.log`, `typecheck.log`, `foundation.log`. These are output files, not working copies; they stay in the ignored `.runs/` tree.

## Other places that state what changed

- Search: a grep of `src/` and `tests/` for `itemTargets`, `takesItem` and `keptPieceByPiece` (the callers and the tests). I did not run the whole-repository phrase search of the cycle method over `git ls-files` for the rule's wording in prose; the only prose that states the item rule is the header of `action-targets.ts` and the `itemTargets` doc in `actions.ts`, both of which I read.
- Found and unchanged: the header comment of `action-targets.ts` (it lists the verbs and the decisions they follow; still true). The decision D-443 text is untouched.
- Changed: `actions.ts` (the `itemTargets` field doc with the new mark, the new `resourceTargets` field), `action-targets.ts` (the `itemTargets` function doc, the new `resourceTargets` doc).
- Outside my *Change*: none. No action row carries a mark, so no statement of the game's behaviour changed.

## Choices made

- Mark names: `itemTargets.keptPieceByPiece` (the name the handoff uses) and `resourceTargets.food`. Cost if wrong: a rename in the three files before later slices use them; nothing else reads them yet.
- Resource list: resources that lie on a map of the data, in `RESOURCES` order. Rejected: all `RESOURCES` (would list resources no map holds, which task point 15 excludes) and a list built from player knowledge (needs the Understanding, not in this slice). Cost if wrong: a later "Wyczuj"-style list may need the map filter removed; flagged for the slice that wires `Przywołaj`.
- Food test data: berry and mushroom from the data, not a laid food resource. The rule laid only action rows. This is a deviation from "a food laid in a test alone" in D-443's verification; it covers the same claim (a food of the map is a target, a stick is not) on the real data. A laid resource would need a `RESOURCES` row, which the type system ties to `ITEMS`.

## Unread material

- `.the-way` decisions D-770 to D-775 (not named in this slice's *Read*): not read.
- `foundations/decisions.md` D-443 read at `:10026-10047` (current numbering). The handoff's `:9861-9881` no longer holds; the range was found by search.

## Searches not found or unclear

- A resource-target list in the code before this slice: none existed; `resourceTargets` is new.
- The handoff's "Przywołaj" and "Wyczuj" list rule (task point 14): neither action exists in `actions.ts` yet; `resourceTargets` is not wired to any action.
- Whether `function-and-file-size` (D-425) accepts +11 lines in `actions.ts`: not checked here.

## Problems observed

- None in the code. The hook on `git commit` blocked my first attempt until I read `git.md`; the second attempt went through unchanged.
