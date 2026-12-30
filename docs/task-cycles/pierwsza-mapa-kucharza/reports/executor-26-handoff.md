# Handoff — executor of slice 26

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer you get is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/pierwsza-mapa-kucharza, your slice's base 0c2e4a28046a5857df77004db66f821e1efede71
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it; your variant is "a slice, or the retry of a slice".
- Answers at the start: trust boundary yes (the saved game files of `src/browser/sim/` and `assets/icons/**`); irreversible operation no.
- Your section of the plan is copied below from `docs/task-cycles/pierwsza-mapa-kucharza/plan.md`; do not open the whole plan or task.
- Report path: `docs/task-cycles/pierwsza-mapa-kucharza/reports/executor-26-report.md`. The cycle's scripts read this file, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name (the icon grids `docs/task-cycles/pierwsza-mapa-kucharza/ikony_mapa_kucharza_rysunki.json` are yours to read where your Read names them).
- Where `npm` dependencies or the build are missing in the worktree, install them with `npm ci` through the heavy queue.
- Return: status, commits, a one-line check result naming what failed or did not run, report path.

## Current ranges (where they differ from the plan's, these hold)

- browser-view: `foundations/part_map.md:3-36`
- Foundation entries, row 1 -> D-1090: `foundations/decisions.md:6971-6987`
- Foundation entries, row 2 -> D-1091: `foundations/decisions.md:7854-7870`
- Foundation entries, row 5 -> D-1006: `foundations/decisions.md:9694-9710`
- Foundation entries, row 32 -> D-311: `foundations/decisions.md:13167-13295`
- Foundation entries, row 33 -> D-19: `foundations/decisions.md:13018-13059`
- Foundation entries, row 34 -> D-1097: `foundations/decisions.md:15271-15285`

## Your section of the plan

### Slice 26 — AFTER THE MERGE OF MAIN: the walk of the whole change, with its screenshots

