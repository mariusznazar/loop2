# Executor report: Slice 24

**Status:** done

**Commit:** `80a66590` on `task/galezie-nie-liczbowe` (base `dd54e34a`), not pushed. Only tests changed; no product code is in the commit.

## Files changed

| File | Added | Removed | What |
|---|---|---|---|
| `tests/sim/held-items.test.mjs` | 62 | 0 | New test: the fang of a wolf beaten in the minute the fight resolves counts in that minute, so the pieces asked are met then |
| `tests/sim/made-here.test.mjs` | 173 | 0 | Four new tests (below) and helpers `made`, `THROWER`, `THROW_CLUB`, `BOUGHT_DISMANTLING`, `BOUGHT_SUMMONING`, `throwingAtWolf` |
| `tests/sim/discovery.test.mjs` | 16 | 2 | Prettier formatting only (two `actions` arrays split over lines); nothing else |

Imports added: `sameHex` (`hex.js`), `pieceOfKind` (`pieces.js`, held-items), `newMapRun` (`run.js`), `ruleActivity` (`program-fixture.mjs`).

## New tests

- `held-items`: "the fang of a wolf beaten in the game minute the fight resolves counts in that minute, so the pieces asked are met then". Map made up in the test asks `backpackItem wolfFang 1`. A club in the main hand is thrown at a wolf (24 health, throw deals 36). Asserts: no fang before, not met before; after the step the outcome is `creatureDefeated`, one fang in the backpack, completion at `minute + 1`.
- `made-here`: "a club made on the map and thrown from the main hand is gone from the count of the clubs made there". Count 1 before, thrown, count 0 after.
- `made-here`: "a throw from the backpack takes the club that came first, a made one before an unmade one". Backpack `[made, unmade]`; count 1 before, 0 after; the unmade club is the one left.
- `made-here`: "a finished „Rozbierz — ognisko” puts sticks in the backpack and leaves the count of the sticks made there as it was". Count 2 before and after; backpack sticks 2 to 5; campfire gone.
- `made-here`: "a berry brought by „Przywołaj” leaves the count of the berries made there as it was". Count 2 before and after; backpack berries 2 to 3.

Decision quotes in the `decision:` lines are verbatim from `foundations/decisions.md` (D-71 line 6324, D-136, D-68 via the existing test quote, D-774 line 8234, D-775 via the existing test quote).

## Checks run

| Check | Command | Result |
|---|---|---|
| Build | `npm run build` | exit 0 (run before the mutants, and again after each restore) |
| Prettier | `node node_modules/prettier/bin/prettier.cjs --check tests/sim/discovery.test.mjs tests/sim/held-items.test.mjs tests/sim/made-here.test.mjs` | exit 0 |
| Focused tests | `node --test --test-concurrency=2 tests/sim/held-items.test.mjs tests/sim/made-here.test.mjs` | exit 0; 24 tests, 24 pass (before the mutants; the run after the restore also passed) |
| Discovery test | `node --test tests/sim/discovery.test.mjs` | exit 0; 72 of 72 pass |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | exit 0, "0 errors" |

Not run: `npm test` and the whole gate (not allowed by the cycle rules; CI on the request is the gate). `npm run typecheck` not run (no product change). No `tests/quality` or heavy-queue commands. No browser, no `progression` measurement.

## Mutation checks (own-work check, section 3)

The requirement this slice most likely misses: the completion must be checked after the loot of the minute's fight, and the backpack throw must take the first piece.

1. **Loot and completion swapped in `src/browser/sim/run.ts`** (completion check moved before the loot block, original check removed). `held-items.test.mjs`: 5 failing, including the new fang test; the new test fails. Restored with `git checkout -- src/browser/sim/run.ts`; rebuilt; passes.
   - A first attempt that only added the early check and kept the later one did not fail anything (the later check still saw the loot). Discarded; it was not a real reversal.
2. **Backpack throw takes the last matching piece** (`src/browser/sim/pieces.ts`, `putOn`). `made-here.test.mjs`: the "a throw from the backpack takes the club that came first" test fails (12 pass, 1 fail). Restored with `git checkout -- src/browser/sim/pieces.ts`; rebuilt; passes (13 of 13 in the run after restore).

The two "does not change the count" tests (Rozbierz, Przywołaj) were not mutated; they pass on the current code only. The throw-from-hand test was not mutated either; it passes on the current code.

Restore check: `git status --short` after the commit shows a clean tree.

## Working copies

None made. Edits and runs were in the worktree itself. `.runs/executor-24/` was not created. Nothing to remove.

## Reaches beyond the dispatch

- `guidelines/testing.md` lines 1-154 and 284-592 read as the handoff gives. Lines 155-283 and 593 onward were not read (not named by the handoff).
- `foundations/decisions.md`: D-71 read at line 6324 (the loot sentence), found by search; D-136 and D-774 found by search and read at the matching lines. Ranges not read whole.
- `src/browser/AGENTS.md` and `guidelines/styleguide-browser-view.md` not read (not in scope: no `src/browser` or `browser-view` file changed).
- `task.md` and the cycle's other files not read (the handoff says they are not mine).

## Other places that state what changed

None. The change touches tests only and no file states a count, name, list or path it alters.

## Searches not found or unclear

- The rule for "a throw from the backpack takes the piece that came first" is in the task (point 19) and in the D-484 text for „Wyrzuć”, not in a D-774 sentence. The test quotes D-774 and D-136 only; the first-piece behaviour rests on the task's wording and on `putOn` in `pieces.ts`.
- `src/browser/sim/made-here.ts` `countMadeHere` reads gear and backpack pieces; the Rozbierz and Przywołaj tests set `madeHereCounts` directly as the made state (sticks and berries are counted by number, D-469). No in-game path to that state was used; the test states it as a precondition.

## Defects left uncorrected

None observed in the code paths these tests drive.

## Questions for the orchestrator

None.
