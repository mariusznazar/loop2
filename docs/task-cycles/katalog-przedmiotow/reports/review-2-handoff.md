# Handoff — review of slice 2 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it. You review a planned slice, slice 2; you did not make it.
- Range: `f8912f0b..63d6ee607c904a7528e27cff2932eddf4e839957`.
- The executor's report: `.runs/task-cycles/katalog-przedmiotow/reports/executor-2-report.md` (claims to verify).
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- You are read-only: change no tracked file.

## Answers of the start of the cycle and what to check besides

- Trust boundary: yes. This slice changes `src/browser/sim/saved-game.ts` and `src/browser/sim/previous-programs.ts`, a trust boundary the part map names (the load of a saved game and the reader of previous programs take in data from the network and the browser's storage). Check crafted input there: a document of version 15, a previous program with a malformed or unknown former action, a program of version 16 with one of the three verbs and no target or a target of another property.
- Irreversible operation: no.
- The executor's report says it did not read D-206, D-213, D-386 and the part-map entry of the simulation; your selection below holds them, so read them whole.
- The executor changed two test files outside the slice's *Change* (`tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs`), because the version raise broke them.
- The executor did not walk the running product for the pull of previous programs.
- Read the guideline files the selection names whole.

## The slice's section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 2 — The saved game of version 16 and the reader's three translations

- **Goal:** `SAVED_GAME_VERSION` is 16, since the action of a program now carries a target (Choice C4): the document of the current version in `tests/sim/saved-game.test.mjs` is written anew in the shape of version 16, with the three actions with their targets, the document of version 15 stays among the old ones and is refused as another version, and the comment over the document says that no saved game state of version 16 is on any server yet, so the later slices of this change rewrite it with no further rise. The reader of previous programs, `src/browser/sim/previous-programs.ts`, translates in a document up to version 15 `{ kind: "eat" }` into „Zjedz — Jagoda”, `{ kind: "feedCampfire" }` into „Zasil — Patyk” and `{ kind: "lightItem" }` into „Zapal — Patyk”, each with the item `FORMER_ACTION_ITEMS` gives (Slice 1 added `eat: "berry"`, `feedCampfire: "stick"`, `lightItem: "stick"`), before the check of the program editor, which still alone accepts the program; a program of version 16 holding one of the three with no target is skipped and named. This makes true D-401 and the *Verification* of D-443 as Foundation entries rows 3 and 4 changed them. The cases of `tests/sim/previous-programs.test.mjs` hold each translation, the bound of the version and the hostile values, as the cases of „Uderz — patyk” do; `tests/sim/saved-game-suppression.test.mjs` names the three with their targets. The table of trust boundaries of `guidelines/testing.md` names, at `src/browser/sim/saved-game.ts`, the case refusing the document of version 15 and, at `src/browser/sim/previous-programs.ts`, the cases of the three translations (Foundation entries row 21). Start from the case refusing version 15 and the case of the translation of `eat`, written first.
- **Change:** `src/browser/sim/previous-programs.ts` · `src/browser/sim/saved-game.ts` · `tests/sim/previous-programs.test.mjs` · `tests/sim/saved-game.test.mjs` · `tests/sim/saved-game-suppression.test.mjs` · `guidelines/testing.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-saved-game.md` · `.runs/task-cycles/katalog-przedmiotow/task.md:44-44` To do · `.runs/task-cycles/katalog-przedmiotow/task.md:133-137` Questions to settle · `.runs/task-cycles/katalog-przedmiotow/task.md:168-168` Context · `.runs/task-cycles/katalog-przedmiotow/task.md:242-257` Settlements to record · Foundation entries, row 3 · Foundation entries, row 4 · `foundations/decisions.md:4320-4338` D-401 · `foundations/decisions.md:8689-8710` D-443 · `foundations/decisions.md:3918-3970` D-206 · `foundations/decisions.md:688-732` D-213 · `foundations/decisions.md:4269-4287` D-386 · `foundations/invariants.md:1048-1057` save-version · `foundations/invariants.md:1378-1387` previous-save-programs-reader · `foundations/part_map.md:34-65` simulation · `src/browser/sim/data/items.ts:244-258` (FORMER_ACTION_ITEMS and its comment) · `tests/sim/saved-game.test.mjs:100-175` · `tests/sim/saved-game.test.mjs:1500-1560` · `tests/sim/saved-game.test.mjs:1660-1830` · `tests/sim/saved-game.test.mjs:2330-2370`
- **Model:** cheaper
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts` and `src/browser/sim/previous-programs.ts`
- **Checks:** `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/previous-programs.test.mjs` · `npm test -- tests/sim/saved-game-suppression.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/saved-game-spells.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1

Rows of the task's *Settlements to record* that the section above names:
- row 3 — Tarcza w drugiej ręce zmniejsza obrażenia od ciosu stworzenia.
- row 4 — Odzież i osłony są sztukami z własnymi liczbami, jak broń; łup, z którego się wytwarza, jedzenie, opał i okłady są liczone w sztukach.

Where the section above writes "Foundation entries row N" or "Foundation entries, rows N", it means the plan's table below, not the rows of *Settlements to record* listed here, which stand because the row check asks for every row number. Only "Settlements row N" names a row listed here.

## The rows of the plan's *Foundation entries* the slice rests on, word for word

Rows 1 to 18 are written (commits `81bfa931..c8bbbed1`), with the decision lines of the tests that quote a sentence they change. In the plan's table below, `shirt` and `wool` may be read as the icons `poncho` (delapouite) and `paw` (lorc), which replaced them.

| 3. D-401 — the reader translates „Zjedz — jagoda” into „Zjedz — Jagoda”, „Zasil — ognisko” into „Zasil — Patyk” and „Zapal — patyk” into „Zapal — Patyk” beside „Uderz — patyk”, and its *Verification* holds the three translations and the bound of version 15 | decision (changed) | Settlements row 7; Choice C1 | Slice 2 |
  - written as: D-401
| 4. D-443 *Verification* — a program of a previous save holding „Zjedz — jagoda”, „Zasil — ognisko” or „Zapal — patyk” read with the action translated, „Zjedz — jagoda” no longer among the kinds of today that keep their kind | decision (changed) | Settlements row 10 | Slice 2 |
  - written as: D-443
| 21. `guidelines/testing.md`, table of trust boundaries — the case refusing version 15 and the cases of the three translations; the refusal cases of the pieces of each kind | guidelines: testing | save-version · previous-save-programs-reader | Slices 2, 19 |
  - written as: guidelines, no entry

## Passages of the task the slice's *Read* names, word for word

### `.runs/task-cycles/katalog-przedmiotow/task.md:44-44` To do

5. Trzy dawne czynności — „Zjedz — jagoda”, „Zasil — ognisko” i „Zapal — patyk” — stają się czasownikami z celem, którego cele wynikają z właściwości przedmiotów w danych gry (D-443): jedzenia, opału i rzeczy do zapalenia, tak że każde nowe jedzenie, opał i rzecz do zapalenia jest celem samą zmianą danych; razem z nimi zmieniają się decyzje, które je nazywają (*Decisions in play*). „Szybki posiłek” i „Szybka ręka” działają na przepisaną czynność z każdym jej celem (pytanie Q4). „Zapal — ognisko” zostaje osobnym rodzajem, bo ognisko nie jest przedmiotem (`src/browser/sim/data/campfire.ts`: „The campfire is no item of the backpack.”), tak jak „Idź — ognisko” obok „Idź — {rzecz}”. Cel pisze się tak, jak wybór celu pisze go dziś, wielką literą (`src/browser/view/item-target-pick.ts`, `targetName`), np. „Zjedz — Jagoda”, „Zasil — Szczapa”. Odmowa przepisanej czynności idzie za wzorem czasownika z celem z D-380: powód stanu przed brakiem („tu nie płonie ognisko”), a brak celu w plecaku — „brakuje 1 × {rzecz}” zamiast „brak opału: patyk”. Skutki „Oszczędnego dorzucania” i „Mocniejszego zwoju” działają już na każdy opał i każdy przedmiot leczący (`src/browser/sim/run.ts`, dorzucanie; `src/browser/sim/skills.ts`, `healingOf`), ale ich opisy nazywają patyk i opatrunek — „Dłuższe palenie po dorzuceniu patyka” z podglądem od 20 minut patyka i „Opatrunek leczy więcej.” (`src/browser/sim/data/skills.ts`) — więc cykl poprawia te opisy i podgląd tak, żeby mówiły prawdę przy szczapach i okładzie. Zestaw zwykłych czynności się zmienia, więc wersja zapisanego stanu gry rośnie (`guidelines/coding-saved-game.md`; D-206), a programy wzorcowe przyrządu balansu (`tests/sim/reference-programs.mjs`) i programy testów cykl przepisuje na nowe czynności w kodzie. Wciąganie programów z poprzedniego zapisu (D-401) przekłada dawną czynność na nową z tym samym przedmiotem jako celem — „Zjedz — jagoda” na „Zjedz — Jagoda”, „Zasil — ognisko” na „Zasil — Patyk”, „Zapal — patyk” na „Zapal — Patyk” — i dopiero potem sprawdza program sprawdzeniem edytora, jak dziś (pytanie Q9): tabelę przekładu w czytniku programów (`src/browser/sim/previous-programs.ts`) wnosi zadanie 9 z wierszem „Uderz — patyk”, a to zadanie dopisuje do niej swoje trzy wiersze, z testami; zmieniają się D-401 i zdanie sprawdzenia D-443 (*Decisions in play*).

### `.runs/task-cycles/katalog-przedmiotow/task.md:133-137` Questions to settle

- Q9. Co wciąganie programów z poprzedniego zapisu (D-401) robi z programem, który ma dawną czynność „Zjedz — jagoda”, „Zasil — ognisko” albo „Zapal — patyk”? Czytnik przyjmuje program tylko przez sprawdzenie edytora, a po przepisaniu tych rodzajów nie ma. Pytanie zadano raz dla zadań 9 i 11, dla czterech rodzajów, które przepisuje runda („Uderz — patyk” w zadaniu 9), jako pytanie kanoniczne tej rozmowy, połączone z `.runs/project-refinement/kamien-i-tluk.md` Q11; w drugim pakiecie litery dróg stały zamienione wobec tej rozmowy — przekład był drogą a.
  - Answer: przekład (w drugim pakiecie droga a) — „Czytnik przekłada dawną czynność na nową z tym samym przedmiotem jako celem — „Uderz — patyk” na „Uderz — Patyk”, „Zjedz — jagoda” na „Zjedz — Jagoda”, „Zasil — ognisko” na „Zasil — Patyk”, „Zapal — patyk” na „Zapal — Patyk” — i dopiero potem sprawdza program jak dziś. Zadanie 9, które scala się pierwsze, wnosi tabelę przekładu z jednym wierszem, a zadanie 11 dopisuje do niej swoje trzy.” Koszt, który pytanie podało: „mała tabela przekładu w czytniku (`src/browser/sim/previous-programs.ts`) i jej testy; zdanie w D-401, że czytnik przekłada rodzaje czynności, które zmiana gry przepisała; zmiana zdania sprawdzenia D-443 („a program of every kind of action of today, as a previous save of version 9 holds it, read and appended with exactly its content”); tabela zostaje w kodzie, dopóki poprzedni zapis może pochodzić ze starej wersji. Cofnięcie: tanie.” Słaby punkt, który pytanie podało: „D-401 czyta programy ściśle i dziś świadomie pomija program z czynnością, której dane już nie mają; przekład to pierwszy wyjątek — czytnik zaczyna tłumaczyć starą treść, krok w stronę tego, co D-401 odrzuca jako „a lenient load of a saved game state of an older version — a migration by another name”, choć przekład czyta tylko programy, nie stan gry; a każda następna zmiana, która przepisze dawną czynność, dopisze wiersz do tabeli”. Część rozstrzyga cytat z fundamentu — tak, jak produkt jest dziś, czytnik pomija taki program: D-401: „accepts the program of an item only through the check the program editor uses, skips every other item and goes on”; *Rationale*: „a program of an older version may lack what the game has since required, such as a trip plan, or may name an action or an item that the game's data no longer holds, and one refused program must not refuse the rest”; cel przycisku w tym samym *Rationale*: „a raising of the version should cost the player the shape of the game, not the programs”.
  - Not chosen:
    - czytnik zostaje, jaki jest: program z dawną czynnością jest pominięty i wymieniony w zdaniu przy przycisku (w drugim pakiecie droga b, w pytaniu Q9 tej rozmowy droga a) — „Koszt: zmiana testów, które dziś oczekują dawnych rodzajów, i zdania sprawdzenia D-443 bez nich; D-401 bez zmian. […] Czego brakuje celowi przy b: po aktualizacji nie odzyskujesz prawie żadnego programu, a resztę piszesz od nowa — wbrew temu, po co jest przycisk”; cofnięcie tanie, „dopóki poprzedni zapis trzyma stary dokument; po kolejnym podniesieniu wersji albo „Zacznij od zera” te programy przepadają (D-401)”.
  - Source: Mariusz przez doradcę dnia, 2026-11-29, drugi pakiet rundy, pozycja 1 (`katalog-przedmiotow.md`, tura 26; treść pozycji: `kamien-i-tluk.md`, tura 27): „1 a”; cytaty: `foundations/decisions.md` przy 71cb1f1c (sha256 d200a20685e0), D-401 pierwszy akapit, *Rationale* i *Rejected*, D-443 *Verification*.

### `.runs/task-cycles/katalog-przedmiotow/task.md:168-168` Context

- Wciąganie programów z poprzedniego zapisu czyta programy osobnym czytnikiem, `src/browser/sim/previous-programs.ts`, i przyjmuje każdy tylko przez sprawdzenie edytora (D-401, niezmiennik `previous-save-programs-reader`); test tego niezmiennika oczekuje dziś programu z każdym rodzajem czynności, „lightItem”, „feedCampfire” i „eat” wśród nich (`tests/sim/previous-programs.test.mjs`, D-443 *Verification*). Zadanie 9 przepisuje w ten sam sposób „Uderz — patyk”. Przekład z pytania Q9 stoi przed sprawdzeniem edytora, więc zdanie niezmiennika „accepts each program only through the check of the program editor” zostaje prawdą bez zmiany.

### `.runs/task-cycles/katalog-przedmiotow/task.md:242-257` Settlements to record

## Settlements to record

Candidates: 10 shown, 10 accepted — 2026-11-29

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Pobita napaść zostawia łup z danych stworzenia — z każdego wilka 1 skórę i 1 kieł, z niedźwiedzia 1 futro, zawsze — liczony w sztukach, który przychodzi sam, przy pobiciu, bez nowej czynności, i trafia do plecaka; czego plecak nie zmieści, przepada, a kronika podaje łup i to, co przepadło, własnym wpisem. | decision | pytania Q1 i Q8 (ich *Not chosen*) — wybór Mariusza | czy łup zbiera czynność gracza, czy przychodzi sam, czy jest sztuką z liczbami, czy materiałem liczonym w sztukach, czy idzie do plecaka, czy poza nim, i co, gdy brak na niego miejsca |
| 2 | Noszona odzież spowalnia wychładzanie ciała. | sentence of D-58 | pytanie Q1 (jego *Not chosen*) — wybór Mariusza | czy ciało dalej stygnie zależnie tylko od powietrza mapy |
| 3 | Tarcza w drugiej ręce zmniejsza obrażenia od ciosu stworzenia. | sentence of D-144 | pytanie Q1 (jego *Not chosen*) — wybór Mariusza | czy osłona działa na cios stworzenia, czy tylko stoi w miejscu wyposażenia |
| 4 | Odzież i osłony są sztukami z własnymi liczbami, jak broń; łup, z którego się wytwarza, jedzenie, opał i okłady są liczone w sztukach. | sentence of the entry „Which items are single pieces with numbers of their own?” (zapisuje go zadanie 10) | pytanie Q5 (jego *Not chosen*) — wybór Mariusza | jak oznaczyć w danych kolejną rzecz noszoną albo kolejne jedzenie |
| 5 | Wytwarzanie i używanie przedmiotu rozwija istniejące drzewo jego rodzaju — jedzenie „Jedzenie”, leczenie „Opatrywanie małych ran”, broń „Walka bronią jednoręczną”, opał „Wytwarzanie ogniska”, wytwarzanie broni, narzędzi i odzieży „Wytwarzanie prostych narzędzi” — a katalog nie wnosi nowego drzewa. | decision | pytanie Q4 (jego *Not chosen*) — wybór Mariusza | czy kolejna grupa przedmiotów dostaje nowe drzewo |
| 6 | Odzież zużywa się minutami noszenia w przejściu, a tarcza ciosami stworzenia, które przyjmie; każda pęka po liczbie z danych i znika z miejsca wyposażenia, a licznik trwa z przejścia na przejście i jest liczbą sztuki. | decision | pytanie Q7 (jego *Not chosen*) — wybór Mariusza | czym odmierza się zużycie rzeczy noszonej — ciosami, minutami czy jednym i drugim |
| 7 | Czytnik programów z poprzedniego zapisu przekłada dawny rodzaj czynności, który zmiana gry przepisała na czasownik z celem, na ten czasownik z tym samym przedmiotem jako celem — w tym zadaniu „Zjedz — jagoda” na „Zjedz — Jagoda”, „Zasil — ognisko” na „Zasil — Patyk”, „Zapal — patyk” na „Zapal — Patyk” — zanim sprawdzi program sprawdzeniem edytora. | sentence of D-401 | pytanie Q9 (jego *Not chosen*) — wybór Mariusza; ten sam wybór niesie zadanie 9 dla „Uderz — patyk”, więc cykl, który scala się drugi, znajduje zdanie już zapisane i dopisuje swoje rodzaje bez drugiego wpisu | czy pominąć program z dawną czynnością, jak D-401 czyta dziś |
| 8 | Zużycie odzieży i tarczy gracz widzi tylko na ekranie Postać — na kafelku jej miejsca i w liczbach nad wyborem zajętego miejsca — a wiersz wyposażenia na ekranie przejścia wymienia tylko rękę i kieszenie. | guidelines: styleguide | pytanie Q11 (jego *Not chosen*) — wybór Mariusza | czy dopisać rzeczy noszone z ich zużyciem do wiersza wyposażenia na ekranie przejścia |
| 9 | „Szybki posiłek” i „Szybka ręka” działają na każdy cel swojej czynności: „Szybki posiłek” na „Zjedz” z każdym jedzeniem, a „Szybka ręka” na „Zapal — ognisko” i na „Zapal” z każdą rzeczą do zapalenia. | sentence of D-379 | pytanie Q4 (jego *Not chosen*) — wybór Mariusza („20 a”) | czy gałęzie zostają przy jagodzie i patyku, które wymieniają dziś po nazwie dawnej czynności (`src/browser/sim/data/skills.ts`, `BRANCHES`) |
| 10 | Sprawdzenie D-443 oczekuje, że program z poprzedniego zapisu, który ma „Zjedz — jagoda”, „Zasil — ognisko” albo „Zapal — patyk”, zostaje wczytany z tą czynnością przełożoną na czasownik z tym samym przedmiotem jako celem, a „Zjedz — jagoda” nie stoi już wśród dzisiejszych rodzajów czynności, które zachowują swój rodzaj. | sentence of D-443 | pytanie Q9 (jego *Not chosen*) — wybór Mariusza (drugi pakiet, „1 a”) | czy zdanie sprawdzenia D-443 o programie każdego dzisiejszego rodzaju czynności zostaje bez zmiany, choć trzech z tych rodzajów już nie ma |

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- D-401: `foundations/decisions.md:4320-4337`
- D-443: `foundations/decisions.md:8840-8866`
- D-206: `foundations/decisions.md:3918-3969`
- D-213: `foundations/decisions.md:688-731`
- D-386: `foundations/decisions.md:4269-4286`
- save-version: `foundations/invariants.md:1048-1056`
- previous-save-programs-reader: `foundations/invariants.md:1378-1386`
- simulation: `foundations/part_map.md:34-65`

Files:

- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `guidelines/coding-simulation-module.md` (whole)
- `guidelines/coding-saved-game.md` (whole)
- `src/browser/sim/data/items.ts:244-258` (FORMER_ACTION_ITEMS and its comment)
- `tests/sim/saved-game.test.mjs:100-175`
- `tests/sim/saved-game.test.mjs:1500-1560`
- `tests/sim/saved-game.test.mjs:1660-1830`
- `tests/sim/saved-game.test.mjs:2330-2370`

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run focused checks only.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.

## Working copies

Your directory for working copies is `.runs/review-2/` of the worktree. The rule, word for word:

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

## Report

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/review-2-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return its first line, a one-line check result and the path of the report.
