# Executor-3 report — Slice 3: the refusals of the mode `progression` stand in a file of their own

**Status:** done

**Commit:** `1757d6a1` on branch `task/mapy-rzemieslnika` (worktree `the task's worktree`). Not pushed.

**Check result:** all listed checks exit 0; none failed, none left unchecked, apart from the full suite, which the method and the handoff forbid here.

## Files changed

| File | Added | Removed | Note |
|---|---|---|---|
| `balance/progression.mjs` | 10 | 154 | refusals and counting definitions removed; imports from the two new files |
| `balance/counted-programs.mjs` | 44 | 0 | new: `countsOn`, `countingOn`, `programsWithoutThing`, `mapsBefore` |
| `balance/progression-refusals.mjs` | 137 | 0 | new: `checkLadder`, `checkNamedProgram` (internal), `checkThingProgram`, `uncountedMap`, `checkCounting` |
| `balance/cli.mjs` | 2 | 2 | imports `programsWithoutThing` from `counted-programs.mjs`, `uncountedMap` from `progression-refusals.mjs` |
| `guidelines/coding-balance-instrument.md` | 2 | 0 | two rows in the table of files of the kind |

Line counts are raw `wc`/numstat counts. The size rule (D-425) counts code lines without comments and blank lines; the size test below is the check of that rule.

## Checks

| Command | Exit code | Result |
|---|---|---|
| `npm run build` | 0 | built |
| `npm run typecheck` | 0 | ok (run as an extra check, not in the slice's list) |
| `npm test -- tests/balance/progression.test.mjs` | 0 | 38 of 38 pass |
| `npm test -- tests/balance/cli.test.mjs` | 0 | 35 of 35 pass |
| `npm test -- tests/balance/fingerprint.test.mjs` | 0 | 19 of 19 pass |
| `npm test -- tests/invariants/test_balance_instrument_file_writes.py` | 0 | 3 tests OK |
| `npm test -- tests/quality/test_function_and_file_size.py` (through `.runs/heavy/heavy.py`, in the background) | 0 | passed |
| `npx eslint` on the four changed `.mjs` files (extra) | 0 | clean |
| `npx prettier --check` on the four changed `.mjs` files (extra) | 1 first, then 0 | `balance/progression-refusals.mjs` had one wrapped signature; `prettier --write` on that file, then check exit 0 |

No test was written or changed in this slice, so there was no failing run to record. Tests run in at most two processes at a time; free memory was 21 GB at the start.

## Own-work check

- **Requirement:** nothing a user sees changes; no function moves behaviour; neither new file re-exports what another defines; the two files do not import each other; `balance/cli.mjs` and every test import from the new places.
- **Check:** `rg` over the repository (excluding `.the-way`, `node_modules`, `dist`, `.runs`) for the nine moved and shared names. The only users are in `balance/`. No test imports any of them. `counted-programs.mjs` and `progression-refusals.mjs` have no `export {` re-export lines, and `progression-refusals.mjs` imports `counted-programs.mjs` only; neither imports `progression.mjs`. `progression.mjs` imports both new files. The bodies were moved by line range, not retyped, and the progression and cli tests pass.
- **Showed:** as stated above. Not run: a mutation of the moved code. The tests above are the coverage for behaviour.

## Reaches beyond the dispatch

- Read `guidelines/coding.md` lines 1–400 and 285–300 (size rule); the rest of the file (lines 400–511) was not read, since it covers rules outside this slice.
- Read `foundations/decisions.md` D-425 and D-437, `foundations/invariants.md` ranges 1287–1295, 1487–1495, 1507–1515, `foundations/part_map.md` 131–141, all as the slice names them.
- Read `guidelines/coding-balance-instrument.md` lines 1–45 (the table of files and the start of the rules); the rules after line 45 were not read.

## Working copies

- A copy of `balance/progression.mjs` made as a reference was in `.runs/executor-3/` and was removed.
- A copy of the same file that I accidentally wrote into the session scratch folder was removed.
- The logs of the runs (`build.log`, `typecheck.log`, `prog.log`, `cli.log`, `fp.log`, `writes.log`, `size.log`, `eslint.log`, `prettier.log`) in `.runs/executor-3/` are output records; they are removed with that directory at the end of this report. No worktree or clone was made.

## Other places that state what changed

- **Search:** `rg` for `checkLadder`, `checkNamedProgram`, `checkThingProgram`, `uncountedMap`, `checkCounting`, `countsOn`, `countingOn`, `programsWithoutThing`, `mapsBefore` over the repository, excluding `.the-way`, `node_modules`, `dist` and `.runs`.
- **Found and changed:** `balance/cli.mjs` (imports, as the slice requires); `guidelines/coding-balance-instrument.md` (table, as the slice requires).
- **Found, not changed:** `balance/progression.mjs` header and comments that still describe the refusals in the same words (lines 2–48 and the comment at the measurement's head). Slice 6 updates those by its own *From the foundation step*, so they are left as the plan gives.
- **Named only:** none outside those files.

## Defects left uncorrected

none in this slice's scope.

## Unread material

- `guidelines/coding.md` lines 400–511.
- `guidelines/coding-balance-instrument.md` lines 45 onward.
- `guidelines/testing.md`: not read, since this slice writes and changes no test.

## Searches not found or unclear

- none

## Other notes

- The commit hook for the rules (`rules-on-demand`) blocked the first commit call once and asked for it to be repeated; the second call, with the same message and the same explicit paths, succeeded.
- The commit's author address is the private one from the repository's conditional git configuration, as the rules give for this repository.
