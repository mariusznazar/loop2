FAIL 0f3a5934fbdab1bf1a8f8d6a96f0e813f6494354

Review of the reconciliation with the target branch: merge 0f3a5934 of 9d5f56ba (the task) and 7f8cd661 (`origin/main`, still its head at the review), base 6f6a61a5.

The two sides hold together: no finding comes from their meeting. The FAIL comes from a test the task's own change broke before the merge and left red, which the merged head carries.

## Findings

### Critical

none

### Important

**1. `tests/view/gone-part-lines.test.mjs` is red: 4 of its 13 tests throw, so the gate cannot pass.** In scope, blocking.

- Place: `src/browser/view/rule-row.tsx`, `RuleRow` (`parts.faults[each.id]`, then `parts.apart.includes`) and `GroupHeader` (`parts.faults[...]` in a folded group); fixture `partsWith` in `tests/view/gone-part-lines.test.mjs:52`.
- What is wrong: the task added required fields to `ListParts` (`program`, `faults`, `name`, `openFault`, `toggleFault`, `apart`, `showBoth`, `openGroupFault`). This test writes `ListParts` by hand, is JavaScript and so is not reached by the typecheck, and was not updated. `RuleRow` throws `TypeError: Cannot read properties of undefined (reading '11')`.
- The failing tests: "a rule with a gone action is drawn with its words in the warning role, …"; "a rule with a gone condition shows its words where the condition stands, …"; "a rule of a group that holds, which has no gone part, keeps its reason beside the action"; "the header of a group with a gone condition draws its words in the same warning role".
- Why it matters: `npm test` and CI on the request go red, and until it is mended nothing checks how the rows of elements outside the game's repertoire are drawn (D-310, D-547).
- Origin: the task, not the merge. `git diff 9d5f56ba HEAD` over `rule-row.tsx`, `rule-fault.tsx`, `rule-list.tsx` and this test is empty, and `git diff 6f6a61a5 HEAD` over the test is empty: main touched none of them.
- The product is not affected: `rule-list.tsx` always gives the fields. A copy of the test whose `partsWith` also gave `faults: {}, apart: [], openFault: null` passed 13 of 13, so the assertions still hold and only the fixture is behind.
- It is the one test file that imports `rule-row.js` directly.
- Evidence: `node --test tests/view/gone-part-lines.test.mjs` after `npm run build`; in my run it stood in the first batch of view tests, exit 1, 615 of 619 passed.

Contradiction: no

### Minor

**2. The play skill's list of what the browser tests hold lacks the task's scenarios.** In scope.

- Place: `.claude/skills/loop2-play/SKILL.md:14-18` and its copy `.agents/skills/loop2-play/SKILL.md`.
- Main extended this list with its own new test (the window „Autorzy grafiki”). The task added two scenarios to `tests/browser/screen-layout.test.mjs`: a run with the mark and its explanation unfolded, and the cause of a pair set apart staying in sight under the bar of tabs. The list names neither, and "every act of the player outside that list" is what an agent is told to check by hand, so it would repeat a check that a test holds. No harm to the user.

## Declined to judge

- The task's change itself, apart from finding 1: the whole-change review and its fixes cover it, and this review asks whether the two sides fit.
- The pictures, landscapes, weather and movements main brought: reviewed and merged on main; the task touches none of their files.
- Balance of the four CI parts after the task's new browser tests: they enter part 4 by its field `rest`; its time can only be read on GitHub.

## What was compared between the two sides

