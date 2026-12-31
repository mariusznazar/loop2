PASS 29637ccba212ed775e97cfe4e48b43b9f813c66f

Range reviewed: `24fa1dd894bf9f5889118bee6e8f73725702a9b1..29637ccba212ed775e97cfe4e48b43b9f813c66f`, 2 commits, 2 files.

## Findings of the review of the whole change

1. **No test sees the room that a cooking's pieces take in an over-full chest — fixed.** `tests/sim/camp-cooking-pick.test.mjs` has a new case with 3 berries and `BALANCE.chestCapacity` moss, which expects `{ kind: "full" }`. With `chestRefusal(store, uses, {})` in `src/browser/sim/camp-pick.ts` the new case fails and the other 13 of the file pass; on the head all 14 pass. The expected refusal follows from the numbers of the case: once the 3 berries leave, the moss alone fills the chest.
2. **A comment is left with uneven lines — fixed.** `src/browser/view/chronicle-entries.ts:666-672`: the paragraph is wrapped again, no line is as wide as before, and the words are the same.

The author contested neither finding.

## New findings in the fix

- Critical: none.
- Important: none.
- Minor: none.
- Outside the task: none.

The fix changes no code of the product, only a comment and a test, so no other place states anything it altered.

## Declined to judge

None.

## Checks run

In my own working copy of the head commit, unless said otherwise.

| Check | Exit | Result |
|---|---|---|
| `git status --short`, `git rev-parse HEAD` in the reviewed worktree | 0 | clean, `29637ccb` |
| `git diff --check <base> <head>` | 0 | nothing |
| `npm ci`, `node scripts/build.mjs` | not read, 0 | built |
| `node --test --test-concurrency=2 tests/sim/camp-cooking-pick.test.mjs tests/view/chronicle-loot.test.mjs tests/view/chronicle-entries.test.mjs` | not read | 45 passed, 0 failed |
| the same mutant as in finding 1, made by hand, with `tests/sim/camp-cooking-pick.test.mjs` | not read | 13 passed, 1 failed: the new case, as it should |
| Prettier `--check` and ESLint on the two changed files | 0, 0 | nothing reported |

"Not read" stands where the command went through a filter of its output, so the numbers of passed and failed tests are the evidence and not the exit code.

**Not run:**

- the full gate, `npm test`: held back by the handoff, CI on the request runs it;
- `sweep` and a second run of StrykerJS: no rule of the simulation changed in the fix, and the tool runs once for a request (D-94).

**Checks longer than 15 minutes:** none.

**Reaches beyond the dispatch:** D-1008, read whole, to see where the refusal for a full chest comes from.

**Working copies:** a worktree at `.runs/review-whole/head`, removed with `git worktree remove` (`--force` given twice, for the submodule in it) and `git worktree prune`; the empty directory `.runs/review-whole` is removed too. Nothing remains.

**Unread material:** none

**Searches not found or unclear:** none
