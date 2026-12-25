# Report: executor-14, slice 14

- **Status:** done
- **Commits:** `a9de6ca5` (data and programs), `77aa8a95` (decisions)
- **Files:** `src/browser/sim/data/map-rows-orders.ts` +48 −0 · `tests/sim/reference-programs.mjs` +86 −51 · `foundations/decisions.md` +14 −16

All four rungs passed on their starting numbers; none was tuned or dropped.

## The rungs

| Rung | Numbers that differ from its map | Time, weather | Layout until Slice 15 | Program |
|---|---|---|---|---|
| `forestGlade2` | 9 ropes | sunset, overcast | `forest2` | new `forestGladeNineRopes` (P53) |
| `slopeScree2` | 5 hatchets | dusk, fog | `slope4` | new `slopeScreeFiveHatchets` (P54) |
| `slopePass2` | −10 °C | morning, heavySnow | `ridge4` | its map's `slopePassClothes` (P51) |
| `forestWolfTrail2` | 6 knives, the wolf as on its map (0.05, 40) | noon, overcast | `packGround4` | new `forestWolfTrailSixKnives` (P55) |

Quick measurement of every map, seeds 1-500 (the whole result: `reports/executor-14-quick.md`):

| Map | Best share | Opener's best share | Opener | With the opener's character | Harder by |
|---|---|---|---|---|---|
| Las — polana II | 49.8 % | 43.2 % | Las — polana | 31 % | 61 runs |
| Zbocze — rumowisko II | 13.8 % | 21.8 % | Zbocze — rumowisko | 11.2 % | 53 runs |
| Zbocze — przełęcz II | 21.8 % | 25.4 % | Zbocze — przełęcz | 11.2 % | 71 runs |
| Las — wilczy trop II | 17.8 % | 23 % | Las — wilczy trop | 14 % | 45 runs |

- Each rung stands over 25 of 500 with its own character, and no new pair is closer than 20 runs.
- „Zbocze — rumowisko” now measures 21.8 % instead of 10.4 %, since „Las — polana II” before it pays the craftsman more practice. Its numbers did not change, and its comparison with Zbocze stays 1.4 % against 22 %. The other three base orders did not move.
- The 29 older maps equal `progression-c33cc25a.txt`: 29 of 29 rows of the second table, 29 of 29 best rows of the first table and 29 of 29 stock counts.

**Count of the quick measurements of every map in this slice:** two, none failed: one of the unchanged base for comparison, one of the final state. The handoff gives no count from Slice 9, so the orchestrator adds these to it. One narrowed run, `--maps` with the four rungs, came between them and does not count.

## Checks

