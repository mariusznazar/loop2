# Handoff — executor of Slice 10

Stage: `make-change`, method `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".

- Slice base: 1c4bc5b716881e5bfbc655453db94e4f147737ac.
- Report path: `.runs/task-cycles/mapa-z-miesem/reports/executor-10-report.md`
- Your directory for working copies: `.runs/executor-10/`

## Your section of the plan, word for word (`.runs/task-cycles/mapa-z-miesem/plan.md`)

### Slice 10 — the lists of the tests of the simulation know the map, the lynxes and the stew

- **Goal:** The tests of the simulation that write out every map, thing, target or opener know `forestUprooted`, `stew` and „Nakarm — mięso”: the order of the maps with the new row right after `forestPack3`; „Las — wataha” opening it after `forestPack2`; its region, kind and tiles; the food, carcasses and meat it keeps out, the stew among what „Las — rozstaje” keeps out and what the maps that ask for a dish let in; the register of the former names. No assertion is weakened, and none of a map that stood before changes but where it lists the maps, the things or what „Las — wataha” opens. Of `tests/sim/data.test.mjs` the agent reads the failing cases by search. A list that Slices 3, 4 and 5 broke and their Goals do not name belongs here too, up to ten files; beyond that it goes back to the orchestrator: To do, 1, 3 and 7.
- **Change:** `tests/sim/data.test.mjs` · `tests/sim/content-identifiers.test.mjs` · `tests/sim/former-names.test.mjs` · `tests/sim/map-run-tiles.test.mjs` · `tests/sim/kept-out-items.test.mjs` · `tests/sim/land-bounds.test.mjs` · `tests/sim/catalog-maps.test.mjs` · `tests/sim/program-closed-lists.test.mjs` · `tests/sim/places.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `tests/sim/data.test.mjs:140-320` the maps, their order and what each opens · `tests/sim/data.test.mjs:1683-1880` the things of the data · `tests/sim/data.test.mjs:2483-2580` the character skills grow the listed pairs · `tests/sim/data.test.mjs:3207-3290` each revealing event reveals exactly its row · `src/browser/sim/data/map-rows-cook.ts` · `src/browser/sim/data/item-rows-dishes.ts` · `.runs/task-cycles/mapa-z-miesem/task.md:27-30` To do, 1 · `.runs/task-cycles/mapa-z-miesem/task.md:34-36` To do, 3 · `.runs/task-cycles/mapa-z-miesem/task.md:44-47` To do, 7 · `foundations/decisions.md:6916-6941` D-466 · `foundations/decisions.md:11431-11444` D-1092 · `foundations/decisions.md:11446-11459` D-1290 · `foundations/decisions.md:4687-4704` D-549 · `foundations/invariants.md:237-246` content-identifiers · `foundations/invariants.md:1448-1456` former-identifiers · `foundations/invariants.md:307-317` map-run-tiles · `foundations/invariants.md:374-383` program-closed-lists · `foundations/part_map.md:37-57` simulation
- **Model:** same — changed by the orchestrator: its class is not the strongest one, so the class below it would read more than 100 000 tokens of tests on the smallest model, where a weakened assertion is the risk
- **Risk:** none
- **Checks:** the failing cases are those that Slices 3, 4 and 5 name; before each build or test at least 5 GB of memory free, the tests in 2 processes; `npm test -- tests/sim/data.test.mjs`; `npm test -- tests/sim/content-identifiers.test.mjs`; `npm test -- tests/sim/former-names.test.mjs`; `npm test -- tests/sim/map-run-tiles.test.mjs`; `npm test -- tests/sim/kept-out-items.test.mjs`; `npm test -- tests/sim/land-bounds.test.mjs`; `npm test -- tests/sim/catalog-maps.test.mjs`; `npm test -- tests/sim/program-closed-lists.test.mjs`; `npm test -- tests/sim/places.test.mjs`; `npm test -- tests/sim/understanding-order.test.mjs`; `npm test -- tests/sim/ore-mark.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5 · Foundation entries, row 12

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 12 — 12. D-466 — D-466

## After the merge of `main` (af77faf8b)

`main` added lines to `tests/sim/data.test.mjs` (ranges shifted by about +3 to +12; `walkToCamp` is in its lists). Find passages by name.

## Current ranges of the foundation entries

The foundation step (commit 2b1479352) moved the lines of `foundations/decisions.md`; these hold in place of the ranges above. It wrote the card's warning as the new D-1331 (row 8; D-327 is unchanged) and the stew in the explanation of health into D-1027 (row 26; D-450 is unchanged).

- foundations/decisions.md:6920-6950 D-466
- foundations/decisions.md:11479-11493 D-1092
- foundations/decisions.md:11494-11508 D-1290
- foundations/decisions.md:4687-4705 D-549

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
