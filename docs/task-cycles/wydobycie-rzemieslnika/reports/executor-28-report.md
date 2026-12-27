# Slice 28 — report of the executor

**Status:** done

The trial passes at the numbers of slice 27, so no price or number changed and „Zbocze — żleb” was not tuned again. **The final number for D-955 is 6 sharpenings.**

## Commits and files

- `0f0fc37b` test: expect the 6 sharpenings of the whetstone
  - `tests/sim/extraction-tools.test.mjs` +3 −3
  - `tests/balance/craftwork.test.mjs` +2 −2
- In the record, which no commit takes:
  - `trial/working-pit.mjs`, new: the map, its program and the cases
  - `trial/compare.mjs` and `trial/prepare.mjs`: they take the second map
  - `trial/pit-section.mjs`, new: prints the tables from the kept results
  - `trial/character-pit.json`, new, and `trial/results.jsonl`
  - `trial/results.md`: its last section holds the trial whole, with the data of the map, the character, both programs and every table
- `items.ts`, `map-rows-ore.ts`, `reference-programs.mjs`, `data.test.mjs` and `ore-maps.test.mjs` stand in the *Change* and needed none.

## The result

Seeds 1-1000, cut at 4000 game minutes, solved in 100. The other side is its best case at that number of places. Every deciding difference is at least 4, so nothing was repeated on 1-4000.

| Criterion | Result | Holds |
|---|---|---|
| Sharpening against none, no branch | 41.4 against 0 | yes |
| the same with „Rozłupanie” | 43.5 against 0 | yes |
| Against new pickaxes, no branch | 41.3 against 31.9 (15 places), 40.9 against 33.5 (16) | yes |
| the same with „Rozłupanie” on both sides | 43.5 against 34.2 (15), 43.4 against 35.2 (16) | yes |
| A whetstone made there does not win over walking for a stone | 35.4 against 41.4 | yes |

For task 15, told without a condition: the time of making a pickaxe decides the comparison with new pickaxes. At 30 minutes the lead is 4.1, at 20 minutes 1.6. The sharpenings of the whetstone hardly matter on this map.

## Checks

| Command | Exit code |
|---|---|
| `prepare.mjs <saved> pit` through `heavy.py`, 2 threads, 12 min 50 s | 0 |
| `compare.mjs pit` and `pitTold` on seeds 1-20, with the character of the gully, in a copy whose results were not kept | 0 |
| `compare.mjs pit`, `pitTold`, `pitPrices` (this last also at 8 other prices) on 1-1000 through `heavy.py`, 2 threads | 0 |
| `npm test -- tests/sim/ore-maps.test.mjs` | 0 |
| `npm test -- tests/sim/data.test.mjs` | 0 |
| `npm test -- tests/sim/extraction-tools.test.mjs` | 0 |
| `npm test -- tests/balance/craftwork.test.mjs` | 0 |
| `eslint` and `prettier --check` on the two test files | 0, 0 |
| `foundation_check.py` | 0, 0 errors |

The exit codes of the `compare.mjs` runs were not read one by one either: the script ends with an error before it prints its table when a run fails, and every table came out whole.

The two test files as they stood before my commit, run against the same build: 31 pass and 2 fail, the two tests I changed.

No command ran longer than 15 minutes. Not run: the full `npm test` (the cycle's run), and `progression` of every map, which this slice does not ask for since no number moved.

## Own-work check

- Most at risk: a comparison that passes because the rival program is weak. I gave the program of new pickaxes 2, 3 and 4 ropes, 2 or 4 stones at a time, 3 or 4 berries and both ways of splitting, though not every mix of these, and compared with its best. The smallest lead is 7.4.
- An error of my own, found in the run on seeds 1-20: the rules of walking for a stone overwrote the rule of „Rozłup”, so its cases equalled those without the branch. Corrected before the trial; none of those results were kept.
- `compare.mjs` changed, so I replayed three cases of the gully on 1-1000 from an empty store: 18.1, 44.6 and 44.7, with the same medians and deaths as slice 27.

## Walk

None. The slice changes two tests and files of the record; no screen or behaviour of the game changes.

## Choices

- **The map of the trial has sticks on 0.4 of the tiles,** as the gully after its tuning, since the *Goal* asks for the numbers of the gully. Cost if wrong: the shares of both sides move together, by about 5 in 100 in the first look of slice 27.
- **The character wears the pickaxe and the hide carrier and no clothing,** as the program of the gully names its gear. Rejected: a fibre tunic, which slice 26 found no gain from on the gully; I did not try it here. Cost if wrong: other shares on both sides of each comparison.
- **Equal places are ropes against berries,** since no stone may be brought. Cost if wrong: little, 4 to 8 berries give 40.9 to 41.9.
- **„Rozłupanie” counts by its better way on each side,** as in slice 27.
- **The quotation of D-955 in the `decision:` line of `extraction-tools.test.mjs:61` still says 4,** beside a test that expects 6, since it quotes the decision as it stands. It has to change together with D-955.

## Problems

None.

## Reaches beyond the dispatch

- `reports/executor-27-report.md` and the files of `trial/`: the script and the state this slice continues.
- `reports/executor-26-report.md` (searched) and `executor-26-comparison.md`: what the program of the gully wears.
- `balance/overlay.mjs`, `character.mjs`, `program-needs.mjs`, `counted-programs.mjs`, and `progression.mjs`, `threads.mjs` and `engine.mjs` in part: how a map added in memory gets its character.
- `src/browser/sim/extraction.ts`, and `mending.ts` in part: when „Rozłup” and „Naostrz” are refused.

## Working copies

`.runs/executor-28/` held logs, edit scripts and a copy of the trial's script. Removed. No worktree was made and no `node_modules` touched. The two test files of the base stood for one run as `tests/sim/zz-base.test.mjs` and `tests/balance/zz-base.test.mjs`; removed.

**Other places that state what changed:** searched the tracked files for „4 sharpenings”, „4 uses”, „4 ostrzenia” and `numbers: { uses: 4 }`. Changed: the two tests above. The others are only named, all but the first quotation outside my *Change*:

- `foundations/decisions.md:15810`, `:15816`, `:15820` (D-955). In its *Verification* the 19 sharpenings, which is 4 and 15, becomes 21. In its *Rationale* „almost five times as long” becomes 3.5 times.
- The quotation of D-955 at `tests/sim/extraction-tools.test.mjs:61` (in my *Change*, left as said above) and at `tests/view/extraction-tree.test.mjs:108`.
- `tests/sim/whetstone.test.mjs:3` and `:26`, `tests/view/extraction-tree.test.mjs:72-73`: pieces made by hand with 4 uses. The comment at `whetstone.test.mjs:3` gives 4 as the number of a whetstone.

**Unread material:**

- `guidelines/coding-simulation-module.md` and `guidelines/coding-content-data.md`: not read, as no simulation or data file changed.
- `guidelines/testing.md`: its first part and the trust boundaries, not the last part. `guidelines/coding.md` and `guidelines/coding-balance-instrument.md` were read, in part only after the commit; nothing in them asks for a change of it.
- `foundations/part_map.md:37-53` and `:133-143`, `tests/sim/data.test.mjs:1160-1303`: not read.
- `tests/sim/extraction-tools.test.mjs` and `tests/balance/craftwork.test.mjs`: the changed tests and those around them, not whole.

**Searches not found or unclear:** none
