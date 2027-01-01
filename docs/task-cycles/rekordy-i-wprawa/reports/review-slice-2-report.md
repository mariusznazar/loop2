PASS 0c5b56a1ca693b23c23c9321ebf7b3fc7c69fd13

# Review: slice 2 (`ac5ee845a..0c5b56a1c`)

0 blocking findings, 1 Minor, 0 out of scope.

The state, the strict load and the reader do what the *Goal* of the slice asks. The four numbers are whole, safe and from 0. The three agreements between them are the ones the plan names, and none of them reads game data. A crafted value of the new numbers or of the journey's character id gives a refusal at the load, never a thrown error. The reader gives a game that loads again. `advanceJourney` is the only path that moves a journey's character, and it raises „Najdalej” there. Every other place in the product that rebuilds a character spreads it, so both records survive.

## Findings

### Critical

None.

### Important

None.

### Minor

**M1. No case holds „Najdalej” through the death that takes all practice.**
- Place: `tests/sim/saved-game-records.test.mjs`, "„Najdalej” stays after a death, and the saved game keeps it"; `src/browser/sim/resurrection.ts` `teamAfterDeath`, the `progressLost` branch.
- What is wrong: the case runs with a full stock of the resurrection (`resurrectionUses: 3`, none spent), so the death settles as `resurrectionUsed` (or `noPractice`). Neither branch rebuilds the character. The one branch that does, `progressLost`, is not reached. The case carries `decision: D-1531 "... stays after every end of a journey"`.
- Why it matters: a later change of that branch that built the character anew, instead of spreading it, would drop the record with this test still green. Today the spread keeps it, so no behaviour is wrong. Slice 4 changes this branch (zeroing of „Najdalej z powrotem”) and can assert `farthest` there.
- Evidence: reading of the test and of `teamAfterDeath`. No mutation run.

## Checked and not a finding

- **Two failing cases of `journey-run.test.mjs`.** Reproduced. Both differ only in Ala's `farthest` (5 and 6 against 0), which is the behaviour the *Goal* asks. The current plan gives these cases to Slice 4 (plan line 165).
- **The version number stays while the shape changes.** This departs from `guidelines/coding-saved-game.md`, "Wersja podnoszona razem z kształtem", inside this range only. Slice 12 raises it before the merge. The review of the whole change has to confirm it did.
- **D-1531 *Verification*** says no test checks the decision, which the new `decision:` lines make untrue. The plan gives this correction to a later slice (plan line 381). The review of the whole change has to confirm it.
- **The user-visible walk.** The executor judged that no screen shows the new numbers. I agree.

## Declined to judge

- „Najdalej z powrotem” never rises and a death does not zero it: Slice 4.
- A carried going journey counts for neither record: Slice 8.
- The reset that keeps the character has no case here: Slice 8 changes `reset-scope` and its test. The code spreads the character.
- Older tests and kept documents left failing, the five files outside the list in the *Goal* included: Slice 3 (plan line 129). I did not run them.
- The broken quotations of D-546 and D-200 and the missing test of `journey-practice`: left by Slice 1.

## Checks run

In a worktree of `0c5b56a1c` under `.runs/review-slice-2/head`, with a junction to the task worktree's `node_modules`:

| Command | Exit | Result |
| --- | --- | --- |
| `npm run build` | 0 | |
| `node --test --test-concurrency=2 tests/sim/saved-game-records.test.mjs tests/sim/carried-team.test.mjs tests/sim/journey-pace.test.mjs tests/sim/journey-run.test.mjs` | 1 | only the 2 cases of `journey-run.test.mjs` named above fail |
| `npm run typecheck` | 0 | |
| `npx eslint <changed code and test files>` | 0 | |
| `npx prettier --check <changed files>` | 0 | |
| `node tests/quality/eslint-size-rules.mjs` | 0 | 0 functions and files over a threshold |
| `node ../probe.mjs` (copy: `reports/review-slice-2-probe.mjs`, run from the head worktree after the build) | 0 | 13 crafted values for each of the four numbers and the journey's character id: the load answers `ok` or `shape`, the reader answers `carried` every time, and its game loads again |

In the task worktree, read-only:

| Command | Exit | Result |
| --- | --- | --- |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 8 errors: the 7 broken quotations and the missing test of `journey-practice` that the *Checks* allow |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 errors, 0 warnings |

Not run: the full set of tests and any directory of tests (the user's limit; CI runs them). I did not repeat the executor's removal of each refusal one by one. I read each refusal case against its check, and each case reaches only that check.

## Reaches beyond the dispatch

- `src/browser/sim/outing.ts`, `resurrection.ts`, `reset-scope.ts`, `carried-outings.ts`, `carried-save.ts`, and a search of `src`, `balance`, `scripts` and `tests/browser` for places that build a character: to see that the records survive.
- Plan lines found by search for the slice that owns each failing or unlisted test and the *Verification* of D-1531.
- `.the-way/elements/decisions/template.md`, passages on *Verification*: for the `decision:` line.

## Working copies

`.runs/review-slice-2/` held the worktree `head` (with the `node_modules` junction), logs and `probe.mjs`. The junction was removed first, then the worktree, `git worktree prune` was run and the directory removed. The task worktree's `node_modules` is intact. The probe is kept at `reports/review-slice-2-probe.mjs`.

## Unread material

none. The method file, the guidelines `coding.md`, `coding-simulation-module.md`, `coding-saved-game.md` and `testing.md`, the named foundation entries and the task passages were read whole. `coding-saved-game.md` is a reach beyond the dispatch: it is the kind guideline of the changed `saved-game.ts` and of the reader.

## Searches not found or unclear

none
