# Handoff — executor of Slice 14

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your stage: make Slice 14 of the plan, commit it on the task branch and return before review.

- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso. Your slice's base is `git rev-parse HEAD` as you find it.
- Method: `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- Frozen task: `docs/task-cycles/tusze-i-mieso/task.md` (read the passages copied below; more only where the slice needs it). Plan: `docs/task-cycles/tusze-i-mieso/plan.md`. No spec.
- Report: `docs/task-cycles/tusze-i-mieso/reports/executor-14-report.md`. The report file is the input of the cycle's scripts; writing it is wanted.
- Your directory for working copies: `.runs/executor-14/`. `cycle.md`, other handoffs and reports of the record directory are not yours to read unless named here. `.runs/proof/`, `.runs/orchestrator/` are not yours.
- Entries of the foundation are written already (commit 14227a1ff); find an entry by its number.
- Commit by path, never `git add -A`; commit messages in English in the style of the repository's log. Do not push.
- Where a test of your slice now holds a sentence that the *Verification* of an entry gives as unchecked, give the test its `decision:` line and take that part out of the field, by `.the-way/elements/decisions/template.md`; commit it with your slice and name the file in your report.

## How checks run on this machine (binding)

Before any test run or build check that at least 5 GB of memory is free. Tests in 2 processes. Wait for a result with a loop, never a fixed long sleep. `tests/quality`, `npm ci` and larger batches of tests always in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`. A trial break of code runs only with the test meant to catch it. No full gate. One headless browser at a time, only with at least 6 GB free, and closed at the end.

## Your section of the plan, word for word

### Slice 14 — the camp dresses carcasses and dries meat, and the lists of the tests know them

