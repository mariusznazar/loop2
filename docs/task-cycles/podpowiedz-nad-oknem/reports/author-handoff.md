# Handoff: the one author

The human who requested this cycle delegated intermediate choices to the orchestrator; do not ask the human, send questions to the orchestrator.

- Worktree (work from its root, never cd to the main checkout): the task's worktree
- Method: .the-way/task-cycle/change/SKILL.md, variant "the whole change as the one author". Read it whole.
- Stage and boundary: make the change with its foundation entry, commit, return before review. No push, no request.
- Frozen task (read whole): .runs/task-cycles/podpowiedz-nad-oknem/task.md. Its status line in the body is the task's status.
- Base commit: 438d77006b45b9772dfb68032dd9ed23ab12b7b2
- Answers at start: trust boundary no; irreversible operation no.
- Your directory for working copies: .runs/author/
- Report: .runs/task-cycles/podpowiedz-nad-oknem/reports/author-report.md. The report file is the input of the cycle's script task-cycle/remarks_check.py, so write it as a file. Other files of .runs/task-cycles/podpowiedz-nad-oknem are not yours to read, save this handoff and task.md.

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

## Read
- src/browser/AGENTS.md
- guidelines/coding.md, coding-browser-module.md, coding-simulation-module.md, coding-saved-game.md, testing.md, styleguide-browser-view.md (each whole)
- foundations/decisions.md entries D-482, D-529, D-1100, the entry of the menu "Konto" near line 5033 and of the shared menu button near line 6051; others you find by need.

## What the orchestrator found (verify, do not trust blindly)
- Cause: the blocks over the screen close at a click outside them, through a document click listener in src/browser/view/over-screen.tsx (capture phase); the hint of the tutorial is drawn into the body, so its buttons are "outside". The menu "Konto" (menu-bar.tsx) and the menu "more" (controls/react-more-menu.tsx) have their own listeners of the same shape.
- The task asks for one fix in a common place, not one per window. OverScreen is the common place of the windows; for the two menus too, one shared predicate (for instance beside controls/tutorial-reach.ts) is preferred over three copies of the rule. The hint's window control (react-tutorial-window.tsx) counts as a hint too.
- Escape: with a block open, Escape closes the block first and the hint only at the next (D-529). That is settled; do not change it.
- D-1100 and the menus' entries say they close on a click outside; a press on a hint becomes an exception that binds later work. Record it in the foundation as small as possible (project skill the-way-record-decision, read as a file under .claude/skills and .the-way; a new number starts at D-1130). The human asks for new decisions only where needed.
- The request's description must list the windows and menus checked and say which behaved the same: put that list in your report. OverScreen users: chest-grid, credits-section, knowledge-kind-tab, map-card, resurrection-plaque.
- A test must hold the acceptance criterion with the big map window open: the hint stands, "Rozumiem" closes it, the window stays. Each acceptance criterion needs its test; the cooksAt test must fail when cooksAt (src/browser/sim/camp-pick.ts, used in waited-things.ts) always returns true at that use.
- Another cycle (pierwsza-mapa-kucharza) changes many files of the game rules in parallel: keep the change small.

## Binding limits of the human on this computer
- Do not run whole directories tests/sim or tests/view, only named test files. Do not run the full gate (npm test); CI on the request runs all tests.
- Before any test or build check that at least 5 GB of memory is free; run tests in 2 processes; wait for a result with a loop, not a fixed sleep.
- tests/quality, npm ci and larger batches of tests always in the background through the shared queue: python .runs/heavy/heavy.py of the main checkout -- <command>
- Break code on purpose only while running the test meant to catch it.
- Browser: one at a time, at least 6 GB free, headless.
