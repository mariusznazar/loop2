# Handoff: fix of the findings of the review of the whole change, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the fix of a review's findings: every finding of the findings file, blocking and Minor, and nothing else.

- Worktree: `the task's worktree` — work from its root. Branch `task/samouczek`; the fix's range starts at the reviewed head `48fc57e416944fb5ad0f39d10dc47036786dc01c` (the head now). Commit by path.
- Method: `.the-way/task-cycle/change/SKILL.md`, read whole; your variant in its table is "the fix of a review's findings". Read `fix.md` as the method gives, and a further file only when its step comes. You have no skill tool: a skill is read as a file.
- Findings file: `.runs/task-cycles/samouczek/reports/fix-whole-findings.md`.
- Frozen task: `.runs/task-cycles/samouczek/task.md` (sha256 2b75d118c2db6a9c). Plan: `.runs/task-cycles/samouczek/plan.md`, its *Choices* and the sections of the slices a finding names. Spec: none.
- Trust boundary: yes — `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`; no finding names them.
- Operation that cannot be undone: none.
- Report: `.runs/task-cycles/samouczek/reports/fix-whole-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/fix-whole/`.
- `cycle.md` and the other files of the record directory except those this handoff names are not yours to read.
- Run focused test files and the checks the findings touch, the view test files that drive what you change one at a time, the size and quality checks and `python -B .the-way/elements/common/foundation_check.py`. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle. The computer is shared with other work of the human.
- M-4 changes *Verification* of foundation entries: write an entry by following `.the-way/elements/decisions/skill/SKILL.md`, read as a file. Keep word for word every sentence a test quotes by a line `decision:`.
- M-8 asks a measure in the running game, as `.claude/skills/loop2-play/SKILL.md` gives; where the finding holds once measured, correct it in the way the styleguide and D-42 allow with no value outside the design tokens, and where it does not, answer it with the measure.
- A change of what a screen does is walked in the running game in both layouts as the method gives; end the local start and remove the browser's files when done.

## What to read

Foundation entries, each whole, by identifier (`foundations/decisions.md`): D-04, D-40, D-42, D-207, D-267, D-280, D-285, D-313, D-337, D-395, D-407, D-421, D-425, D-450, D-482. Invariants (`foundations/invariants.md`): `content-identifiers`, `design-token-contrast`, `browser-view-token-values`, `uncaught-failure-game-state`, `function-and-file-size`. Part map: the entry `browser-view`.

Guideline files, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `src/browser/AGENTS.md`. Where your reading tool caps a page, read the following pages.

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
