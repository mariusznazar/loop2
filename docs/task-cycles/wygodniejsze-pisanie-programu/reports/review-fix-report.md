PASS 0a71ef73a83d1f285c9dcd01e9a79d00a1a018cd

Review of the fix, range `b99fa2c3474e9d91c210e83101ff5c7078aad738..0a71ef73a83d1f285c9dcd01e9a79d00a1a018cd`. All three findings are fixed, and the added point works. Two new Minor findings.

## The findings of the findings file

| Finding | State | Evidence |
|---|---|---|
| 1 (Important), a change of a copied group leaves the original | **fixed** | the new test „a change of a copied group or rule leaves the original as it is…” passes on the head and fails on my mutations M4 and M1; the false comment in `tests/view/program-copy.test.mjs` is corrected |
| 2 (Important), "the one held included" and "even after another was picked" of D-306 | **fixed** | the new test „the action the rule holds starts from the thing of the condition too…” passes on the head and fails on M2 and on M3 |
| 3 (Minor), long lines | **fixed** | the lines named are wrapped; the two copies of the play skill are identical. One line of that paragraph is now 124 characters, which is common in that file |

## The added point (`0a71ef73`)

It meets the request: an edit is saved in a map run whose program holds a resource the map lacks, and that rule stays unchanged.
- With the check of the base commit put back, the new tests fail with `resource ore is not a resource of the map`; with the fix they pass.
- After such an edit the run goes on for 60 game minutes, the copy saves into its program, and the saved game loads with the copy unchanged.

**Copying a rule that doubles the absent resource:** I agree that the approved sources settle it. D-987 says that the copy holds what the original holds. The one exception, D-547, is for an element the game no longer has, and a resource of another map is not one. No new game rule was taken.

**Trust boundary, `program-check.ts`:** 19 crafted values in an action or a condition. The 18 that should be refused are refused with `ProgramCheckError` and nothing else is thrown: objects that refuse to become text, arrays, `__proto__`, `constructor`, no kind, an absent resource under another kind, a number out of range. The one taken is the held resource in a condition of the same kind, as meant. Fields outside the closed list are dropped, and a resource deleted from the program cannot be brought back. Loading reads against every map as before: `checkStoredProgram` is unchanged and `storedReading` still gives the same set.

**What the fix lets through:** an edit made outside the editor may write a held absent resource into a second part of the same kind. The fix report says so. It harms nothing, since the same program can be written outside a map run and sent.

The request to the human should say that this point was asked for in the human's name and not confirmed by the human.

## New findings

### Critical, Important

None.

### Minor

**1. Three shapes of the corrected error have no test.** `heldResources` in `src/browser/sim/program-check.ts:217-235`.
- What is missing: the absent resource in the condition of a rule group; in a list of conditions already held before the edit; and two absent resources under one kind, such as „Zbierz — Kamień” and „Zbierz — Zioło”. The bracket case of `tests/sim/absent-resource-edit.test.mjs` starts from a single condition, so it does not hold the second shape.
- Why it matters: the code handles all three (the last line of the probe), but losing any of them brings the old error back for such programs, unseen.
- Evidence: K3, K4 and K6 of `review-fix-mutations.py` each leave 361 of 361 program tests passing. One more held program in the existing test would catch all three.

**2. The rule of what an edit may keep stands only in a comment.** For a number, D-376 states that an edit may keep what the program held in a condition of the same kind. The same rule for a resource is now in the code and in no foundation entry. Nothing contradicts it, so nothing is wrong today; a later author has only the comment to go by. Whether to record it is for the foundation step.

## Declined to judge

None.

## Checks

| Check | Result |
|---|---|
| `npm run build` in the working copy | exit 0 |
| M1 to M4 and the control on the two changed view test files | baseline 21 pass; all five caught |
| the check of the base commit with the new tests | 2 fail, as they should |
| 926 tests of programs, saved games, carried and gone parts, rules and suggestions | 926 pass |
| `tests/browser/screen-acts.test.mjs`, one headless browser | 6 pass |
| `review-fix-probe.mjs`: crafted input, 60 minutes on, save, load, three untested shapes | as above |
| hand mutations K1 to K7 of the new code | K1, K2, K5, K7 caught; K3, K4, K6 survive |
| Prettier and ESLint on the changed code and tests | clean, exit 0 |
| `foundation_check.py`, `check_instructions.py` | 0 errors; 0 errors, 0 warnings |

**Not finished: StrykerJS** on the changed functions of `program-check.ts` (132 mutants). I stopped it at the 30-minute limit, with no result written. The hand mutations K1 to K7 cover the new code only, so the older lines of those functions stay unverified by mutation.

**Not run:** the full gate, which the handoff leaves to CI.

## Commands over 15 minutes

StrykerJS, stopped after 30 min: `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/program-check.ts:182-197,…:217-235,…:245-267,…:270-313,…:635-681"`. Its initial run took 9 min 27 s, one test file after another; the mutants then ran in 4 processes for 20 minutes. Its last line was "Initial test run succeeded. Ran 210 tests in 9 minutes and 27 seconds". Nearly every simulation test sends a program through this check, so most mutants probably rerun most files.

## Reaches beyond the dispatch

- D-289, D-376, D-213 and the invariants `program-closed-lists`, `program-world-reference` and `simulation-inputs`: to settle what the check may keep.
- `src/browser/view/program-editor.ts` and `src/browser/sim/game.ts`, `programs.ts`: the callers of the check and what the editor hands it.
- Passages on `program-check.ts` in `guidelines/coding-saved-game.md`, `coding-simulation-module.md` and `testing.md`, found by search: whether they still hold. They do.

## Working copies

One worktree at the reviewed commit, `.runs/review-whole-2/head`, with `node_modules` as a junction. Junction, worktree and directory are removed; the reviewed worktree is clean. Kept beside this report: `review-fix-probe.mjs` and `review-fix-mutations.py`, both run from the root of a built working copy.

## Unread material

`guidelines/coding-saved-game.md`: only the passages on the program check, since the fix changes no file of that kind.

## Searches not found or unclear

I searched the foundation, the guidelines, the skills and the code for a place that still says an edit is refused for a resource the map lacks: none.
