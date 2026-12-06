# Handoff — executor of Slice 13 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, your slice's base 9e44840af45a43c9574506d2a29d3aa509644324. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; read it whole, `slice.md` as its row gives, and a file it names only when its step comes.
- Boundary: this slice alone. Commit your work on the task branch, by path (never `git add -A`), with messages in English in the style of the repository's log. No push. Leave the worktree clean.
- No run of the product's full gate (`npm test` with no file). Focused runs (`npm test -- <file>`), type checks and balance runs your slice's *Checks* name are allowed. That limit does not hold back the walk: this slice's walk runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`); irreversible operation none. Your slice's *Risk*: none
- Foundation: the entries of the plan are written (head 8d62b254 and before); a quotation of a reworded sentence that `foundation_check.py` reports and another slice owns stays for that slice.
- Your directory for working copies: `.runs/executor-13/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/executor-13-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Notes of the orchestrator

- Put no file into the session's scratch directory or the system's temporary directory, logs of checks included.
- Do not run every test file of a directory one by one either: that is a stage of the gate, which the orchestrator holds back; run the tests your *Checks* name and those your change plausibly reaches.
- A guideline file your *Read* names is read whole, in parts where it is over a read's cap.
- Your report holds these sections by these names: **Own-work check** (a section of its own, made as section 3 of `change/SKILL.md` gives, before you return; a report without it comes back to you), **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (each `none` where nothing), and each check with its command and exit code.
- `foundation_check.py` quotations left to slices: D-456 to Slices 5 and 7; D-64 and D-187 to Slice 5; D-188 to Slices 5, 21b, 21c and 28; D-439 to Slices 5 and 8; D-468 to Slice 11; D-438 to Slice 13. The listed line of `trip-transfer` is no error.
- Slices 11 and 12 (reports `.runs/task-cycles/sciany-drabiny/reports/executor-11-report.md` and `executor-12-report.md`, which you may read) rebuilt the mode `progression`. No balance measurement of the game's maps is yours: the tuning is Slices 14 to 17.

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

### Slice 13 — The three walls and the weaker bear in the game's data

- **Goal:** The game's data hold the three walls, each a new row in the place D-466 gives (row 25 of Foundation entries; To do 4, 5; questions 1, 2 and 9.1), with starting numbers that Slices 14 to 16 tune, and Las — matecznik and the bear with their starting numbers (row 26), as Choice C1 names them:
  - `forestClearcut`, „Las — wyręb”, region Las, opened by `forestDeep4`, standing right after it: a map whose resources do not renew (no `renewMinutes`), the wall of the idea „idź dalej” (question 1.3);
  - `wastelandDen`, „Pustkowie — legowisko”, region Pustkowie, opened by `wasteland`, standing right after it: solved by a streak alone, no beaten attacks in its condition, the bear its attacker, no record creature (Choice C22), the wall of „Podmuch” (question 1.2);
  - `slopeRidge`, „Zbocze — grań”, region Zbocze, opened by `slope`, standing right after it: frost and few sticks, the wall of clothing (question 1.1);
  each with its sentence of the solving condition, its short sentence of what it demands and its completion text written by hand, and a comment saying what it asks for (Settlements row 9); `forestLair` keeps entry cap 0 and lets the gear in (question 2.1 a), and `CREATURES.bear` in `src/browser/sim/data/creatures.ts` starts at 70 health and a strike of 12 (question 2.2 a). The tests follow, each fault named: `tests/sim/data.test.mjs` holds the order of D-466 with the three walls in their places (row 5), each wall opened by its map and in its region, its quotation of D-438 „Las — matecznik is excepted…” replaced by a sentence of D-438 as row 1 left it; `tests/sim/shield.test.mjs` holds the shield of reduction 3 against the wolf in place of the bear (Choice C21: „the bear's example of the shield goes from the verifications of D-144 and D-478 and the case moves to the wolf, so no entry holds a tuned number of the bear”); `tests/invariants/test_content_identifiers.py` and `tests/invariants/test_map_run_tiles.py` hold the three maps (the latter their resources and stocks, as written in the data). The change shows in the running product — the walls in the catalog of the screen Mapy once their openers are solved, their cards, the bear's numbers — so this slice walks through it. It leaves failing `tests/view/map-catalog.test.mjs`, which Slice 26a makes pass, `tests/view/catalog-lines.test.mjs`, which Slice 26b makes pass, `tests/view/maps-record.test.mjs`, which Slice 27a makes pass, `tests/view/map-lines.test.mjs`, which Slice 27b makes pass, and `tests/view/end-window-lines.test.mjs` and `tests/view/maps-screen.test.mjs`, which Slice 28 makes pass. The list of the game's maps for `--map` in the skill `loop2-balance` gains the three walls in Slice 14.
- **Change:** `src/browser/sim/data/maps.ts` · `src/browser/sim/data/creatures.ts` · `tests/sim/data.test.mjs` · `tests/sim/shield.test.mjs` · `tests/invariants/test_content_identifiers.py` · `tests/invariants/test_map_run_tiles.py`
- **Read:** `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/sciany-drabiny/task.md:31-32` To do · `.runs/task-cycles/sciany-drabiny/task.md:40-62` Questions to settle · `.runs/task-cycles/sciany-drabiny/task.md:123-126` Questions to settle · Foundation entries, rows 1, 5, 18, 19, 25, 26 and 30 · `foundations/decisions.md:6362-6376` D-466 · `foundations/decisions.md:6279-6297` D-438 · `foundations/decisions.md:6298-6314` D-448 · `foundations/decisions.md:5773-5818` D-24 · `foundations/decisions.md:6098-6134` D-136 · `foundations/decisions.md:5955-6017` D-132 · `foundations/decisions.md:11100-11150` D-327 · `foundations/decisions.md:7248-7305` D-144 · `foundations/decisions.md:14005-14049` D-478 · `foundations/decisions.md:13485-13534` D-440 · `foundations/glossary.md:302-307` wall · `foundations/invariants.md:236-247` content-identifiers · `foundations/part_map.md:34-66` simulation
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/shield.test.mjs` · `npm test -- tests/sim/catalog-maps.test.mjs` · `npm test -- tests/sim/map-card.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/invariants/test_map_run_tiles.py` · `npm test -- tests/invariants/test_map_run_layout.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 12 · Foundation entries rows 1, 5, 18, 19, 30

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Przyrząd buduje mierzoną postać mapy ze wszystkich map, które stoją przed nią w kolejności wierszy danych map gry, nie tylko z map, które ją otwierają. — entry: D-438, D-448, D-468, D-477
- row 2 — Program wzorcowy może nazwać gałęzie bierne, których potrzebuje, a przyrząd kupuje je z wprawy, na ile jej starczy; tą samą drogą wymienia wyposażenie, które nosi, a przyrząd zakłada je z zapasu z map przed mierzoną. — entry: D-438, D-477
- row 5 — Przedmiot na „Plecy” się nie zużywa, a jego premia jest stała, bez losowania. — entry: D-481
- row 9 — Trzy ściany zadania: o odzież (otwiera Zbocze), o Podmuch z niedźwiedziem (otwiera Pustkowie), o pomysł „idź dalej” na mapie bez odnawiania zasobów (otwiera Las — głębiej IV). — entry: data: `src/browser/sim/data/maps.ts`, no entry
- row 10 — Las — matecznik ma pułap wejścia 0, wpuszcza wyposażenie, a jego niedźwiedź jest słabszy niż w starej grze (start 70 zdrowia i cios 12, strojony pomiarem); ten sam niedźwiedź stoi na ścianie o Podmuch. — entry: data: `src/browser/sim/data/maps.ts` and `creatures.ts`, no entry


## Passages of the task (copied word for word from `.runs/task-cycles/sciany-drabiny/task.md`)

### Lines 31-32, To do

4. Trzy ściany, każda nowym wierszem danych map, na miejscu, które daje D-466 (1, 9.1): ściana o odzież, którą otwiera Zbocze, region Zbocze (1.1 a); ściana o Podmuch z niedźwiedziem, rozwiązywana samym czasem bez utraty zdrowia od zimna i głodu, bez pobitych napaści w warunku, którą otwiera Pustkowie, region Pustkowie — niedźwiedź ten sam co na Mateczniku, ścianę stroi się częstszymi napaściami (1.2 a, 2.2 a); ściana o pomysł „idź dalej”, z zasobami pól bez odnawiania, którą otwiera Las — głębiej IV, region Las (1.3 a). Każda przechodzi przed wejściem do gry sprawdzenie przyrządem: da się ją rozwiązać tym, co dały mapy przed nią (D-438), jest trudniejsza od mapy, która ją otwiera, i nie odmawia wejścia ani rozwiązania z braku rzeczy, o którą pyta (D-448); porównanie z tą rzeczą i bez niej (D-468) dla każdej idzie do opisu prośby o scalenie i nic się pod nie nie stroi (D-449); program z Otulem na ścianie o odzież stoi w linii bez rzeczy. Programy wzorcowe w pliku programów wzorcowych (D-427). Nazwy map nadaje cykl (8 b).
5. Las — matecznik: pułap wejścia zostaje 0, wyposażenie wchodzi z postacią (2.1 a, D-187); niedźwiedź słabszy — punkt startowy 70 zdrowia i cios 12, ostateczne liczby stroi cykl tak, żeby Matecznik dało się rozwiązać tym, co dały mapy przed nim (2.2 a, D-438); program wzorcowy Matecznika z opatrunkami i tłukiem.

### Lines 40-62, Questions to settle

- 1. Jakie ściany stawia zadanie 14 — która mapa, kto ją otwiera i o co pyta (przedmiot z katalogu, czar, pomysł programu)?
  - Answer: trzy ściany, każda nowym wierszem danych mapy, bez zmian w kodzie gry:
    - 1.1 ściana o przedmiot z katalogu — mapa mroźna, z rzadkimi patykami, która pyta o odzież (czapka, kaftan i nogawice z włókna, kaftan ze skóry); otwiera ją Zbocze;
    - 1.2 ściana o czar — mapa z niedźwiedziem, rozwiązywana samym czasem bez utraty zdrowia od zimna i głodu, bez pokonanych napaści w warunku, która pyta o Podmuch (kończy starcie ucieczką); leży w regionie Pustkowie, otwiera ją Pustkowie;
    - 1.3 ściana o pomysł programu — mapa, na której zasoby pól się nie odnawiają, a pomysłem jest iść dalej zamiast zostawać przy jednym polu; otwiera ją Las — głębiej IV.
  - Not chosen:
    - 1.1 b, tarcza ze skóry na mapie z częstymi napaściami lisów i wilków — jeden przedmiot zamiast grupy odzieży.
    - 1.1 c, toporek na zimnej mapie, na której liczy się szybkie zbieranie patyków — w pomiarze z PR 195 toporek dał najwyżej +1 punkt procentowy.
    - 1.2 b, Wyczuj na dużej mapie z rzadkimi zasobami — zysk najtrudniejszy do przewidzenia bez pomiaru.
    - 1.2 c, Odnów na długiej mapie z wieloma walkami — słabiej odrębne przeżycie niż ucieczka przed niedźwiedziem.
    - 1.3 b, mapa z drogim przejściem na sąsiednie pole, pomysłem jest jedno miejsce obozu — bliżej tego, czego uczą dotychczasowe mapy (zostań przy ognisku).
  - Source: Mariusz, 2026-12-05: „nie mam wyraźnych preferencji - może być tak jak proponujesz” — na pytanie z wariantami 1.1 a/b/c, 1.2 a/b/c, 1.3 a/b i 1.4 (kto otwiera), z rekomendacją 1.1 a, 1.2 a, 1.3 a i propozycją 1.4. Słabe punkty pokazane przy pytaniu: odzież to drugi mróz po Pustkowiu, a w pomiarze może przegrać z Otulem, więc mapa musi być zimna i uboga w patyki tak, żeby Otul nie wystarczał; niedźwiedź pojawia się drugi raz obok Matecznika; ściana o pomysł programu może nie odróżnić programu z pomysłem, jeśli wzorcowe programy z obchodem już chodzą po polach — wyjdzie w porównaniu.
- 2. Jakie liczby, pułap wejścia i zasady wyposażenia ma Las — matecznik, żeby dało się go rozwiązać tym, co dały mapy przed nim?
  - Answer:
    - Las — matecznik dalej otwiera Las — wataha; w kolejności wierszy danych map (6.3 a) stoi za Zboczem, więc mierzona postać ma kamień na tłuk.
    - 2.1 a — pułap wejścia zostaje 0, a wyposażenie wchodzi na mapę z postacią, jak dziś (D-187): postać wchodzi z tym, co ma na sobie — broń w ręku, opatrunki w kieszeniach, odzież — i z pustym plecakiem.
    - 2.2 a — niedźwiedź jest słabszy niż dziś (zdrowie 120, cios 20); próba na 70 zdrowia i cios 12, ostateczne liczby stroi cykl tak, żeby Matecznik dało się rozwiązać tym, co dały mapy przed nim. Ten sam niedźwiedź stoi na ścianie o Podmuch (pytanie 1.2), więc tamtą ścianę stroi się częstszymi napaściami.
  - Not chosen:
    - 2.1 b, pułap 0 i wyposażenie też nie wchodzi — nowa reguła w kodzie, a tłuk staje się nieosiągalny (na Mateczniku nie ma kamienia), wbrew tabeli szkieletu, wiersz 12, która mówi, że Matecznik pyta o tłuk.
    - 2.1 c, pułap niezerowy, np. 10 sztuk jak Pustkowie — Matecznik traci charakter wejścia tylko z tym, co postać ma na sobie.
    - 2.2 b, ten sam niedźwiedź z rzadszymi napaściami — w próbie z pułapem 0 dało 0 wygranych na 100, więc nie spełnia celu zadania.
    - 2.2 c, ten sam niedźwiedź i więcej kieszeni na opatrunki — zmiana wyposażenia na wszystkich mapach, nie zmierzona.
  - Source: Mariusz, 2026-12-05: „2.1 a / 2.2 a”. Pomiar, na którym stało pytanie (próby agenta doprecyzowania, programy pisane na szybko, nie wzorcowe, mocno rozwinięta postać, ziarna 1–100, nakładki i programy w `.runs/sciany-drabiny-refine/` repozytorium loop2): pułap 0, tłuk w ręku, 3 opatrunki w kieszeniach, Otul na zimno — dzisiejszy niedźwiedź 0/100, napaści 2× rzadsze 0/100, niedźwiedź 70/12 77/100; bez pułapu z 6 opatrunkami w plecaku — 1/100, 25/100, ok. 48/100; przy pułapie 0 programy wzorcowe bez Otula giną z zimna w ok. 76 przejściach na 100. Słabe punkty pokazane przy pytaniu: 2.1 a — trzy kieszenie to liczba zgadnięta w zadaniu 8 i może okazać się za mała; 2.2 a — niedźwiedź przestaje być niedźwiedziem starej gry, a ściana o Podmuch traci część grozy, chyba że dostanie osobne, silniejsze stworzenie (nowe obrazki). Liczb niedźwiedzia nie trzyma żadna decyzja fundamentu (D-144 trzyma liczby wilka). Sprostowanie z przeglądu dokumentu: cios niedźwiedzia 20 trzymają *Verification* D-144 i D-478 oraz testy — zob. *Decisions in play*; wybór 2.2 a to zmienia, nie przekreśla.

### Lines 123-126, Questions to settle

  - 9.1 Gdzie nowe ściany stoją w kolejności danych map?
    - Answer: a — tam, gdzie każe D-466 (bez zmiany wpisu): … Las — głębiej IV, ściana o pomysł programu (otwiera ją Las — głębiej IV), Pustkowie, ściana o Podmuch (otwiera ją Pustkowie), Zbocze, ściana o odzież (otwiera ją Zbocze), Las — matecznik, Las — jar, Martwa strefa. Ściana o Podmuch stoi przed Zboczem, więc postać mierzona na niej nie ma kamienia ani tłuka; bez Podmuchu walczy bronią z map przed nią (np. nożem z kła) i opatrunkami. Zdanie „nowe ściany dochodzą wierszami na koniec” w odpowiedzi 6.3 a było błędem dokumentu i zostało poprawione.
    - Not chosen: b, nowe ściany na końcu danych map, za Martwą strefą — zmienia D-466, którego reguła trzyma też kolejność map na ekranie Mapy; ściany stanęłyby daleko od map, które je otwierają.
    - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „1 a — „na koniec” było błędem dokumentu, a D-466 już tę sprawę rozstrzyga; ostrzejsze porównanie z Podmuchem i bez niego jest uczciwe, bo tak samo gracz w tym miejscu drabiny nie ma tłuka”. Słaby punkt pokazany przy pytaniu: ściana o Podmuch mierzy się ze słabszą bronią, więc jej porównanie z Podmuchem i bez niego wypada ostrzej.

## Rows of *Foundation entries* your *Read* names (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-438 — the paragraph of the exception of Las — matecznik goes, and so do the clause on it in the sentence of the measurement and the mentions of the exception in *Rationale* and *Verification*; „the maps before it” are the maps that stand before the map in the order of the rows of the game maps' data, whether they open it or not; the character built for a map also holds the passive branches its reference program names, bought from its practice, and wears the gear that program names, put on from the stock brought out of the maps before it, with nothing the stock lacks added | decision (change) | Settlements rows 1, 2; To do 1, 6; *Decisions in play* D-438 | Slices 11, 12, 16, 17 |
| 5. D-466 — *Verification*: the maps of the data in their order with the three walls in their places (… Las — głębiej IV, Las — wyręb, Pustkowie, Pustkowie — legowisko, Zbocze, Zbocze — grań, Las — matecznik, Las — jar, Martwa strefa); the binding sentences unchanged | decision (change of *Verification*) | To do 4; question 9.1; *Decisions in play* D-466 | Slice 13 |
| 18. D-144 — *Verification*: the bear's example of the shield (20 to 17 with a reduction of 3) goes, the wolf's stays (Choice C21) | decision (change of *Verification*) | *Decisions in play* D-144; Choice C21 | Slice 13 |
| 19. D-478 — *Verification*: the bear's example of the shield of reduction 3 goes (Choice C21) | decision (change of *Verification*) | *Decisions in play* D-478; Choice C21 | Slice 13 |
| 25. Settlements row 9 — the three walls in `src/browser/sim/data/maps.ts`, each with a comment saying what it asks for | data | Settlements row 9 | Slices 13, 14, 15 |
| 26. Settlements row 10 — Las — matecznik with entry cap 0 and gear let in, the bear weaker than in the old game (start 70 health, strike 12, tuned), the same bear on Pustkowie — legowisko | data | Settlements row 10 | Slices 13, 14, 16 |
| 30. D-466 — the second binding sentence names „Las — wyręb” among the maps of the region Las | decision (change) — the cycle's | To do 4; question 9.1 | Slice 13 |

Where each row's entry stands:

- Foundation entries row 1 — D-438
- Foundation entries row 5 — D-466
- Foundation entries row 18 — D-144
- Foundation entries row 19 — D-478
- Foundation entries row 25 — data, no entry
- Foundation entries row 26 — data, no entry
- Foundation entries row 30 — D-466

## Current ranges of the foundation entries (these hold where the *Read* above differs)

- `foundations/decisions.md:6362-6376 D-466`
- `foundations/decisions.md:6279-6297 D-438`
- `foundations/decisions.md:6298-6314 D-448`
- `foundations/decisions.md:5773-5818 D-24`
- `foundations/decisions.md:6098-6134 D-136`
- `foundations/decisions.md:5955-6017 D-132`
- `foundations/decisions.md:11107-11157 D-327`
- `foundations/decisions.md:7251-7308 D-144`
- `foundations/decisions.md:14003-14047 D-478`
- `foundations/decisions.md:13482-13531 D-440`
- `foundations/invariants.md:236-247 content-identifiers`
- `foundations/part_map.md:34-66 simulation`
- `foundations/glossary.md:302-307 wall`

## What to return

As the method gives: your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path.
