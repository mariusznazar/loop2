# Report: executor-4, slice 4

## Status

done with concerns

The concerns are two checks that fail on the base too (the mutation test selection and the foundation check, both from earlier slices) and `src/browser/sim/programs.ts` standing at 774 of 800 code lines.

## Commits and files

Commit `7b748c7d3f2b8fefb3f1f1b61a78608934efcf77` on `task/warunki-i-laczniki-regul`, base `46753d1c38716e43f14530c21873ef44e2174ce8`, not pushed.

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/types.ts` | 13 | 0 |
| `src/browser/sim/data/conditions.ts` | 18 | 0 |
| `src/browser/sim/programs.ts` | 74 | 0 |
| `src/browser/sim/program.ts` | 19 | 0 |
| `src/browser/sim/understanding.ts` | 52 | 12 |
| `tests/sim/condition-tree.test.mjs` (new) | 320 | 0 |
| `tests/invariants/test_simulation_inputs.py` | 9 | 1 |
| `stryker.config.json` (outside the slice's *Change*) | 1 | 0 |

What the slice gives:

- `types.ts`: `ConditionList`, `JoinedCondition`.
- `data/conditions.ts`: `CONNECTIVES` (`all`, `any`, each with `label` and `word`), `ConnectiveId`, `ConnectiveDef`.
- `programs.ts`: `CONDITION_DEPTH_BOUND` (100), `checkJoinedCondition(value, run)`. The rule of the list at the top stands only in this function, so a later caller, `checkProgram` included, calls it and not the internal `checkPart`.
- `program.ts`: `joinedConditionHolds(run, condition, context?)`.
- `understanding.ts`: `joinedConditionInRepertoire(repertoire, condition)`, `undiscoveredConditionPart(repertoire, condition)` (the name, or null). `undiscoveredPart` now takes its condition part from it.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/condition-tree.test.mjs` against the empty functions (written first) | 1 | 12 of 12 failed, on assertions |
| `npm test -- tests/sim/condition-tree.test.mjs` | 0 | 12 passed |
| `npm test -- tests/sim/conditions.test.mjs` | 0 | 17 passed |
| `npm test -- tests/sim/program.test.mjs` | 0 | 19 passed |
| `npm test -- tests/sim/repertoire.test.mjs` | 0 | 34 passed |
| `npm test -- tests/invariants/test_simulation_inputs.py`, with `conditionHolds` writing into an `itemAtLeast` condition for a moment | 1 | failed on a changed argument (`run.js newMapRun` first); the code was restored |
| `npm test -- tests/invariants/test_simulation_inputs.py` | 0 | 2 passed |
| `npm test -- tests/invariants/test_simulation_type_check.py` | 0 | 4 passed |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 passed |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 passed |
| `npm test -- tests/sim/rules.test.mjs` | 0 | 6 passed |
| `npm test -- tests/sim/rule-signs.test.mjs` | 0 | 51 passed |
| `npm test -- tests/sim/item-at-least.test.mjs` | 0 | 7 passed |
| `npm test -- tests/sim/data.test.mjs` | 0 | 66 passed |
| `npm test -- tests/sim/descriptions.test.mjs` | 0 | 2 passed |
| `npm test -- tests/sim/previous-programs.test.mjs` | 0 | 38 passed |
| `npm test -- tests/invariants/test_program_closed_lists.py` | 0 | 4 passed |
| ESLint on the changed TS and test files; Prettier check; Ruff `check` and `format --check` on the Python test | 0 | clean |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 1 | only `tests/sim/item-at-least.test.mjs` is missing from `stryker.config.json`; on the base it exits 1 for that same file |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 5 errors, all in `tests/view/item-at-least-editor.test.mjs` (lines 66, 80, 150, 190, 207); the base shows the same 5 |

