# Handoff — the executor of slice 7 of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`, `returned`).

## What you make and where
- You make **slice 7** of the plan, a slice of a planned change: variant of `make-change` "a slice, or the retry of a slice". Method: `.the-way/task-cycle/change/SKILL.md` (read it whole) and, for a slice, `.the-way/task-cycle/change/slice.md` (whole). Read `.the-way/task-cycle/change/ui_check.md` before you finish a change that alters what a screen shows, and `.the-way/task-cycle/change/walkthrough.md` before you finish a change that alters behaviour a user sees in the running product (SKILL.md section 3 says when).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of this slice: `f01ba35e1ea51e6ad0eb526fdc28ad1f292ca893`** (the head of the branch now; your commits stand on it). Pinned the-way: the worktree's `.the-way` (`45802dc2`).
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own (`feat: :sparkles: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`). Commit before you return; return no uncommitted work. Do the work yourself; dispatch no subagent.
- Your report: `.runs/task-cycles/czary-maga/reports/executor-7-report.md` (its name begins with the role so that the harness does not refuse the write; the file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; if the harness refuses all the same, return the report whole as your answer). Return to the orchestrator the status, the commits, a one-line check result naming what failed or did not run, and the report's path.
- Your directory for working copies: `.runs/executor-7/` of the worktree.
- `cycle.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read unless this handoff names them.
- **Never run the product's full gate**: not `npm test`, not `npm test -- ...` on many files, not `python -B scripts/test.py` with no file. Your checks are the focused ones of your slice's *Checks* (they run one test file: `npm run build`, then `node scripts/test-node-file.mjs <file>`, or `python -B scripts/test.py <file>`). The worktree has no `node_modules` of its own: link or install as the product's rules give (`AGENTS.md`, `guidelines/coding.md`), in your own directory or in the worktree where a check needs it and git ignores it.
- A command that may run longer than four minutes runs in the background; one not ended 30 minutes after it started is stopped and reported as unfinished.

## The answers of step 4 of the cycle
- Trust boundary: **yes** (`src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`). Slices that touch those files are reviewed by an agent of their own; check crafted input at the boundary where your slice touches it.
- Irreversible operation: no.
- A reviewed spec exists: `.runs/task-cycles/czary-maga/spec.md`; the foundation entries of the plan are written (commits `58718f34`, `50511556`, `b00bdf42`, before slice 1); the decisions you read are the ones now in the log.
- The tests of earlier slices the plan says it leaves failing stand in the *Goal* of the slice that makes them pass; you decide by a measure on your slice's base (`slice.md`) whether a failing test is your slice's fault.

## Working copies (word for word from the process)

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

## Your section of the plan (word for word from `.runs/task-cycles/czary-maga/plan.md`)

### Slice 7 — the spells as actions of a program

- **Goal:** (Slice 1 already holds the six kinds in the union `Action` of `types.ts` and one case of `worldRefusal` in `program.ts` — a reach the build forced, recorded by the orchestrator: this slice adds what remains and does not add them again.) A program can hold the six spells. `src/browser/sim/types.ts` gains them as kinds of action — „Otul”, „Iskra”, „Podmuch” and „Zawierucha” naming nothing, „Wyczuj — {rzecz}” naming a resource as „Zbierz” does, „Odnów — {rzecz}” naming an item — and the three of combat among the verbs of combat; the program check of `src/browser/sim/programs.ts` takes them on its closed list, „Wyczuj” with a thing that lies on maps alone (row 12, D-289) and „Odnów” with the targets of the mark of repair; `src/browser/sim/saved-game.ts` takes the three among the verbs of a turn of combat, with no rise of the version (no document of version 15 exists outside the branch), and the new test holds a record of a turn of each loading and one of „Zawierucha” refused where the character lacks its branch; the repertoire of `src/browser/sim/understanding.ts` counts the resource of „Wyczuj” as it counts that of „Zbierz”; `src/browser/sim/run.ts` starts an ordinary spell for the minutes of its data; and `src/browser/sim/program.ts` gives the price of a spell in nature energy with the ranks of „Tańsza otulina” of the character of the map run (−5 a rank of „Otul”), wherever a price is read — the feasibility, the refusal and the price the rule panel shows during a map run (D-363) — and the refusals of rows 4 and 14 in D-310's order, the world's before the energy: „Wyczuj — {rzecz}” with no unrevealed tile within its radius — 2 steps of `hexDistance`, one more a rank of „Dalsze wyczucie”, the character's tile included (Q7) — reads „wokół wszystko odkryte”; „Odnów — {rzecz}” with no piece of an item marked for repair in the main hand, or with one not worn, „nic do naprawy”; a spell short of energy „brak energii natury: {ma} z {trzeba}”; the three of combat outside combat „tylko w walce”, as the other actions of combat. „Otul”'s „otulina trwa” is slice 8's. An ordinary spell that ends still changes nothing and pays nothing (slices 8 and 9 give the effects), and the program check refuses no spell.
- **Change:** `src/browser/sim/types.ts` · `src/browser/sim/programs.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/understanding.ts` · `src/browser/sim/run.ts` · `src/browser/sim/program.ts` · `tests/sim/spells-actions.test.mjs` · `tests/sim/saved-game-spells.test.mjs`
- **Read:** `.runs/task-cycles/czary-maga/task.md:29-29` To do · `.runs/task-cycles/czary-maga/task.md:33-34` To do · `.runs/task-cycles/czary-maga/task.md:128-132` Questions to settle · `.runs/task-cycles/czary-maga/task.md:235-235` Settlements to record · `.runs/task-cycles/czary-maga/task.md:242-245` Settlements to record · `foundations/decisions.md:8240-8348` D-23 · D-25 · D-26 · `foundations/decisions.md:7356-7390` D-177 · `foundations/decisions.md:8539-8559` D-380 · `foundations/decisions.md:10141-10192` D-289 · `foundations/decisions.md:10473-10508` D-310 · `foundations/decisions.md:10536-10552` D-363 · `foundations/invariants.md:364-374` program-closed-lists · `foundations/invariants.md:248-263` program-rule-pick · `foundations/part_map.md:34-65` simulation · the plan's Foundation entries D-177, D-25, D-289, D-145, D-380, D-144 · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md`
- **Model:** same — it reaches the program check, the load's verbs of combat, the refusals, the prices, the minutes and the repertoire, six modules every later slice relies on
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm run build`, then `node scripts/test-node-file.mjs tests/sim/spells-actions.test.mjs` written first and failing (each spell accepted by the check and „Wyczuj — Opatrunek” refused; „Wyczuj — Mech” refused with „wokół wszystko odkryte” where every tile within 2 steps is revealed and carried out where only the character's own tile is not, a rank of „Dalsze wyczucie” reaching 3 steps; „Odnów — Tłuk” with an empty hand, a stick in the hand or a club not worn reading „nic do naprawy”; 24 energy at „Otul” reading „brak energii natury: 24 z 25”, a rank of „Tańsza otulina” making 20 enough and the price in the map run 20; a world reason standing before the energy; the three of combat reading „tylko w walce” outside combat) · `node scripts/test-node-file.mjs tests/sim/saved-game-spells.test.mjs` · `node scripts/test-node-file.mjs tests/sim/program.test.mjs` · `node scripts/test-node-file.mjs tests/sim/conditions.test.mjs` · `node scripts/test-node-file.mjs tests/sim/rule-signs.test.mjs` · `node scripts/test-node-file.mjs tests/sim/repertoire.test.mjs` · `node scripts/test-node-file.mjs tests/sim/saved-game.test.mjs` · `python -B scripts/test.py tests/invariants/test_program_closed_lists.py` · `python -B scripts/test.py tests/quality/test_function_and_file_size.py` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 6

Rows of the task's *Settlements to record* that the section above names:
- row 4 — Każdy czar maga kosztuje energię natury z danych gry, która odchodzi, gdy czar się dokona; przy energii mniejszej niż cena program pomija regułę z czarem i bierze następną, reguła zostaje w programie, a jej powód brzmi „brak energii natury: {ma} z {trzeba}”. — D-177
- row 12 — Celem „Wyczuj” jest tylko rzecz, która leży na mapach, tak jak celem „Idź”, „Zbierz”, „Obchód” i „Tu leży mniej niż”. — D-289
- row 14 — Powody odmowy nowych czarów: „Otul”, póki trwa Otulina — „otulina trwa”; „Wyczuj — {rzecz}” bez nieodsłoniętego kafelka w promieniu — „wokół wszystko odkryte”; „Odnów — {rzecz}” bez przedmiotu do naprawy w ręce głównej albo z niezużytym — „nic do naprawy”. — D-380


## The passages of the task, the spec and the plan your *Read* names (word for word; the file and its lines are the address)

### `.runs/task-cycles/czary-maga/task.md:29-29` To do

```text
2. Ceny w energii natury i czasy (pytanie Q2, punkt 1): „Otul” 25, 5 minut gry; „Iskra” 10, tura walki; „Podmuch” 20, tura walki; „Zawierucha” 30, tura walki; „Wyczuj — {rzecz}” 10, 5 minut gry; „Odnów — {rzecz}” 15, 10 minut gry — w danych gry. Energię i odmowę z jej braku daje wiersz 4 *Settlements to record*: energia odchodzi, gdy czar się dokona, a czar przerwany napaścią nie zabiera nic, jak przy Płomyku (D-63, D-175), przy energii mniejszej niż cena program pomija regułę z czarem i bierze następną, a reguła zostaje w programie, jak D-177 mówi dziś o Płomyku; powód reguły brzmi „brak energii natury: {ma} z {trzeba}” (D-380, D-310). Nowe powody „otulina trwa”, „wokół wszystko odkryte” i „nic do naprawy” stoją w kolejności powodów D-310 razem z powodami świata i plecaka — jak „zdrowie pełne” przed „brakuje …” (D-380, uzasadnienie) — więc przed brakiem energii natury, a „gałąź niewykupiona” po nich; reguła pokazuje jeden powód naraz.
```

### `.runs/task-cycles/czary-maga/task.md:33-34` To do

```text
6. „Wyczuj — {rzecz}” (pytanie Q2, punkt 6): celem jest rzecz, która leży na mapach, jak przy „Idź” i „Zbierz” (D-289); czar odsłania najbliższy nieodsłonięty kafelek w promieniu 2 kroków, na którym ta rzecz leży, z odkryciami jak po eksploracji (D-25, D-121); wykonuje się, gdy w promieniu jest jakikolwiek nieodsłonięty kafelek, a inaczej ma powód „wokół wszystko odkryte”; czar, który nic nie znalazł, zabiera energię i nie daje wprawy. Promień liczy się w krokach siatki sześciokątnej (`hexDistance` w `src/browser/sim/hex.ts`) i obejmuje także pole, na którym postać stoi — przy skutku i przy tym, czy czar się wykonuje — jak w starej grze (pytanie Q7): mag na nieodsłoniętym polu, na którym leży szukana rzecz, odsłania je czarem. Spośród pól równie bliskich czar odsłania to, które stoi wcześniej na liście pól mapy, jak `nearestTile` w `src/browser/sim/hex.ts` („Ties go to the earlier tile in the list”), bez losowania; z „Szerszym wyczuciem” odsłania tyle najbliższych pól z szukaną rzeczą, ile daje gałąź, a mniej, gdy mniej ich jest w promieniu.
7. „Odnów — {rzecz}” (pytania Q2, punkt 7, Q5 i Q3): celami są tylko przedmioty, którym dane gry dają ten sam znak naprawy co celom naprawy sznurem z zadania 9 — dziś sam tłuk, patyk nie. Czar działa poza walką (D-140), naprawia egzemplarz, który trzyma ręka główna (D-451; zadanie 10 robi ze zużycia tłuka liczbę egzemplarza), i cofa 4 ciosy jego zużycia; nie wykonuje się, gdy w ręce głównej nie ma przedmiotu do naprawy albo nie jest on zużyty, z powodem „nic do naprawy”, więc inaczej niż naprawa sznurem nie czeka na 10 straconych ciosów.
```

### `.runs/task-cycles/czary-maga/task.md:128-132` Questions to settle

```text
- Q7. Czy „Wyczuj — {rzecz}” liczy w swoim promieniu także pole, na którym postać stoi — przy tym, co odsłania, i przy tym, czy się wykonuje?
  - Answer: a — pole pod magiem się liczy, jak w starej grze, i przy tym, co czar odsłania, i przy tym, czy się wykonuje: mag, który stoi na nieodkrytym polu z mchem i rzuca „Wyczuj — mech”, odkrywa to pole w 5 minut za 10 energii natury, a „Eksploruj” robi to samo w 20 minut bez energii. Koszt podany przy drodze: nic ponad zadanie; cofnięcie tanie — jeden warunek w kodzie i zdanie wpisu. Słaby punkt podany przy drodze: mag z energią odkrywa pole pod sobą cztery razy szybciej niż „Eksploruj”, gdy leży na nim szukana rzecz, więc czar bywa tańszą eksploracją. Materiał: ustawienie Q2, punkt 6 („w promieniu 2 kroków”, bez słowa o polu postaci); stara gra, `a path on the author's disk`, gałąź `feat/archetypes`, `src/sim/terrain.ts`, `tilesWithin`: „Kafelki w promieniu `steps` kroków od `from`, łącznie z nim samym”; wcześniejsze sformułowanie tego dokumentu „odsłania kafelek, na którym postać nie stoi” było refinera, nie Mariusza.
  - Not chosen:
    - b) pole pod magiem się nie liczy ani przy tym, co czar odkrywa, ani przy tym, czy się wykonuje; mag na jedynym nieodkrytym polu w promieniu dostaje „wokół wszystko odkryte” — jeden warunek przy odmowie i przy skutku, odejście od starej gry; tę drogę wskazywała niezależna krytyka.
  - Source: human — Mariusz, przez doradcę dnia w jego imieniu, 2026-11-29, drugi pakiet rundy, pozycja 10 = pytanie Q7 rozmowy `.runs/project-refinement/czary-maga.md` repozytorium loop2 (tura 30): „10 a (jak w starej grze)”; brzmienie pokazane: `.runs/project-refinement/kamien-i-tluk.md`, tura 27, pozycja 10.
