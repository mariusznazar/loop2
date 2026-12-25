# Report: executor-10 (Slice 10)

**Status:** done

## Files and commits

Commit `36df5fc3` "test: :white_check_mark: hold the four order maps in the tests of the simulation" (not pushed).

Commit `166a2e93` "test: :memo: stop saying the data hold no order in two test helpers" (not pushed), sent back by the orchestrator, changed outside my Change: `tests/sim/order-fixture.mjs` (1 added, 1 removed) and `tests/sim/laid-map.mjs` (1 added, 1 removed), comments only.

| File | Added | Removed |
|---|---|---|
| tests/sim/order-data.test.mjs | 151 | 2 |
| tests/sim/data.test.mjs | 51 | 9 |
| tests/sim/made-here.test.mjs | 38 | 12 |
| tests/sim/map-run-tiles.test.mjs | 21 | 0 |
| tests/sim/content-identifiers.test.mjs | 4 | 0 |
| tests/sim/former-names.test.mjs | 4 | 0 |

- Lists: regions, order of D-466 (the four base maps after slope3), what Zbocze opens (and that the four open nothing), identifiers and names, register of names, resources and stocks of each map. No rung is listed.
- data.test: a new test of the names and completion texts of the four maps; the solving-condition test reads `madeHere.items`, each count a whole number above zero.
- order-data.test: three new tests (whole material in `keepsOut` for the four maps named one by one; no ordered thing is one a skill of the mage makes; a mage with ready pieces counts zero and does not solve, with the control that the same pieces solve the map once they count). Header corrected.
- made-here.test: a fang knife made on the map and thrown with „Rzuć” leaves the count; `throwingAtWolf` takes the item. Header corrected.

## Checks

All on `36df5fc3` or the tree it commits, unless said otherwise.

| Command | Exit |
|---|---|
| `npm test -- tests/sim/data.test.mjs` | 0 (76 pass) |
| `npm test -- tests/sim/order-data.test.mjs` | first run 1, then 0 (11 pass); see Own-work check |
| `npm test -- tests/sim/made-here.test.mjs` | 0 (14 pass) |
| `npm test -- tests/sim/content-identifiers.test.mjs` | 0 (6 pass) |
| `npm test -- tests/sim/former-names.test.mjs` | 0 (17 pass) |
| `npm test -- tests/sim/map-run-tiles.test.mjs` | 0 (6 pass) |
| `python -B .the-way/elements/common/foundation_check.py` | first run 1 (`order-data.test.mjs:252: the quotation does not begin a sentence of D-479`), after the fix 0 (0 errors); order-data.test run again after the fix, 0 |
| `node node_modules/eslint/bin/eslint.js` on the six files | 0 |
| `node node_modules/prettier/bin/prettier.cjs --write` on the six files | applied |
| `npx prettier --check tests/sim/order-fixture.mjs tests/sim/laid-map.mjs` (tree of `166a2e93`) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (tree of `166a2e93`) | 0 (0 errors) |

The test files were not run again after `166a2e93`, which changes comments alone.

The files that read the grown reference programs, run one by one through the shared queue (`npm test -- tests/<file>.test.mjs`), each exit 0, 189 tests passed in all, 0 failed, 0 skipped:
`balance/` agreement, craftwork, engine, gear, overlay, pieces, progression-character, progression-feed, quick-progression, trace; `sim/` acceptance, dead-zone-program, first-map-balance, judging, new-account-first-pass, weapon-wear-runs; `view/judging-cache-gear`. None needed a repair.

### Each new or changed test seen failing

Each break was made in `src/` for one run of `npm test -- <file>` and restored with `git checkout --`.

| Test | Break | Exit |
|---|---|---|
| whole material in `keepsOut` | `"rope"` taken off the list of slopeScree | 1 (slopeScree) |
| no ordered thing made by the mage | `toolCrafting` added to the mage's predispositions | 1 (forestGlade orders rope) |
| mage with ready pieces | `countMadeHere` counts unmarked pieces | 1 (slopeScree) |
| fang knife thrown | `thrownAway` returns the character unchanged | 1 (count 1, expected 0) |
| names and completion texts | completion text of slopePass changed | 1 (slopePass) |

