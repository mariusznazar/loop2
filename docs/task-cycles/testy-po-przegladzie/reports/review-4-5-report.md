PASS 7ba758240

# Review of slices 4 and 5 (5b2b60ff1..7ba758240)

No blocking finding. 4 Minor.

The worktree's HEAD is 3d9982952 (slice 12 on top of the range, as the executor's report says). I reviewed the range given and ran the checks on a worktree of 7ba758240.

## Critical

none

## Important

none

## Minor

1. **The new guard throws on an import where `argv[1]` is no file.** `scripts/build.mjs`, `scripts/kitchen-sink.mjs`, `scripts/local-start.mjs`, `scripts/test-node-file.mjs` (the `if` with `realpathSync(process.argv[1])` at the end of each). `node --input-type=module -e "await import('./scripts/build.mjs')" not-a-file` ends with 1 and `ENOENT` for all four; `static-files.mjs` and `measure-passwords.mjs` end with 0. `node-script-rules` says an import ends with 0 and writes nothing. Its test imports with no later argument, so it does not see this. No caller in the repository imports that way, which keeps it Minor. A comparison that tolerates a missing path (`existsSync` first) closes it. The same probe shows that `node --preserve-symlinks-main <link>/scripts/build.mjs --bad` ends with 0 and no output (the silent no-op comes back under that flag only). Evidence: `reports/review-4-5-probe.sh`, output below.
2. **The guideline does not say which guard a new command takes.** `guidelines/coding-node-script.md`, "Strażnik a dowiązanie symboliczne". The section says that the plain comparison does nothing and ends with 0 through a link, and names four scripts that avoid it. The exemplar `scripts/measure-passwords.mjs`, which new files copy (D-537), still has the plain comparison. An author who follows the frame gets the defect the section describes, and no test catches it: the linked case checks only `GUARDED_LATER`.
3. **A test comment and name tell history.** `tests/invariants/test_node_script_rules.py`: "The commands that did their work at any import before they got the guard of a direct run." and `GUARDED_LATER`. `guidelines/coding.md`, "Comments": a comment does not tell the history of changes, tests included. What the list holds now is the commands whose guard compares the real path.
4. **The tables still mark the five fixed files `do not copy`.** `guidelines/coding-node-script.md` (rows of `build.mjs`, `kitchen-sink.mjs`, `local-start.mjs`, `test-node-file.mjs`), `guidelines/coding-python-script.md` (`audit_dependencies.py`). Both rules of each kind now hold for them, and the paragraph that tied the status to the breaks is removed, so a reader has no reason for the status. WAY-199 reads it as "fails a current project rule". Either audit the files and set `copy`, or say why they stay. The executor names this and did not audit.

## Checked and found sound

