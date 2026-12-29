# Executor report — slice 14

**Status:** done

## Commit
- 4bbd3799 `test: :white_check_mark: hold the two new furnace maps in the tests that write out every map` (not pushed)

## Files changed (+22 / -2)
- `tests/sim/content-identifiers.test.mjs` (+2): ENTRIES holds `slopeLong`, `slopeForge`.
- `tests/sim/data.test.mjs` (+8 / -2): region, order, openers of the two maps (`openedBy("slopeFurnace")` now lists both; each opens nothing) and the test title.
- `tests/sim/map-run-tiles.test.mjs` (+11): MAP_RESOURCES of the two maps; `slopeFurnace` added to SOLVED_MAPS, since without it `send` refuses both new maps.
- `tests/sim/catalog-loot-weapons.test.mjs` (+1): `sharpen ironPickaxe` in the tree of tools (the handoff's added item; cause: an earlier slice of this task, D-561 gives sharpening to that tree).

Unchanged, because they passed as they were: `kept-out-items`, `order-data`, `ore-maps`, `tests/invariants/program_fixture.py` (it reads the data, so it writes out no map). The new maps' `keepsOut` lists are held by `tests/sim/furnace-maps-two.test.mjs`, not by the table in `kept-out-items.test.mjs`.

## Checks
- Before the edit, `npm run build` then `node --test --test-concurrency=2` on the 7 `.mjs` files: 6 failures (catalog 1, content-identifiers 1, data 3, map-run-tiles 1). After the first edit: 2 failures in map-run-tiles (`map slopeLong is not available`), fixed by SOLVED_MAPS. Then 135/135, exit 0.
- `npm test -- <file>`: the 7 `.mjs` files of the Change and catalog, each exit 0.
- `npm test -- tests/invariants/test_simulation_isolation.py` (the user of program_fixture.py): exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- Prettier `--check tests/sim` and ESLint on the four changed files: exit 0.
- Not run: the full suite (the cycle's run); mutation testing (tests only changed).

## Own-work check
Requirement: the two maps are opened by Zbocze — stary piec and stand where D-466 puts them (task item 6). Check: the order and opener assertions of `data.test.mjs`; they pass against the built data.

## Walk
No behaviour a user sees changes: only tests.

## Reaches, working copies
- Reaches: `scripts/test.py` and `package.json` (how a test file is run), `tests/quality/eslint-size-rules.mjs` (the file rule is off under `tests/`), `tests/invariants/test_simulation_isolation.py` (use of program_fixture.py).
- Working copies: none. Scripts and logs are in `.runs/executor-14/` of the worktree (ignored).

## Other places that state what changed
Searched the phrase of the changed test title and of the order test's name over tracked files: only `tests/sim/data.test.mjs` itself. No decision text changed.

## Choices
- SOLVED_MAPS gets `slopeFurnace` (rejected: a separate solved list for the new maps; cost if wrong: none beyond a test edit).
- No new decision quote in `data.test.mjs`: the general D-466 sentence already quoted covers where the two maps stand.

## Unread material
`.the-way/task-cycle/change/ui_check.md` and `walkthrough.md` (no screen or behaviour changed). `task.md` only as the handoff quotes it.

## Searches not found or unclear
`foundations/decision_log.md` does not exist (the file is `foundations/decisions.md`); no passage there names the two new maps.
