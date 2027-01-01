# Handoff — executor of Slice 13

Stage: `make-change`, method `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".

- Slice base: 444224142ac92766eab9ba2a281698803d866f33.
- Report path: `.runs/task-cycles/mapa-z-miesem/reports/executor-13-report.md`
- Your directory for working copies: `.runs/executor-13/`

## Your section of the plan, word for word (`.runs/task-cycles/mapa-z-miesem/plan.md`)

### Slice 13 — two reference programs of the cook, and what the instrument measures with him

- **Goal:** Two programs of the cook stand among the reference programs, each with its map, the archetype `cook` and its needs. `forestUprootedStew`, or a better name of the agent, is written for `forestUprooted`: it writes the carcass of the wolf on „Wynieś”, keeps five free places while it waits for a wolf, throws out hides and fangs by „Wyrzuć” when the place for a carcass lacks, dresses with „Opraw”, dries what it does not give at once if that helps, and feeds the lynxes by „Sytość podopiecznych” and „Nakarm”. `forestPackCook` is written for `forestPack`, the map the new one is compared with. The instrument itself stays: it measures `forestUprooted` with the cook because its data say so, and `forestPack` with him too because it opens it (D-448). The cases of `craftwork.test.mjs` that say the cook is measured on „Las — rozstaje” and its opener alone say what holds now, and the case that the mage and the craftsman take the same from the maps before is widened to both maps of the cook. By D-438 and D-982, which the task keeps, the cook takes his practice and his stock from `forestPack` before „Las — rozstaje” too, so the case of his practice there names both maps and his result on „Las — rozstaje”, his alone, may move; see *Choices*. The agent plays both programs on the seeds 1-100 in parts side by side, and the one of `forestUprooted` without its rules „Opraw” on the seeds 1-500, where it solves none. It orders no measurement on GitHub: the orchestrator does after this slice. Its report gives the shares and the command of the measurement. The case of `tests/balance/dishes.test.mjs` that lists the dishes of the game, which fails since Slice 4 added the fourth, lists the stew. The text of the skill is Slice 14: To do, 10.
- **Change:** `tests/sim/reference-programs.mjs` · `tests/balance/craftwork.test.mjs` · `tests/balance/dishes.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-balance-instrument.md` · `balance/counted-programs.mjs` · `balance/program-needs.mjs` · `src/browser/sim/data/map-rows-cook.ts` · `tests/sim/reference-programs.mjs:1-130` the parts of a program · `tests/sim/reference-programs.mjs:2405-2530` forestDeepSoup, forestCrossroadsSoups · `tests/sim/reference-programs.mjs:2745-3140` the tables of the programs · `tests/balance/agreement.test.mjs:690-745` a program of the cook on Las — wataha · `.claude/skills/loop2-balance/SKILL.md:214-330` Measuring with what the maps before gave, What a reference program names · `.claude/skills/loop2-balance/SKILL.md:722-779` The short check of a new or changed map · `.runs/task-cycles/mapa-z-miesem/task.md:53-53` To do, 10 · `.runs/task-cycles/mapa-z-miesem/task.md:56-61` Acceptance criteria · `.runs/task-cycles/mapa-z-miesem/task.md:141-162` Context · `foundations/decisions.md:6823-6844` D-438 · `foundations/decisions.md:6846-6865` D-448 · `foundations/decisions.md:15999-16020` D-477 · `foundations/decisions.md:16097-16114` D-982 · `foundations/decisions.md:16201-16212` D-1098 · `foundations/decisions.md:16035-16050` D-488 · `foundations/decisions.md:15933-15950` D-427 · `foundations/invariants.md:1508-1516` instrument-game-agreement · `foundations/invariants.md:1528-1536` balance-instrument-repeatability · `foundations/invariants.md:165-174` map-run-repeatability · `foundations/glossary.md:211-215` practice · `foundations/part_map.md:140-150` balance-tools
- **Model:** strongest — a program that solves a map with a deadline for the first meat has to be devised, and the measurement rests on it
- **Risk:** none
- **Checks:** written first, failing: the cases of `craftwork.test.mjs`; before each build or test at least 5 GB of memory free, the tests in 2 processes; `npm test -- tests/balance/craftwork.test.mjs`; `npm test -- tests/balance/agreement.test.mjs`; `npm test -- tests/balance/dishes.test.mjs`; `npm test -- tests/balance/progression-feed.test.mjs`; `npm test -- tests/sim/program-world-reference.test.mjs`; `npm test -- tests/sim/rule-faults-reference.test.mjs`; `npm run --silent balance -- sweep` of both programs and of the one without „Opraw”, split by seeds and run side by side, in the background through the shared queue
- **Depends on:** Slice 10

## What earlier slices and `main` changed

`main` (merged at af77faf8b) rebuilt parts of the run (journey, `ground.ts`, `run-start.ts`) and may have shifted the line ranges of your section and moved balance numbers; find passages by name and measure on your base. Sweeps over many seeds: split by seeds into parts run side by side, each through the shared queue `python .runs/heavy/heavy.py -- <command>` in the background, and wait for them by a loop, not a fixed sleep. Do not run the whole of `tests/sim`, `tests/view` or `npm test`.

## Current ranges of the foundation entries

The foundation step (commit 2b1479352) moved the lines of `foundations/decisions.md`; these hold in place of the ranges above. It wrote the card's warning as the new D-1331 (row 8; D-327 is unchanged) and the stew in the explanation of health into D-1027 (row 26; D-450 is unchanged).

- foundations/decisions.md:6827-6849 D-438
- foundations/decisions.md:6850-6870 D-448
- foundations/decisions.md:16074-16096 D-477
- foundations/decisions.md:16172-16190 D-982
- foundations/decisions.md:16276-16288 D-1098
- foundations/decisions.md:16110-16126 D-488
- foundations/decisions.md:16008-16026 D-427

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
