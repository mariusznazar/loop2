# Handoff — executor of Slice 15

Stage: `make-change`, method `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".

- Slice base: 7dca0916096b59a5525151adec4dbefad18fc5f0.
- Report path: `.runs/task-cycles/mapa-z-miesem/reports/executor-15-report.md`
- Your directory for working copies: `.runs/executor-15/`

## Your section of the plan, word for word (`.runs/task-cycles/mapa-z-miesem/plan.md`)

### Slice 15 — the saved game is raised to version 51

- **Goal:** The orchestrator has merged `main`, where the version is 50, before this slice; where it finds another, the slice takes the next free number and says so. The version of the saved game is 51: the new thing „gulasz” with its working minutes, its recipe, the map and „Nakarm — mięso” in a program are a new shape to an older server and client. A game saved at 50 is carried whole, with nothing lost and nothing added but what the rules of a journey of another version do (`guidelines/coding-saved-game.md`, „Podróż po wczytaniu”), and its programs with `walkToWanderers` and `fedSatietyBelow` stay as they are. The full document of 50 as `main` holds it becomes `tests/sim/carried-document-50.mjs`, with the test of its fields after the pattern of the version before; the document of the current version gains the stew in the backpack, in the chest, working, as a known recipe and in a program, „Nakarm — mięso” and the solved new map. A comment of its test files that counts „the three dishes” says what holds now. The guideline of the saved game gives the steps. The stew goes into the backpacks of `WITH_JOURNEY` too, and the five cases of `tests/sim/saved-game-journey.test.mjs` pass again by it. Whether the document of 50 must hold a journey for its fields to be checked as carried is decided in the slice (`reports/merge-2-report.md`). The failing cases of `tests/sim/saved-game-camp.test.mjs`, `tests/sim/saved-game-extracted-here.test.mjs`, `tests/sim/saved-game-fight.test.mjs`, `tests/sim/saved-game-functions.test.mjs`, `tests/sim/saved-game-made-here.test.mjs`, `tests/sim/saved-game-meal.test.mjs`, `tests/sim/enchanted-piece.test.mjs`, `tests/sim/furnace-walk.test.mjs`, `tests/sim/carried-fields.test.mjs` pass again by the fixture; one that fails for another reason, or that the fixture cannot repair, goes back to the orchestrator. The seven cases of `tests/sim/saved-game-fed.test.mjs` that fail since Slices 3 to 5 pass again, by the fixture or by the test. This slice leaves failing, until Slice 16, the tests that name the current version by its number: `carried-versions`, `saved-game-pieces`, `saved-game-spells`, `carried-save` and `saved-game`, as far as they fail: To do, 11.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-document-50.mjs` · `tests/sim/carried-fields-50.test.mjs` · `tests/sim/saved-game-dish.test.mjs` · `tests/sim/saved-game-fed.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-saved-game.md` · `src/browser/sim/carried-save.ts:78-90` the version limits · `src/browser/sim/carried-save.ts:710-725` the versions the reader carries · `.runs/task-cycles/mapa-z-miesem/task.md:54-54` To do, 11 · `.runs/task-cycles/mapa-z-miesem/task.md:56-61` Acceptance criteria · `foundations/decisions.md:4128-4178` D-206 · `foundations/decisions.md:4687-4704` D-549 · `foundations/invariants.md:1088-1096` save-version · `foundations/invariants.md:1438-1446` saved-game-reader · `foundations/invariants.md:1448-1456` former-identifiers · `foundations/part_map.md:37-57` simulation
- **Model:** same — the slice reads much code and rules at once, and a wrong word or rule here shows only in a later slice
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** written first, failing: `tests/sim/carried-fields-50.test.mjs` and the case of a working stew in `saved-game-dish.test.mjs`; before each build or test at least 5 GB of memory free, the tests in 2 processes; `npm test -- tests/sim/carried-fields-50.test.mjs`; `npm test -- tests/sim/carried-fields-versions.test.mjs`; `npm test -- tests/sim/carried-fields.test.mjs`; `npm test -- tests/sim/saved-game-dish.test.mjs`; `npm test -- tests/sim/saved-game-fed.test.mjs`; `npm test -- tests/sim/saved-game-camp.test.mjs`; `npm test -- tests/sim/saved-game-extracted-here.test.mjs`; `npm test -- tests/sim/saved-game-fight.test.mjs`; `npm test -- tests/sim/saved-game-functions.test.mjs`; `npm test -- tests/sim/saved-game-made-here.test.mjs`; `npm test -- tests/sim/saved-game-meal.test.mjs`; `npm test -- tests/sim/enchanted-piece.test.mjs`; `npm test -- tests/sim/furnace-walk.test.mjs`; `npm test -- tests/sim/carried-fields.test.mjs`; `npm test -- tests/sim/carried-version-groups.test.mjs`; `npm test -- tests/sim/carried-fields-49.test.mjs`; `npm test -- tests/sim/saved-game-journey.test.mjs`; `npm test -- tests/sim/carried-journey.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 10 and 13

## After the two merges of `main`

`reports/merge-2-report.md` of the record says what version 50 of `main` is, which of its files carry it and what fails today (`saved-game` 35, `saved-game-fed` 7, `saved-game-dish` 6, `saved-game-journey` 5, `carried-fields` 1, `saved-game-fight` 1) and why for the five journey cases: read its sections on the five failures and on Slices 15 and 16. Your version is 51. Line ranges in your section may have shifted; find passages by name.

## Current ranges of the foundation entries

The foundation step (commit 2b1479352) moved the lines of `foundations/decisions.md`; these hold in place of the ranges above. It wrote the card's warning as the new D-1331 (row 8; D-327 is unchanged) and the stew in the explanation of health into D-1027 (row 26; D-450 is unchanged).

- foundations/decisions.md:4128-4179 D-206
- foundations/decisions.md:4681-4699 D-549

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
