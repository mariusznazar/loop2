# Handoff — the one author

The person who requested this cycle delegated intermediate choices to the orchestrator. Never call an answer that person's approval.

- Worktree (work from its root, never cd to the main checkout): the task's worktree
- Branch: task/spojne-ikony, base 5bf7a58e518c6e2c92d1a96e7e9312ed1278b7a8. Commit on it; do not push.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the whole change as the one author". Read it whole.
- Foundation step: `.the-way/task-cycle/skill/foundation_step.md`, read whole.
- Frozen task: `.runs/task-cycles/spojne-ikony/task.md` — read whole.
- Drawings (read-only, outside the repository): `the file of accepted drawings beside the task's note`. All choices of looks are made: take the drawings as they are, draw nothing new.
- Your directory for working copies: `.runs/author/`. Report: `.runs/task-cycles/spojne-ikony/reports/author-report.md`. That report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it; where the write is refused, return the report whole as your answer.
- Do not read `cycle.md` or other files of the record directory beyond those named here.

## Start of the cycle

- Trust boundary: yes — `assets/icons/**` (part map). Open design choice: none. Irreversible operation: no.
- How to code what the task settles is your choice; name it in the report.

## Copied from the skill of the cycle, "Working copies"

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

- Decisions of `foundations/decisions.md` (the log is large: read by number, not whole): D-27, D-40, D-43, D-70, D-291, D-320, D-322, D-325, D-365, D-416, D-418, D-446, D-512, D-535, D-543, D-601, and any other your work touches (search the log for "icon").
- Invariants: icon-file-content, icon-credits, loop2-container-icons, browser-view-token-values, design-token-contrast, design-token-sources.
- Guidelines, each whole: guidelines/coding.md, guidelines/coding-browser-module.md, guidelines/coding-content-data.md, guidelines/coding-simulation-module.md, guidelines/styleguide-browser-view.md, guidelines/testing.md. Also src/browser/AGENTS.md.
- Skills, read as files: .claude/skills/loop2-scene-art/SKILL.md (the task extends it), .claude/skills/loop2-play/SKILL.md (to run and screenshot the game).

## Binding answers

- New decisions are numbered from D-1060 up (three other cycles run in parallel).
- Rows 1–10 of *Settlements to record* are yours to write.
- The task postpones some things (*Out of scope*); never write their names into any file of the repository.
- Parallel cycles: loop2-mroz, loop2-luki-w-testach (may also change tests/view/icons.test.mjs) and loop2-koliste-zaleznosci. Keep your edit of that test as local as the task allows. Whether the fight task (`loop2-walka-z-zapowiedzia`) has merged decides point 7 of *To do*: check `origin/main` yourself.

## Rules of this computer (the human's, binding)

- Before every run of tests or a build, check that at least 5 GB of memory is free.
- Tests run in 2 processes.
- Wait for a result by a loop that checks for it, never by a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script of this computer> -- <command>`.
- Breaking code on trial runs only with the test that is to detect it.
- Do not run the full gate locally; CI on the request is enough. Run the focused tests of your change.
- One browser at a time, headless, only with at least 6 GB free; close it after the check.

## UI check and screenshots

The request shows screenshots from the game on a phone layout and on a computer layout. Per D-418 they go to the public repository `mariusznazar/screenshots`, directory `loop2/spojne-ikony/`, on its branch `loop2/spojne-ikony`, never `main`; pushing there is allowed. Cover at least: the pick of actions with an unavailable action, a program rule, „Teraz”/„Potem” with the badge over the head, the circle of the map with an animal (dimmed too), the chest/character screen, Wiedza. Look at each screenshot yourself. Give in the report the embed link of each (link to the file at a commit with `?raw=true`).
