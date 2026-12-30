# Handoff: the one author of task druga-mapa-z-potrawa

You make the whole change as the one author of a change without a plan (the row "the whole change as the one author" of the method). The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the orchestrator is that person's approval.

- Worktree (your root, every command runs from here): the task's worktree, branch task/druga-mapa-z-potrawa, base e35c7bcb0.
- Method: .the-way/task-cycle/change/SKILL.md (read it whole).
- Foundation step: .the-way/task-cycle/skill/foundation_step.md (read it whole). The settlement to record is the one row of the task's "Settlements to record"; also what its "Decisions in play" says changes. New decisions take numbers from D-1300 to D-1309 and no other (other sessions use other numbers).
- Task (frozen, read whole): .runs/task-cycles/druga-mapa-z-potrawa/task.md
- Spec and plan: none. Answers at start: no trust boundary, no operation that cannot be undone, no human action.
- Your working copies: .runs/author/
- Report: .runs/task-cycles/druga-mapa-z-potrawa/reports/author-report.md. The report file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it), so write it; if the write is refused, return the whole report as your answer.
- cycle.md and the other files of the record directory are not yours to read, save this handoff and task.md.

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

## What to read

- Decisions (foundations/decisions.md), each whole where you change it, go against it or its sentence leaves open what to do: D-133, D-136, D-187, D-314, D-327, D-427, D-428, D-429, D-438, D-448, D-449, D-466, D-468, D-477, D-479, D-542, D-620, D-621, D-622, D-982, D-1016, D-1023, D-1029, D-1161, D-1290, D-1291, D-1292. You change the sentences of D-466 and the *Verification* of D-542, D-1290 and D-1291.
- Invariants (foundations/invariants.md): content-identifiers, former-identifiers, instrument-game-agreement, balance-instrument-file-writes, balance-instrument-repeatability, balance-instrument-threads, scene-picture-coverage, cross-part-imports, function-and-file-size, new-mechanic-entries, tracked-file-private-paths, tracked-file-private-names.
- Part map (foundations/part_map.md): simulation, balance-tools, agent-workflow, browser-view.
- Guidelines, each whole: guidelines/coding.md, guidelines/testing.md, guidelines/coding-content-data.md; guidelines/coding-balance-instrument.md only if you change code of balance/; guidelines/styleguide-browser-view.md before you change any file of browser-view (tests/view/ included).
- Project skills, read as files: .claude/skills/loop2-balance/SKILL.md, .claude/skills/loop2-scene-art/SKILL.md, .claude/skills/loop2-play/SKILL.md. AGENTS.md of the root.
- The numbers probe of the task (scripts and results, not the instrument): .runs/refine/druga-mapa/ (read only; do not write there). The mocks are makiety/miejsce.png and makiety/pora_i_pogoda.png there, variant a). The task also names install.py there for the two programs.
- The first map that asks for a dish came with the change just before the base; its author report is a useful example of what tests a new map touches: `git show 009e283da:docs/task-cycles/mapy-z-potrawa/reports/author-report.md`.

## Measurements

The orchestrator orders the measurements of the acceptance criteria on GitHub after you return. Before that, refine the two programs with the cheap modes of the instrument (sweep, trace, loop, check-map) or your own probe in your working copy, as the task asks. Where you have to pick the map's numbers by a result (an attempt of the acceptance criteria), you may order the run on GitHub yourself as the skill loop2-balance gives it; pushing the task branch is then allowed, never a force push. Otherwise do not push. In your report give the two program identifiers, which one holds the dish, the flags of the runs the orchestrator has to order and what their results have to show, and whether the instrument brings the ingredients of 4 soups.

## Screenshot

The change adds a landscape, so the appearance is checked (.the-way/task-cycle/change/ui_check.md): the scene of the new map and its page, on the computer and the phone layout.

## Rules of this computer (the user's)

- Before every test run and build check that at least 5 GB of memory is free. Tests run in 2 processes. Wait for a result with a loop that checks it, never a fixed sleep.
- tests/quality, npm ci and larger test packs always run in the background through the shared queue: python .runs/heavy/heavy.py -- <command> (also for any agent you would start).
- The orchestrator already started `npm ci` in this worktree through that queue (log: .runs/task-cycles/druga-mapa-z-potrawa/npm-ci.log); wait until it ends before you build.
- Break code on purpose only together with the test that has to catch it, running that test alone.
- Do not run the full gate (npm test) here; CI on the request runs it.
- One browser at a time, with at least 6 GB free, headless.
- Other sessions work beside you in other worktrees; touch only your worktree. Never use git stash.
- Do not raise the version of the saved game. If the change turns out to need a new version, return a question.
- Commits: message in English, in the style of the repository's log, git add by explicit paths.
