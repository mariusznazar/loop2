# Handoff — executor of Slice 13

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your stage: make Slice 13 of the plan, commit it on the task branch and return before review.

- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso. Your slice's base is `git rev-parse HEAD` as you find it.
- Method: `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- Frozen task: `docs/task-cycles/tusze-i-mieso/task.md` (read the passages copied below; more only where the slice needs it). Plan: `docs/task-cycles/tusze-i-mieso/plan.md`. No spec.
- Report: `docs/task-cycles/tusze-i-mieso/reports/executor-13-report.md`. The report file is the input of the cycle's scripts; writing it is wanted.
- Your directory for working copies: `.runs/executor-13/`. `cycle.md`, other handoffs and reports of the record directory are not yours to read unless named here. `.runs/proof/`, `.runs/orchestrator/` are not yours.
- Entries of the foundation are written already (commit 14227a1ff); find an entry by its number.
- Commit by path, never `git add -A`; commit messages in English in the style of the repository's log. Do not push.
- Where a test of your slice now holds a sentence that the *Verification* of an entry gives as unchecked, give the test its `decision:` line and take that part out of the field, by `.the-way/elements/decisions/template.md`; commit it with your slice and name the file in your report.

## How checks run on this machine (binding)

Before any test run or build check that at least 5 GB of memory is free. Tests in 2 processes. Wait for a result with a loop, never a fixed long sleep. `tests/quality`, `npm ci` and larger batches of tests always in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`. A trial break of code runs only with the test meant to catch it. No full gate. One headless browser at a time, only with at least 6 GB free, and closed at the end.

## Your section of the plan, word for word

### Slice 13 — the tree „Oprawianie” and the movement of the dressing

