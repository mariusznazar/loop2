# Executor report — slice 1 (two moves out of files near their limit)

**Status:** done

**Commit:** `13b882ead` on `task/pierwsza-mapa-kucharza`, on top of the slice base `449ea741d`. One commit, explicit paths.

## Files changed

| File | Change | Lines (added / removed) |
|---|---|---|
| `src/browser/sim/data/action-rows-furnace.ts` | new: `FURNACE_ACTION_ROWS` with `lightFurnace`, `feedFurnace`, `rekindleFurnace` | +46 / 0 |
| `src/browser/sim/data/actions.ts` | import of `FURNACE_ACTION_ROWS`, the three rows replaced by `...FURNACE_ACTION_ROWS,` at the same place | +4 / −40 (963 → 927 lines) |
| `src/browser/sim/data/map-checks.ts` | new: `checkAsked` and `checkFurnace`, exported, importing `ITEMS` and the type `MapDef` | +29 / 0 |
| `src/browser/sim/data/maps.ts` | the two checks removed, import of them from `./map-checks.js`, `ITEMS` import dropped (`type ItemId` kept) | +2 / −25 (905 → 882 lines) |
| `guidelines/coding-content-data.md` | table rows for `action-rows-furnace.ts` (before `actions.ts`) and `map-checks.ts` (before `map-defs.ts`), status `copy`, decision `—` | +2 / 0 |

No re-export, no import back. The new rows file has no import at all; `actions.ts` checks it through its existing `satisfies Record<string, ActionDef>`. `maps.ts` keeps `composeRung`, `romanNumeral`, `composeMaps` and the naming of a rung (D-465).

## Proof of no behaviour change

Probe: a throwaway TypeScript entry (`print-entry.ts`) bundled with esbuild and run with node. It writes `JSON.stringify({ keys: Object.keys(ACTIONS), actions: ACTIONS })` and `JSON.stringify(MAPS)`. Run once on the base (worktree clean, before any edit) and once after the move, and again after the Prettier reflow below.

- `actions.json` sha256 `6f8fbe3b8872c120eda06a951b13bc7c9b3837fec6cfac333aceb0bed27a745d` before and after — identical, `cmp` exit 0.
- `maps.json` sha256 `26309322acc4fab0d7b91ced9a6b6c6badcd777e328d76d6b6f6de9b1ecb798c` before and after — identical, `cmp` exit 0.

The probe input is kept beside this report as `reports/executor-1-probe-print-entry.ts`, and the base output as `reports/executor-1-probe-before-actions.json` and `reports/executor-1-probe-before-maps.json`.

## Checks

| Check | Command | Result |
|---|---|---|
| Build | `npm run build` (via heavy queue) | exit 0 |
| Data, identifiers, fingerprint | `node --test --test-concurrency=2 tests/sim/data.test.mjs tests/sim/content-identifiers.test.mjs tests/balance/fingerprint.test.mjs` | exit 0, 112 pass, 0 fail |
| Invariant new-mechanic-entries | `python -B -m unittest tests.invariants.test_new_mechanic_entries` | **exit 1 as written: ImportError `loop2_invariant_support`** (see mismatch below) |
| Invariant new-mechanic-entries, with the runner's path | `PYTHONPATH=tests/invariants python -B -m unittest tests.invariants.test_new_mechanic_entries` | exit 0, 1 test OK |
| Function and file size | `python -B -m unittest tests.quality.test_function_and_file_size` | exit 0, OK |
| Guideline tables | `python -B -m unittest tests.quality.test_guideline_tables` | exit 0, OK |
| Data compared before and after | probe above | identical bytes |
| Prettier | `node node_modules/prettier/bin/prettier.cjs --check` on the four TS files and the guideline | exit 0 (after the fix below) |
| ESLint | `node node_modules/eslint/bin/eslint.js` on the four TS files | exit 0 |

Not run: `npm test` (the full gate, forbidden on this computer), the foundation check and the one-command tests, since the slice's *Checks* do not name them. The size test and the build ran before one line-reflow in `map-checks.ts` (a function signature split over three lines, which Prettier required); that reflow changes no code, and the byte-compare was repeated after it and is still identical. Prettier and ESLint were run after it.

Nothing failed on the base or after the change; no test was broken, so no failing-test measure was needed.

