# Handoff: executor of slice 20 (make-change, "a slice, or the retry of a slice")

You work for the orchestrator of a the-way task cycle, under the user's delegation of intermediate choices to the cycle. Ask the orchestrator, never the human.

- Worktree (work from its root): the task worktree - branch task/spotkanie-rzemieslnika, task base 6dfcbd7e, pin .the-way 52807c1d
- Your slice's base: 21ea667d32cfdee689ae81f8907cab3dbf141da4
- Method: `.the-way/task-cycle/change/SKILL.md`; read it whole, and a file it names only when that step comes.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-20-report.md` - this absolute path; every file you write or edit, source files included, lies under the worktree: begin each path of Read, Edit and Write with the worktree's path, never under the main checkout `` outside `.runs/worktrees/`, nor `.runs/`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md`, `plan.md`, `task.md` or other files of the record directory: what you need of them stands below.
- Your directory for working copies: `.runs/executor-20/`
- Commit by explicit paths, messages in English in the form of the repository's commits. Do not push.
- Limits of the human: never run the full gate (`npm test` with no file argument) nor a full `progression` measurement; run a long command in the background. Focused checks only.
- Before each commit run, besides your slice's checks, `npx prettier --check` and `npx eslint` on the files you changed, and `python -B .the-way/elements/common/foundation_check.py` (a line `decision:` of a test must quote from the start of a sentence).
- Where you add an import, a test's included, run `npm test -- tests/invariants/test_cross_part_imports.py`; after your last edit run `npm test -- tests/quality/test_quality_invariants.py`.
- The foundation entries of the change are already written (they stand ahead of the code). Read each one your slice names, whole, at the range below; ranges of code and tests in the plan's section are those of the task base, find them again by their names.

## Your section of the plan, word for word

### Slice 20 — exploring meets the craftsman on Zbocze

