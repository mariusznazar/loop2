# Handoff: renumber the task's decision and merge main

- Method: .the-way/task-cycle/change/SKILL.md, and the section "The renumbering of the task's
  decisions" of .the-way/task-cycle/skill/SKILL.md (read it whole).
- You work ONLY in the second worktree
  .runs/merge-wt, on the branch
  task/czekaj-na-komplet-merge (this replaces the worktree and branch named below). A mutation run is
  reading the first worktree: change no tracked file there. Run the-way's scripts from the first
  worktree's `.the-way` with your worktree as the current directory, or initialize the submodule in yours
  (`git submodule update --init -- .the-way`). The record (.runs/task-cycles/czekaj-na-komplet/ in the
  first worktree) is where you write your report; apply the renumbering pass to its files too.
- Step 1: main holds D-1021 (another task's). Renumber this task's D-1021 to the next free number on
  origin/main (D-1022 expected; check), one pass, foundation_check, commit alone.
- Step 2: merge origin/main (459233816, PR 290 "furnace things") into the branch. It took saved game
  version 39. This task's version becomes 40: main's version 39 is the newest older version to carry
  over. Rename and add the kept document and fields test of the previous version accordingly (main has
  carried-document-38 / carried-fields-38 for version 38; this task needs the same pair for 39, and its
  waiting-loop shape is version 40). Follow guidelines/coding-saved-game.md for a new version. Keep both
  sides' behaviour; `waitForAll` must be required or carried exactly as the guideline gives for version
  39 saves. Foundation texts that say version 39 for this task's change must say 40.
- Step 3: check `git diff` of the merge for places where the two sides no longer hold together (the
  furnace things bring new take items: the whole set and the camp uses must treat them as the others).
- Checks: build, `node --test --test-concurrency=2` over tests/sim and tests/view through the shared
  queue with at least 5 GB free, foundation_check.py, the size and guideline tables tests, eslint and
  prettier on changed files. node_modules: your worktree lies inside the first one, so Node resolves the
  first one's; if a tool needs its own, run `npm ci` through the queue in yours. No full gate, no
  StrykerJS, nothing pushed.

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
- Name of your directory for working copies: .runs/merge/
- Report file: .runs/task-cycles/czekaj-na-komplet/reports/merge-report.md - it is the input of the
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
