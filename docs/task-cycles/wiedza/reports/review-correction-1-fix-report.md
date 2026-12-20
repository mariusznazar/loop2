PASS 9a12a948e5b81c2f7913b6058314ed64ba0fc10b

# Review of the fix of correction 1 (`review-change`, a fix of a review's findings)

Range `6c5b113a..9a12a948`: one commit, `9a12a948`, which adds 41 lines to `tests/view/knowledge-view.test.mjs`. `git rev-parse HEAD` is the head given. I read `reports/correction-1-fix-findings.md` (I-1 alone), `reports/executor-correction-1-fix-report.md`, and `reports/correction-1-remarks.md`, which still binds.

Counts: blocking 0, Minor 0 new, out of scope 0.

## Each finding of the findings file

**I-1: fixed.** The new case is at `tests/view/knowledge-view.test.mjs:313`: „each tile of an action, an item, the campfire and a creature opens the card of its own thing”. It mounts the real view with an Understanding of `explore`, `wander` / `campfire`, `stick`, `berry` / `wolf`, `fox`, at 1400 px so the card stands beside the grid. In each tab it presses every tile and compares the card's name with the name from the data: „Eksploruj”, „Wędruj”; „Ognisko”, „Patyk”, „Jagoda”; „Wilk”, „Lis”.

The tiles come from `knownTabs` in `knowledge-lines.ts`, so the case goes through the product's own mapping. The expected names are literals, which matches "Where the expected value comes from" in `guidelines/testing.md`. The things are chosen by their identifiers. Each tab has two or three things, so a mapping that sends every tile to one fixed thing fails, and so does one that swaps two things of the same kind.

Evidence: I re-ran my own mutants in a worktree of `9a12a948` (build, then `node scripts/test-node-file.mjs`):

| Mutant in `src/browser/view/knowledge-lines.ts` | knowledge-view result |
|---|---|
| none | exit 0, 14 pass |
| (c) the campfire → `{ kind: "item", id: "stick" }` | exit 1, 13 pass, 1 fail: the new case |
| (d) every other item → `{ kind: "item", id: "stick" }` | exit 1, the new case fails |
| (e) every action → `{ kind: "action", id: "wander" }` | exit 1, the new case fails |
| (f) every creature → `{ kind: "creature", id: "wolf" }` | exit 1, the new case fails |
| (a) `key={current.kind}` dropped from `knowledge-view.tsx` (the earlier correction, as a control) | exit 1, the moved case „at each entering of a tab …” fails |

This agrees with the executor's table.

## The fix diff, reviewed

- It changes only a test file; no product code. The test is not one that passes for the wrong reason: its expected values come from the data, not from the code under test.
- Its `decision: D-416` line quotes the sentence that ends „…shows its card beside the grid in the computer layout, where the first tile stands picked at each entering of a tab”. That is the binding sentence the case holds. The foundation check passes, including its check of the quoted wording.
- The file imports `page-document.mjs` first and takes `assert` from it, so "Tests on a document imitation" is met. The case has its own data and a comment naming the error it catches.
- No new Critical, Important or Minor finding.

## The human's remarks

The fix does not alter what correction 1 made for Minors 1 to 5. It adds one test, and the remarks did not forbid that. The Minor findings M-1 and M-2 of the review of correction 1 stay for the request's list, as the coordinator said.

## Declined to judge

None.

## Checks run

| Check | Result |
|---|---|
| Worktree of `9a12a948` (`.the-way` at the pinned `fad4c659`, `npm ci`): build, then the focused files knowledge-view, knowledge-kind-tab, knowledge-lines | exit 0: 14, 15, 9 pass |
| Mutants (c), (d), (e), (f), (a), as above | each fails the knowledge-view file through the expected case |
| `npm test -- tests/quality/test_quality_invariants.py` (reviewed worktree, 04:19:34 to 04:20:19) | exit 0, 8 OK |
| `python -B .the-way/elements/common/foundation_check.py` (worktree of the head) | 0 errors |
| The full gate | not run: held back by the instruction |

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

None beyond what the review of correction 1 already named.

## Working copies

`.runs\review-correction-1-fix\wt` (a detached worktree of `9a12a948`) and `.runs\review-correction-1-fix\` (the logs): both removed, and the worktree pruned. The reviewed worktree is clean, with HEAD unchanged. Its ignored `dist/` was rebuilt by the quality run.

## Unread material

None of the dispatch's. From `tests/view/knowledge-view.test.mjs` I read the new case and the helpers it uses as the diff and the earlier review showed them (`mount`, `stateKnowing`, `noCounts`, `tabNamed`, `tilesOf`), not the whole file.

## Searches not found or unclear

None.
