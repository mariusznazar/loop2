# Handoff — executor of slice 14, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`; the base of your slice: `44d1c60fedff10a0d34a8f7458633ff57ae3078f`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; read a file it names only when the step or variant that names it comes.
- Your stage: make slice 14 of the plan and nothing of any other slice; commit your work by path on the task branch; return before review.
- The frozen task: `.runs/task-cycles/mapy-maga/task.md`; the reviewed spec: `.runs/task-cycles/mapy-maga/spec.md`; the plan: `.runs/task-cycles/mapy-maga/plan.md`. Read of them the passages copied below.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (slice 9).
- Irreversible operation: no.

## Your slice, word for word from the plan

### Slice 14 — The measurement of every map and of the three walls

- **Goal:** the change is measured with the instrument, on the code of the slices before, and the results go to the orchestrator in the report, with no measured result written into the repository (D-429). The outputs and any script go under the agent's own directory under `.runs/`, and the input and command of the probe are kept beside the report.
  1. `npm run --silent balance -- progression --out <file>` over every map of the game and every reference program, seeds 1–500 (*To do* 5, Q7). Pustkowie and Martwa strefa must each read „can be solved” and „harder than the opener” (D-438, D-448); every map already in the game keeps both, Las — matecznik passing as its exception gives.
  2. Three comparisons, one command each, with `--maps`, `--thing-program` and the flag of the holders of Slice 12: Pustkowie (`wasteland`) with `forestSettledWrap`, the program of Otul, and no holder; Martwa strefa (`deadZone`) with the program of Slice 10 and, as holders, `ravineClub` and `forestBandages`; Las — jar (`forestRavine`), measured again (*To do* 9), with `ravineClub` and, as holder, the program of Slice 10. Programs with spells stay in the row without the thing on Martwa strefa.
  3. After the comparison on Pustkowie, a probe in a working copy, with no tracked change: `wastelandCleanFlame` measured with the branch „Czysty płomień” bought, with the comparison's character, practice, stock candidates and seeds; its share goes into the report, for the request to the human. The instrument's `neededBranches` stays as it is.
  4. The report gives the two tables of the mode `progression` with the labels of the programs alone, the three comparison tables, for the request's tables the thing each row holds or lacks beside its label (spec decision 4), and the key from label to program for the orchestrator.
  5. Stop conditions, reported to the orchestrator and not settled by this slice. A new map that cannot be solved or is not harder than the map that opens it: the slice changes, in `src/browser/sim/data/maps.ts`, the smallest free number of that map that no decision holds (*To do* 6: Pustkowie keeps its frost, no stick and its entry cap; Martwa strefa keeps a temperature at which the body does not cool, its six suppressed trees and a streak together with attacks; the wolf's numbers stay, D-144), measures again and names in the report which number moved and why; where no such change suffices, it stops and reports. A map already in the game that loses solvability or its order: the same, with the free numbers of the rungs, the wolf pack, Zbocze or the jar, and a stop where the map is Skraj lasu, Las or Las — głębiej (D-398, D-388) or no free change helps. A comparison on Pustkowie or Martwa strefa where the row with the thing does not solve more seeds of 1–500 than the best row without it (a tie is no more): reported, and no number of a map changes for it (*To do* 5, Q6). The best program solving a seed of Las — matecznik: reported. The slice never tunes a number of a map for a comparison.
- **Change:** `src/browser/sim/data/maps.ts`
- **Read:** `.runs/task-cycles/mapy-maga/task.md:36-47` To do, items 5–9 · `.runs/task-cycles/mapy-maga/task.md:80-94` Questions to settle, Q6 and Q7 · `.runs/task-cycles/mapy-maga/task.md:142-147` Context · `.runs/task-cycles/mapy-maga/task.md:228-230` Settlements to record, rows 8–10 · `.runs/task-cycles/mapy-maga/spec.md:202-237` Decisions, 2 · `.runs/task-cycles/mapy-maga/spec.md:269-279` Decisions, 4 · `.claude/skills/loop2-balance/SKILL.md` · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `foundations/decisions.md:6233-6251` D-438 · `foundations/decisions.md:6252-6268` D-448 · `foundations/decisions.md:6269-6283` D-449 · `foundations/decisions.md:6284-6300` D-464 · `foundations/decisions.md:6152-6170` D-388 · `foundations/decisions.md:6185-6201` D-398 · `foundations/decisions.md:7148-7197` D-144 · `foundations/decisions.md:12929-12945` D-428 · `foundations/decisions.md:12946-12960` D-429 · `foundations/decisions.md:12961-12973` D-468 · Foundation entries rows 8, 9, 10, D-468 and New decision (balance-tools)
- **Model:** same — it judges the stop conditions and, where they allow it, the smallest change of a free number of a map.
- **Risk:** none
- **Checks:** the commands of items 1–3 of the goal, each run to its end; where `src/browser/sim/data/maps.ts` changes, `npm test -- tests/sim/data.test.mjs` and `npm test -- tests/sim/discovery.test.mjs`, and the commands of items 1–2 again
- **Depends on:** Slices 1–13

Rows of the task's *Settlements to record* that the section above names:
- row 8 — Pustkowie pyta o czar Otul: mróz, ani jednego patyka na mapie i pułap tego, co się wnosi; bez Otula przechodzi się je wniesionym drewnem. (data of the maps, written by slice 2; no entry)
- row 9 — Martwa strefa wygasza wszystkie drzewa czarów maga — Płomyk i drzewa zadania 12 — i jest na tyle ciepła, że da się ją przeżyć bez ognia. (data of the maps, written by slice 2; no entry)
- row 10 — Martwą strefę rozwiązuje passa razem z pokonanymi napaściami wilka (na start trzy), a nie same napaści jak w starej grze; długość passy jest liczbą wolną. (data of the maps, written by slice 2; no entry)

## Passages your *Read* names, word for word


`.runs/task-cycles/mapy-maga/task.md:36-47` To do, items 5–9:

5. Sprawdzenie obu map przyrządem balansu przed wejściem do gry (Q5, czytane pod odpowiedziami na Q6, na pytanie Q6 zadania 9 i na pytanie wspólne zadań 9 i 13 o poszerzony zapas; mapy już w grze — Q7):
   - po zmianie jedno sprawdzenie trybem `progression` na danych gry z gałęzi zmiany, wszystkimi programami wzorcowymi, na ziarnach 1–500; obie mapy muszą wyjść „da się rozwiązać” i „trudniejsza od mapy, która ją otwiera” (D-438, D-448);
   - na Pustkowie program wzorcowy zadania 12, który grzeje się Otulem — zadanie nie pisze własnego (pytanie Q6 zadania 12, niżej); na Martwą strefę dochodzi nowy program wzorcowy bez czarów, który bije tłukiem i się opatruje, na końcu listy, żeby etykiety `P1`, `P2`… starszych się nie przesunęły (D-428), pisany raz, z rozsądnymi progami, bez dobierania progów pod wynik. Jego podstawą jest `deadZoneNoFire` (jedzenie, walka, zapasy, bez ogniska), z dodanym ciosem tłukiem, regułami opatrunku na wzór grup `FIGHT_WITH_BANDAGES` i `DRESSING` programu `forestBandages` i listą „Zabierz” — tak, żeby od programów bez tej rzeczy różnił się samą rzeczą; programy osiadłe z ogniskiem się do tego nie nadają, bo przy wygaszonym Płomyku i 37 °C ich grupy ogniska nic nie dają (`tests/sim/reference-programs.mjs`);
   - dla każdej mapy tabela z rzeczą, o którą mapa pyta, i bez niej. Na Pustkowiu rzeczą jest Otul: wiersz „bez” to najlepszy program bez Otula (np. `wastelandCleanFlame`, który wnosi drewno), wiersz „z” — program z Otulem. Na Martwej strefie tabela szkieletu pyta „o program bez czarów”, a odpowiada „tłuk i opatrunki”, więc rzeczą są tłuk i opatrunki: wiersz „bez” to najlepszy program bez tłuka i opatrunków, któremu mapa wygasza czary, wśród nich `deadZoneNoFire`, wiersz „z” — nowy program. W sprawdzeniu z pierwszego punktu postać Martwej strefy nie ma tłuka (*Context*, „Czym przyrząd mierzy mapę”); oba wiersze porównania biorą zapas tym samym `stockFor`, z kandydatami poszerzonymi o mapy, które otwiera któraś z map łańcucha, każda z jej najlepszym programem — kandydatami są tylko mapy rozwiązane, więc nie sama mierzona mapa ani Las — matecznik (pytanie wspólne zadań 9 i 13 o poszerzony zapas, niżej: „4: 1 tak, 2 b”) — parametr przyrządu, który wnosi zadanie 9 (jego pytanie Q6, niżej: „ta sama reguła obsłuży później Martwą strefę i Matecznik”). Dla Martwej strefy, przy otwarciach z danych gry (71cb1f1c) i z zadań 9 i 13, poza łańcuchem stoją wśród nich Zbocze — jedyne źródło kamienia — i Las — głębiej II, które otwiera Las — głębiej, oraz Pustkowie, które otwiera Las. Oba wiersze grają tą samą postacią i biorą zapas z tych samych kandydatów, więc różnią się tylko programem. Wiersze tych tabel nazywają czar, tłuk i opatrunek, jak tabela watahy nazywała opatrunek — wyjątek od zdania skilla przyrządu, które każe nie nazywać gałęzi ani umiejętności;
   - opis prośby o scalenie pokazuje dwie tabele trybu `progression` z samymi etykietami programów i obie tabele z rzeczą i bez niej;
   - gdy któraś mapa nie da się rozwiązać albo nie wyjdzie trudniejsza od mapy, która ją otwiera, cykl zmienia liczby tej mapy, których nie trzyma żadna decyzja (punkt 6), najmniejszą zmianą, i mówi w opisie prośby, które i dlaczego; gdy żadna taka zmiana nie wystarcza, zatrzymuje się w zablokowanej prośbie o scalenie i pyta Mariusza, jak cykl zadania 9 przy Zboczu i jarze (jego *To do* 14) — mapy, która nie da się rozwiązać albo nie jest trudniejsza od mapy, która ją otwiera, nie wolno scalić (D-438, D-448);
   - gdy na którejś z dwóch map z rzeczą nie wychodzi lepiej niż bez niej — cel planu: „każda pyta o coś nowego, co poprawia na niej wynik” — cykl nie zmienia z tego powodu liczb mapy, tylko zatrzymuje się w zablokowanej prośbie o scalenie i pyta Mariusza (Q6). „Lepiej” znaczy: program z rzeczą rozwiązuje więcej ziaren z 1–500 niż najlepszy program bez niej, o dowolnie mało; remis to nie lepiej. To wymóg cyklu tego zadania, nie wymaganie gry: D-449 zostaje bez zmian;
   - mapy, które już są w grze (Q7, „jak 26 a”): pomiar trybem `progression` gra wszystkimi programami wzorcowymi na każdej mapie gry, więc nowy program Martwej strefy gra też na nich. Cykl mierzy po zmianie wszystkie mapy gry i pokazuje tabele w opisie prośby o scalenie. Gdy któraś mapa w grze straci kolejność albo rozwiązywalność, cykl zmienia liczby tej mapy, których nie trzyma żadna decyzja (stopnie, wataha, jar), najmniejszą zmianą, i mówi o tym w opisie; nowych liczb, które mogłyby to naprawić, to zadanie nie ma, bo progi nowego programu pisze się raz, bez dobierania pod wynik. Gdy to nie wystarcza — bo mapa, która traci, to Skraj lasu, Las albo Las — głębiej, których liczb trzymanych przez decyzje nie wolno ruszyć (D-398, D-388), albo żadna zmiana wolnych liczb nie pomaga — cykl zatrzymuje się w zablokowanej prośbie o scalenie i pyta Mariusza. Gdy najlepszy program rozwiąże choć jedno ziarno Lasu — matecznika, cykl mówi to Mariuszowi, zamiast sam usuwać wyjątek tej mapy z D-438.
6. Pozostałe liczby obu map — wymiary, wejście, temperatura, krok, zasoby, napastnicy, warunek rozwiązania i pułapy wnoszenia i wynoszenia — nie są wymaganiem gry (D-449); cykl ustawia je tak, jak potrzebuje tego sprawdzenie rozwiązywalności i kolejności z punktu 5 — na Pustkowiu przy mrozie, bez patyków i z pułapem wnoszenia (Q2), na Martwej strefie przy temperaturze, która pozwala przeżyć bez ognia (Q3) — i mówi w opisie prośby o scalenie, które zmienił względem starej gry i dlaczego; pod porównanie z rzeczą i bez niej ich nie stroi (punkt 5, Q6). Liczb wilka nie zmienia (D-144), bo ten sam wilk walczy na Lesie — głębiej i na watasze.
7. Nakładki `balance/overlays/wasteland.json` i `balance/overlays/dead-zone.json` cykl usuwa: nakładka scala się z mapą danych o tym samym identyfikatorze (`balance/overlay.mjs`, funkcja `mergeInto`), więc nadpisywałaby mapy, które już stoją w danych gry. Testy przyrządu balansu, które z nich korzystają (`tests/balance/check-map.test.mjs`, `cli.test.mjs`, `overlay.test.mjs`, `gear.test.mjs`), zostają i dostają nową nakładkę w `balance/overlays/`, która dodaje wymyśloną mapę spoza danych gry — tak, jak zmiana 351845ad przeniosła przykład i testy na Pustkowie, gdy wataha weszła do danych; warunki wstępne tych testów (`MAPS.wasteland` równe `undefined`) przechodzą na tę mapę. Przykład nakładki w skillu przyrządu balansu (`.claude/skills/loop2-balance/SKILL.md` i kopia w `.agents/skills/loop2-balance/SKILL.md`, akapit, który zaczyna się od „`balance/overlays/wasteland.json` is an example”) i pomoc flagi `--maps` w `balance/cli.mjs` wskazują nową nakładkę, a lista map gry przy fladze `--map` w obu kopiach skilla dostaje Pustkowie i Martwą strefę.
8. Fundament dostaje zmiany D-120, D-289, D-308, D-310 i D-327, które wylicza *Decisions in play* w części „Obecne decyzje, które zadanie zmienia”, i wpisy z wierszy *Settlements to record*; D-449 zostaje bez zmian (Q6), a nowego wpisu z rzutu definicji zadanie nie zapisuje (plan, *Projected entries*).
9. Przyrząd balansu daje rzecz, o którą pyta porównanie, programowi z wiersza „z” — dopisane przez doradcę dnia 2026-11-30 ze znanej usterki cyklu zadania 9 (kamien-i-tluk, uwaga I-2 recenzji całości; opis jego prośby o scalenie). W zadaniu 9 wiersz „z tłukiem” porównania jaru nie miał tłuka: `stockFor` bierze cały zapas z jednej mapy-kandydata (tej, która wyniosła najwięcej sztuk), a ręczne przejścia Zbocza giną z całym zapasem, więc kamień ze Zbocza nie trafia do zapasu, a zapas z łańcucha wygrywa; start ręcznych przejść z zapasem z własnego pomiaru kandydata tego nie zmienił (zmiana cofnięta). Ta sama usterka opróżnia wiersz „z” na Martwej strefie, gdzie tłuk wymaga kamienia ze Zbocza (punkt 5). Cykl naprawia sposób, w jaki porównanie składa zapas, tak żeby wiersz „z” niósł rzecz, i mierzy na nowo tabelę jaru z zadania 9; liczb map pod porównanie nie stroi (punkt 6).

`.runs/task-cycles/mapy-maga/task.md:80-94` Questions to settle, Q6 and Q7:

- Q6. Czy rzecz, o którą pyta każda z trzech nowych ścian tej rundy — Las — jar (zadanie 9), Pustkowie i Martwa strefa (to zadanie) — musi poprawiać na niej wynik, i co cykl robi, gdy nie poprawia? Pytanie kanoniczne dla wszystkich trzech.
  - Answer: droga spoza listy, słowami Mariusza: „D-449 bez zmian i bez strojenia liczb pod porównanie. Cel zadania 13 w planie (wiersz 13: poprawia na niej wynik) zostaje i jego cykl to mierzy na Pustkowiu i Martwej strefie; gdy z rzeczą nie wychodzi lepiej niż bez niej, cykl nie zmienia z tego powodu liczb mapy, tylko zatrzymuje się w zablokowanej prośbie o scalenie i pyta (jak c). Dla jaru (cel bez tych słów) wystarczy tabela z rzeczą i bez niej w opisie prośby. Powód: zasada o mapach („kolejność z rosnącą trudnością i tyle”) i uzasadnienie D-449 — trwałe wymaganie w decyzji z trzema mapami z nazwy i trzema wyjątkami to przekombinowanie; mapa, na której rzecz nic nie daje, to sprawa tego, jak gra się czuje, więc decyzja człowieka, nie cichy strój.” Skutek zapisany przez prowadzącego projekt: przy D-449 bez zmian porównanie z rzeczą i bez niej nie jest trwałym wymaganiem gry, więc wiąże tylko cykl tego zadania przy wejściu obu map, a późniejsze cykle go nie pilnują. Pytania przeciw odpowiedzi nie było: odpowiedź idzie za zasadą o mapach z 2026-11-25, którą przytacza jej powód.
  - Not chosen:
    - a) rzecz musi poprawiać wynik, bez progu; gdy nie poprawia, cykl zmienia wolne liczby mapy, a gdy to nie wystarcza, zatrzymuje się w zablokowanej prośbie; D-449 dostaje zdanie o porównaniu na jarze, Pustkowiu i Martwej strefie — koszt: jedno zdanie decyzji i możliwe strojenie liczb trzech map, najpewniej Pustkowia; cofnięcie tanie.
    - b) rzecz nie musi poprawiać wyniku: opis prośby tylko pokazuje tabelę z rzeczą i bez niej, D-449 bez zmian, a cel w wierszu 13 planu się zmienia — koszt: zmiana planu i ponowne doprecyzowanie zadania 13; czego brakowało potrzebie zadania: obie mapy maga mogą wejść do gry tak, jak w danych starej gry, gdzie „nie pełnią swojej roli”.
    - c) jak a, ale gdy rzecz nie poprawia wyniku, cykl od razu zatrzymuje się w zablokowanej prośbie i pyta; D-449 dostaje to samo zdanie co przy a — koszt: możliwa dodatkowa runda pytań w cyklu zadania 9 albo 13; cofnięcie tanie. (Mariusz wziął z niej zachowanie cyklu, bez zdania w D-449, i tylko dla tego zadania.)
    - d) próg: z rzeczą co najmniej o połowę częściej niż bez niej, a cykl stroi liczby mapy, aż próg się zgodzi — D-449 dostaje zdanie z progiem, w stronę drogi, którą zatwierdzona definicja odrzuciła; stoi wbrew zasadzie o mapach; cofnięcie średnie.
  - Source: human — Mariusz przez doradcę dnia, 2026-11-29, pakiet rundy, pozycja 5 = pytanie Q6 rozmowy `.runs/project-refinement/mapy-maga.md` (odpowiedź w turze 16): „5 — wariant spoza listy: […]” jak przytoczono wyżej; pełny tekst pytania w turze 16 rozmowy `.runs/project-refinement/kamien-i-tluk.md`. Zasada o mapach: `definicja_projektu_2_loop2.md`, „Zasada o mapach (2026-11-25)”.
  - Uwaga: odpowiedź przenosi się też do dokumentu zadania 9 (`_zadania/kamien_i_tluk_loop2.md`) — dla jaru tabela z rzeczą i bez niej w opisie prośby, bez wymogu.
