# Handoff: planner — obraz-obozu

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is that person's approval.

- Worktree (work from its root): `the task's worktree`, branch `task/obraz-obozu`, base `060e67a257e53a32bf246bc86064997242bb5867`, the-way pinned at `bbcd3b94`.
- Your method: read `.the-way/task-cycle/plan/SKILL.md` whole.
- Stage and boundary: write `plan.md` and `plan-size.md` in `.runs/task-cycles/obraz-obozu/` and return before any slice is made. Write no code.
- Frozen task (read whole): `.runs/task-cycles/obraz-obozu/task.md`. No spec: no open design choice was found. The makeups the task names (Context) are PNG files you may look at.
- Two questions at start: trust boundary — yes, new pictures under `assets/sprites/**` (mark the slice that adds them); irreversible operation — no.
- Your directory for working copies: `.runs/planner/`. Report path: `.runs/task-cycles/obraz-obozu/reports/planner-report.md`. That report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it, and return a short answer.
- `cycle.md` and the other files of the record directory are not yours to read, except those named here.

Working copies (copied word for word): "An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."

## What to read

Foundation (`foundations/decisions.md`, each entry whole): D-389, D-502, D-272, D-271, D-540, D-445, D-396, D-532, D-421, D-04, D-349, D-316, D-317, D-321, D-415, D-418, D-447, D-550, D-711, D-720, D-992, D-1002, D-1004, D-44, D-54. Glossary: "at the camp". Invariants: `loop2-container-sprites`, `browser-view-token-values`, `browser-view-focus-outline`. `foundations/part_map.md`.

Guidelines (each whole): `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-content-data.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `src/browser/AGENTS.md`; `guidelines/coding-node-script.md` if a slice generates pictures with a script in `scripts/`. Skills: `.claude/skills/loop2-scene-art/SKILL.md` (it has a second copy under `.agents/skills/`), `.claude/skills/loop2-play/SKILL.md`.

Code to start from: `src/browser/view/camp.tsx`, `camp-picture.ts`, `tutorial-picture.tsx`, `camp-lines.ts`, `character-status.ts`, `scene-*.ts(x)`, `headquarters.tsx`, `src/browser/sim/data/scene.ts` (`CAMP`, `SCENE_FIRE`), `movements*.ts`, `camp-programs.ts` (`CAMP_ACTIONS`).

## Bounds from the orchestrator

- New decisions are numbered from D-1690 (D-1690 and D-1691 as the task names them).
- Parallel task "nieaktualne opisy fundamentu" (branch `task/nieaktualne-opisy-fundamentu`) also changes D-532, D-04 and D-421; see "Wspólne z zadaniami obok" of the task. It is not merged now: this change adds the two memories to D-532's list, unless that branch is on `main` at the time of writing.
- The task's "Questions carried to cycle" are choices of how to make the thing: settle them in the plan (drawing by page elements or by the scene's canvas; the 16 places, fire, log and chest), name them under *Choices*. The cost of the picture with 12 characters is measured in the running game and goes into the request: give it to a slice.
- The last slice's walk takes the screenshots the task's acceptance criteria list and places them as D-418 and D-419 give. Playwright MCP is not available to agents of this cycle (D-420: the session started elsewhere); the browser is driven with Playwright CLI as `.claude/skills/loop2-play/SKILL.md` gives.
- The repository is public: no absolute path and no title of a private note in any commit or tracked file.
- Checks in *Checks* of slices name test files, not whole directories `tests/sim` or `tests/view`, and never the whole test command (the full run is CI's).
- Machine limits for every agent that runs anything: before tests or a build check that at least 5 GB of memory is free; run tests in 2 processes; wait for a result with a loop, not a fixed sleep; `tests/quality`, `npm ci` and larger packs of tests always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`; break code on trial only with the test meant to catch it; one browser at a time, headless, with at least 6 GB free.
