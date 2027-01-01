# Handoff: executor-b

The person who requested this cycle has delegated intermediate choices to the orchestrator.

- You make: a slice of the task, part B: items 7, 8 and 16 of "To do" in the task. Method: `.the-way/task-cycle/change/SKILL.md` (variant "a slice, or the retry of a slice"), read from your own worktree. There is no plan document: this handoff is the slice's section. Three parts run at the same time.
- Task worktree: .runs/worktrees/porzadek-po-calej-podrozy
- Your worktree: create it with `git -C .runs/worktrees/porzadek-po-calej-podrozy worktree add -b wip/porzadek-b .runs/worktrees/porzadek-po-calej-podrozy/.runs/executor-b/wt 99facb88304c40e60d2d9b2017e404be195c6f6a`, then `git submodule update --init -- .the-way` inside it, and work from its root. Commit there, by path, English messages in the style of the history. Do not push.
- Frozen task (read whole, change only your items): .runs/worktrees/porzadek-po-calej-podrozy/.runs/task-cycles/porzadek-po-calej-podrozy/task.md
- Review result the item codes refer to: .runs/przeglad-porzadku-podrozy/wynik.md
- Foundation entries to read whole: D-320, D-118, D-41, D-1476, and the invariants and part-map entries of the parts you touch.
- Guidelines to read whole: guidelines/coding.md, coding-browser-module.md, testing.md, styleguide-browser-view.md, src/browser/AGENTS.md; to run the game .claude/skills/loop2-play/SKILL.md
- Your files: src/browser/view/scene-picture.ts, scene-readings.ts, map-card.tsx, src/browser/run-screen.css, tests/view/**. The other parts own the other files; do not edit theirs (part A: simulation rules and their view callers; part B: scene-picture, scene-readings, map-card, run-screen.css, tests/view; part C: foundation, loop2-play skill, test `decision:` lines). If your item cannot be done without editing another part's file, say so in the report.
- Item 8 is looked at in the running game on the computer layout, on a map and on a journey, also on the tile with the longest description; check that the phone layout is unchanged. Read `.the-way/task-cycle/change/ui_check.md` and follow it. The request must show four screenshots (the card with the shortest and with the longest description, on a map and on a journey): put them where the foundation settles screenshots and give their addresses in the report. Browser: headless, one at a time, only with at least 6 GB of memory free.
- Acceptance: the same seed gives the same result and events; the saved state's shape and version (57) do not change; no text or look changes except those of items 7 and 8.
- Memory and tests: before every test run and build check that at least 5 GB of memory is free; run tests in 2 processes; wait for a result with a loop, never a fixed sleep; `npm ci`, `tests/quality` and larger batches of tests always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. Never run all tests or the whole directories tests/sim or tests/view locally. Break code on purpose only together with the test meant to catch it.
- Questions go to the orchestrator (return them), never to the human.
- Report path: .runs/worktrees/porzadek-po-calej-podrozy/.runs/task-cycles/porzadek-po-calej-podrozy/reports/executor-b-report.md . The report is the input of the cycle's script `task-cycle/remarks_check.py`, so write it as a file.
- Your directory for working copies: `.runs/executor-b/` of the task worktree. Do not read the cycle record or other agents' files there.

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