- Q7. Co robi cykl tego zadania, gdy jego zmiana — nowy program wzorcowy Martwej strefy — sprawi, że mapa, która już jest w grze, przestanie dawać się rozwiązać albo być trudniejsza od mapy, która ją otwiera?
  - Answer: a) „jak 26 a” — ta sama reguła, którą Mariusz wybrał dla zadań 9, 10, 11 i 12 (*Context*), z jedną różnicą: zadanie 13 nie ma własnych nowych liczb do zmiany na początku. Cykl mierzy po zmianie wszystkie mapy gry i pokazuje tabele w opisie prośby o scalenie; gdy któraś mapa w grze straci kolejność albo rozwiązywalność, zmienia liczby tej mapy, których nie trzyma żadna decyzja (stopnie, wataha, jar), najmniejszą zmianą, i mówi o tym w opisie; gdy to nie wystarcza — mapa, która traci, to Skraj lasu, Las albo Las — głębiej (D-398, D-388), albo żadna zmiana wolnych liczb nie pomaga — zatrzymuje się w zablokowanej prośbie o scalenie i pyta Mariusza; gdy najlepszy program rozwiąże choć jedno ziarno Lasu — matecznika, mówi to Mariuszowi, zamiast sam usuwać wyjątek tej mapy z D-438. Koszt podany przy drodze: pełny pomiar (dziś około 4,5 minuty), może kilka; możliwa runda pytań w cyklu tylko tam, gdzie wolnych liczb brak; cofnięcie tanie. Słaby punkt podany przy drodze: cykl sam wybiera, którą liczbę ruszyć — gracz dostaje watahę, jar albo stopnie z innymi liczbami, niż przyjęło zadanie, które je wniosło, a Mariusz widzi to dopiero w opisie prośby. Program z Otulem, który to zadanie bierze z zadania 12, mierzy już cykl zadania 12 — według odpowiedzi „26 a”.
  - Not chosen:
    - b) cykl nie rusza liczb map, które już są w grze: gdy któraś straci kolejność albo rozwiązywalność, od razu zatrzymuje się w zablokowanej prośbie o scalenie i pyta — koszt: możliwa dodatkowa runda pytań w cyklu; gracz dostaje watahę, jar i stopnie z liczbami, które przyjęły zadania, które je wniosły; cofnięcie tanie.
    - c) cykl tylko pokazuje w opisie prośby, że mapa w grze straciła kolejność albo rozwiązywalność, i nie zmienia liczb, jak przy watasze w zadaniu 6 — koszt: najmniej pracy; czego brakowało celowi: D-448 i D-438 wiążą każdą mapę w grze, a przy c mapa, która przestała je spełniać, zostaje tak w grze po scaleniu; cofnięcie tanie.
  - Source: human — Mariusz przez doradcę dnia, w jego imieniu, 2026-11-29, drugi pakiet rundy, pozycja 14 = pytanie Q7 rozmowy `.runs/project-refinement/mapy-maga.md` repozytorium loop2 (odpowiedź w turze 26): „14 a (jak 26 a)”; pełny tekst pytania w turze 27 rozmowy `.runs/project-refinement/kamien-i-tluk.md`. Fakt z kodu przy pytaniu: `balance/progression.mjs`, `measureProgression`, przy 71cb1f1c (*Context*, „Czym przyrząd mierzy mapę”); najwęższy margines przy pytaniu: Las — głębiej II, 88,4% wobec 91,8% Lasu — głębiej (opis PR https://github.com/mariusznazar/loop2/pull/184).

`.runs/task-cycles/mapy-maga/task.md:142-147` Context:

- Pustkowie w danych starej gry: 5 × 5, losowe wejście, 5 °C („31 minut do wychłodzenia bez ognia — najzimniej w katalogu”), passa 480 minut, bez napaści, wnoszenie do 10 sztuk, rzadkie jagody (gęstość 0.3, zapas 6, odnowienie 60) i kamień, który się nie odnawia (0.3, 15), ani jednego patyka; otwiera je Las; cel „Osiem godzin bez poprawki, na mrozie i bez jednego patyka.”; komentarz danych: „Mag przechodzi ją Otuliną, każdy inny musi wnieść drewno — a dziesięć sztuk to jedno ognisko i dwa dorzucenia, około stu minut ognia. Mapa nie pyta „czy masz X" (D28), tylko „czy przetrwasz bez ognia".” (`the repository of the predecessor game`, gałąź `feat/archetypes`, cdc7c0d, `src/sim/data/maps.ts`, mapa `wasteland`).
- Martwa strefa w danych starej gry: 5 × 5, losowe wejście, 37 °C, bez passy, trzy pokonane napaści wilka (szansa 0.015 na minutę po 90 minutach spokoju), pula zasobów lasu; otwiera ją Pustkowie; cel „Trzy wilki bez jednego czaru.”; wygasza umiejętności `flame`, `wrap`, `spark`, `gust`, `sense`, `mend` — wszystkie drzewa czarów maga; komentarz danych: „wygaszony Płomyk znaczy, że mag nie rozpali tu ognia wcale, więc mapa musi dać się przeżyć bez ognia. Dopiero przy 37 °C ciało nie stygnie” (tamże, mapa `deadZone`, i pole `suppresses` typu `MapDef`: „Umiejętności wygaszone na tej mapie — postać ich tu nie użyje, choćby je miała i wykupiła w nich stopnie.”).
- Karta mapy w starej grze pokazuje wygaszenie jako „gasi: {umiejętność}”, a reguła z czynnością wygaszonej umiejętności ma powód „wygaszone na tej mapie” (`the repository of the predecessor game`, `feat/archetypes`, cdc7c0d, `src/components/probe/MapPage.tsx:253`, `src/components/probe/silenceLabels.ts:11`).
- Pomiar obu map na danych starej gry, nakładką na loop2 (bez zużycia patyka i bez wygaszania, których loop2 wtedy nie miało): Pustkowie — mag z gałęzią „Czysty płomień” bierze 6 patyków i 4 jagody i rozpala jedno ognisko od nowa samą energią, 6 reguł: 94,6% (bez tej gałęzi 0%); Martwa strefa — 11 reguł bez ognia, czaru, zapasu, tłuka i opatrunku: 97,4% (`analizy_fable/krytyka_progresji_loop2.md`, 3.3 „Dwie ściany odnogi maga nie są ścianami”). Programy tych pomiarów stoją dziś w `tests/sim/reference-programs.mjs` jako `wastelandCleanFlame` i `deadZoneNoFire` (71cb1f1c).
- Pomiary wcześniejszych map, odczytane do poprawki tabeli szkieletu (plan, odpowiedź na pytanie „Kto poprawia tabelę szkieletu progresji po pomiarach…”): tryb `progression`, 24 programy wzorcowe, ziarna 1–500 — Skraj lasu 97,4%; Las 99,4% własną postacią, 71,8% postacią Skraju lasu, trudniejszy; Las — głębiej 91,8%; Las — wataha 46,4%; Las — głębiej II, III, IV 88,4%, 78,8%, 65,4%; Las — matecznik 0% (opis PR https://github.com/mariusznazar/loop2/pull/184, sekcja o pomiarze balansu, punkt 5). Wataha z opatrunkiem: najlepszy program bez opatrunku 46,4%, nowy program z opatrunkami 81,8%, z Uciskiem 86,2% (opis PR https://github.com/mariusznazar/loop2/pull/183).
- Czym przyrząd mierzy mapę (fakt z kodu, 71cb1f1c): tryb `progression` buduje postać i zapas mapy tylko z map łańcucha, który ją otwiera — `balance/engine.mjs:99-107` (`prerequisitesOf` idzie wstecz po `opensAfter`), `balance/progression.mjs:394` (`before = prerequisitesOf(mapId)`), `balance/progression.mjs:250-256` i `:304` (zapas tylko z ręcznych przejść tych map); wprawa postaci to suma wprawy, którą płacą pierwsze rozwiązania map łańcucha ich najlepszymi programami wzorcowymi, a gałęzie kupuje się z niej tylko te, których potrzebuje mierzony program (`balance/progression.mjs:1-19`). Przyrząd gra z pełną Wiedzą — „An Understanding that holds everything the data lists, so nothing is discovered in a map run” (`balance/engine.mjs:47`) — więc odkrycie czaru nie zmienia pomiaru. Bez podanych map i programów tryb mierzy wszystkie mapy danych gry wszystkimi programami wzorcowymi (`balance/progression.mjs`, `measureProgression`, `mapIds = Object.keys(MAPS)`, `programIds = Object.keys(REFERENCE_PROGRAMS)`). Zbocze, jedyne źródło kamienia (tabela szkieletu, wiersz 6), nie stoi w łańcuchu Martwej strefy (Skraj lasu, Las, Las — głębiej, wataha, jar), więc w sprawdzeniu z punktu 5 postać Martwej strefy nie ma tłuka; pytanie Q6 zadania 9 zostawiło to tak (droga a) i wnosi tłuk tylko do wiersza porównania.

`.runs/task-cycles/mapy-maga/task.md:228-230` Settlements to record, rows 8–10:

| 8 | Pustkowie pyta o czar Otul: mróz, ani jednego patyka na mapie i pułap tego, co się wnosi; bez Otula przechodzi się je wniesionym drewnem. | data or code: dane Pustkowia w `src/browser/sim/data/maps.ts`, z komentarzem przy wartościach | Q2, odpowiedź „32 a”; *Not chosen* pod Q2 | czy późniejszy cykl, strojąc wolne liczby, może dać Pustkowiu patyki albo zdjąć pułap wnoszenia |
| 9 | Martwa strefa wygasza wszystkie drzewa czarów maga — Płomyk i drzewa zadania 12 — i jest na tyle ciepła, że da się ją przeżyć bez ognia. | data or code: dane Martwej strefy w `src/browser/sim/data/maps.ts`, z komentarzem przy wartościach | Q3, odpowiedź „30 a”; *Not chosen* pod Q3 | które umiejętności wygasza i czy późniejszy cykl może obniżyć jej temperaturę poniżej progu wychłodzenia |
| 10 | Martwą strefę rozwiązuje passa razem z pokonanymi napaściami wilka (na start trzy), a nie same napaści jak w starej grze; długość passy jest liczbą wolną. | data or code: dane Martwej strefy w `src/browser/sim/data/maps.ts`, z komentarzem przy wartościach | *To do* 2; Mariusz przez doradcę dnia, w jego imieniu, 2026-11-29, tura 28 rozmowy `.runs/project-refinement/mapy-maga.md`: „dodaj wiersz Settlements o passie Martwej strefy (passa razem z pokonanymi napaściami wilka, na start trzy; długość passy wolna) — przyjmuję ustalenie agenta” | czy Martwą strefę rozwiązują same napaści, jak w starej grze, czy passa obok nich, i czy późniejszy cykl, strojąc wolne liczby, może passę zdjąć |

`.runs/task-cycles/mapy-maga/spec.md:202-237` Decisions, 2:

### 2. The programs that hold the thing besides the thing program

The caller of `progression` may name, beside `--thing-program`, the reference programs that also hold
the thing the walls of `--maps` ask for. They stay among the programs of the check and of every
measurement of a candidate, and are left out only of the pool from which the row without the thing is
picked; the row with the thing stays the thing program alone.

- `measureProgression` takes a list of identifiers (default empty) beside `thingProgramId`; the command
  `progression` takes a flag with a list, in the style of `--programs`.
- Refused before any measurement, by the measurement and by the command with a sentence like the
  existing ones: the list given without a thing program; an identifier that is no reference program;
  one not among the programs measured; the thing program itself in the list; a list that, with the
  thing program, leaves no program for the row without the thing.
- The sentence under the comparison table says that the first row is the best of the programs other
  than the thing program and the ones named with it, by their labels only (D-428).

The commands of this task, one per thing program: Pustkowie with the program of Otul and no other
holder; Martwa strefa with its new program and, as holders, the club program of Las — jar and the
bandage program of Las — wataha; Las — jar, measured again, with its club program and, as holder, the
new program of Martwa strefa (it holds a club). Programs with spells stay in the row without the thing
on Martwa strefa, since the map suppresses their spells (orchestrator's answer 2).

Ways rejected:

- *Detecting the holders from a program's rules or take list* (a rule that strikes with the club, tends
  a bandage or casts Otul) — the content of a program states no property of holding a thing; a program
  that takes a stone but never makes a club, or crafts a bandage it never uses, reads wrongly, and every
  new thing needs a new rule of detection.
- *A list of the programs allowed into the row without the thing* — the same effect with a longer list
  to give and to keep up as programs are added.
- *Narrowing with `--programs`* — it narrows the check too, so the best programs of the chain and the
  wall's character change, against D-468.

Cost if wrong: one flag and one parameter of the instrument and their refusals; undoing is dropping
them. Weak point: the caller must know which programs hold the thing; a holder left out of the list
puts the thing into the row without it, which the sentence under the table makes visible by its labels.

`.runs/task-cycles/mapy-maga/spec.md:269-279` Decisions, 4:

### 4. Naming the thing in the comparison tables

The instrument's printed tables stay as they are: programs by label only, and no skill, branch or
item, since the instrument does not know which thing a program holds. The exception of *To do* 5 binds
the tables the cycle writes into the description of the request for the merge: there each row of a
comparison names the thing it holds or lacks — the spell, the club, the bandage — beside its label, as
the table of the wolf pack named the bandage. No change of `renderProgression` follows.

Way rejected: *the instrument printing the thing's name* — it would need the caller to give a name of
the thing and the text to break its own rule of naming no item, for tables whose rows the cycle names
in the description anyway.

Plan, *Foundation entries*:

| Row 8 — Pustkowie asks for Otul: frost, no stick, a cap of what is carried in; without Otul it is passed with wood carried in (comment at the values) | data | Settlements row 8 | Slices 2, 14 |

Plan, *Foundation entries*:

| Row 9 — Martwa strefa suppresses all six spell trees of the mage and is warm enough to live without fire (comment at the values) | data | Settlements row 9 | Slices 2, 14 |

Plan, *Foundation entries*:

| Row 10 — Martwa strefa is solved by a streak together with beaten wolf attacks, three at the start; the streak's length is free (comment at the values) | data | Settlements row 10 | Slices 2, 14 |

## Foundation entries to read, each whole, with their current ranges

- D-438: `foundations/decisions.md:6233-6251`
- D-448: `foundations/decisions.md:6252-6268`
- D-449: `foundations/decisions.md:6269-6283`
- D-464: `foundations/decisions.md:6284-6300`
- D-388: `foundations/decisions.md:6152-6170`
- D-398: `foundations/decisions.md:6185-6201`
- D-144: `foundations/decisions.md:7148-7197`
- D-428: `foundations/decisions.md:12980-12996`
- D-429: `foundations/decisions.md:12997-13011`
- D-468: `foundations/decisions.md:13012-13028`
- D-468, as the foundation step wrote it: `foundations/decisions.md:13012-13028`
- D-477, as the foundation step wrote it: `foundations/decisions.md:13029-13045`

## Guidelines, code and tests to read

- `.claude/skills/loop2-balance/SKILL.md`
- `guidelines/coding.md`
- `guidelines/coding-content-data.md`

## Facts from earlier slices

- The new program of Martwa strefa is `deadZoneClubAndBandages` (slice 10), last on `REFERENCE_PROGRAMS`; the program of Otul of task 12 is `forestSettledWrap`; the club program of Las — jar is `ravineClub`, the bandage program of Las — wataha `forestBandages`. The flag of the holders is `--holder-programs` (slice 12).
- A full run of `progression` over every map and program took 1626 s on one core (slice 11), and the narrowed comparison of the jar 1303 s. A run unfinished 30 minutes after it started is stopped; so run long measurements in the background, and, where one run risks that bound, split it by `--maps` into groups that run side by side (each map is measured from its own chain, so the rows of a map do not depend on which other maps the run names) and say in your report how the tables were put together. Run no two builds at once into `dist/`: build once, then call `balance/cli.mjs` with `node`.
- A narrow trial of the Martwa strefa comparison on seeds 1-2 (slice 12) left the stock of the thing program "not gathered in full" after 100 manual runs; check in the full measurement whether the row of the program with the thing carries the stone and the club, and report it if it does not.

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/executor-14/`.
- Report: `.runs/task-cycles/mapy-maga/reports/executor-14-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, with each check's command and exit code, your own-work check, the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return your status, your commits, a one-line check result and the report's path.

## Working copies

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

## A rule of this session

Never run `npm test` without a file, or any other full run of the product's test gate: the human asked that the full gate wait for a signal of the day's advisor, which only the orchestrator handles. A focused test runs with `npm test -- <one file>`, as your slice's *Checks* give.
