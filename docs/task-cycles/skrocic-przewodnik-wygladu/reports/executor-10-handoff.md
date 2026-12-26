# Handoff — executor of slice 10

You execute one slice of a task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator: your questions go to me, never to a human.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Read it whole; a file it names only when its step comes.
- Stage and boundary: make slice 10 below, commit it on the current branch, stop. No other slice, no push.
- Base of the slice: 120283a2a873ce6a5dd5e8f0db6db6aaef847478. Frozen task: `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md` (read the passages your Read names). Plan: `.runs/task-cycles/skrocic-przewodnik-wygladu/plan.md` (your section is copied below; do not read the rest unless it sends you there). No spec.
- Trust boundary: no. Operation that cannot be undone: no. No slice of this plan changes what a user sees: walk nothing and start no browser.
- Your directory for working copies: `.runs/executor-10/`
- Report: `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/executor-10-report.md`. It is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md` or other agents' handoffs and reports (the list of removed sentences, where your section names it, is yours to search and extend).
- Dependencies are installed (`npm ci` done).
- Git: add files by path, never `git add -A`; commit message in English, in the form of the repository's commits (type, gitmoji code, subject), ending with a line `Co-Authored-By: Claude Haiku 5.5 <noreply@anthropic.com>`.

## Limits on running checks

- Before every test run, at least 5 GB of memory must be free.
- At most 2 test processes at once.
- Tests under `tests/quality` and larger packs always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- No full gate on this computer.

## Current ranges in `foundations/decisions.md`

These hold now and replace the ranges of the copied section where they differ: D-32 542-556 · D-45 5545-5559

Ranges of `guidelines/styleguide-browser-view.md` in the section are those of the plan's base 238c6ce5; earlier slices moved lines, so find your rules by their headings.

## Your section of the plan, word for word

### Slice 10 — comments of the kitchen-sink page that point at reasons the styleguide no longer holds

- **Goal:** In `src/browser/kitchen-sink/` a comment that says the reasons why a state does not apply stand "in the words of the styleguide's rule" no longer points at the styleguide where, after slices 2 and 3 shortened „States of shared controls”, the reason stands on the page alone; the reasons themselves, the texts the page shows and the numbers of decisions in the comments stay. At the plan's base five comments say so: one in `run-control-samples.tsx`, one in `sample-parts.tsx` and three in `tile-kind-samples.tsx`. For each the slice compares the reasons it heads with the rule as it now stands; a comment whose reasons all still stand in the rule stays. Comments that name the rule „States of shared controls” for its list of the seven states stay true and stay. Nothing but comments changes in `src/`.
- **Change:** `src/browser/kitchen-sink/run-control-samples.tsx` · `src/browser/kitchen-sink/sample-parts.tsx` · `src/browser/kitchen-sink/tile-kind-samples.tsx`
- **Read:** `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:48-48` item 7 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:53-57` Acceptance criteria ·
  `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/coding-browser-api-client.md` ·
  `src/browser/AGENTS.md` ·
  `foundations/part_map.md:3-35` browser-view ·
  `foundations/decisions.md:542-555` D-32 ·
  `foundations/decisions.md:5545-5558` D-45
- **Model:** cheaper
- **Risk:** none
- **Checks:** `git grep -n -i -E "styleguide" -- src/browser/kitchen-sink`, each hit read against the rule · `git diff` of the three files, showing changed comment lines alone · `node node_modules/prettier/bin/prettier.cjs --check --no-config --no-editorconfig --ignore-path .gitignore src/browser/kitchen-sink/run-control-samples.tsx src/browser/kitchen-sink/sample-parts.tsx src/browser/kitchen-sink/tile-kind-samples.tsx` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 3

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
