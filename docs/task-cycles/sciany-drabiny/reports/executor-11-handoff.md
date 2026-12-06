# Handoff — executor of Slice 11 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, your slice's base 03b971fc110d1714fae9f22de3a3d3e377d3a4be. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; read it whole, `slice.md` as its row gives, and a file it names only when its step comes.
- Boundary: this slice alone. Commit your work on the task branch, by path (never `git add -A`), with messages in English in the style of the repository's log. No push. Leave the worktree clean.
- No run of the product's full gate (`npm test` with no file). Focused runs (`npm test -- <file>`), type checks and balance runs your slice's *Checks* name are allowed.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`); irreversible operation none. Your slice's *Risk*: none
- Foundation: the entries of the plan are written (head 8d62b254 and before); a quotation of a reworded sentence that `foundation_check.py` reports and another slice owns stays for that slice.
- Your directory for working copies: `.runs/executor-11/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/executor-11-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Notes of the orchestrator

- Put no file into the session's scratch directory or the system's temporary directory, logs of checks included.
- Do not run every test file of a directory one by one either: that is a stage of the gate, which the orchestrator holds back; run the tests your *Checks* name and those your change plausibly reaches.
- A guideline file your *Read* names is read whole, in parts where it is over a read's cap.
- Your report holds these sections by these names: **Own-work check** (a section of its own, made as section 3 of `change/SKILL.md` gives, before you return; a report without it comes back to you), **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (each `none` where nothing), and each check with its command and exit code.
- `foundation_check.py` quotations left to slices: D-456 to Slices 5 and 7; D-64 and D-187 to Slice 5; D-188 to Slices 5, 21b, 21c and 28; D-439 to Slices 5 and 8; D-468 to Slice 11; D-438 to Slice 13. The listed line of `trip-transfer` is no error.
- Since Slice 6 the simulation packs a trip by the backpack's height (`backpackCap` of `src/browser/sim/character.ts`, which takes the character's traits and gear); `startOf` of `balance/engine.mjs` still reads the carrying capacity (report `.runs/task-cycles/sciany-drabiny/reports/executor-6-report.md`, which you may read). Task #197 made the modes `progression` and `check-map` count on many threads (D-483): the result stays the same on any number of threads.
- A balance run of the whole ladder takes minutes; run the measurements your *Checks* name and no more. State the time of each run that lasted more than 15 minutes.

## Working copies (copied word for word)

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

## Your section of the plan (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

### Slice 11 — The instrument measures each map from every map before it in the order of the data

- **Goal:** The mode `progression` builds the measured character of a map from every map that stands before it in the order of the maps it measures, and no longer from the chain of maps that open it alone (rows 1 to 4 of Foundation entries; To do 1, questions 6.1 c and 6.3 a), in `balance/progression.mjs`:
  - `measureProgression` takes the order of its maps as `ladder`, by default the order of the rows of the game maps' data (`Object.keys(MAPS)`), and the maps before a map are those that stand before it in `ladder` (Choice C13: „`measureProgression` takes the order of the maps as `ladder`, by default the game maps' data order; the maps before a map are those before it in that order; the command line always gives the game's order; tests give the maps an overlay lays”); measuring a map measures every map before it first;
  - the practice a map is measured with is the practice the first solvings of all those maps pay, summed; the candidates of its stock are all those maps, each with its best program and its feed (D-477);
  - the comparison with the opener (D-448) uses the character built for the opener from the maps before the opener in that order, and its stock;
  - the comparison of a wall (D-468) takes the candidates of the wall's own check, the maps before it; `widenedMapsOf` and the widening go; the sentence under the table of comparisons and the help of `--thing-program` in `balance/cli.mjs` say the stock came from the maps before the wall, not „and of the maps they open”;
  - the stock runs of a candidate still play with the practice of the measured map, as today (To do 1);
  - `startOf` in `balance/engine.mjs` packs the trip plan up to the backpack's height, `backpackCap` of the character, which Slice 6 made the carrying capacity raised by the item worn on „Plecy”, in place of `traits.carryingCapacity` (row 6 of Foundation entries; To do 1: the height acts in the instrument too), so that a map run of the instrument starts as the game's does (invariant instrument-game-agreement).
  The tests follow: `tests/balance/progression.test.mjs` and `tests/balance/progression-feed.test.mjs` hold the new reading, each on maps an overlay lays with `ladder` naming them, a case showing a map measured with the practice and stock of a map before it that does not open it, and the comparison of a wall taking the candidates of its check; their quotations of D-468 (and of D-438 and D-448 where the foundation step changed the quoted words) brought to the words of rows 1 to 3; `tests/balance/threads.test.mjs` measures its small progression without the widening. `.claude/skills/loop2-balance/SKILL.md` and its byte-identical copy `.agents/skills/loop2-balance/SKILL.md` say how the mode now builds the character and takes the stock, with no word of chains of openers or widened maps where they no longer hold. `balance/progression.mjs` stands at 673 lines of code: keep it under 800 (D-425).
  The sentence of both copies of the skill `loop2-balance` on the exception of Las — matecznik (about lines 222-224) goes, as D-438 no longer holds the exception.
