## Notes of the orchestrator

- The branch holds part 31 of the other task (7cf6e1e4): the saved game is at version 27 there, so yours becomes 28. The merge changed code and tests, so find a named place by search, not by a line range.
- Slice 4 and the foundation entries of stage 2 are committed (5ca4675b, eab91645). Quotations of D-143 and D-290 in some tests no longer follow their changed sentences; slices 8, 11 and 12 own them, so the foundation check without `--skip-test-citations` fails for them.
- `node_modules` is installed in the worktree. Run focused test files only, one at a time; never the full gate. A test of `tests/view` or `tests/balance` that is red on your slice's base too is not your failure.
