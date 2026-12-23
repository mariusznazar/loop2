# Handoff — executor-16

You are the executor of slice 16 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 16 alone, commit it, and return.
- Slice base: faf211a1ed710ea1413aa15290462875cb2e47e5
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-16-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-16/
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
- The computer is short of memory: run one test run at a time and do not start a browser (no Playwright, no local game, no view walk) until told otherwise; say in the report what that left unchecked.
- Other branches (a new scene, four defects from play) run beside this one; whoever merges later merges main. Do not merge or fetch yourself.
- Do not make a full `progression` measurement unless your slice asks for it.

## Your section of the plan (word for word)

### Slice 16 — the tests of the screens show the craftsman's trees

- **Goal:** The tests of the screens Postać and Wiedza and of the gear pass again with the craftsman's trees: Postać of a craftsman shows „Mocne wiązanie”, „Ostra krawędź” and „Sprawne ręce” with their values and prices, „Naprawa” with its new description „Sznur cofa 10 ciosów zużycia tłuka albo włóczni.” and no before-and-after value; Wiedza shows the trees as one list in the order of the data. The previews of „Wytrzymałe narzędzia”, „Ciepły splot”, „Trwałe szwy” and „Mocna tarcza” read as *To do*, point 3 gives them. No product code changes; a wrong text is a fault of the data and is mended in `src/browser/sim/data/skills.ts` only after a word to the orchestrator.
- **Change:** `tests/view/character-skills.test.mjs` · `tests/view/character-gear.test.mjs` · `tests/view/item-badges.test.mjs` · `tests/view/knowledge-lines.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:1-104` styleguide, its opening rules · `guidelines/styleguide-browser-view.md:1596-1630` The screen Postać · `guidelines/styleguide-browser-view.md:1693-1714` The screen Wiedza · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:36-58` To do, point 3 · `foundations/decisions.md:8320-8388` D-199 · `foundations/decisions.md:5107-5130` D-416 · Foundation entries, rows 14, 15 and 16
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/character-skills.test.mjs` · `npm test -- tests/view/character-gear.test.mjs` · `npm test -- tests/view/item-badges.test.mjs` · `npm test -- tests/view/knowledge-lines.test.mjs` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 15

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — „Mocne wiązanie” i „Naprawa” stoją w drzewie broni, a „Sprawne ręce” w każdym z trzech drzew wytwarzania i skraca wytwarzanie rzeczy swojego rodzaju. — D-145, D-496, D-379, D-562
- Settlements to record, row 10 — Treść czterech drzew rzemieślnika — progi, rzędy, gałęzie, stopnie, ceny, skutki, z gałęzią, która nie jest liczbą, w każdym drzewie — i ustawienia „Skrzesaj” i krzesiwa jak w punktach 1, 3, 4 i 5 *To do*. — D-495, D-496, D-379, D-562
- Settlements to record, row 27 — Wiedza pokazuje drzewa jedną listą, bez podziału według archetypu, a dane trzymają obok siebie drzewa wspólne, tylko rzemieślnika i tylko maga; do podziału warto wrócić, gdy gracz nie będzie wiedział, czyje jest drzewo. — D-416
- Settlements to record, row 28 — Podgląd „Wprawnego krzesania” pisze „do {n} min skrócenia”, bo czynność trwa co najmniej minutę. — D-416, D-199

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 14 — new decision — the effects and prices of the branches of the craftsman's four trees, as D-497 and D-498 are for theirs — D-562
- Foundation entries, row 15 — D-416: the list of branch names out, „Wprawne krzesanie” beside „Szybki posiłek”, the reason and the return condition of one list of trees, the counts of trees and branches — D-416
- Foundation entries, row 16 — D-199: the list of branch names without a number out, the rule alone in its place, „Wprawne krzesanie” beside „Szybki posiłek”, the counts — D-199

## Passages of the task your section reads (word for word)

### task.md lines 36-58