- **The merge is Git's own result.** `git merge-tree --write-tree 9d5f56ba 7f8cd661` gives the tree of 0f3a5934. The sorted added and removed lines of `git diff 7f8cd661 0f3a5934` equal those of `git diff 6f6a61a5 9d5f56ba`, so nothing of either side was lost.
- **Save version and trust boundary (`saved-game.ts`).** Main's only change there is the import of `MapDef` from `data/map-defs.ts`; it changed neither `types.ts` nor the shape of the saved state and stayed at version 29. The task's 30 is still the next number, and the document of version 29 the task made is still what main saves. The new maps' fields (`kind`, `layout`, `time`, `weather`) are game data, not saved. The reader of `ruleFaults` still refuses an entry with an unknown rule, reason, map or character, or a time out of range; its tests pass on the head.
- **Fight minutes.** Main ends „Walczy z…” in „Teraz” a minute earlier (D-147, D-334, D-335) and dropped the special case of „Potem”. The task's `attackContext` reads `activeCombat` alone, as main's `nowLine` now does; the two agree on the resolution minute, and `run-readouts.ts` holds both changes.
- **Map data.** Main moved the types to `map-defs.ts`; `MAPS`, `MapId` and `attackers`, which the task's simulation files read, still stand in `maps.ts`. The split of `maps.ts` changed no number of a map.
- **Foundation.** The sides changed no common decision; every decision changed by one side stands in the head as that side wrote it. New identifiers do not collide (main D-620, D-621, D-622, D-950; task D-810, D-811). Every one of the 7366 `decision:` quotations in the tests is found in the merged decisions.
- **Mutation-test list.** `stryker.config.json` holds main's `map-landscapes` and all the task's files; the only file of `tests/sim` outside it is `rules.test.mjs`, which `guidelines/testing.md` excepts.
- **Sizes.** The size checks of `tests/quality` pass on the files both sides changed.
- **Layout, phone.** The marks, the explanation and the pair set apart fit both layouts on the merged head. Reduced motion: the task adds no motion, and main's changes to it lie in the scene.
- **No changed invariant test comes from the merge itself.** Main changed `test_application_build_drawings.py` and `test_application_build_output.py` for its landscapes; the task changed none.

## Checks

The lock file did not change, so `npm ci` was not run. "Queue" is `python a place in the main checkout --`.

| Check | Result |
|---|---|
| queue `npm run build` | exit 0 |
| queue `npm run typecheck` | exit 0 |
| queue `node --test --test-concurrency=3`, all 179 files of `tests/sim`, 4 batches | exit 0 each; 2676 tests, 0 failed |
| the same, all of `tests/view` and `tests/*.test.mjs`, 5 batches | exit 1, 0, 0, 0, 0; 4182 tests, 4 failed (finding 1) |
| queue `python -B .the-way/gate/run_tests.py tests/invariants` | exit 0; 207 tests, 2 expected failures |
| queue `python -B .the-way/gate/run_tests.py tests/quality` | exit 0; 113 tests |
| `node --test --test-concurrency=1 tests/browser/screen-layout.test.mjs tests/browser/credits-window.test.mjs tests/browser/screen-acts.test.mjs`, 9 GB free | exit 0; 34 tests |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0; 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0; 0 errors, 0 warnings |

Not run: `tests/balance`, `tests/deploy`, `tests/agent_workflow` and `tests/browser/lost-answer.test.mjs`, which the handoff does not name and the merge does not bear on, left to CI; the mutation tests, only their list was checked. I made no walk of my own through the running game beyond the browser tests.

**Long check.** `tests/invariants` took 19 min 45 s (11:36:13 to 11:55:58), 1174 s of it in the tests, on a computer that other worktrees were loading too. The last part of its log is tests that build production images and start containers. I saw nothing of whether it can run in parallel; I did not measure the cores it used.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-147, D-334, D-335 and D-950 (what main changed near the run screen and the tests), D-305, D-810 and D-811 (the task's side), each whole, to compare the sides.
- `.claude/skills/loop2-play/SKILL.md`, the opening passage: main changed its list of browser tests (finding 2).
- `scripts/test.py`, the parts of the gate: whether the task's new tests enter one.

## Working copies

`.runs/review-merge/` in this worktree held logs, copies of `decisions.md` and `maps.ts` of three commits, small comparison scripts and the changed copy of the test of finding 1. Removed. No worktree was made. `dist/` was rebuilt by `npm run build` and stays, ignored by git.

## Unread material

- `task.md`: read whole.
- The diff of main: the simulation, the run screen's TypeScript and the tests named above read; the landscapes, movements, scene drawing, pictures and their tests seen by name and size alone. D-620, D-621 and D-622 not read.
- The diff of the task: the simulation and the editor's list and rows read; `rule-conditions.ts`, `shared-condition.ts`, the word files and most of its tests not read.
- The guideline files: only the diffs of both sides, no file whole; the dispatch names none.

## Searches not found or unclear

none
