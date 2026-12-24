# Report - merge of main (hints of errors, PR 256)

- **Status:** done.
- **Commit:** 47b4fa70, a merge of f3d4ed93 (ours) and cb229114 (`origin/main`). Not pushed. Working tree clean.
- **Numbers:** no decision number stands twice in `foundations/decisions.md`; main brought D-810 and D-811 as headings, ours stay D-830 to D-835.

## Conflicts and their resolution

One conflict, in the imports of `src/browser/sim/run-readouts.ts`.

| Side | What it did | Result |
|---|---|---|
| Ours | added the import of `BALANCE`, next to `CREATURES` | `BALANCE` kept: `countTurns` bounds the turns with `BALANCE.combatMinutes` |
| Main | moved the reading of the creature's health to `attackContext` of `combat.ts` and dropped the import of `CREATURES` | `CREATURES` dropped, nothing in the file uses it; `ruleSigns` uses `attackContext` |

Git joined by itself the rest of that file, `foundations/decisions.md`, `guidelines/coding-browser-module.md` and `guidelines/styleguide-browser-view.md`. These four are the only files both sides changed.

## Checks

| Command | Exit code |
|---|---|
| `npm run typecheck`, `npm run build` | 0, 0 |
| `heavy.py -- node --test --test-concurrency=2 "tests/view/*.test.mjs" "tests/sim/*.test.mjs"` | 0, 6748 pass, 0 fail, 0 skipped |
| `heavy.py -- npm test -- <file>` for each of the 15 `tests/quality/test_*.py` | 0 each |
| `heavy.py -- npm test -- --part 1` with `LOOP2_INVARIANT_PROCESSES=2` (all of `tests/invariants/`) | 0, 207 tests, 2 expected failures |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 errors, 0 warnings |
| prettier `--check` and eslint on `run-readouts.ts`, and on every code file the merge changes (prettier on the styles too) | 0, 0 |

- Typecheck, build and the two the-way scripts ran just before the commit, on the content committed; the tests ran after it.
- The free memory was not measured before the build.
- The 2 expected failures were not traced to their tests, nor compared with the branch before the merge.

Not run: the full gate (forbidden), `tests/balance/`, `tests/browser/` (main changed `tests/browser/screen-layout.test.mjs`), the `*.test.mjs` directly in `tests/`, and the game in a browser.

## Unread material

- `guidelines/coding-simulation-module.md`: only its beginning. `guidelines/testing.md`: not read; no test was written or changed.
- `guidelines/styleguide-browser-view.md` and the texts git joined by itself in it, in `foundations/decisions.md` and in `guidelines/coding-browser-module.md`: not read for a clash of meaning, only checked by the scripts above.
- Main's code of the hints: only its change of `run-readouts.ts` was read.

## Searches not found or unclear

None.
