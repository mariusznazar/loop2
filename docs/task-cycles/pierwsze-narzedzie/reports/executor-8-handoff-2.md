# Handoff: executor of slice 8, second turn, task pierwsze-narzedzie

You are resumed in your slice. Your first handoff (`reports/executor-8-handoff.md`) holds apart from what follows.

## What to do

1. **Read what you left unread.** Your report names unread: D-66, D-145, D-193, D-197, D-471, D-474, D-183, D-22, D-293 and D-460, the invariants `action-in-progress`, `map-run-repeatability`, `simulation-randomness`, `simulation-inputs` and `function-and-file-size`, `guidelines/coding-simulation-module.md` whole, and `guidelines/testing.md` lines 179-267 and 372-510. Read each at the ranges of your first handoff, and check your code and tests against them. Fix what they show wrong; say for each what it showed.
2. **The wear lasts from map run to map run.** Your section's *Goal* states it (row 3 of *Settlements to record*), and your report says you assumed it without a test. Hold it by a case in your test file, through the game's own functions: a toporek worn in a map run stands worn in the character's gear after the run ends, and one that broke is gone from it, for a manual map run and for a map run of an earning loop (D-183, D-460).
3. **A failing test with no owner.** `npm test -- tests/quality/test_mutation_test_selection.py` fails at your base too, since `tests/sim/hatchet.test.mjs` of slice 4 is missing from `testFiles` of `stryker.config.json`. The orchestrator gives it to your slice: `stryker.config.json` now stands in your *Change*. Add the file at its place in the order of the list.

The walk of the running product that your slice left unmade is taken over by slice 10; make none in this turn.

## Report and checks

Run, one at a time: `npm test -- tests/sim/hatchet-gathering.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, and the other checks of your slice where you change code. Commit by path. Write your report of this turn to `docs/task-cycles/pierwsze-narzedzie/reports/executor-8-report-2.md`, with the sections your method requires, each with `none` where there is nothing; the report file is the input of the cycle's scripts, so write it as a file. Your directory for working copies stays `.runs/executor-8/`; the rule on working copies of the first handoff holds. This computer is low on memory: never the whole suite.
