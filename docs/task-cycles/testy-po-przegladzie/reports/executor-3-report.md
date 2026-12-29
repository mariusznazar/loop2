# Report: executor-3 (slices 3, 4, 5, 12)

**Status:** done with concerns

Commits on `task/testy-po-przegladzie`, not pushed: 5b2b60ff1 (slice 3), 00335f67d (slice 4), 7ba758240 (slice 5), 3d9982952 (slice 12).

Concerns:

1. Slice 4 goes one step past the frame of the exemplar. The guard of the other scripts, `import.meta.url === pathToFileURL(process.argv[1] ?? "").href`, does nothing and ends with 0 when the script is started through a link (a Windows junction too). The four scripts ran there before, so with that guard `npm run build` through such a path would pass and build nothing. The four compare the real path. The other commands of `scripts/` keep the old guard.
2. The foundation check failed with 2 errors after slices 3, 4 and 5 (the D-433 quotation, no test citing `account-email-via-outsider`). Both stand on the base 3b68e917b and slice 12 repairs them; after slice 12 it reports 0 errors.

## Slice 3

- **Base:** 3b68e917b. **Head:** 5b2b60ff1.
- **Files (added/removed):** `eslint.config.mjs` 4/1 · `guidelines/coding.md` 2/2 · `tests/quality/test_function_and_file_size.py` 25/0 · `tests/quality/test_source_tool_scope.py` 9/3.
- `foundations/decisions.md` and `foundations/invariants.md` of the slice's *Change* needed no edit: D-29, D-425 and eslint-source-rules already named the five directories on the base.

Checks (test commands as `npm test -- <file>` through the queue, except the foundation check):

| Command | Exit | Note |
|---|---|---|
| `tests/quality/test_source_tool_scope.py`, before the configuration change | 1 | the 22 scene-art files receive no rule |
| `tests/quality/test_function_and_file_size.py`, before the configuration change | 1 | the two scene-art plants are not reported |
| `tests/quality/test_source_tool_scope.py` | 0 | 4 tests |
| `tests/quality/test_function_and_file_size.py` | 0 | 2 tests |
| the same with `max-lines-per-function` off for `.claude/skills/loop2-scene-art/**` in `eslint-size-rules.mjs` | 1 | control case fails; file restored |
| `tests/agent_workflow/test_loop2_scene_art_skill.py` | 0 | 7 tests |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | the 2 errors of concern 2 |
| the same in a worktree of 3b68e917b | 1 | the same 2 errors |

The `*.mjs` files of the two scene-art copies compare byte-identical; ESLint reported nothing in them.

## Slice 4

- **Base:** 5b2b60ff1. **Head:** 00335f67d.
- **Files:** `scripts/build.mjs` 103/74 · `scripts/kitchen-sink.mjs` 84/55 (mostly indentation) · `scripts/local-start.mjs` 26/18 · `scripts/test-node-file.mjs` 49/13 · `tests/invariants/test_node_script_rules.py` 29/4 · `guidelines/coding-node-script.md` 6/6.
- `foundations/invariants.md`: node-script-rules already read *Violated* `no`.
- **Changed invariant test:** `tests/invariants/test_node_script_rules.py` lost its expected-failure mark and gained `test_a_command_run_through_a_linked_directory_still_runs` (the four scripts, started through a junction with an unknown argument, end with 2 and a `usage:` line).