Not run: the whole gate `npm test` (the handoff forbids it), the full `progression` measurement (forbidden, and the slice changes none of what asks for it), StrykerJS (the reviewer's). No command ran longer than a minute.

## Own-work check

Requirement taken as the likeliest to be unmet: the check "throws `ProgramCheckError` and nothing else for any value at any depth", and "rewrites nothing". Probe: 300000 random JSON values, built from kinds, connectives, parts and junk, through `checkJoinedCondition`. 25119 accepted (402 of them lists), 274881 refused, 0 other errors, 0 accepted values that a second check gave back differently, 0 disagreements between `joinedConditionInRepertoire` and `undiscoveredConditionPart`. The 200000-deep value and the list holding itself are cases of the new test file. No finding, so no probe input is kept.

## Walk

The slice alters no behaviour a user sees: the program still holds one condition per rule and group and nothing calls the new check or the new holding; the one reused path, `undiscoveredPart`, names the same part as before (`repertoire.test.mjs`, `rule-signs.test.mjs` pass).

## Reaches beyond the dispatch

- D-425 (`foundations/decisions.md:865-883`) and `tests/quality/eslint-size-rules.mjs`: the size thresholds, since four of the files to change are long.
- `.the-way/elements/decisions/template.md`, the lines on `decision:` and *Verification*: the form of the quotation.
- `tests/sim/program-fixture.mjs`, `tests/sim/understanding-fixture.mjs`, the head and the `decision:` lines of `tests/sim/repertoire.test.mjs`: fixtures and form of the new tests.
- The head of `tests/invariants/test_program_closed_lists.py` (lines 1-70): what it covers of a program condition.
- `src/browser/AGENTS.md`: required for work in `src/browser/`.
- The names in `data/resources.ts`, `data/items.ts`, `data/maps.ts`: the literal expected names and a resource Las lacks.
- `stryker.config.json` and `tests/quality/test_mutation_test_selection.py`: a new test of `tests/sim/` must be listed.

## Working copies

`.runs/executor-4/` held a size-measuring script, three edit scripts, the probe, run logs, a kept copy of `program.ts` and twice a worktree of the base at `.runs/executor-4/base`. The worktrees were removed with `git worktree remove --force` and `git worktree prune`, and the directory is removed whole. Nothing of it remains. No process is left running.

## Other places that state what changed

Searched, across line breaks: "closed list of conditions", "until a test holds", `conditions.test.mjs`, "every condition kind", "acceptance program of".

- `stryker.config.json`, `tap.testFiles` (outside the *Change*, **changed**, see the adaptation below): the new test file listed.
- `foundations/decisions.md:8910` (D-126) and `:8939` (D-127), outside the *Change*, named only: *Verification* says "until a test holds the sentence on it" an agent compares by examples. The new test now holds the sentence for the repertoire function alone; the passing over comes with Slice 5.
- `foundations/decisions.md:9054-9058` (D-491), outside the *Change*, named only: *Verification* says "until a test holds them, for the lists with one connective, the brackets and the depth" and has no `tests:` clause. The new test holds them at the check and the holding, not the editor's part.
- `tests/invariants/test_map_run_repeatability.py:92`, `tests/invariants/test_simulation_randomness.py:149`: they describe the acceptance program of the sim tests, which did not change. Left.
- `tests/invariants/test_simulation_inputs.py` comment on `PROGRAMS`, in the *Change*: now says the rule of „Mam co najmniej” stands before the acceptance program's rules.

## Choices

- A value with a `kind` key is read as a condition of the closed list, any other object as a list. Rejected: reading a value with `connective` or `parts` as a list, which would take a part of an unlisted kind in by dropping its `kind`. Cost if wrong: a hand-made `{kind: "always", connective, parts}` is taken as „Zawsze” with the rest dropped.
- Keys beside `connective` and `parts` are dropped and the two are written in that order, as the check does for a condition of the closed list today. Rejected: refusing them. Cost if wrong: small; the editor compares what the check gives back.
- `checkJoinedCondition(value, run)` mirrors `checkProgram`. Rejected: taking the set of allowed resources. Cost: `checkProgram` would compute that set once per condition when Slice 5 calls it.
- The `decision:` lines of D-126 and D-127 stand on the repertoire test. Rejected: leaving them to Slice 5. Cost if wrong: a reader takes the passing over as held before Slice 5 wires it.
- In `test_simulation_inputs.py` the new rule `itemAtLeast berry 50` stands first in the acceptance program, judged at every pick and never holding, so the scenario is unchanged. Rejected: a rule that holds. Changed invariant test: `tests/invariants/test_simulation_inputs.py`, seen failing once as above.
- The driver of that invariant test calls the four new functions only through its pool, which holds no list. The new tests freeze every input except the 200000-deep value and the list holding itself, so a write into a list throws there. Slice 5, which puts lists into programs, can add them to the driver's inputs.

## Adaptations

- `stryker.config.json` was not in the slice's *Change*; the invariant `mutation-test-selection` asks every new test of `tests/sim/` to be listed there, so the one line for `condition-tree.test.mjs` is added. The missing line for `item-at-least.test.mjs` is not added.

## Problems observed

- `stryker.config.json` lacks `tests/sim/item-at-least.test.mjs`, a file of an earlier slice: `tests/quality/test_mutation_test_selection.py` fails on the base and on this commit, and will fail the gate until one line is added.
- The foundation check fails on the base and on this commit on 5 quotations of `tests/view/item-at-least-editor.test.mjs`.
- `tests/invariants/test_simulation_inputs.py` says it covers every condition kind: its `CONDITIONS` and `CONDITION_KINDS` lack `healthBelow`, `opponentHealthBelow` and `emptyPlace`, and its programs lack those and `natureEnergyBelow`. Only `itemAtLeast` is added, as the slice says.
- `src/browser/sim/programs.ts` is at 774 code lines of the 800 of D-425 (723 on the base; `program.ts` 675, `understanding.ts` 551). A later slice that adds more than 26 lines to it needs a move first.
- For a later slice: the nested unlisted kind in `test_program_closed_lists.py` (Choice „connectives in the data”) is not added here, since that test goes through `setProgram`, which takes no list yet; this slice's own test refuses one through `checkJoinedCondition`.

## Unread material

none. The passages of the task were read as the handoff copies them; `task.md` and `plan.md` were not opened.

## Searches not found or unclear

- Whether an object that holds both `kind` and `connective` or `parts` is a list or a condition: not settled by the plan's Choice as copied; taken as in "Choices".
- "its keys always in that order" beside "it rewrites nothing": read as the check building a list from its two fields in that order and changing nothing of its shape.
