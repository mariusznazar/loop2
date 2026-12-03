# Handoff — executor of slice 13, task mapy-maga

## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send questions to the orchestrator in your report; never ask the human, never label anything as the human's approval.

## Worktree, method and boundary

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-maga`; the base of your slice: `3b5f41ce61ba1a7ebc1268ccae4911a97aae2d82`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole; read a file it names only when the step or variant that names it comes.
- Your stage: make slice 13 of the plan and nothing of any other slice; commit your work by path on the task branch; return before review.
- The frozen task: `.runs/task-cycles/mapy-maga/task.md`; the reviewed spec: `.runs/task-cycles/mapy-maga/spec.md`; the plan: `.runs/task-cycles/mapy-maga/plan.md`. Read of them the passages copied below.

## Answers of the two questions at start

- Trust boundary: yes — `src/browser/sim/saved-game.ts` (slice 9).
- Irreversible operation: no.

## Your slice, word for word from the plan

### Slice 13 — The skill of the instrument follows the change

- **Goal:** both copies of the skill of the balance instrument, which stay alike, say what this change made of the instrument and of the game's maps: the list of the game's maps at the flag `--map` names `wasteland` (Pustkowie, which Las opens) and `deadZone` (Martwa strefa, which Las — jar opens); the paragraphs of the section „Measuring whether each map can be solved with what the maps before it gave” on the stock say how a candidate whose map lays a missing item is fed by the map that supplied it (spec decision 1); the section „Comparing a wall with and without its thing” names the flag of the holders and what it leaves out (spec decision 2), and says that the comparison tables the cycle of a wall writes into the request for the merge name in each row the thing it holds or lacks — the spell, the club, the bandage — beside its label, the one exception to the skill's sentence that tells the agent to name no skill, branch or item (*To do* 5, spec decision 4); the instrument's printed tables stay as they are. The section „Timing” gives the times as slice 11 measured them, since its figure of the full run no longer holds: one full run of `progression` over every map and every reference program on seeds 1-500 took 1626 s on one core, and the comparison of Las — jar with its thing program, narrowed to that map, 1303 s, both measured on this computer with two other measurements running side by side on other cores.
- **Change:** `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md`
- **Read:** `.runs/task-cycles/mapy-maga/spec.md:106-237` Decisions, 1 and 2 · `.runs/task-cycles/mapy-maga/spec.md:269-279` Decisions, 4 · `.runs/task-cycles/mapy-maga/task.md:36-45` To do, items 5–7 · `tests/agent_workflow/test_loop2_balance_skill.py` · `foundations/decisions.md:12961-12973` D-468 · `foundations/decisions.md:12929-12945` D-428 · Foundation entries rows D-468 and New decision (balance-tools)
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` · `git diff --no-index --exit-code .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` · `git grep -n "deadZone" -- .claude/skills/loop2-balance/SKILL.md` finds the list of the game's maps
- **Depends on:** Slice 1 · Slice 2 · Slice 12

## Passages your *Read* names, word for word


`.runs/task-cycles/mapy-maga/spec.md:106-237` Decisions, 1 and 2:

### 1. The stock: today's one-map attempts first, a fed attempt where one map cannot complete the list

The stock function stays one function for the check and for both rows of a comparison. It works in
two steps:

1. **One-map attempts, as today.** For each candidate, manual runs from an empty chest by that map's
   best program until the chest holds the take list or `MAX_STOCK_RUNS` runs are made. Where one or
   more attempts are complete, the stock is the complete one with the fewest runs, the earliest on a
   tie — unchanged.
2. **Fed attempts, only where no one-map attempt is complete.** Let the nearest one-map attempt be the
   one today's rule picks (most pieces of the list). For each candidate C whose map lays, with a
   density above 0, an item of the take list that the nearest attempt holds fewer of than the list
   asks — C's *own items* — and that has a feeder (below), one fed attempt is made. The stock is then
   the best of all attempts by today's order (complete first, then fewer runs, else more pieces of the
   list), the one-map attempts standing first, so a fed attempt replaces today's result only where it
   is strictly better.

**The fed attempt on candidate C** runs in one game state with one chest, starting empty, its solved
maps being C's chain and C. Its terms:

- C's *feeder* is the map C's own measurement took the stock of its best program from (the `mapId` of
  that stock), with that map's best program. C has no feeder where its best program takes nothing or its
  stock came from no map; such a candidate gets no fed attempt.
- C's *fill target* is C's best program's take list, each item cut to the count C's own measured stock
  held of it, so an item no map gave C is never waited for.
- Each run, of C or of its feeder, uses the program of its map and the skills that program buys from
  the practice of the stock (the same practice as today), set before the run, so it is a run of the game
  from one state with one program; every run of the attempt is seeded by its place among all the
  attempt's runs (the n-th run seed n), as one-map attempts are; deaths stay unsettled and runs pay no
  practice.

It goes in two phases, and always ends after the second:

1. **Runs of C**, while the chest holds fewer of some own item of C than the measured list asks: where
   the chest holds C's fill target, one manual run of C by its best program; else a *fill* — runs of the
   feeder by its best program until the chest holds the fill target. At most `MAX_STOCK_RUNS` runs of C;
   each fill at most `MAX_STOCK_RUNS` runs of the feeder; a fill that ends without its target ends this
   phase, since a run of C would then start as an empty-chest attempt already did.
