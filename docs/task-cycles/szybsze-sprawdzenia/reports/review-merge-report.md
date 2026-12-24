PASS 558f8f1f899ad9353f1adec73e463c3a9f5de473

# Last check: the wording fix 298505b6 and the merge of origin/main 558f8f1f

## Critical

None.

## Important

None.

## Minor

None.

## The wording fix, 298505b6

All three Minor findings are fixed.

- Both copies of `loop2-balance/SKILL.md`, section "Timing": the text gives 22 % less processor time and the same time on the clock for this pair, and says that the pair does not show what the cut gives on the clock.
- `foundations/decisions.md`, D-94, *Rejected*: the way nobody weighed is gone; the field says "for the limit of the initial test run, unknown."
- `foundations/decisions.md`, D-94, *Rationale*: "at 2 processes" is dropped.

## The merge, 558f8f1f (parents 298505b6 and 7f8cd661, base b6d9a9f5)

- **The change survives whole.** In each of the six files the lines added and removed by this change against the base are the same as those of the merge against main. The merge has no conflict marker and no hand-made resolution (the combined diff is empty). The two copies of the balance skill are identical.
- **Decisions.** D-951, D-94, D-83, D-406, D-390, D-562 and D-77 read the same before and after the merge. Main's changes of `decisions.md` concern the scene and its pictures.
- **"Timing".** Still 29 maps, `forestLair` still the 21st. Main added to the maps' data only the kind of place, layout, time and weather, and moved types to `map-defs.ts`; no number of a map changed. The files of the simulation that measure a map run changed only in their imports, as read for `run.ts`, `solving.ts`, `world.ts`, `body.ts`, `trip.ts`, `game.ts`, `saved-game.ts` and `program-check.ts`. `tests/sim/reference-programs.mjs` and `balance/` are untouched. So nothing main brought changes what was measured.
- **`stryker.config.json`.** The limit of 60 minutes stands; main adds one listed file, `tests/sim/map-landscapes.test.mjs`. The 13 minutes in D-94 are given as one measurement and were taken without that file.
- **`guidelines/testing.md` and `README.md`.** Main changed only the lines on the still pictures of the scene; no sentence about the gate.
- **The gate.** Main did not touch `scripts/test.py`. The one invariant file it changed, `tests/invariants/test_application_build_output.py`, builds in a fresh copy of its own, so running it beside other files stays safe.

## Declined to judge

- Main's own changes of the scene, its pictures and its tests: outside this check, reviewed in their own requests.

## Checks

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| `git diff --check` of the merge against main | clean |

Unverified: no test ran on the merged commit, as the dispatch says. The one command has to pass on it before the merge into main; this PASS does not stand for that run.

- **Reaches beyond the dispatch:** `src/browser/sim/` and `tests/invariants/` in main's diff (whether the measured times and the parallel run still hold); `reports/review-return-report.md`, named by the dispatch.
- **Working copies:** none made.
- **Unread material:** main's diff of `foundations/decisions.md` was read to its first 150 lines; the rest was searched for words of the gate, the measurements and mutation testing, and the seven entries above were compared whole. Long lines of `README.md` and `guidelines/testing.md` were read cut to 1500 characters.
- **Searches not found or unclear:** none
