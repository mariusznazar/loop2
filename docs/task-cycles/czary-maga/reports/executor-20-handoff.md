# Handoff — the executor of slice 20 of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`, `returned`).

## What you make and where
- You make **slice 20** of the plan, a slice of a planned change: variant of `make-change` "a slice, or the retry of a slice". Method: `.the-way/task-cycle/change/SKILL.md` (read it whole) and, for a slice, `.the-way/task-cycle/change/slice.md` (whole). Read `.the-way/task-cycle/change/ui_check.md` before you finish a change that alters what a screen shows, and `.the-way/task-cycle/change/walkthrough.md` before you finish a change that alters behaviour a user sees in the running product (SKILL.md section 3 says when).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of this slice: `59f1e1dac80c0cb2d1f29fef3d29f28b3e3f80c0`** (the head of the branch now; your commits stand on it). Pinned the-way: the worktree's `.the-way` (`45802dc2`).
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own (`feat: :sparkles: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`). Commit before you return; return no uncommitted work. Do the work yourself; dispatch no subagent.
- Your report: `.runs/task-cycles/czary-maga/reports/executor-20-report.md` (its name begins with the role so that the harness does not refuse the write; the file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; if the harness refuses all the same, return the report whole as your answer). Return to the orchestrator the status, the commits, a one-line check result naming what failed or did not run, and the report's path.
- Your directory for working copies: `.runs/executor-20/` of the worktree.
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

### Slice 20 — every map measured with the spells

