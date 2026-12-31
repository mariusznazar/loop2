# Handoff — executor of Slice 9

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your stage: make Slice 9 of the plan, commit it on the task branch and return before review.

- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso. Your slice's base is `git rev-parse HEAD` as you find it.
- Method: `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- Frozen task: `docs/task-cycles/tusze-i-mieso/task.md` (read the passages copied below; more only where the slice needs it). Plan: `docs/task-cycles/tusze-i-mieso/plan.md`. No spec.
- Report: `docs/task-cycles/tusze-i-mieso/reports/executor-9-report.md`. The report file is the input of the cycle's scripts; writing it is wanted.
- Your directory for working copies: `.runs/executor-9/`. `cycle.md`, other handoffs and reports of the record directory are not yours to read unless named here. `.runs/proof/`, `.runs/orchestrator/` are not yours.
- Entries of the foundation are written already (commit 14227a1ff); find an entry by its number.
- Commit by path, never `git add -A`; commit messages in English in the style of the repository's log. Do not push.
- Where a test of your slice now holds a sentence that the *Verification* of an entry gives as unchecked, give the test its `decision:` line and take that part out of the field, by `.the-way/elements/decisions/template.md`; commit it with your slice and name the file in your report.

## How checks run on this machine (binding)

Before any test run or build check that at least 5 GB of memory is free. Tests in 2 processes. Wait for a result with a loop, never a fixed long sleep. `tests/quality`, `npm ci` and larger batches of tests always in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`. A trial break of code runs only with the test meant to catch it. No full gate. One headless browser at a time, only with at least 6 GB free, and closed at the end.

## Your section of the plan, word for word

### Slice 9 — carcasses, meat and dried meat are things of the game

- **Goal:** The data hold four new things in a file of their own, `src/browser/sim/data/item-rows-meat.ts`: „tusza wilka” and „tusza niedźwiedzia”, 5 places each and of the kind „Materiały”, with the property `dressing` that names meat and its number, 3 from the wolf and 5 from the bear, and is the property an action takes its targets by; „mięso”, of „Materiały”, which nobody eats; „suszone mięso”, of „Jedzenie”, made from 1 meat in 5 minutes by „Wytwórz”, 50 satiety, eaten in 5 minutes, whose making grows „Jedzenie” and whose recipe carries a mark that hunger at the camp does not stop it, which Slice 14 reads and the dried berry does not have. The first beaten wolf reveals the carcass of the wolf, the first beaten bear that of the bear, and either of them meat and dried meat. The description of a carcass tells the player to write it on „Wynieś”. They name the icon files of Slice 6: `wolf-carcass.svg`, `bear-carcass.svg`, `meat.svg`, `dried-meat.svg`. The rule of Slice 2, which computes from the mark `foodFromChest` what a map keeps out of the chest, takes in the carcasses, so carcass, meat and dried meat do not come from the chest onto Las — rozstaje, Las — młodnik and Zbocze — hala. The register of names and the full document of the saved game at version 48, which Slice 7 raised and which no server holds yet, know them. Nothing gives a carcass yet: that comes in Slice 10, and what the player sees of the things is left to the walk of Slice 18, since the running game reveals them only then in full: To do, 4 and 9.
- **Change:** `src/browser/sim/data/item-rows-meat.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/data/map-defs.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/former-names.test.mjs` · `tests/sim/kept-out-items.test.mjs` · `tests/sim/data.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `src/browser/sim/data/item-rows-dishes.ts` · `tests/sim/data.test.mjs:1683-1872` the test of the things of the data, each item stands under its one kind · `tests/sim/data.test.mjs:2409-2570` the character skills grow the listed pairs of verb and target · `tests/sim/data.test.mjs:3126-3207` each revealing event reveals exactly the actions, conditions and items · `guidelines/coding-saved-game.md:136-285` Wersja podnoszona razem z kształtem · `docs/task-cycles/tusze-i-mieso/task.md:31-36` To do, 2 · `docs/task-cycles/tusze-i-mieso/task.md:43-46` To do, 4 · `docs/task-cycles/tusze-i-mieso/task.md:60-60` To do, 8 · `docs/task-cycles/tusze-i-mieso/task.md:61-61` To do, 9 · `foundations/decisions.md:9769-9790` D-487 · `foundations/decisions.md:8881-8912` D-479 · `foundations/decisions.md:11442-11455` D-1092 · `foundations/decisions.md:11457-11470` D-1290 · `foundations/decisions.md:6234-6249` D-1060 · `foundations/invariants.md:237-246` content-identifiers · `foundations/invariants.md:1448-1456` former-identifiers · `foundations/invariants.md:341-351` icon-credits · `foundations/part_map.md:37-58` simulation · Foundation entries, rows 1 and 2
- **Model:** same — the orchestrator runs on Sonnet, so the cheaper class is Haiku, not trusted with a slice that reads this much of the code and the guidelines
- **Risk:** none
- **Checks:** written first, failing: the cases of the four things in `tests/sim/data.test.mjs` and of the three maps in `tests/sim/kept-out-items.test.mjs`; before each build or test at least 5 GB of memory free; `npm test -- tests/sim/data.test.mjs`; `npm test -- tests/sim/kept-out-items.test.mjs`; `npm test -- tests/sim/fed-map.test.mjs`; `npm test -- tests/sim/former-names.test.mjs`; `npm test -- tests/sim/content-identifiers.test.mjs`; `npm test -- tests/sim/descriptions.test.mjs`; `npm test -- tests/sim/carried-fields.test.mjs`; `npm test -- tests/sim/saved-game.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 2, 4, 6 and 8 · Foundation entries, rows 1 and 2

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Surowego mięsa nikt nie je: suszy je każda postać, jak jagody, także w obozie, a gotowanie to potrawa mięsna z przepisu. — D-1310
- Settlements to record, row 2 — Mięso jest na razie jedno, z wilka i z niedźwiedzia takie samo, a z niedźwiedzia jest go więcej. — D-1311

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. New: raw meat is eaten by nobody, any character dries it — D-1310
- Foundation entries, row 2 — 2. New: one kind of meat from every animal, more of it from the bear — D-1311