- **Change:** `balance/progression.mjs` · `balance/engine.mjs` · `balance/cli.mjs` · `tests/balance/progression.test.mjs` · `tests/balance/progression-feed.test.mjs` · `tests/balance/threads.test.mjs` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` · `.runs/task-cycles/sciany-drabiny/task.md:28-28` To do · `.runs/task-cycles/sciany-drabiny/task.md:107-117` Questions to settle · Foundation entries, rows 1 to 4 · `foundations/decisions.md:6279-6297` D-438 · `foundations/decisions.md:6298-6314` D-448 · `foundations/decisions.md:13365-13390` D-468 · `foundations/decisions.md:13391-13425` D-477 · `foundations/decisions.md:13426-13438` D-483 · `foundations/decisions.md:13333-13349` D-428 · `foundations/invariants.md:1438-1447` instrument-game-agreement · `foundations/invariants.md:1448-1457` balance-instrument-file-writes · `foundations/invariants.md:1458-1467` balance-instrument-repeatability · `foundations/invariants.md:1468-1477` balance-instrument-threads · `foundations/invariants.md:1428-1437` function-and-file-size · `foundations/glossary.md:296-301` overlay · `foundations/part_map.md:128-139` balance-tools · `foundations/decisions.md:6891-6915` D-64 · `src/browser/sim/character.ts`
- **Model:** same — the instrument's measure of every map changes, with its threads and its tests on overlays
- **Risk:** none
- **Checks:** `npm test -- tests/balance/progression.test.mjs` · `npm test -- tests/balance/progression-feed.test.mjs` · `npm test -- tests/balance/threads.test.mjs` · `npm test -- tests/balance/cli.test.mjs` · `npm test -- tests/balance/agreement.test.mjs` · `npm test -- tests/balance/engine.test.mjs` · `npm test -- tests/invariants/test_balance_instrument_file_writes.py` · `npm test -- tests/invariants/test_balance_instrument_repeatability.py` · `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 6 · Foundation entries rows 1 to 4

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Przyrząd buduje mierzoną postać mapy ze wszystkich map, które stoją przed nią w kolejności wierszy danych map gry, nie tylko z map, które ją otwierają. — entry: D-438, D-448, D-468, D-477
- row 2 — Program wzorcowy może nazwać gałęzie bierne, których potrzebuje, a przyrząd kupuje je z wprawy, na ile jej starczy; tą samą drogą wymienia wyposażenie, które nosi, a przyrząd zakłada je z zapasu z map przed mierzoną. — entry: D-438, D-477
- row 6 — Przedmiot, który zwiększa pojemność, nie nazywa się „plecak” ani nazwą ze słowem „plecak”, bo „plecak” to pojemnik, który postać ma zawsze; nazwa „nosidło ze skóry” jest robocza, ostateczną nadaje cykl i pokazuje ją w opisie prośby o scalenie, a Mariusz może ją odwrócić przed cyklem. — entry: D-455


