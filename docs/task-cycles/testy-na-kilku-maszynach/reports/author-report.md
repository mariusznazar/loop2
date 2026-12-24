# Author report — the split of the tests on GitHub (first request)

**Status:** done with concerns

**Commit:** 29aabef8f1758711f95a5a77127d58e0f637b48c

| File | + | - |
|---|---|---|
| .github/workflows/tests.yml | 31 | 6 |
| README.md | 2 | 2 |
| foundations/decisions.md | 27 | 10 |
| foundations/environment_facts.md | 18 | 0 |
| foundations/invariants.md | 10 | 0 |
| guidelines/testing.md | 17 | 4 |
| scripts/test.py | 138 | 20 |
| tests/quality/gate_fixture.py | 14 | 0 |
| tests/quality/test_ci_workflow.py | 88 | 30 |
| tests/quality/test_gate_parts.py (new) | 143 | 0 |

## What was made

`npm test -- --part <1|2|3|4>` runs one part of the gate. The workflow runs the four parts as the matrix job `part`; the job `tests` waits for them (`needs`, `if: always()`) and passes only on the result `success`. `npm test` without arguments runs the same stages as before.

| Part | Holds | Expected time from machine start |
|---|---|---|
| 1 | `tests/invariants` (38 files), no build | at most about 7 min, likely about 6: 65 s set-up + at most 351 s |
| 2 | build, a third of the Node files (145), `tests/quality` (14) | about 5 to 6 min: 65 + 10 + about 95 + at most 178 s |
| 3 | build, two thirds of the Node files (291) | about 4.5 min: 65 + 10 + about 190 s |
| 4 | build, `tests/browser` (3), `tests/deploy` (16), `tests/agent_workflow` (13) and any new directory, foundation check, instruction check | about 5.5 min: 65 + 10 + 38 + at most 201 + 19 + 2 s |

Basis: run 51464690089. Its Python times were taken with three directories sharing the processor, so they are upper bounds for a directory alone; how much shorter they get is a guess. The Node shares are estimated by number of files. Expected whole: about 6 to 7 min plus 10 to 20 s for `tests`, against 11 to 16 min.

`tests/invariants` is not divided here. It decides the whole time, and dividing it would save perhaps 1.5 min more, but it needs a runner of chosen files, which the pinned runner is not; that is *To do* 3. It fits in later as another way to run that one directory (`python_directory`) or as a share of its files in `Part`, without a change of the command or of the workflow.

## Where the comparison reads its numbers

- Files: each part prints first one line `test file: <path>` for each Node, browser and Python file it runs.
- Node and browser: the lines `ℹ tests <n>` and `ℹ skipped <n>`, one block for each of the two stages (parts 2 and 3: one; part 4: the browser block).
- Python: under `== <directory>`, `Ran <n> tests in` and `OK (skipped=<n>)`; the skipped tests are named above it. A part has no closing line `<n> tests in <n> directories`, which the full run has.
- The full run prints no file names, as before. Its files on the same commit are `git ls-files 'tests/*.test.mjs' 'test_*.py' '**/test_*.py'` (520).

## Checks

Run as `npm test -- <file>` unless named otherwise; exit code after each.

- tests/quality/test_gate_parts.py: 0 (5 tests, 29 s)
- tests/quality/test_ci_workflow.py: 0 (14 tests)
- tests/quality/test_test_gate.py: 0 · test_node_test_selection.py: 0 · test_docker_gate.py: 0 · test_function_and_file_size.py: 0 · test_source_tool_scope.py: 0 · test_quality_invariants.py: 0
- tests/invariants/test_python_script_rules.py: 0 (its known expected failure) · test_account_server_typecheck.py: 0
- `python -B .the-way/gate/run_tests.py tests/agent_workflow`: 0
- `python -B .the-way/elements/common/foundation_check.py`: 0 · `python -B .the-way/instruction-files/check_instructions.py`: 0, no warning

Seen failing. The code was written before the tests, so each break was made in the worktree and restored; each run ended with exit 1.

- `gate-parts` (test_gate_parts.py): a third of the Node files in no part; the rest part naming its directories in a list; the check of the instruction files dropped. The empty-part and no-result cases: their `return 1` made `return 0`.
- test_ci_workflow.py: part 4 out of the matrix; `always()` removed; the result compared with `!= failure`; `fail-fast: true`; `continue-on-error` on `tests`.

Not run: the full gate and a real part on the real tests (the handoff forbids a whole suite locally); the workflow on GitHub.

**Own-work check:** the requirement most likely unmet was that no file falls out of the parts or runs twice. On the real tree the selections of Node and Python files hold 517 files, 517 different, and the 3 browser files of part 4 make the 520 that git lists; the fixture test shows by running them that each runs once. The step of `tests` run in bash with `success`, `failure`, `cancelled`, `skipped` and an empty value gave 0, 1, 1, 1, 1.

