# Handoff: executor of slice 8, task pierwsze-narzedzie

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human, and never label an answer as the human's approval. Your stage is the executor of one slice: make this slice alone, commit it by path, and return before any review.

- Worktree: `the task's worktree` — work from its root. Branch `task/pierwsze-narzedzie`.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant: "a slice, or the retry of a slice".
- Slice 8. Base of the slice: `85668c2ebd9ed4f03c9badaa985f22fcdf8a924a`. Head you start from: `85668c2ebd9ed4f03c9badaa985f22fcdf8a924a`.
- Frozen task: `docs/task-cycles/pierwsze-narzedzie/task.md` (sha256 8e29635210a1200e). Plan: `docs/task-cycles/pierwsze-narzedzie/plan.md`. Spec: none. Read of both only what stands below or what *Read* names.
- Trust boundary of the task: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`. The plan marks no risk on this slice.
- Operation that cannot be undone: none.
- Report: `docs/task-cycles/pierwsze-narzedzie/reports/executor-8-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-8/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them.
- This computer is low on memory. Run the focused checks of the slice, one command at a time; never the whole suite (`npm test` with no file), and no test in the background beside another.
- The dependencies of the worktree are installed.

## Notes of the orchestrator

- The entries your goal makes true (D-387, D-374, `action-duration-minimum`, D-23, D-145, D-457, D-451) stand as the foundation step wrote them; you write no foundation entry. D-23 records `narrows D-474` for the toporki in the pockets: the gathering takes the toporek of the first pocket that holds one, whatever order they came in.
- Slices 1 to 7 are made. `finishGathering` stands in `src/browser/sim/gathering.ts` (slice 1). The data give a tool the numbers `tool` (`shortening`, `uses`) and `serves` (`verb`, `target`) (slice 2); the toporek's row stands under the identifier `stoneHatchet` (slice 3). The saved game is of version 17 (slice 6).
- The foundation step's guess, not checked in code: with the draws of the toporek and the thresholds of „Wytwarzanie prostych narzędzi”, no made toporek shortens a gathering by its whole 10 minutes, so a case of the floor of one minute with a toporek needs a piece laid in the test.
- At the head you start from, `python -B .the-way/elements/common/foundation_check.py` exits 1 with 2 errors, the quotation of D-374 in `tests/sim/skills.test.mjs` and `action-duration-minimum` with no citing file changed. Both are yours.
- Content of the simulation outside `src/browser/sim/data/` names no item by its identifier or name (invariant content-identifiers): read the tool and its use from the rows.

## Your section of the plan, word for word (from `plan.md`)

### Slice 8 — gathering sticks with the toporek

- **Goal:** Makes true D-387's sentences of rows 1 and 16, D-374 and the invariant `action-duration-minimum` (row 2), D-23 (row 6), D-145 (row 3), D-457 (row 7) and D-451, all standing as written before Slice 1.
  - **Which tool a use takes:** a new simulation module, `src/browser/sim/tools.ts` (Choices, row 11), holds the tool a use takes: the first pocket, in the order of the pockets, that holds a piece of a tool whose data name that verb and target (row 6).
  - **One computation of an action's minutes:** the simulation's one computation of the minutes of one carrying out of an action (today `actionMinutes` in `src/browser/sim/skills.ts`) takes the character's gear and the action's target beside its skills. It takes the minutes of that tool off beside those of the bought branches, before the one floor of one game minute (Choices, row 9; rows 1, 2, 16).
    - The run (`startActivity` in `src/browser/sim/run.ts`) calls it with the character of the map run.
    - No other place of the simulation applies the tool's minutes, and the view reads the same computation (Slice 9).
    - The imports form no cycle.
  - **What stays unchanged:** the chance of „Zbierz — Patyk”, its pieces, „Wprawne oko”, „Pełna garść”, „Obchód — Patyk” and the gathering of other resources.
  - **Wear and break** (in the module of Slice 1):
    - each finished „Zbierz — Patyk” with such a piece, hit or miss, adds one use to its wear;
    - the piece whose wear reaches its uses breaks and leaves its pocket;
    - the simulation then returns one event of the break that names the item, in the game minute that gathering ends, after the end of the activity (Choices, row 10);
    - the wear lasts from map run to map run with the piece (row 3).
  - **Without such a piece**, the gathering is as today and takes nothing from the backpack (row 7).
  - **Tests:**
    - a new test file, `tests/sim/hatchet-gathering.test.mjs`, holds the cases;
    - `tests/sim/skills.test.mjs` holds, under `invariant: action-duration-minimum`, a gathering shortened by a toporek that lasts at least one minute, and quotes D-374 as it stands;
    - a case of `tests/sim/hatchet-gathering.test.mjs` holds that the lowest end of the toporek's interval at the first level is at least 1 minute (row 16).
  - **Guideline:** the new file gets a row `copy` in `guidelines/coding-simulation-module.md`.
  - **Walk:** the running product shows the shorter gathering and the toporek gone from its pocket after it breaks; this slice walks through those.
  - **Left to later slices:**
    - the time the program editor shows: Slice 9;
    - the words of the wear and the chronicle entry of the break: Slice 10, which walks the requirement of *To do* 6 that this slice leaves to it, the entry „Toporek pękł” at the game minute the gathering ends.
  - **Places the foundation step left:** the comment of `src/browser/sim/skills.ts` (about line 141) on the floor under the duration bonuses states it for bought branches alone, while D-374 now covers a tool too.
