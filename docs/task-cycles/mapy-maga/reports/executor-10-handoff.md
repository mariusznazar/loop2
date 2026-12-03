# Handoff — executor of slice 10, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`; the base of your slice: `359aa7900bcf8cb69f88e862f25d30327d253d60`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; read a file it names only when the step or variant that names it comes.
- Your stage: make slice 10 of the plan and nothing of any other slice; commit your work by path on the task branch; return before review.
- The frozen task: `.runs/task-cycles/mapy-maga/task.md`; the reviewed spec: `.runs/task-cycles/mapy-maga/spec.md`; the plan: `.runs/task-cycles/mapy-maga/plan.md`. Read of them the passages copied below.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (slice 9).
- Irreversible operation: no.

## Your slice, word for word from the plan

### Slice 10 — The reference program of Martwa strefa

- **Goal:** a new reference program stands last on the list `REFERENCE_PROGRAMS` of `tests/sim/reference-programs.mjs`, after `forestDeepSparkBest`, so the labels `P1`, `P2`… of the older programs do not move (D-428). It is `deadZoneNoFire` (eating, combat, stock, no campfire) with a strike with the club, rules of dressing after the groups `FIGHT_WITH_BANDAGES` and `DRESSING` of `forestBandages`, a group that gathers moss and makes a bandage while it holds fewer than its threshold, as `ravineClub` gathers fibre and makes its rope, and the making of the rope and the club as `ravineClub` makes them. Its list „Zabierz” names stone alone, for the club (spec decisions 3 and 5), and its list „Wynieś” is as the slice judges. Its thresholds are written once, reasonable, and not tuned to a result (*To do* 5); its doc comment says what it is for, as the comments of the other programs do. The new test file joins the StrykerJS list of `stryker.config.json` (invariant mutation-test-selection). The failing test comes first, in a new file `tests/sim/dead-zone-program.test.mjs`: on Martwa strefa from the game's data, with two stones in the chest, the program on some seed of 1 to 500 makes a bandage from the moss of the map and dresses with it, and on some seed makes a club and strikes with it, through the game's own functions.
- **Change:** `tests/sim/reference-programs.mjs` · `tests/sim/dead-zone-program.test.mjs` · `stryker.config.json`
- **Read:** `.runs/task-cycles/mapy-maga/spec.md:239-294` Decisions, 3, 4 and 5 · `.runs/task-cycles/mapy-maga/spec.md:55-102` Constraints · `.runs/task-cycles/mapy-maga/task.md:36-43` To do, item 5 · `.runs/task-cycles/mapy-maga/task.md:29-29` To do, item 2 · `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` · `tests/balance/agreement.test.mjs:279-326` · `foundations/decisions.md:12914-12928` D-427 · `foundations/decisions.md:12929-12945` D-428 · `foundations/decisions.md:13329-13343` D-469 · `foundations/invariants.md:618-626` mutation-test-selection
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/dead-zone-program.test.mjs` (written first, failing on the base of the slice) · `npm test -- tests/balance/cli.test.mjs` · `npm test -- tests/balance/check-map.test.mjs` · `npm test -- tests/sim/judging.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2

## Passages your *Read* names, word for word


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


`.runs/task-cycles/mapy-maga/spec.md:55-102` Constraints:

## Constraints

- *To do* 5 and D-468: both rows measured with the character the check built for the wall, on the
  check's seeds, and their stock taken "by the same function as the check, from the same candidates
  widened by the maps that some map of the wall's chain of openers opens"; the check stays with the
  chain (D-438, D-448).
- *To do* 5 on the new program of Martwa strefa: based on `deadZoneNoFire`, with a strike with the
  club, rules of dressing after the groups `FIGHT_WITH_BANDAGES` and `DRESSING` of `forestBandages`, and
  a list „Zabierz”, „tak, żeby od programów bez tej rzeczy różnił się samą rzeczą”; written once, with
  reasonable thresholds, not tuned to the result; last on the list of reference programs (D-428).
- *To do* 9: „Przyrząd balansu daje rzecz, o którą pyta porównanie, programowi z wiersza „z””; the jar's
  table of task 9 is measured again; no number of a map is tuned for the comparison (*To do* 6).
