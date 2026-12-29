# Report: return step

**Status:** done with concerns

**Range:** base 5b53584cd, head 933e406cf (one commit, `guidelines/testing.md` only, 1 line). Not pushed. No foundation file written by this step.

## Return step

- Foundation compared with code: the entries the change changes (D-29, D-30, D-74, D-89, D-268, D-413, D-422, D-425, D-429, D-433, D-483; eslint-source-rules, ruff-source-rules, ruff-source-format, document-test-memory-limit, account-email-via-outsider, node-script-rules, python-script-rules); those the task names and those the search found (D-77, D-81, D-94, D-323, D-390, D-405, D-406, D-445, D-450, D-482, D-509, D-528, D-537, D-538, D-950, D-951, the save-reading decisions by their *Verification*, D-289, D-122, D-175, D-541, D-306; gate-parts, gate-docker-start-waits-once, function-and-file-size, balance-instrument-threads, balance-instrument-file-writes); the part map of build-tools, balance-tools and agent-workflow (the change adds no code file). No foundation entry stopped matching. One guideline did not match: `guidelines/testing.md` left `tests/view/game-icon.test.mjs`, which the later merge of `main` brought and which reads the view's source files, among the unit tests; added to *Files* of the integration test recipe (933e406cf).
- Decisions written or changed: by the cycle before this step: D-29, D-30, D-74, D-89, D-268, D-413, D-422, D-425, D-429, D-433, D-483. No new decision (D-1050 unused): the choices found that bind after the merge (the guard of a new command, the recipe of a test file) stand in guidelines, and the weighing of the gate's parts in the comment over `PARTS` in `scripts/test.py`.
- Invariants written or changed: by the cycle before this step: eslint-source-rules (task point 10), ruff-source-rules, ruff-source-format, document-test-memory-limit (point 15), account-email-via-outsider (point 14), node-script-rules, python-script-rules (point 11). None by this step.
- Environment facts: none. Two Node.js behaviours are relied on (a main script is loaded by its real path, behind the guard of four commands; `--import` with `syncBuiltinESMExports`, in `tests/balance/threads.test.mjs`), but no decision's *Based on* and no invariant's *Rests on* needs either, and a fact stands only while one names it (WAY-73); the second also only concerns how a test runs.
- Glossary terms: none.
- Part-map changes: none.
- Projected entries written whole or in part: none.
- Rows of *Settlements to record* written:
  - row 1: D-29
  - row 2: D-425
  - row 3: D-483
  - row 4: D-413 (in *Rationale* and *Rejected*, as point 12 of the task asks; the row's column says "sentence of D-413", and no binding sentence of D-413 changed)
  - row 5: D-422

## Parts and their checks

- D-29, ESLint reaches the five agent-workflow directories: invariant eslint-source-rules.
- D-425, the limit on a function and on a file reaches them: invariant function-and-file-size (the planted long function in `tests/quality/test_function_and_file_size.py` covers the function limit per directory).
- D-30, `balance-tools` under the Python rules: invariant ruff-source-rules.
- D-433, `balance-tools` under the formatting: invariant ruff-source-format.
- D-483, default is the smallest of three numbers, 8 among them, at least one: test of `tests/balance/threads.test.mjs` on `threadPlan`.
- D-483, the default is taken from the computer: test in the same file that runs `progression` as a process. `check-map` without `--jobs` is not run by a test; it takes the number through the same function, `withThreadPlan` in `balance/cli.mjs`.
- D-483, `--jobs` above the default number sets exactly that: tests on `threadPlan` with 15 and 25.
- D-483, a mode counts on as many threads as its line names; free memory read at the start: unchecked, named in *Verification*.
- D-422, the reason clause of the sentence ("the call is checked the same way on Linux and on Windows, the cut cannot be seen on Windows"): unchecked; its *Verification* names no invariant and no test, so an agent compares the whole decision.
- D-268, D-74, D-89: only *Scope* changed, no binding sentence.
- eslint-source-rules, altered sentence: `tests/quality/test_source_tool_scope.py`. account-email-via-outsider, now `test`: `test_production_account_configuration_is_fixed`. node-script-rules and python-script-rules, *Violated* `no`: their tests in `tests/invariants/`.

## Concern, not changed

D-77 still says "only the full gate suffices before a request" (complies: "the full gate run before a request"), while D-413 now says a full run on Windows is not required, and `README.md` reads the run on GitHub, which exists only once the request is open, as that full run. The change removed from D-413 the clause that said the GitHub check does not replace the run before a request. The task and its rows do not carry a change of D-77, and rewording its sentence would change the meaning of an approved decision (WAY-30), so it is left. A human may want D-77 settled; left as it is, an agent reading D-77 alone runs a local full gate before a request.

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (before the commit, with the edit) | 0, `0 errors` |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |

No test run: the change is one line of a guideline.

## Other places that state what changed

Searched: `foundations/*.md` for the names and words the code adds or alters (`scene-art`, the five scripts, `realpath`, `existsSync`, the gate's shares, the thread cap, `--jobs`, `START_COMMAND_LIMIT`, `expected failure`, `balance-tools`); the *Verification* of the decisions above for a part now held by a new test; the test files the merge 2522ec93d brought, against the two recipes; `guidelines/*.md` and `README.md` for the thread number. Found: the one line of `guidelines/testing.md` above.

## Reaches beyond the dispatch

- `.the-way/task-cycle/record_template.md` (section "Return step") and `task-cycle/skill/request_template.md` (passage on that section): the handoff asks for what the record's section asks.
- `.the-way/elements/environment-facts/` (template and skill files): to judge whether a fact is due.
- `a note in the author's private notes`: the hook of this computer required it before the commit.
- Parts of reports of the executors, the fix and the reviews.

## Working copies

None made; `.runs/return/` was not used.

**Unread material:** `.the-way/task-cycle/change/SKILL.md` (not needed: no code changed and the commit was one line of a guideline). The executors' reports were read by their sections on choices and other places, not whole. Of `guidelines/testing.md` the two recipes were read in the part the correction concerns.

**Searches not found or unclear:** none
