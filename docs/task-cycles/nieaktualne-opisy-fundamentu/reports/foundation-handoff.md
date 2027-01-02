# Handoff — the agent of the plan's Foundation entries

You are one agent of a task cycle of the-way. The orchestrator holds the delegation of the person
who requested the cycle; no answer you get is that person's approval.

## Worktree and method

- Worktree (work from its root): `the task's worktree`
- Your stage: the foundation step, `.the-way/task-cycle/skill/foundation_step.md`, read whole; read
  the `SKILL.md` of an element when you write an entry of it. The commits follow the repository's
  git rules (English message, emoji as in `git log`, `git add` by path).
- Base of your range: `060e67a257e53a32bf246bc86064997242bb5867`, branch
  `task/nieaktualne-opisy-fundamentu`. No spec.
- `cycle.md` and other files of the record are not yours to read, save those named here.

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

Your directory: `.runs/foundation/`.

## Write these two, and nothing else

The two rows of *Settlements to record* of the frozen task
`docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` (section *Settlements to record*, and for
their sources *To do* 6 and *To do* 8, point loop2#207-2):

1. Row 1 — a rule of `guidelines/styleguide-browser-view.md`, for the whole browser view: a number
   is joined to its unit or noun by a no-break space. The code that does it:
   `src/browser/view/knowledge-card-facts.ts`. Written as the rules of that file are written; read
   the file whole.
2. Row 2 — an environment fact in `foundations/environment_facts.md`, with the sources and
   quotations *To do* 6 gives (open each source and check the quotations word for word). The
   existing fact `cloudflare-origin-cache-control` stays; D-660's *Based on* is changed by a later
   slice, not by you.

Do not touch D-207, D-208, D-239, D-247, D-404 or the invariant `new-account-first-pass`. A new
decision, should one be needed, is numbered from D-1675. The repository is public: no private path
or note title in a file or a commit message.

## Checks

`python -B .the-way/elements/common/foundation_check.py`. Do not run the whole test gate.

## Report

`docs/task-cycles/nieaktualne-opisy-fundamentu/reports/foundation-report.md`, as the foundation
step and `.the-way/task-cycle/change/SKILL.md` give a report (status, commits, checks with command
and exit code, for each entry its meaning in English and in Polish and its mark, **Unread
material**, **Searches not found or unclear**, **Other places that state what changed**, own-work
check, working copies). The report file is the input of the cycle's scripts, so write it as a file.