Checks:

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/invariants/test_node_script_rules.py`, mark removed, scripts unchanged | 1 | breaks of build, kitchen-sink, local-start, test-node-file |
| the same with the linked case added and the old guard | 1 | 4 subtests fail, `0 != 2` |
| the same, final | 0 | 3 tests |
| `npm run build` | 0 | |
| `npm run typecheck` | 0 | |
| `npm test -- tests/view/memory-limit.test.mjs` | 0 | |
| `npm run local` in the background, `curl` of its address (200), `npm run local:stop` | 0 | 1 start stopped |
| `npm run kitchen-sink -- --build-only` | 0 | |
| `node scripts/kitchen-sink.mjs` with only Node's directory on PATH, `curl` (200), stopped by kill | - | address gone after the stop, no browser |
| queue, one command each: `test_local_start_access.py` (27, 439 s), `test_application_build_kitchen_sink.py` (3), `test_application_build_output.py` (9), `test_cross_part_imports.py` (11), `test_test_gate.py` (16), `test_quality_invariants.py` (8) | 0 each | final scripts |
| queue: `tests/invariants/test_sprite_file_content.py` (6), added by me | 0 | it runs the sprite refusal of the build, which moved into a function |
| ESLint and Prettier on `scripts/*.mjs` | 0 | |
| `foundation_check.py` | 1 | the 2 errors of concern 2 |

`test_local_start_access.py` had also passed once (27 tests, 597 s) before the guard was changed. I then stopped that first queued batch and ran it all again.

## Slice 5

- **Base:** 00335f67d. **Head:** 7ba758240.
- **Files:** `scripts/audit_dependencies.py` 7/3 · `tests/invariants/test_python_script_rules.py` 2/4 · `guidelines/coding-python-script.md` 0/4.
- `foundations/invariants.md`: python-script-rules already read *Violated* `no`.
- **Changed invariant test:** `test_python_script_rules.py` lost its expected-failure mark.

Checks:

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/invariants/test_python_script_rules.py`, mark removed, script unchanged | 1 | `audit_dependencies.py, run: ended with 1, not 2` |
| the same, final | 0 | 2 tests |
| `npm test -- tests/quality/test_audit_dependencies.py` | 0 | 2 tests |
| `python -B scripts/audit_dependencies.py` / with `x` | 0 / 2 | |
| Ruff check and format on the two files | 0 | |
| queue: `test_quality_invariants.py` | 0 | the run listed under slice 4; it started after the last edit of slice 5, so it covers both |
| `foundation_check.py` | 1 | the 2 errors of concern 2 (run before the slice 5 edits; next run is slice 12's) |

## Slice 12

- **Base:** 7ba758240. **Head:** 3d9982952.
- **Files:** `tests/invariants/test_loop2_host_sharing.py` 1/0 · `tests/quality/test_quality_invariants.py` 1/1.
- The entries of rows 8-11 already stood in the foundation on the base, so only the citation and the quotation remained. The assertions already held both values; none was added.

Checks:

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/invariants/test_loop2_host_sharing.py` with `LOOP2_SMTP_HOST` changed in `compose.yaml` | 1 | `test_production_account_configuration_is_fixed` fails; file restored |
| the same, final | 0 | 18 tests |
| queue: `npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 tests |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

Not run: the full gate (`npm test` with no file), which is CI's. No check command ran longer than 15 minutes.

## Own-work check

Requirement most likely unmet: "every call that works today works unchanged" (slice 4). Check: a script with the guard of the exemplar, started by its real path and through a junction. It printed `ran`, then `skipped`, so the requirement was unmet. Fixed by the real-path comparison and held by the new test case. To repeat: a file whose whole body prints `ran` under that guard and `skipped` otherwise, in a directory `real`; `fs.symlinkSync(real, link, "junction")`; `node link/s.mjs`.

## Walk

The change alters what commands in a terminal do (slices 4 and 5); slices 3 and 12 alter no behaviour a user of the game sees. Checked on Windows 11, Git Bash.

| Case | By what | Verdict |
|---|---|---|
| `npm run build`, `npm run typecheck` work as before | commands | pass |
| `npm test -- <Node test file>` works, also for the memory-limit child | command | pass |
| `npm run local` serves the game and `local:stop` ends it | commands, `curl -k` | pass |
| the kitchen-sink page is built and served on 127.0.0.1 | commands, `curl` | pass |
| a mistyped argument of each of the five scripts is refused with 2 | commands | pass |
| `test-node-file.mjs` with no argument or a missing file is refused with 2 | commands | pass |
| side observation | - | nothing further |

What I did not check: the kitchen-sink page opening a browser (that code is unchanged); Linux, where the linked case uses a symbolic link and CI is the first run. No requirement is left to a later slice.

## Choices

- Real-path guard in the four scripts, with a comment at each. Rejected: the exemplar's guard unchanged (a silent no-op through a link). Cost if wrong: four guards differ from the other commands.
- `test-node-file.mjs` refuses, with 2, a count other than one and a path that is no file. Before, a missing file ended with 1. Rejected: refusing only arguments that start with `-`. Cost if wrong: a different exit code for a call that failed anyway.
- `build.mjs` and `kitchen-sink.mjs` also refuse a repeated flag, which was ignored before; packages are imported inside the function that does the work.
- `audit_dependencies.py`: `main(arguments=())`, so the existing call `main()` in its test still works. The refusal gives the count, not the value.
- I rewrote the section on symbolic links in `guidelines/coding-node-script.md`, which said this had not been checked. Rejected: leaving it, since it is now checked and four files depend on it.

## Problems observed

- `guidelines/coding-node-script.md` and `coding-python-script.md` still give `build.mjs`, `kitchen-sink.mjs`, `local-start.mjs`, `test-node-file.mjs` and `audit_dependencies.py` the status `do not copy`. The rule these two kinds test no longer breaks in them; I did not audit them against the rest of the guidelines, so I changed no status.
- `.runs/heavy/heavy.py` takes any first word it does not know as the command: my `--status` waited in line and then ended with a traceback. It ran nothing.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md` and `walkthrough.md`: the method sends to them.
- `.the-way/foundations/decisions.md`, WAY-199: what the status `do not copy` means.
- `guidelines/coding-node-script.md`, `coding-python-script.md`: files of the *Change*.
- `scripts/cook-sprites.mjs`, `scripts/static-files.mjs` (beginnings): the frame and the imports of a neighbour. `compose.yaml`: broken for a moment to see the invariant test fail.
- `.runs/heavy/heavy.py` (beginning): the queue's state.

## Working copies

All in `.runs/executor-3/`: a worktree `base` of 3b68e917b (with `.the-way`), a probe directory with one junction, edit scripts, backups and logs. The junction was removed first, then the worktree (`git worktree remove --force`, `prune`), then the directory. No remainder.

**Other places that state what changed:**

- Searched `trzech katalog` / `three directories` across line breaks: changed `guidelines/coding.md` and the docstring of `test_source_tool_scope.py`; `README.md:46` speaks of other directories.
- Searched `oczekiwana porażka` / `expected failure`: removed the two guideline paragraphs and the two docstring sentences; `guidelines/coding.md:303` speaks of the rule of size and stays.
- Searched the names of the four Node scripts for callers (`package.json`, `scripts/test.py`, tests): every call passes only arguments the scripts accept; nothing else to change.
- Named only, not in the task's list of entries (F-29): lists of parts without `balance-tools` in shellcheck-source-rules and shfmt-source-format (`foundations/invariants.md:435`, `:465`) and in several *Scope* lines of `foundations/decisions.md` (for example lines 531, 953, 1061). I did not judge whether any of them should name it.
- Repeats from code taken over: the frame of a command (`UsageError`, `readArguments`, the closing block) now stands in two more shapes, `build.mjs` and `kitchen-sink.mjs` with an optional flag; the guideline lists this frame as repeated on purpose.

**Unread material:**

- D-268, D-30, D-433, D-74, D-89: only the matching lines (scope and part lists).
- D-76, focused-test-execution, preview-server-access, local-start-access, application-build-kitchen-sink, dependency-audit-refusal, function-and-file-size beyond its sentence block: D-76 and the five invariants not read.
- `tests/view/memory-limit.test.mjs`: lines 1-60. `tests/quality/test_audit_dependencies.py`: lines 1-60. `scripts/test.py`: the lines around its call of `test-node-file.mjs` and search hits.

**Searches not found or unclear:**

- none