- Task point 11: an import of each script does nothing and an unknown argument is refused (both invariant tests pass with the expected-failure marks gone). `test-node-file.mjs` takes one path of any file; `memory-limit-child.mjs` still works through it.
- Callers: `package.json` (`--check`, `--build-only`, `--stop`), `Dockerfile` (`npm run typecheck`, `npm run build`), `scripts/test.py`, `tests/quality/gate_fixture.py`, `tests/browser/local-game.mjs` and the direct `main()` call of `test_audit_dependencies.py` pass only what the scripts accept.
- Trust boundaries: crafted arguments to `test-node-file.mjs` (empty, `.`, `-x`, a directory, `--test-only`), a repeated or extra flag of `build.mjs`, `kitchen-sink.mjs` and `local-start.mjs`, and an empty argument of `audit_dependencies.py` all end with 2. The serving code of the kitchen-sink page (127.0.0.1, its output directory) and the body of the local start are moved, not changed, so D-76 asks for no new refusal test. No irreversible operation.
- Changed invariant tests: `tests/invariants/test_node_script_rules.py` (mark removed, linked case added) and `tests/invariants/test_python_script_rules.py` (mark removed). The linked case fails when the `realpathSync` comparison of `build.mjs` is put back to the plain one (`0 != 2`).
- Concern 1 of the executor (real-path comparison, past the exemplar's frame): justified. Without it `npm run build` through a junction passes and builds nothing.
- No reserved choice, no new dependency, no decision or invariant altered.

## Declined to judge

- The other commands of `scripts/` (the exemplar among them) keep the plain guard and do nothing, with code 0, when started through a link: they had it before this range and point 11 does not name them.
- `test_local_start_access.py`, case `test_a_number_another_program_holds_keeps_no_directory_of_an_ended_start`, failed once in my run with "no address printed" (limit 60 s) and passed alone. The limit and the case are not changed by this range.

## Checks

On a worktree of 7ba758240 with `npm ci` and `.the-way` at bc3ad67e.

| Check | Exit | Note |
|---|---|---|
| `python -B -m unittest test_node_script_rules test_python_script_rules` (in `tests/invariants`) | 0 | 5 tests, 86 s |
| the linked case with the plain comparison in `build.mjs` | 1 | fails as it should; file restored |
| `bash probe.sh <dir>` | - | results in Minor 1 and in the trust boundaries line |
| `eslint --max-warnings 0 scripts/*.mjs`; `prettier --check scripts/*.mjs` | 0 / 0 | |
| Ruff check and format check on the three Python files | 0 / 0 | |
| `npm run typecheck` | 0 | |
| queue: `npm test -- tests/quality/test_audit_dependencies.py` | 0 | 2 tests |
| queue: `npm test -- tests/quality/test_test_gate.py` | 0 | 16 tests |
| queue: `npm test -- tests/invariants/test_application_build_kitchen_sink.py` | 0 | 3 tests; runs `--build-only` |
| queue: `npm test -- tests/invariants/test_application_build_output.py` | 0 | 9 tests; runs the build |
| queue: `npm test -- tests/view/memory-limit.test.mjs` | 0 | 37 pass |
| queue: `npm test -- tests/invariants/test_local_start_access.py` | 1 | 26 of 27 pass, 689 s; log in `reports/review-4-5-local-start-first-run.log` |
| queue: the failed case alone | 0 | 45.6 s |
| `npm run local`, `curl -k` of its address, `npm run local:stop` | 0 | 200; "Local starts stopped: 1" |
| `foundation_check.py` | 1 | 2 errors (D-433 quotation, no test citing `account-email-via-outsider`), the ones the executor reports as standing on the base and repaired by slice 12 |

About the one failure: the captured output ends at `node scripts/build.mjs`, which prints nothing on success, so the log cannot tell a build still running from a later silence. The other 26 starts, the same case alone and my own `npm run local` work, and the executor's two runs passed (439 s and 597 s). I read it as load on a shared computer, which I did not prove. If it shows again, `tests/flaky-tests.md` (D-432) is where it goes.

Not run: the full gate (CI's). `node scripts/kitchen-sink.mjs` serving the page (it opens a browser; the serving code is only moved, and the executor's report gives a 200). Linux, where the linked case uses a symbolic link and CI is the first run. No check ran longer than 15 minutes.

Probe output:

```
--- import with a later argument that is no file
build 1 ENOENT: no such file or directory
kitchen-sink 1 ENOENT: no such file or directory
local-start 1 ENOENT: no such file or directory
test-node-file 1 ENOENT: no such file or directory
static-files 0
measure-passwords 0
--- crafted arguments
test-node-file [] 2
test-node-file [.] 2
test-node-file [-x] 2
test-node-file [scripts] 2
test-node-file [--test-only] 2
build repeated 2
kitchen-sink extra 2
local-start repeated 2
audit empty 2
--- link
linked 2
linked, --preserve-symlinks-main 0 []
junction removed 0
```

## Reaches beyond the dispatch

- `.the-way/foundations/decisions.md`, WAY-199 whole: what `do not copy` means (Minor 4).
- `Dockerfile`, `README.md` (matching lines), `package.json`: callers of the scripts.
- `scripts/test.py` (lines 340-370), `tests/quality/gate_fixture.py` (lines 75-115), `tests/quality/test_audit_dependencies.py`, `tests/view/memory-limit.test.mjs` (lines 1-60), `tests/invariants/script_rules_support.py`, `tests/invariants/test_local_start_access.py` (the start and the failed case), `tests/flaky-tests.md` (search).

## Working copies

All under `.runs/review-4-5/`: a worktree `head` of 7ba758240 (removed with `git worktree remove --force`, then `prune`), a probe directory with one junction (removed by the probe itself), scripts and logs. The whole directory is removed; no remainder. The probe and the log of the failed run are kept in `reports/`.

## Unread material

- `.runs/task-cycles/testy-po-przegladzie/reports/executor-3-report.md` and the task: read whole. Nothing else of the dispatch left unread.

## Searches not found or unclear

- none