- **Goal:** The data of the map Zbocze place the craftsman's figure „at the entrance”, on the tile where the map run enters, not on a numbered tile (Foundation entries, row 35); its rungs take the rest of the map from it but not the figure. A manual map run that starts while the Understanding does not know the archetype carries the figure on its entrance tile to its end; a later run does not. Every revealing of that tile in a manual run, by „Eksploruj”, with „Zwiad” too, or by „Wyczuj”, adds the archetype to the end of the Understanding's sixth list and stops the run as every discovery does; an earning loop and the judging meet nobody. The map run stays marked with the figure after the meeting, which slices 21 to 23 draw. The slice makes true what Foundation entries, rows 28-34 say, save the icon on the tile, which slice 21 draws, and the choice at the creation of a character, which slice 24 brings; its test of the order holds six lists. This slice walks through the meeting: the stop, the band and the chronicle's entry, whose text slice 19 left to this walk, *To do* 4. In this slice the plaque of the scene does not show the archetype and nobody stands on the scene; slices 22 and 23 bring that. Limits: only code of the meeting is added, no function is moved or rebuilt, so the pair of identical full `progression` measurements is not needed; the mage of the balance instrument knows every archetype since slice 10, so its stock run does not stop.
- **Change:** `src/browser/sim/data/maps.ts` · `src/browser/sim/understanding.ts` · `src/browser/sim/game.ts` · `tests/sim/archetype-meeting.test.mjs` · `tests/sim/understanding-order.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:30-30` To do, point 4 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:31-31` To do, point 5 (how long the figure stays) · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:46-46` To do, point 12 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:304-304` Settlements to record, item 1 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:305-305` Settlements to record, item 2 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:308-308` Settlements to record, item 5 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:320-320` Settlements to record, item 17 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:217-218` the two projected entries · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:221-222` Glossary — Understanding, the decisions touched · Foundation entries, rows 28 and 29 · Foundation entries, row 34 · `foundations/decisions.md:8573-8612` D-118, changed by Foundation entries, row 30 · `foundations/decisions.md:8614-8645` D-119 · `foundations/decisions.md:8690-8803` D-121 · `foundations/decisions.md:8805-8881` D-122, changed by Foundation entries, row 27 · `foundations/decisions.md:8971-9026` D-128, changed by Foundation entries, row 30 · `foundations/decisions.md:6675-6692` D-51, changed by Foundation entries, row 30 · `foundations/decisions.md:5110-5125` D-531, changed by Foundation entries, row 31 · `foundations/decisions.md:9167-9203` D-25 · `foundations/decisions.md:8133-8147` D-198 · `foundations/decisions.md:10609-10635` D-249 · `foundations/decisions.md:10679-10698` D-490 · `foundations/invariants.md:1188-1196` understanding-order, changed by Foundation entries, row 32 · `foundations/glossary.md:123-128` Understanding, changed by Foundation entries, row 33 · `src/browser/sim/run.ts:1-260` newMapRun · `tests/sim/understanding-fixture.mjs` · `.claude/skills/loop2-play/SKILL.md:23-103` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:403-474` Compose a game state · `.claude/skills/loop2-play/SKILL.md:599-615` End the check
- **Model:** same — the core rule of the change, across the map's data, the run's start and the discovery
- **Risk:** none
- **Checks:** `npm test -- tests/sim/archetype-meeting.test.mjs`, written first, failing: the three ways of revealing, the entrance drawn by the seed, the rungs, a known archetype, an ended run, a loop, the judging, a saved run with the figure · `npm test -- tests/sim/understanding-order.test.mjs` · `npm test -- tests/sim/discovery.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/balance/engine.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py` · `npm run build`
- **Depends on:** Slice 11 · Slice 14 · Slice 19 · Foundation entries, rows 28-34

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Rzemieślnik stoi tymczasowo na Zboczu, mapie, która otwiera Zbocze — grań; zadanie 5 tę mapę mierzy i potwierdza albo przestawia rzemieślnika.
- row 2 — Odsłonięty kafelek, na którym stoi postać archetypu, pokazuje na rysunku mapy ikonę tego archetypu, tę samą co przed nazwą archetypu na ekranie Postać, tak jak ikony przedmiotów, które na nim leżą.
- row 5 — Gdy Zrozumienie zna już archetyp, kafelek jego postaci w kolejnych przejściach go nie pokazuje i nic się na nim nie dzieje.
- row 17 — Postać archetypu stoi na mapie spotkania na kafelku, na którym postać przejścia wchodzi na mapę, więc spotkanie przychodzi w pierwszym przejściu tej mapy, o ile program odsłoni kafelek wejścia, zanim z niego zejdzie.


## Foundation entries, current ranges

- D-118: foundations/decisions.md:8629-8666
- D-119: foundations/decisions.md:8667-8699
- D-121: foundations/decisions.md:8743-8857
- D-122: foundations/decisions.md:8858-8937
- D-128: foundations/decisions.md:9026-9083
- D-51: foundations/decisions.md:6725-6743
- D-531: foundations/decisions.md:5139-5155
- D-25: foundations/decisions.md:9272-9309
- D-198: foundations/decisions.md:8189-8204
- D-249: foundations/decisions.md:10714-10741
- D-490: foundations/decisions.md:10784-10804
- understanding-order: foundations/invariants.md:1187-1196
- Understanding: foundations/glossary.md:123-130
- Foundation entries, row 27: D-122, foundations/decisions.md:8858-8937
- Foundation entries, row 27: D-345, foundations/decisions.md:13270-13291
- Foundation entries, row 28: D-541, foundations/decisions.md:9149-9165
- Foundation entries, row 29: D-542, foundations/decisions.md:9166-9180
- Foundation entries, row 30: D-51, foundations/decisions.md:6725-6743
- Foundation entries, row 30: D-118, foundations/decisions.md:8629-8666
- Foundation entries, row 30: D-128, foundations/decisions.md:9026-9083
- Foundation entries, row 31: D-531, foundations/decisions.md:5139-5155
- Foundation entries, row 32: understanding-order
- Foundation entries, row 33: glossary Understanding
- Foundation entries, row 34: D-543, foundations/decisions.md:9181-9197

## Passages of the task and the spec your Read names, word for word

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:30-30 To do, point 4

4. Nowa gra ma w Zrozumieniu maga, a rzemieślnik wchodzi do Zrozumienia, gdy eksploracja odsłoni kafelek, na którym stoi jego postać, na mapie, której dane go tam stawiają: na Zboczu, mapie, która otwiera Zbocze — grań (Q3 a; tymczasowo — zadanie 5 ją mierzy i potwierdza albo przestawia rzemieślnika). Szczeble Zbocza, Zbocze II i Zbocze III, rzemieślnika nie stawiają: stoją w kolejności wierszy danych map za granią, a wpis „Where does the player meet an archetype?” stawia spotkanie na mapie przed ścianą; szczebel bierze resztę mapy od mapy, która go otwiera (`RungRow` i `composeRung` w `src/browser/sim/data/maps.ts`: „the rest of the map is the opener's”), więc cykl dba, żeby nie wziął też postaci. Rzemieślnik stoi na kafelku, na którym postać przejścia wchodzi na Zbocze (Q12 b): Zbocze ma wejście losowane (`entrance: null`, dane mapy `slope` w `src/browser/sim/data/maps.ts`), więc dane mapy stawiają postać archetypu „na wejściu”, nie na kafelku o stałym numerze. Pierwsze przejście Zbocza jest zawsze ręczne, bo pętla zarobkowa idzie tylko na mapie, którą postać sama rozwiązała (D-490), więc spotkanie przychodzi w pierwszym przejściu Zbocza, o ile program odsłoni kafelek wejścia, zanim z niego zejdzie — tak robią programy wzorcowe Zbocza, w których „Eksploruj” stoi przed regułami ruchu (`tests/sim/reference-programs.mjs`, grupa „Zapasy”); program, który na wejściu najpierw wędruje, schodzi z niego bez odsłonięcia, a wtedy gracz może rozwiązać Zbocze i stanąć przed granią, nie spotkawszy rzemieślnika, i spotka go w kolejnym ręcznym przejściu Zbocza, które odsłoni wejście (słaby punkt przyjęty z Q12 b). Spotkaniem jest każde odsłonięcie kafelka rzemieślnika w ręcznym przejściu — przez „Eksploruj” (z gałęzią „Zwiad” także sąsiednich kafelków, D-198) i przez czar „Wyczuj”, który odsłania kafelki z wyczuwanym zasobem, także ten, na którym postać stoi (`src/browser/sim/spells.ts:108-140`) — tak jak dziś każde odsłonięcie dokłada do Zrozumienia przedmioty leżące na kafelku, bez względu na to, co je dało (D-121; `tileHoldings` w `src/browser/sim/understanding.ts`, 6dfcbd7e), bo definicja każe trafić na rzemieślnika „eksploracją, jak dziś odkrywa przedmiot” (*In scope* 1). Słowa wpisu „when exploring reveals a tile” obejmują każde z tych odsłonięć według decyzji: D-25 mówi, że „Wyczuj” odsłania kafelek „with the discoveries of an exploration”, a D-198, że z gałęzią „Zwiad” „exploration reveals the current tile and its neighbours together”. Gdyby liczyło się samo „Eksploruj”, kafelek odsłonięty przez „Wyczuj” zostawiłby rzemieślnika nie poznanego do końca przejścia, bo „Eksploruj” działa tylko na kafelku jeszcze nie odsłoniętym (`explored` w `src/browser/sim/run.ts`). Przejście staje jak przy każdym odkryciu (D-122), a pasek odkrycia i wpis kroniki mówią „Poznano: rzemieślnik” (projektowany wpis „How does an archetype come into the game?”, D-345); w pasku minuty, w której odkryto też inne rzeczy, to zdanie stoi po „Odkryto: …”, a przed „W regułach można teraz sprawdzić: …”, każde zdanie zamknięte kropką, jak części paska łączy dziś `discoveryText` (`src/browser/view/status-row.ts`), a gra nie dopisuje przy tym odkryciu reguły programu (zdanie o dopisanej regule ma tylko pierwsze zimno, `src/browser/view/discovery-band-text.ts`). Przejścia pętli zarobkowej (D-249) i ocena programu na 12 ziarnach (`judgeOnSeeds` w `src/browser/sim/judging.ts`) niczego nie odkrywają, więc rzemieślnika spotyka się tylko w ręcznym przejściu. Archetypy stają się szóstą listą Zrozumienia i odkrycie dokłada archetyp na jej koniec, jak na końce pięciu dzisiejszych list (D-531, niezmiennik `understanding-order`); na tej kolejności stoi kolejność poznania w wyborze archetypu (punkt 6).

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:31-31 To do, point 5 (how long the figure stays)

5. Co widzi gracz przy spotkaniu (Q4: część 1 b, część 2 x): odsłonięty kafelek, na którym stoi rzemieślnik, pokazuje na rysunku mapy ikonę jego archetypu — tę samą co przed nazwą archetypu w karcie nagłówka ekranu Postać (D-446) — w roli `text-strong`, jak każda ikona tego rysunku (D-512), tak jak pokazuje ikony przedmiotów, które na nim leżą — na wzór ikony ogniska: po ikonach zasobów i po ikonie ogniska, gdy na kafelku stoi ognisko, nigdy przyciemniona (`src/browser/view/terrain-picture.ts:31-36`, `:109`); tabela odkrytych kafelków (zakładka „Teren”, w telefonie zakładka „Plecak”; D-311, D-515) i strona mapy (D-327) go nie wymieniają; w chwili odkrycia scena wypuszcza tę ikonę na plakietce odkrycia jak każdą odkrytą rzecz (D-322), a rzemieślnik stoi na scenie obok postaci w swoich klatkach stania — tak jak przy odkryciu, które daje pierwsza napaść, stworzenie już stoi obok maga — i po „Wznów” odbiega biegiem do prawej krawędzi kadru, jak stworzenie, które odchodzi (D-316). „Obok postaci” znaczy: obok miejsca, w którym scena rysuje postać przejścia w chwili zatrzymania, a nie miejsca, do którego prowadzi ją następna czynność. Różnica jest prawdziwa: w minucie końca „Eksploruj” symulacja od razu zaczyna następną czynność (`finishMinute` w `src/browser/sim/run.ts`), scena bierze jej miejsce za miejsce postaci (`walkStarted` w `src/browser/view/scene-memory.ts`), a zatrzymanie wstrzymuje chód na pierwszej klatce, więc postać widać jeszcze w starym miejscu; przy pierwszej napaści tego nie ma, bo napaść kasuje czynność. Inaczej jest, gdy scena rysuje się po raz pierwszy już w tym zatrzymaniu, np. po wczytaniu gry zapisanej w chwili spotkania: wtedy stawia postać od razu w miejscu następnej czynności (`mageAfter` w `src/browser/view/scene-memory.ts`), więc rzemieślnik stoi obok tego miejsca — zawsze obok tego, w którym scena postać rysuje. Miejsce rzemieślnika daje reguła stworzenia z D-316: po prawej postaci, a gdy tam nie mieści się w kadrze — po lewej; stoją zwróceni do siebie także wtedy, gdy następna czynność prowadzi postać w drugą stronę, a w tę stronę postać odwraca się dopiero po „Wznów”, gdy rusza. Arkusze rzemieślnika patrzą w prawo, jak arkusze maga, a stworzeń w lewo, więc odbija się go odwrotnie niż stworzenie. Gdy w minucie spotkania postać zostaje też napadnięta (na Zboczu wilk, najwcześniej w 241. minucie przejścia, z szansą 0,004 na minutę), stworzenie stoi na swoim miejscu z D-316, a rzemieślnik po drugiej stronie postaci, gdy jego figura mieści się tam w kadrze, a gdy nie — jak przy prawej krawędzi — po tej samej stronie, za stworzeniem; żadna figura nie stoi na drugiej. Gdy w minucie spotkania przejście się kończy, scena pokazuje sam koniec (D-322), bez rzemieślnika. Ikona zostaje na kafelku do końca przejścia, w którym gracz poznał rzemieślnika, także po wczytaniu zapisanej gry w trakcie tego przejścia — ze Zrozumienia, które już go zna, tego się nie odczyta, więc zapisane przejście niesie to samo, a zmiana jego kształtu mieści się w podniesieniu wersji z punktu 11; od następnego przejścia tej mapy kafelek go nie pokazuje i nic się na nim nie dzieje: dane mapy stawiają go tylko w przejściu, które zaczęło się, póki Zrozumienie go nie znało (Q4, część 2 x: „w kolejnych przejściach”).

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:46-46 To do, point 12

12. Fundament dostaje wpisy projektowane, które to zadanie zapisuje (plan, *Projected entries*): „How does an archetype come into the game?”, „Where does the player meet an archetype?”, „Which figure does the scene show?”, zmianę D-271 i hasło słownika „Understanding”, a w tej samej zmianie poprawki decyzji wymienionych przy nich w definicji i zmiany decyzji i niezmienników z odpowiedzi na Q4, Q5, Q6, Q7, Q8, Q9, Q10 i Q11 oraz zmianę D-531 i niezmiennika `understanding-order` na sześć list Zrozumienia (*Decisions in play*); do tego zdanie D-213 o jedynym wyjątku wczytania (Q15 c, punkt 11).

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:304-304 Settlements to record, item 1

| 1 | Rzemieślnik stoi tymczasowo na Zboczu, mapie, która otwiera Zbocze — grań; zadanie 5 tę mapę mierzy i potwierdza albo przestawia rzemieślnika. | data or code: `src/browser/sim/data/maps.ts`, dane mapy Zbocze | Q3 (Not chosen: Las — głębiej, Las — wataha) — wybór człowieka | na której mapie przed granią postawić postać rzemieślnika |

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:305-305 Settlements to record, item 2

| 2 | Odsłonięty kafelek, na którym stoi postać archetypu, pokazuje na rysunku mapy ikonę tego archetypu, tę samą co przed nazwą archetypu na ekranie Postać, tak jak ikony przedmiotów, które na nim leżą. | decision | Q4, część 1 b (Not chosen: a, c) — wybór człowieka | czy kafelek pokazuje ikonę, obrazek czy nic |

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:308-308 Settlements to record, item 5

| 5 | Gdy Zrozumienie zna już archetyp, kafelek jego postaci w kolejnych przejściach go nie pokazuje i nic się na nim nie dzieje. | decision | Q4, część 2 x (Not chosen: y) — wybór człowieka | czy postać albo ikona zostaje na kafelku po spotkaniu |

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:320-320 Settlements to record, item 17

| 17 | Postać archetypu stoi na mapie spotkania na kafelku, na którym postać przejścia wchodzi na mapę, więc spotkanie przychodzi w pierwszym przejściu tej mapy, o ile program odsłoni kafelek wejścia, zanim z niego zejdzie. | data or code: `src/browser/sim/data/maps.ts`, dane mapy Zbocze (postać „na wejściu”, nie numer kafelka) | Q12 b (Not chosen: a, c) — wybór człowieka | kafelek o stałym numerze, który gracz może ominąć, albo warunek rozwiązania Zbocza |

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:217-218 the two projected entries

- **(new) — How does an archetype come into the game?** — „The mage stands in the Understanding from the start of a new game, and another archetype enters it when exploring reveals a tile on which a figure of that archetype stands, on a map whose data place the figure there; the map run stops as at every discovery (D-122). From then on the player picks, when creating a character, any archetype the Understanding holds, for the whole account. The band of that discovery reads „Poznano: {archetyp}”.”
- **(new) — Where does the player meet an archetype?** — „An archetype whose work is the thing a wall asks for is met on a map that stands before that wall in the order of the rows of the game maps' data.”

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:221-222 Glossary — Understanding, the decisions touched

- **Glossary — Understanding** — „The Understanding is the record of the game's actions, items, conditions, creatures, archetypes and character skill trees, each with all its branches (D-195), that the player has discovered, together with the condition „Zawsze”, the action „Eksploruj” and the archetype of the mage, which it holds from the start of a new game.”
- Decyzje, które według definicji zadanie zapisujące te wpisy poprawia w tej samej zmianie (*Touched parts and decisions*, słowo w słowo): „przy „How does an archetype come into the game?”: D-51, D-52 (zakładanie postaci: dochodzi wybór archetypu), D-118 (co Zrozumienie ma od początku gry), D-122, D-345 (pasek i wpis kroniki odkrycia „Poznano: {archetyp}”), D-128 (nowy rodzaj zdarzenia, które odsłania), D-196 (oferta edytora poza przejściem przy dwóch archetypach), hasło słownika „Understanding”” oraz „przy „Which figure does the scene show?” i D-271: D-316, D-318, D-322, D-349, D-366 i pozostałe decyzje sceny, D-445, D-446 (figura i ikona na ekranie Postać), D-389 (pasek Siedziby), D-39, D-40, D-43, D-291 (znak nad głową maga), D-04 (miejsce maga w czasie chodu) — ich zdania o magu nowy wpis czyta dla postaci każdego archetypu, więc zadanie poprawia je tylko tam, gdzie zdanie nie da się tak odczytać; D-272 (miejsca obrazka gry; kafelek mapy — pytanie otwarte); D-314, D-372, D-373, D-415 wywodzą się z D-271 i zostają bez zmiany”. Pytanie otwarte o kafelek mapy rozstrzyga Q4: D-272 zostaje bez zmiany. Od 2026-12-20 D-272 wymienia więcej miejsc figury postaci; każde z nich rysuje ją z arkusza stania archetypu (punkt 8 *To do*).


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
