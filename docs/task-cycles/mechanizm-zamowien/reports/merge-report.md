# Report: merge of origin/main into task/mechanizm-zamowien

**Status:** done

- Merge commit: `55eea95864dea304cd467bcef5090e1169df6c05`, parents `31365f90` (task) and `7a970dd2` (origin/main). Not pushed; the branch has no upstream. History not rewritten.
- `.the-way` is pinned at `49639a42` on both sides, and the checkout matches it.

## Conflicts

1. `foundations/decisions.md`, D-469.
   - *Relations*: kept the task's `derives from D-18 · derives from D-136`.
   - *Verification*: took main's list of tests (it now holds the flint and the marks of sharpening and patching by tests), and added the task's sentence "on laid maps, the cords made on a map that asks for them ... above the cords of the backpack".
   - The task's two examples (complies, violates) existed only for the part no test held on bf4a94ca. Main's tests hold that part now, so they are gone, as on main.
   - The statement, *Rationale* and *Rejected* merged without conflict and hold both sides. No decision added or renumbered.
2. `guidelines/coding-simulation-module.md`, the table of files: kept the task's `made-here.ts` row before `map-card.ts`; took main's place for the `mending.ts` row (after `map-card.ts`), so it stands once.

## Changes beyond the conflicts

None in tracked files. `npm ci` was run in the worktree, because main adds the dev dependency `playwright-core`.

## Files merged without a conflict

- `saved-game.ts`: main changed neither it nor `types.ts` after bf4a94ca, so main's version 27 has the shape it had. `SAVED_GAME_VERSION` is 28, and `DOCUMENT_OF_27` and the fixtures stay as they are. The carried-versions tests pass with main's carrying changes (D-563).
- `items.ts`, `maps.ts`, `pieces.ts`, `understanding.ts`: main's changes after bf4a94ca are the flint's icon, comments, and the reveal by a flint lighting. None changes the shape of the saved state.
- `stryker.config.json`, `styles.css`, the styleguide, the invariants: merged by git; the mutation-selection, quality-invariant, token and foundation checks pass on them. I did not read their merged text line by line.

## Entries main brought in that bear on the parts this task touches

- Simulation: D-560, D-561, D-562 (flint, sharpening, patching, branches), D-563 (now carries the citations of the carried game that read D-96), D-121 (a flint lighting reveals a fire started alone), D-469, D-472, D-495, D-443, D-451, D-455, D-380.
- Browser view: D-467, D-340, D-289, D-290, D-306, D-363, D-416, D-600, D-601, D-640, D-710, D-711, D-720. The task adds no action or resource that these scene entries would have to cover, as the passing tests of the scene show.
- Tests: D-73, D-75, D-81, D-85, D-88, D-264, and D-690, D-691 (browser tests in `tests/browser/`, which the full gate now runs). `tests/browser/local-game.mjs` and `lost-answer.test.mjs` take the saved game and its version from the built code, not from literals.
- AGENTS.md: D-562 joins the list of changes that need a full `progression` measurement. This task changes none of what that list names.
- Invariants new or changed on main: `application-build-drawings`, `drawings-server-access`, `sprite-file-content`, `sprite-credits`, `scene-picture-coverage`.

## Checks

All run on the resolved tree before the commit.

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `npm run typecheck` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 errors, 0 warnings |
| `node --test --test-concurrency=3 "tests/sim/*.test.mjs"` | 0 |
| `node --test --test-concurrency=3 "tests/view/*.test.mjs"` | 0 |
| `python -B scripts/test.py <file>`, one at a time, every `tests/quality/test_*.py` | 0 each |
| same, every `tests/invariants/test_*.py` except the four below | 0 each (`test_node_script_rules`, `test_python_script_rules`: OK with 1 expected failure each) |

No command ran longer than 15 minutes; the longest single one was `test_local_start_access.py` (414 s).

## Not run

- `tests/invariants/test_loop2_container_icons.py`, `test_loop2_container_isolation.py`, `test_loop2_container_sprites.py`, `test_loop2_one_serving_process_container.py`: they build and start Docker containers; left out to keep the load low. The task changes no file of the deployment.
- `tests/balance/*.test.mjs` and the top-level `tests/*.test.mjs`: not named by the handoff. The task changes no file under `balance/`, but the balance tools read the merged simulation, so the cycle's full run is what covers them.
- `tests/browser/`, `progression`, StrykerJS, `npm test` with no argument: excluded by the handoff. The browser tests measure screens this task changes (run header, map page), so they stay unchecked.

## Working copies

`.runs/merge/` held the three stages of the decision log, small scripts and test logs; removed.

## Other places that state what changed

none (the merge alters nothing that a further file states).

**Defects left uncorrected:** none. **Unread material:** none of the handoff's named files. **Searches not found or unclear:** none.