- **Change:** `src/browser/sim/tools.ts` · `src/browser/sim/gathering.ts` · `src/browser/sim/run.ts` · `src/browser/sim/skills.ts` · `tests/sim/hatchet-gathering.test.mjs` · `tests/sim/skills.test.mjs` · `guidelines/coding-simulation-module.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:27-33` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:202-210` Settlements to record · `docs/task-cycles/pierwsze-narzedzie/task.md:215-215` Settlements to record ·
  `foundations/decisions.md:6768-6787` D-387 · `foundations/decisions.md:7836-7848` D-374 · `foundations/decisions.md:8532-8587` D-23 · `foundations/decisions.md:7236-7297` D-145 · `foundations/decisions.md:13516-13528` D-457 · `foundations/decisions.md:13425-13440` D-451 · `foundations/decisions.md:6875-6888` D-66 · `foundations/decisions.md:7630-7652` D-193 · `foundations/decisions.md:7717-7732` D-197 · `foundations/decisions.md:13715-13733` D-471 · `foundations/decisions.md:13760-13772` D-474 · `foundations/decisions.md:9297-9320` D-183 · `foundations/decisions.md:5670-5730` D-22 · `foundations/decisions.md:10175-10206` D-293 · `foundations/decisions.md:13559-13570` D-460 ·
  `foundations/invariants.md:968-977` action-duration-minimum · `foundations/invariants.md:187-197` action-in-progress · `foundations/invariants.md:165-175` map-run-repeatability · `foundations/invariants.md:176-186` simulation-randomness · `foundations/invariants.md:226-235` simulation-inputs · `foundations/invariants.md:1428-1437` function-and-file-size ·
  `src/browser/sim/wear.ts:120-191` · `src/browser/sim/data/gear.ts` · `src/browser/sim/program.ts:340-360` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing cases first in `tests/sim/hatchet-gathering.test.mjs`, then `npm test -- tests/sim/hatchet-gathering.test.mjs` · `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/sim/gather.test.mjs` · `npm test -- tests/sim/eating-time.test.mjs` · `npm test -- tests/sim/first-map-balance.test.mjs` · `npm test -- tests/invariants/test_action_in_progress.py` · `npm test -- tests/invariants/test_map_run_repeatability.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Slice 4 · D-387 · D-374 · `action-duration-minimum` · D-23 · D-145 · D-457

