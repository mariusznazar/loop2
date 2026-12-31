# Handoff — executor of Slice 15

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your stage: make Slice 15 of the plan, commit it on the task branch and return before review.

- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso. Your slice's base is `git rev-parse HEAD` as you find it.
- Method: `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- Frozen task: `docs/task-cycles/tusze-i-mieso/task.md` (read the passages copied below; more only where the slice needs it). Plan: `docs/task-cycles/tusze-i-mieso/plan.md`. No spec.
- Report: `docs/task-cycles/tusze-i-mieso/reports/executor-15-report.md`. The report file is the input of the cycle's scripts; writing it is wanted.
- Your directory for working copies: `.runs/executor-15/`. `cycle.md`, other handoffs and reports of the record directory are not yours to read unless named here. `.runs/proof/`, `.runs/orchestrator/` are not yours.
- Entries of the foundation are written already (commit 14227a1ff); find an entry by its number.
- Commit by path, never `git add -A`; commit messages in English in the style of the repository's log. Do not push.
- Where a test of your slice now holds a sentence that the *Verification* of an entry gives as unchecked, give the test its `decision:` line and take that part out of the field, by `.the-way/elements/decisions/template.md`; commit it with your slice and name the file in your report.

## How checks run on this machine (binding)

Before any test run or build check that at least 5 GB of memory is free. Tests in 2 processes. Wait for a result with a loop, never a fixed long sleep. `tests/quality`, `npm ci` and larger batches of tests always in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`. A trial break of code runs only with the test meant to catch it. No full gate. One headless browser at a time, only with at least 6 GB free, and closed at the end.

## Your section of the plan, word for word

### Slice 15 — the chronicle and the cards of things speak of carcasses and meat

- **Goal:** Where a carcass that the list named is among the loot that was lost, the chronicle says „za mało miejsca w plecaku” in place of „plecak pełny”, in both of its sentences on loot; of a carcass off the list it says nothing, since Slice 10 gives no event for it. The details of a carcass say „zajmuje 5 miejsc”, read from `places` of the thing. The details of meat say „Skąd: Opraw (1 tusza wilka)” and, on a line of its own, „Skąd: Opraw (1 tusza niedźwiedzia)”, both read from the property `dressing` of the carcasses; dried meat names „Wytwórz” through what already stands. The list of the plates of the actions in the test of the pictures knows „Opraw” with a carcass. Beside that, `ruleFaultWords` asks for each reason of a mark by its name and throws for one that has no words, so that Slice 16 can add a reason before Slice 17 gives it its words; its present sentences stay. The walk is left to Slice 18, which walks all of the game's screens with a carcass: To do, 2 and 9, and the third sentence of To do, 1.
- **Change:** `src/browser/view/chronicle-entries.ts` · `src/browser/view/knowledge-facts.ts` · `src/browser/view/rule-fault-words.ts` · `tests/view/chronicle-loot.test.mjs` · `tests/view/knowledge-facts.test.mjs` · `tests/view/scene-picture.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `tests/view/scene-picture.test.mjs:470-560` the target of each action · `docs/task-cycles/tusze-i-mieso/task.md:27-36` To do, 1 and 2 · `docs/task-cycles/tusze-i-mieso/task.md:61-61` To do, 9 · `foundations/decisions.md:9762-9783` D-487 · Foundation entries, rows 18 and 30 · `foundations/decisions.md:15012-15026` D-1314
- **Model:** same — the orchestrator runs on Sonnet, so the cheaper class is Haiku, not trusted with a slice that reads this much of the code and the guidelines
- **Risk:** none
- **Checks:** written first, failing: the cases of a lost carcass in `tests/view/chronicle-loot.test.mjs` and of the two lines in `tests/view/knowledge-facts.test.mjs`; before each build or test at least 5 GB of memory free; `npm test -- tests/view/chronicle-loot.test.mjs`; `npm test -- tests/view/chronicle-entries.test.mjs`; `npm test -- tests/view/knowledge-facts.test.mjs`; `npm test -- tests/view/knowledge-card-facts.test.mjs`; `npm test -- tests/view/scene-picture.test.mjs`; `npm test -- tests/view/rule-fault-words.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 10 and 12 · Foundation entries, rows 18 and 30

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 15 — O tuszy, która się nie zmieściła, kronika mówi „za mało miejsca w plecaku”, a o tuszy spoza listy milczy. — D-1314

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 18 — 18. D-340 — D-340 — D-1314
- Foundation entries, row 30 — 30. D-487 — D-487 — D-487

## Rows of the plan's *Foundation entries* that your section names

| 18. D-340 | decision | Settlements to record, row 15 | Slice 15 | entry: D-1314
| 30. D-487 | decision | Decisions in play: where meat and dried meat come from | Slice 15 | entry: D-487

## Passages of the task that your *Read* names

### task.md:27-36 To do, 1 and 2

1. **Miejsca.** Plecak i skrzynka liczą zajęte miejsca, a nie sztuki. Tusza zajmuje 5 miejsc, każda inna rzecz 1.
   - Tak samo liczą się: wolne miejsca przy zbieraniu, łupie, wytwarzaniu i gotowaniu, listy „Zabierz” i „Wynieś”, limity wejścia i wyjścia mapy, komplet przy „Czekaj na komplet” oraz warunek „Wolne miejsca w plecaku”.
   - Tusza mieści się cała albo wcale. Gdy tusza z listy się nie mieści, następne pozycje listy dalej zajmują to, co zostało.
   - Liczniki plecaka i skrzynki oraz pasek zapełnienia skrzynki pokazują zajęte miejsca. Szczegóły tuszy mówią „zajmuje 5 miejsc”. „Zapas” i „Zapas w skrzynce” dalej liczą sztuki. Ostrzeżenie o limicie wejścia brzmi „mapa wpuszcza najwyżej {n} miejsc”.
2. **Tusze.** Nowe rzeczy „tusza wilka” i „tusza niedźwiedzia”, liczone w sztukach. Pokonany wilk albo niedźwiedź zostawia zawsze jedną. Lis nie zostawia żadnej, więc pierwsze mięso daje wilk na „Las — wataha” albo „Zbocze”, a nie „Las — głębiej”, gdzie napada lis.
   - Tusza wpada do plecaka tylko wtedy, gdy stoi na liście „Wynieś” tego przejścia, a w plecaku jest ich mniej, niż lista mówi. Dotyczy to każdej postaci, także kucharza.
   - Ta sama zasada działa w przejściu ręcznym, w pętli, w 12 próbach oceny programu i w przyrządzie do pomiaru: każde czyta listę „Wynieś” swojego programu, ustaloną na początku przejścia.
   - Skóra, kieł i futro wpadają jak dziś, przed tuszą.
   - Tusza z listy, na którą nie ma 5 wolnych miejsc, przepada. Gdy wśród straconych łupów jest tusza, kronika pisze „za mało miejsca w plecaku” zamiast „plecak pełny”. O tuszy, której lista nie chce, kronika milczy.
   - Tusze, mięso i suszone mięso nie wchodzą ze skrzynki na mapę, na której karmi się innych jedzeniem z miejsca („Las — rozstaje”), ani na mapę, która wymaga potrawy („Las — młodnik”, „Zbocze — hala”).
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
