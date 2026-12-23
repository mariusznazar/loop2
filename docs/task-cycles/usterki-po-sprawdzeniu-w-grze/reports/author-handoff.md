# Handoff: author — the whole change as the one author

You are the one author of this change. The person who requested the cycle delegated intermediate choices to the orchestrator; no answer of mine is that person's approval.

- Worktree (work only here): the task's worktree
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the whole change as the one author". The foundation step is yours: also read whole `.the-way/task-cycle/skill/foundation_step.md`.
- Frozen task: `.runs/task-cycles/usterki-po-sprawdzeniu-w-grze/task.md` (read whole). Its source check with steps and heights: `.runs/task-cycles/usterki-po-sprawdzeniu-w-grze/the source check note in the author's backlog (not copied)` (section "Potwierdzone usterki").
- Branch `task/usterki-po-sprawdzeniu-w-grze`, base 31fa7b98. No spec, no plan. Commit, do not push.
- Trust boundary: no. Irreversible operation: no. Tests failing on the base: none.
- Directory for your working copies: `.runs/author/`. Report: `.runs/task-cycles/usterki-po-sprawdzeniu-w-grze/reports/author-report.md` — this file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Other files of `.runs/task-cycles/usterki-po-sprawdzeniu-w-grze/` (cycle.md, other reports) are not yours to read.

## Read
- Foundation, `foundations/decisions.md`: D-529, D-536, D-482, D-526, D-286, D-546, D-402, D-42, D-43, D-47, D-396, D-500 (print them with `.the-way/elements/common/decision_index.py --decision ...` or read the entries). Find and read any other entry your work reaches, and name the reach.
- `foundations/invariants.md`: browser-view-focus-outline, browser-view-token-values, browser-view-framework.
- Guidelines, each whole: `guidelines/styleguide-browser-view.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`.
- `src/browser/AGENTS.md`, `.claude/skills/loop2-play/SKILL.md`.

## Order and task specifics
1. Before any code change, run the game and confirm the focus conclusions of the task's section "Sprawdzenia zlecone do dokumentu", point 1. If what you see differs so that *To do* would change, return `questions` with no code change.
2. In the same "before" start take the screenshots of the three places the acceptance criteria name (reset window, loss sentence beside a hint, ring on the pace switch), computer and phone as useful; take the "after" ones when done. Show them by the skill's section "Show a screenshot to the human" (cycle directory name: usterki-po-sprawdzeniu-w-grze) and put the links in your report.
3. The acceptance criteria that only ask to look and record (keyboard entry into two other screens; the seven behaviours of pull request #235, position 1) are yours: put each result, also "not seen" with the reason, into the report. Describe a defect found there; do not fix it.
4. Q5: measure the worst case of the reset window at 360 x 740 once, choose one phone layout, and put the measurement into the report.

## Parallel work and runs
- Other cycles run in other worktrees (a new three.js scene; a fix of saving after a lost response, pull request #234). Do not touch their worktrees; whoever merges later merges main.
- You may run Node tests in the background without asking, one run at a time. Do not run the full gate (`npm test` without a path) — CI on the pull request stands for it. Run long commands with run_in_background.
- Name your Playwright CLI session `-s=usterki` so it does not collide with another session's browser; end your local start with `npm run local:stop` from this worktree.
- "Before you return" rule of working copies, word for word:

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
