# Handoff — executor of Slice 5

Stage: `make-change`, method `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".

- Slice base: 8c4faf77520f7a9b3023f05e9ffcbaa4df7d1aa1.
- Report path: `.runs/task-cycles/mapa-z-miesem/reports/executor-5-report.md`
- Your directory for working copies: `.runs/executor-5/`
- Your Change alters what a user sees: walk through it, or the part your Goal leaves to no later slice, as `.the-way/task-cycle/change/walkthrough.md` gives.

## Your section of the plan, word for word (`.runs/task-cycles/mapa-z-miesem/plan.md`)

### Slice 5 — „Las — wykrot” is a map of the game, with a landscape of its own

- **Goal:** The map `forestUprooted`, „Las — wykrot”, stands right after `forestPack3` and before the maps that `forestPack3` opens, as a second table of rows in `map-rows-cook.ts`, which `maps.ts` spreads there. Its data: region „Las”, kind `lair`, time `morning`, weather `lightSnow`, 5 by 5, −6 °C, 5 minutes a step, the entrance drawn; `stick` 0.6, 12, 30; `berry` 0.5, 8, 40; `moss` 0.4, 6, 60; `fiber` 0.4, 6, 60 (density, stock, minutes of renewal); the wolf 0.03 a minute with 45 quiet minutes; `lynx` and `lynxKitten`, in this order, on the middle tile; goal a streak of 360 and those fed for 360 in a row, with no number of beaten wolves; `foodFromChest` „none” and no other cap; teaches `stew`; opened by `forestPack`, opens nothing, no rung; measured by the cook. Its three sentences are word for word those of To do, 4. Its layout `lair3` is made of drawings the lair already has, no new one, with the hollow under the roots behind the place where the animals stand; it keeps clear what the skill says a layout keeps clear. The still of „Las — matecznik”, which uses `lair1`, does not change. The agent looks at the layout in the running game, or on the drawings page, in both sizes of the scene. The scene still draws the log under the lynxes: Slice 6. This slice leaves failing the lists of maps: in `tests/sim` (`data`, `content-identifiers`, `former-names`, `map-run-tiles`, `kept-out-items`, `land-bounds`, `catalog-maps`) until Slice 10; in `tests/view` (`map-lines`, `map-catalog`, `maps-screen`, `scene-frost-contrast`, `knowledge-card-facts`) until Slice 11 and (`catalog-lines`, `strip-lines`, `region-strips`, `end-window-lines`) until Slice 12, `drawings-list` until Slice 6; and `tests/balance/craftwork.test.mjs` until Slice 13, each as far as it fails: To do, 1, 4 and 6.
- **Change:** `src/browser/sim/data/map-rows-cook.ts` · `src/browser/sim/data/maps.ts` · `src/browser/sim/data/landscape-lair.ts` · `src/browser/sim/data/landscape-words.ts` · `tests/sim/uprooted-map.test.mjs` · `tests/sim/map-landscapes.test.mjs` · `tests/sim/map-recipe.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `tests/sim/fed-map.test.mjs` · `src/browser/sim/data/map-defs.ts` · `src/browser/sim/data/scene-landscape.ts` · `.claude/skills/loop2-scene-art/SKILL.md:40-193` The order of steps, The three checks · `.claude/skills/loop2-scene-art/SKILL.md:561-681` Landscapes and the stills · `src/browser/sim/data/scene.ts:306-345` SCENE_FED · `.runs/task-cycles/mapa-z-miesem/task.md:27-30` To do, 1 · `.runs/task-cycles/mapa-z-miesem/task.md:31-33` To do, 2 · `.runs/task-cycles/mapa-z-miesem/task.md:37-40` To do, 4 · `.runs/task-cycles/mapa-z-miesem/task.md:43-43` To do, 6 · `.runs/task-cycles/mapa-z-miesem/task.md:207-224` Settlements to record · `.runs/task-cycles/mapa-z-miesem/task.md:226-231` Out of scope · `foundations/decisions.md:6648-6680` D-136 · `foundations/decisions.md:6916-6941` D-466 · `foundations/decisions.md:6988-7005` D-1029 · `foundations/decisions.md:11431-11444` D-1092 · `foundations/decisions.md:6867-6882` D-449 · `foundations/decisions.md:6943-6956` D-485 · `foundations/decisions.md:15633-15644` D-621 · `foundations/decisions.md:15026-15039` D-314 · `foundations/decisions.md:15646-15667` D-622 · `foundations/decisions.md:9849-9864` D-1006 · `foundations/decisions.md:7024-7037` D-1291 · `foundations/decisions.md:11310-11328` D-187 · `foundations/decisions.md:902-919` D-425 · `foundations/invariants.md:307-317` map-run-tiles · `foundations/invariants.md:407-416` map-run-layout · `foundations/invariants.md:385-394` walk-feasibility · `foundations/invariants.md:364-372` terrain-drawing-numbers · `foundations/invariants.md:237-246` content-identifiers · `foundations/invariants.md:1498-1506` function-and-file-size · `foundations/decisions.md:17417-17434` D-1161 · `foundations/decisions.md:17477-17489` D-1340 · `foundations/part_map.md:37-57` simulation · Foundation entries, rows 1, 3, 9, 11 and 12
- **Model:** strongest — the layout is composed and judged by eye
- **Risk:** none
- **Checks:** written first, failing: `tests/sim/uprooted-map.test.mjs`, which holds every number and sentence of the map written out, the recipe given by the first manual solving alone, and a hungry kitten setting the count back without an end of the run; before each build or test at least 5 GB of memory free, the tests in 2 processes; `npm test -- tests/sim/uprooted-map.test.mjs`; `npm test -- tests/sim/map-landscapes.test.mjs`; `npm test -- tests/sim/map-recipe.test.mjs`; `npm test -- tests/sim/fed-map.test.mjs`; `npm test -- tests/view/scene-landscape.test.mjs`; `npm test -- tests/view/scene-look.test.mjs`; `npm test -- tests/scene-stills.test.mjs`; `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_function_and_file_size.py`, in the background; one headless browser with at least 6 GB of memory free for the look at the layout, closed at the end
- **Depends on:** Slices 3 and 4 · Foundation entries, rows 3, 11 and 12

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Druga mapa kucharza karmi rysicę z młodym, według tych samych zasad co wędrowców; wilki ich nie atakują. — D-1090
- Settlements to record, row 3 — „Las — wykrot” otwiera „Las — wataha”, a nie pierwsza mapa kucharza. — D-1330
- Settlements to record, row 4 — Cel „Las — wykrot” nie podaje liczby wilków, bo bez nich nie ma mięsa. — D-1330
- Settlements to record, row 9 — Przepis na gulasz daje pierwsze ręczne rozwiązanie „Las — wykrot”. — D-1006

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-1090 — D-1090
- Foundation entries, row 3 — 3. New, D-1330: „Las — wykrot” is opened by „Las — wataha” and its goal names no number of wolves — D-1330
- Foundation entries, row 9 — 9. D-1006 — D-1006
- Foundation entries, row 11 — 11. D-136 — D-136
- Foundation entries, row 12 — 12. D-466 — D-466

## Current ranges of the foundation entries

The foundation step (commit 2b1479352) moved the lines of `foundations/decisions.md`; these hold in place of the ranges above. It wrote the card's warning as the new D-1331 (row 8; D-327 is unchanged) and the stew in the explanation of health into D-1027 (row 26; D-450 is unchanged).

- foundations/decisions.md:6650-6683 D-136
- foundations/decisions.md:6918-6948 D-466
- foundations/decisions.md:6994-7012 D-1029
- foundations/decisions.md:11470-11484 D-1092
- foundations/decisions.md:6869-6885 D-449
- foundations/decisions.md:6949-6963 D-485
- foundations/decisions.md:15695-15707 D-621
- foundations/decisions.md:15088-15102 D-314
- foundations/decisions.md:15708-15730 D-622
- foundations/decisions.md:9878-9896 D-1006
- foundations/decisions.md:7032-7046 D-1291
- foundations/decisions.md:11349-11368 D-187
- foundations/decisions.md:902-920 D-425
- foundations/decisions.md:17479-17496 D-1161
- foundations/decisions.md:17539-17551 D-1340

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
