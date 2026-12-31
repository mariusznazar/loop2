# Handoff — executor of Slice 17

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your stage: make Slice 17 of the plan, commit it on the task branch and return before review.

- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso. Your slice's base is `git rev-parse HEAD` as you find it.
- Method: `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- Frozen task: `docs/task-cycles/tusze-i-mieso/task.md` (read the passages copied below; more only where the slice needs it). Plan: `docs/task-cycles/tusze-i-mieso/plan.md`. No spec.
- Report: `docs/task-cycles/tusze-i-mieso/reports/executor-17-report.md`. The report file is the input of the cycle's scripts; writing it is wanted.
- Your directory for working copies: `.runs/executor-17/`. `cycle.md`, other handoffs and reports of the record directory are not yours to read unless named here. `.runs/proof/`, `.runs/orchestrator/` are not yours.
- Entries of the foundation are written already (commit 14227a1ff); find an entry by its number.
- Commit by path, never `git add -A`; commit messages in English in the style of the repository's log. Do not push.
- Where a test of your slice now holds a sentence that the *Verification* of an entry gives as unchecked, give the test its `decision:` line and take that part out of the field, by `.the-way/elements/decisions/template.md`; commit it with your slice and name the file in your report.

## How checks run on this machine (binding)

Before any test run or build check that at least 5 GB of memory is free. Tests in 2 processes. Wait for a result with a loop, never a fixed long sleep. `tests/quality`, `npm ci` and larger batches of tests always in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`. A trial break of code runs only with the test meant to catch it. No full gate. One headless browser at a time, only with at least 6 GB free, and closed at the end.

## Your section of the plan, word for word

### Slice 17 — the words of the mark, of the camp and the pick with „Opraw”

- **Goal:** `ruleFaultWords` gives words to the reason `notBrought`, for which it throws since Slice 15. The mark of that reason, which Slice 16 gives a rule „Opraw” whose carcass stands on neither list, explains itself: write the carcass on „Wynieś”, and it works from the next map run. The card of a character at the camp says „W obozie · robi: mięso” while it dresses, from the helper of Slice 12 that gives what an action makes. The tests of the pick of a rule and of the editor know „Opraw” in the group „Żywność” between „Ugotuj w garnku” and „Nakarm”, on the plate of fire and food. The walk is left to Slice 18, which walks the editor, the mark and the camp: To do, 3 and 7. The doc comment of `causeOf` in `src/browser/view/rule-fault.tsx` says null is for a contradictory rule; after Slice 16 it is null for `notBrought` too, so correct it.
- **Change:** `src/browser/view/rule-fault-words.ts` · `src/browser/view/camp-lines.ts` · `tests/view/rule-fault-words.test.mjs` · `tests/view/camp-lines.test.mjs` · `tests/view/rule-picks.test.mjs` · `tests/view/program-editor.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `tests/view/program-editor.test.mjs:850-960` the plates of the actions · `docs/task-cycles/tusze-i-mieso/task.md:37-42` To do, 3 · `docs/task-cycles/tusze-i-mieso/task.md:54-59` To do, 7 · Foundation entries, row 19 · `foundations/decisions.md:12557-12574` D-1315
- **Model:** same — the orchestrator runs on Sonnet, so the cheaper class is Haiku, not trusted with a slice that reads this much of the code and the guidelines
- **Risk:** none
- **Checks:** written first, failing: the case of the new reason in `tests/view/rule-fault-words.test.mjs` and of the dressing in `tests/view/camp-lines.test.mjs`; before each build or test at least 5 GB of memory free; `npm test -- tests/view/rule-fault-words.test.mjs`; `npm test -- tests/view/camp-lines.test.mjs`; `npm test -- tests/view/camp-report.test.mjs`; `npm test -- tests/view/camp-programs.test.mjs`; `npm test -- tests/view/rule-picks.test.mjs`; `npm test -- tests/view/program-editor.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 14, 15 and 16 · Foundation entries, row 19

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 16 — Reguła „Opraw” bez tuszy na liście „Wynieś” i „Zabierz” dostaje ostrzeżenie, które odsyła do listy. — D-1315

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 19 — 19. D-305 — D-305 — D-1315

## Rows of the plan's *Foundation entries* that your section names

| 19. D-305 | decision | Settlements to record, row 16 | Slices 16, 17 | entry: D-1315

## Passages of the task that your *Read* names

### task.md:37-42 To do, 3

3. **Oprawianie.** Nowa czynność „Opraw — {tusza}” w grupie „Żywność”, zaraz po „Ugotuj w garnku”, a przed „Nakarm”, trwa 20 minut. Umie ją tylko kucharz; u innych stoi wyszarzona z powodem „robi to kucharz”.
   - Nie wymaga ognia ani narzędzia. Bez tuszy w plecaku powód brzmi „brakuje 1 × tusza wilka”.
   - Opis czynności mówi, że tuszę trzeba najpierw wpisać na listę „Wynieś”.
   - W ręcznym przejściu, gdy program ma regułę „Opraw”, a tej tuszy nie ma ani na liście „Wynieś”, ani na „Zabierz”, reguła dostaje istniejący znak reguły, która nie ruszy. Objaśnienie mówi, że tuszę trzeba wpisać na listę „Wynieś” i że zadziała to od następnego przejścia. Znak patrzy na listę w programie, więc po dopisaniu tuszy znika od razu.
   - Tusza znika na końcu, razem z pojawieniem się mięsa. Napaść przerywa oprawianie bez straty tuszy, a następne trwa znów pełny czas.
   - Tusza wilka daje 3 sztuki mięsa, a niedźwiedzia 5, więc bez gałęzi drzewa mięso zawsze mieści się w miejscu po tuszy.
### task.md:54-59 To do, 7

7. **Obóz.** Do programu obozowego wchodzi „Opraw — {tusza}”, na końcu listy czynności, z opisem, który mówi o skrzynce.
   - Tusza schodzi ze skrzynki, a mięso trafia do skrzynki. „Zostaw co najmniej” działa także dla tusz oraz surowego i suszonego mięsa.
   - Suszenie mięsa wymaga w obozie palącego się ogniska, jak każde wytwarzanie, ale głód go nie zatrzymuje. Inaczej głodna postać stałaby przy skrzynce pełnej surowego mięsa. „Działa mimo głodu” jest cechą przepisu w danych, a nie nazwą mięsa w zasadach.
   - Głód ani zgaszone ognisko nie zatrzymują oprawiania. Postać, która nie jest kucharzem, pomija tę regułę.
   - Karta postaci mówi „W obozie · robi: mięso”, a raport po powrocie wymienia zrobione mięso i wprawę w oprawianiu.
   - Postać bez programu obozowego je suszone mięso jak zwykłe jedzenie, a surowego nie rusza.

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