- **Goal:** Names used in every slice: the map „Las — rozstaje” is `forestCrossroads`; those fed on a map are `fed` in the data and in the map run, on that map „wędrowcy”, „Starzec” and „Dziewczynka”; the actions are „Idź — wędrowcy” `walkToWanderers` and „Nakarm” `feed`; the condition „Sytość wędrowców” is `fedSatietyBelow`; the requirement of the goal is `fedStreak` and its longest stretch `longestFedStreak`; the dish „grzyby z jagodami” is `mushroomsWithBerries`; the field of a map that names the dish whose recipe it gives is `teaches`; the layout is `forest4`. This slice begins only on the branch with `main` merged, where the running product shows everything this change adds beside what the merged tasks change: the lantern without minutes, and the button „Powiększ” with a window that shows the drawing of the map large. It makes the one walk that slices 6, 11, 12, 13, 14, 15, 17 and 18 leave to it, for the requirements of items 1 to 14 of the task, on states made by functions of the game, in the computer and the phone layout, one headless browser with at least 6 GB of memory free. Walked: the page of the map before and after the recipe is known, with the reward, the two bars, the two to feed, the tile and what may not be brought; the row of the catalogue; the send card, which refers no one to the cook; the first minute with its three discoveries; the cook's lantern on this map; the walk to the wanderers over unrevealed tiles; the feeding with a berry and with a soup; hunger of one and of both, with the count of the goal back at zero and the streak going on; the values of both before the arrival, under the row of the body beside the new button, at the phone in every tab; the tile of the wanderers in the small and in the large drawing and in the list of tiles; the header with both bars; the chronicle; the pick with the notes; a game saved and loaded in the middle of the map run; a loop on the map; the completion with „Poznano przepis: grzyby z jagodami.” and its second bar; then the new dish cooked by the cook on a map and at the camp, eaten by a mage, with „grzyby {n} min” under nature energy, and the camp program without the two actions and the condition. Written first, failing where the large drawing does not show it: a case of `tests/view/fed-terrain.test.mjs` for the tile of the wanderers in that window. The request must show screenshots, taken here and pushed by the way of the play skill: the map on the scene, the wanderers fed, the wanderers hungry, and the header of the map run on a phone; the links stand in the report. A small repair of the look or of that drawing is made here, in the files of *Change*; any other fault is reported. Rules of this computer: at least 5 GB of memory free before a run of tests or a build, tests in 2 processes, a larger batch and `tests/quality` in the background through `python <the shared queue's script> -- <command>`, a result awaited by a loop that looks at it, never the full gate `npm test`. The walk of items 16 and 17, which slice 2 reached only in part, is made here too: a cooking whose campfire goes out shows „teraz” with no reason and the reason returns once it ends, and the explanation of temperature shows at most two significant digits, both in the computer and the phone layout. Two leftovers to correct first, each in its own commit: the CI run of the branch fails on one case, `tests/view/end-window.test.mjs` near line 656, whose expected buttons lack „Otwarte: Las — rozstaje →” (add it and run the file); the comment in `balance/craftwork.mjs` still says no reference program names the lantern, which the cook's programs of slice 25 now do.
- **Change:** `src/browser/view/terrain-picture.ts` · `src/browser/view/terrain-drawing.tsx` · `src/browser/fed-row.css` · `src/browser/view/fed-row.tsx` · `tests/view/fed-terrain.test.mjs`
- **Read:** `guidelines/coding.md` · `src/browser/AGENTS.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `foundations/part_map.md:3-35` browser-view · `guidelines/testing.md` · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:30-33` To do, item 2 · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:41-41` To do, item 7 · `.the-way/task-cycle/change/ui_check.md` · `.claude/skills/loop2-play/SKILL.md:31-256` Start the game, Operate it, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:646-698` Show a screenshot · `docs/task-cycles/pierwsza-mapa-kucharza/task.md:23-74` To do, items 1 to 17 · `.claude/skills/loop2-play/SKILL.md:481-772` The look of the scene, Show a screenshot, End the check · Foundation entries, rows 1, 2, 5, 32, 33 and 34
- **Model:** strongest — it judges by eye on a merged product
- **Risk:** none
- **Checks:** `npm run build` · `node --test --test-concurrency=2 tests/view/fed-terrain.test.mjs tests/view/fed-row.test.mjs tests/view/terrain-picture.test.mjs tests/view/world-area.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · the walk in both layouts, with the four screenshots
- **Depends on:** Slice 2 · Slice 6 · Slice 12 · Slice 13 · Slice 14 · Slice 15 · Slice 18 · Slice 24 · Slice 25 · Foundation entries, rows 1, 2, 5, 32, 33 and 34

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 3 — Karmieni stoją na jednym stałym polu mapy, widocznym od wejścia, i karmi się ich na tym polu. — D-1090
- Settlements to record, row 4 — „Nakarm” podaje jedną porcję najbardziej głodnemu, a potrawa działa na karmionego jak na postać. — D-1091
- Settlements to record, row 6 — Przepis, który daje mapa, widać na jej stronie, zanim gracz ją rozwiąże. — D-1006

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — new, D-1090: those fed on a map stand on one fixed tile of it, seen from the entry without revealing the tile; each has a satiety of its own that starts full and falls as the character's
- Foundation entries, row 2 — new, D-1091: „Nakarm” gives one portion to the one of lowest satiety, and a dish works on the fed as on a character
- Foundation entries, row 5 — D-1006 — a map of the cook gives a recipe at its completion by hand, and its page shows the recipe before the map is solved — D-1006
- Foundation entries, row 32 — D-311 — where the values of the fed stand on the run screen — D-311
- Foundation entries, row 33 — D-19 — the fed on the drawing of the map, also on a tile not revealed — D-19
- Foundation entries, row 34 — D-316 — the fed on the scene, fed and hungry — D-1097

## Passages of the task

### docs/task-cycles/pierwsza-mapa-kucharza/task.md:30-33 (To do, item 2)

