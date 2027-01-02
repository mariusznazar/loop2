# Slice 21 report — files whose names hold #, ? or %

**Status:** done

**Branch and commit:** `task/nieaktualne-opisy-fundamentu`, base `6d7f9a52e`; one commit `f74856a26`
("fix: :bug: copy static files whose names hold #, ? or % whole, as paths and not addresses").

## Cause

`copyStaticFiles` in `scripts/static-files.mjs` built the path of each stylesheet, font and icon with
`new URL(\`…/${name}\`, root)` and the target with `new URL(name, out)`. An address ends at `#`, starts a
query at `?` and decodes `%xx`, so a name holding one of them pointed at another path (or none) and the
copy failed with ENOENT. `scripts/kitchen-sink.mjs` calls `copyStaticFiles`, so it had the same fault
without any change of its own. The fix is in the shared function only.

## Files changed

| File | Added | Removed |
|---|---|---|
| `scripts/static-files.mjs` | 15 | 15 |
| `tests/invariants/test_application_build_output.py` | 49 | 5 |
| `tests/invariants/test_application_build_kitchen_sink.py` | 47 | 1 |
| `tests/invariants/test_application_build_drawings.py` | 0 | 1 |

`scripts/static-files.mjs` now joins the names as paths with `fileURLToPath` and `join`, the way
`copySpriteFiles` already does; its Prettier layout was fixed before the commit (two lines rewrapped).

## What was changed in the plan's list, and what was not

- `scripts/static-files.mjs`: changed (the fault).
- `scripts/kitchen-sink.mjs`: not changed. Its only copies are fixed names, and the names it copies with
  `copyStaticFiles` are fixed by the change above.
- `scripts/drawings.mjs`: not changed. `checkPicturesOfData` already refuses `#?%` in a data address, and
  the variant path takes a part only from `scripts/drawing-variants.mjs` (`readFiles`: the part must be a
  data part, and the label matches `^[A-Za-z0-9-]+$`), so no variant name with those marks reaches
  `new URL(address, out)` in `copyPage`. Nothing in the script needed the tests to change it.
- `tests/invariants/test_application_build_drawings.py`: no new test added. The file already had
  `test_a_picture_under_a_name_no_address_can_ask_for_stops_the_command` (line 218), which lists
  `loop2-probe#.png` and `loop2-probe%41.png` and asserts the refusal naming them. It passes on the base
  (16 of 16 tests). Adding a second one would repeat it. The plan's premise that no test names it is
  therefore not accurate for `#` and `%`; `?` is not placed on Windows (see below).
- The bad-description test (`test_a_bad_description_of_a_variant_stops_the_command_by_its_name`) lost its
  `decision: D-600` line. D-600 speaks of what the page shows, not of how a variant's description is read.
  I did not cite D-601 instead: it speaks of where variants wait and when they go, not of the description.
  No decision line is left there, so the test names no decision. Choice: the decision line could have
  been moved to D-601; that was rejected for the reason above.

## New tests

- `test_application_build_output.py::test_static_files_with_a_hash_percent_or_question_mark_in_the_name_come_whole`
  (invariant `application-build-output`): writes a stylesheet in `src/browser/`, a font in `assets/fonts/`
  and an icon in `assets/icons/`, each named `invariant<mark>probe-41<ext>` for each of `#`, `%`, `?`, runs
  `npm run build` and compares each copy under `dist/public/` with its source byte for byte. On Windows the
  name with `?` cannot be created, so it is not placed; the comment above the test says so. The test fails
  if none can be placed.
- `test_application_build_kitchen_sink.py::test_static_files_with_a_hash_percent_or_question_mark_in_the_name_come_whole`:
  the same for `npm run kitchen-sink -- --build-only` under `dist/kitchen-sink/`.

Docstring of `test_application_build_output.py`: a bullet for the new test, and the long "Does NOT cover"
lines rewrapped. Docstring of `test_application_build_kitchen_sink.py`: a bullet for its new test.

## Checks, each with command and exit code

Red runs (new tests against the base script):

- `LOOP2_INVARIANT_PROCESSES=2 npm test -- tests/invariants/test_application_build_output.py` against the
  base `static-files.mjs` (run before any edit of that script): **exit 1**, 1 failure in `test_static_files_with_a_hash_percent_or_question_mark_in_the_name_come_whole`,
  `npm run build` exit 1 with `ENOENT … copyfile '…\src\browser\invariant' -> '…\dist\public\invariant'`,
  i.e. the cut at `#`. Log: `reports/slice-21-red-output-build.log`.
- `LOOP2_INVARIANT_PROCESSES=2 npm test -- tests/invariants/test_application_build_kitchen_sink.py` with the
  base `static-files.mjs` restored temporarily: **exit 1**, 1 failure of 4, the same ENOENT cut at `#`
  into `dist\kitchen-sink\invariant`. Log: `reports/slice-21-red-kitchen-sink.log`. The base version was
  then replaced by the fixed one, checked with `cmp`.