- **Goal:** First, the slice searches the game for the tutorial hints of task 22 (`rg -n -i "podpowied|samoucz" src/browser`, and the sentence „Grzeje ją na przykład ogień”): at the plan's base they stand nowhere, so *To do* 16 drops and the report says so; where they stand, the slice changes none and returns each hint whose fact the spells make untrue or not the whole truth, with the smallest change of its sentence, for the orchestrator. Then, in a worktree of the task's base commit in this slice's directory for working copies (its `.the-way` populated and its dependencies installed) and in this slice's tree, it runs one measurement of the mode `progression` over every map of the game, as `.claude/skills/loop2-balance/SKILL.md` gives it, and writes both tables, holding no content of any program, to `.runs/task-cycles/czary-maga/reports/progression.md` (*To do* 14). Each map must stay harder than the map that opens it and solvable (D-448, D-438, D-449). Where one does not, the slice changes first the numbers of the new spells — price, damage, warmth — in their data, and the tests of slice 1 and later that hold them, then the numbers of that map no decision holds (the rungs, the pack, the ravine) by the smallest change, saying which and why and naming each foundation entry whose number it changed (D-58's warmth, D-144's damage, D-379's thresholds and branches), which the orchestrator has rewritten; where that is not enough — because Skraj lasu, Las or Las — głębiej loses, or no free number helps — it changes nothing more and returns the tables with the question for the human. It names any seed of Las — matecznik the best program solves (D-438) and removes nothing.
- **Change:** `src/browser/sim/data/actions.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/data/maps.ts` · `tests/sim/spells-data.test.mjs`
- **Read:** `.runs/task-cycles/czary-maga/task.md:41-41` To do · `.runs/task-cycles/czary-maga/task.md:43-43` To do · `.runs/task-cycles/czary-maga/task.md:107-121` Questions to settle · `.runs/task-cycles/czary-maga/task.md:153-156` Context · `foundations/decisions.md:6227-6277` D-438 · D-448 · D-449 · `foundations/decisions.md:6146-6195` D-388 · D-398 · `foundations/decisions.md:12776-12835` D-427 · D-428 · D-429 · D-468 · `foundations/invariants.md:1358-1367` first-map-balance · `foundations/part_map.md:128-139` balance-tools · the plan's Foundation entries D-58, D-144, D-379 · `.claude/skills/loop2-balance/SKILL.md` · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md`
- **Model:** same — it judges the tables of every map against D-448 and D-438 and applies the task's stop rules to the game's data
- **Risk:** none
- **Checks:** `rg -n -i "podpowied|samoucz" src/browser` · `npm run --silent balance -- progression --out .runs/task-cycles/czary-maga/reports/progression-after.md` · the same command in the base worktree with its own `--out` under this slice's directory for working copies · `npm run build`, then `node scripts/test-node-file.mjs tests/sim/first-map-balance.test.mjs` · `node scripts/test-node-file.mjs tests/sim/new-account-first-pass.test.mjs` · `node scripts/test-node-file.mjs tests/sim/spells-data.test.mjs`
- **Depends on:** Slice 19

Rows of the task's *Settlements to record* that the section above names:


## The passages of the task, the spec and the plan your *Read* names (word for word; the file and its lines are the address)

### `.runs/task-cycles/czary-maga/task.md:41-41` To do

```text
14. Po zmianie cykl mierzy trybem `progression` przyrządu balansu wszystkie mapy gry, nowymi programami też, i pokazuje tabele bez treści programów w opisie prośby o scalenie (pytanie wspólne „Mapy w grze”). Każda mapa w grze ma zostać trudniejsza od mapy, która ją otwiera, i dawać się rozwiązać (D-448, D-438, D-449). Gdy któraś straci kolejność albo rozwiązywalność, cykl zmienia najpierw liczby nowych czarów — cenę, obrażenia, ciepło — potem liczby tej mapy, których nie trzyma żadna decyzja (stopnie, wataha, jar), najmniejszą zmianą, i mówi o tym w opisie; gdy i to nie wystarcza — bo traci Skraj lasu, Las albo Las — głębiej, których liczby trzymają D-398, D-388 i niezmiennik `first-map-balance`, albo żadna zmiana wolnych liczb nie pomaga — zatrzymuje się w zablokowanej prośbie o scalenie i pyta Mariusza. Gdy najlepszy program rozwiąże choć jedno ziarno Lasu — matecznika, cykl mówi to Mariuszowi, zamiast sam usuwać wyjątek tej mapy z D-438. Gdy cykl zmieni liczbę, którą podaje wpis fundamentu — ciepło Otuliny w D-58, obrażenia Iskry w D-144, progi i gałęzie w D-379 (wiersze 5, 7 i 1 *Settlements to record*) — zmienia tym samym ten wpis, żeby nie podawał liczby, której dane już nie mają (D-379: „tuning the numbers later is a change of this decision as well as of data and tests”; D-82). Poza tym liczby czarów są wstępne i cykl ich nie stroi (pytanie Q2, punkt 12), a porównanie z rzeczą, o którą pyta ściana, i bez niej nie jest wymaganiem gry (pytanie wspólne „Ściana poprawia wynik”).
```

### `.runs/task-cycles/czary-maga/task.md:43-43` To do

```text
16. Gdy w chwili cyklu podpowiedzi samouczka z zadania 22 stoją już w danych gry, cykl poprawia każdą, której fakt przestaje być prawdą albo całą prawdą przez nowe czary, najmniejszą zmianą zdania, w formie, którą zadanie 22 nadało podpowiedziom, i pokazuje w opisie prośby o scalenie stare i nowe brzmienie. Gdy podpowiedzi jeszcze nie stoją w grze, punkt odpada: zadanie 22 pisze je wtedy na grę z czarami.
```

### `.runs/task-cycles/czary-maga/task.md:107-121` Questions to settle

```text
- Pytanie wspólne „Mapy w grze” (kanoniczne: pytanie Q7 rozmowy `.runs/project-refinement/kamien-i-tluk.md` repozytorium loop2, z pytaniem Q6 rozmowy `katalog-przedmiotow.md` i częścią dawnego pytania Q6 tej rozmowy; dla zadań 9, 10, 11 i 12): Co robi cykl zadania, gdy jego zmiana sprawi, że mapa, która już jest w grze, przestanie dawać się rozwiązać albo być trudniejsza od mapy, która ją otwiera?
  - Answer: Droga a dla wszystkich czterech zadań, słowami Mariusza „jak przy stopniach w zadaniu 4: najpierw nowe liczby zadania, potem wolne liczby mapy, na końcu zablokowana prośba”, czytana o samej kolejności i rozwiązywalności, bo przy D-449 bez zmian porównanie z rzeczą i bez niej nie jest trwałym wymaganiem gry (pytanie wspólne „Ściana poprawia wynik”). Cykl mierzy po zmianie trybem `progression` wszystkie mapy gry i pokazuje tabele bez treści programów w opisie prośby o scalenie. Gdy któraś mapa straci kolejność albo rozwiązywalność, cykl zmienia najpierw nowe liczby swojego zadania — zadanie 12 liczby nowych czarów — a gdy to nie wystarcza, liczby tej mapy, których nie trzyma żadna decyzja (stopnie, wataha, jar), najmniejszą zmianą, i mówi o tym w opisie. Gdy i to nie wystarcza — bo mapa, która traci, to Skraj lasu, Las albo Las — głębiej, których liczb trzymanych przez decyzje nie wolno ruszyć, albo żadna zmiana wolnych liczb nie pomaga — cykl zatrzymuje się w zablokowanej prośbie o scalenie i pyta. Gdy najlepszy program rozwiąże choć jedno ziarno Lasu — matecznika, cykl mówi to Mariuszowi, zamiast sam usuwać wyjątek tej mapy z D-438. Dla zadania 12 pakiet podał: Otul grzeje ciało, gdziekolwiek postać stoi, więc może ułatwić także Skraj lasu, którego liczb nie wolno ruszyć — tam droga kończy się zablokowaną prośbą; program z Iskrą może zostać na jarze najlepszym programem bez tłuka. Słaby punkt podany przy drodze: cykl sam wybiera, którą liczbę ruszyć — gracz dostaje stopnie, watahę albo jar z innymi liczbami, niż przyjęło zadanie, które je wniosło, a Mariusz widzi to dopiero w opisie prośby. Część z dokumentów: D-448, drugi akapit, i D-449, jak pod pytaniem Q6; D-438, pierwszy akapit, i jego *Verification*: „a map other than Las — matecznik that no reference program solves”; D-388 i D-398: „These numbers are requirements of the game, held in its data (D-18), that tests of the simulation may expect.”
  - Not chosen:
    - b) jak a, ale cykl zmienia tylko nowe liczby swojego zadania, a map nie rusza; gdy to nie wystarcza, zatrzymuje się w zablokowanej prośbie i pyta — możliwa dodatkowa runda pytań w cyklu; dla zadania 12 polecał ją jego refiner: „nowe czary są jedyną zmianą tego zadania, więc to ich wstępne liczby są właściwym miejscem poprawki, a mapy, które przyjęły wcześniejsze zadania, zostają, jak są”.
    - c) cykl nie mierzy map, które już są w grze; pilnują ich tylko testy, które dziś stoją — koszt najmniejszy; czego brakuje celowi: nic nie pokaże, że któraś mapa przestała spełniać D-448 i D-438.
    - d) tylko dla zadania 9: patyk się nie zużywa — zmiana zatwierdzonej definicji; zadania 12 nie dotyczyła.
  - Source: human — Mariusz, przez doradcę dnia w jego imieniu, 2026-11-29, pakiet rundy, część 3, pozycja 26 = pytanie Q7 rozmowy `.runs/project-refinement/kamien-i-tluk.md` repozytorium loop2 (tura 18 tej rozmowy): „26 a dla wszystkich czterech zadań (jak przy stopniach w zadaniu 4: najpierw nowe liczby zadania, potem wolne liczby mapy, na końcu zablokowana prośba)”; zapis prowadzącego projekt po części 1 (tura 16 tej rozmowy): przy D-449 bez zmian część pytania o porównanie na ścianach odpada; brzmienie pokazane: `kamien-i-tluk.md`, tura 16, pozycja 26; `foundations/decisions.md` przy 71cb1f1c: D-448, D-438, D-449, D-388, D-398; precedens zadania 4: `_zadania/mechanizm_drabiny_loop2.md`, *To do* 5.
- Pytanie wspólne „Ściana poprawia wynik” (kanoniczne: pytanie Q6 rozmowy `.runs/project-refinement/mapy-maga.md` repozytorium loop2, zadanie 13; obejmuje trzy nowe ściany rundy — Las — jar, Pustkowie i Martwą strefę; zadanie 12 dotyka go tym, że jego nowy program może zostać na ścianie najlepszym programem bez rzeczy, o którą ściana pyta): Czy rzecz, o którą pyta każda z trzech nowych ścian, musi poprawiać na niej wynik, i co cykl robi, gdy nie poprawia?
  - Answer: Droga spoza listy, słowami Mariusza: „D-449 bez zmian i bez strojenia liczb pod porównanie. Cel zadania 13 w planie (wiersz 13: poprawia na niej wynik) zostaje i jego cykl to mierzy na Pustkowiu i Martwej strefie; gdy z rzeczą nie wychodzi lepiej niż bez niej, cykl nie zmienia z tego powodu liczb mapy, tylko zatrzymuje się w zablokowanej prośbie o scalenie i pyta (jak c). Dla jaru (cel bez tych słów) wystarczy tabela z rzeczą i bez niej w opisie prośby. Powód: zasada o mapach („kolejność z rosnącą trudnością i tyle”) i uzasadnienie D-449 — trwałe wymaganie w decyzji z trzema mapami z nazwy i trzema wyjątkami to przekombinowanie; mapa, na której rzecz nic nie daje, to sprawa tego, jak gra się czuje, więc decyzja człowieka, nie cichy strój.” Dla tego zadania: porównanie z rzeczą i bez niej nie jest wymaganiem gry, więc program z Iskrą, który na jarze rozwiąże więcej przejść niż program z tłukiem, nie łamie niczego i cykl nie zmienia z tego powodu żadnej liczby; wiąże go tylko kolejność i rozwiązywalność (pytanie wspólne „Mapy w grze”). Pustkowie i Martwa strefa wchodzą do gry dopiero w zadaniu 13.
  - Not chosen:
    - a) rzecz musi poprawiać wynik, bez progu; gdy nie poprawia, cykl zmienia wolne liczby mapy najmniejszą zmianą, a gdy to nie wystarcza — zablokowana prośba; D-449 dostaje zdanie z porównaniem na jarze, Pustkowiu i Martwej strefie — możliwe strojenie liczb trzech map, wbrew zasadzie o mapach i uzasadnieniu D-449.
    - b) rzecz nie musi poprawiać wyniku, opis prośby pokazuje tabelę, a cel w wierszu 13 planu się zmienia — zmiana planu i ponowne doprecyzowanie zadania 13.
    - c) jak a, ale gdy rzecz nie poprawia wyniku, cykl od razu pyta, zamiast zmieniać liczby; to samo zdanie D-449 — możliwa dodatkowa runda pytań w cyklu.
    - d) próg: z rzeczą co najmniej o połowę częściej niż bez niej, a cykl stroi liczby mapy, aż próg się zgodzi — zdanie z progiem w D-449, w stronę drogi odrzuconej przy definicji, wbrew zasadzie o mapach.
  - Source: human — Mariusz, przez doradcę dnia w jego imieniu, 2026-11-29, pakiet rundy, część 1, pozycja 5 = pytanie Q6 rozmowy `.runs/project-refinement/mapy-maga.md` repozytorium loop2 (tura 16 tej rozmowy); brzmienie pokazane: `.runs/project-refinement/kamien-i-tluk.md`, tura 16, pozycja 5; `foundations/decisions.md`, D-449, 71cb1f1c.
```

### `.runs/task-cycles/czary-maga/task.md:153-156` Context

```text
- Programy wzorcowe, którymi przyrząd balansu mierzy mapy, stoją w `tests/sim/reference-programs.mjs` (D-427); tryb `progression` mierzy każdą mapę gry każdym z nich (`.claude/skills/loop2-balance/SKILL.md`, „Measuring whether each map can be solved with what the maps before it gave”), a etykieta programu w tabeli to jego miejsce na liście (D-428), więc nowe programy stają na jej końcu. Zadanie 13 mierzy Pustkowie programem z Otulem z tego zadania (Mariusz, 2026-11-29, „33 bez weta” na pytanie Q5 rozmowy `mapy-maga.md`, czytane z odpowiedzią „25 a” na pytanie Q6 tutaj).
- Pomiar map gry po zadaniu 4 (opis PR https://github.com/mariusznazar/loop2/pull/184): najwęższy margines to Las — głębiej II wobec Lasu — głębiej, 88,4% do 91,8%; pełny pomiar trwał około 4,5 minuty.
- Podpowiedzi samouczka wnosi zadanie 22, które zależy tylko od zadań zrobionych, więc może się scalić przed tym zadaniem albo po nim. Mariusz przyjął ich treść w formie faktu o tym, jak działa gra („34 a”, „35 a, wszystkie linie bez poprawek”, 2026-11-29, rozmowa `samouczek.md`, pytania Q7 i Q1); podpowiedź przy marznięciu brzmi: „Postać marznie i traci zdrowie. Grzeje ją na przykład ogień, a ognisko postać poznaje, gdy zbierze pierwszy patyk.” — „na przykład”, bo zadania 11 i 12 proponowały inne sposoby na zimno. W tym brzmieniu Otul, który grzeje ciało, gdziekolwiek postać stoi, żadnej podpowiedzi nie czyni nieprawdą, bo ogień stoi w niej jako przykład; punkt 16 *To do* dotyczy podpowiedzi, gdyby zadanie 22 scaliło je w innym brzmieniu.
- Zasadę punktu 16 *To do* zadanie 22 zapisuje w fundamencie jako zdanie nowego wpisu o samouczku: „Zmiana, która czyni zdanie podpowiedzi nieprawdą albo niecałą prawdą o grze, poprawia to zdanie w tej samej zmianie.” (Mariusz, 2026-11-29, „17 a” w drugim pakiecie, wiersz S-C7 rozmowy `samouczek.md`), więc gdy zadanie 22 scali się pierwsze, wiąże ona cykl tego zadania także przez fundament.
```

## The foundation entries your *Read* names — each whole, from its heading to the next heading, at the ranges as they stand now

Decisions (`foundations/decisions.md`):

- D-438 — `foundations/decisions.md:6233-6251`
- D-448 — `foundations/decisions.md:6252-6268`
- D-449 — `foundations/decisions.md:6269-6283`
- D-388 — `foundations/decisions.md:6152-6170`
- D-398 — `foundations/decisions.md:6185-6201`
- D-427 — `foundations/decisions.md:12899-12913`
- D-428 — `foundations/decisions.md:12914-12930`
- D-429 — `foundations/decisions.md:12931-12945`
- D-468 — `foundations/decisions.md:12946-12958`
- D-58 — `foundations/decisions.md:6443-6466`
- D-144 — `foundations/decisions.md:7147-7192`
- D-379 — `foundations/decisions.md:7768-7814`

Invariants (`foundations/invariants.md`):

- `first-map-balance` — `foundations/invariants.md:1358-1367`

Other ranges:

- `foundations/part_map.md:128-139` balance-tools

Also named by your *Read* (entries the foundation step wrote, or notes):

- the plan's Foundation entries D-58, D-144, D-379

## The guideline files — each whole

- `guidelines/coding.md`
- `guidelines/coding-content-data.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`

## Files and ranges of code or tests your *Read* names

- `.claude/skills/loop2-balance/SKILL.md`

## Every file you change — read it whole before you change it

- `src/browser/sim/data/actions.ts`
- `src/browser/sim/data/skills.ts`
- `src/browser/sim/data/maps.ts`
- `tests/sim/spells-data.test.mjs`

## From the orchestrator

- The worktree's root holds `node_modules`, a directory junction to the main checkout's `node_modules` (git ignores it); never remove it recursively (`rmdir node_modules` removes the junction alone).
- Slices 1 and 2 are made (data of the six spells, icons and credits); read the current files, not the plan's older picture of them. Where your slice's section names something an earlier slice already made, adapt to the code and report it in one line (`slice.md`).
- Slice 1 (commits `ca409430`..`32ea4a97`) put the bases of the spells in the data (D-18): fields `spell` on the actions of `src/browser/sim/data/actions.ts` and `lastingWrap.blows` on a branch effect in `src/browser/sim/data/skills.ts` — read them there, never write the number again in code. It also added the six kinds to the union `Action` in `types.ts` and one case of `worldRefusal` in `program.ts` (a reach the build forced; slice 7 adds what remains). Read these files as they stand.
- This slice runs the balance instrument (a focused measurement, about 4.5 minutes for all maps before this change), never the product's gate. Read `.claude/skills/loop2-balance/SKILL.md` whole first (the mode `progression`; results printed or written outside the tracked files: write them under `.runs/task-cycles/czary-maga/reports/` with `--out`, never into a tracked file).
- Measure the base too, as the plan says: the base of the whole change is `6ee55e7ece37a1d31af87c46a0ed7ac9dc65234b`; make a checkout of it in `.runs/executor-20/base/` (a worktree of that commit, with `.the-way` populated and `node_modules` as a directory junction to `the main checkout of the repository/node_modules`; remove the junction first with `rmdir` on the link itself, never a recursive removal, then `git worktree remove --force` and `git worktree prune`) and run `progression` there too, so a shift on a map where no program casts a spell shows as a fault of the change. Show both tables (without the content of the programs) in your report.
- The stop rules are the task's *To do* 14 (copied above): you may change, in this order, (1) the numbers of the new spells (price, damage, warmth: they stand in the data fields of `src/browser/sim/data/actions.ts` and `skills.ts`), then (2) the free numbers of the map that loses (steps of the ladder, pack, ravine) by the smallest change, saying so in your report; you may NOT change a number D-398, D-388 or the invariant `first-map-balance` hold (Skraj lasu, Las, Las — głębiej), and you do not remove the exception of Las — matecznik from D-438. Where Skraj lasu, Las or Las — głębiej loses its order or solvability, or no change of the free numbers helps, or the best program solves a seed of Las — matecznik, STOP: commit what you have, return the status `blocked` with the tables and the evidence; the orchestrator opens the blocked request. A comparison with the thing a wall asks for and without it is no requirement of the game (D-449): change nothing because of it.
- Where you change a number an entry of the foundation states (the warmth of Otulina in D-58, the damage of „Iskra” in D-144, thresholds or branches in D-379), name the entry and the old and new number in your report; you write no entry (the orchestrator has it rewritten).
- The search for the tutorial hints of task 22 (`rg -n -i "podpowied|samoucz" src/browser`) comes first, as the plan says: report what it finds; where they stand in the game, change none and return each hint whose fact the spells make untrue with the smallest change of its sentence.
- Any test file you change under `tests/sim/` is in `tap.testFiles` of `stryker.config.json` already; run `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` if you add one.


## What you return

The report as `.the-way/task-cycle/change/SKILL.md` section 6 gives: status, files changed with line counts, each check as its command and exit code (the failing run of each test written first included, and for each test that fails the result on the slice's base), the own-work check (the requirement of your slice you judge weakest read against the passages above, the check you made, what it showed), the walk of `walkthrough.md` or the sentence that your slice alters no behaviour a user sees, each reach beyond this handoff, each working copy and its removal, **Unread material:** (each file, entry or passage this handoff names that you did not read whole or read in part, with what you read, or `none`), **Searches not found or unclear:** (each, or `none`), every choice with the way rejected and its cost if wrong, problems as observed.
