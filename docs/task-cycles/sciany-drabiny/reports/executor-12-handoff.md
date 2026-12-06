# Handoff — executor of Slice 12 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, your slice's base 72d2db11a91abc254510da42c637a0aa858e81fa. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; read it whole, `slice.md` as its row gives, and a file it names only when its step comes.
- Boundary: this slice alone. Commit your work on the task branch, by path (never `git add -A`), with messages in English in the style of the repository's log. No push. Leave the worktree clean.
- No run of the product's full gate (`npm test` with no file). Focused runs (`npm test -- <file>`), type checks and balance runs your slice's *Checks* name are allowed.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`); irreversible operation none. Your slice's *Risk*: none
- Foundation: the entries of the plan are written (head 8d62b254 and before); a quotation of a reworded sentence that `foundation_check.py` reports and another slice owns stays for that slice.
- Your directory for working copies: `.runs/executor-12/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/executor-12-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Notes of the orchestrator

- Put no file into the session's scratch directory or the system's temporary directory, logs of checks included.
- Do not run every test file of a directory one by one either: that is a stage of the gate, which the orchestrator holds back; run the tests your *Checks* name and those your change plausibly reaches.
- A guideline file your *Read* names is read whole, in parts where it is over a read's cap.
- Your report holds these sections by these names: **Own-work check** (a section of its own, made as section 3 of `change/SKILL.md` gives, before you return; a report without it comes back to you), **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (each `none` where nothing), and each check with its command and exit code.
- `foundation_check.py` quotations left to slices: D-456 to Slices 5 and 7; D-64 and D-187 to Slice 5; D-188 to Slices 5, 21b, 21c and 28; D-439 to Slices 5 and 8; D-468 to Slice 11; D-438 to Slice 13. The listed line of `trip-transfer` is no error.
- Slice 11 (report `.runs/task-cycles/sciany-drabiny/reports/executor-11-report.md`, which you may read) rebuilt the mode `progression`: the practice and the stock come from every map before in the order of the maps (`ladder`), `startOf` packs up to `backpackCap`; the full ladder was not run and has no measured time yet. A test of the instrument's packing and the agreement stands in `tests/balance/progression.test.mjs`.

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

### Slice 12 — The instrument buys the passive branches a reference program names and puts on the gear it names from the stock

