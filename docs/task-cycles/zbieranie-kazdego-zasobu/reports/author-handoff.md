# Handoff — author (the whole change as the one author)

The person who requested this cycle delegated intermediate choices to the orchestrator. You make one whole task of the product loop2.

- Worktree (your root for every command and every skill file): the task's worktree — branch task/zbieranie-kazdego-zasobu, base 6f6a61a55630a9040c569eef856aa2a69e2d89d0. Other worktrees are other people's work: read only. The pin of .the-way is 49639a422dcbe4d2b8e4b1ed68c20b922b8250ad.
- Method: .the-way/task-cycle/change/SKILL.md, variant "the whole change as the one author". The foundation step: .the-way/task-cycle/skill/foundation_step.md, read whole. Do not call skills; read their files.
- Frozen task (read whole): .runs/task-cycles/zbieranie-kazdego-zasobu/task.md. There is no spec and no plan.
- Answers of the start: trust boundary yes (`src/browser/drawings/*.png`, `scripts/drawings.mjs`, both touched by removing the trial movement); irreversible operation no. No open design choice: the task's "Questions carried to cycle" are yours to settle, name each choice in your report.
- Directory for your working copies: .runs/author/
- Report: .runs/task-cycles/zbieranie-kazdego-zasobu/reports/author-report.md. It is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it as a file.
- Other files of .runs/task-cycles/zbieranie-kazdego-zasobu/ (cycle.md, other reports) are not yours to read.

## Working copies (word for word from the cycle's rules)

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

## What to read

- Guidelines, each whole: guidelines/coding.md, guidelines/coding-browser-module.md, guidelines/coding-content-data.md, guidelines/coding-node-script.md (the trial removal edits scripts/drawings.mjs), guidelines/testing.md, guidelines/styleguide-browser-view.md; src/browser/AGENTS.md; .claude/skills/loop2-scene-art/SKILL.md (section "Movements" above all); .claude/skills/loop2-play/SKILL.md to run and watch the game.
- Foundation (select and read entries as "Reading the foundation" in .the-way/elements/common/way_of_working.md says): decisions D-18, D-271, D-316, D-317, D-318, D-319, D-349, D-364, D-365, D-366, D-415, D-418, D-419, D-532, D-540, D-600, D-710, D-711, D-720; invariants scene-picture-coverage, browser-view-token-values, content-identifiers, application-build-drawings, function-and-file-size; the part-map entries of browser-view, simulation, build-tools and agent-workflow.

## Settlements and projected entries

The task's "Settlements to record" (both rows) and what its "Decisions in play" says this task writes. New decisions, if any are needed, take numbers D-850 to D-869 only. Parallel work: landscapes, successors of today's props, and soon the movements of the other actions and of fighting. Keep the gathering movements in their own file, src/browser/sim/data/movements-gathering.ts, as the task says, and keep changes to shared files narrow.

## The human's constraints for this computer (binding)

- Memory is nearly full. Before every test run and every build check that at least 5 GB of memory is free (PowerShell: (Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB). If less, wait and check again.
- Tests run in at most 2 processes at once (for node --test: --test-concurrency=2). Do not run the full gate (`npm test`) locally; CI on the request is the gate. Run focused tests of what you change, and the checks of code quality and types for the files you touch where they can run alone.
- One browser at a time, headless, only with at least 6 GB free. Close it when done. Do not leave servers running.

## The look and the movements

Judge the movements in the running game at 1× as the task's Acceptance criteria say (all seven resources, „Zbierz” and „Obchód”, both characters, both scene sizes; „Obchód” on a map with six resources with a lit campfire; an animal attacking while the character stands on the other side). If the graphics card does not draw in a headless browser, say so and what you could check instead.

The human asked for a recording of the movements in the request's description: all movements side by side, in motion, on both characters (D-415). Make an animated image (GIF or animated PNG; no new dependency in the repository) and publish it, with the screenshots, where D-418 and D-419 settle (repository mariusznazar/screenshots, directory loop2/zbieranie-kazdego-zasobu/, branch loop2/zbieranie-kazdego-zasobu, never main). Your report gives the markdown embed links by commit. No image file enters the loop2 repository or the record. That push is the only push you make; do not push the task branch and do not open a request.

## Questions

Send questions back to the orchestrator by returning, as the method says. Never contact the human.
