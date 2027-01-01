# Handoff — executor of Slice 16

Stage: `make-change`, method `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".

- Slice base: a3ac6e7ebeb93e0c00093444a68e692655e82737.
- Report path: `.runs/task-cycles/mapa-z-miesem/reports/executor-16-report.md`
- Your directory for working copies: `.runs/executor-16/`

## Your section of the plan, word for word (`.runs/task-cycles/mapa-z-miesem/plan.md`)

### Slice 16 — the tests of the saved game know version 51

- **Goal:** The tests that name the version of the saved game by its number, or hold the whole document of a version no longer current, know 51 and the version 50 among the carried ones, as the guideline of the saved game says. The helper `withCatalogItems` of `saved-game.test.mjs` gives the stew too, so that the case of a document at the edges of what the gear admits passes again (the review of Slice 15, M1). A comment there that counts „the three dishes” says what holds now. No assertion about what is carried is weakened. Slice 15 raised the version and made the document of 50: To do, 11.
- **Change:** `tests/sim/carried-versions.test.mjs` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-pieces.test.mjs` · `tests/sim/saved-game-spells.test.mjs` · `tests/sim/carried-save.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md:136-285` Wersja podnoszona razem z kształtem · `tests/sim/saved-game.test.mjs:300-350` the current version · `tests/sim/saved-game.test.mjs:1005-1060` the versions the reader carries · `.runs/task-cycles/mapa-z-miesem/task.md:54-54` To do, 11 · `foundations/decisions.md:4128-4178` D-206 · `foundations/invariants.md:1088-1096` save-version · `foundations/part_map.md:37-57` simulation
- **Model:** same — changed by the orchestrator: its class is not the strongest one, so the class below it would read more than 100 000 tokens of tests on the smallest model, where a weakened assertion is the risk
- **Risk:** none
- **Checks:** before each build or test at least 5 GB of memory free, the tests in 2 processes; `npm test -- tests/sim/carried-versions.test.mjs`; `npm test -- tests/sim/saved-game.test.mjs`; `npm test -- tests/sim/saved-game-pieces.test.mjs`; `npm test -- tests/sim/saved-game-spells.test.mjs`; `npm test -- tests/sim/carried-save.test.mjs`; `git grep -n '\b50\b' -- tests/sim` leaves no line that calls 50 the current version
- **Depends on:** Slice 15

## What Slice 15, its review and `main` left

`reports/executor-15-report.md`, `reports/review-slice-15-report.md` (finding M1) and `reports/merge-2-report.md` (section on Slices 15 and 16: places that name 50). Line ranges may have shifted; find passages by name. `tests/sim/saved-game-fight.test.mjs` is Slice 21's.

## Current ranges of the foundation entries

The foundation step (commit 2b1479352) moved the lines of `foundations/decisions.md`; these hold in place of the ranges above. It wrote the card's warning as the new D-1331 (row 8; D-327 is unchanged) and the stew in the explanation of health into D-1027 (row 26; D-450 is unchanged).

- foundations/decisions.md:4128-4179 D-206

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
- Other sessions work beside this one; session `loop2-przebieg-podrozy` takes save version 49. Where this change needs a new save version it takes 50, raised at the end after `main` is merged.
