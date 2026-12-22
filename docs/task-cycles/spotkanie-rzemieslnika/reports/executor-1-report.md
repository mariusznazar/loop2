# Report: executor of slice 1 — two kinds of script get their exemplar, file and test

**Status:** done with concerns

## Commits and files

- `f711cfbb` docs: :memo: give the scripts of scripts/ their two kinds of code, node-script and python-script, ... (base 102c5ba2; not pushed)

| File | + | - |
|---|---|---|
| foundations/part_map.md | 3 | 0 |
| guidelines/coding-node-script.md (new) | 96 | 0 |
| guidelines/coding-python-script.md (new) | 75 | 0 |
| guidelines/coding.md | 5 | 1 |
| guidelines/testing.md | 3 | 0 |
| tests/invariants/script_rules_support.py (new) | 107 | 0 |
| tests/invariants/test_node_script_rules.py (new) | 102 | 0 |
| tests/invariants/test_python_script_rules.py (new) | 98 | 0 |

No file of `scripts/` changed. The join script is not listed (slice 2).

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/invariants/test_node_script_rules.py` | 0 | 2 tests, OK (expected failures=1), about 27 s |
| `npm test -- tests/invariants/test_python_script_rules.py` | 0 | 2 tests, OK (expected failures=1), about 24 s |
| `npm test -- tests/invariants/test_cross_part_imports.py` | 0 | 10 tests |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 tests, lint and format of the new Python files, about 87 s (added by me) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors; two "listed" lines on `content-identifiers` and `understanding-order` (sentences changed by the change, their test files not) — from the foundation commits, to be named in the request |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings (added by me) |
| `git ls-files -z -- ':!.the-way' \| xargs -0 rg -U "Osobne\s+wzorce\s+budowania"` | 123 | prints nothing (the new sentence starts "Osobne wzorce HTML i CSS") |

Not run: full gate and `progression` (the human's limits).

### Invariant tests seen failing

With the line `@unittest.expectedFailure` removed for the run and put back after:

- `npm test -- tests/invariants/test_node_script_rules.py` → exit 1; the rule case lists breaks of `build.mjs`, `kitchen-sink.mjs` (import and run), `local-start.mjs` (import only: exit 1, output, `.runs/local-start/...` made in the copy), `test-node-file.mjs` (import and run). With the marking → exit 0.
- `npm test -- tests/invariants/test_python_script_rules.py` → exit 1; the rule case lists only `audit_dependencies.py`, run. With the marking → exit 0.

A probe running the same check per file showed 0 breaks for `measure-passwords.mjs`, `restore-trial.mjs`, `static-files.mjs`, `test.py`, `docker_gate.py` — the statuses of the tables match the check.

In those unmarked runs, and in the first marked runs (exit 1 both, `failures=1, expected failures=1`), the control case failed too: my expectation for the made-up `speaks` script was wrong (a command that prints at import and then refuses with code 2 keeps the refusal rule), corrected to `{"import"}`; the next run of both files ended 0.

## Own-work check

Requirement most likely unmet: the test stops every process it starts and leaves nothing behind, although a script that breaks the rules may hang or start something. Check: after the runs, `Get-CimInstance Win32_Process` filtered by `loop2-script-rules`, and the count of `%TEMP%\loop2-script-rules-*` directories: 0 processes, 0 directories. Hanging made-up scripts are part of the control case (limit 10 s there, 60 s for the real scripts). A second requirement, that importing the compliant files starts and writes nothing: read their top levels (only declarations; `test.py` imports `docker_gate`), then confirmed by the probe above.

## Walk

The slice alters no behaviour a user sees in the running product: guidelines, tests and the part map only.

## Concerns

1. The invariants say "a copy ... that holds no `node_modules`". `build.mjs`, `kitchen-sink.mjs` and `local-start.mjs` therefore fail the import already at their static or first imports (`esbuild`, `dist/server/log-line.js`). Whoever later fixes them must move such imports into functions (`await import`), not only put the work behind the guard. `guidelines/coding-node-script.md` says so.
2. `audit_dependencies.py` fails in the copy because the copy is no git repository (exit 1 at `git merge-base`), so no audit and no network call happens in the test. It breaks the rule either way; a fix must refuse before calling git.
3. The task's point 10 names "opis celu i wzór wywołania na początku pliku" as the rest of the exemplar. `scripts/test.py` has the purpose in its docstring but no call form, so `coding-python-script.md` states the purpose only.

## Adaptations and choices

- A third test file, `tests/invariants/script_rules_support.py`, outside the plan's *Change*: the two tests would otherwise repeat the copy, the snapshot, the process handling and the judging. It is listed in `build-tools` and in the testing guidelines beside the two tests (the plan's row 39 names two files). Rejected: two copies (repeated code); adding it to `loop2_invariant_support.py` (part `test-helpers`, outside the *Change*). Cost if wrong: a move of one file.
- Each test file has a second, unmarked control case on made-up scripts. An expected failure also swallows an error of the check itself (it did show a wrong expectation here). The rule set stays one test method. Rejected: the marked method alone. Cost: about 20 s per file.
- Command or module is a literal set `MODULES` in each test (`static-files.mjs`; `docker_gate.py`); the kind file says a new module goes there. Rejected: reading the guidelines table from the test. Cost if wrong: a new module reported as a command until added.
- The direct run gets the same 60 s limit as the import (the sentence gives it to the import only).
- The kind files mark command or module in a fourth column, "Polecenie czy moduł".
- The refusal example of `restore-trial.mjs` is named by its function, `parseArguments` (the message stands at lines 88-95 now, the task says 87-93).
- The kind file of node-script lists the code repeated on purpose (direct-run guard, `UsageError`, the argument loop, the print of the usage), as the template asks.

## Reaches beyond the dispatch

- `guidelines/coding-balance-instrument.md` — the shape of an existing kind file.
- `tests/quality/test_function_and_file_size.py`, the heads of `test_cross_part_imports.py` and `test_local_start_access.py` — test conventions.
- `.the-way/elements/invariants/template.md` — the citation line and the expected-failure marking.
- `.the-way/elements/part-map/skill/write.md` — named by the part-map skill.
- `scripts/local-start.mjs` (lines 1-30 and 440-520) and the import lines of all scripts — what the test will run and what the copy needs.

## Working copies

`.runs/executor-1/` (probe script, edit script, run logs, backups of the two test files): removed.

## Other places that state what changed

- Searched: `osobne\s+wzorce`, `punkt\w*\s+uruchomienia`, `deferr…exemplar`, `no exemplar`, `odkłada`. Changed: `guidelines/coding.md`, section "Odłożone rodzaje kodu". Left as true: `guidelines/coding-balance-instrument.md:170-172` (D-28 still defers entry points outside `scripts/`, which `balance/cli.mjs` is). Hits in `foundations/decisions.md` are D-28 already updated and *Rejected* text.
- Code taken over: the shared part of the two new tests stands once, in `script_rules_support.py`; process start and kill, and the file list, come from `loop2_invariant_support.py`.

**Unread material:** `.the-way/elements/part-map/skill/decide_entry.md` and `.the-way/elements/common/way_of_working.md`, which the part-map skill names (the change only adds three files to the *Files* of an existing part), and `.the-way/product-guidelines/coding/SKILL.md`, which the project skill `the-way-maintain-coding-guidelines` names (the files follow `template.md`, "Writing the files"). Everything the plan's *Read* lists was read.

**Searches not found or unclear:** none