2. **The closing fill**, always made: runs of the feeder by its best program until the chest holds, of
   every item of the measured list other than C's own items, the count the list asks, at most
   `MAX_STOCK_RUNS` runs; it makes no run where the chest already holds them. Then the attempt ends.

The attempt gives the shape of a one-map attempt, `{ runs, complete, chest, chestPieces, mapId }`, with
`runs` counting every run of C and of its feeder, `complete` true where the chest holds the whole
measured list, `mapId` being C, plus the feeder's map identifier, so the sentence under the comparison
table can name both maps.

What the end state gives, so the attempt is judged as a player's chest would stand: the last run of C
in phase 1 may die with the fill it took, but phase 2 puts back what the feeder gives of the rest of the
list. A list whose every item is an own item of C or an item the feeder brings out (the club programs of
this task: stone, sticks, berries) ends complete wherever C solved runs enough to bring its own items;
a list that also holds an item no run brings out ends incomplete, holding C's own items and what the
feeder brought, and wins over the nearest chain attempt only where it holds more pieces of the list.
Where no run of C solves within its bound, the attempt holds no own item and the nearest chain attempt,
standing first, keeps its place on a tie.

Why it brings the stone: Zbocze's feeder supplies the 8 sticks and 7 berries its best program takes
before each run, so its runs are measured as in its own check (4.2 % of seeds solved there, with the
practice of Zbocze's own character; the wall's character has at least that practice, its chain holding
Zbocze's chain), and a solved run puts the stone of its backpack into the chest; the closing fill puts
back the sticks and berries the club program takes.

Where it acts today: the check of a game map keeps its chain, and no chain of a map in the game holds
Zbocze, the only map that lays stone; every other item a program takes (stick, berry) a chain map
already completes in one map, and a bandage no map lays, so it triggers no fed attempt. So the expected
effect on the check of the maps in the game is none; the full measurement of every map that *To do* 5
asks shows it either way.

Ways rejected:

- *Today's one-map stock from an empty chest* — no stone reaches the row with the club (D-468's
  accepted cost); fails *To do* 9.
- *The candidate's runs starting once from the stock its own measurement brought* — built, measured and
  reverted in task 9: the first run takes it all and dies, and the chain map still wins.
- *The candidate's measured stock given anew before each of its runs* — cheapest, likely brings stone,
  but the sticks and berries reach the chest with no run that gathered them: the "chest given, not
  gathered" D-468 rejects, and the reported run count would hide the work. Cost if chosen instead: a
  measured advantage of the thing that rests on supplies nobody gathered.
- *Item-wise composition from several one-map attempts, each from an empty chest* — the Zbocze attempt
  still brings no stone, so nothing changes for the club.
- *Feeding every candidate always* (no step 1) — moves the stock, and possibly the shares, of maps in
  the game whose list one map already completes, and adds runs to every measurement for no gain.
- *A separate stock function for the comparison alone* — D-468's "by the same function as the check"
  would change, and two stock functions drift apart; with step 1 first, sharing costs the check nothing.
- *A fed attempt that ends right after its last run of C* (no closing fill) — that run takes the fill
  and dies in most cases (4.2 % solved on Zbocze), so the chest holds stone and few sticks or berries
  and loses to a chain attempt that holds them: for `stone 2, stick 8, berry 5`, 2 pieces against 13.
- *A fill target widened to the measured program's needs of the feeder's items* — it gives the same end
  where the list is within the feeder's reach, but makes every run of C take more than C's own program
  asks, so C's runs are no longer measured as in its own check.

Cost if this decision is wrong: the instrument gains one more rule of stock; undoing it is taking the
fed step out of the stock function and its tests, with the comparison falling back to D-468's accepted
cost. Its weak point: a fed attempt is one level deep, so a candidate whose feeder itself needs a fed
supply runs as today's empty-chest attempt; no wall of this task needs more.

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

`.runs/task-cycles/mapy-maga/task.md:36-45` To do, items 5–7:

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

## Foundation entries to read, each whole, with their current ranges

- D-468: `foundations/decisions.md:13012-13028`
- D-428: `foundations/decisions.md:12980-12996`
- D-468, as the foundation step wrote it: `foundations/decisions.md:13012-13028`
- D-477, as the foundation step wrote it: `foundations/decisions.md:13029-13045`

## Guidelines, code and tests to read

- `tests/agent_workflow/test_loop2_balance_skill.py`

Slice 12 (commit 9cf34868) named the flag `--holder-programs` (parameter `holderProgramIds`); slice 11 (f2e4590d) built the fed stock. The figures for „Timing” in your *Goal* come from `reports/executor-11-report.md`, its walk table.

## Your files

- Do not read `.runs/task-cycles/mapy-maga/cycle.md` or other files of the record directory, other than those this handoff names.
- Your directory for working copies: `.runs/executor-13/`.
- Report: `.runs/task-cycles/mapy-maga/reports/executor-13-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as your method gives it, with each check's command and exit code, your own-work check, the sections **Unread material** and **Searches not found or unclear** (`none` where nothing) and your line on working copies. Return your status, your commits, a one-line check result and the report's path.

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
