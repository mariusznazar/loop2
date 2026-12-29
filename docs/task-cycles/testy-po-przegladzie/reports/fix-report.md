# Report: fix of the review's findings

**Status:** done with concerns. All six findings are fixed. The new times of the gate are computed, not measured. The full gate and `tests/quality` as a whole were not run.

**Base:** 2522ec93d. **Head:** 5b53584cd. Not pushed.

**Commits**
- f1fbf07df `fix: :bug: do nothing at an import beside an argument that names no file, and answer the other minor findings of the review`
- 5b53584cd `ci: :zap: weigh the four parts of the gate anew for today's test files`

**Files (added/removed):** `guidelines/coding-node-script.md` 17/8, `guidelines/coding-python-script.md` 1/1, `scripts/build.mjs` 2/2, `scripts/kitchen-sink.mjs` 2/2, `scripts/local-start.mjs` 1/1, `scripts/test-node-file.mjs` 2/2, `scripts/test.py` 5/5, `tests/balance/threads.test.mjs` 4/2, `tests/invariants/test_node_script_rules.py` 16/3, `tests/sim/archetypes.test.mjs` 0/2.

## Findings

1. **Fixed.** The four guards test `existsSync(process.argv[1] ?? "")` before `realpathSync`. New test `test_an_import_beside_an_argument_that_names_no_file_does_nothing` (invariant node-script-rules, a changed invariant test). Seen failing first: `npm test -- tests/invariants/test_node_script_rules.py` exit 1, four failures with ENOENT `lstat`, one per script. After the fix the same command exit 0 (4 tests, the linked-directory case among them).
2. **Fixed.** `guidelines/coding-node-script.md`, "Strażnik a dowiązanie symboliczne": a new command takes the guard of `scripts/build.mjs`, not the exemplar's, goes into the test's list, and the section says that the exemplar and the other commands compare `process.argv[1]` alone.
3. **Fixed.** `GUARDED_LATER` is `GUARDED_BY_REAL_PATH`, and its comment says what the listed commands have in common now.
4. **Fixed.** Audit of the five scripts against the two rules of their kind and the rules of `guidelines/coding.md`:
   - `build.mjs`, `local-start.mjs`, `test-node-file.mjs`, `audit_dependencies.py`: now `copy`. No break found. Where `build.mjs` prints only `error.message`, I read D-252 as allowing it (what a command that works on no player's value prints to whoever ran it keeps the error's text). `audit_dependencies.py` relies on Python's default print, which `### Recording a failure` accepts for a script run by hand or by the gate.
   - `kitchen-sink.mjs`: stays `do not copy`, and the guideline now says why: `openInBrowser` drops the error of a failed browser launch (`child.on("error", () => {})` and an empty `catch`), against `### Recording a failure`.
   - **One change beyond the five:** `drawings.mjs` holds the same `openInBrowser` and stood as `copy`; it is now `do not copy` with the same sentence, so that the table does not say two things. Rejected: leaving it and naming it only. Cost if wrong: two statuses and one paragraph to turn back. The reading "a failed launch is a failure" is mine; the code's comment says "A launch that fails is no error". If that comment is right, both are `copy` and the paragraph goes.
5. **Fixed.** Both lines (D-289, D-122) are removed: neither decision has a sentence these assertions check. The tests stay.
6. **Fixed.** `commandRun` takes a limit, 60 s by default; the `check-map` test gives 120 s. Here the test took 24.2 s.

## The split of the gate

**Found:** the longest part does come out clearly above the others.
- Measured, run 52573259825 (main with the icons, old 3-share split): parts 359, 625, 858, 295 s.
- The branch's 7-share split with today's 649 Node files and today's times: 499, 509, 457, **632 s** (10.5 min). Part 4 is longest, so I changed the split.

**New split:** `NODE_SHARES` 10. Part 1: shares 0, 4. Part 2: 1, 9. Part 3: 2, 3, 5, 8. Part 4: 6, 7. No test changed for speed.

| Part | Node files | Node test s | Node wall = model, 3 processes | Setup | Python and browser stages | Build | Job |
|---|---|---|---|---|---|---|---|
| 1 | 130 | 500 | 205 s | 80 | 238 | 3 | **526 s** |
| 2 | 129 | 650 | 258 s | 80 | 188 | 3 | **529 s** |
| 3 | 260 | 1174 | 437 s | 80 | 0 | 3 | **520 s** |
| 4 | 130 | 529 | 201 s | 80 | 248 | (in 248) | **529 s** |

Expected longest part: **529 s (8.8 min)**, against 632 s for the split it replaces.

**Arithmetic.** Node wall: the part's files in name order, each to the first of 3 processes free, each costing its test seconds plus 0.47 s. Test seconds per file are the mean of runs 52573259825 and 52570330065 (from the `✔ name (ms)` lines). The model against what was measured: 358 against 349 s and 756 against 762 s (first run), 311 against 305 and 688 against 688 (second). Fixed seconds are the mean of the two runs: invariants 269 and 207, `tests/quality` step minus Node 196 and 181, part 4 216 and 280; setup about 85 and 72.

