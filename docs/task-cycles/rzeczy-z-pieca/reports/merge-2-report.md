# Report — take main (7c87b2e14) into task/rzeczy-z-pieca, second reconciliation

**Status:** done

## Renumbering map

| Old | New |
|---|---|
| D-1012 | D-1016 |

D-1016 is the first free number: origin/main holds numbers up to D-1015, no remote branch holds a higher one, and the only open request (48) claims none near it.

- Changed: 80 references in tracked files and record originals.
- Left as written: 6 references. They are the conversion of the first reconciliation (`merge-report.md` row, `merge-handoff.md` item 1, `cycle.md` row 18:03, which says "D-1002 to D-1012") and main's D-1012 (`cycle.md` row 21:30 and Q8).
- `merge-2-handoff.md` (4 references) is this reconciliation's own instruction and was not rewritten.
- Count check: the script found 81 D-1016 in the files it wrote; one of them stood there before the pass (`cycle.md`, row 23:01), so 80 came from the pass.
- main's D-1012 (props of the scene) was not touched.
- The record's Events row for this reconciliation, with the map, is left to the orchestrator.

## Commits

- f2703b852 `docs: :memo: renumber the breastplate decision from D-1012 to D-1016`
- 5ad118c16 merge of origin/main, no conflicts
- 90daf0daf `test: :white_check_mark: hold that ore and stone show only on their own tile on the two new furnace maps` (`tests/view/scene-prop-changes.test.mjs`, +9)

## Merge notes

- No conflicts. `foundations/decisions.md`, `foundations/invariants.md` and `src/browser/sim/program.ts` auto-merged; no decision number stands twice.
- main did not change `src/browser/sim/saved-game.ts`; the branch's saved game version stays 38, nothing to raise.
- `package.json` and the lock file did not change in the merge, so no `npm ci`.

## Ore and stone on the two new maps

The scene draws the props of the map's resources that have stock on the character's tile (`sceneDrawing`, `src/browser/view/scene-picture.ts`), with no list of maps. The new test holds that `slopeLong` shows ore and stone only on a tile that holds them, and that `slopeForge`, whose resources include neither, draws neither. The test carries a `decision:` line for D-316. It was written after the behaviour existed and was not seen failing. main's scene tests pass with the two new maps.

## Checks

All on 5ad118c16 with the new test in the worktree.

| Command | Exit | Result |
|---|---|---|
| `npm.cmd run typecheck`, `npm.cmd run build`, `node --test --test-concurrency=2 "tests/sim/*.test.mjs" "tests/view/*.test.mjs"` (one queued command) | 0 | 7820 tests, 7820 pass, 0 fail, about 21 min of test time |
| `python -B scripts/test.py tests/quality/test_function_and_file_size.py` (queued) | 0 | 2 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors (after the renumbering, and after the last commit) |
| `python -B .the-way/instruction-files/check_instructions.py` | — | 0 errors, 0 warnings, 135 info |

No test failed, so no comparison with af777f19 or origin/main was needed.

The sim and view run exceeded 15 minutes: `node --test` ran in 2 processes, as the handoff sets.

Not run: the other directories of the gate (root `tests/*.test.mjs`, balance, browser, invariants, the rest of quality), as the handoff limits the set.

## Own-work check

Requirement most likely missed: ore and stone only on their own tile on the new maps. Check: the new test above; passed.

No walk of the running game: this reconciliation adds no behaviour of its own.

## Other

- Choice: the scene check is a test, not a walk in the running game.
- **Other places that state what changed:** the old number D-1012 as this task's, covered by the renumbering above.
- **Reach beyond the dispatch:** `scripts/test.py`, to see how the size test runs.
- **Working copies:** `.runs/merge2/` (renumbering script, map, test logs) was removed. No separate worktree or clone. No command of mine is left queued or running.
- **Unread material:** none.
- **Searches not found or unclear:** none.
- Trust boundary: yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`, in the branch). Irreversible operation: no.
