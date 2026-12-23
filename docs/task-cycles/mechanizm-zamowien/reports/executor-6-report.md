# Executor report: slice 6

**Status:** done

## Files and commit

- `src/browser/sim/landing.ts` +10 / -5: `dropped` takes the first piece of the kind without `madeHere`, else the first of the kind; its comment says so.
- `tests/sim/made-here-kept.test.mjs` +334 / -0: new, 12 cases.
- Commit: `8de7113b` (base `f200aad6`).

No copy of a piece drops the mark, so no copy was mended and no list of keys was added.

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/sim/made-here-kept.test.mjs` before the change | 1 | 10 pass, 2 fail: the „Wyrzuć” brought-before-made case (expected reason) and the gathering case (an error of the test: `item` where the gather action takes `resource`; corrected) |
| `npm test -- tests/sim/made-here-kept.test.mjs` after | 0 | 12/12, again after the commit |
| `npm test -- tests/sim/drop.test.mjs` | 0 | 10/10 |
| `npm test -- tests/sim/pieces-run.test.mjs` | 0 | 11/11 |
| `npm test -- tests/sim/gear-combat-wear.test.mjs` | 0 | 10/10 |
| `npm test -- tests/sim/made-here.test.mjs` | 0 | 9/9 |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | one error, `craftsman-first-maps` at `foundations/invariants.md:1551` has no citing test; the same error on a worktree of the base `f200aad6`, so not this slice's |
| `npx eslint` on the two files | 0 | |
| `npx prettier --check` on the two files | warned on the test file | fixed with `--write`; the test file's test run above was repeated after it |

The full gate was not run (handoff limit and WAY-160).

## Own-work check

- Requirement most likely unmet: "the mark lives through every copy the game makes", held by tests that might not see a copy dropping it.
- Check: `copyPiece` in `src/browser/sim/character.ts` changed for a moment to copy only kind, numbers and wear, then the new test file run: exit 1, 2 cases failed (the refill of an empty hand, the mark through a combat). Restored with `git checkout`; the file is unchanged in the commit.
- Wear, mending, sharpening, patching and „Odnów” copy by spread and are each held by a case with a marked and an unmarked piece.

## Walk

None: the slice alters no behaviour a user can see in the running product. „Wyrzuć” differs only where a piece carries the mark, and no map of the data holds an order, so no map run of the product sets one.

## Reaches beyond the dispatch

- Signatures and shapes in `src/browser/sim/` (`combat.ts`, `run.ts`, `mending.ts`, `spells.ts`, `worn.ts`, `gathering.ts`, `tools.ts`, `data/items.ts`, `types.ts`, passages found by search) and in `tests/sim/` (`mending`, `gear-combat-wear`, `pieces-run`, `program-fixture`): needed to lay the test cases.
- `.the-way/task-cycle/change/slice.md` and `walkthrough.md`: the method names them.

## Working copies

`.runs/executor-6/` held the logs of the test runs and, for the base run of the foundation check, a worktree `.runs/executor-6/base` of `f200aad6`. The worktree was removed with `git worktree remove --force` and pruned, and the directory removed.

**Other places that state what changed:** searched the tracked files (without `.the-way`) for "first of its pieces" and for „Wyrzuć” / "drop" near "came first", "longest", "pierwsz". Hits: `foundations/decisions.md` D-474 (already states the new rule, and its „complies” example holds for unmarked clubs), `tests/sim/drop.test.mjs:140` and the new test (true as written, their clubs carry no mark or are about marked ones), and the comment of `dropped`, which this slice changed. Nothing else changed; no code was taken over, so no repeat to merge.

**Unread material:** `foundations/decisions.md` D-474, D-484, D-457, D-458, D-471 and `simulation-inputs` read whole at the current ranges; `src/browser/sim/wear.ts`, `made-here.ts`, `tests/sim/drop.test.mjs` whole; `pieces.ts` putOn read in the range named. `tests/sim/made-here.test.mjs` read in full as printed. none otherwise.

**Searches not found or unclear:** none

## Choices

- The pick is two `findIndex` calls in `dropped`. Rejected: a sort or a helper in `made-here.ts` — more code for one caller; cost if wrong: low.
- The cases lay the mark on pieces directly and pass a made-up order map, as `made-here.test.mjs` does. Rejected: making every piece with „Wytwórz” — longer setup, and slice 5 already tests the making; cost if wrong: low.
- The case of the flint's use was added beyond the *Goal*'s list, since `toolUsed` in `landing.ts` is one more copy of a piece.
