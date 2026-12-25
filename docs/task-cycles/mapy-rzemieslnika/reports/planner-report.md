# Planner report — mapy-rzemieslnika

Status: done with concerns

Plan: `.runs/task-cycles/mapy-rzemieslnika/plan.md`, 9 foundation entries and 18 slices. Sizes: `plan-size.md`, every slice fits (largest 137 702 tokens, at most 10 files). No open design choice and no reserved choice was found. No slice has a risk.

## Slices

| Slice | Goal | Class |
|---|---|---|
| 1 | Points 12 and 13: two comments, and the test of the opener's practice | same |
| 2 | A data file only the maps' file loads stays out of the fingerprint | strongest |
| 3 | Refusals move out of `balance/progression.mjs`, no change of behaviour | cheaper |
| 4 | Field `measuredBy` of a map; sweep, trace, loop, check-map play it, campaign refuses | same |
| 5 | Archetype beside each reference program; the craftsman's own things and one stone | same |
| 6 | `progression` measures by archetype; the mage's results the same to the digit | strongest |
| 7 | Four base order maps with their own layouts, and a walk of their look | strongest |
| 8 | The craftsman's program for Zbocze, measured, with the steps of point 6 | strongest |
| 9 | Programs of the four orders and tuning of the base maps | strongest |
| 10 | Simulation tests hold the base maps; the mage does not solve an order | same |
| 11 | Screen tests hold the base maps | same |
| 12 | Scene tests hold the base maps, frost colours measured | same |
| 13 | The orders played in the browser, computer and phone (point 4) | same |
| 14 | Rungs tuned, kept only where they pass; D-466 names them | strongest |
| 15 | Layouts of the kept rungs, scene tests, walk | strongest |
| 16 | Simulation tests hold the rungs | same |
| 17 | Screen tests hold the rungs | same |
| 18 | Final measurement, figures for the request, both copies of the balance skill | same |

Slices 14 to 17 are the rungs. They fall away whole without rework: nothing before them holds a rung. Then Slice 18 depends on Slices 9 and 13 alone.

## Choices

They stand in the plan under *Choices*. The ones that weigh most: the order maps' data in a file of their own; the fingerprint slice that this needs; the craftsman measures beside the mage a map that opens his map or that has his program; tests' lists change after tuning; a rung keeps its opener's layout until it passed.

## Concerns for the orchestrator

1. **Guidelines read by ranges.** `testing.md` is read without most of *Trust boundaries* and the styleguide by the sections of the screens touched. Both whole with `coding.md` come to about 187 000 tokens, over the limit of a slice. Accepted plans of earlier cycles do the same.
2. **The walk is split.** The rule says a slice whose change the product shows walks it at once. Slice 7 walks the look and the texts; the play of the orders waits for final numbers, in Slice 13.
3. **Long red stretch.** 14 test files fail from Slice 7: 4 pass again in Slice 10, 7 in Slice 11, 3 in Slice 12. For the rungs 15 files fail from Slice 14 and pass again in Slices 15 to 17. Each is named with its slice.
4. **Slice 9 may loop long.** It holds four programs and four maps' numbers. Where its agent runs out, split it by map in the order of the data; each earlier order gives practice and stock to the next.
5. **Slice 6** has 10 files, the limit. Existing tests that need new imports or shapes there would pass it; then its test work goes to a slice of its own.
6. **Layouts and temperature.** If Slice 9 moves a temperature above 7 °C, a map with snow needs another weather.
7. Choices 1 to 3 of the day's advisor are not confirmed by the author; Foundation entries, row 8 (D-427) rests on choice 3 alone.
8. The new decision number 982 was free on the base; check it against main when the entry is written.

## Checks I ran

- Probe: a worktree of the base with all eight maps added on their openers' layouts. Build and type check pass. `tests/sim`, `tests/view` and the root tests on stills: 7004 tests, 39 fail, in 15 files, all lists, counts, looks and layouts. `tests/balance`: 298 pass, 0 fail. The lists of failing files in Slices 7 and 14 come from it. The probe had no `measuredBy`, and its maps shared layouts, so `scene-landscape` failed there and need not in Slice 7.
- `progression-c33cc25a.txt` now exists and equals `progression-0af24ea2.txt` but for the two fingerprints, so the margins of the reconciliation hold for the base.
- `slice_size.py`: exit 0.
- Not run: `npm test` as a whole, `tests/quality`, `tests/invariants`, any measurement, any browser.

## Material reached for beyond the handoff

- `docs/task-cycles/ubrania-na-postaci/plan.md` at commit `0f5e39e4`: the form of an accepted plan and how it reads the long guidelines.
- `.the-way/task-cycle/slice_size.py` and `handoff_rows_check.py`: how fields and entry numbers are read.
- Invariants of the simulation, the instrument and the scene by identifier, D-77, D-351, D-405, D-418, D-425, D-437, D-483, D-541, D-542, D-549, `scripts/test.py`: ranges, sizes and how one test runs.

## Unread material

- `guidelines/testing.md`: table of trust boundaries, and the rules after it only by headings.
- `guidelines/styleguide-browser-view.md`: headings and two passages. `guidelines/coding-browser-module.md` and `coding-simulation-module.md`: headings. `guidelines/coding.md`: in part.
- Skills `loop2-play` and `loop2-scene-art`: sections only; `loop2-balance`: most sections, not all.
- Decisions of the handoff: read whole D-136, D-314, D-425, D-427, D-449, D-464, D-466, D-468, D-542, D-621, D-622, D-981; the others through the quotations of the task and the search, and named in the slices by range.
- Most invariants named in slices: by heading and range; `craftsman-first-maps` whole.
- `tests/sim/reference-programs.mjs`, `balance/campaign.mjs`, `balance/lines.mjs`, `balance/threads.mjs`, and the larger test files: in part.

## Searches not found or unclear

- Whether the header's labels are cut on „Zbocze — przełęcz” at 360 and 390 px cannot be read from the code. Slice 13 names `src/browser/run-screen.css` as the place of a mend; if the fault stands elsewhere, the slice reports it.

## Working copies

- `.runs/planner/wt`, a worktree of the base for the probe, and beside it in `.runs/planner/` the scripts, the source of the plan and the outputs of the tests. All removed.
