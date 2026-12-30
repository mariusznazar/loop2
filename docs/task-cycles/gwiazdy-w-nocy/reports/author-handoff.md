# Handoff — the one author, gwiazdy-w-nocy

The person who asked for this cycle delegated intermediate choices to the orchestrator. Stage: make the change, the whole change as the one author. Return before any review; do not open a request.

- Worktree (your root, branch `task/gwiazdy-w-nocy`, base 691d0f6f6): the task's worktree
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the whole change as the one author". The foundation step is yours: `.the-way/task-cycle/skill/foundation_step.md`.
- Frozen task, read whole: `.runs/task-cycles/gwiazdy-w-nocy/task.md`
- Two questions at start: trust boundary no; irreversible operation no. No spec, no plan.
- Working-copy directory: `.runs/author/`
- Report: `.runs/task-cycles/gwiazdy-w-nocy/reports/author-report.md`. The report file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). The other files of the record directory are not yours to read.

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

- Decisions in `foundations/decisions.md`: D-271 (changes), D-315, D-317, D-322, D-415, D-620. The task's Settlements to record give decision D-1300; new decision numbers only from D-1300 to D-1309.
- Invariants in `foundations/invariants.md`: browser-view-framework, browser-view-token-values, design-token-contrast, design-token-sources, scene-picture-coverage.
- `foundations/part_map.md`: the entry `browser-view`.
- Guidelines: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `src/browser/AGENTS.md`, `.claude/skills/loop2-scene-art/SKILL.md`, `.claude/skills/loop2-play/SKILL.md`. Where the styleguide shows an example of the order of work, read it as an example.

## Constraints from the human for this session

- Do not change the version of the saved game.
- A small change of appearance. The trial in `the main checkout's .runs/refine/gwiazdy/` is for looking only; do not take it over as code unread.
- Other sessions work beside you (one of them also changes the scene). Before every run of tests or a build check that at least 5 GB of memory is free; run tests in 2 processes; wait for a result with a loop, not one fixed sleep.
- Run `tests/quality`, `npm ci` and larger bundles of tests always in the background through the shared queue: `python the main checkout's .runs/heavy/heavy.py -- <command>`.
- Break code on purpose only while running the one test meant to detect it.
- Do not run the full gate (`npm test`) locally; CI on the pull request is enough.
- A browser: one at a time, only with at least 6 GB free, headless.
- Questions go to the orchestrator in your report; do not ask a human.