Rows of the task's *Settlements to record* that the section above names:
- row 1 — „Zbierz — Patyk” z toporkiem w kieszeni trwa krócej o liczbę egzemplarza toporka, a szansa, liczba sztuk, „Wprawne oko”, „Pełna garść”, „Obchód — Patyk” i zbieranie innych surowców zostają bez zmiany.
- row 2 — Czynność skrócona kupionymi gałęziami albo narzędziem trwa co najmniej minutę gry.
- row 3 — Każde ukończone „Zbierz — Patyk” z toporkiem w kieszeni, udane albo chybione, zabiera egzemplarzowi jedno użycie, a egzemplarz, którego zużycie dojdzie do jego wytrzymałości, pęka i znika z kieszeni; zużycie jest liczbą egzemplarza i trwa z przejścia na przejście.
- row 6 — Gdy kieszenie trzymają kilka toporków, „Zbierz — Patyk” bierze toporek z kieszeni najbliżej początku, która go trzyma, w kolejności kieszeni, w jakiej „Załóż” je wypełnia, także wtedy, gdy nowy toporek trafił do kieszeni bliżej początku niż kieszeń starszego; pozostałe czekają jako zapasowe i działają same, gdy pierwszy pęknie.
- row 7 — Bez toporka w kieszeni „Zbierz — Patyk” zbiera jak dziś i nie bierze toporka z plecaka; toporek trafia do kieszeni tylko regułą „Załóż — Toporek” albo na ekranie Postać.
- row 9 — Pierwszy zebrany kamień odsłania toporek.
- row 10 — Toporek nie ma znaku wiązania, więc „Mocne wiązanie” go nie dotyczy.
- row 11 — Toporek nie ma znaku naprawy: nie jest celem „Napraw — {rzecz}” ani „Odnów — {rzecz}”, a pęknięty zastępuje nowy z przepisu.
- row 16 — Każdy egzemplarz toporka skraca „Zbierz — Patyk” co najmniej o jedną minutę gry, więc najgorszy toporek też daje przewagę: przy wstępnym środku 4 minut przedział losu przy pierwszym poziomie umiejętności wytwórcy nie schodzi poniżej 1 minuty, a zmiana liczb toporka według pytania 4 nie przesuwa dolnego końca przedziału poniżej 1 minuty.

Where your section writes „Choices, row N” (N: 9, 10, 11), it means that row of the plan's *Choices* below, not the row of *Settlements to record* with the same number; the check adds the words of a settlement row by the number alone.

## The plan's *Choices* your section names, word for word

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| 9. One computation of the simulation gives the minutes of an action from its base, verb, target, skills and gear, the tool's minutes taken off beside the branches' before the one floor; the run and the view call it | the tool applied in `startActivity` alone, the view repeating it; the tool's minutes taken off after the floor | none known: the floor holds either way |
| 10. The break of a tool is one new event of the simulation in the game minute the gathering ends, after the end of the activity, naming the item | a wear record kept in the game state | the order of the chronicle's entries in that minute |
| 11. The pick of the tool, its minutes and its wear stand in a new module `src/browser/sim/tools.ts` | in `run.ts` or `skills.ts` | one more file; cheap |

## Read, with the current ranges

Where a range below differs from the one in the section above, the range below holds. A file marked whole is read whole.

- `guidelines/coding.md` — whole
- `guidelines/testing.md` — whole
- `src/browser/AGENTS.md` — whole
- `foundations/decisions.md:6768-6790` D-387
- `foundations/decisions.md:7843-7856` D-374
- `foundations/decisions.md:8541-8595` D-23
- `foundations/decisions.md:7240-7303` D-145
- `foundations/decisions.md:13532-13547` D-457
- `foundations/decisions.md:13437-13451` D-451
- `foundations/decisions.md:6879-6891` D-66
- `foundations/decisions.md:7637-7658` D-193
- `foundations/decisions.md:7724-7738` D-197
- `foundations/decisions.md:13745-13763` D-471
- `foundations/decisions.md:13791-13802` D-474
- `foundations/decisions.md:9306-9328` D-183
- `foundations/decisions.md:5670-5729` D-22
- `foundations/decisions.md:10184-10214` D-293
- `foundations/decisions.md:13583-13594` D-460
- `foundations/invariants.md:968-976` action-duration-minimum
- `foundations/invariants.md:187-196` action-in-progress
- `foundations/invariants.md:165-174` map-run-repeatability
- `foundations/invariants.md:176-185` simulation-randomness
- `foundations/invariants.md:226-234` simulation-inputs
- `foundations/invariants.md:1428-1436` function-and-file-size
- `src/browser/sim/wear.ts:120-191`
- `src/browser/sim/data/gear.ts` — whole
- `src/browser/sim/program.ts:340-360`
- `.claude/skills/loop2-play/SKILL.md` — whole

## Passages of the task, word for word (from `task.md`)