- **Goal:** A reference program can name the passive branches and the gear it needs, and the mode `progression` builds the measured character with them (rows 1 and 4 of Foundation entries; To do 1, questions 6.2 b and 10.2 a):
  - `tests/sim/reference-programs.mjs` exports `REFERENCE_PROGRAM_NEEDS`, keyed by the identifier of a program of `REFERENCE_PROGRAMS`, each `{ branches, gear }` — `branches` the identifiers of the passive branches it needs, `gear` the items it wears, absent for a program that needs neither (Choice C14: „the passive branches and the gear stand in a second export of the reference programs file, `REFERENCE_PROGRAM_NEEDS`, by the program's identifier; the programs stay programs of the game”); this slice adds no need to a program — Slices 14 to 17 name them;
  - the branches a program names are bought with the game's `buyBranch` in the same loop in which the branches that open an action are bought today, in the order of the branches' data, each rank in turn, as far as the points of the practice reach;
  - the stock of a program is brought out for its list „Zabierz” with one piece of each item of its gear added (Choice C15: „the list the stock brings out is the list „Zabierz” with one piece of each item of the gear added; after the stock the gear is put on from the chest by the game's own function of the screen Postać, `putOnPiece` in `src/browser/sim/gear.ts`, each item into the slot it fits, an item of a pocket into the next empty pocket, in the list's order, the piece the game picks first (D-474); an item the chest lacks leaves its slot as the caller's gear gives it; the trip plan then takes from what stays in the chest”);
  - the stock runs of a candidate wear the caller's gear, not the gear its best program names, and buy the branches it names (Choice C16); `--gear` stays the gear the character holds before the program's gear is put on, a slot the program's gear fills taking the piece of the stock over it (Choice C17);
  - this code goes into a new file of the instrument, `balance/character.mjs`, beginning with the comment that says what it is and on what it stands, so that `balance/progression.mjs` stays under 800 lines of code (Choice C18); the threads (`balance/threads.mjs`) carry what a measurement on another thread needs, so the result is the same on any number of threads (invariant balance-instrument-threads).
  `tests/balance/progression-character.test.mjs` (new), written first, holds on maps an overlay lays: a named passive branch bought from the practice and none beyond its points; the gear of a program put on from a stock the maps before gave, a missing item left out and its slot as `--gear` gives it; the take list served from what the gear left in the chest. `.claude/skills/loop2-balance/SKILL.md` and its copy `.agents/skills/loop2-balance/SKILL.md` say how a program names its branches and gear and what the instrument does with them.
  After Slice 11 (its places outside its *Change*, WAY-420): the *Verification* sentences of D-468 ("For the candidates of the comparison, which no test holds yet"), D-477 ("for the candidate maps and the gear of the list, which no test holds yet"), D-438 (no test of the order of the data named) and D-448 (the new case of a map before the opener that does not open it) in `foundations/decisions.md` say what holds after Slice 11 and this slice — *Verification* only, no binding sentence; and the comment of `ravineClub` in `tests/sim/reference-programs.mjs` (about line 785: "no map of the chain that opens Las — jar gives stone…") says what holds, since Zbocze stands before Las — jar in the data (measured or said as not measured).
- **Change:** `balance/character.mjs` · `balance/progression.mjs` · `balance/threads.mjs` · `tests/sim/reference-programs.mjs` · `tests/balance/progression-character.test.mjs` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md` · `foundations/decisions.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `guidelines/testing.md` · `.runs/task-cycles/sciany-drabiny/task.md:28-28` To do · `.runs/task-cycles/sciany-drabiny/task.md:107-117` Questions to settle · `.runs/task-cycles/sciany-drabiny/task.md:145-150` Questions to settle · Foundation entries, rows 1 and 4 · `foundations/decisions.md:6279-6297` D-438 · `foundations/decisions.md:13391-13425` D-477 · `foundations/decisions.md:13318-13332` D-427 · `foundations/decisions.md:13756-13770` D-461 · `foundations/decisions.md:13955-13969` D-474 · `foundations/decisions.md:7960-8022` D-379 · `foundations/invariants.md:1468-1477` balance-instrument-threads · `foundations/invariants.md:1438-1447` instrument-game-agreement · `foundations/invariants.md:1428-1437` function-and-file-size · `foundations/part_map.md:128-139` balance-tools · `src/browser/sim/gear.ts:180-260` · `foundations/decisions.md:6298-6314` D-448 · `foundations/decisions.md:13365-13390` D-468
- **Model:** same — a new way of building the measured character, across threads, with a choice of where each piece comes from
- **Risk:** none
- **Checks:** `npm test -- tests/balance/progression-character.test.mjs` (written first, failing) · `npm test -- tests/balance/progression.test.mjs` · `npm test -- tests/balance/progression-feed.test.mjs` · `npm test -- tests/balance/threads.test.mjs` · `npm test -- tests/balance/agreement.test.mjs` · `npm test -- tests/invariants/test_balance_instrument_file_writes.py` · `npm test -- tests/invariants/test_balance_instrument_repeatability.py` · `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `npm test -- tests/quality/test_node_test_selection.py` · `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Slice 11

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Przyrząd buduje mierzoną postać mapy ze wszystkich map, które stoją przed nią w kolejności wierszy danych map gry, nie tylko z map, które ją otwierają. — entry: D-438, D-448, D-468, D-477
- row 2 — Program wzorcowy może nazwać gałęzie bierne, których potrzebuje, a przyrząd kupuje je z wprawy, na ile jej starczy; tą samą drogą wymienia wyposażenie, które nosi, a przyrząd zakłada je z zapasu z map przed mierzoną. — entry: D-438, D-477
- row 4 — Wysokość plecaka to pojemność postaci podniesiona o premię przedmiotu założonego na „Plecy”; pojemność postaci zostaje 15 i żadna gałąź jej nie podnosi. — entry: D-64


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

### Lines 145-150, Questions to settle

  - 10.2 Skąd mierzona postać bierze wyposażenie?
    - Answer: a — program wzorcowy wymienia wyposażenie, które nosi, tą samą drogą co gałęzie bierne (6.2 b); przyrząd zakłada je z zapasu wyniesionego z map przed mierzoną (droga D-477) i brakującej rzeczy nie dokłada; przełącznik `--gear` zostaje do pomiarów ręcznych.
    - Not chosen:
      - b, wyposażenie każdej mapy wpisane ręcznie w ustawieniach przyrządu — przestaje sprawdzać, że mapę da się rozwiązać tym, co dały mapy przed nią.
      - c, program robi wyposażenie na mapie — na Mateczniku niemożliwe (pułap 0, brak kamienia).
    - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „10.2 a — wyposażenie wymienia program wzorcowy tą samą drogą co gałęzie bierne (6.2 b), jeden mechanizm zamiast dwóch; b przegrywa, bo przestaje sprawdzać cel”. Słaby punkt pokazany przy pytaniu: druga po 6.1 c zmiana przyrządu w zadaniu, które już jest duże.

## Rows of *Foundation entries* your *Read* names (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-438 — the paragraph of the exception of Las — matecznik goes, and so do the clause on it in the sentence of the measurement and the mentions of the exception in *Rationale* and *Verification*; „the maps before it” are the maps that stand before the map in the order of the rows of the game maps' data, whether they open it or not; the character built for a map also holds the passive branches its reference program names, bought from its practice, and wears the gear that program names, put on from the stock brought out of the maps before it, with nothing the stock lacks added | decision (change) | Settlements rows 1, 2; To do 1, 6; *Decisions in play* D-438 | Slices 11, 12, 16, 17 |
| 4. D-477 — „solved candidate maps” are the maps solved before the measured map in the data order; the list the stock brings out holds, besides the list „Zabierz”, one piece of each item of the gear the reference program names (Choice C15) | decision (change) | Settlements rows 1, 2; To do 1; *Decisions in play* D-477 | Slices 11, 12 |

Where each row's entry stands:

- Foundation entries row 1 — D-438
- Foundation entries row 4 — D-477

## Current ranges of the foundation entries (these hold where the *Read* above differs)

- `foundations/decisions.md:6279-6297 D-438`
- `foundations/decisions.md:13398-13432 D-477`
- `foundations/decisions.md:13325-13339 D-427`
- `foundations/decisions.md:13760-13774 D-461`
- `foundations/decisions.md:13960-13974 D-474`
- `foundations/decisions.md:7963-8025 D-379`
- `foundations/decisions.md:6298-6314 D-448`
- `foundations/decisions.md:13372-13397 D-468`
- `foundations/invariants.md:1468-1477 balance-instrument-threads`
- `foundations/invariants.md:1438-1447 instrument-game-agreement`
- `foundations/invariants.md:1428-1437 function-and-file-size`
- `foundations/part_map.md:128-139 balance-tools`

## What to return

As the method gives: your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path.
