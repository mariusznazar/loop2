# Handoff: fix of the finding of the review of the return step, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the fix of a review's findings: the finding of the findings file, and nothing else.

- Worktree: `the task's worktree` — work from its root. Branch `task/samouczek`; the fix's range starts at the reviewed head `b6fd0e7de7e44438fe1ef927ed3f097232bb0318` (the head now). Commit by path.
- Method: `.the-way/task-cycle/change/SKILL.md`, read whole; your variant in its table is "the fix of a review's findings". Read `fix.md` as the method gives, and a further file only when its step comes. You have no skill tool: a skill is read as a file.
- Findings file: `.runs/task-cycles/samouczek/reports/fix-return-findings.md`. The probe it names stands beside it in `reports/`.
- Frozen task: `.runs/task-cycles/samouczek/task.md` (sha256 2b75d118c2db6a9c).
- The case of `tests/view/hint-frame.test.mjs` the finding names asserts that a control placed before the frame and under its box stays in reach. The requirement settles that expectation otherwise: *To do* 1, last paragraph: „To, nad czym ramka leży, jest poza zasięgiem klawiatury i myszy, dopóki ona stoi, tak jak D-288 daje to wierszom, nad którymi leży okno reguły […], a „✕” ramki jest w zasięgu klawiatury, myszy i dotyku.” Change that expectation, and only what it rests on, to the requirement; keep every other expectation of the case that agrees with it.
- A change of what is out of reach is walked in the running game in both layouts, as `.claude/skills/loop2-play/SKILL.md` gives: hint 1 on Mapy at the card of a map with a character, the name and „Zatrzymaj” of an earning loop under it out of reach and given back at „✕”, and on the screen of a map run and the column of the program that no control a frame does not cover went out of reach. End the local start and remove the browser's files when done.
- Trust boundary: the task's change touches one; the finding does not.
- Report: `.runs/task-cycles/samouczek/reports/fix-return-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/fix-return/`.
- `cycle.md` and the other files of the record directory except those this handoff names are not yours to read.
- Run the focused view test files that draw hints or the screens you affect, one at a time, the size and quality checks, `python -B .the-way/elements/common/foundation_check.py`. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle.

## What to read

Foundation entries, each whole (`foundations/decisions.md`): D-288, D-395, D-482. Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`, and `guidelines/styleguide-browser-view.md`, the rules „Hints of the tutorial”, „Focus does not fall to the page” and „The window of a rule and of a rule group” among them.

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
