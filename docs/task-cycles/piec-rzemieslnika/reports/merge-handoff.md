# Handoff: take `main` into the task branch (step 12 of this cycle)

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval. The person's words for this: whoever merges second takes `main`,
runs the tests and gives the decisions free numbers. This task merges second.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika, head cc739032e7ff0f6fe97bdfaa5e93be44ca8f3f74
- Method: `.the-way/task-cycle/change/SKILL.md`. Read "The renumbering of the task's decisions" in `.the-way/task-cycle/skill/SKILL.md` and follow its steps 1 to 4 exactly (WAY-403). Step 5, the row of *Events*, is the orchestrator's.
- `origin/main` is at 0fb06f6e (PR 280 shared absence, PR 281 camp programs, PR 282 faster Stryker). Merge it into the branch; never rebase, never force-push, push nothing.

## Order

1. Renumber first, in a commit of its own. The map: D-991 -> D-993, D-992 -> D-994, D-993 -> D-995, D-994 -> D-996, D-995 -> D-997, D-996 -> D-998, D-997 -> D-999, D-998 -> D-1000, D-999 -> D-1001. Check it against the logs before you use it. The texts: every file of the branch and the record directory `docs/task-cycles/piec-rzemieslnika/` (also `cycle.md`: rewrite it by your script; you need not read it), as the section gives.
2. Then merge `origin/main`.
3. The saved game: `main` holds `SAVED_GAME_VERSION = 35` with another content than this branch's 35. This branch's becomes 36: the carried versions, the carried documents and their tests follow. Since PR 282 the carried-fields test is one file per older version (`tests/sim/carried-fields-26` to `34`): add the one for 35; the test of the carried-fields versions names what is missing.
4. Camp programs: „Wytwórz” in a camp program must offer and do nothing that needs the furnace (the camp has none). Leave out every recipe with a place of work, by that field and not by the name of the sword: `fitsCamp` in `src/browser/sim/camp-programs.ts`, `carriedAction` in `src/browser/sim/carried-programs.ts`, the pick of targets in `src/browser/view/rule-picks.ts`, and whatever else `main` uses to offer or run a camp „Wytwórz”. Add a test that fails if such an item appears. Then remove from the *Verification* of the camp decision of `main` (the D-992 of `main`) the words that this part is unchecked.
5. Whatever else the two sides break together: the camp programs know nothing of the furnace's actions, conditions, skill and map; check that each closed list of `main` and each of this branch holds what the other added.

## Runs

Before a test run or a build, check that at least 5 GB of memory is free. `npm ci` if the merge changes the lock file, in the background through the queue: `python .runs/heavy/heavy.py -- <command>`. Run all of `tests/sim`, `tests/view`, `tests/balance` and the root `tests/*.test.mjs` through the queue in the background (`--free 10` and 6 processes when at least 10 GB are free, otherwise 2), and `tests/quality` the same way; wait with a loop, not one fixed sleep. A browser run, if the camp pick needs one, is headless and one at a time with at least 6 GB free. Do not run the product's full gate: CI runs it. Run `python -B .the-way/elements/common/foundation_check.py` and `python -B .the-way/instruction-files/check_instructions.py`.

- Your report: `docs/task-cycles/piec-rzemieslnika/reports/merge-report.md`, with the map, the count before and after, every conflict and how it was settled, the foundation entries `main` brought that bear on the parts this change touches, each check with its command and exit code, Unread material, Searches not found or unclear, and your own-work check. Commit by path.
- Your directory for working copies: `.runs/merge/`