**Walk:** none; the change alters no behaviour a user of the game sees.

## Concerns

1. GitHub's pages read say which words `needs.<job>.result` takes, but none says how a matrix job gives one word for all its parts. The change relies on `success` only where every part succeeded. This is from general knowledge, not verified: worth one trial run with a part that fails, and one canceled.
2. Part 1 may reach 7 min until *To do* 3 is made.
3. A part with test files in which every Node test is empty or skipped passes, as the full gate does; only a part with no test file fails, and a Python directory with no test. A focused run of one file is stricter.

## Foundation entries

| Entry | Mark | Meaning (en) | Znaczenie (pl) |
|---|---|---|---|
| D-950 (new) | row 1 | A request is tested on at most 4 machines, each with one part, and `tests` passes only where every part ran and passed. | Prośbę sprawdzają najwyżej 4 maszyny, każda swoją częścią, a `tests` przechodzi tylko, gdy każda część się wykonała i przeszła. |
| invariant gate-parts (new) | row 2 | Every test file and both checks belong to a part. | Każdy plik testów i oba sprawdzenia należą do którejś części. |
| D-77 (changed) | the cycle's | `npm test` also takes one part; an unknown or empty part fails. | `npm test` przyjmuje też jedną część; nieznana albo pusta oblewa. |
| D-405 (changed) | the cycle's | A part keeps the order of the stages; parts run at once only on separate machines. | Część zachowuje kolejność kroków; części idą naraz tylko na osobnych maszynach. |
| D-413 (changed) | the cycle's | The tests run on several Linux machines and `tests` gives the result; the rest stays. | Testy idą na kilku maszynach z Linuksem, a wynik daje `tests`; reszta zostaje. |
| github-actions-concurrent-jobs, github-actions-skipped-job-status, github-actions-always-condition (new facts) | the cycle's | At most 20 jobs at once on the plan Free; a skipped required job counts as passed; `always()` holds in a canceled run. | Najwyżej 20 zadań naraz w planie Free; pominięte wymagane zadanie liczy się jako zaliczone; `always()` działa też w anulowanym przebiegu. |

D-406 is unchanged: it speaks of the full gate. D-950 stands in the section "The gate, test tools and the local start". The limits page does not say that the 20 jobs are shared by the whole account, so the fact does not say it either.

Invariant tests changed in content: none. New one: tests/quality/test_gate_parts.py.

## Choices

- Parts carry numbers, not names: work moves between them by time, and a name such as `quality` would mislead. Cost: `PARTS` must be opened to see what a red part holds; its log lists the files.
- Node files are dealt in the order of their names, not by measured times, which would be a list to keep. The heaviest (`carried-fields`, `carried-save`, `saved-game`) are now all in part 3 and `check-map` and `threads` in part 2; a new file can shift this, and even then part 1 stays the longest by estimate.
- The directories of one part run one after another, by the runner's public command. Running them at once would copy the runner's code or lean on its internals; it would save about 19 s in part 4.
- A part demands that a directory's report end with OK, since the runner given one directory passes a test that ends the process with 0; the full run already demands it.
- A part finds its Python directories by git with the same rule as the pinned runner; these few lines repeat its `test_directories`, because the runner's command gives no list.
- No code was moved out first: `scripts/test.py` stays far below the size threshold.

## Other places that state what changed

Searched, whitespace-tolerant, over the tracked files without `.the-way`: D-77, D-405, D-406, D-413, `npm test`, job `tests`, one machine, Linux machine, full/whole gate, `pełny przebieg`, "run(s) the one command", tests.yml. Changed: README.md (the two paragraphs), guidelines/testing.md ("Test files in the gate", the workflow's row and the decisions of "Trust boundaries", "Where in code"), the comment of the workflow. Left, still true: AGENTS.md (the block of the-way), foundations/part_map.md, `loop2-play` and `loop2-balance`.

**Reaches beyond the handoff:** the-way's skill and template of environment facts, and the pages of GitHub's documentation, for the facts D-950 rests on; the log of run 51464690089, for the times of single tests; tests/quality/test_docker_gate.py and tests/invariants/loop2_invariant_support.py, to see what a part without a build changes.

**Working copies:** scripts, logs and copies of two files stood in `.runs/author/`; removed. `node_modules` and `.runs/quality-venv`, made by the product's own tools, stay.

**Unread material:** foundations/part_map.md, part build-tools: the end of its description and part of its file list. Entries linked from the named decisions were not opened, except the fact github-ubuntu-runner-docker.

**Searches not found or unclear:** GitHub's documentation on the result of a matrix job in `needs`, not found in the pages read (contexts, expressions, conditions; the page of workflow syntax was read only in part).
