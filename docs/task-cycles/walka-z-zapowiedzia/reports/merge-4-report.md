# Report: merge-4

**Status:** done

**Commit:** `ca56ec704`, a merge commit of `origin/main` (`691d0f6f6`, PR 314 and PR 315) into `task/walka-z-zapowiedzia` (parents `f9b229ff1`, `691d0f6f6`). Not pushed, no rebase. No conflicts; no file edited by hand.

## Both sides kept

- The 6 files both sides changed merged by themselves: the two copies of `loop2-balance`, `foundations/decisions.md`, `src/browser/sim/data/maps.ts`, `tests/sim/former-names.test.mjs`, `tests/sim/reference-programs.mjs`. The merged `.claude` copy of the skill differs from `origin/main` only by the branch's sentence on the foxes in `forestDeepSoup`; the two copies take the same change from `main`.
- 50 files changed against `f9b229ff1`, 1655 lines added and 324 removed.

## P68 and P69

`slopeAlp` has no `attackers` in its row. `sweep` on seeds 1-200, on the merged build and on an `origin/main` build, prints the same summary for both programs (compared by reading the two outputs): `slopeAlpLanterns` solves 86 of 200, median minute 830, 114 deaths of hunger; `slopeAlpSoups` solves 200 of 200, median 472. Command, in the root of each tree (the second program also with `--chest berrySoup=4`):

`node balance/cli.mjs sweep --map slopeAlp --program slopeAlpLanterns --ranks secondSkin=1,keenEye=1,fullHand=1,quickMeal=1,nourishingMeal=1,practicedStep=1,longStep=1 --seeds 1-200`

The tests `main` brought on the map (`kept-out-items`, `dishes` among them) pass in the merged tree; no failing test's output names `slopeAlp` or „hala”.

## Tests

| Run (`node --test --test-concurrency=2`) | Tests | Pass | Fail |
| --- | --- | --- | --- |
| The 26 `*.test.mjs` files `main` changed or added, merged tree (through the queue) | 534 | 510 | 24 |
| The same files that exist at `f9b229ff1` | 505 | 481 | 24 |
| The same files at `origin/main` | 532 | 532 | 0 |
| `rule-faults-reference`, `unusable-rules`, `shared-condition` (they play the reference programs), merged | 96 | 96 | 0 |
| The same at `f9b229ff1` | 94 | 94 | 0 |
| The same at `origin/main` | 96 | 96 | 0 |

**Failures added by the merge: none.** The names of the 24 failing tests are the same as at `f9b229ff1`. No case of `main` is newly broken by the fight.

- `node scripts/build.mjs`: exit 0 (merged, `f9b229ff1`, `origin/main`).
- `foundation_check.py`: 98 errors, the number of before; no finding names a file or an entry PR 314 or PR 315 added.
- `check_instructions.py`: 0 errors, 0 warnings.
- Not run: the other test files, `tests/quality`, `tests/invariants`, the full gate, the game in a browser.

## Decision numbers

`main` bears none of D-1240 to D-1264. Its new ones are D-1220 and D-1221.

## Unmade slices made out of date

PR 315 (return from the editing of a rule):

- **Slice 43:** `rule-row.tsx` ranges moved: `ListParts` now 333-397 (field `changes` new), `RuleSide` 436, `RuleFrame` 522, `RuleRow` 673; the plan's `300-330` for „what a row is given” was stale already. `RuleFrame` and `GroupHeader` now hold `<ChangeFrame>` as their first element (`src/browser/view/change-marks.tsx`), an overlay over the row that the caption and the second `rule-winning` background have to stand beside. `function-rows.tsx` (in its *Change*) now draws a `DeletionLine` after the use row. `program-panel.css` has a new block after line 580.
- **Slice 27:** `rule-row.tsx` ranges: `SentenceParts` 190, `RuleFrame` 522, `GroupHeader` 773.
- **Slice 26:** none of its *Change* files changed. Its walk now goes through the new return: after an editing closes, `list-return.ts` puts the list back, focuses the row and frames a changed rule (a change of the move's kind or of the number included, since `sameData` compares the whole rule).
- **Tests of the editor (Slice 30):** `program-editor`, `rule-pick-view`, `rule-picks` are unchanged by `main`. New on `main`: `tests/view/rule-return.test.mjs`, which passes; `program-copy`, `program-panel` and `rule-editing-place` tests changed.

PR 314 (Zbocze — hala):

- The game has 45 maps and 69 reference programs (for Slices 9 and 40).
- Line ranges: `.claude/skills/loop2-balance/SKILL.md` moved by 2 to 5 lines from line 70 on (Slices 9, 14, 40). `tests/sim/data.test.mjs` moved by up to 6 lines from line 167 on (Slice 13). `foundations/decisions.md` moved by 2 lines in places from line 6900 on (entries are found by number, as the plan says).
- Slices 28, 46 and 47: their files (`map-lines`, `map-catalog`, `catalog-lines` tests) now hold `slopeAlp`; it has no attacker, so no animal to add for it.
- `tests/view/strip-lines.test.mjs` fails one case before and after the merge; the plan gives it to Slice 46.

## Working copies

`.runs/merge-4/ours` (worktree of `f9b229ff1`) and `.runs/merge-4/main` (worktree of `origin/main`), each with `.the-way` populated and `npm ci`: both removed with `git worktree remove --force` and pruned. Logs of the runs stay in `.runs/merge-4/`.

## Other places that state what changed

None: nothing was edited by hand.

## Unread material

`plan.md` was read in its first 80 lines and in the slices 16, 26, 27, 30, 38 and 43, as the handoff asks for parts of it. `task.md` was not read.

## Choices, reaches, problems

- Ran also the three test files that play every reference program, beyond the handoff's set; cost if wrong: time only.
- Reach: `merge-3-report.md`, for the form of the report and the earlier state.
- Problems: none.