2. **Wędrowcy.** Dwoje, na jednym stałym polu, środkowym, tym samym w każdym przejściu. Gracz widzi ich od wejścia, zanim odsłoni ich pole; samo pole i jego zasoby odsłania się jak każde inne.
   - Każdy ma własną sytość: zaczyna od 100 i traci tyle, co postać, w tym samym kroku minuty co ona. Głodny jest poniżej 30, jak postać. Zimno na nich nie działa.
   - To starszy mężczyzna z kosturem i dziewczynka w za dużym płaszczu; każde ma rysunek „najedzony” i „głodny”, a rysunek zmienia się z sytością każdego z osobna. Siedzą na pniu: on łysy, z długą białą brodą, w oliwkowym płaszczu, ona z warkoczem, w rdzawym płaszczu wyraźnie za dużym, z rękawami dłuższymi niż ręce. Głodne kuli się na pniu, a twarz mu blednie. Wzorem jest szkic `<main checkout>/.runs\project-refinement\pierwsza-mapa-kucharza\wedrowcy-wybrani.png`; siatki pikseli stoją obok w `wedrowcy.py` i `wedrowcy_wybrani.py`.
   - Gdy któreś zgłodnieje, nie traci zdrowia ani nie odchodzi: zeruje się tylko licznik celu z punktu 8, a po nakarmieniu liczy się od nowa.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:41-41 (To do, item 7)

7. **Co widać w przejściu.** Sytość każdego z wędrowców i działająca na niego potrawa z minutami stoją na ekranie przejścia przez cały czas, także na telefonie i zanim postać do nich dojdzie. Kronika zapisuje podanie porcji i chwilę, w której ktoś zgłodniał. Nazywają się „Starzec” i „Dziewczynka”, np. „Dziewczynka jest głodna”.
### docs/task-cycles/pierwsza-mapa-kucharza/task.md:23-74 (To do, items 1 to 17)

### To do

Liczby są wartościami początkowymi w danych gry; ostateczne ustawia zadanie 15 planu.

1. **Mapa „Las — rozstaje”.** Region „Las”, rodzaj miejsca „las” (`forest`), własny układ krajobrazu, 5 na 5 pól, −5 °C, 5 minut na przejście na sąsiednie pole, wejście losowane, bez napaści. Otwiera ją „Las — głębiej”, a ona sama niczego nie otwiera. Szczebli nie dostaje.
   - Zasoby: jagody (gęstość 0,7, po 8 na polu, odnowienie 40 minut), patyki (0,5, 8, 40), mech (0,4, 6, 60).
   - Popołudnie, lekki śnieg; żadna mapa rodzaju „las” nie ma dziś tej pary.
2. **Wędrowcy.** Dwoje, na jednym stałym polu, środkowym, tym samym w każdym przejściu. Gracz widzi ich od wejścia, zanim odsłoni ich pole; samo pole i jego zasoby odsłania się jak każde inne.
   - Każdy ma własną sytość: zaczyna od 100 i traci tyle, co postać, w tym samym kroku minuty co ona. Głodny jest poniżej 30, jak postać. Zimno na nich nie działa.
   - To starszy mężczyzna z kosturem i dziewczynka w za dużym płaszczu; każde ma rysunek „najedzony” i „głodny”, a rysunek zmienia się z sytością każdego z osobna. Siedzą na pniu: on łysy, z długą białą brodą, w oliwkowym płaszczu, ona z warkoczem, w rdzawym płaszczu wyraźnie za dużym, z rękawami dłuższymi niż ręce. Głodne kuli się na pniu, a twarz mu blednie. Wzorem jest szkic `<main checkout>/.runs\project-refinement\pierwsza-mapa-kucharza\wedrowcy-wybrani.png`; siatki pikseli stoją obok w `wedrowcy.py` i `wedrowcy_wybrani.py`.
   - Gdy któreś zgłodnieje, nie traci zdrowia ani nie odchodzi: zeruje się tylko licznik celu z punktu 8, a po nakarmieniu liczy się od nowa.