The changed lists and the `madeHere` branch: the base `data.test.mjs` (HEAD before the commit) run against the current source exits 1 with 4 failures (regions, order, openers, solving condition).

## Own-work check

- Requirement most likely to be missed: the mage "that enters with as many ready pieces" really has them in the map run; a test where nothing arrives would read a count of zero for the wrong reason.
- Check: a precondition on the backpack after `send`, and the control that the same pieces solve the map once they count.
- Result: it caught an error of mine. First run of `npm test -- tests/sim/order-data.test.mjs` exit 1, `precondition: slopeScree got the ready stoneHatchet from the chest, 0 !== 4`: the fixture put no counts in the chest for pieces kept piece by piece. After the fix, exit 0.

## Walk

The slice changes tests alone; no behaviour a user sees changes.

## Other places that state what changed

Searched over `git ls-files` without `.the-way`: "no map of the data holds", "data do not hold yet", "29 maps", and the files under `tests/` that list `forestPack3`.

Changed (in my Change): headers of `tests/sim/order-data.test.mjs` and `tests/sim/made-here.test.mjs`.

Changed outside my Change, sent back by the orchestrator (`166a2e93`): the comments at `tests/sim/order-fixture.mjs:1` and `tests/sim/laid-map.mjs:2`, which said the data hold no order.

Only named, outside my Change:
- `tests/view/order-header.test.mjs:5-6` "No map of the data holds an order, so each case lays one on Las" — no longer true.
- `tests/view/map-lines.test.mjs:81` "all 29 maps of the data" — the data hold 33; the file was not run here, so its lists may fail too.
- `.claude/skills/loop2-balance/SKILL.md:346,641,676` and the same lines of `.agents/skills/loop2-balance/SKILL.md` say 29 maps; 641 and 676 read as records of a measurement, 346 as sample output.
- `foundations/decisions.md:15172` names 29 maps in a *Rationale*; a record, stays.

Not run by this slice, as they are outside its list and its Checks: the view tests with lists of maps that the reconciliation report names (`map-lines`, `map-catalog`, `catalog-lines`, `end-window-lines`), and `tests/sim/catalog-maps`, `map-landscapes`, `tests/view/scene-landscape`.

No code was taken over.

## Choices

- "Every thing ordered" and the mage test run over every map of the data with `madeHere`, not the four named ones; rejected: the four only. Cost if wrong: a later map that orders something a mage can make fails here.
- Material is walked through `recipe.uses` to any depth; repair and patch materials are not part of it.
- The mage test sets the streak to the map's number by hand and advances one minute; rejected: playing 240 minutes, where cold or hunger could reset the streak and hide the reason for no solve.
- The test of names and completion texts holds values alone, as the slice's Goal asks for them among the lists.

## Reaches beyond the dispatch

- `task.md` lines 1-135 read, more than the named ranges; `reconcile-report.md` lines 40-149.
- `src/browser/sim/data/maps.ts` and `map-defs.ts` (diff from `c33cc25a`), `solving.ts`, `made-here.ts`, lines of `items.ts`, `combat.ts`, `branch-actions.ts`, `archetypes.ts`: to write the tests and their breaks.
- `tests/sim/laid-map.mjs`, `order-fixture.mjs`, `order-run.test.mjs`, `understanding-fixture.mjs`: how a game state is built for a send.
- D-425 (whether the size rule holds `data.test.mjs`: the limit on a file is off under `tests/`), and the quotation of D-479 taken from `data.test.mjs`.
- `.runs/heavy/heavy.py` (main checkout), for how the queue is called.

## Working copies

`.runs/executor-10/` of the worktree (edit script, break script, batch script, logs) and a temporary copy `tests/sim/zz-base-data.test.mjs` of the base data.test: both removed. No worktree or clone was made.

## Unread material

`guidelines/testing.md` was read in the two ranges the dispatch gives (1-155, 284-624). Everything else named was read.

## Searches not found or unclear

none
