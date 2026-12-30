# Handoff: the one author of task `powrot-z-edycji-reguly`

The person who requested this cycle has delegated intermediate choices to the orchestrator; no
answer you get is that person's approval.

## Stage and method

- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the whole change as the one author".
- Foundation step: `.the-way/task-cycle/skill/foundation_step.md`.
- Worktree and only place you write:
  `the task's worktree`, branch
  `task/powrot-z-edycji-reguly`, base `0614ae2fbf5c4d2dab2285a8aa69570fc0fa5c8d`, the-way pinned at
  `d1746f451396b8a38e49c22eb75156fcd703d8ed`.
- You stop before review. Do not push, do not open a request, do not run the product's gate
  (`npm test`).
- Report: `.runs/task-cycles/powrot-z-edycji-reguly/reports/author-report.md`. The report file is
  the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it.
- `cycle.md` and the other files of the record directory are not yours to read, save this handoff
  and the frozen task.

## The task

`.runs/task-cycles/powrot-z-edycji-reguly/task.md`, read whole. It is in Polish and it is the
requirement. There is no spec and no plan.

Answers of the two questions at start: no trust boundary, no irreversible operation. No open design
choice and no reserved choice were found; a choice of how to make what the task settles is yours,
named in the report.

The task's *Settlements to record* are two decisions, D-1220 and D-1221. The change also alters the
second sentence of D-350 and adds a use to D-499, as *Decisions in play* says. New decision numbers
come only from D-1220 to D-1229 (the human's instruction; other sessions take other numbers).

The note in *Context* about PR 313 asks the final walk over the screens to also check what that
cycle did not look at: on the phone layout the pick of a value in the editing of a rule and the page
of a function; an old save with a map run going on, loaded in the new version; the counters and the
streak after a reload of the page; the reason „{rzecz} tu nie pasuje” in an unfolded rule during a
map run. Fix a small defect you find there, and describe a larger one in the report for the request.
Say for each of these items what you saw, or that it stayed unchecked and why.

Do not raise the version of the saved game. If the change cannot be made without it, return with
`blocked` and say why (another open branch holds version 46).

## Read

Foundation, by identifier:

- Decisions: D-350, D-499, D-987, D-303, D-811, D-288, D-295, D-296, D-306, D-124, D-171, D-173,
  D-1142, D-1143, D-1147, D-1148, D-39, D-40, D-42, D-04. The index of the selection stands in
  `.runs/orch/index.md`.
- Invariants: browser-view-framework, browser-view-token-values, browser-view-focus-outline,
  design-token-contrast, design-token-sources.
- Part map: the entry `browser-view`.
- Glossary: program, program rule, rule group, function, variable, map run, copy, phone layout,
  computer layout.

Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`,
`guidelines/styleguide-browser-view.md`, `guidelines/testing.md`. Also `src/browser/AGENTS.md`, and
for running the game in a browser `.claude/skills/loop2-play/SKILL.md`.

## Rules of this computer (the human's instruction; they bind your subagents too)

Two other sessions work on this computer at the same time and memory is short.

- Before every test run and every build, check that at least 5 GB of memory is free.
- Run tests in 2 processes.
- Wait for a result with a loop that looks for the end of the run, never with one fixed sleep.
- `tests/quality`, `npm ci` and every larger batch of tests run always in the background through
  the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- When you break code on purpose to see a test fail, run only the test meant to catch it.
- Never run the full gate here; CI on the request is the full run.
- One browser at a time, only with at least 6 GB free, without a window (headless).

## Working copies

Your directory for working copies is `.runs/author/`. Copied word for word:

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
