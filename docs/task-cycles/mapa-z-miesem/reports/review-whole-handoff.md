# Handoff — review of the whole change

Stage: review of the whole change of a task cycle, method `.the-way/task-cycle/review/SKILL.md` (`review-change`). Read-only on the product. You made none of this change. Select your own foundation and guidelines by the parts the change touches; read each guideline file of those parts whole, `guidelines/testing.md` whole included, and list in your report the checks the product gives you.

## Range

- Task base `396d8ab681d781df26b809694cf650bb1ddcce36`, head `c59f9109f4ad1da74f836a880b5fd43ab6cf42a9`.
- `main` was merged twice (af77faf8b, brings PR 331; fd07acd53, brings PR 332, head of `main` cfd1bea36). The change to review is this branch's own: read `git diff cfd1bea36..c59f9109f` whole, and the two merge commits where they touched it.
- The pin `.the-way` did not move.

## What you get

- Frozen task, read whole: `.runs/task-cycles/mapa-z-miesem/task.md`. No spec. Plan: `.runs/task-cycles/mapa-z-miesem/plan.md`.
- Slices, in the order made, with ranges (base..head). Only 2 and 15 had a review of their own; you judge every other one, and name for each blocking finding the slice it comes from, or that it comes from none:

| Slice | Range | Executor's report |
|---|---|---|
| Foundation entries | 396d8ab68..2b1479352 | foundation-report.md |
| 1 | 2b1479352..4c1995800 | executor-1-report.md |
| 2 (reviewed) | 4c1995800..f180135f6 | executor-2-report.md |
| 3 | f180135f6..e87f1d50d | executor-3-report.md |
| 4 | e87f1d50d..8c4faf775 | executor-4-report.md |
| 5 | 8c4faf775..b3d3654c4 | executor-5-report.md |
| 6 | b3d3654c4..a8b3aeb3a | executor-6-report.md |
| merge 1 | af77faf8b | merge-1-report.md |
| 7 | af77faf8b..34448f63d | executor-7-report.md |
| 8 | 34448f63d..3f8d4b4b9 | executor-8-report.md |
| 9 | 3f8d4b4b9..1c4bc5b71 | executor-9-report.md |
| 10, 11, 12, 18, 19, 20 (test lists) | 1c4bc5b71..444224142 | executor-10/11/12/18/19/20-report.md |
| 13 | 444224142..22d58befa | executor-13-report.md |
| merge 2 | fd07acd53 | merge-2-report.md |
| 14 | fd07acd53..7dca09160 | executor-14-report.md |
| 15 (reviewed, with fix a3ac6e7eb) | 7dca09160..a3ac6e7eb | executor-15-report.md |
| 16, 21 | a3ac6e7eb..c59f9109f | executor-16-report.md, executor-21-report.md |
| 17 (walk of the whole change, no commit) | — | executor-17-report.md |

All reports lie in `.runs/task-cycles/mapa-z-miesem/reports/`.

## Mismatches the mechanical checks passed on

- Files changed outside a slice's *Change*: `tests/sim/fed-goal.test.mjs` (7), `rule-panel.tsx`, `rule-panel-edits.ts`, `rule-editing.test.mjs` (8), three files in Slice 9 (its report), two stick counts in the gear-edge case lowered by one (16). Judge whether each is right and no assertion is weakened.
- Slice 8: the *Goal*'s screen-reader label of the map drawing does not exist on the base either and was not added.
- `drawings-list.ts` (about 796 of 800 code lines) and `actions.ts` (792 of 800) stand near the size limit.
- The *Verification* fields of D-1023, D-1027, D-1331, D-1330 and D-466 say that no test checks what tests now check: the return step that follows you takes them; no finding needed.

## Findings of the slice reviews, Minor, for your judgement

- `reports/review-slice-2-report.md`: one Minor (new colours #f2c14e and #6f9a3c in the lynx and stew icons).
- `reports/review-slice-15-report.md`: M2 (`guidelines/testing.md` near line 191 no longer covers version 50), M3 (no document of the current version holds a stew in a backpack that the reader takes to the chest). M1 was fixed by Slice 16.

## Unread material carried to you

- Styleguide: Slice 7 did not read lines 383-1427 beyond the sentences it changed; Slices 11, 12 and 17 read it in part.
- Slice 13 cannot state it read every passage of its *Read* whole; Slice 14 read the tables of the programs in part and not `foundations/part_map.md:152-171`.
- The review of Slice 15 read `carried-save.ts` in ranges, did not open the invariant tests of unchanged files, read D-549 in part.

## Checks already run

- CI `tests.yml` on c59f9109f, all four parts and tests-manual green: https://github.com/mariusznazar/loop2/actions/runs/53089685978
- Map measurement on 22d58befa (GitHub): https://github.com/mariusznazar/loop2/actions/runs/53080730621 — „Las — wykrot” 57 %, solvable, harder than „Las — wataha”; „Las — rozstaje” 84 % (83 % before the change).
- Run only targeted test files locally, and only what a finding needs.

- Report path: `.runs/task-cycles/mapa-z-miesem/reports/review-whole-report.md`
- Your directory for working copies: `.runs/review-whole/`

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