3. **„Idź — wędrowcy”** w grupie „Ruch”, zaraz po „Idź — piec”. Prowadzi na ich pole od pierwszej minuty, także przez pola nieodsłonięte, i rządzi się tymi samymi zasadami co „Idź — piec”; w oknie końca liczy się do „W drodze”. Gdy się nie da, reguła mówi „nie ma tu wędrowców” albo „już przy wędrowcach”.
4. **„Nakarm — {jedzenie}”** w grupie „Żywność”, po „Ugotuj w garnku”, a gdy jest już „Opraw” z zadania 6, zaraz po nim. Celem jest każda rzecz, którą da się zjeść, także potrawa. Trwa 5 minut i podaje jedną porcję z plecaka temu, kto ma w chwili podania najniższą sytość, a przy równej pierwszemu w kolejności z danych.
   - Działa tylko na polu wędrowców i z porcją w plecaku; gdy brakuje obu, reguła podaje najpierw brak wędrowców na polu. Porcja schodzi na końcu, a napaść przerywa karmienie bez jej straty.
   - Porcja daje wędrowcowi sytość z danych gry, najwyżej do 100, bez premii z gałęzi postaci. Potrawa działa na niego jak na postać: ostatnio zjedzona zastępuje poprzednią, a zupa spowalnia mu głód. Wywar i grzyby z jagodami dają mu samą sytość, ale też zastępują zupę, a ich minuty widać przy wędrowcu.
   - Karmić może każda postać. Każda podana porcja rozwija „Jedzenie”, o 1. Mapę rozwiązuje więc każda postać, a karta wysyłania nikogo nie odsyła do kucharza.
5. **Warunek „Sytość wędrowców”** w grupie „Ciało”, zaraz po „Sytość”: poniżej albo co najmniej N, od 0 do 100, na początku 50. Czyta najniższą sytość wśród wędrowców, a na mapie bez wędrowców nie zachodzi w żadnym kierunku. W nowej regule „poniżej” otwiera grupę „Żywność”, a „co najmniej” nic nie podpowiada.
6. **Obóz.** „Idź — wędrowcy”, „Nakarm” i „Sytość wędrowców” nie wchodzą do programu obozowego.
7. **Co widać w przejściu.** Sytość każdego z wędrowców i działająca na niego potrawa z minutami stoją na ekranie przejścia przez cały czas, także na telefonie i zanim postać do nich dojdzie. Kronika zapisuje podanie porcji i chwilę, w której ktoś zgłodniał. Nazywają się „Starzec” i „Dziewczynka”, np. „Dziewczynka jest głodna”.
8. **Cel mapy.** Nowy rodzaj celu, zapisany w danych mapy: liczba minut z rzędu, przez które żaden wędrowiec nie jest głodny. Na tej mapie to 240 minut, obok passy postaci też 240 minut.
   - Licznik rośnie o 1 w każdej minucie, po której każdy wędrowiec ma co najmniej 30 sytości, także w walce, a w minucie, po której ktoś ma mniej, spada do zera.
   - Zeruje go też każda zmiana programu, która zeruje passę postaci. Utrata zdrowia przez postać zeruje tylko passę, a głód wędrowca tylko ten licznik.
   - Cel ma pasek w nagłówku przejścia i w sekcji „Cel” na stronie mapy, zaraz po passie, oraz własny napis w wierszu mapy w katalogu; strona mapy mówi, ilu wędrowców jest do nakarmienia.
   - Okno końca ręcznego przejścia pokazuje pod paskiem najdłuższej passy drugi pasek: najdłuższy ciąg minut, przez które wędrowcy byli najedzeni.
   - Zdania mapy w danych wymieniają oba wymagania, passę i najedzonych wędrowców.
