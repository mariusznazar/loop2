# Handoff — executor-28

You are the executor of slice 28 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 28 alone, commit it, and return.
- Slice base: d292e8bee0563cee857da47044de7d5e6b05d295
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-28-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-28/
- cycle.md and the other files of the cycle's record directory are not yours to read, apart from those this handoff names.
- Read everything that the slice's *Read* below names; ranges of foundations/ were measured at the plan's base, so find an entry by its identifier where an earlier slice moved it.

## Working copies (copied from the cycle)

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


## Answers of the cycle's step 4
- Trust boundary: yes — src/browser/sim/saved-game.ts and the carried-*.ts readers, assets/icons/**, /package-lock.json.
- Irreversible operation: no.

## Binding words of the human
- Node tests may run in the background without asking, one test run at a time. Do not run the full gate (`npm test` with no argument); CI on the request is the final gate. Long runs go through run_in_background.
- The deliberately-broken-code test (StrykerJS) does not start with the project's settings; its set of tests is chosen by hand.
- New decisions are numbered from D-560; lower numbers are taken by other branches.
- D-416, D-380, D-96, D-145, D-379 and D-199 are at the limit of 600 words.
- A new action looks in the scene like today's similar one.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed and fix what they report; CI runs both over the whole repository.
- If you change TypeScript under src/browser/, also run `npm test -- tests/sim/content-identifiers.test.mjs` and `npm test -- tests/sim/rules.test.mjs`: no file outside sim/data may name an item, skill, archetype or other content by identifier or word.
- Memory is short: one test run at a time; Node tests with at most 3 processes (`--test-concurrency=3` for every `node --test` run), the same tests as otherwise; before a full set of tests check the free memory and under 6 GB wait in the background, checking every minute; a background command killed for lack of memory is not a failed test: run it again later. A browser may be opened, one at a time, only while at least 6 GB is free; say in the report what that left unchecked.
- Every file you read or edit for this slice lies under  ; a path under src or tests is the main checkout and must never be edited.
- Another branch starts from this one: never rewrite a commit (no rebase, no amend, no reset below your slice base); correct with new commits. Do not change src/browser/sim/combat.ts, combat-spells.ts or combat-line.ts; if your slice needs one of them, return and say so.
- Other branches (a new scene, four defects from play) run beside this one; whoever merges later merges main. Do not merge or fetch yourself.
- Do not make a full `progression` measurement unless your slice asks for it.

## Your section of the plan (word for word)

### Slice 28 — „Krzesanie ognia” is the craftsman's fourth tree

- **Goal:** „Krzesanie ognia” stands after „Wytwarzanie ubrań” and before the spell trees, among the predispositions of the craftsman alone, grows by both „Skrzesaj” with every target, one practice for each finished lighting, and enters the Understanding with them. Thresholds 2, 6, 14, 30, 60. Branches: „Wprawne krzesanie”, tier 1, prices 1, 1, 1, −1 minute of each „Skrzesaj” a rank, description „Krótsze krzesanie ognia”, preview „0 min skrócenia → do 1 min skrócenia”, then „do 2” and „do 3”, in the form „Szybki posiłek” has; „Oszczędne krzesanie”, tier 3, prices 1, 1, description „Krzesiwo zużywa się wolniej”, preview „0 → 25 % szansy”, whose effect is a new kind with 25 percentage points a rank and which slice 29 puts to work; „Sucha hubka”, tier 5, price 3, description „Rozpala ognisko krzesiwem bez zużywania patyków”, no before-and-after value: „Skrzesaj — ognisko” then takes no sticks, in its refusal, its price and its landing, as „Czysty płomień” does for „Zapal — ognisko”, and changes nothing of „Zapal”. The points buy 5 of 8. The mage has none of it, so an action „Skrzesaj” is not in its repertoire. The full document of the fixture gives the craftsman the skill and counts the minutes of the four new actions, so the tests of the load are green again. The three groups of trees hold. The lists of curves in `tests/sim/skills.test.mjs` follow in slice 31.
- **Change:** `src/browser/sim/data/skills.ts` · `src/browser/sim/data/archetypes.ts` · `src/browser/sim/program.ts` · `src/browser/sim/landing.ts` · `tests/sim/flint.test.mjs` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/data.test.mjs` · `tests/sim/tiers.test.mjs` · `tests/sim/archetypes.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:53-58` To do, point 3, the tree of lighting a fire · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:69-69` To do, point 5, the group and the skill · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:514-514` Settlements to record, row 6 · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:518-518` Settlements to record, row 10 · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:536-536` Settlements to record, row 28 · `foundations/decisions.md:7309-7354` D-63 · `foundations/decisions.md:8254-8266` D-195 · `foundations/decisions.md:8611-8626` D-493 · `foundations/decisions.md:8628-8642` D-494 · `foundations/decisions.md:8819-8860` D-120 · Foundation entries, rows 4, 11, 12 and 14 · `foundations/invariants.md:1447-1455` function-and-file-size
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/flint.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/tiers.test.mjs` · `npm test -- tests/sim/archetypes.test.mjs` · `npm test -- tests/sim/counter.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/team.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 27 · Foundation entries, rows 4, 11, 12 and 14

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Trzy umiejętności wytwarzania rzemieślnika to „Wytwarzanie broni”, „Wytwarzanie narzędzi” i „Wytwarzanie ubrań”, a „Wytwarzanie prostych narzędzi” znika z gry; sznur i nosidło ze skóry rozwija wytwarzanie narzędzi, naprawę broni — wytwarzanie broni, tarczę ze skóry — wytwarzanie ubrań. — D-479, D-495
- Settlements to record, row 2 — „Mocne wiązanie” i „Naprawa” stoją w drzewie broni, a „Sprawne ręce” w każdym z trzech drzew wytwarzania i skraca wytwarzanie rzeczy swojego rodzaju. — D-145, D-496, D-379, D-562
- Settlements to record, row 6 — Rozpalanie krzesiwem to czynności „Skrzesaj — ognisko” i „Skrzesaj — {rzecz}” w grupie „Ogień”, które rozwijają „Krzesanie ognia”, czwartą umiejętność rzemieślnika z własnym drzewem. — D-560, D-290
- Settlements to record, row 10 — Treść czterech drzew rzemieślnika — progi, rzędy, gałęzie, stopnie, ceny, skutki, z gałęzią, która nie jest liczbą, w każdym drzewie — i ustawienia „Skrzesaj” i krzesiwa jak w punktach 1, 3, 4 i 5 *To do*. — D-495, D-496, D-379, D-562
- Settlements to record, row 28 — Podgląd „Wprawnego krzesania” pisze „do {n} min skrócenia”, bo czynność trwa co najmniej minutę. — D-416, D-199

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — new decision — How does a character with no nature energy light a fire? — D-560
- Foundation entries, row 11 — D-495: eighteen skills in the title and the text, the curve of the old tree out, four curves in — D-495
- Foundation entries, row 12 — D-496: the tiers of the four trees — D-496
- Foundation entries, row 14 — new decision — the effects and prices of the branches of the craftsman's four trees, as D-497 and D-498 are for theirs — D-562

## Passages of the task your section reads (word for word)

### task.md lines 53-58

   - **Krzesanie ognia** — progi 2, 6, 14, 30, 60 → 5 punktów, drzewo kosztuje 8 → 63 % (progi i udział jak „Rzucanie czaru Płomyk”, 5 punktów na drzewo za 8; rzędy ma własne — w Płomyku „Czysty płomień” stoi od poziomu 4, a „Tańszy płomyk” od 5, D-496).
     - od poziomu 1: „Wprawne krzesanie” (nowa) — ceny 1, 1, 1 — −1 min każdego „Skrzesaj” na stopień (5 → 4 → 3 → 2 min), jak „Szybka ręka” skraca „Zapal”; opis „Krótsze krzesanie ognia”; podgląd „0 min skrócenia → do 1 min skrócenia”, dalej „do 2” i „do 3”, w formie „Szybkiego posiłku” (D-199), bo czynność trwa co najmniej minutę i z krzesiwem, które samo skraca „Skrzesaj”, stopień może dać mniej.
     - od poziomu 3 (6 wprawy): „Oszczędne krzesanie” (nowa) — ceny 1, 1 — +25 punktów procentowych szansy na stopień, że skończone „Skrzesaj” nie zdejmie użycia krzesiwa; opis „Krzesiwo zużywa się wolniej”; podgląd „0 → 25 % szansy”.
     - od poziomu 5 (30 wprawy): „Sucha hubka” (nowa; gałąź, która nie jest liczbą) — cena 3 — „Skrzesaj — ognisko” nie bierze patyków, jak „Zapal — ognisko” z „Czystym płomieniem” (D-63); opis „Rozpala ognisko krzesiwem bez zużywania patyków”; bez podglądu „teraz → po kupnie”.
   - Nowe gałęzie-liczby wytwarzania podnoszą liczbę egzemplarza przy jego wytworzeniu, ze stopni, które wytwórca ma w tej chwili, jak dziś „Mocne wiązanie” (D-473): egzemplarz zachowuje ją na zawsze, a stopień kupiony później nie zmienia egzemplarzy już zrobionych. Szansa „Oszczędnego krzesania” to nowy rodzaj losowania, więc ma własny generator liczb losowych w stanie przejścia mapy i w zapisie stanu gry (D-22: „one generator for each kind of draw”).
   - Premia za poziom przy wytworzeniu egzemplarza liczy się tylko do poziomu 4: każdy poziom ponad pierwszy, do czwartego włącznie, przesuwa przedział o premię z danych gry, a wyższe poziomy dają punkty na gałęzie i liczb egzemplarza już nie przesuwają (Q13.3 b; zmiana D-472).

### task.md lines 69-69

   - Czynności „Skrzesaj — ognisko” i „Skrzesaj — {rzecz}”, której celami są rzeczy do zapalenia z danych gry, stoją w grupie „Ogień” wyboru czynności w edycji reguły (to miejsce D-289 i D-290 nazywają panelem reguły) i rozwijają „Krzesanie ognia” (Q4, 4.1); mag tej umiejętności nie ma, więc ich nie użyje (D-120). W tej grupie stoją zaraz po „Zapal”; trwają 5 minut, jak „Zapal”; odsłania je pierwsze wytworzone krzesiwo, jak pierwszy wytworzony opatrunek odsłania „Opatrz” — więc wchodzą do Zrozumienia dopiero wtedy, gdy rzemieślnik jest w grze — a drzewo „Krzesanie ognia” wchodzi razem z nimi (D-195) (Q13.1).

### task.md lines 514-514

| 6 | Rozpalanie krzesiwem to czynności „Skrzesaj — ognisko” i „Skrzesaj — {rzecz}” w grupie „Ogień”, które rozwijają „Krzesanie ognia”, czwartą umiejętność rzemieślnika z własnym drzewem. | sentence of „(new) — How does a character with no nature energy light a fire?” (wpis, który zapisuje to zadanie) i sentence of D-290 | Q4, 4.1, z *Not chosen* | cykl dałby rozpalanie umiejętności narzędzi albo „Wytwarzaniu ogniska”, a mag mógłby wtedy krzesać |

### task.md lines 518-518

| 10 | Treść czterech drzew rzemieślnika — progi, rzędy, gałęzie, stopnie, ceny, skutki, z gałęzią, która nie jest liczbą, w każdym drzewie — i ustawienia „Skrzesaj” i krzesiwa jak w punktach 1, 3, 4 i 5 *To do*. | decision — D-379, D-495 i D-496 | Q13.1 i Q13.2, z *Not chosen* | cykl wpisałby do D-379 liczby, które sam ustalił, bez przyjęcia człowieka |

### task.md lines 536-536

| 28 | Podgląd „Wprawnego krzesania” pisze „do {n} min skrócenia”, bo czynność trwa co najmniej minutę. | sentence of D-199 i sentence of D-416 | uwaga przeglądu fundamentu przyjęta przez Mariusza 2026-12-22; punkt 3 *To do* | cykl pokazałby „5 min → 4 min”, choć z lepszym krzesiwem gra daje inną liczbę |

