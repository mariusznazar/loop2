# Handoff: planner

You are the planner of a task cycle of the-way on the product loop2. The person who requested this cycle has delegated its intermediate choices to the orchestrator; no choice or go-ahead of the orchestrator is that person's approval.

- Worktree (work from its root): the task's worktree, branch `task/warunki-i-laczniki-regul`, base 2db16d16 (HEAD).
- Method: `.the-way/task-cycle/plan/SKILL.md` (`plan-task`). Read it whole; read a file it names only when its step comes.
- Stage and boundary: write `plan.md` and its size report `plan-size.md` in `.runs/task-cycles/warunki-i-laczniki-regul/`. No code, no commit, no slice made. Return before any slice.
- Frozen task, read whole: `.runs/task-cycles/warunki-i-laczniki-regul/task.md` (sha256 080296da349b; source: the task's note in the author's backlog, ready for cycle 2026-12-10, plan member, definition approved, no dependency). There is no spec: the orchestrator judged that no open design choice stands.
- Answers at start. Trust boundary: yes - `src/browser/sim/saved-game.ts` and `src/browser/sim/previous-programs.ts`; a slice that touches them is marked so. Irreversible operation: yes - the version of the saved game state's shape rises, so after the merge, which deploys, saved games of another version are discarded (D-206); the change only prepares it.
- Checks: no slice runs the product's gate (`npm test` whole). No slice runs the full `progression` measurement either: where the plan changes `tests/sim/reference-programs.mjs`, say so in the plan, and the orchestrator runs that measurement itself before the merge. The final gate is the CI run on the request. A walk through the running game is no gate and is not held back.
- Reference material outside the worktree, read-only: the accepted mockup in `.runs/project-refinement/makieta-warunki-i-laczniki-regul/` (`po/`, `przed/` pictures, `notatka.md`, `makieta.html`, `zrodlo/`) - the layout of the rows, headers and windows comes from it, with the threshold of answer 4; and the list of decisions the task leaves to its maker, `.runs/decisions-list/warunki-i-laczniki-regul.md`. Neither goes into any commit.
- What the task asks of the request and no author's code gives: the screenshots before and after of To do 11 (computer window 1600 x 1000 and phone layout at 360 px, in states as alike as can be), pushed to the screenshots repository as D-418 and D-419 give. Place the work of taking them in a slice, the "before" ones from the base commit.
- Foundation. Decisions of the task: D-23, D-376, D-126, D-127, D-288, D-306, D-290, D-308, D-310, D-289, D-121, D-423, D-486, D-93, D-131, D-342, D-401, D-206, D-396, D-418, D-419, D-270; of the touched parts also: D-90, D-91, D-292, D-295, D-296, D-297, D-300, D-301, D-303, D-350. Invariants: program-closed-lists, program-rule-pick, rule-state-from-pick, streak-program-change, saved-program-edit, copy-save, trip-plan-progress, save-version, previous-save-programs-reader, content-identifiers, simulation-inputs, descriptions-setting-reading, browser-view-token-values, browser-view-focus-outline, function-and-file-size. Glossary: program, program rule, rule group, repertoire, Understanding, copy, chronicle, phone layout, computer layout. Part map: simulation, browser-view, agent-workflow (the styleguide and the skills), balance-tools, product-foundation.
- Guidelines, each whole where your plan reaches its part: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-content-data.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` (long: its rules "Program editor" and "The window of a rule and of a rule group" and the ones they rest on; name in a slice's *Read* what its executor needs), and `src/browser/AGENTS.md`.
- Your directory for working copies: `.runs/planner/`.
- Report: write it to `.runs/task-cycles/warunki-i-laczniki-regul/reports/planner-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, the report's path and your one-line check result.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, beyond the ones this handoff names.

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
