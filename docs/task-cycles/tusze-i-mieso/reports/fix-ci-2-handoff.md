# Handoff — the fix of the red run of all the tests (run 2)

The person who requested this cycle has delegated intermediate choices to the orchestrator.

- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the fix of a review's findings". In place of a findings file you have the failing tests below.
- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso, head 2a8acf257. Do not push.
- Frozen task: `docs/task-cycles/tusze-i-mieso/task.md`. Plan: `docs/task-cycles/tusze-i-mieso/plan.md`. The decisions of the task are D-1310..D-1329 and the ones it corrected.
- Run: https://github.com/mariusznazar/loop2/actions/runs/53002363678. Its log of failed steps is `.runs/orchestrator/run2.log` (the words of each failure; search it for the test's title).
- Report: `docs/task-cycles/tusze-i-mieso/reports/fix-ci-2-report.md`.
- Your directory for working copies: `.runs/fix-ci-2/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

## Failing tests

1. `tests/view/map-lines.test.mjs:859` the page of Las — rozstaje names those to feed, what may not be brought and the reward of its recipe
2. `tests/sim/simulation-inputs.test.mjs:610` no exported function changes its arguments
3. `tests/sim/places.test.mjs:82` a thing of 5 places goes in at 5 free places and not at 4
4. `tests/view/rule-pick-view.test.mjs:534` the seven groups of the pick of an action
5. `tests/view/drawings-list.test.mjs:362` the names of the present data label the groups and their motions
6. `tests/sim/strong-back.test.mjs:160` the gathering, the loot, the list „Wynieś” and „Wolne miejsca w plecaku” take the raised height
7. `tests/sim/program-functions.test.mjs:800` the things of a variable are those that fit every place it stands in
8. `tests/sim/gear-combat.test.mjs:237` the map run takes the gear and the backpack its fight left
9. `tests/sim/gear-combat-wear.test.mjs:328` the map run takes the gear and the backpack the turns of „Załóż” left

For each, first say why it fails. A test that fails also on d12a995ba (the last commit of `main` the branch holds) is not yours to fix: name it. Where the code is wrong against the task or a decision, fix the code; where the test states the state before the task, bring it up to date without weakening what it asserts. Never bend the code or a test so that only this case passes.

## Checks

At least 5 GB of memory free before a test run; tests in 2 processes; wait by a loop, no fixed long sleep; `tests/quality`, `npm ci` and larger batches in the background through `python <the shared queue script of the main checkout> -- <command>`; a trial break of code only with the test meant to catch it; no full gate. Run each test file you touch and each of the nine; then `python -B .the-way/elements/common/foundation_check.py`, ESLint and Prettier on the changed files. One test file a run: `npm test -- <file>`.