3. Każda z czterech umiejętności rzemieślnika ma drzewo zbudowane tą samą miarą co drzewa maga w zadaniu 2 (Q6): gałęzie stoją w rzędach otwieranych poziomem umiejętności, a gałąź wyższego rzędu da się kupić dopiero od poziomu, który podaje jej rząd (Q6.1; D-494, a rzędy gałęzi wymienia D-496), a punkty ze wszystkich poziomów kupują od 63 do 71 % drzewa, około dwóch trzecich (Q6.2; D-493: „The aim is that those points buy about two thirds of the tree.”). Test w repozytorium (`tests/sim/counter.test.mjs`, „in every tree the points of all the levels buy less than the whole tree”) trzyma dla każdego drzewa tylko „mniej niż całe drzewo”, więc udział cykl liczy sam i podaje go w opisie prośby o scalenie. „Mocne wiązanie” i „Naprawa” stoją w drzewie broni, a „Sprawne ręce” w każdym z trzech drzew wytwarzania i skraca wytwarzanie rzeczy swojego rodzaju (Q11). Każde z czterech drzew ma co najmniej jedną gałąź, która nie jest liczbą — taką, po której program da się napisać inaczej, a nie tylko lepiej, i przy której ekran Postać nie pokazuje „teraz → po kupnie” (D-199) (Q13.2): w drzewie broni „Naprawa” (Q11), w drzewie narzędzi „Ostrzenie”, w drzewie ubrań „Łatanie”, w drzewie krzesania ognia „Sucha hubka” (Q13.1). Treść drzew, przyjęta przez człowieka (Q13.1 a), stoi niżej. Jak czytać: „od poziomu n (x wprawy)” to rząd gałęzi i wprawa, od której postać ma ten poziom (poziom to liczba przekroczonych progów + 1); ceny to ceny kolejnych stopni; „(dziś)” oznacza gałąź, która jest w grze, ze skutkiem i cenami bez zmiany; „opis” i „podgląd” nowej gałęzi to jej opis z danych i jej linia „teraz → po kupnie” (D-199). Progi rosną tak, że każdy odstęp jest większy od poprzedniego (D-191).
   - **Wytwarzanie broni** — progi 3, 8, 15, 25, 40, 60, 85, 115 → 8 punktów, drzewo kosztuje 12 → 67 %.
     - od poziomu 1: „Mocne wiązanie” (dziś) — ceny 1, 1, 2 — +5 ciosów, które znosi tłuk albo włócznia (broń oznaczona do wiązania), przy wytworzeniu.
     - od poziomu 1: „Sprawne ręce” (dziś, odtąd dla broni) — ceny 1, 2 — −2 min wytwarzania każdej broni na stopień (tłuk i włócznia 15 → 13 → 11 min, noże 10 → 8 → 6 min); opis „Krótsze wytwarzanie broni”.
     - od poziomu 4 (15 wprawy): „Naprawa” (dziś; gałąź, która nie jest liczbą) — cena 3 — otwiera „Napraw — {rzecz}”; opis „Sznur cofa 10 ciosów zużycia tłuka albo włóczni.”, bo dzisiejszy mówi tylko o tłuku.
     - od poziomu 6 (40 wprawy): „Ostra krawędź” (nowa) — cena 2 — +2 obrażenia każdej wytworzonej broni, przy wytworzeniu; opis „Wytwarzana broń zadaje większe obrażenia — stopień dodaje je przy wytworzeniu”; podgląd „0 → 2 dodatkowe obrażenia”.
   - **Wytwarzanie narzędzi** — progi 5, 12, 22, 35, 55, 80, 110, 145, 185 → 9 punktów, drzewo kosztuje 14 → 64 %.
     - od poziomu 1: „Sprawne ręce” (dziś, odtąd dla narzędzi) — ceny 1, 2 — −2 min wytwarzania każdego narzędzia na stopień (sznur i krzesiwo 10 → 8 → 6 min, toporek 15 → 13 → 11, nosidło 20 → 18 → 16); opis „Krótsze wytwarzanie narzędzi”.
     - od poziomu 3 (12 wprawy): „Wytrzymałe narzędzia” (nowa) — ceny 1, 1, 2 — +5 użyć toporka albo krzesiwa na stopień, przy wytworzeniu; opis „Wytwarzane narzędzie znosi więcej użyć — stopień dodaje je przy wytworzeniu”; podgląd „0 → 5 dodatkowych użyć”.
     - od poziomu 4 (22 wprawy): „Ostrzenie” (nowa; gałąź, która nie jest liczbą) — cena 3 — otwiera „Naostrz — {narzędzie}” (punkt 12); opis „Kamień cofa 10 użyć zużycia toporka.”; bez podglądu „teraz → po kupnie”.
     - od poziomu 5 (35 wprawy): „Ostrzejsze narzędzia” (nowa) — ceny 2, 2 — +1 min, o którą toporek skraca zbieranie patyka, a krzesiwo „Skrzesaj”, na stopień, przy wytworzeniu; opis „Wytwarzane narzędzie bardziej skraca swoją czynność”; podgląd „0 → 1 min szybciej”.
   - **Wytwarzanie ubrań** — progi 3, 8, 15, 25, 40, 60, 85, 115, 150, 190 → 10 punktów, drzewo kosztuje 15 → 67 %.
     - od poziomu 1: „Sprawne ręce” (dziś, odtąd dla ubrań) — ceny 1, 2 — −2 min wytwarzania każdego ubrania i tarczy na stopień (czapka 10 → 8 → 6 min, kaftan z futra 25 → 23 → 21); opis „Krótsze wytwarzanie ubrań i tarczy”.
     - od poziomu 2 (3 wprawy): „Ciepły splot” (nowa) — ceny 1, 1, 2 — +2 punkty procentowe ocieplenia każdego ubrania na stopień, przy wytworzeniu (kaftan ze skóry 26 → 28 → 30 → 32 %); opis „Wytwarzane ubranie lepiej chroni przed chłodem — stopień dodaje to przy wytworzeniu”; podgląd „0 → 2 % ocieplenia więcej”.
     - od poziomu 4 (15 wprawy): „Trwałe szwy” (nowa) — ceny 1, 2 — +120 minut noszenia każdego ubrania na stopień, przy wytworzeniu; opis „Wytwarzane ubranie dłużej się nie niszczy — stopień dodaje to przy wytworzeniu”; podgląd „0 → 120 min dłużej”.
     - od poziomu 5 (25 wprawy): „Łatanie” (nowa; gałąź, która nie jest liczbą) — cena 3 — otwiera „Załataj — {ubranie}” (punkt 12); opis „Włókno cofa 120 minut zużycia noszonego ubrania.”; bez podglądu „teraz → po kupnie”.
     - od poziomu 6 (40 wprawy): „Mocna tarcza” (nowa) — cena 2 — +5 ciosów, które znosi tarcza, przy wytworzeniu; opis „Wytwarzana tarcza znosi więcej ciosów”; podgląd „0 → 5 dodatkowych ciosów”.
   - **Krzesanie ognia** — progi 2, 6, 14, 30, 60 → 5 punktów, drzewo kosztuje 8 → 63 % (progi i udział jak „Rzucanie czaru Płomyk”, 5 punktów na drzewo za 8; rzędy ma własne — w Płomyku „Czysty płomień” stoi od poziomu 4, a „Tańszy płomyk” od 5, D-496).
     - od poziomu 1: „Wprawne krzesanie” (nowa) — ceny 1, 1, 1 — −1 min każdego „Skrzesaj” na stopień (5 → 4 → 3 → 2 min), jak „Szybka ręka” skraca „Zapal”; opis „Krótsze krzesanie ognia”; podgląd „0 min skrócenia → do 1 min skrócenia”, dalej „do 2” i „do 3”, w formie „Szybkiego posiłku” (D-199), bo czynność trwa co najmniej minutę i z krzesiwem, które samo skraca „Skrzesaj”, stopień może dać mniej.
     - od poziomu 3 (6 wprawy): „Oszczędne krzesanie” (nowa) — ceny 1, 1 — +25 punktów procentowych szansy na stopień, że skończone „Skrzesaj” nie zdejmie użycia krzesiwa; opis „Krzesiwo zużywa się wolniej”; podgląd „0 → 25 % szansy”.
     - od poziomu 5 (30 wprawy): „Sucha hubka” (nowa; gałąź, która nie jest liczbą) — cena 3 — „Skrzesaj — ognisko” nie bierze patyków, jak „Zapal — ognisko” z „Czystym płomieniem” (D-63); opis „Rozpala ognisko krzesiwem bez zużywania patyków”; bez podglądu „teraz → po kupnie”.
   - Nowe gałęzie-liczby wytwarzania podnoszą liczbę egzemplarza przy jego wytworzeniu, ze stopni, które wytwórca ma w tej chwili, jak dziś „Mocne wiązanie” (D-473): egzemplarz zachowuje ją na zawsze, a stopień kupiony później nie zmienia egzemplarzy już zrobionych. Szansa „Oszczędnego krzesania” to nowy rodzaj losowania, więc ma własny generator liczb losowych w stanie przejścia mapy i w zapisie stanu gry (D-22: „one generator for each kind of draw”).
   - Premia za poziom przy wytworzeniu egzemplarza liczy się tylko do poziomu 4: każdy poziom ponad pierwszy, do czwartego włącznie, przesuwa przedział o premię z danych gry, a wyższe poziomy dają punkty na gałęzie i liczb egzemplarza już nie przesuwają (Q13.3 b; zmiana D-472).