9. **Tylko jedzenie z mapy.** Na tę mapę nie wchodzi ze skrzynki żadne jedzenie: jagoda, suszona jagoda, grzyb, zupa jagodowa, gorący wywar z mchu ani nowa potrawa. Służy do tego istniejąca lista rzeczy, które nie wchodzą na mapę. Patyki, mech i latarenka wchodzą. Test pilnuje, że na liście stoi każda rzecz z danych gry, którą da się zjeść. Listę o tusze i mięso, razem z testem, który pilnuje także tusz, uzupełnia zadanie 6. Strona mapy wymienia te rzeczy istniejącym zdaniem „Na tę mapę nie wniesiesz: …”.
10. **Przepis.** Dane mapy nazywają potrawę, której przepis daje. Pierwsze ręczne rozwiązanie wnosi ją do wiedzy całego konta, a okno końca mówi, że gracz poznał przepis, osobnym zdaniem „Poznano przepis: grzyby z jagodami.”; „Odkryto: …” tej potrawy wtedy nie powtarza. Razem z przepisem wchodzi sama potrawa: gotowanie i kucharza poznaje się jak dotąd. Pętla ani praca w obozie przepisu nie dają. Strona mapy pokazuje nagrodę od początku, np. „Nagroda: przepis na …”, a po poznaniu przepisu dopisuje „poznany”.
11. **Nowa potrawa: grzyby z jagodami.** Gotuje ją kucharz z 2 grzybów i 1 jagody. Przez 180 minut gry energia natury wraca dwa razy szybciej, czyli o 1 zamiast 0,5 na minutę, na dotychczasowych warunkach: poza walką i od 60 sytości. Postaci bez energii natury daje samą sytość.
    - Daje 45 sytości, a jedzenie trwa 5 minut. W obozie działa tak samo jak na mapie: energia maga wraca dwa razy szybciej, od 60 sytości.
    - W tekstach gry liczy się porcje: „1 porcja grzybów z jagodami”, „2 porcje grzybów z jagodami”, „5 porcji grzybów z jagodami”.
    - U postaci bez energii natury też zastępuje działającą potrawę, a jej minuty czyta „Działanie potrawy”.
    - Pod energią natury stoi drugi wiersz „grzyby {n} min”, tak jak „zupa {n} min” pod sytością.
    - Do poznania przepisu nikt jej nie ugotuje i nie stoi w wyborze programu jako znana. Potem gotuje się ją, zabiera i je jak dwie pierwsze, na mapie i w obozie, także „dużym garnkiem”.
    - Pierwszy kawałek cyklu, bez zmiany gry: składniki potrawy stają się listą, na razie z jednym składnikiem. Dopiero potem dochodzi nowa potrawa z dwóch.
12. **Odkrycia.** Pierwsza minuta na mapie z wędrowcami odsłania „Idź — wędrowcy”, „Nakarm” i „Sytość wędrowców”, tak jak mapa z piecem odsłania piec.
13. **Ikony i ruch.** Własne rysunki w pikselach według zasad ikon w skillu `loop2-scene-art`, które wprowadza `a note of the author's backlog`, nie z game-icons.net. Gotowe siatki 16 × 16 z kolorami są w `ikony_mapa_kucharza_rysunki.json` obok tego opisu:
    - „Nakarm”: jedząca twarz, na brązowym polu „Ogień i jedzenie”;
    - „Idź — wędrowcy”: postać w zamieci ze strzałką, na zielonym polu „Ruch i zbieranie”;
    - wędrowcy na mapie: ta sama postać w zamieci, bez pola;
    - potrawa: cały grzyb i dwie jagody.
    - Warunek „Sytość wędrowców” nie ma ikony, jak inne warunki.
    - Przy karmieniu postać staje przy wędrowcach, zwrócona do nich, i podaje porcję; ruch może być jednym z istniejących.
