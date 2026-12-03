# Handoff — executor of slice 16, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`; the base of your slice: `ecc18af894a7f2f827501406d239555465ffa238`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; read a file it names only when the step or variant that names it comes.
- Your stage: make slice 16 of the plan and nothing of any other slice; commit your work by path on the task branch; return before review.
- The frozen task: `.runs/task-cycles/mapy-maga/task.md`; the reviewed spec: `.runs/task-cycles/mapy-maga/spec.md`; the plan: `.runs/task-cycles/mapy-maga/plan.md`. Read of them the passages copied below.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (slice 9).
- Irreversible operation: no.

## Your slice, word for word from the plan

### Slice 16 — The rules of the thing in the program of Martwa strefa stand below the base program

Added by the orchestrator after the return step, from the answer of the day's advisor in the human's name (autonomous mode) to the stop of the comparison of Martwa strefa.

- **Goal:** `deadZoneClubAndBandages` is rebuilt by one principle of building a reference program that holds a thing or a spell, which the day's advisor gave in the human's name: „reguła, która zabiera czas przetrwaniu (wytwarzanie, zbieranie na rzecz, opatrywanie poza walką), stoi pod wszystkimi grupami programu bazowego; reguła, która sama jest przetrwaniem dzięki rzeczy albo czarowi (cios tłukiem w walce, Otul przeciw zimnu), stoi w swojej grupie przetrwania nad bazowym odpowiednikiem.” For this program, built on `deadZoneNoFire`: its rules keep their order; dressing with a bandage outside combat, gathering moss and making a bandage, making the club and the rope and gathering fibre stand below every group of `deadZoneNoFire`; in the group of combat, the pressure of a bandage, equipping the club and striking with it stay above the base strikes. The program still differs from `deadZoneNoFire` by the thing alone; no rule's condition or threshold changes and no rule is added or dropped; the program is changed this once and not again, whatever the measurement shows. `forestSettledWrap`, whose „Otul” is itself survival against the cold and stands above its base counterpart, and every other program stay as they are. Both copies of the skill of the balance instrument gain this principle, in English, where they speak of the reference programs and the comparison of a wall, as one rule for every later map that covers both cases, with no exception: a rule that takes time from survival (making, gathering for the thing, dressing outside combat) stands below every group of the base program, and a rule that is itself survival thanks to the thing or the spell (a strike with the club in combat, „Otul” against the cold) stands in its survival group above the base counterpart. The tests of `tests/sim/dead-zone-program.test.mjs` keep their cases and expectations; where a case no longer finds a seed of 1 to 500, the slice reports it and stops without changing the case.
  Then the change is measured with the instrument on the build of the slice, seeds 1-500, as slice 14's *Goal* gives: the mode `progression` over every map and every reference program, and the three comparisons (Pustkowie; Martwa strefa; Las — jar), each with the same thing program and holders. The report gives the two tables with labels alone, the comparison tables with the thing each row holds or lacks, how many map runs of the thing program on Martwa strefa and Las — jar make the club and die of hunger, as the first report did, and a comparison with the tables of `reports/fix-whole-progression.md` naming every row of a map that changed. The stop conditions of *To do* 5 and 7 of the task are reported, not settled: a map that cannot be solved or is not harder than its opener, and a comparison where the thing does not do better. This slice changes no number of a map.