| Command | Exit |
|---|---|
| `npm run typecheck` | 0 |
| `npm test -- tests/sim/map-landscapes.test.mjs` | 0 |
| `npm test -- tests/sim/rule-faults-reference.test.mjs` | 0 |
| `npm test -- tests/balance/progression.test.mjs` | 0 |
| `npm test -- tests/sim/order-data.test.mjs` | 0 |
| `npm test -- tests/balance/progression-archetype.test.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1, then 0 (below) |
| `npm run --silent balance -- progression --jobs 8 --saved .runs/pomiary/saved --out .runs/executor-14/quick.md`, through the queue | 0; every `Can be solved` and `Harder than the opener` is `yes`, 37 maps checked, none failed |
| `npx eslint` and `npx prettier --check` on the two code files | 0, 0 |
| `node --test --test-concurrency=2 "tests/sim/*.test.mjs" "tests/view/*.test.mjs"`, through the queue | 1: 6970 pass, 36 fail |

- The first foundation check failed because the longer list took paragraph 1 of D-466 to 308 words, over the limit of 300. I put its last sentence, on the catalog and the end-of-run window, into a paragraph of its own; no word of it changed.
- The 36 failures lie only in files the *Goal* announces: `data`, `content-identifiers`, `former-names`, `map-run-tiles` (Slice 16); `scene-landscape`, `scene-frost-contrast`, `scene-look`, `drawings-list` (Slice 15); `catalog-lines`, `map-catalog`, `map-lines`, `maps-screen`, `region-strips`, `strip-lines` (Slice 17). I did not run them on the base, since the plan announces each.
- `tests/view/end-window-lines.test.mjs`, announced as failing, passes, so Slice 17 has no failure to repair there.
- Not run: `tests/quality`, `tests/invariants`, `tests/browser` and the rest of `tests/balance`, which are no check of this slice, and the full gate, which this computer does not run.
- No command ran longer than 15 minutes; the longest, the tests of the simulation and the view, took 6 min 17 s.
- No test was written: the slice adds data, programs and words of decisions. What holds the new rows comes in Slices 15 to 17.

## Own-work check

- **Requirement most likely missed:** a rung asks for the same things as its map and changes only numbers (D-464), with the craftsman measuring it and the material kept out.
- **Check:** a script compared each composed rung with its opener in the built data.
- **Result:** `slopePass2` differs in the temperature alone, the other three in the count alone, beside the name, time, weather, texts and opener. All four keep the opener's `keepsOut`, `measuredBy`, streak, resources and attackers.

## Walk

The change alters what a player sees: four more maps with their texts. The plan leaves the walk of their texts of To do, item 2, and of their look to Slice 15, so none was made here. Until then each rung shows its opener's landscape.

## Foundation entries

None is a new entry and none changes its meaning.

- **D-466** (Foundation entries, row 7): the list of the maps of Las holds „Las — polana II” and „Las — wilczy trop II”, each right after its map. PL: Lista map Lasu obejmuje dwa nowe szczeble, każdy zaraz za swoją mapą.
- **D-427, D-438, D-448, D-468, D-982**, *Verification* only: each stops naming as unchecked what a test now holds by its line `decision:`, and loses the examples of those parts. PL: Pole „Verification” nie nazywa już niesprawdzonym tego, co trzyma test.
  - D-468 now reads `none`, since each of its sentences has such a line.
  - D-438 also loses its example of Las — jar, whose rules tests hold.

## Choices

- **Counts as an argument:** the programs of the ropes, hatchets and knives became `ropesCamp`, `hatchetsCamp` and `knivesCamp`, called with 8 and 9, 4 and 5, 5 and 6. Rejected: three copied programs, which could drift apart. The base programs are the same: the measurement took their saved results and gave the same rows.
- **No program for `slopePass2`:** its map's program solves 109 of 500. Rejected: a program for the cold; the cost if wrong is a rung that measures harder than it is.
- **Time and weather:** free pairs of each kind, with heavy snow for the pass at −10 °C. Slice 15 may change them with the layouts at no cost to the measurement.

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-427, D-468 and D-982: the *Goal* has them changed, the *Read* does not name them.
- D-425, the limit on a file's size: the limit on a file leaves `tests/` out.
- `tests/balance/progression-archetype.test.mjs`, whole, and the `decision:` lines of the other tests, to see what is held.
- `tests/sim/map-landscapes.test.mjs` and part of `tests/sim/order-data.test.mjs`, for the rules of a rung's row.

## Other places that state what changed

Searched, line breaks included: the counts of maps and programs, the four names of the maps and their identifiers. All places below lie outside my *Change* and are only named:

- `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md`: lines 136, 346, 641, 676 (47 programs, 29 maps), and the list of maps at line 42 lacks the orders and their rungs. The data now hold 37 maps and 55 programs.
- `tests/view/map-lines.test.mjs:81`: „all 33 maps of the data”.
- The lists of maps in the tests announced as failing, for Slices 15 to 17.
- `tests/balance/craftwork.test.mjs:278-319` seems to check that a craftsman's thing stays for him on the meeting map, but has no `decision:` line for that sentence of D-982, so D-982 still names it unchecked. A line there would close it.

Repeated code: the three pairs of programs were merged as above; no other repeat was added.

## Working copies

`.runs/executor-14/` held scripts, logs and results of measurements; removed. The result of the final measurement is kept as `reports/executor-14-quick.md`. No worktree was made.

## Unread material

- `tests/sim/reference-programs.mjs`, a file I changed: read lines 1-240 and 1500-1580, and the part added for the orders through its commit; not read whole.
- `foundations/part_map.md`, `foundations/glossary.md`: only the ranges named.

## Searches not found or unclear

- The number of quick measurements of every map already counted from Slice 9 is not in the handoff.