- *To do* 2: Martwa strefa's resources are those of Las — sticks, berries, moss and fibre — with no
  stone.
- D-468 *Rejected*: a chest given from above, not gathered; the widened stock in one row only.
- D-438: what the maps before a map gave is brought out by "the first solutions and the manual runs of
  the maps before it", with no earning loop.
- D-428: the table of the instrument holds no condition, action or rule of any program and names a
  program only by its label, never by its identifier. The instrument's text goes further on its own:
  `renderProgression` names no skill, branch or item (`balance/progression.mjs:655-660`), and the skill
  of the instrument tells the agent to name none to the person. *To do* 5 makes one exception to that
  sentence of the skill, for the rows of the comparison tables of this task: „Wiersze tych tabel
  nazywają czar, tłuk i opatrunek, jak tabela watahy nazywała opatrunek” (decision 4 reads it).
- D-429 and invariant `balance-instrument-file-writes`: results go out as data; only `balance/cli.mjs`
  writes files.
- Invariant `balance-instrument-repeatability`: every run seeded from the measurement, no clock.
- Invariant `instrument-game-agreement` and the guideline "Przejście mapy jak w grze": each manual run
  goes through the game's `send`, `advanceMinutes` and `end`.
- Guideline "Liczba gry": which map lays which item is read from the game's data (`MAPS[id].resources`),
  never written in the instrument.
- The code as it stands: a map run deposits into the chest only at its completion, its bring list
  clipped by the backpack, and a run that dies loses what it took (`bringPlan`, `deposited` in
  `src/browser/sim/game.ts`, `tripLoot` in `src/browser/sim/trip.ts`, D-189); no map lays a bandage and
  no reference program's bring list names one (`src/browser/sim/data/items.ts:133-134`,
  `tests/sim/reference-programs.mjs:83-93`, `:726`), so no manual run puts a bandage into the chest; a
  bandage is made from two moss in 10 minutes by „Opatrywanie małych ran”, a predisposition of the
  archetype (`items.ts:201-211`, `skills.ts:76-84`, `archetypes.ts:30`); `stockFor` and `stockOnMap` in
  `balance/progression.mjs` give `{ runs, complete, chest, chestPieces, mapId }`; `makeState` and
  `setProgram` let one state switch its program, and the character's skills can be set before a run,
  as `stockOnMap` sets them.
- The one-map shape of the stock has no recorded reason: commit `0fde9df0` has no body, and the report
  of the slice that built it (record at `0bbc86ac`,
  `docs/task-cycles/zapas-i-wskrzeszenie/reports/slice-04-executor-report.md`, *Choice of how the mode
  builds the state*, item 3 and its rejected line) describes it and says only: "Cost if wrong: a
  different way of picking the stocking map or program changes only the count of manual runs in the
  sentence, not the shares." and, under its searches, "`stockFor`'s choice of stocking program is not set
  by the task". It is kept as the first, simple form wherever one map completes the list (orchestrator's
  answer 1).

`.runs/task-cycles/mapy-maga/task.md:36-43` To do, item 5:

5. Sprawdzenie obu map przyrządem balansu przed wejściem do gry (Q5, czytane pod odpowiedziami na Q6, na pytanie Q6 zadania 9 i na pytanie wspólne zadań 9 i 13 o poszerzony zapas; mapy już w grze — Q7):
   - po zmianie jedno sprawdzenie trybem `progression` na danych gry z gałęzi zmiany, wszystkimi programami wzorcowymi, na ziarnach 1–500; obie mapy muszą wyjść „da się rozwiązać” i „trudniejsza od mapy, która ją otwiera” (D-438, D-448);
   - na Pustkowie program wzorcowy zadania 12, który grzeje się Otulem — zadanie nie pisze własnego (pytanie Q6 zadania 12, niżej); na Martwą strefę dochodzi nowy program wzorcowy bez czarów, który bije tłukiem i się opatruje, na końcu listy, żeby etykiety `P1`, `P2`… starszych się nie przesunęły (D-428), pisany raz, z rozsądnymi progami, bez dobierania progów pod wynik. Jego podstawą jest `deadZoneNoFire` (jedzenie, walka, zapasy, bez ogniska), z dodanym ciosem tłukiem, regułami opatrunku na wzór grup `FIGHT_WITH_BANDAGES` i `DRESSING` programu `forestBandages` i listą „Zabierz” — tak, żeby od programów bez tej rzeczy różnił się samą rzeczą; programy osiadłe z ogniskiem się do tego nie nadają, bo przy wygaszonym Płomyku i 37 °C ich grupy ogniska nic nie dają (`tests/sim/reference-programs.mjs`);
   - dla każdej mapy tabela z rzeczą, o którą mapa pyta, i bez niej. Na Pustkowiu rzeczą jest Otul: wiersz „bez” to najlepszy program bez Otula (np. `wastelandCleanFlame`, który wnosi drewno), wiersz „z” — program z Otulem. Na Martwej strefie tabela szkieletu pyta „o program bez czarów”, a odpowiada „tłuk i opatrunki”, więc rzeczą są tłuk i opatrunki: wiersz „bez” to najlepszy program bez tłuka i opatrunków, któremu mapa wygasza czary, wśród nich `deadZoneNoFire`, wiersz „z” — nowy program. W sprawdzeniu z pierwszego punktu postać Martwej strefy nie ma tłuka (*Context*, „Czym przyrząd mierzy mapę”); oba wiersze porównania biorą zapas tym samym `stockFor`, z kandydatami poszerzonymi o mapy, które otwiera któraś z map łańcucha, każda z jej najlepszym programem — kandydatami są tylko mapy rozwiązane, więc nie sama mierzona mapa ani Las — matecznik (pytanie wspólne zadań 9 i 13 o poszerzony zapas, niżej: „4: 1 tak, 2 b”) — parametr przyrządu, który wnosi zadanie 9 (jego pytanie Q6, niżej: „ta sama reguła obsłuży później Martwą strefę i Matecznik”). Dla Martwej strefy, przy otwarciach z danych gry (71cb1f1c) i z zadań 9 i 13, poza łańcuchem stoją wśród nich Zbocze — jedyne źródło kamienia — i Las — głębiej II, które otwiera Las — głębiej, oraz Pustkowie, które otwiera Las. Oba wiersze grają tą samą postacią i biorą zapas z tych samych kandydatów, więc różnią się tylko programem. Wiersze tych tabel nazywają czar, tłuk i opatrunek, jak tabela watahy nazywała opatrunek — wyjątek od zdania skilla przyrządu, które każe nie nazywać gałęzi ani umiejętności;
   - opis prośby o scalenie pokazuje dwie tabele trybu `progression` z samymi etykietami programów i obie tabele z rzeczą i bez niej;
   - gdy któraś mapa nie da się rozwiązać albo nie wyjdzie trudniejsza od mapy, która ją otwiera, cykl zmienia liczby tej mapy, których nie trzyma żadna decyzja (punkt 6), najmniejszą zmianą, i mówi w opisie prośby, które i dlaczego; gdy żadna taka zmiana nie wystarcza, zatrzymuje się w zablokowanej prośbie o scalenie i pyta Mariusza, jak cykl zadania 9 przy Zboczu i jarze (jego *To do* 14) — mapy, która nie da się rozwiązać albo nie jest trudniejsza od mapy, która ją otwiera, nie wolno scalić (D-438, D-448);
   - gdy na którejś z dwóch map z rzeczą nie wychodzi lepiej niż bez niej — cel planu: „każda pyta o coś nowego, co poprawia na niej wynik” — cykl nie zmienia z tego powodu liczb mapy, tylko zatrzymuje się w zablokowanej prośbie o scalenie i pyta Mariusza (Q6). „Lepiej” znaczy: program z rzeczą rozwiązuje więcej ziaren z 1–500 niż najlepszy program bez niej, o dowolnie mało; remis to nie lepiej. To wymóg cyklu tego zadania, nie wymaganie gry: D-449 zostaje bez zmian;
   - mapy, które już są w grze (Q7, „jak 26 a”): pomiar trybem `progression` gra wszystkimi programami wzorcowymi na każdej mapie gry, więc nowy program Martwej strefy gra też na nich. Cykl mierzy po zmianie wszystkie mapy gry i pokazuje tabele w opisie prośby o scalenie. Gdy któraś mapa w grze straci kolejność albo rozwiązywalność, cykl zmienia liczby tej mapy, których nie trzyma żadna decyzja (stopnie, wataha, jar), najmniejszą zmianą, i mówi o tym w opisie; nowych liczb, które mogłyby to naprawić, to zadanie nie ma, bo progi nowego programu pisze się raz, bez dobierania pod wynik. Gdy to nie wystarcza — bo mapa, która traci, to Skraj lasu, Las albo Las — głębiej, których liczb trzymanych przez decyzje nie wolno ruszyć (D-398, D-388), albo żadna zmiana wolnych liczb nie pomaga — cykl zatrzymuje się w zablokowanej prośbie o scalenie i pyta Mariusza. Gdy najlepszy program rozwiąże choć jedno ziarno Lasu — matecznika, cykl mówi to Mariuszowi, zamiast sam usuwać wyjątek tej mapy z D-438.

