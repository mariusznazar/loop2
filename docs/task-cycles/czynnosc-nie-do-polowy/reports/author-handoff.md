# Handoff: author, the whole change

You act on the delegation of the person who requested this task cycle. Your method: `.the-way/task-cycle/change/SKILL.md`, variant "the whole change as the one author". Your stage ends before review. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

- Worktree (work from its root): `the task's worktree`, branch `task/czynnosc-nie-do-polowy`, base `090605bd1`.
- Frozen task, read it whole: `.runs/task-cycles/czynnosc-nie-do-polowy/task.md`. No spec, no plan.
- Report: `.runs/task-cycles/czynnosc-nie-do-polowy/reports/author-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/author/`.

## Answers of the start
- Trust boundary: yes. `src/browser/sim/saved-game.ts` (and `program-check.ts`) take in a saved game; `MOVES` changes there. Keep crafted input refused as today.
- Irreversible operation: no.
- Open design choice: none. How to make what the task settles is yours; name the choices in the report.

## Foundation and guidelines to read
- Decisions: D-18, D-28, D-35, D-83, D-94, D-213, D-393, D-425, D-443, D-992, D-1004, D-1040.
- Invariants: content-identifiers, simulation-import-cycles, simulation-isolation, simulation-inputs, action-in-progress, program-closed-lists, program-world-reference.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`, `guidelines/testing.md`.
- The task's "Settlements to record" are the foundation step, yours with the code: read `.the-way/task-cycle/skill/foundation_step.md`. Number new decisions from D-1070 up, never lower (parallel sessions take lower numbers).
- The new test file needs a part in `foundations/part_map.md`.

## Parallel work on the same files
Three other sessions run now: one changes map temperatures; one adds a `plate` field to the data of actions; one adds one sentence to the rule about new mechanics in `guidelines/coding-simulation-module.md`. Keep your edit of that rule to what the task asks, so the merge stays small.

## Commits
Commit in pieces, each leaving the game unchanged and mergeable on its own. English messages in the form of the repository's log. `git add` by paths only.

## The comparisons the acceptance criteria ask (yours)
- `sweep` before and after, as section "A rebuild of the simulation" of `.claude/skills/loop2-balance/SKILL.md` gives: every reference program, seeds 1-500, identical files. The side before runs on a checkout of `090605bd1` in your working directory.
- The one-off comparison of the camp, old against new. The script stays out of the repository (keep it in your directory until the comparison is done, then keep its copy in the record's `reports/`). State in the report which states were compared.
- Do not run `progression --full`; the orchestrator orders the measurement after the change on GitHub.

## Limits of this computer (binding)
- Before every test run and build, at least 5 GB of memory must be free.
- Tests run in 2 processes at most.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. `sweep` over all programs is such a batch.
- Wait for a result with a loop that checks for it, never a fixed sleep.
- Break code on purpose (a mutation check) only with the test that is to detect it, never the whole suite.
- Do not run the full gate (`npm test`) locally: CI on the request is the gate.
- At most one browser at a time, with at least 6 GB free, headless.

## Working copies
An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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

## Return
Status, commits, one line of check results, the report's path. Questions go to the orchestrator.