## Own-work check (section 3)

Requirement: the move changes no behaviour, and the data and the composed maps stay the same. Check: the byte comparison of the two probes, before and after. It showed identical output. The size test passing shows `actions.ts` and `maps.ts` are no longer over the threshold on the rule that D-425 sets. The node and invariant tests cover the data, the identifiers and the fingerprint of the balance instrument.

Also: the new rows file and the new checks file are staged and committed (`git add` of each), so the tests above saw them.

## Mismatches and events

1. **Invariant command in the handoff fails as written.** `python -B -m unittest tests.invariants.test_new_mechanic_entries` raises `ModuleNotFoundError: No module named 'loop2_invariant_support'`. The support module lives in `tests/invariants/`, and the runner (`scripts/test.py`, around line 321) puts that folder on the path. The test passes with `PYTHONPATH=tests/invariants`. The failure comes from the import line, before any code of the change is loaded, so it is not caused by the slice. Suggestion for the orchestrator: give the check with the `PYTHONPATH` prefix.
2. **Stray edits in the main checkout, reverted.** My first edit commands used the main checkout path `<main checkout>/src/browser/sim/data/` instead of the worktree path. For a short time, `actions.ts`, `maps.ts`, `action-rows-furnace.ts` and `map-checks.ts` were changed there. I found it with `git status` in the main checkout, which showed exactly those four paths and nothing else. I restored the two tracked files with `git checkout --` and removed the two new files by their full paths. The main checkout is clean again. The first "after" probe therefore ran on unedited files and proved nothing; I reran it on the worktree files, and that is the comparison above.
3. The first background command failed at `git add`, because the new files did not exist in the worktree yet. Nothing was committed from it. The checks ran after the real staging.

## Working copies

- `.runs/executor-1/` (the probe bundle and its before and after output, the check logs and the check runner script): created in the worktree and removed with its full path. The probe input and the base output are kept in `reports/` as above.
- `.runs/executor-1-npmci.log` (log of `npm ci` through the heavy queue): removed.
- `node_modules/` in the worktree is the installed dependency set, not a working copy of mine; it stays for the cycle's tests.
- Main checkout: no copy of mine remains, see mismatch 2.

## Reaches beyond the dispatch (section 1)

- `.ai/rules/scripts.md` and `.ai/rules/git.md` (the instructions of Mariusz's setup): read because a hook asked for them before a heredoc script and before the commit. They do not change the slice.
- `tests/invariants/test_new_mechanic_entries.py`, read whole: the check the slice names. It inserts rows after the line `export const ACTIONS = {` in `actions.ts`, which still exists, so the test's method is unchanged.
- The rest of the handoff's named reads (guidelines, part map, D-425, the two invariant ranges, `item-rows-dishes.ts`) were read as named.

## Other places that state what changed (section 1 search)

Searched: the whole repository, excluding `.the-way/` and `.runs/`, for `checkAsked`, `checkFurnace`, `FURNACE_ACTION_ROWS`, `lightFurnace`, and for `actions.ts`, `maps.ts`, `map-rows-furnace`, `item-rows-dishes`, `data/`-paths in the guidelines and the skills.

- Found and still true: `src/browser/sim/data/items.ts:774` (`lightFurnace` as a verb, which is a key and not a location), `items.ts:281` ("the property its row in actions.ts names"), comments in `tests/sim/action-in-progress.test.mjs`, `tests/sim/program-closed-lists.test.mjs`, `tests/sim/run-record.test.mjs`, `tests/sim/content-identifiers.test.mjs`, `tests/sim/map-run-tiles.test.mjs`, `tests/view/map-catalog.test.mjs` that name `actions.ts` or `maps.ts` as the file of the whole table. All remain true: the table `ACTIONS` is still in `actions.ts`, the maps are still in `maps.ts`.
- Changed: `guidelines/coding-content-data.md` (the table of files, the two rows).
- No place states the location of the three furnace rows or of the two checks, so nothing else needed a change.
- `.agents/skills` and `.claude/skills` (loop2-balance, loop2-scene-art) name `maps.ts` and `map-rows-furnace.ts` as the holders of the maps' data. Still true.

Searches not found or unclear: none.

Unread material: none of the named passages was left unread.

Defects left uncorrected: none in the slice's scope.

Duplicated code: none taken over.
