# Executor report — slice 22 (tests of the catalogue and of the strips hold „Las — rozstaje”)

**Status:** done

**Commit:** `8a017ecb6` on `task/pierwsza-mapa-kucharza` (base `5036b7849`), message `test: :white_check_mark: write out Las — rozstaje in the view tests`. Only the four test files of the slice's *Change* are in it.

## Files changed

| File | Added | Removed |
|---|---|---|
| `tests/view/catalog-lines.test.mjs` | counts for Las 19 → 20, facts of the new row, „Co daje” row under moss, counter cases | counts and id lists of the old Las |
| `tests/view/map-catalog.test.mjs` | new „Postęp” test for the row of the rung; counts, ids, links and names with the new map | old counts, circle and link lists |
| `tests/view/map-lines.test.mjs` | three new tests for „Las — rozstaje” (goals, terrain and resources, page lines); full `sendMaps` order and prefix cases with the new map; D-466 quote corrected | old `sendMaps` lists |
| `tests/view/region-strips.test.mjs` | Las circle count 19 → 20, path and track widths 2680 → 2820 px, phone width 1840 → 1936 px, arrow end 2380 → 2520, „jeszcze” counts, dimmed list of 20 with the new circle at index 9 | old numbers |

Totals: 4 files, 261 insertions, 60 deletions (includes the prettier layout of the two catalog files).

## What changed and why

- The map is in the data now (`src/browser/sim/data/map-rows-cook.ts`, spread into `MAPS` after `slope3`), so Las has 20 maps, not 19, and the counts of every Las count moved by one. Every changed expectation was recomputed by hand from the data order (D-466) and the opening rule, not copied from the output.
- Position: `forestCrossroads` stands after Las — wyręb II and before Las — polana in each list, and after Zbocze III in the full order (D-466: „right after Zbocze III”).
- Expected values for the new map, all written by hand:
  - goals: streak 240 → „4 h”; those fed 240 → bar „Najedzeni wędrowcy 0 / 4 h”; row fact „240 min najedzeni wędrowcy” (see the question below).
  - minutes without fire at −5 °C: 57 min. Derived from D-58 and the body constants (start 37 °C, cooling 0.0004·b + 0.00004·b² with b = 20 − ambient, chilled below 35 °C): T(k) = 37 − 0.035·k falls below 35 at k = 58, so 57 minutes. The same model gives 76, 53 and 83 for the existing Las, Las — głębiej and Skraj lasu rows, which the tests already hold, so the derivation is checked against those values.
  - resources on 25 tiles: 0.7 → 17.5 → 18, 0.5 → 12.5 → 13, 0.4 → 10 (the rounding is the one of D-333).
  - kept-out list and reward come from the item names in the data (`jagoda`, `suszona jagoda`, `grzyb`, `zupa jagodowa`, `gorący wywar z mchu`, `grzyby z jagodami`).
- D-466 quote in `tests/view/map-lines.test.mjs` line 83: „Las — rozstaje” added after „Las — wyręb II”, as the foundation's text has it.
- Quotes of decisions added to new tests, copied verbatim: D-133 (bar and row sentences), D-1094 (fed count, terrain row, reward), D-188 (kept-out sentence), D-333 (minutes and tile rounding), D-466 (place of the rung).

## Checks run

| Check | Command | Result |
|---|---|---|
| Build | `python <the shared queue's script> -- npm run build` | exit 0 |
| Baseline, before any edit | `node --test --test-concurrency=2 tests/view/catalog-lines.test.mjs tests/view/map-catalog.test.mjs tests/view/map-lines.test.mjs tests/view/region-strips.test.mjs` | exit 1: 21 failing tests, all from the new map (counts, lists, positions, widths) |
| After the edits | the same command, through the heavy queue, after prettier | exit 0: 93 tests, 93 pass, 0 fail |
| Formatting | `node_modules/.bin/prettier --check` on the four files | all match |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | exit 0, „0 errors” |

Not run, by the handoff's own limits: the full gate `npm test` (never on this computer), `tests/quality`, and the other view and sim files that mention the same numbers (see below).

## Question for the orchestrator (decision wording)

- The row of those fed shows „240 min najedzeni wędrowcy” in the catalog, which is the example of D-133 and is what the code does. The header bar shows „0 / 4 h”, because D-133 says „in the form of those of the streak” and D-327 writes whole hours. D-133 is ambiguous here: its example is minutes, its rule is „the form of the streak”. I kept the code's and D-133's example forms in the catalog row, and the streak's form in the bar. Please decide which form the row takes; the test `catalog-lines` row fact and the `map-catalog` facts line both hold „240 min” and would change together.

## Foundation entries (plan rows 18, 19, 30)

- Row 18 (D-327 → D-1094, the page names the reward, those fed and their tile): covered by new tests in `map-lines.test.mjs` that quote D-1094 verbatim.
- Row 19 (D-368, text of the new requirement in the row of a map): D-368 itself holds no sentence about the catalog row (its only sentence about those fed is the one pointing to D-135). The row's text is in D-133, which the new tests quote. No test quotes D-368, so nothing in these files needed correcting for it.
- Row 30 (D-466, the place of Las — rozstaje in the sentence that lists the maps of Las): the quote in `tests/view/map-lines.test.mjs` line 83 corrected.

## Places outside this slice's Change that state the old numbers (not changed, not run)

Found by a grep of `tests/` for the old counts and widths. Each is likely stale and belongs to another slice or to the orchestrator's choice:

- `tests/view/maps-screen.test.mjs:89` — `"0 z 19"`, a Las count.
- `tests/view/strip-lines.test.mjs:279` — `las.width, 2680`, the old Las path width.
- `tests/view/maps-who.test.mjs:170` and `:463` — `"Kuba: 1 z 19"` and `"· Kuba: 1 z 19"`; the Las count for another character's view, the same pattern.

## Searches not found or unclear

- The strips test name for the rung list (`„Postęp” shows the rungs of Las …`) still lists the older rungs in its title; the assertions are correct, the title is not updated. Left as is.
- Hand derivation of 57 minutes rests on the body constants in `src/browser/sim/data/balance.ts` (start 37.0, chilled below 35.0, cooling 0.0004 and 0.00004); I did not read the decision that fixes those constants.

## Unread material

- `guidelines/styleguide-browser-view.md` — named in the handoff's *Read*; not opened. The slice changes no browser-view source, only tests, so its rules on the screen did not bear on the edits.
- `foundations/part_map.md:3-35` — named in the handoff; not opened. The ranges the handoff gave (`part_map.md:3-36`) were not needed for test-only edits.
- `docs/task-cycles/pierwsza-mapa-kucharza/task.md` — named in the handoff's *Read*; not opened. The handoff copied the passages (items 1, 8 and 10); I worked from those copies.
- Reached beyond the dispatch, named for the orchestrator's selection: the decisions D-58, D-333, D-133, D-188, D-1094 and D-466 (read in part by search for the sentences quoted); the implementation files `src/browser/view/catalog-lines.ts`, `src/browser/view/map-lines.ts`, `src/browser/sim/body.ts` and `src/browser/sim/map-card.ts` (read for the format of the lines and for the minutes-without-fire function, not for their expected values).

## Working copies

No working copy was made besides scratch log files written into the worktree's ignored `.runs/` folder (build and check output). They are removed. No worktree or clone was made. The check output files were removed after the run; nothing remains to clean.

## Problems as observed

- None in the code under test. All 21 baseline failures were expectations that the new map moved, as the slice's plan predicted.