- **Goal:** The cook alone has the tree „Oprawianie” among its predispositions, revealed by the meeting of the cook; each finished „Opraw” adds 1 practice whatever the number of pieces, and its levels stand at 2, 5, 10 and 17. „Szybkie oprawianie”, of the first tier, costs 1, 1 and 1 and takes 4 minutes off the 20 for each rank. „Dokładne cięcie”, of the second tier, costs 1 and 2 and adds 15 percentage points of the chance of one more piece of meat for each rank, drawn from `dressingRandom`, which Slice 11 put into the map run and the camp; without the branch nothing is drawn, and the additional piece that has no place is lost with no word. Their data stand in `src/browser/sim/data/branches-of-dressing.ts`. At the dressing the cook bends with a knife in the near hand, the drawing `stoneKnife` that the game already has, the same with every carcass, and no carcass is seen. The full document of the saved game at version 48 and the test of the sources of things know the action, the tree and its branches; the other lists of the tests, among them `tests/sim/data.test.mjs` and `tests/sim/former-names.test.mjs`, stay failing until Slice 14. The walk of the tree on Postać and in Wiedza and of the movement is left to Slice 18, since the chronicle and the words of meat come first: To do, 5 and 11. The comment of `branch-effects.ts` that speaks of pieces of room for each rank speaks of places. Slice 12 already added the skill `dressing` with its practice, thresholds and the cook's predisposition (`data/skills.ts`, `data/archetypes.ts`), so this slice adds the branches; `tests/sim/counter.test.mjs` fails until then, on a tree of no points.
- **Change:** `src/browser/sim/data/skills.ts` · `src/browser/sim/data/branches-of-dressing.ts` · `src/browser/sim/branch-effects.ts` · `src/browser/sim/data/archetypes.ts` · `src/browser/sim/dressing.ts` · `src/browser/sim/landing.ts` · `src/browser/sim/data/movements-cooking.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/item-sources.test.mjs` · `tests/sim/dressing-tree.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `src/browser/sim/data/branches-of-cooking.ts` · `tests/sim/cooking-tree.test.mjs` · `src/browser/sim/cooking.ts` · `.claude/skills/loop2-scene-art/SKILL.md:241-362` Movements · `docs/task-cycles/tusze-i-mieso/task.md:47-50` To do, 5 · `docs/task-cycles/tusze-i-mieso/task.md:63-63` To do, 11 · `foundations/decisions.md:8878-8909` D-479 · `foundations/decisions.md:8992-9017` D-495 · `foundations/decisions.md:9019-9044` D-496 · `foundations/decisions.md:8959-8974` D-493 · `foundations/decisions.md:9141-9158` D-770 · `foundations/decisions.md:9289-9304` D-1026 · `foundations/decisions.md:6293-6342` D-22 · `foundations/decisions.md:15743-15772` D-720 · `foundations/decisions.md:8638-8651` D-193 · `foundations/invariants.md:176-186` simulation-randomness · `foundations/invariants.md:1368-1376` scene-picture-coverage · Foundation entries, rows 3 and 4
- **Model:** same — the branches reach the price, the end of the action and the chance, and the movement is judged by eye
- **Risk:** none
- **Checks:** written first, failing: `tests/sim/dressing-tree.test.mjs`, with the same draws from the same seed and no other stream moved; before each build or test at least 5 GB of memory free; `npm test -- tests/sim/dressing-tree.test.mjs`; `npm test -- tests/sim/dressing.test.mjs`; `npm test -- tests/sim/counter.test.mjs`; `npm test -- tests/sim/item-sources.test.mjs`; `npm test -- tests/sim/cooking-tree.test.mjs`; `npm test -- tests/sim/archetypes.test.mjs`; `npm test -- tests/sim/skills.test.mjs`; `npm test -- tests/sim/tiers.test.mjs`; `npm test -- tests/view/doing-movements.test.mjs`; `npm test -- tests/sim/carried-fields.test.mjs`; `npm test -- tests/sim/saved-game.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 11 and 12 · Foundation entries, rows 3 and 4

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 3 — Oprawianie rozwija osobne drzewo kucharza „Oprawianie”, na razie bez gałęzi „Przynęta”. — D-1312
- Settlements to record, row 10 — Oprawianie nie wymaga noża ani ognia, a napaść przerywa je bez straty tuszy. — D-1313

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — 3. New: the cook's own tree „Oprawianie”, its two branches, prices and effects, without „Przynęta” — D-1312
- Foundation entries, row 4 — 4. New: dressing asks for no knife and no fire, and an attack breaks it off without the loss of the carcass — D-1313

## Rows of the plan's *Foundation entries* that your section names

| 3. New: the cook's own tree „Oprawianie”, its two branches, prices and effects, without „Przynęta” | decision | Settlements to record, row 3 | Slices 11, 13 | entry: D-1312
| 4. New: dressing asks for no knife and no fire, and an attack breaks it off without the loss of the carcass | decision | Settlements to record, row 10 | Slices 12, 14 | entry: D-1313

## Passages of the task that your *Read* names

### task.md:47-50 To do, 5

5. **Drzewo „Oprawianie”**, umiejętność tylko kucharza. Rośnie o 1 od każdej skończonej czynności „Opraw”, bez względu na liczbę sztuk. Progi 2, 5, 10, 17 dają 4 punkty, a całe drzewo kosztuje 6, czyli punkty kupują 67%.
   - Od poziomu 1 „Szybkie oprawianie”, ceny 1, 1, 1: −4 minuty oprawiania na stopień.
   - Od poziomu 2 „Dokładne cięcie”, ceny 1, 2: +15 punktów procentowych szansy na jedną sztukę mięsa więcej, losowanej raz na oprawienie, z własnego generatora.
   - Dodatkowa sztuka, na którą nie ma miejsca, przepada bez wpisu w kronice, jak nadmiarowa porcja przy gotowaniu.
### task.md:63-63 To do, 11

11. **Ruch.** Przy oprawianiu kucharz pochyla się z nożem w ręce, tak samo przy każdej tuszy; nóż to istniejący rysunek kamiennego noża, a tuszy nie widać.

## Copied word for word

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
