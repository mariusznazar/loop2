# Errors of the first CI run (the final gate, red) — the findings of the fix

Run: https://github.com/mariusznazar/loop2/actions/runs/46523864311 (head `fe0d4a4f`, check `tests`, **failed after 3 minutes 8 seconds**; the step `npm test` ended with exit code 1). The log is kept at `.runs/orchestrator/ci-failed.txt` (not to be read whole: 4337 lines; the failing tests stand at its end, from the line `✖ failing tests:`).

The gate (`scripts/test.py`, no argument) runs its stages one after another and stops at the first that fails: the build, then `node --test` over all the node test files, then `.the-way/gate/run_tests.py` (the directories of Python tests, among them `tests/quality` and `tests/invariants`), then the foundation check, then the instruction-files check. The run ended in the second stage, so **the stages after it did not run on this head**: other failures may stand behind these.

## The failing tests (7 cases in 3 files, all one cause)

Each fails with the precondition `the first chill holds its discovery: expected ["wander"], got ["wander","wrap"]` or the same difference in a `deepStrictEqual`: since the data of slice 1 the first game minute of chill reveals „Otul” (the action `wrap`) with its tree besides „Wędruj”, as the task requires (*To do* 9, row 15 of *Settlements to record*); these tests still pin the old discovery of the first chill.

- `tests/view/discovery-rule.test.mjs:153` — „the first chill adds „Zawsze → Wędruj” at the end of the group „Program” and opens the panel on the action”.
- `tests/view/program-panel.test.mjs:1152` — „at the first chill „Dodaj regułę z tym” adds „Zawsze → Wędruj” at the end of the copy's group „Program”, opens it under the new row on the action with the focus there, and the streak goes to zero”.
- `tests/view/run-screen.test.mjs:273` — „at a discovery the band stands in the program's area, above the program panel”.
- `tests/view/run-screen.test.mjs:294` — „the question stands in the program panel, directly above the heading of the copy and under the band of a discovery, only while the state of the screen holds it”.
- `tests/view/run-screen.test.mjs:441` — „at the first chill „Dodaj regułę z tym” adds „Zawsze → Wędruj” at the end of the copy's group, opens its panel in the program under the new rule on the action, the tabs stand, and the streak goes to zero”.
- `tests/view/run-screen.test.mjs:502` — „„Wznów” of the band goes on as the header's „Wznów” does, and the band goes”.
- `tests/view/run-screen.test.mjs:1122` — „„Dodaj regułę z tym” of the window closes the window and then does what the panel's button does: the rule is added and its panel stands open”.

The earlier slices repaired tests of the same cause by minimal edits (slice 1: `tests/sim/actions.test.mjs`, `tests/sim/repertoire.test.mjs`; slice 6: `team`, `tree-entry`; slice 15: `chronicle`, `discovery-band`): the expected discovery of the first chill becomes „Wędruj” and „Otul” together; no other assertion changes.
