# Handoff — the whole change as the one author

The user delegated the intermediate choices of this cycle to the orchestrator; no answer in it is the user's approval.

- Worktree, work from its root: `the worktree's root`, branch `task/przyrzad-zapas-skrzynia`, base `56dd272bfa7a8735c68e6b9489e27baba26a82b4`.
- Method: `.the-way/task-cycle/change/SKILL.md` in the worktree; your variant is "the whole change as the one author".
- Foundation step: `.the-way/task-cycle/skill/foundation_step.md`.
- Frozen task, read whole: `.runs/task-cycles/przyrzad-zapas-skrzynia/task.md`.
- Spec, plan: none.
- Trust boundary: no. Irreversible operation: no.
- Your directory for working copies: `.runs/author/`.
- Report file: `.runs/task-cycles/przyrzad-zapas-skrzynia/reports/author-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, except `task.md` and this handoff.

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

- Foundation: in `foundations/decisions.md` the decisions D-477, D-438, D-794, D-982, D-980, D-981, D-189; in `foundations/invariants.md` `instrument-game-agreement`, `balance-instrument-file-writes`, `balance-instrument-repeatability`, `balance-instrument-threads`, `function-and-file-size`; in `foundations/part_map.md` the parts `balance-tools` and `agent-workflow`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-balance-instrument.md`, `guidelines/testing.md`.
- `.claude/skills/loop2-balance/SKILL.md`: the sections on measuring `progression` and "What a reference program names". `.agents/skills/loop2-balance/SKILL.md` is its twin and stays identical where the two are identical now.

## Material beside the task (not a source of requirements)

In the main checkout, read only: `.runs/project-refinement/przyrzad-zapas-z-kilku-map.md (of the main checkout)` (findings) and `.runs/przyrzad-proby/ (of the main checkout)`: `v3/balance/stock.mjs` is the prototype of points 1–4 of *To do*, `patch.py` shows its changes, `main/` is the base state, `wyniki/` holds the measurements. The prototype is rough: write the change to the guidelines, and compare its results against the prototype's.

## Boundaries of this run

- `npm ci` and `npm run build` have been started in this worktree by the orchestrator through the queue; wait for `dist/` if it is not there yet (log `.runs/npm-ci.log`, last line `exit 0` in the command's own output).
- Before any test or build, check that at least 5 GB of memory is free. Tests run at most 2 processes at once. `tests/quality`, `npm ci` and larger batches of tests run in the background through the shared queue: `python .runs/heavy/heavy.py (of the main checkout) -- <command>`. Never run the full gate (`npm test`) on this computer; CI on the request is the final gate.
- Do not measure all maps: the orchestrator makes the comparison measurement of all maps and its time on your head. Check point 5 of *To do* yourself with a measurement narrowed to the two maps, and say in the report what each of the four club programs' stock and share came to.
- The number of a new decision, if one is needed, is from D-952 to D-969. The task expects D-477 to change in place.
- Commit messages are in English, in the form of the repository's log; `git add` by path.
