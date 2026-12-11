# Handoff — planner

**Delegation.** The person who requested this task cycle has delegated the intermediate choices to the cycle. You are its planner. Ask no human; return a question to the orchestrator.

**Stage and method.** `plan-task`. Read `.the-way/task-cycle/plan/SKILL.md` whole and follow it; read a file it names only when the step or variant that names it comes. You write the plan and its size report and no code, no foundation entry and no commit.

**Worktree.** `` — work from its root. Branch `task/wyglad-wspolny`, base and head `a2d43a64288b79db883d339a860719c4d3988796`. The process is pinned at `.the-way` (c81d2fa3); never use another copy.

**Outputs.** `docs/task-cycles/wyglad-wspolny/plan.md` and `docs/task-cycles/wyglad-wspolny/plan-size.md`. Your report: `docs/task-cycles/wyglad-wspolny/reports/planner-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it). `cycle.md` and the other files of the record directory are not yours to read, save those named here.

**Frozen task.** `docs/task-cycles/wyglad-wspolny/task.md` — read it whole. Accepted by the human on 2026-12-11. It holds *To do* 1–18, the answered *Questions to settle*, *Questions carried to cycle*, *Decisions in play* and the eight rows of *Settlements to record*. The plan covers every item of *To do*, every row of *Settlements to record*, every projected entry the task carries and every acceptance criterion.

**Answers of step 4 of the cycle.**

- Trust boundary: no. A slice that would have to change a file the part map names as a trust boundary of `browser-view` is marked in its *Risk*.
- Irreversible operation: no.
- Open design choice: none; no spec is written. „Wybierz mapę →” on Postać stays a link to `#/mapy` with the look of the main button (D-280 and D-447 name it a link; D-274 projected gives its level). The other *Questions carried to cycle* you settle within the task and name under *Choices*.

**Sources outside the repository.**

- The project definition, for the projected entries with their *Verification*, *Rationale* and *Rejected* (*Decisions in play* of the task gives the line of each): `a note in the author's private notes` (sha256 f907e34173fe, fingerprint 1893ae08).
- The mockups are not a source: the task holds every value with its address.

**Foundation to read.** In `foundations/decisions.md`, each whole: D-27, D-36, D-38, D-39, D-40, D-42, D-43, D-44, D-45, D-47, D-48, D-130, D-180, D-199, D-259, D-261, D-262, D-264, D-265, D-267, D-269, D-274, D-275, D-276, D-277, D-279, D-280, D-288, D-296, D-298, D-311, D-343, D-346, D-370, D-395, D-396, D-407, D-421, D-447, D-482, D-486. An index of the decisions of `browser-view` and of the two screen and look sections of the log stands in `.runs/orchestrator/index.md`; open whole any further entry a slice needs, and name it in that slice's *Read*.
In `foundations/invariants.md`: `browser-view-framework`, `browser-view-token-values`, `browser-view-focus-outline`, `design-token-contrast`, `design-token-sources`, `application-build-kitchen-sink`, `eslint-source-rules`, `prettier-source-format`, `ruff-source-rules`, `ruff-source-format`, and each further one a slice reaches.
`foundations/glossary.md` and `foundations/part_map.md`, whole.

**Guidelines** (each whole): `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`. For a file a skill of the product names: `src/browser/AGENTS.md`. For the walk through the running game: `.claude/skills/loop2-play/SKILL.md`.

**What the task asks of the guidelines.** *To do* 16 changes `guidelines/styleguide-browser-view.md` through the method of `maintain-styleguide` (`.the-way/product-guidelines/styleguide/SKILL.md` or the path the pinned the-way holds it at) and *To do* 18 changes `guidelines/coding-browser-module.md` through `maintain-coding-guidelines`; plan them as work of slices, read as files by their executors.

**Classes of model.** The orchestrator's model is Claude Sonnet: `cheaper` is a smaller model, `same` is Sonnet, `strongest` is the model a probe fixes (Opus). Set each slice's *Model* by your method's measure.

**Limits on checks.** No slice runs the full gate (`npm test`), in its *Checks* or otherwise: the final gate is CI on the request, and the computer's memory is shared with other work. A slice's *Checks* name focused checks (test files, `foundation_check.py`, `check_instructions.py`, type and lint checks of the changed files). This limit does not hold back a walk through the running game in a browser.

**Checks carried from a move of the pin:** none (the pin does not move).

**Working copies.** Your directory is `.runs/planner/`. An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
