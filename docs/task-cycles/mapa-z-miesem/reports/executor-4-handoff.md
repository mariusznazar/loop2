# Handoff — executor of Slice 4

Stage: `make-change`, method `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".

- Slice base: e87f1d50d2eee98d3ccd412b95054b54406ca311.
- Report path: `.runs/task-cycles/mapa-z-miesem/reports/executor-4-report.md`
- Your directory for working copies: `.runs/executor-4/`

## Your section of the plan, word for word (`.runs/task-cycles/mapa-z-miesem/plan.md`)

### Slice 4 — the stew strengthens „Uderz”

- **Goal:** The data hold the dish „gulasz”, identifier `stew`, icon `stew` (its file is of Slice 2): 2 „mięso” and 1 „grzyb”, 60 satiety, eaten in 5 minutes, cooked by „Ugotuj” and „Ugotuj w garnku” on a map and at the camp as every dish is, revealed by the recipe a map gives, as `mushroomsWithBerries` is. A dish gets a third kind of effect beside `slows` and `hastens`: more damage of one action, here 4 to `strike` for 180 game minutes; a dish holds exactly one of the three. While it works, „Uderz” deals 4 more with every weapon and for every character, added in `fought` of `combat.ts`, where the run is at hand; „Rzuć”, „Kopnij”, „Kontra” and the spells do not change, and neither does `combatDamage`, which knows no run. The other rules of a dish are shared and need no code: the last dish eaten works, its minutes stand still in a fight, and at the camp it gives satiety alone while its minutes pass as those of any dish do (D-1028). Food rules of the maps take it in by themselves, so it does not enter „Las — rozstaje” and enters the maps that ask for a dish. This slice makes the case of `stew.svg` of Slice 2 pass. It leaves failing, until Slice 10, the lists of things in `tests/sim/content-identifiers.test.mjs`, `former-names.test.mjs`, `kept-out-items.test.mjs`, `program-closed-lists.test.mjs` and `data.test.mjs`, and until Slice 15 the case of the saved game that its full document holds every thing, as far as they fail; until Slice 5 a case that every recipe given by a map has its map, if one fails. Its words on the screen are Slice 9: To do, 7.
- **Change:** `src/browser/sim/data/items.ts` · `src/browser/sim/data/item-rows-dishes.ts` · `src/browser/sim/cooking.ts` · `src/browser/sim/combat.ts` · `tests/sim/dishes-data.test.mjs` · `tests/sim/dish-effect.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `tests/sim/mushrooms-with-berries.test.mjs` · `src/browser/sim/data/item-rows-meat.ts` · `src/browser/sim/program.ts:575-610` combatDamage · `src/browser/sim/combat-spells.ts` · `.runs/task-cycles/mapa-z-miesem/task.md:44-47` To do, 7 · `.runs/task-cycles/mapa-z-miesem/task.md:207-224` Settlements to record · `foundations/decisions.md:7854-7875` D-1023 · `foundations/decisions.md:8073-8100` D-144 · `foundations/decisions.md:9849-9864` D-1006 · `foundations/decisions.md:7877-7890` D-1024 · `foundations/decisions.md:7892-7903` D-1025 · `foundations/decisions.md:9285-9300` D-1026 · `foundations/decisions.md:5300-5314` D-1028 · `foundations/decisions.md:8876-8907` D-479 · `foundations/decisions.md:11446-11459` D-1290 · `foundations/decisions.md:11431-11444` D-1092 · `foundations/decisions.md:8317-8336` D-774 · `foundations/invariants.md:237-246` content-identifiers · `foundations/invariants.md:227-235` simulation-inputs · `foundations/invariants.md:165-174` map-run-repeatability · `foundations/invariants.md:1508-1516` instrument-game-agreement · `foundations/part_map.md:37-57` simulation · Foundation entries, rows 6, 7, 9 and 10
- **Model:** same — the slice reads much code and rules at once, and a wrong word or rule here shows only in a later slice
- **Risk:** none
- **Checks:** written first, failing: cases in `dish-effect.test.mjs` of „Uderz” with two weapons and with a mage, of „Rzuć”, „Kopnij”, „Kontra” and a spell unchanged, of the end of the 180 minutes, of the next dish taking the effect away, of the camp; before each build or test at least 5 GB of memory free, the tests in 2 processes; `npm test -- tests/sim/dish-effect.test.mjs`; `npm test -- tests/sim/dishes-data.test.mjs`; `npm test -- tests/sim/combat.test.mjs`; `npm test -- tests/sim/combat-spells.test.mjs`; `npm test -- tests/sim/mushrooms-with-berries.test.mjs`; `npm test -- tests/sim/camp-landing.test.mjs`; `npm test -- tests/balance/dishes.test.mjs`; `npm test -- tests/view/icons.test.mjs`
- **Depends on:** Slice 3 · Foundation entries, rows 6, 7, 9 and 10

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 6 — Gulasz przez 180 minut gry dodaje 4 obrażenia do „Uderz”, każdą bronią, a nie do rzutu, kopnięcia, kontry ani czarów. — D-1023, D-144
- Settlements to record, row 7 — Pierwsza potrawa mięsna nazywa się „gulasz” i jest z 2 mięs i 1 grzyba. — D-1023
- Settlements to record, row 9 — Przepis na gulasz daje pierwsze ręczne rozwiązanie „Las — wykrot”. — D-1006
- Settlements to record, row 10 — Gulasz w obozie daje samą sytość. — D-1028

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 6 — 6. D-1023 — D-1023
- Foundation entries, row 7 — 7. D-144 — D-144
- Foundation entries, row 9 — 9. D-1006 — D-1006
- Foundation entries, row 10 — 10. D-1028 — D-1028

## Current ranges of the foundation entries

The foundation step (commit 2b1479352) moved the lines of `foundations/decisions.md`; these hold in place of the ranges above. It wrote the card's warning as the new D-1331 (row 8; D-327 is unchanged) and the stew in the explanation of health into D-1027 (row 26; D-450 is unchanged).

- foundations/decisions.md:7877-7901 D-1023
- foundations/decisions.md:8100-8130 D-144
- foundations/decisions.md:9878-9896 D-1006
- foundations/decisions.md:7902-7916 D-1024
- foundations/decisions.md:7917-7930 D-1025
- foundations/decisions.md:9314-9331 D-1026
- foundations/decisions.md:5300-5317 D-1028
- foundations/decisions.md:8905-8937 D-479
- foundations/decisions.md:11485-11499 D-1290
- foundations/decisions.md:11470-11484 D-1092
- foundations/decisions.md:8346-8366 D-774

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
