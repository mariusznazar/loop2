PASS 23466617250919cf426209c032537f81126ee620

Review of the whole change, range `a42951e35..234666172` (two commits). Blocking findings: 0. Minor: 0. Out of scope: 0.

## Findings

**Critical:** none. **Important:** none. **Minor:** none.

Note on the author's report, no finding on the change: it says of `throughWinner` that "no test passes it". `tests/sim/rule-signs.test.mjs:542` passes it. That test reads the winner and the rules judged, not the marks, so merging the trial's second option into `throughWinner` does not break it; I ran it and it passes.

## The change against the task

- **To do 1**, each of the five places read against the base:
  - `walk-targets.ts`: the early `null` matches the base, where `nearestTile` gives `null` with no matching tile. The early answer on the own tile matches it too: every step takes at least one minute (D-374), so the own tile is the only one at cost 0. The returned tile is now the run's own and not a copy with a shortened `stepMinutes`; the type exposes `at` alone and no caller reads more. `campfireTarget` gets the gain through the shared function.
  - `program.ts`: all three callers with `throughWinner` read `winner` alone. The screen (`run-readouts.ts`) and the faults (`rule-faults.ts`) do not pass it, so the marks of D-300 and `rule-state-from-pick` still come from the same function.
  - `skills.ts`: the check `branch?.skill !== skill` keeps the base's answer for a rank under another skill and for one of no branch. The order of the sum now follows the saved skills; each of the six effect kinds with a fractional amount has exactly one branch in the data, so no sum can differ in its last bit today.
  - `worn.ts`, `places.ts`: same order, same elements, same sums.
- **To do 2:** the author's sweep of 78 programs; five repeated by me, and one 30-day catch-up, all identical (below). `enchanting.ts` is untouched; its use of `skillBonus` is covered by the direct comparison over every effect kind. The task names `sweep` as the proof.
- **To do 3:** times before and after for the five layouts, 5 repeats each, base then change for each layout.
- **To do 4:** each number in the rationales of D-247 and D-239 agrees with `author-proof (not in this copy)/times.log`, rounding included; D-247 no longer says the limit is exceeded and keeps the earlier observation of the slower computer as such. No old time is left in the repository.
- **Acceptance criterion:** met. My own medians of the two longest layouts: 2.30 s and 1.99 s, limit 5 s.
- Nothing was added that the task does not ask for, no reserved choice is taken, and no code is made for a test. No trust boundary file is changed.
- **The test added** takes 0.05 from D-379 (+5 percentage points), and the mutation run shows it fails when the check it guards is taken away. No existing test, and no invariant test, was changed.
- **The author's own-work check** names the weakest requirement and its check would catch it. The judgment that no walk is due agrees with the change: results and marks are the same, only the time differs.

## Structure

`change_file_sizes.py`: `program.ts` 833 to 839, `skills.ts` 395 to 399, `walk-targets.ts` 99 to 110, `worn.ts` 195 to 196, `places.ts` 23 to 23, `skills.test.mjs` 1068 to 1077, `decisions.md` 18220 to 18217. The size rule names nothing over a threshold on the head, so the base was not run. No dead code, no repeat, no name that stopped being true. The new comments give reasons, as `### Comments` asks.

## Declined to judge

- `skillBonus` with a later branch that gives an effect kind several fractional amounts: a future data change, outside the task.

## Parts neither checked nor named

none. The range alters no binding sentence and takes no invariant away.

## Checks the product gives this review

- Mutation run of the changed statements (`guidelines/testing.md`, "Mutation testing", D-94): run, 1 min 28 s, 49 mutants, 41 killed, 8 survived. Each survivor:
  - `program.ts:755`, `:767`, `:775`, `if (true)`: makes marks nobody reads; equivalent in behaviour, only slower.
  - `skills.ts:143`, `?.` to `.`: differs only for a skill entry that is `undefined`, which no game state the load or the game makes holds; not worth a test.
  - `walk-targets.ts:93`, `:97` (`if (false)`), `:100`: fall back to the full count, which gives the same answer; equivalent, only slower.
  - `walk-targets.ts:97`, `return {}`: survived for the narrow choice of test files. Broken by hand in the built file, it fails 12 tests of the 14 further files I ran, such as "a rule asking about the campfire reads it as the minutes of the attack leave it". No gap.
- Level of the test, source of the expected value, changes to existing tests, behaviour and not implementation: compared, no finding.
- Comments of the change against `### Comments`, size of files and functions: compared, no finding.

## Checks run

| Check | Result |
| --- | --- |
| `python -B .the-way/instruction-files/check_instructions.py` in the reviewed worktree | 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `node scripts/build.mjs` in worktrees of head and base | both built |
| `node equiv.mjs base head` (the author's script, my builds) | exit 0, identical |
| `node --test --test-concurrency=2` on `rule-signs`, `skills`, `condition-marks`, `walk-target`, `rules` (`tests/sim/`) | 107 of 107 |
| `node tests/quality/eslint-size-rules.mjs` on the head | exit 0, 0 over a threshold |
| `sweep`, seeds 1-500, base against head, with the lines of `sweep-commands.txt`, for `forestDeepBest`, `slopeLongSwords`, `forestLairClub`, `forestHuntSword`, `slopeScreeHatchets` | 5 of 5 identical by `cmp` |
| `same.mjs <root> forestDeep forestDeepBest mortal 30`, base against head | same digest of state and events |
| `measure-away.mjs <root> forestDeep forestDeepBest loops` | base 5.58 s, head 2.30 s |
| `measure-away.mjs <root> forestDeep forestDeepBest mortal` | base 4.83 s, head 1.99 s |
| StrykerJS, ranges `places.ts:13-17`, `program.ts:755-756,767-768,775-776`, `skills.ts:141-155`, `walk-targets.ts:92-100`, `worn.ts:35-41`, 11 test files | exit 0, above |

Not run: the whole test set and the whole directories `tests/sim` and `tests/view`, held back by the handoff for CI on the pull request. The other 73 sweeps, four of the five catch-up digests and the other layouts' times rest on the author's run; `sweeps.log` shows all 78 programs done on both sides but does not hold the output of `cmp`.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.runs/szybsze-nadrabianie/measure-away.mjs` and `same.mjs` in the main checkout, which the task's Context names: run, to repeat the times and one digest.

## Working copies

All stood under `.runs/review-whole/` of the task's worktree: worktrees `head` (`234666172`) and `base` (`a42951e35`), each with a junction to the task worktree's `node_modules`, and scripts, logs and the decision index. The junctions were removed first, then the worktrees with `git worktree remove --force` and `git worktree prune`, then the directory. Nothing remains; the reviewed worktree is clean at the head.

## Unread material

Decisions of the index read whole: 7 (D-94, D-239, D-240, D-242, D-247, D-300, D-374), of 105 listed in full and 313 by heading. D-379, which gives the number the new test expects, was read by its binding sentences in the index. The chosen sections were "Earning loop and time away", "How a program runs", "Character skills and nature energy" and "Rule panel and the signs of a rule". No decision that bears on the change stayed unread. Guideline files not read whole: none (`coding.md`, `coding-simulation-module.md` and `testing.md` were read whole).

## Searches not found or unclear

none