### `task.md:27-33` To do

1. Do gry wchodzi pierwsze narzędzie, toporek, a czynność poza walką, która go używa, to zbieranie patyków, „Zbierz — Patyk” (pytanie 1). Zbieranie działa też bez toporka, jak dziś, a toporek daje w nim tylko przewagę; „Obchód — Patyk” i zbieranie innych surowców toporka nie używają (pytanie 2, punkt 4.1).
2. Toporek jest rodzajem trzymanym egzemplarzami samym znacznikiem w danych (dokument zadania 10, *Settlements to record*, wiersz 1: „kolejny rodzaj trzymany egzemplarzami dochodzi samą zmianą znacznika w danych”). Obie liczby, które dane gry dają toporkowi — o ile minut skraca zbieranie i wytrzymałość w użyciach — są liczbami egzemplarza z umiejętności wytwórcy i z losu, mechanizmem zadania 10: liczba rodzaju w danych jest środkiem przedziału, z którego los wybiera liczbę egzemplarza, a każdy poziom ponad pierwszy umiejętności, którą rośnie wytworzenie toporka, przesuwa przedział w górę o premię z danych (dokument zadania 10, pytania 2, 3 i 8). Zużycie, czyli ile użyć egzemplarz już zniósł, jest liczbą egzemplarza (tamże, pytanie 2).
3. Toporek powstaje przepisem czynności „Wytwórz” (D-443): 1 kamień, 1 patyk, 1 sznur, 15 minut gry — jak tłuk (pytanie 2, punkt 2). Nie ma znaku wiązania, więc gałąź „Mocne wiązanie” go nie dotyczy (tamże). Jego wytwarzanie rozwija drzewo „Wytwarzanie prostych narzędzi” i dostaje „Sprawne ręce” tym samym wierszem danych drzewa (pytanie 2, punkt 9). Żaden przepis gry nie wymaga narzędzia (pytanie zmiany planu H1 „Zużycie narzędzia przy wytwarzaniu”).
4. Toporek pasuje do kieszeni pasa (D-456: dane przedmiotu mówią, do którego miejsca pasuje) i nie jest bronią: nie jest celem „Uderz — {rzecz}”, a cios, broń w ręce głównej i tarcza w drugiej ręce zostają bez zmiany (pytanie 2, punkt 3). „Zbierz — Patyk” bierze egzemplarz toporka z kieszeni (D-451). „Załóż — Toporek” wkłada toporek do pierwszej pustej kieszeni tylko wtedy, gdy żadna kieszeń toporka nie trzyma; gdy któraś trzyma, odmawia „już założone: toporek”, tak jak dziś przy miejscu jednej sztuki, także wtedy, gdy wszystkie kieszenie są zajęte, a program idzie do następnej reguły (D-23). „Kieszenie pełne” mówi tylko wtedy, gdy żadna kieszeń toporka nie trzyma i żadna nie jest pusta, a „brakuje 1 × toporek”, gdy kieszeń jest pusta, a toporka nie ma w plecaku. Reguła „Zawsze → Załóż — Toporek” trzyma więc w kieszeniach najwyżej jeden toporek, a zapas czeka w plecaku i wraca do kieszeni tą samą regułą, gdy toporek pęknie (pytania 6.1 i 8; *Settlements to record*, wiersz 18). Odmowa nie dotyczy rzeczy, które dane gry liczą w sztukach: „Załóż — Opatrunek” i „Załóż” okładu z zadania 11 dalej wypełniają kieszenie jedną po drugiej (D-459, *Verification*). Odmowę wskazuje znacznik „egzemplarzami” z zadania 10: dotyczy każdego przedmiotu kieszeni, którego sztuki mają własne liczby — dziś samego toporka — więc zdania D-458 i D-380 mówią ją ogólnie, „już założone: {rzecz}”, i następny taki przedmiot kieszeni dostaje ją z samych danych (pytanie 9). Na ekranie Postać gracz dalej może przed przejściem włożyć drugi toporek do innej kieszeni: ekran wkłada rzecz ze skrzynki osobną drogą, która odmów „Załóż” nie zna (fakt z kodu na 71cb1f1c: `putOnPiece` w `src/browser/sim/gear.ts`), i tak zostaje. Ten drugi toporek bierze się ze skrzynki, a toporek zrobiony w przejściu trafia do skrzynki tylko z listy „Wynieś” planu wyprawy przy domknięciu przejścia, gdy skrzynka ma wolne miejsce (D-179; fakty z kodu na 71cb1f1c: `putOnPiece` odmawia, gdy skrzynka nie ma sztuki, a „Wytwórz” kładzie wytworzoną sztukę do plecaka, `src/browser/sim/run.ts`). Gdy kieszenie trzymają kilka toporków, zbieranie bierze toporek z kieszeni najbliżej początku, która toporek trzyma, w kolejności kieszeni, w jakiej „Załóż” je wypełnia (D-458: „into the first empty pocket”), także wtedy, gdy gracz włożył nowy toporek do kieszeni bliżej początku niż kieszeń starszego; pozostałe czekają i działają same, gdy pierwszy pęknie (pytanie 2, punkt 3.1; pytanie 7).
5. „Zbierz — Patyk” z toporkiem w kieszeni trwa krócej o liczbę egzemplarza toporka, więc lepszy egzemplarz skraca je bardziej: liczba rodzaju w danych, środek przedziału, to 4 minuty, czyli 6 minut zamiast 10; szerokość przedziału losu i premię za poziom umiejętności wytwórcy ustala cykl, jak przy tłuku (dokument zadania 10, pytanie 3). Czynność trwa co najmniej minutę gry (D-374, rozszerzony o narzędzie). Każdy egzemplarz toporka skraca zbieranie co najmniej o jedną minutę gry, więc najgorszy toporek też daje przewagę: przy wstępnym środku 4 minut przedział losu przy pierwszym poziomie umiejętności wytwórcy nie schodzi poniżej 1 minuty, więc jego połowa ma najwyżej 3 minuty, a cykl, zmieniając liczby toporka według pytania 4, nie przesunie dolnego końca przedziału poniżej 1 minuty. Ta granica trafia do D-387, więc jest wymaganiem gry, którego pilnuje test, a nie wstępną liczbą jak liczby toporka (*Settlements to record*, wiersz 16). Wywód stoi na celu definicji („zużywalnym przedmiotom dającym przewagę”, definicja, *Goal*), na ustawieniu wspólnym pytania 1 („narzędzie daje tylko przewagę”, postawionym przeciw narzędziu wymaganemu) i na tym, że gra liczy minuty czynności w całych minutach (fakt z kodu na 71cb1f1c: `actionMinutes` w `src/browser/sim/skills.ts` odejmuje od minut z danych całe minuty gałęzi), więc najmniejsza przewaga w czasie to minuta; przyjął go Mariusz przez doradcę dnia, 2026-11-30: „3: przyjmuję”. Szansa zbioru, liczba sztuk, „Wprawne oko” i „Pełna garść” zostają bez zmiany (pytanie 2, punkt 4).
6. Każde ukończone „Zbierz — Patyk” z toporkiem w kieszeni, udane albo chybione (D-66), zabiera egzemplarzowi jedno użycie. Wytrzymałość to liczba rodzaju w danych, środek 30 użyć. Gdy zużycie egzemplarza dojdzie do jego wytrzymałości, toporek pęka i znika z kieszeni, a kronika dostaje wpis „Toporek pękł” w minucie gry, w której kończy się to zbieranie. Zużycie trwa z przejścia na przejście (pytanie 2, punkt 5).
7. Bez toporka w kieszeni „Zbierz — Patyk” zbiera jak dziś i niczego samo nie bierze z plecaka; toporek trafia do kieszeni regułą „Załóż — Toporek” albo na ekranie Postać przed przejściem, a wyposażenie zostaje z postacią z przejścia na przejście (D-183) (pytanie 2, punkt 6).

