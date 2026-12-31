# Report: merge-2

**Status:** done

**Commit:** `46fc23b96` — merge of `origin/main` (`e35c7bcb0`, PR 312) into `task/walka-z-zapowiedzia` (parents `13b34a753`, `e35c7bcb0`). Not pushed. No rebase.

## Conflicts and resolution

None. The four files both sides changed (`foundations/decisions.md`, `src/browser/sim/data/maps.ts`, `tests/sim/former-names.test.mjs`, `tests/sim/reference-programs.mjs`) merged automatically; nothing was edited by hand. The two copies of the skill `loop2-balance` are identical.

## Decision numbers

`main` bears none of D-1240 to D-1264; its new ones are D-1290 to D-1292. No duplicate headings.

## Reference programs P66 and P67

`forestSaplingsRopes` is the 66th and `forestSaplingsSoups` the 67th. The map `forestSaplings` has no `attackers` in `src/browser/sim/data/map-rows-orders.ts`, so they meet nothing that fights. They carry the shared fight rules of `orderCamp`, which never fire there.

## Checks

- `node scripts/build.mjs` in the merged state: exit 0.
- The 19 test files `main` changed or added, among them `former-names` (changed by both sides) and `tests/balance/dishes.test.mjs` (added), `node --test --test-concurrency=2` through the queue: 368 tests, 344 pass, 24 fail, exit 1.
- The 18 of them that exist at `13b34a753`: 354 tests, 330 pass, 24 fail, exit 1. Same 24 names. One message differs, in `tests/view/strip-lines.test.mjs` (circles of the strip): the new map stands now in both the expected and the received list; the failure that stays is `forestDeep2`, `fox` against `wolf`.
- The 19 files at `origin/main`: 366 tests, 366 pass, exit 0.
- **Failures added by the merge: none.** No case that `main` added fails, so none is newly owed to a later slice.
- The 24 failures by file: `data` 11, `catalog-lines` 4, `map-lines` 4, `drawings-list` 2, `map-catalog` 2, `strip-lines` 1. All stand before the merge.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 127 errors, the same set as at `13b34a753` (compared with line numbers removed). No new finding.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings.
- Not run: the other test files, the other balance tests that import `reference-programs.mjs` among them; `tests/quality`; the full gate.

## Working copies

In `.runs/merge-2/`: worktrees `before` (`13b34a753`) and `main` (`e35c7bcb0`), each with a junction `node_modules` to the task worktree's `node_modules`, and the logs. Junctions removed first, then the worktrees with `git worktree remove --force` and `git worktree prune`, then the directory. The task worktree's `node_modules` is intact.

## Choices

- Ran all test files `main` changed, more than the both-sides and added ones, so that a case `main` added that the new fight breaks would show. Cost if wrong: time only.
- Dependencies of the two base worktrees through junctions instead of `npm ci`.

## Reach beyond the dispatch

`.runs/task-cycles/walka-z-zapowiedzia/reports/merge-1-report.md` (the form of the earlier merge and its commit message); the head of `.runs/heavy/heavy.py`; the row of `forestSaplings`. The task document was read whole, which the handoff did not ask for.

## Other places that state what changed

none — the merge alters nothing beyond what the two sides already state.

**Unread material:** the plan outside its steps between slices and the passages found by searching for PR 311.

**Searches not found or unclear:** none
