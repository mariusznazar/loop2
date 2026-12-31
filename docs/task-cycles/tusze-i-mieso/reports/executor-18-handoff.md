# Handoff — executor of Slice 18

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your stage: make Slice 18 of the plan, commit it on the task branch and return before review.

- Worktree (work from its root): the worktree of the task — branch task/tusze-i-mieso. Your slice's base is `git rev-parse HEAD` as you find it.
- Method: `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- Frozen task: `docs/task-cycles/tusze-i-mieso/task.md` (read the passages copied below; more only where the slice needs it). Plan: `docs/task-cycles/tusze-i-mieso/plan.md`. No spec.
- Report: `docs/task-cycles/tusze-i-mieso/reports/executor-18-report.md`. The report file is the input of the cycle's scripts; writing it is wanted.
- Your directory for working copies: `.runs/executor-18/`. `cycle.md`, other handoffs and reports of the record directory are not yours to read unless named here. `.runs/proof/`, `.runs/orchestrator/` are not yours.
- Entries of the foundation are written already (commit 14227a1ff); find an entry by its number.
- Commit by path, never `git add -A`; commit messages in English in the style of the repository's log. Do not push.
- Where a test of your slice now holds a sentence that the *Verification* of an entry gives as unchecked, give the test its `decision:` line and take that part out of the field, by `.the-way/elements/decisions/template.md`; commit it with your slice and name the file in your report.

The change alters what a user sees: your walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives, with `.claude/skills/loop2-play/SKILL.md`.

## How checks run on this machine (binding)

Before any test run or build check that at least 5 GB of memory is free. Tests in 2 processes. Wait for a result with a loop, never a fixed long sleep. `tests/quality`, `npm ci` and larger batches of tests always in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`. A trial break of code runs only with the test meant to catch it. No full gate. One headless browser at a time, only with at least 6 GB free, and closed at the end.

## Your section of the plan, word for word

### Slice 18 — one seed plays alike everywhere, and the whole change is walked