## Passages of the task (copied word for word from `.runs/task-cycles/sciany-drabiny/task.md`)

### Lines 28-28, To do

1. Przyrząd balansu, tryb `progression`: mierzona postać mapy dostaje zapas i wprawę ze wszystkich map, które stoją przed nią w kolejności wierszy danych map gry (`src/browser/sim/data/maps.ts`), nie tylko z map, które ją po kolei otwierają (6.1 c, 6.3 a); program wzorcowy może nazwać gałęzie bierne, których potrzebuje, a przyrząd kupuje je z wprawy, na ile jej starczy (6.2 b) — w tej samej pętli, w której dziś kupuje gałęzie otwierające czynność (`skillsFor` w `balance/progression.mjs`: kolejność danych gałęzi, każdy stopień po kolei); przebiegi zapasu kandydata grają dalej wprawą mierzonej mapy, jak dziś. Program wzorcowy wymienia też wyposażenie, które nosi, a przyrząd zakłada je z zapasu wyniesionego z map przed mierzoną i brakującej rzeczy nie dokłada (10.2 a). Wysokość plecaka podniesiona przez przedmiot na „Plecy” działa wszędzie, gdzie dziś działa pojemność postaci — przy zbieraniu, pakowaniu wyprawy, wynoszeniu łupu, w zapisie gry i w przyrządzie. Zmienia D-438, D-448, D-468 i D-477, jak niżej w *Decisions in play*.

### Lines 107-117, Questions to settle

- 6. Jak pomiar balansu, którym reguły gry pilnują map, ma dostać toporek — i jak przyrząd kupuje gałęzie bierne? (plan, *Open questions*)
  - Answer:
    - 6.1 c — przyrząd buduje mierzoną postać ze wszystkich map, które nie leżą za mierzoną mapą: zapas i wprawa z nich, nie tylko z map, które po kolei otwierają mierzoną mapę; w ten sposób toporek i tłuk z kamienia ze Zbocza wchodzą do pomiaru map, które za Zboczem nie leżą. „Przed” mierzoną mapą stoją mapy wcześniejsze od niej w kolejności wierszy danych map gry (`src/browser/sim/data/maps.ts`), także te, które otwiera ta sama mapa co mierzoną (6.3 a).
    - 6.3 a — kolejność map, z której pomiar bierze „mapy przed”, to kolejność wierszy w danych map gry; nowe ściany i stopnie stają w niej tam, gdzie każe D-466 (pytanie 9.1).
    - 6.2 b — program wzorcowy może nazwać gałęzie bierne (te, które nie otwierają czynności, jak „Czysty płomień”), których potrzebuje, a przyrząd kupuje je z wprawy, na ile jej starczy.
  - Not chosen:
    - 6.1 a, zostaje tylko łańcuch map, które otwierają mierzoną mapę — Matecznik trzeba by ustawić tak, żeby dało się go rozwiązać bez tłuka, choć tabela szkieletu mówi, że pyta o tłuk; toporek zostaje poza pomiarem każdej mapy, która nie leży za Zboczem.
    - 6.1 b, zapas z łańcucha poszerzonego o mapy, które otwierają mapy łańcucha, jak w porównaniu ściany (D-468) — hojniejszy niż gra gracza, który idzie najkrótszą drogą, a nie pokazuje postaci naprawdę zbudowanej.
    - 6.3 b, kolejność z tabeli szkieletu progresji jako nowa liczba w danych każdej mapy — nowa liczba do pilnowania i reguła jej pilnowania.
    - 6.2 a, przyrząd kupuje tylko gałęzie otwierające czynność — Pustkowie mierzy się bez „Czystego płomienia” (z Otulem 1 na 500, z drewnem 0), a gracz, który tę gałąź kupi, ma mapę dużo łatwiejszą (próba z gałęzią: 94,6 %).
  - Source: Mariusz, 2026-12-05: „wydaje mi się, że jeśli to ma mieć sens to jednak 6.1c - tylko kurcze nie wiem jak bardzo to nam skomplikuje życie i ostatecznie jaki będzie z tego zysk / wydaje mi się, że mimo wszystko warto spróbować c, bo ono samo nam pokaże gdzie coś daje zbyt mocną przewagę, gdzie za małą i pozwoli balansować lepiej, chociaż pewnie dużo drożej / 6.2b”. Koszt c pokazany przy pytaniu: największa zmiana przyrządu; wprawa z kilkunastu map kupuje prawie wszystko, więc „da się rozwiązać” przestaje mówić o graczu, który idzie prosto; koszt cofnięcia średni. Słaby punkt 6.2 b: to, czy gałąź jest „potrzebna”, wpisuje autor programu wzorcowego; Pustkowie trzeba przestroić (pytanie 5). Mariusz, 2026-12-05: „6.3a” — słaby punkt pokazany przy tej drodze: między dwiema mapami jednej mapy otwierającej kolejność jest przypadkowa (Matecznik przed jarem), a kolejność wierszy pilnuje też ułożenia stopni, więc nie każde przestawienie mapy jest dozwolone. 6.1 c zmienia D-438 (zdanie o tym, czym mierzy się „da się rozwiązać”), D-468 (którego *Rejected* odrzuca liczenie map otwartych poza łańcuchem jako map przed mapą) i D-477 (wybór map, z których bierze się zapas).

