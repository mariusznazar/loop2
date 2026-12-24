# Red CI — run on head 164f7f8e of the pull request, job "part (2)"

One failed test, of `tests/quality`:

`test_mutation_test_selection.MutationTestSelection.test_every_simulation_test_except_source_rules_is_listed`
(`tests/quality/test_mutation_test_selection.py:21`, invariant mutation-test-selection):

    AssertionError: Items in the second set but not the first:
    'tests/sim/map-landscapes.test.mjs'

The simulation test `tests/sim/map-landscapes.test.mjs`, added by this task, is missing from
`tap.testFiles` of `stryker.config.json`.
