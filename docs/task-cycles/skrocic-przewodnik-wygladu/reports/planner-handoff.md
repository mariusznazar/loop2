# Handoff — planner

You are the planner of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator: your questions go to me, never to a human.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/plan/SKILL.md` — read it whole; a file it names only when its step comes.
- Stage and boundary: plan the slices; write `plan.md` and `plan-size.md` into `.runs/task-cycles/skrocic-przewodnik-wygladu/`; no code, no foundation entry, no slice.
- Frozen task (read whole): `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md`. No spec. Base commit: 238c6ce5657765d2bdbc53707fd464b41335db56.
- Answers at start: no trust boundary, no operation that cannot be undone.
- Your directory for working copies: `.runs/planner/`
- Report: `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/planner-report.md`. It is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md` or other agents' handoffs and reports.

## What to read

- Guidelines: `.runs/guidelines-lite/` holds copies of `guidelines/*.md` with the column padding of the tables removed and every line in the same place, so line numbers hold in both. Read these copies instead of the originals (the originals pass the reading limit): `styleguide-browser-view.md`, `testing.md`, `coding.md`, `coding-python-script.md`. `coding-browser-module.md` and `coding-browser-api-client.md` apply only to the comments of `src/browser/kitchen-sink/` (To do 7). The copies are read-only; a slice changes the files of `guidelines/`. The size script measures the originals, so where slice 1 removes the padding, say how later slices are sized after it (for instance by measuring against a tree in your directory that holds the stripped files).
- Foundation: decisions D-32, D-38, D-45, D-425, D-40, D-44, D-274, D-276, D-499, D-500, D-501 (`foundations/decisions.md`; select further ones with `.the-way/elements/common/decision_index.py`), the part map `foundations/part_map.md` for `browser-view` and `build-tools`, and the invariants they link. New decision number: D-931; free numbers up to D-949 (the log's highest is D-930).
- Precedent of a length limit with its test: D-425 and `tests/quality/test_function_and_file_size.py`.

## Limits on running checks (binding on you and on every slice; put them into slices' Checks where they matter)

- Before every test or build run, at least 5 GB of memory must be free.
- At most 2 test processes at once.
- `tests/quality`, `npm ci` and larger test packs always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- No full gate on this computer; CI on the pull request runs it.
- No browser work is expected: in `src/` only comments change.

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