Green runs after the fix:

- `npm test -- tests/invariants/test_application_build_output.py`: exit 0, 10 of 10 (first green, then re-run
  after the Prettier change and the docstring edit, exit 0 again).
- `npm test -- tests/invariants/test_application_build_kitchen_sink.py`: exit 0, 4 of 4 (first and re-run).
- `npm test -- tests/invariants/test_application_build_drawings.py`: exit 0, 16 of 16 (on the base before the
  change, and after the change, where the only change in the file is the removed decision line).
- `npm test -- tests/png-check.test.mjs`: exit 0, 8 of 8 pass.
- `npm test -- tests/quality/test_quality_invariants.py`, through `python the shared heavy-run queue script --`:
  exit 0, 8 of 8. Log: `reports/slice-21-quality.log`.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors". Log: `reports/slice-21-foundation.log`.
- `.runs/quality-venv/Scripts/ruff.exe format --check --config ruff.toml tests/invariants/`: 45 already formatted,
  after one `ruff format` of my two edited files. `ruff check` on the three test files: all checks passed.
- `node_modules/.bin/prettier --check scripts/static-files.mjs`: failed once (two lines), then
  `--write` and check again, passes. `node_modules/.bin/eslint scripts/static-files.mjs`: exit 0.

Nothing that I ran took longer than 15 minutes. No measurement was left to the orchestrator.

Not run: the full gate (the handoff and the method forbid it). No CI result is available for this slice.

## Own-work check (section 3)

- Requirement most likely unmet: a name holding `#`, `%` or `?` copied as the wrong file or none, in any of
  the three folders, from either build. Check: the two new tests, each comparing the copy with its source byte
  for byte. Result: the red runs fail as shown above; the green runs pass.
- Mutation in my head: an empty `copyFile` target or a wrong folder for fonts or icons would fail the
  byte comparison; a target with the name cut would fail `isfile`. Not mutated on disk beyond the red run.
- Trust boundary: `scripts/drawings.mjs` is a trust boundary (D-600 on `drawings-server-access`); I did not
  change that file, and the drawings invariant file passes unchanged in its remaining tests.

## Working copies

- No worktree, clone or script copy was made. The copies of `scripts/static-files.mjs` I kept in my scratch
  directory were removed with it (`.runs/slice-21/` under this worktree, removed with `rm -rf` by its full
  path). The logs the report needs are in this `reports/` folder.
- The test runs use the copies the test harness makes itself (`TreeCopy`); those are the products' own
  tools and are not mine to remove.

## Other places that state what changed

- Search: the words `copyStaticFiles`, `#?%`, `D-600` with a variant description, and the names of the three
  test files, over the repository files git lists (`git ls-files` under the worktree).
- Found and changed: `tests/invariants/test_application_build_drawings.py`, the decision line on the bad
  description (in my Change).
- Found and left: `scripts/kitchen-sink.mjs` and `scripts/drawings.mjs` mention the static copies only in
  comments that stay true (`kitchen-sink`'s header, `copyPage` comment), nothing to change.
- Repeats of code: none merged; `copyStaticFiles` and `copySpriteFiles` each keep their own loops, as
  before. `copySpriteFiles` already joined names, so the two now match.

## Searches not found or unclear

- The plan says no test names the refused `#`/`%` picture in `test_application_build_drawings.py`; the file
  already has one (line 218), and it passes on the base. Recorded above; no second one added.
- The plan's `?` case cannot be placed on this Windows machine; the two new tests place 6 of 9 names here.
  The `?` names are placed on a system that allows them; I did not have one to run on.

## Unread material

- `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-node-script.md`: read whole.
- `foundations/decisions.md` D-600 (6197-6214) and D-45 (5586-5599): read as the handoff gives.
- Reached beyond the dispatch: `foundations/decisions.md` D-601 (6216-6230, read for the variant decision),
  `scripts/drawing-variants.mjs` (lines 1-150 read, the rest not read; `readFiles` read in full),
  `scripts/build.mjs` (parts of it), `tests/invariants/loop2_invariant_support.py` (`TreeCopy`, `files_under`,
  `run`), `ruff.toml` (head only). Reason: to check whether a variant name with a mark can reach `copyPage`,
  and to know how the test harness copies files.
- `tests/view/*` and `tests/png-check` source: not read (not in my change; `png-check.test.mjs` run only).

## Defects left uncorrected

- none observed in my area.

## Choices made

- Joined names with `fileURLToPath` and `join` in `copyStaticFiles`, rather than encoding the names as
  addresses (`encodeURIComponent` would have needed the same care at each use) or changing `kitchen-sink.mjs`
  to copy the files itself (that would copy the same logic twice, against the rule on repeats). Cost if
  wrong: none seen; the copies are the same bytes by the tests.
- Did not add a second drawings test for `#`/`%` (see above); cost if wrong: a duplicate test.
- Removed the decision line rather than moving it to D-601 (see above); cost if wrong: a reader may look
  for the decision behind the description refusal and find none.
