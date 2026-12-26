# Handoff — the one author

Delegation: the person who requested this cycle delegated intermediate choices to the orchestrator; questions go to the orchestrator, never to the human.

- Worktree (work from its root): the task's worktree, branch task/usunac-obrazki-schylania, base e0543db6.
- Method: `.the-way/task-cycle/change/SKILL.md`; your variant: "the whole change as the one author". The foundation step: `.the-way/task-cycle/skill/foundation_step.md`.
- Frozen task (read whole): `.runs/task-cycles/usunac-obrazki-schylania/task.md`. No spec, no plan.
- Step 4 answers: trust boundary YES — the part map names `assets/sprites/**` (files from outside); the change deletes two files there and must leave every other file there byte-identical. Irreversible operation: no.
- Foundation to read whole: D-539, D-710 (both change, as *Decisions in play* gives), D-552, D-600, D-711, D-720; invariant `scene-picture-coverage`. Part map: `browser-view`, `simulation`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-node-script.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`; `src/browser/AGENTS.md`; `.claude/skills/loop2-scene-art/SKILL.md`.
- Settlement row 1 of the task goes to the skill `loop2-scene-art` (both copies, byte-identical).
- New decision numbers, only if needed: D-933 to D-949.
- Directory for working copies: `.runs/author/`. Report: `.runs/task-cycles/usunac-obrazki-schylania/reports/author-report.md` (the report file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it).
- `cycle.md` and the other files of the record directory are not yours to read, save the ones this handoff names.

## Machine limits (binding)

- Before every test run or build check that at least 5 GB of memory is free. Run tests with at most 2 processes at once.
- `tests/quality`, `npm ci` and larger batches of tests always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Do not run the full gate locally (`npm test` whole); CI on the request is the gate. Run the focused tests the change touches.
- A browser only one at a time, with at least 6 GB free, headless.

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
