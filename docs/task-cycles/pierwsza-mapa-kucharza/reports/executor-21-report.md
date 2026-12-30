# Executor report — slice 21 (the simulation tests hold „Las — rozstaje”)

**Status:** done

**Commit:** 5036b7849 on branch task/pierwsza-mapa-kucharza (base edb20cf11). One commit, six files, 86 insertions and 21 deletions.

## Files changed

- `tests/sim/data.test.mjs` — `forestCrossroads: "Las"` added to the region map; the order list gets `forestCrossroads` right after `slope3`; `openedBy("forestDeep")` gets `forestCrossroads` last; the D-466 quotation at line ~187 gets „Las — rozstaje, ” before „Las — polana” (the quotation now matches `foundations/decisions.md:6887`); a new test writes out the map: name, region, kind, layout `forest4`, opener `forestDeep`, `teaches` `mushroomsWithBerries`, `fed` (tile 2,2; `oldMan`, `girl`), the three resources with density, stock and renewal, `solving` `{ streak: 240, fedStreak: 240 }`, the `solvingText` start, the kept-out list, and that no map is opened by it. The decision quotations in that test are copied from `foundations/decisions.md` (D-1090 at line 6971, D-1092 at 10861, D-466 at 6887).
- `tests/sim/content-identifiers.test.mjs` — `{ kind: "map", id: "forestCrossroads", name: "Las — rozstaje" }` after `slope3`.
- `tests/sim/former-names.test.mjs` — `forestCrossroads` added to the register of maps after `slope3`.
- `tests/sim/map-run-tiles.test.mjs` — `forestCrossroads` written out in `MAP_RESOURCES`: berry 8, stick 8, moss 6, in the data's order.
- `tests/sim/kept-out-items.test.mjs` — a `forestCrossroads` entry in `DATA_LISTS`: listed = the six foods (berry, driedBerry, mushroom, berrySoup, mossBrew, mushroomsWithBerries), let in = stick, moss, lantern. The entry has `worn: null`, and the „in the hand” test is wrapped in `if (held)`, because no food is gear that a character can hold.
- `guidelines/coding-simulation-module.md` — row `| \`src/browser/sim/fed.ts\` | copy | — |` between `fault-marks.ts` and `first-rule.ts`, alphabetical. This is in the worktree copy.

Not changed, though the plan listed it: `tests/sim/map-landscapes.test.mjs`, `tests/sim/order-data.test.mjs`, `tests/sim/catalog-maps.test.mjs`. They pass with the new map as the data stands, and no list in them enumerates every map, so no edit was needed there.

## Stray write, corrected

My first edit of the guideline row went to the main checkout (`<main checkout>/guidelines\coding-simulation-module.md`). The coordinator restored that file. I then made the row in the worktree copy, and `git -C the main checkout status --short` is empty. The main checkout's version as it stands on disk was left as the coordinator restored it, and I did not change it.

## Checks

- `npm run build` — exit 0 (log in `.runs/executor-21/build.log`).
- `node --test --test-concurrency=2` on the eight files of the slice's Checks, run through `heavy.py` — 160 tests, 160 pass, 0 fail, exit 0 (`.runs/executor-21/tests2.log`). The same files passed on the first run before the Prettier fix (`tests1.log`).
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, one error: `tests/view/map-lines.test.mjs:83: the quotation stands in no binding sentence of D-466`. This is the second quotation the handoff said slice 22 repairs. The quotation in `data.test.mjs` no longer reports, so the D-466 correction is confirmed.
- Prettier `--check` on the five changed `.mjs` test files — passes (after `--write` on `data.test.mjs` and `kept-out-items.test.mjs`, which only reflowed my own lines).
- Invariant test seen failing once: `tests/sim/former-names.test.mjs` with the `forestCrossroads` register row removed — exit 1, 3 failure lines; restored, exit 0. This is the trial the test-first rule asks for on an invariant test. The other new assertions pass on the real data and were not seen failing, since they are data-list entries and not invariants. I did not run a mutation trial on the kept-out list or the map's data.
- Not run: `npm test` (the handoff forbids it on this computer), `tests/quality`, the balance short check (the slice adds no map and changes no numbers).

## Other places that state what changed

- Searched: the map's identifier and name in `tests/` and `guidelines/` by a plain grep for `forestCrossroads` and `Las — rozstaje`. The lists that enumerate every map were all updated: region map, order list, openers, content identifiers, former-names register, `MAP_RESOURCES`, `DATA_LISTS`. `SOLVED_MAPS` in `map-run-tiles.test.mjs` is the prerequisite list and needs no entry for a map nothing opens. The data, the foundation and `balance/` already name the map (balance tests in `tests/balance/` were not touched and not run).
- Named, not changed: `tests/view/map-lines.test.mjs:83` (the D-466 quotation, slice 22).

## Reaches beyond the dispatch

- `foundations/decisions.md` read by line ranges: D-1092 (10859–10873), D-466 (6885–6905), and D-1090 (6971, a few lines) to copy the exact quotation text. No foundation entry was written, since the decisions already exist.
- `guidelines/coding.md` and `guidelines/testing.md` read whole, as the handoff asks. `guidelines/coding-simulation-module.md` read in part: header and the files table, not its rules.
- `.the-way/task-cycle/change/SKILL.md` and `slice.md` read whole.

## Unread material

- `docs/task-cycles/pierwsza-mapa-kucharza/task.md` read only at the handoff's lines 27–29 and 48. The passages are in the handoff.
- `handoff_rows_check.py` not run: the handoff gives the words of row 5 and of the D-1092 and D-466 rows, so no missing row.

## Searches not found or unclear

- The handoff's phrase "fed and teaches where fields are listed" did not map to a single list in these files. I read it as: the new written-out test checks `fed` and `teaches`. If the orchestrator meant a different list, it is not in the eight files.
- The handoff's note on the register of former names was read as "add the identifier to the maps register". The register covers identifiers held since version 24, and the map is new, so it belongs there.

## Choices

- The kept-out entry for Las — rozstaje has no worn item (`worn: null`) and skips the „in the hand” test. The rejected alternative was a made-up held item, which would test nothing about the map. Cost if wrong: none for now; if a food ever becomes gear, the guard must go.
- Changed one line of a quotation (D-466) rather than the decision: the decision is right, the test's copy was missing the map.

## Working copies

- `.runs/executor-21/` holds only my log files (`build.log`, `tests1.log`, `tests2.log`, `foundation.log`). They are logs, not working copies. No worktree or clone was made. A temporary copy of `former-names.test.mjs` for the trial was removed, and the restored file is the committed one.