**Limits**
- Runners differ. The same split against each run alone: 575, 555, 552, 514 s (slower run) and 473, 495, 488, 541 s. So expect about 8 to 9.5 minutes for the longest part.
- The times come from main's test files. This branch changes many of them and has not run on GitHub. One file, `tests/view/entry-warnings.test.mjs`, is in neither run and was given 1 s. The branch's own added invariant cases add a few seconds to part 1.
- New files move later files to other shares. With 10 empty files added at random places the longest part is 584 s median, 655 s at the 90th percentile, 678 s worst of 100 trials. The replaced split gives 606, 695, 726 (200 trials).
- A change of split is enough for now. All four parts average about 8.7 min, so getting clearly below that would need less test work or a fifth machine (D-950 allows 4).

**Choice:** 10 shares. Rejected: 9 (528 s, but 606 s median with added files), 7 with other owners (543 s).

## Checks

All through `npm test -- <file>` unless named; larger ones through `heavy.py`, `LOOP2_INVARIANT_PROCESSES=2`, at least 12 GB free before the runs.

| Check | Exit |
|---|---|
| `tests/invariants/test_node_script_rules.py` (first run, before the fix) | 1 |
| `tests/invariants/test_node_script_rules.py` (4) | 0 |
| `tests/sim/archetypes.test.mjs` (10) | 0 |
| `tests/balance/threads.test.mjs` (13) | 0 |
| `tests/invariants/test_application_build_kitchen_sink.py` | 0 |
| `tests/invariants/test_application_build_output.py` | 0 |
| `tests/invariants/test_local_start_access.py` (27, 474 s) | 0 |
| `tests/quality/test_gate_parts.py` (7) | 0 |
| `tests/quality/test_test_gate.py`, `test_node_test_selection.py`, `test_ci_workflow.py` | 0 |
| `tests/invariants/test_python_script_rules.py` | 0 |
| `foundation_check.py` (0 errors, after each piece) | 0 |
| `prettier --check`, `eslint` on the changed files of the first commit | 0 |
| `ruff check`, `ruff format --check` on the changed Python files | 0 |

Not run: the full gate (the handoff forbids it); the other files of `tests/quality`, size and formatter checks as a whole among them; `tests/invariants/test_browser_view_focus_outline.py` and `test_cross_part_imports.py`, which mention the changed scripts.

**Own-work check.** Requirement most likely not met: the guard must still run a command started through a link after `existsSync` was added. `test_a_command_run_through_a_linked_directory_still_runs` covers it for the four scripts and passed.

## Other places that state what changed

Searched: `do not copy` (statuses of the five and of `drawings.mjs` stand only in the two tables), `GUARDED_LATER`, the guard expression `realpathSync(process.argv[1])`, `NODE_SHARES`/`node_shares=(`, `--part` in `README.md`. Changed: the places in the two commits. Read and still true: `README.md` (line 103), the comment over `PARTS`.

Repeats: none added. The guard stands in each command on purpose ("Kod, który pliki rodzaju powtarzają celowo").

## Defects left uncorrected

- `scripts/measure-passwords.mjs` (the exemplar) and every command with its plain guard (`cook-sprites`, `craftsman-sprites`, `drawings`, `mage-sprites`, `restore-trial`, `scene-stills`): started through a link or junction, they do nothing and end with 0, an unknown argument included.
- `scripts/kitchen-sink.mjs` and `scripts/drawings.mjs`, `openInBrowser`: the launch error is dropped, and the function is repeated in both while the node-script guideline does not list it as repeated on purpose.
- `tests/sim/archetypes.test.mjs`: the D-27 line quotes "the product's own coloured drawing in pixels on a grid of 16 × 16" over a test that checks only the icon's name; the D-479 line quotes the growth of skills and "not of the mage" over a test that checks only the craftsman's list.

## Reaches, copies, other

- Reaches beyond the dispatch: D-425, D-45, D-175 and D-541 (parts, to judge findings 4 and 5); `.the-way/product-guidelines/coding/kinds.md` and `template.md` (meaning of the statuses); `scripts/static-files.mjs`, `scripts/drawings.mjs` (passages); `tests/quality/test_gate_parts.py`; `gh run list` and `gh run view` of runs 52573259825, 52570330065, 52553756422.
- Working copies: `.runs/fix/` (edit scripts, test logs, CI logs, model scripts); removed. Kept beside this report: `fix-times.py`, `fix-model.py`, `fix-search2.py`, `fix-table.py`, `fix-seconds.json` (the times per file of the two runs). `fix-table.py` runs from the worktree root and reproduces the table at the head; `fix-times.py` needs the CI logs downloaded again.
- **Unread material:** of D-289, D-122, D-537, D-538, D-950, D-951 and node-script-rules, D-289, D-122 and D-951 were read in part (the first lines or the sentences the tests quote); the rest whole.
- **Searches not found or unclear:** the handoff and finding 5 name "point 17.7", which no file I was given holds; I took the rule from the finding's own words.
