# Report — planner

Status: done with concerns

- Plan: `.runs/task-cycles/krotszy-pomiar-map/plan.md`, 7 slices.
- Size report: `.runs/task-cycles/krotszy-pomiar-map/plan-size.md`; every slice fits.
- No open design choice, no reserved choice and no blocked move was found.

## Concerns

1. **The digest meets a test of an invariant.** `tests/invariants/test_balance_instrument_repeatability.py`
   flags every import of `node:crypto` in `balance/` (`FORBIDDEN_STRINGS`), so the digest of the spec cannot be
   made with it as the test stands. The invariant's sentence forbids the clock and draws, not a digest. The
   plan lets the test pass one form alone, an import of the one name `createHash` (Slice 2, *Choices*). It
   loosens a check, so it should be shown in the request. The other way, a digest written by hand and
   checked against `node:crypto` in a test, needs no change of that test.
2. **Sizes near the limit.** `guidelines/testing.md` alone counts about 76 000 of the 150 000 tokens, so it
   decides the cuts. Slice 1 stands at about 146 000. The sizes of Slices 3, 4 and 5 leave out the files that
   earlier slices make (`balance/fingerprint.mjs`, `balance/lines.mjs`, and also `balance/progression-text.mjs`
   and `balance/program-needs.mjs`), since the script cannot read a file that does not exist; they have about
   16 000 to 24 000 tokens to spare. Run the script again before the dispatch of each of them, with those
   paths put in backticks.
3. **One departure from the spec's table of units:** `renderProgression` stays in `balance/progression.mjs`
   and only the parts it puts together move, since moving it needs new imports in five test files, more than one
   agent can read in one slice. The behaviour is that of the spec.
4. **D-477 is written in Slice 7 and not in the foundation step.** The agent of the foundation step has to be
   told to leave out the entry numbered 4 of the plan's table.
5. **Long measurements.** Slice 6 makes five measurements over all maps and Slice 7 four, one at a time through the shared
   queue. The only times found are the task's 55 min 44 s on 4 threads and
   `<main checkout>/.runs/pomiary/progression-galezie-f50e8bf1-czas.txt`, 1955 s on the clock and
   15 287 s of processor time on 8 threads, both of the instrument as it is today. The processor time depends
   on the number of threads and the load, so the 60 % needs one `--jobs` for both.

## Guidelines

- Missing or uncertain: "Zegar i losowość" of `guidelines/coding-balance-instrument.md` does not say that its
  test flags `node:crypto` for a digest too. "Importy przyrządu" there says nothing of a package such as esbuild;
  `tests/invariants/test_cross_part_imports.py` counts a package as no file of any part, so the plan reads it as allowed.
- The styleguide's order of work does not apply: no user interface changes.

## Reaches beyond the handoff

- `foundations/decisions.md`: D-465, named by the spec. I located the ranges of D-351 and D-252 without reading them.
- `foundations/invariants.md`: `function-and-file-size`, `cross-part-imports`, which the slices reach.
- `foundations/glossary.md` (overlay, headings), `foundations/environment_facts.md` (`node-worker-threads`,
  headings; no fact on esbuild stands there).
- `tests/invariants/test_balance_instrument_file_writes.py`, `test_balance_instrument_repeatability.py` and
  `balance_source_scan.py`: what the new files of `balance/` must not name.
- `.the-way/task-cycle/skill/planning.md` and `foundation_step.md`: how a handoff and the foundation step
  use the plan; `.the-way/task-cycle/slice_size.py`; `.the-way/product-guidelines/reading.md`, its first 60
  lines; `.the-way/elements/decisions/skill/SKILL.md`, its first 60 lines.
- `scripts/build.mjs`, `scripts/test.py`, `package.json`, `tests/quality/eslint-size-rules.mjs`,
  `tests/quality/test_function_and_file_size.py`, in parts: the commands of the checks.
- `.claude/skills/loop2-balance/SKILL.md` whole and `guidelines/coding-simulation-module.md`, its first 60 lines.
- Main checkout: `.runs/heavy/heavy.py` and `.runs/pomiary/measure.py`, their first 60 lines, and the file of
  times named above.

## Checks

- `python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/krotszy-pomiar-map/plan.md`: exit code 0.
- Not run: the commands in the *Checks* of the slices. The worktree has no `node_modules` and no `dist`, so
  Slice 1 begins with `npm ci` through the shared queue.
- Not tried: how esbuild tells which names a file imports from `data/maps.js`. The plan leaves the way to
  Slice 2 and asks that every doubt make the file count as code.

## Unread material

- `guidelines/coding-simulation-module.md`: read to line 60; the rest of its table and its rules were not read.
  The task changes only the passage at lines 14-18.
- Test files of `tests/balance/`: `best-share.test.mjs` and `threads.test.mjs` whole but for the ends of long lines; of the other files
  the names of the tests, the imports and single passages.

## Searches not found or unclear

- An environment fact on esbuild: not found; the plan has it written (Foundation entries, row 3).
- Any other: none.

## Open questions

none

## Working copies

I made no working copy. One helper script, `.runs/planner-edit.py`, stood directly under `.runs/` of the
worktree and not in `.runs/planner/`; it edited the plan and was removed.