### `task.md:202-210` Settlements to record

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | „Zbierz — Patyk” z toporkiem w kieszeni trwa krócej o liczbę egzemplarza toporka, a szansa, liczba sztuk, „Wprawne oko”, „Pełna garść”, „Obchód — Patyk” i zbieranie innych surowców zostają bez zmiany. | sentence of D-387 | Pytanie 1 (Not chosen: b, c), pytanie 2, punkty 4 i 4.1 (Not chosen tam) — wybór Mariusza | czy toporek skraca czas, czy podnosi szansę zbioru, i czy skraca też „Obchód — Patyk” |
| 2 | Czynność skrócona kupionymi gałęziami albo narzędziem trwa co najmniej minutę gry. | sentence of D-374 | Pytanie 2, punkt 4 a (Not chosen tam) — wybór Mariusza | czy podłoga jednej minuty obejmuje zbieranie skrócone toporkiem z wysokim losem i premią wytwórcy |
| 3 | Każde ukończone „Zbierz — Patyk” z toporkiem w kieszeni, udane albo chybione, zabiera egzemplarzowi jedno użycie, a egzemplarz, którego zużycie dojdzie do jego wytrzymałości, pęka i znika z kieszeni; zużycie jest liczbą egzemplarza i trwa z przejścia na przejście. | sentence of D-145 (pytanie wpisu rozszerza się z broni na broń i narzędzie: zużycie toporka jest tym samym rodzajem zasady co zużycie broni, które zadanie 9 dopisuje do D-145, wiersz 1 jego *Settlements to record*) | Pytanie 2, punkt 5 a (Not chosen tam) — wybór Mariusza | czy chybione zbieranie zabiera użycie i co się dzieje z toporkiem na granicy wytrzymałości |
| 4 | Pęknięcie toporka daje wpis kroniki „Toporek pękł” w minucie gry, w której kończy się zbieranie, które zabrało mu ostatnie użycie. | sentence of D-340 | Pytanie 2, punkt 5 a (Not chosen tam) — wybór Mariusza | w której minucie stoi wpis pęknięcia poza starciem, skoro pęknięcie broni stoi w minucie ciosu |
| 5 | Toporek pasuje do kieszeni pasa i nie jest bronią: nie jest celem „Uderz — {rzecz}”, a cios, broń w ręce głównej i tarcza w drugiej ręce zostają bez zmiany. | sentence of D-456 | Pytanie 2, punkt 3 a (Not chosen: b, c, d) — wybór Mariusza | czy toporek trzyma ręka główna albo druga ręka i czy jest zarazem bronią |
| 6 | Gdy kieszenie trzymają kilka toporków, „Zbierz — Patyk” bierze toporek z kieszeni najbliżej początku, która go trzyma, w kolejności kieszeni, w jakiej „Załóż” je wypełnia, także wtedy, gdy nowy toporek trafił do kieszeni bliżej początku niż kieszeń starszego; pozostałe czekają jako zapasowe i działają same, gdy pierwszy pęknie. | sentence of D-23 (wpis o tym, którego egzemplarza używa czynność) | Pytanie 2, punkt 3.1 a (Not chosen: b, c); pytanie 7 a (Not chosen: b) — wybór Mariusza | czy zbieranie bierze toporek, który skraca najbardziej, albo ten, który trafił do kieszeni wcześniej |
| 7 | Bez toporka w kieszeni „Zbierz — Patyk” zbiera jak dziś i nie bierze toporka z plecaka; toporek trafia do kieszeni tylko regułą „Załóż — Toporek” albo na ekranie Postać. | sentence of D-457 | Pytanie 2, punkt 6 a (Not chosen: b, c) — wybór Mariusza | czy zbieranie bierze toporek z plecaka do pustej kieszeni, jak cios bierze broń, albo czy dodać warunek „Brak w wyposażeniu — Toporek” |

### `task.md:215-215` Settlements to record

| 16 | Każdy egzemplarz toporka skraca „Zbierz — Patyk” co najmniej o jedną minutę gry, więc najgorszy toporek też daje przewagę: przy wstępnym środku 4 minut przedział losu przy pierwszym poziomie umiejętności wytwórcy nie schodzi poniżej 1 minuty, a zmiana liczb toporka według pytania 4 nie przesuwa dolnego końca przedziału poniżej 1 minuty. | sentence of D-387 (beside row 1; it bounds the toporek's number that row 1 puts there, as a requirement of the game that tests hold) | Wywód agenta (*To do* 5), przyjęty: Mariusz przez doradcę dnia, 2026-11-30, „3: przyjmuję” | czy dopuścić przedział losu, z którego wypada toporek, który zbierania nie skraca wcale albo je wydłuża |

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