## Rows of the plan's *Foundation entries* that your section names

| 1. New: raw meat is eaten by nobody, any character dries it | decision | Settlements to record, row 1 | Slices 9, 14 | entry: D-1310
| 2. New: one kind of meat from every animal, more of it from the bear | decision | Settlements to record, row 2 | Slices 9, 12 | entry: D-1311

## Passages of the task that your *Read* names

### task.md:31-36 To do, 2

2. **Tusze.** Nowe rzeczy „tusza wilka” i „tusza niedźwiedzia”, liczone w sztukach. Pokonany wilk albo niedźwiedź zostawia zawsze jedną. Lis nie zostawia żadnej, więc pierwsze mięso daje wilk na „Las — wataha” albo „Zbocze”, a nie „Las — głębiej”, gdzie napada lis.
   - Tusza wpada do plecaka tylko wtedy, gdy stoi na liście „Wynieś” tego przejścia, a w plecaku jest ich mniej, niż lista mówi. Dotyczy to każdej postaci, także kucharza.
   - Ta sama zasada działa w przejściu ręcznym, w pętli, w 12 próbach oceny programu i w przyrządzie do pomiaru: każde czyta listę „Wynieś” swojego programu, ustaloną na początku przejścia.
   - Skóra, kieł i futro wpadają jak dziś, przed tuszą.
   - Tusza z listy, na którą nie ma 5 wolnych miejsc, przepada. Gdy wśród straconych łupów jest tusza, kronika pisze „za mało miejsca w plecaku” zamiast „plecak pełny”. O tuszy, której lista nie chce, kronika milczy.
   - Tusze, mięso i suszone mięso nie wchodzą ze skrzynki na mapę, na której karmi się innych jedzeniem z miejsca („Las — rozstaje”), ani na mapę, która wymaga potrawy („Las — młodnik”, „Zbocze — hala”).
### task.md:43-46 To do, 4

4. **Mięso.** „Mięso” jest jedno, z wilka i z niedźwiedzia takie samo, i jest surowe: nikt go nie je. Każda postać suszy je czynnością „Wytwórz”, tak jak jagody, na mapie i w obozie.
   - Z 1 mięsa powstaje w 5 minut 1 „suszone mięso”, które daje 50 sytości i je się 5 minut.
   - Suszenie i jedzenie rozwija „Jedzenie”, a jego gałęzie działają jak przy suszonej jagodzie. Suszone mięso nie jest potrawą: nic nie spowalnia i nie przerywa działania zjedzonej potrawy.
   - Potrawa mięsna z przepisu przychodzi z zadaniem 18.
### task.md:60-60 To do, 8

8. **Odkrycia.** Pierwszy pokonany wilk odsłania tuszę wilka, pierwszy pokonany niedźwiedź tuszę niedźwiedzia, każdy z nich także mięso i suszone mięso, a spotkanie kucharza „Opraw” i drzewo „Oprawianie”. Dopóki gracz nie zna żadnej tuszy, „Opraw” stoi w wyborze wyszarzone z powodem „nie znasz jeszcze celu”. Kto ma to już za sobą, dostaje je przy wczytaniu zapisu.
### task.md:61-61 To do, 9

9. **Wybór w regule.** Tusze i surowe mięso mają rodzaj „Materiały”, suszone mięso „Jedzenie” i działa tu jak suszona jagoda. Szczegóły mięsa mówią „Skąd: Opraw (1 tusza wilka)” i, w osobnej linii, „Skąd: Opraw (1 tusza niedźwiedzia)”.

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
