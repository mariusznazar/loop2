# Handoff — second merge of `main` between slices

Stage: merge the remote target branch into the task branch between two slices. Method for commits, tests and the report: `.the-way/task-cycle/change/SKILL.md` (section 3 gives the test files of a merge); none of its variants' rows applies.

- Before: HEAD 22d58befacea. Merge `origin/main` (cfd1bea36, fetched; it brings PR 332 „zapis podróży” and saved-game version 50) with a merge commit. Never rebase, never force, push nothing.
- Resolve conflicts so that both sides hold: this task's word „podopieczni”, its map, dish and decisions, and everything `main` brings. Where `main` adds a use of „wędrowcy” as the general word, or a list this task changed (the maps, the dishes, the items), repair it in the merge where it is a conflict of meaning, or name it in the report with the slice of `plan.md` that should hold it.
- This task now takes saved-game version **51** (not 50, which is `main`'s). Slices 15 and 16 of `plan.md` still say 49 and 50: do not edit the plan; say in your report what in their *Goal*, *Change*, *Read* and *Checks* should name now (the newest carried-document pattern, the files of `main` they rest on).
- Check that no new decision number of `main` collides with D-1330 or D-1331.
- Report path: `.runs/task-cycles/mapa-z-miesem/reports/merge-2-report.md`
- Your directory for working copies: `.runs/merge-2/`
- Failing tests that earlier slices announced stay failing: the saved-game test files of `tests/sim` until Slices 15 and 16. The lists of maps, items and dishes in `tests/view`, `tests/sim` and `tests/balance` are repaired and should pass; compare any failure with the same file on 22d58befa.

## Common terms of every dispatch of this cycle

- The person who requested this cycle delegated intermediate choices to the orchestrator. Send questions back to the orchestrator; never ask the human.
- Worktree (work from its root, run nothing from the main checkout): ``. The pinned the-way is its `.the-way`. Product rules: its `AGENTS.md`.
- Base of the task: `main` 396d8ab681d781df26b809694cf650bb1ddcce36, branch `task/mapa-z-miesem`.
- Frozen task: `.runs/task-cycles/mapa-z-miesem/task.md`.
- Step 4: trust boundary yes (saved-game reading files of `simulation`, picture and icon files under `assets/`); irreversible operation no; no open design choice; no reserved choice.
- `cycle.md` and the other files of the record directory are not yours to read unless this handoff names them. Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Sketches of the refinement, outside the worktree, read only: `.runs/refine/mapa-z-miesem/` (`zwierzeta-do-wyboru.png` and `zwierzeta.py`: lynx drawings, variant A; `ikony-do-wyboru.png` and `ikony.py`: the icon grids).

### Working copies (word for word from the cycle's skill)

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

### Rules of this computer (from the person who started the cycle; they bind)

- Do not run the whole test set, `npm test`, or the whole directories `tests/sim` and `tests/view` on this computer. Run only the test files that concern your change. A full run is GitHub's: the orchestrator orders it.
- Before every test run and build, check that at least 5 GB of memory is free. Run tests in 2 processes.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Wait for a result by a loop on a condition, never by a fixed sleep.
- Split a `sweep` or any other replay of many seeds into parts and run them side by side.
- A measurement of a map goes to GitHub (`measure-progression.yml`), not to this computer.
- Break code on purpose only together with the test that must catch it.
- Do not run the full gate locally: the CI run on the request is enough.
- A browser: one at a time, headless, with at least 6 GB free.
- Other sessions work beside this one; `main` holds saved-game version 50; this change takes 51.
