# Findings of the red CI run on the head c7cf42ad (the final gate), written by the cycle from the log

The CI run `tests` (https://github.com/mariusznazar/loop2/actions/runs/46424621007) on the head of the
request ended red after 8 minutes 55 seconds: `718 tests in 4 directories; failed: tests/quality (exit code 1)`.
Every other directory passed (tests/agent_workflow, tests/deploy 254 tests OK, tests/invariants 278 tests OK).
The one failing test, in `tests/quality/test_quality_invariants.py`, is `test_prettier_source_format`
(line 164, `assert_passes`), whose message reads:

```
AssertionError: 1 != 0 : Checking formatting...
[warn] tests/view/gear-lines.test.mjs
[warn] tests/view/hand-piece-words.test.mjs
[warn] tests/view/world-area.test.mjs
[warn] Code style issues found in 3 files. Run Prettier with --write to fix.
```

The gate on the base (3c608252) passed, so this failure is the change's. The three files were changed by
slice 10 (commit f8806e66) and by the fix of the whole-change review (commits 56c35703 to 2a125608, which
changed `tests/view/gear-lines.test.mjs` and `tests/view/hand-piece-words.test.mjs`); the format of
`tests/view/world-area.test.mjs` fails too.

What to fix: the three files must pass the formatter exactly as the product's test runs it. Make no other
change.