- **Goal:** „Opraw” stands last among the actions of a camp program, with a description that speaks of the chest: the carcass comes from the chest and the meat goes into it, and „Zostaw co najmniej” holds back carcasses and meat as it does everything. A character who is no cook passes such a rule over. Neither hunger nor a campfire that does not burn stops the dressing. The drying of meat needs a burning campfire as every making does, and hunger does not stop it: the mark that Slice 9 gave the recipe of dried meat says so, and dried berries stay as they are. A character with no camp program eats dried meat and not raw meat. The card says „W obozie · robi: mięso”, and the report from the camp names the meat and the practice through what it already reads. The new test shows the last of the *Acceptance criteria*: a hungry character with raw meat alone in the chest, a rule of drying and a burning campfire dries the meat and then eats it. The rules stay in `dressing.ts` of Slice 12, which the camp calls. The lists of the tests of the simulation that name every action and thing are brought up to date here for the action and the tree of Slices 12 and 13. The card and the report on the screen are Slice 17, and the walk is left to Slice 18: To do, 7. By D-244, a missing meat of a whole set names the cook whose camp program holds „Opraw” of a carcass that gives it, in `makersOf` of `waited-things.ts`, held by a case of `tests/sim/camp-dressing.test.mjs`.
- **Change:** `src/browser/sim/data/camp-programs.ts` · `src/browser/sim/camp-pick.ts` · `src/browser/sim/camp-landing.ts` · `src/browser/sim/waited-things.ts` · `tests/sim/camp-dressing.test.mjs` · `tests/sim/camp-programs.test.mjs` · `tests/sim/data.test.mjs` · `tests/sim/rule-pick-data.test.mjs` · `tests/sim/program-closed-lists.test.mjs` · `tests/sim/former-names.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `src/browser/sim/cooking.ts` · `tests/sim/camp-cooking.test.mjs` · `tests/sim/data.test.mjs:1320-1424` each action names its group · `tests/sim/data.test.mjs:2409-2660` the character skills grow the listed pairs, the trees stand in four groups · `tests/sim/data.test.mjs:3060-3207` each revealing event reveals exactly its actions, conditions and items · `docs/task-cycles/tusze-i-mieso/task.md:54-59` To do, 7 · `docs/task-cycles/tusze-i-mieso/task.md:67-72` Acceptance criteria · `foundations/decisions.md:12028-12049` D-1004 · `foundations/decisions.md:10364-10387` D-992 · `foundations/decisions.md:7877-7890` D-1024 · `foundations/decisions.md:12068-12079` D-1008 · `foundations/decisions.md:12081-12096` D-1009 · `foundations/decisions.md:7561-7581` D-64 · `foundations/invariants.md:1628-1636` new-mechanic-entries · `foundations/invariants.md:1188-1196` catch-up-state · `foundations/glossary.md:32-37` camp program · `foundations/glossary.md:111-116` at the camp · Foundation entries, rows 1 and 4 · `foundations/decisions.md:11669-11690` D-244
- **Model:** same — the orchestrator runs on Sonnet, so the cheaper class is Haiku, not trusted with a slice that reads this much of the code and the guidelines
- **Risk:** none
- **Checks:** written first, failing: `tests/sim/camp-dressing.test.mjs`; before each build or test at least 5 GB of memory free; `npm test -- tests/sim/camp-dressing.test.mjs`; `npm test -- tests/sim/camp-programs.test.mjs`; `npm test -- tests/sim/camp-pick.test.mjs`; `npm test -- tests/sim/camp-landing.test.mjs`; `npm test -- tests/sim/camp-minutes.test.mjs`; `npm test -- tests/sim/camp-cooking.test.mjs`; `npm test -- tests/sim/waited-things.test.mjs`; `npm test -- tests/sim/data.test.mjs`; `npm test -- tests/sim/rule-pick-data.test.mjs`; `npm test -- tests/sim/program-closed-lists.test.mjs`; `npm test -- tests/sim/former-names.test.mjs`; `npm test -- tests/invariants/test_new_mechanic_entries.py`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 12 and 13 · Foundation entries, rows 1 and 4

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Surowego mięsa nikt nie je: suszy je każda postać, jak jagody, także w obozie, a gotowanie to potrawa mięsna z przepisu. — D-1310
- Settlements to record, row 10 — Oprawianie nie wymaga noża ani ognia, a napaść przerywa je bez straty tuszy. — D-1313

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. New: raw meat is eaten by nobody, any character dries it — D-1310
- Foundation entries, row 4 — 4. New: dressing asks for no knife and no fire, and an attack breaks it off without the loss of the carcass — D-1313

## Rows of the plan's *Foundation entries* that your section names

| 1. New: raw meat is eaten by nobody, any character dries it | decision | Settlements to record, row 1 | Slices 9, 14 | entry: D-1310
| 4. New: dressing asks for no knife and no fire, and an attack breaks it off without the loss of the carcass | decision | Settlements to record, row 10 | Slices 12, 14 | entry: D-1313

## Passages of the task that your *Read* names

### task.md:54-59 To do, 7

7. **Obóz.** Do programu obozowego wchodzi „Opraw — {tusza}”, na końcu listy czynności, z opisem, który mówi o skrzynce.
   - Tusza schodzi ze skrzynki, a mięso trafia do skrzynki. „Zostaw co najmniej” działa także dla tusz oraz surowego i suszonego mięsa.
   - Suszenie mięsa wymaga w obozie palącego się ogniska, jak każde wytwarzanie, ale głód go nie zatrzymuje. Inaczej głodna postać stałaby przy skrzynce pełnej surowego mięsa. „Działa mimo głodu” jest cechą przepisu w danych, a nie nazwą mięsa w zasadach.
   - Głód ani zgaszone ognisko nie zatrzymują oprawiania. Postać, która nie jest kucharzem, pomija tę regułę.
   - Karta postaci mówi „W obozie · robi: mięso”, a raport po powrocie wymienia zrobione mięso i wprawę w oprawianiu.
   - Postać bez programu obozowego je suszone mięso jak zwykłe jedzenie, a surowego nie rusza.
### task.md:67-72 Acceptance criteria

### Acceptance criteria

- Przejście na mapie i pomiar programu wzorcowego bez tuszy na liście „Wynieś” dają z tego samego ziarna ten sam wynik co przed zmianą.
- Ocena programu z tuszą na liście „Wynieś” i regułą „Opraw” daje z danego ziarna ten sam przebieg co przejście tego programu z tego ziarna.
- Kucharz z jedną tuszą na liście „Wynieś”, który oprawia każdą na miejscu, w jednym przejściu zabiera tuszę także z następnego pokonanego wilka.
- Głodna postać w obozie, która ma w skrzynce tylko surowe mięso, regułę suszenia i palące się ognisko, suszy mięso i potem je zjada.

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
