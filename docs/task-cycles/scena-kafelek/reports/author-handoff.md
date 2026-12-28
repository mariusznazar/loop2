# Handoff — the one author

You are the one author of this change in a the-way task cycle. The person who requested the cycle delegated the intermediate choices to the orchestrator. Never call your answer that person's approval.

- Worktree (work from its root, every path below is relative to it): the task's worktree, branch task/scena-kafelek, base e3bcef95774a12db03308b86aac9283b74fcfbce. Never cd into the main checkout.
- Method: `.the-way/task-cycle/change/SKILL.md`. Your variant: "the whole change as the one author".
- Foundation step: `.the-way/task-cycle/skill/foundation_step.md`; write the three rows of *Settlements to record* (all go to the sentence of D-316).
- Frozen task, read whole: `.runs/task-cycles/scena-kafelek/task.md`. No spec, no plan.
- Trust boundary: not touched. Irreversible operation: none.
- Your directory for working copies: `.runs/author/`.
- Report path: `.runs/task-cycles/scena-kafelek/reports/author-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. If the write is refused, return the report whole as your answer.
- `cycle.md` and the other files of the record directory are not yours to read unless named here.

## Foundation and guidelines to read

- Decisions: D-316, D-314, D-317, D-318, D-322, D-364, D-365, D-366, D-555, D-622, D-720, and what your method selects for the entry you write.
- Invariants: scene-picture-coverage, function-and-file-size, eslint-source-rules, prettier-source-format, node-test-selection, document-test-memory-limit, cross-part-imports, content-identifiers, tracked-file-private-paths, tracked-file-private-names.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`; `guidelines/coding-content-data.md` if you change `src/browser/sim/data/`; `guidelines/coding-simulation-module.md` if you change another module of `src/browser/sim/`. Also `src/browser/AGENTS.md`.
- The task's *Context* names the code to start from.

## Other sessions

Two other sessions (branches task/rzeczy-z-pieca and task/kucharz) also change the scene and will merge separately. Do not read or merge their branches; keep your edits of shared scene files focused so that the later merge is small. They may add resources or props: build on the data, not on a fixed list.

## Questions and limits of this computer

The word for word rule on working copies:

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

Rules of the human for this run (three sessions work on this computer at once; they override other instructions about processes):

- Before every test run and every build check that at least 5 GB of memory is free.
- Tests always in 2 processes, never more: `node --test --test-concurrency=2`, and `LOOP2_INVARIANT_PROCESSES=2` where the Python runner of the invariants is used. Never `--free 10`.
- `tests/quality`, `npm ci` and larger batches of tests always in the background through the shared queue: `python <main checkout>.runs/heavy/heavy.py -- <command>`. Wait for the result with a loop that watches for it, not a fixed sleep.
- Do not run the full gate (`npm test`) on this computer; CI on the pull request runs it.
- A browser: one at a time, only with at least 6 GB free, headless. To run and operate the game read `.claude/skills/loop2-play/SKILL.md`; before changing an effect or movement of the scene read `.claude/skills/loop2-scene-art/SKILL.md`. The change needs a state check and a screenshot inspection of the scene (`.the-way/task-cycle/change/ui_check.md`).