## Rows of *Foundation entries* your *Read* names (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-438 — the paragraph of the exception of Las — matecznik goes, and so do the clause on it in the sentence of the measurement and the mentions of the exception in *Rationale* and *Verification*; „the maps before it” are the maps that stand before the map in the order of the rows of the game maps' data, whether they open it or not; the character built for a map also holds the passive branches its reference program names, bought from its practice, and wears the gear that program names, put on from the stock brought out of the maps before it, with nothing the stock lacks added | decision (change) | Settlements rows 1, 2; To do 1, 6; *Decisions in play* D-438 | Slices 11, 12, 16, 17 |
| 2. D-448 — „the maps before that one” read in the same order of the data rows; the measured sentence kept word for word, the order given by an added sentence (Choice C23) | decision (change) | Settlements row 1; *Decisions in play* D-448 | Slices 11, 17 |
| 3. D-468 — the comparison of a wall takes the stock from the same candidates as the check, the maps before the wall in the data order; the widening by the maps that a map of the chain opens, and the sentence that the check stays with the chain, go | decision (change) | Settlements row 1; *Decisions in play* D-468 | Slices 11, 14, 15 |
| 4. D-477 — „solved candidate maps” are the maps solved before the measured map in the data order; the list the stock brings out holds, besides the list „Zabierz”, one piece of each item of the gear the reference program names (Choice C15) | decision (change) | Settlements rows 1, 2; To do 1; *Decisions in play* D-477 | Slices 11, 12 |

Where each row's entry stands:

- Foundation entries row 1 — D-438
- Foundation entries row 2 — D-448
- Foundation entries row 3 — D-468
- Foundation entries row 4 — D-477

## Current ranges of the foundation entries (these hold where the *Read* above differs)

- `foundations/decisions.md:6279-6297 D-438`
- `foundations/decisions.md:6298-6314 D-448`
- `foundations/decisions.md:13372-13397 D-468`
- `foundations/decisions.md:13398-13432 D-477`
- `foundations/decisions.md:13433-13445 D-483`
- `foundations/decisions.md:13340-13356 D-428`
- `foundations/decisions.md:6891-6918 D-64`
- `foundations/invariants.md:1438-1447 instrument-game-agreement`
- `foundations/invariants.md:1448-1457 balance-instrument-file-writes`
- `foundations/invariants.md:1458-1467 balance-instrument-repeatability`
- `foundations/invariants.md:1468-1477 balance-instrument-threads`
- `foundations/invariants.md:1428-1437 function-and-file-size`
- `foundations/part_map.md:128-139 balance-tools`
- `foundations/glossary.md:296-301 overlay`

## What to return

As the method gives: your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path.