14. **Zapis gry.** Sytość wędrowców, działające na nich potrawy, licznik celu i jego najdłuższy ciąg wchodzą do nowej wersji zapisu, dla ręcznego przejścia i dla pętli.
15. **Przyrząd do pomiaru balansu mierzy tę mapę kucharzem.**
    - Kucharz dostaje latarenkę zrobioną z tego, co dały wcześniejsze mapy, a nie dostaje kamienia na krzesiwo.
    - Powstaje program wzorcowy kucharza na tę mapę i taki, który pozwala zmierzyć nim „Las — głębiej”, bo z nią porównuje się nową mapę. Ten drugi musi „Las — głębiej” rozwiązywać, razem z dwiema napaściami wilka, bo z tej mapy kucharz mierzony na nowej bierze praktykę (D-438).
    - Wyniki dotychczasowych map się nie zmieniają, więc nowa mapa nie daje zapasu mapom mierzonym magiem ani rzemieślnikiem.
    - Skill `loop2-balance` mówi o nowej mapie i o mierzeniu kucharzem.
16. **Powód przy trwającej regule.** Reguła z plakietką „teraz” nie pokazuje powodu, dla którego nie mogłaby ruszyć. Dziś, gdy ognisko zgaśnie w trakcie gotowania, wiersz pokazuje naraz „teraz” i „nie pali się tu ognisko”.
    - Dotyczy każdej trwającej reguły, nie tylko gotowania. Powód wraca, gdy czynność się skończy, a reguła dalej nie może ruszyć.
    - Zmienia się tylko wiersz reguły w `src/browser/view/rule-row.tsx`; ocena reguł w zasadach gry zostaje.
17. **Krótkie ułamki w objaśnieniu temperatury.** Objaśnienie na ekranie wyprawy pokazuje najwyżej dwie cyfry znaczące ułamka, na przykład „0,026 °C na minutę” zamiast „0,02604”; liczby w zasadach gry zostają dokładne. Przy okazji komentarz nad `insulationCap` w `src/browser/sim/data/balance.ts` wymienia też wywar, bo ten sam limit go obejmuje. Źródło: uwagi z PR 298, doradca dnia, niepotwierdzone przez Mariusza.

## Working copies

Your directory for working copies is `.runs/executor-26/`.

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

## Rules of this computer and this task (from the human)

- Before every run of tests or of a build, check that at least 5 GB of memory is free. Run tests in 2 processes. Wait for a result in a loop that looks at it, never with a fixed sleep.
- `tests/quality`, `npm ci` and every larger batch of tests run in the background through the shared queue: `python <the shared queue's script> -- <command>`. This holds for your own subagents too.
- Break code on trial (to see a test fail) only while running the test that is to catch it, not a whole batch.
- Never run the full gate (`npm test`) on this computer; CI on the request is the gate.
- One browser at a time, headless, and only with at least 6 GB of memory free.
- New decisions of this task are numbered from D-1090.
- Do not use bare `git stash`. Commit by explicit paths, never `git add -A` or `git add .`. Commit messages are in English, in the form of the existing ones.
- Scripts that rewrite a file keep its line endings.
- Every file you read or edit lies under the worktree . Never edit anything under <main checkout>/src, /tests or /foundations: that is the main checkout.
- A Python test of tests/invariants run by itself needs `PYTHONPATH=tests/invariants` before the command.
- Do not run all of `tests/sim/*` or of `tests/view/*` locally: run only the test files your work changes and those the plan names in its Checks. The whole suite is counted on GitHub.
- That limit holds also when a search finds many test files naming what you changed: run the ones that test the changed behaviour, a dozen or so, not every file that mentions a word.
- main is merged into this branch (commit b242e9e3f): the plan was written before it, so line numbers and some facts have moved. The lantern is a tool of 20 uses with no minutes of burning and `burning-pieces.ts` is gone; `revealedBy` of an item may be a list; the saved game is at version 42; find code by identifier.
- Your report and every file of the record go under the worktree: docs/task-cycles/pierwsza-mapa-kucharza/ — never <main checkout>/.runs/.
