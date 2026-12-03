# Handoff — executor of slice 17, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`; the base of your slice: `b423115dc3b7b917ac37255e6a02b12791cb5efe`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; read a file it names only when the step or variant that names it comes.
- Your stage: make slice 17 of the plan and nothing of any other slice; commit your work by path on the task branch; return before review.
- The frozen task: `.runs/task-cycles/mapy-maga/task.md`; the reviewed spec: `.runs/task-cycles/mapy-maga/spec.md`; the plan: `.runs/task-cycles/mapy-maga/plan.md`. Read of them the passages copied below.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (slice 9).
- Irreversible operation: no.

## Your slice, word for word from the plan

### Slice 17 — Martwa strefa harder than Las — jar again

Added by the orchestrator after slice 16, whose measurement reads Martwa strefa not harder than Las — jar; *To do* 5 of the task gives the smallest change of a free number of the map for that.

- **Goal:** Martwa strefa reads „harder than the opener” again (D-448) in the mode `progression` on seeds 1-500 and stays solvable (D-438): the best share of the map with the jar's character is smaller than the jar's best share. The change is the smallest move of a free number of Martwa strefa that no decision holds, measured: its attack's chance and quiet time, its streak or its count of beaten attacks (*To do* 6); it keeps 37 °C or a temperature at which the body does not cool, its six suppressed trees, a streak together with attacks, and the wolf creature (D-144). Screen candidates with an overlay of the instrument, name what each gave and why the one taken is the smallest move; a number is not moved for a comparison. Where no change suffices, report and stop without a change. Then, on the build with the change, measure as slice 16's *Goal* gives: the mode `progression` over every map and every reference program and the three comparisons, with the thing each row holds or lacks, the club and hunger counts of the thing programs, and every row of a map that differs from `reports/executor-16-progression.md`. The stop conditions of *To do* 5 and 7 are reported, not settled: a comparison where the thing does not do better changes no number. Where the card's sentences follow a changed number, change them with it; where a test's preconditions break on the new numbers, search its seeds anew, changing no assertion. A change that alters a card is walked in the running game with screenshots.
- **Change:** `src/browser/sim/data/maps.ts` · `tests/sim/saved-game-suppression.test.mjs`
- **Read:** `.runs/task-cycles/mapy-maga/task.md:36-47` To do, items 5–9 · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `foundations/decisions.md:6233-6251` D-438 · `foundations/decisions.md:6252-6268` D-448 · `foundations/decisions.md:6269-6283` D-449 · `foundations/decisions.md:7148-7197` D-144 · `foundations/decisions.md:12929-12945` D-428 · `foundations/decisions.md:12946-12960` D-429
- **Model:** same — it judges the smallest change of a map's number from measurements.
- **Risk:** none
- **Checks:** `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/saved-game-suppression.test.mjs` · `npm test -- tests/sim/dead-zone-program.test.mjs` · `npm test -- tests/view/map-lines.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · the measuring commands of the goal, each run to its end
- **Depends on:** Slice 16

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

## Foundation entries to read, each whole, with their current ranges

- D-438: `foundations/decisions.md:6233-6251`
- D-448: `foundations/decisions.md:6252-6268`
- D-449: `foundations/decisions.md:6269-6283`
- D-144: `foundations/decisions.md:7148-7197`
- D-428: `foundations/decisions.md:12967-12983`
- D-429: `foundations/decisions.md:12984-12998`

## Guidelines, code and tests to read

- `guidelines/coding.md`
- `guidelines/coding-content-data.md`
- `guidelines/testing.md`

## Facts from earlier slices

- The measurement on your base: `reports/executor-16-report.md` and the files beside it (`executor-16-progression.md`, `-cmp-wasteland.md`, `-cmp-deadzone.md`, `-cmp-ravine.md`, `-club.txt`, `-measure.sh`, `-assemble.mjs`, `-club-check.mjs`, `-chain.mjs`). You may read these. Martwa strefa's best share there is 9.6 % (P29), with the jar's character 9.6 %, against 6.4 % of Las — jar; the comparison of Martwa strefa 11.4 % with the thing against 5.4 % without.
- The screening of slice 14 for the earlier numbers: `reports/executor-14-screening.txt` and `executor-14-screen.mjs`; its values were measured with the program before slice 16.
- The full measurement runs as three processes split by `--maps`; a run unfinished 30 minutes after it started is stopped; the comparisons take up to 27 minutes each beside other runs. Run no two builds at once into `dist/`.
- The wolf's chance and quiet time are the map's, not the creature's (D-144 holds the creature's numbers).

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/executor-17/`.
- Report: `.runs/task-cycles/mapy-maga/reports/executor-17-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, with each check's command and exit code, your own-work check, the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return your status, your commits, a one-line check result and the report's path.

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
