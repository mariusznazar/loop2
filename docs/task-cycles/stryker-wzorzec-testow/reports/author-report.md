# Author report — stryker-wzorzec-testow

**Status:** done

Commit: `265c3a33927e119b02dca8fe85acf1549e62da63` on `task/stryker-wzorzec-testow` (base `2fe597c4`), not pushed.

## Files changed (added / removed)

- `stryker.config.json` 1 / 205 — `tap.testFiles` is `["tests/sim/!(rules).test.mjs"]`; nothing else changed.
- `tests/quality/test_mutation_test_selection.py` 4 / 10 — asserts exactly that one pattern; case name, comment and docstring speak of the pattern; line `invariant: mutation-test-selection` kept.
- `foundations/decisions.md` 4 / 4 — D-94.
- `foundations/invariants.md` 2 / 2 — `mutation-test-selection`.
- `foundations/environment_facts.md` 6 / 0 — new `stryker-test-file-patterns`.
- `guidelines/testing.md` 7 / 4 — the two sentences.

## For the request description (task, To do 5)

- `Ran 203 tests` (line: `Initial test run succeeded. Ran 203 tests in 7 minutes and 24 seconds (net 401992 ms, overhead 42706 ms).`).
- `tests/sim/*.test.mjs` without `rules.test.mjs`: **203** (204 files with `rules.test.mjs`). The two numbers are equal.
- Time of the whole command: 07:26:46 to 07:34:17, about 7.5 minutes; it started at once in the queue.
- One dry run instead of the two runs of AIR-933. Reason (Questions to settle): the old test already guaranteed the list was complete, so the number "before" is known without a run; a second run costs time and gives the same evidence.

## Entries

| Entry | Mark | English | Polski |
|---|---|---|---|
| `stryker-test-file-patterns` (new) | row 1 | StrykerJS 10.0.0 with its TAP runner takes the entries of `tap.testFiles` as glob patterns and runs the files that match. | StrykerJS 10.0.0 z wtyczką TAP traktuje wpisy `tap.testFiles` jako wzorce plików i uruchamia pasujące pliki. |
| `mutation-test-selection` (changed) | as *Decisions in play* gives | The configuration selects the tests by the one pattern, which takes in every simulation test but `rules.test.mjs`; *Rests on* the new fact. | Konfiguracja wybiera testy jednym wzorcem, który obejmuje każdy test symulacji poza `rules.test.mjs`; opiera się na nowym fakcie. |
| D-94 (changed) | as *Decisions in play* gives | The configuration takes the files in with one pattern instead of listing them; accepted cost of a stray working file; the hand list is rejected. | Konfiguracja obejmuje pliki jednym wzorcem zamiast je wymieniać; przyjęty koszt roboczego pliku; ręczna lista odrzucona. |

D-94 also gained the new fact in *Based on*, as the handoff allows: the second binding sentence stands on it.

## Checks

- Invariant test seen failing first: `python -B tests/quality/test_mutation_test_selection.py` with the old list, exit 1 (assertion: list of files is not `['tests/sim/!(rules).test.mjs']`).
- Same command after the config change: exit 0, 1 test.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors (run before and after the commit).
- `ruff check` and `ruff format --check` on the changed Python file: exit 0 both. Ruff 0.17.1 (the pinned version) taken from the main checkout's `.runs/quality-venv of the main checkout`, run read-only with `--no-cache`.
- `npm ci` through the queue (`--free 10`): exit 0.
- Dry run through the queue: `node node_modules/@stryker-mutator/core/bin/stryker.js run --dryRunOnly --mutate "src/browser/sim/hex.ts:10-30"` under `timeout 3600`: exit 0. Log: `reports/author-dry-run.log`. It ran on the changed config before the commit.
- Not run: the full `npm test`, the rest of `tests/quality`, `check_instructions.py` (no instruction file changed). CI on the request is the gate.

## Own-work check

Requirement most likely to be missed: the pattern takes in exactly the simulation tests and leaves out only `rules.test.mjs` (a negation in a glob can drop more, such as `rules-extra.test.mjs`).

- Probe with the plugin's own `findTestyLookingFiles` (tap-runner 10.0.0, glob 13.0.6) on empty files `rules`, `rules-extra`, `rules.extra`, `map-rules`, `a.rules`, `rule` (`.test.mjs`): all found except `rules.test.mjs`.
- Same function on the real tree against the directory listing: 203 and 203, identical sets.
- The dry run: 203.

## Walk

The change alters no behaviour a user sees in the running product: it changes which files a development tool reads, one test and prose.

## Other places that state what changed

Searched over git-tracked files without `.the-way` and `docs/task-cycles`, multi-line: `lists every`, `listed test`, `list only Node`, `wymienia pliki`, `lista/listę plików`, `testFiles`, `stryker.config`, and Stryker or "mutacyjny" near list/wymien/dopis/wpis; also the foundation for `stryker|mutation|tap runner`.

- Changed: D-94 binding sentence and *Rationale*, `mutation-test-selection`, `guidelines/testing.md` (two sentences), the test.
- Left, named: `foundations/decisions.md:1178`, D-83 *Rationale* — "the mutation tests of the simulation (D-94) list only Node test files". D-83 does not change (task), and a *Rationale* stays as it is; what it argues (the tool sees no Python test) still holds.
- Left: `guidelines/testing.md` sentence "testy mutacyjne symulacji (D-94) widzą tylko pliki Node" and `foundations/part_map.md:97` — still true.
- Repeats of code taken over: none.

## Choices

- Test holds one equality and no longer checks that the directory has tests — the task says it no longer reads the directory. Rejected: keeping a non-empty check; cost if wrong: an emptied `tests/sim/` passes this test (the mutation run itself would show it).
- No `decision:` line in the test: the invariant derived from D-94 holds the sentence.
- The fact says glob patterns and does not name the `!(…)` syntax, which the row does not give. Cost if wrong: a later glob library that drops it would not contradict the fact.
- D-94 *Rejected* holds only the hand list, as *Decisions in play* gives; the Python-glob way concerns how the test checks, not D-94.

## Reach beyond the dispatch

- the-way element skills, templates and `way_of_working.md` for the three entries (foundation step).
- StrykerJS `tap-helper.ts`, `tap-test-runner.ts`, `docs/tap-runner.md` at commit `cb3bd8fe` (source of the fact).
- Installed `@stryker-mutator/tap-runner` (the probe); `ruff` of the main checkout; `.runs/heavy/heavy.py` (usage).

## Working copies

`.runs/author/` held the glob probe (`glob/`), a comparison script, the dry-run script and logs; all removed, directory included. The dry-run log is kept in `reports/`. The tool's own `.stryker-tmp` is gone. `node_modules` from `npm ci` stays in the worktree.

## Unread material

none

## Searches not found or unclear

none