`.runs/task-cycles/mapy-maga/task.md:29-29` To do, item 2:

2. Martwa strefa staje w danych gry jako cała mapa, otwierana przez Las — jar (Q1), w regionie „Pustkowie” (Q4), w miejscu kolejności danych, które daje D-466. Pyta o program bez czarów (Q3): wygasza wszystkie drzewa czarów maga — Płomyk i drzewa, które wnosi zadanie 12: Otulinę, Iskrę, Podmuch (z gałęzią Zawierucha), Wyczucie i drzewo czaru „Odnów” („Rzucanie czaru Odnowa”) — i jest na tyle ciepła, że da się ją przeżyć bez ognia; wynik poprawiają tłuk, opatrunki i umiejętności wspólne. Drzewa i ich nazwy biorą się z odpowiedzi „9 a” i „22 b” (niżej, pytania wspólne z zadaniami 9 i 12). Identyfikator mapy to `deadZone`, jak w nakładce i w programie `deadZoneNoFire`. Zasoby to zasoby Lasu — patyki, jagody, mech i włókno, jak w nakładce `balance/overlays/dead-zone.json` — bez kamienia; bez pułapów wnoszenia i wynoszenia, jak w starej grze. Rozwiązuje ją passa razem z pokonanymi napaściami wilka (na start trzy), a nie same napaści jak w starej grze: odcień światła sceny „follows the streak” (D-316), a na mapę bez passy żadna decyzja go nie daje (`src/browser/view/scene-picture.ts`, komentarz funkcji `tintOf`: „No map asks for no streak today; no decision gives the tint of a map that does”), test danych wymaga, żeby zdanie warunku rozwiązania każdej mapy zaczynało się od minut jej passy (`tests/sim/data.test.mjs`, test „the sentence of each map's solving condition begins with the minutes of the map's own streak”), a zadanie nie niesie zmiany D-316. Tak samo loop2 dało passę obok napaści Lasowi — głębiej, który w starej grze rozstrzygała sama walka (D-388: „solved by a streak of 540 game minutes together with two beaten attacks”). Długość passy to liczba wolna (punkt 6).

## Foundation entries to read, each whole, with their current ranges

- D-427: `foundations/decisions.md:12965-12979`
- D-428: `foundations/decisions.md:12980-12996`
- D-469: `foundations/decisions.md:13401-13415`
- mutation-test-selection: `foundations/invariants.md:618-627`

## Guidelines, code and tests to read

- `guidelines/coding.md`
- `guidelines/coding-balance-instrument.md`
- `guidelines/testing.md`
- `tests/balance/agreement.test.mjs:279-326`

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/executor-10/`.
- Report: `.runs/task-cycles/mapy-maga/reports/executor-10-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, with each check's command and exit code, your own-work check, the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return your status, your commits, a one-line check result and the report's path.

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
