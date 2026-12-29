# Handoff: fix of the Minor findings of the review of the whole change

- Method: .the-way/task-cycle/change/SKILL.md (read it whole). Your variant: "the fix of a review's
  findings".
- Findings file: reports/review-whole-findings.md (.runs/task-cycles/czekaj-na-komplet/reports/review-whole-findings.md).
  Fix all 17. The review's report, which you may read: reports/review-whole-report.md.
- The range of your fix runs from e9ed291ed.
- Frozen task: .runs/task-cycles/czekaj-na-komplet/task.md - read the points a finding touches.
- Foundation entries are written only as the element's SKILL.md gives
  (.the-way/elements/decisions/...); read it when you change one. D-1022 keeps its number for now.
- Guidelines: guidelines/coding.md, coding-simulation-module.md, coding-saved-game.md,
  coding-browser-module.md, testing.md, styleguide-browser-view.md (the passages you touch),
  src/browser/AGENTS.md.
- Finding 1: the task's point 13 gives the words of the waiting part of a loop's line and D-246 fixes
  the words of a stopped line; settle it by the smallest change that keeps the code and the decision
  agreeing, and name your choice.
- Checks: build, the focused test files of what you change (2 processes), foundation_check.py, the
  size test and guideline tables test through the queue, eslint and prettier on changed files. No
  StrykerJS, no full gate. A change of looks needs a walk in the browser (finding 16).

## Common to every stage of this cycle

- The person who requested the cycle delegated intermediate choices to the orchestrator; send
  questions back to it, never to the human, and never start the next stage.
- Worktree, work from its root and in no other checkout: the task's worktree
- Branch: task/czekaj-na-komplet; task base: b36ae9aa2; product git rules: commit explicit paths
  (never `git add -A`), English messages in the style of the existing commits
  (`type(scope): :gitmoji: text`), do not push. Never use `git stash`.
- Frozen task: .runs/task-cycles/czekaj-na-komplet/task.md ; plan: .runs/task-cycles/czekaj-na-komplet/plan.md
  (read only the sections and passages this handoff names, unless your method says to read whole).
- A trust boundary is touched by this task (the saved game read from outside); no operation that
  cannot be undone.
- Do not read cycle.md or other files of the record directory unless this handoff names them.
- Name of your directory for working copies: .runs/fix-whole/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/fix-whole-report.md - it is the input of the
  cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.

## This computer (three sessions work on it at once)

- Never run the full gate or `npm test`; only the focused checks named for you.
- Every test run uses at most 2 test processes (`--test-concurrency=2`; never `--free 10` with 6).
  Before any test run or build at least 5 GB of memory must be free.
- `tests/quality`, `npm ci` and any larger batch of tests run through the shared queue, in the
  background: `python the shared queue script of this computer -- <command>` (a build or a small
  focused run may go through it too). Wait for a result with a loop on the output, not a fixed sleep.
- A browser: one at a time, only with at least 6 GB free, headless (no window). Close it after.
- node_modules is installed in the worktree.

## Working copies (word for word from the cycle's skill)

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