- **Goal:** A new test shows the first two of the *Acceptance criteria*: a program with a carcass on „Wynieś” and a rule „Opraw” plays the same course from one seed in the judging, in the earning loop and in the manual run, and a program without a carcass on the list gives the numbers the base gives, written into the test as expected values. A case of the balance instrument plays the same program as the game, with the carcass and its 5 places. Then the executor walks the running game in both layouts, at a computer's window and at a phone's, from its own cases drawn from the passages of the task in *Read*, and covers what Slices 4, 5, 9, 10, 12, 13, 14, 15, 16 and 17 left to it: the chronicle of a carcass taken, lost and off the list; the counters of the backpack and of the chest with a carcass; the details of the four things; the warning of the entrance; „Opraw” greyed with its reason, in the editor and at the camp; the mark, and that it goes when the list is changed; the movement of the cook; the tree on Postać and in Wiedza; the card and the report from the camp; the maps that keep meat out. It publishes the screenshots for the description of the request where the skill of playing the game says, and its report gives their links and what each shows. A fault that the walk finds goes back to the orchestrator with the slice that owns it, unless it is a line of the files of *Change*. The walk checks too that a carcass as the target of „Opraw” carries the note of what the backpack holds, as a target of „Zjedz” does (D-306). `main` brought a fixed height of the rule rows (PR 326: `rule-row.tsx`, `rule-reasons.ts`, `program-panel.css`), so the walk checks in the phone layout that the rule „Opraw”, its mark and its reason fit that layout. It also looks at the card of the wolf in Wiedza, where „Łup” now lists the carcass, and at the camp card and the report while meat is dried („suszone mięso”).
- **Change:** `tests/sim/carcass-runs.test.mjs` · `tests/balance/agreement.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md` · `docs/task-cycles/tusze-i-mieso/task.md:18-72` Need, To do, Acceptance criteria · `foundations/decisions.md:16233-16258` D-439 · `foundations/decisions.md:12576-12628` D-289 · `foundations/invariants.md:165-174` map-run-repeatability · `foundations/invariants.md:1508-1516` instrument-game-agreement
- **Model:** same — the walk crosses every screen the change touches
- **Risk:** none
- **Checks:** written first: `tests/sim/carcass-runs.test.mjs`, seen failing once with the list handed over empty; before each build or test at least 5 GB of memory free; `npm test -- tests/sim/carcass-runs.test.mjs`; `npm test -- tests/balance/agreement.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; one headless browser at a time with at least 6 GB of memory free, closed at the end
- **Depends on:** Slices 5, 13, 14, 15 and 17

## Rows of the plan's *Foundation entries* that your section names

none

## Passages of the task that your *Read* names

### task.md:18-72 Need, To do, Acceptance criteria

### Need

- Cel zadania w planie: „Postać przynosi z walki tuszę wilka albo niedźwiedzia, która zajmuje 5 miejsc w plecaku i w skrzynce, gdy tusza stoi na liście „Wynieś”, a kucharz oprawia ją na mięso na mapie albo w obozie, sam też może polować, a oprawianie rozwija umiejętność kucharza.”
- Pokonane zwierzę zostawia dziś skórę, kły albo futro, a nic do jedzenia, więc walka nie karmi obozu.

### To do

Liczby są wartościami początkowymi w danych gry; ostateczne ustawia zadanie 15 planu.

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
3. **Oprawianie.** Nowa czynność „Opraw — {tusza}” w grupie „Żywność”, zaraz po „Ugotuj w garnku”, a przed „Nakarm”, trwa 20 minut. Umie ją tylko kucharz; u innych stoi wyszarzona z powodem „robi to kucharz”.
   - Nie wymaga ognia ani narzędzia. Bez tuszy w plecaku powód brzmi „brakuje 1 × tusza wilka”.
   - Opis czynności mówi, że tuszę trzeba najpierw wpisać na listę „Wynieś”.
   - W ręcznym przejściu, gdy program ma regułę „Opraw”, a tej tuszy nie ma ani na liście „Wynieś”, ani na „Zabierz”, reguła dostaje istniejący znak reguły, która nie ruszy. Objaśnienie mówi, że tuszę trzeba wpisać na listę „Wynieś” i że zadziała to od następnego przejścia. Znak patrzy na listę w programie, więc po dopisaniu tuszy znika od razu.
   - Tusza znika na końcu, razem z pojawieniem się mięsa. Napaść przerywa oprawianie bez straty tuszy, a następne trwa znów pełny czas.
   - Tusza wilka daje 3 sztuki mięsa, a niedźwiedzia 5, więc bez gałęzi drzewa mięso zawsze mieści się w miejscu po tuszy.
4. **Mięso.** „Mięso” jest jedno, z wilka i z niedźwiedzia takie samo, i jest surowe: nikt go nie je. Każda postać suszy je czynnością „Wytwórz”, tak jak jagody, na mapie i w obozie.
   - Z 1 mięsa powstaje w 5 minut 1 „suszone mięso”, które daje 50 sytości i je się 5 minut.
   - Suszenie i jedzenie rozwija „Jedzenie”, a jego gałęzie działają jak przy suszonej jagodzie. Suszone mięso nie jest potrawą: nic nie spowalnia i nie przerywa działania zjedzonej potrawy.
   - Potrawa mięsna z przepisu przychodzi z zadaniem 18.
5. **Drzewo „Oprawianie”**, umiejętność tylko kucharza. Rośnie o 1 od każdej skończonej czynności „Opraw”, bez względu na liczbę sztuk. Progi 2, 5, 10, 17 dają 4 punkty, a całe drzewo kosztuje 6, czyli punkty kupują 67%.
   - Od poziomu 1 „Szybkie oprawianie”, ceny 1, 1, 1: −4 minuty oprawiania na stopień.
   - Od poziomu 2 „Dokładne cięcie”, ceny 1, 2: +15 punktów procentowych szansy na jedną sztukę mięsa więcej, losowanej raz na oprawienie, z własnego generatora.
   - Dodatkowa sztuka, na którą nie ma miejsca, przepada bez wpisu w kronice, jak nadmiarowa porcja przy gotowaniu.
6. **Pierwszy kawałek, bez zmiany gry.** Zanim dojdzie oprawianie, znikają cztery zasady zapisane podwójnie. Dwie pierwsze to lista rzeczy, które czynność w obozie zabiera (`waited-things.ts` powtarza cenę z `actionPrice` w `program.ts`), i pytanie, czy wynik zmieści się w skrzynce (osobno w wytwarzaniu i w gotowaniu). Dwie następne odłożył do tego zadania przegląd po mapie kucharza (the author's note ramy_mechanik_loop2, „Znane powtórzenia”); po naprawie ich wiersze stamtąd znikają:
   - Ręczna lista rzeczy, których nie wolno wnieść na mapę z karmieniem (`keepsOut` w `src/browser/sim/data/map-rows-cook.ts`), i taka sama lista na dwóch mapach, które wymagają potrawy („Las — młodnik” w `map-rows-orders.ts`, „Zbocze — hala” w `map-rows-ore.ts`). Listę wylicza kod z danych rzeczy albo sprawdzenie w `src/browser/sim/data/map-checks.ts` pilnuje każdej takiej mapy. Samo „jest jedzeniem” nie wystarczy, bo zakaz obejmuje też tusze i surowe mięso (punkt 2). Zmienia to D-1092 i D-1290, które dziś każą dopisywać jedzenie ręcznie.
   - Dwie ręczne listy czynności, które biorą rzecz z plecaka: `TAKE_FROM_BACKPACK` w `src/browser/view/rule-picks.ts` i `USES_BACKPACK` w `src/browser/view/scene-gathering.ts`. Widok czyta to z ceny czynności (`src/browser/sim/action-price.ts`) albo z tabeli, w której brak wpisu jest błędem typów. Bez tego „Opraw” trzeba by dopisać w obu, a pominięcia nic nie zgłosi.
7. **Obóz.** Do programu obozowego wchodzi „Opraw — {tusza}”, na końcu listy czynności, z opisem, który mówi o skrzynce.
   - Tusza schodzi ze skrzynki, a mięso trafia do skrzynki. „Zostaw co najmniej” działa także dla tusz oraz surowego i suszonego mięsa.
   - Suszenie mięsa wymaga w obozie palącego się ogniska, jak każde wytwarzanie, ale głód go nie zatrzymuje. Inaczej głodna postać stałaby przy skrzynce pełnej surowego mięsa. „Działa mimo głodu” jest cechą przepisu w danych, a nie nazwą mięsa w zasadach.
   - Głód ani zgaszone ognisko nie zatrzymują oprawiania. Postać, która nie jest kucharzem, pomija tę regułę.
   - Karta postaci mówi „W obozie · robi: mięso”, a raport po powrocie wymienia zrobione mięso i wprawę w oprawianiu.
   - Postać bez programu obozowego je suszone mięso jak zwykłe jedzenie, a surowego nie rusza.
8. **Odkrycia.** Pierwszy pokonany wilk odsłania tuszę wilka, pierwszy pokonany niedźwiedź tuszę niedźwiedzia, każdy z nich także mięso i suszone mięso, a spotkanie kucharza „Opraw” i drzewo „Oprawianie”. Dopóki gracz nie zna żadnej tuszy, „Opraw” stoi w wyborze wyszarzone z powodem „nie znasz jeszcze celu”. Kto ma to już za sobą, dostaje je przy wczytaniu zapisu.
9. **Wybór w regule.** Tusze i surowe mięso mają rodzaj „Materiały”, suszone mięso „Jedzenie” i działa tu jak suszona jagoda. Szczegóły mięsa mówią „Skąd: Opraw (1 tusza wilka)” i, w osobnej linii, „Skąd: Opraw (1 tusza niedźwiedzia)”.
10. **Ikony.** Tusza wilka, tusza niedźwiedzia, mięso i suszone mięso dostają gotowe rysunki, które czekają w `.claude/skills/loop2-scene-art/reserved_icons.md`; ich wpisy znikają z tej listy. „Opraw” dostaje nowy rysunek tasaka według zasad tego skilla, na polu „Ogień i jedzenie”, jak „Ugotuj”.
11. **Ruch.** Przy oprawianiu kucharz pochyla się z nożem w ręce, tak samo przy każdej tuszy; nóż to istniejący rysunek kamiennego noża, a tuszy nie widać.
12. **Zapis gry i numery.** Nowe rzeczy, umiejętność i generator wchodzą do nowej wersji zapisu: pierwszej wolnej na `main`, a walka bierze 47. Nowe decyzje biorą numery od D-1310 do D-1329.
13. **Przyrząd do pomiaru balansu** działa z rzeczami, które zajmują więcej niż jedno miejsce, a jego dotychczasowe wyniki się nie zmieniają.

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