```

### `.runs/task-cycles/czary-maga/task.md:235-235` Settlements to record

```text
| 4 | Każdy czar maga kosztuje energię natury z danych gry, która odchodzi, gdy czar się dokona; przy energii mniejszej niż cena program pomija regułę z czarem i bierze następną, reguła zostaje w programie, a jej powód brzmi „brak energii natury: {ma} z {trzeba}”. | sentence of D-177 | Mariusz, przez doradcę dnia w jego imieniu, 2026-11-29, drugi pakiet rundy, pozycja 11 (wiersz 4 tej tabeli): „11 a” — jak przy Płomyku: energia odchodzi, gdy czar się dokona, a czar przerwany napaścią nie zabiera nic; przyjmuje wiersz; koszt podany przy drodze: nic ponad zadanie, jedno zdanie wpisu, cofnięcie tanie; słaby punkt: czar przerwany napaścią nic nie kosztuje, więc napaść w trakcie Otul daje darmową drugą próbę — tak samo jak dziś przy Płomyku. Not chosen: b) energia odchodzi na początku czaru, a czar przerwany napaścią ją traci, reszta wiersza bez zmiany — gracz uczy się dwóch zasad, Płomyk płaci na końcu, pozostałe czary na początku; D-63 odrzuciło tę drogę dla Płomyka: „the energy taken when the lighting starts — in loop the energy is taken in the moment the spell has taken place, not at its start”. Materiał pokazany: reszta wiersza już wiąże przy każdym czarze — D-175 („Each spell costs the mage nature energy”), D-23 („the first program rule whose condition holds and whose action of the character can be carried out then”), D-310 (kolejność powodów) i D-380 (kształt „brak energii natury: {ma} z {trzeba}”), a otwarta była tylko chwila zapłaty czaru, który trwa kilka minut; D-63: „The sticks and the nature energy leave together when the lighting finishes, and a lighting an attack interrupts takes neither.”; brzmienie pokazane: `.runs/project-refinement/kamien-i-tluk.md` repozytorium loop2, tura 27, pozycja 11; punkt 2 *To do* | czy energia odchodzi na początku, czy na końcu czaru i czy czar bez energii zaczyna się i przepada | accepted — wybór Mariusza |
```

### `.runs/task-cycles/czary-maga/task.md:242-245` Settlements to record

```text
| 11 | „Wyczuj — {rzecz}” odsłania najbliższy nieodsłonięty kafelek w promieniu 2 kroków, na którym ta rzecz leży, z odkryciami jak po eksploracji, a promień obejmuje też pole, na którym postać stoi; wykonuje się, gdy w promieniu jest jakikolwiek nieodsłonięty kafelek, a czar, który nic nie znalazł, zabiera energię i nie daje wprawy. | sentence of D-25 | Pytanie Q2, punkty 6 i 8 (Not chosen tam), i pytanie Q7 („10 a (jak w starej grze)”; Not chosen: b) — wybór Mariusza | czy czar odsłania też kafelek bez szukanej rzeczy, czy przepada bez energii, czy daje wprawę i czy sięga pola pod postacią | accepted — wybór Mariusza |
| 12 | Celem „Wyczuj” jest tylko rzecz, która leży na mapach, tak jak celem „Idź”, „Zbierz”, „Obchód” i „Tu leży mniej niż”. | sentence of D-289 | Pytanie Q2, punkt 6 (Not chosen tam) — wybór Mariusza | czy w wyborze celu Wyczuj stoi też opatrunek albo tłuk | accepted — wybór Mariusza |
| 13 | Czar „Odnów — {rzecz}” działa poza walką na egzemplarz w ręce głównej, którego rodzaj dane gry każą naprawiać — ten sam znak co cele naprawy sznurem, dziś sam tłuk, patyk nie — i cofa 4 ciosy jego zużycia; nie wykonuje się, gdy w ręce głównej nie ma takiego przedmiotu albo nie jest on zużyty. | sentence of D-145 | Pytanie Q2, punkt 7 (Not chosen: każdy przedmiot, który się zużywa, patyk też; inne liczby), pytanie Q5 (Not chosen: a, c) i pytanie Q3 (Not chosen: b, c) — wybór Mariusza | czy czar naprawia patyk, egzemplarz z plecaka czy z ręki i czy czeka na próg zużycia jak naprawa sznurem | accepted — wybór Mariusza |
| 14 | Powody odmowy nowych czarów: „Otul”, póki trwa Otulina — „otulina trwa”; „Wyczuj — {rzecz}” bez nieodsłoniętego kafelka w promieniu — „wokół wszystko odkryte”; „Odnów — {rzecz}” bez przedmiotu do naprawy w ręce głównej albo z niezużytym — „nic do naprawy”. | sentence of D-380 | Pytanie Q2, punkty 2, 6 i 7 (Not chosen tam) — wybór Mariusza | jakimi słowami reguła z czarem mówi, czemu nie rusza | accepted — wybór Mariusza |
```

## The foundation entries your *Read* names — each whole, from its heading to the next heading, at the ranges as they stand now

Decisions (`foundations/decisions.md`):

- D-23 — `foundations/decisions.md:8323-8374`
- D-25 — `foundations/decisions.md:8375-8412`
- D-26 — `foundations/decisions.md:8413-8443`
- D-177 — `foundations/decisions.md:7417-7459`
- D-380 — `foundations/decisions.md:8634-8656`
- D-289 — `foundations/decisions.md:10238-10293`
- D-310 — `foundations/decisions.md:10579-10614`
- D-363 — `foundations/decisions.md:10642-10658`
- D-145 — `foundations/decisions.md:7193-7243`
- D-144 — `foundations/decisions.md:7147-7192`

Invariants (`foundations/invariants.md`):

- `program-closed-lists` — `foundations/invariants.md:364-374`
- `program-rule-pick` — `foundations/invariants.md:248-263`

Other ranges:

- `foundations/part_map.md:34-65` simulation

Also named by your *Read* (entries the foundation step wrote, or notes):

- the plan's Foundation entries D-177, D-25, D-289, D-145, D-380, D-144

## The guideline files — each whole

- `guidelines/coding.md`
- `guidelines/coding-simulation-module.md`
- `guidelines/coding-saved-game.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`

## Files and ranges of code or tests your *Read* names



## Every file you change — read it whole before you change it

- `src/browser/sim/types.ts`
- `src/browser/sim/programs.ts`
- `src/browser/sim/saved-game.ts`
- `src/browser/sim/understanding.ts`
- `src/browser/sim/run.ts`
- `src/browser/sim/program.ts`
- `tests/sim/spells-actions.test.mjs`
- `tests/sim/saved-game-spells.test.mjs`

## From the orchestrator

- The worktree's root holds `node_modules`, a directory junction to the main checkout's `node_modules` (git ignores it); never remove it recursively (`rmdir node_modules` removes the junction alone).
- Slices 1 and 2 are made (data of the six spells, icons and credits); read the current files, not the plan's older picture of them. Where your slice's section names something an earlier slice already made, adapt to the code and report it in one line (`slice.md`).
- Slice 1 (commits `ca409430`..`32ea4a97`) put the bases of the spells in the data (D-18): fields `spell` on the actions of `src/browser/sim/data/actions.ts` and `lastingWrap.blows` on a branch effect in `src/browser/sim/data/skills.ts` — read them there, never write the number again in code. It also added the six kinds to the union `Action` in `types.ts` and one case of `worldRefusal` in `program.ts` (a reach the build forced; slice 7 adds what remains). Read these files as they stand.
- Slice 5's executor reports that the load of the saved game does not yet accept „Iskra”, „Podmuch” or „Zawierucha” as a turn of the character (the verbs of combat of a record of a turn): the plan gives that to this slice (the load's verbs of combat). Slice 5's form of the state (see its report `reports/executor-5-report.md`, the section on the form it chose; read it): Otulina on the map run and on the result of an encounter as none, whole minutes left, or blows left with „Druga skóra” (each count starts at 1; slice 8 sets the map run's Otulina back to none, never to 0); the flight as a result of its own (`characterFled`); a turn lost to „Zawierucha” as the creature's part of an exchange (`lost`). The raise of the version to 15 stands since slice 5: no second raise in this slice (the plan's *Choices*).
- Every test file you create under `tests/sim/` goes into the list `tap.testFiles` of `stryker.config.json` too (the review of slice 5 found three missing; the fix is in `c0ecb393`); the check is `python -B scripts/test.py tests/quality/test_mutation_test_selection.py`. Add it to your checks. This is a reach beyond your slice's *Change* that the orchestrator allows: `stryker.config.json`.


## What you return

The report as `.the-way/task-cycle/change/SKILL.md` section 6 gives: status, files changed with line counts, each check as its command and exit code (the failing run of each test written first included, and for each test that fails the result on the slice's base), the own-work check (the requirement of your slice you judge weakest read against the passages above, the check you made, what it showed), the walk of `walkthrough.md` or the sentence that your slice alters no behaviour a user sees, each reach beyond this handoff, each working copy and its removal, **Unread material:** (each file, entry or passage this handoff names that you did not read whole or read in part, with what you read, or `none`), **Searches not found or unclear:** (each, or `none`), every choice with the way rejected and its cost if wrong, problems as observed.