- **Change:** `tests/sim/reference-programs.mjs` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md`
- **Read:** `.runs/task-cycles/mapy-maga/task.md:36-47` To do, items 5–9 · `.runs/task-cycles/mapy-maga/spec.md:239-294` Decisions, 3, 4 and 5 · `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` · `foundations/decisions.md:12914-12928` D-427 · `foundations/decisions.md:12929-12945` D-428 · `foundations/decisions.md:12961-12973` D-468
- **Model:** same — it changes a measuring program by a stated rule and judges the measurement of every map.
- **Risk:** none
- **Checks:** `npm test -- tests/sim/dead-zone-program.test.mjs` · `npm test -- tests/balance/cli.test.mjs` · `npm test -- tests/balance/check-map.test.mjs` · `npm test -- tests/sim/judging.test.mjs` · `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` · `git diff --no-index --exit-code .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` · the measuring commands of the goal, each run to its end
- **Depends on:** Slices 10–14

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

`.runs/task-cycles/mapy-maga/spec.md:239-294` Decisions, 3, 4 and 5:

### 3. The bandages of the row with the thing on Martwa strefa: made in the run, not taken from the stock

The new reference program of Martwa strefa makes its bandages in the run from the moss of the map, and
its list „Zabierz” names no bandage:

- Beside the groups of combat and dressing after `FIGHT_WITH_BANDAGES` and `DRESSING`, it gathers moss
  and makes a bandage while it holds fewer than its threshold, as `ravineClub` gathers fibre and makes
  its rope; Martwa strefa lays moss (*To do* 2).
- Its list „Zabierz” names stone alone, for the club (decision 5); sticks, berries, fibre and moss it
  gathers on the map, as `deadZoneNoFire` gathers its sticks and berries. Stone is Zbocze's own item,
  so the stock of decision 1 ends complete for it once Zbocze's runs bring the stone out.
- So the row with the thing carries both parts of the thing: the club from the stock (decision 1), the
  bandages from the map. The check of Martwa strefa, whose chain lays no stone, measures the same
  program with bandages and without a club, as *To do* 5 says of that check.

Ways rejected:

- *Bandages on the list „Zabierz”, as `forestBandages` takes them* — no run of any map brings a bandage
  into the chest, so the row with the thing would hold none (half of the thing *To do* 9 repairs), and
  every stock attempt for the program stays incomplete, so even the club could lose its place to a
  chain attempt by the count of pieces.
- *A bandage added to the bring lists of the feeding programs, or crafted by the stock function* — it
  changes existing reference programs (and so the measurement of every map) or lets the instrument make
  an item the game's run did not make: a chest given, not gathered.

Cost if wrong: the program carries a group of making bandages; its thresholds are written once, not
tuned (*To do* 5). Weak point: a bandage made in the run costs the run its minutes and two moss, which a
bandage brought from the chest would not, so the row with the thing measures the bandages as a player
who makes them on the map gets them.

### 4. Naming the thing in the comparison tables

The instrument's printed tables stay as they are: programs by label only, and no skill, branch or
item, since the instrument does not know which thing a program holds. The exception of *To do* 5 binds
the tables the cycle writes into the description of the request for the merge: there each row of a
comparison names the thing it holds or lacks — the spell, the club, the bandage — beside its label, as
the table of the wolf pack named the bandage. No change of `renderProgression` follows.

Way rejected: *the instrument printing the thing's name* — it would need the caller to give a name of
the thing and the text to break its own rule of naming no item, for tables whose rows the cycle names
in the description anyway.

### 5. The list „Zabierz” of the new program of Martwa strefa holds stone alone

Settled by the orchestrator after the review of the revision (its finding R1), from *To do* 5: the
list „Zabierz” is such „żeby od programów bez tej rzeczy różnił się samą rzeczą”, and `deadZoneNoFire`,
on which the program is built, takes nothing from the chest. Stone is the one part of the thing the map
does not lay.

Way rejected: sticks and berries on the list within Zbocze's counts — the row with the thing would
differ from the programs without it by a stock too, and the stop rule of *To do* 5 would measure the
stock together with the thing.

Cost if wrong: the program starts a run with no stick or berry from the chest, as `deadZoneNoFire`
does, so its row may come out lower than a player who packs them.


## Foundation entries to read, each whole, with their current ranges

- D-427: `foundations/decisions.md:12952-12966`
- D-428: `foundations/decisions.md:12967-12983`
- D-468: `foundations/decisions.md:12999-13022`

## Guidelines, code and tests to read

- `guidelines/coding.md`
- `guidelines/coding-balance-instrument.md`
- `guidelines/testing.md`

## Facts from earlier slices

- The measurement before this change: `reports/fix-whole-progression.md`, `reports/fix-whole-cmp-wasteland.md`, `reports/fix-whole-cmp-deadzone.md`, `reports/executor-14-cmp-ravine.md` and the report `reports/fix-whole-report.md` (the club check and the probe among its files). On Martwa strefa the thing program solved 1 of 500 against 27 without the thing, dying of hunger 124 times against 11, and made the club in 72 of 500 map runs.
- The commands of slice 14 and of the fix: three runs of `progression` split by `--maps` (forestEdge,forest,forestDeep,forestPack,forestRavine,deadZone | forestDeep2,forestDeep3,forestDeep4 | slope,forestLair,wasteland), assembled in the order of the data; the comparisons `--maps wasteland --thing-program forestSettledWrap`; `--maps deadZone --thing-program deadZoneClubAndBandages --holder-programs ravineClub,forestBandages`; `--maps forestRavine --thing-program ravineClub --holder-programs deadZoneClubAndBandages`. A run unfinished 30 minutes after it started is stopped; run them in the background, side by side, built once and called with `node balance/cli.mjs`. The comparison of the jar took 1741 s beside four or five runs.
- The probe of `wastelandCleanFlame` does not depend on this program; it is not run again.

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/executor-16/`.
- Report: `.runs/task-cycles/mapy-maga/reports/executor-16-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, with each check's command and exit code, your own-work check, the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return your status, your commits, a one-line check result and the report's path.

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
