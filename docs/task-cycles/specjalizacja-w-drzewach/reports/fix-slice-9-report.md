# Report of the fix of the review's findings, slice 9

**Status:** done. The three blocking findings are fixed; the selection test stays red only for the five files of earlier slices, as the handoff expects.

**Commit:** `262253f9` test: :white_check_mark: format the take-back tests, register them for mutation, and cover other branches and character 2 (on top of `8f75600f`). The worktree is clean.

**Files changed:** `tests/sim/take-back.test.mjs` (formatted, three cases added), `stryker.config.json` (one line added).

## Each finding

- **I-1 (formatting):** ran `npx prettier --write tests/sim/take-back.test.mjs`. Now `npx prettier --check` passes on the new test and on the other files I changed, and `test_prettier_source_format` passes.
- **I-2 (mutation registration):** added `"tests/sim/take-back.test.mjs"` to `tap.testFiles` in `stryker.config.json`, in sorted order before `team.test.mjs`. The selection test now names only the five files of earlier slices (`cheaper-spells`, `counter`, `deeper-branches`, `tiers`, `weakening`). I did not list them, as the handoff says.
- **I-3 (survivors):** added three cases to `tests/sim/take-back.test.mjs`:
  - "a take-back of one branch keeps the other branch of its tree bought": keenEye and patrol of one tree, the take-back of keenEye keeps patrol's rank and returns one point.
  - "a take-back names its character": character 2 holds the rank and is taken back, character 1 is unchanged.
  - "a take-back refuses an unknown character even where a rank is bought, and changes nothing": asserted on a state with a rank bought.

  I checked the two real gaps by hand: I applied each mutant to `skills.ts`, ran the take-back test, and restored the file from git. `const ranks: typeof skill.ranks = {};` (in place of the copy) fails 1 test; the `find` predicate replaced by `() => true` fails 2 tests. The file is restored (`git status` shows no change to `skills.ts`). I did not rerun StrykerJS over the whole file, so the other four survivors the reviewer named were not re-measured.

## Checks

Each command from the worktree root.

- `npm test -- tests/sim/take-back.test.mjs`: exit 0, 9 pass, 0 fail.
- `npm test -- tests/quality/test_quality_invariants.py`: exit 0, 8 tests OK (includes `test_prettier_source_format`).
- `npm test -- tests/quality/test_mutation_test_selection.py`: exit 1, as expected. The only missing items are `tests/sim/deeper-branches.test.mjs`, `tests/sim/tiers.test.mjs`, `tests/sim/cheaper-spells.test.mjs`, `tests/sim/weakening.test.mjs` and `tests/sim/counter.test.mjs`. `take-back.test.mjs` is no longer missing.
- `npx prettier --check tests/sim/take-back.test.mjs src/browser/sim/skills.ts src/browser/view/judging-cache.ts tests/view/judging-cache.test.mjs tests/view/judging-cache-gear.test.mjs tests/view/judging-cache-record.test.mjs`: exit 0.
- Mutant `const ranks: typeof skill.ranks = {};` with `npm test -- tests/sim/take-back.test.mjs`: exit 1, 1 fail (killed).
- Mutant `() => true` in the `find` predicate with the same command: exit 1, 2 fail (killed).
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 3 errors, the same three as in the earlier report (`character-screen.test.mjs:415` D-287, `knowledge-screen.test.mjs:410` D-416, `maps-screen.test.mjs:1446` D-287). None of my new lines is among them.

Not run: the full gate `npm test` with no file.

## Defects left uncorrected

- `tests/view/character-screen.test.mjs:415`, `tests/view/knowledge-screen.test.mjs:410`, `tests/view/maps-screen.test.mjs:1446`: decision quotes that stand in no binding sentence (D-287, D-416). Not in my *Change*; I did not touch them.
- `tests/quality/test_mutation_test_selection.py`: fails until the five earlier-slice files are listed in `stryker.config.json` (see above). Owned by another slice, as the handoff says.
- Four StrykerJS survivors the reviewer judged not worth pinning (`events: []` turned into a non-empty list): left as they are, as the finding says.

## Unread material

- `.runs/task-cycles/specjalizacja-w-drzewach/reports/slice-9-findings.md`: read whole.
- `.runs/task-cycles/specjalizacja-w-drzewach/reports/fix-slice-9-handoff.md`: read whole.
- The files of the slice's original *Read* that I did not read in the first run remain unread (the coding guidelines, the invariants, the glossary and the part map, and parts of D-289, D-310 and D-441). Listed in full in `executor-9-report.md`, *Unread material*. The fix did not read them either.

## Searches not found or unclear

- Whether the two new cases' names fit the table in `guidelines/testing.md`: the table names the take-back cases of `judging-cache-gear.test.mjs` only, and I added no new row for `tests/sim/take-back.test.mjs`. The table is about the judging-cache boundary, so I left it; not verified against the guideline's own rules.
- The five earlier-slice files missing from `stryker.config.json`: the handoff says they are another slice's; I did not check the plan for which slice lists them.
