# Handoff: executor of slice 19 (make-change, "a slice, or the retry of a slice")

You work for the orchestrator of a the-way task cycle, under the user's delegation of intermediate choices to the cycle. Ask the orchestrator, never the human.

- Worktree (work from its root): the task worktree - branch task/spotkanie-rzemieslnika, task base 6dfcbd7e, pin .the-way 52807c1d
- Your slice's base: 2d0e04a7e93a1d57d3b415050bf4aa3898af6185
- Method: `.the-way/task-cycle/change/SKILL.md`; read it whole, and a file it names only when that step comes.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-19-report.md` - this absolute path; every file you write or edit, source files included, lies under the worktree: begin each path of Read, Edit and Write with the worktree's path, never under the main checkout `` outside `.runs/worktrees/`, nor `.runs/`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md`, `plan.md`, `task.md` or other files of the record directory: what you need of them stands below.
- Your directory for working copies: `.runs/executor-19/`
- Commit by explicit paths, messages in English in the form of the repository's commits. Do not push.
- Limits of the human: never run the full gate (`npm test` with no file argument) nor a full `progression` measurement; run a long command in the background. Focused checks only.
- Before each commit run, besides your slice's checks, `npx prettier --check` and `npx eslint` on the files you changed, and `python -B .the-way/elements/common/foundation_check.py` (a line `decision:` of a test must quote from the start of a sentence).
- Where you add an import, a test's included, run `npm test -- tests/invariants/test_cross_part_imports.py`; after your last edit run `npm test -- tests/quality/test_quality_invariants.py`.
- The foundation entries of the change are already written (they stand ahead of the code). Read each one your slice names, whole, at the range below; ranges of code and tests in the plan's section are those of the task base, find them again by their names.

## Your section of the plan, word for word

### Slice 19 — the band and the chronicle say „Poznano: {archetyp}”

- **Goal:** The text of a discovery that holds an archetype says „Poznano: rzemieślnik.”, with the word from the data, after „Odkryto: …” and before „W regułach można teraz sprawdzić: …”, each sentence closed with a full stop; alone it is the whole text. The chronicle's entry holds the same text (Foundation entries, row 27). The game writes no program rule at it. The running product makes no such discovery before slice 20, in which exploring meets the craftsman; slice 20 takes the walk over, with this requirement of the task: *To do* 4, the text of the band and of the chronicle.
- **Change:** `src/browser/view/status-row.ts` · `tests/view/archetype-band.test.mjs`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:30-30` To do, point 4 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:54-54` To do, point 14 · `foundations/decisions.md:8805-8881` D-122, changed by Foundation entries, row 27 · `foundations/decisions.md:13171-13191` D-345, changed by Foundation entries, row 27 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:217-217` How does an archetype come into the game? · `src/browser/view/discovery-band-text.ts` · `src/browser/view/chronicle-entries.ts` · `tests/view/status-row.test.mjs` · `tests/sim/understanding-fixture.mjs`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/archetype-band.test.mjs`, written first, failing: alone, with other things, in the chronicle · `npm test -- tests/view/status-row.test.mjs` · `npm test -- tests/view/discovery-band.test.mjs` · `npm test -- tests/view/chronicle.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `npm run build`
- **Depends on:** Slice 10 · Foundation entries, row 27


## Foundation entries, current ranges

- D-122: foundations/decisions.md:8858-8937
- D-345: foundations/decisions.md:13270-13291
- Foundation entries, row 27: D-122, foundations/decisions.md:8858-8937
- Foundation entries, row 27: D-345, foundations/decisions.md:13270-13291

## Passages of the task and the spec your Read names, word for word

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:30-30 To do, point 4

4. Nowa gra ma w Zrozumieniu maga, a rzemieślnik wchodzi do Zrozumienia, gdy eksploracja odsłoni kafelek, na którym stoi jego postać, na mapie, której dane go tam stawiają: na Zboczu, mapie, która otwiera Zbocze — grań (Q3 a; tymczasowo — zadanie 5 ją mierzy i potwierdza albo przestawia rzemieślnika). Szczeble Zbocza, Zbocze II i Zbocze III, rzemieślnika nie stawiają: stoją w kolejności wierszy danych map za granią, a wpis „Where does the player meet an archetype?” stawia spotkanie na mapie przed ścianą; szczebel bierze resztę mapy od mapy, która go otwiera (`RungRow` i `composeRung` w `src/browser/sim/data/maps.ts`: „the rest of the map is the opener's”), więc cykl dba, żeby nie wziął też postaci. Rzemieślnik stoi na kafelku, na którym postać przejścia wchodzi na Zbocze (Q12 b): Zbocze ma wejście losowane (`entrance: null`, dane mapy `slope` w `src/browser/sim/data/maps.ts`), więc dane mapy stawiają postać archetypu „na wejściu”, nie na kafelku o stałym numerze. Pierwsze przejście Zbocza jest zawsze ręczne, bo pętla zarobkowa idzie tylko na mapie, którą postać sama rozwiązała (D-490), więc spotkanie przychodzi w pierwszym przejściu Zbocza, o ile program odsłoni kafelek wejścia, zanim z niego zejdzie — tak robią programy wzorcowe Zbocza, w których „Eksploruj” stoi przed regułami ruchu (`tests/sim/reference-programs.mjs`, grupa „Zapasy”); program, który na wejściu najpierw wędruje, schodzi z niego bez odsłonięcia, a wtedy gracz może rozwiązać Zbocze i stanąć przed granią, nie spotkawszy rzemieślnika, i spotka go w kolejnym ręcznym przejściu Zbocza, które odsłoni wejście (słaby punkt przyjęty z Q12 b). Spotkaniem jest każde odsłonięcie kafelka rzemieślnika w ręcznym przejściu — przez „Eksploruj” (z gałęzią „Zwiad” także sąsiednich kafelków, D-198) i przez czar „Wyczuj”, który odsłania kafelki z wyczuwanym zasobem, także ten, na którym postać stoi (`src/browser/sim/spells.ts:108-140`) — tak jak dziś każde odsłonięcie dokłada do Zrozumienia przedmioty leżące na kafelku, bez względu na to, co je dało (D-121; `tileHoldings` w `src/browser/sim/understanding.ts`, 6dfcbd7e), bo definicja każe trafić na rzemieślnika „eksploracją, jak dziś odkrywa przedmiot” (*In scope* 1). Słowa wpisu „when exploring reveals a tile” obejmują każde z tych odsłonięć według decyzji: D-25 mówi, że „Wyczuj” odsłania kafelek „with the discoveries of an exploration”, a D-198, że z gałęzią „Zwiad” „exploration reveals the current tile and its neighbours together”. Gdyby liczyło się samo „Eksploruj”, kafelek odsłonięty przez „Wyczuj” zostawiłby rzemieślnika nie poznanego do końca przejścia, bo „Eksploruj” działa tylko na kafelku jeszcze nie odsłoniętym (`explored` w `src/browser/sim/run.ts`). Przejście staje jak przy każdym odkryciu (D-122), a pasek odkrycia i wpis kroniki mówią „Poznano: rzemieślnik” (projektowany wpis „How does an archetype come into the game?”, D-345); w pasku minuty, w której odkryto też inne rzeczy, to zdanie stoi po „Odkryto: …”, a przed „W regułach można teraz sprawdzić: …”, każde zdanie zamknięte kropką, jak części paska łączy dziś `discoveryText` (`src/browser/view/status-row.ts`), a gra nie dopisuje przy tym odkryciu reguły programu (zdanie o dopisanej regule ma tylko pierwsze zimno, `src/browser/view/discovery-band-text.ts`). Przejścia pętli zarobkowej (D-249) i ocena programu na 12 ziarnach (`judgeOnSeeds` w `src/browser/sim/judging.ts`) niczego nie odkrywają, więc rzemieślnika spotyka się tylko w ręcznym przejściu. Archetypy stają się szóstą listą Zrozumienia i odkrycie dokłada archetyp na jej koniec, jak na końce pięciu dzisiejszych list (D-531, niezmiennik `understanding-order`); na tej kolejności stoi kolejność poznania w wyborze archetypu (punkt 6).

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:54-54 To do, point 14

14. Każdy archetyp ma w danych, obok nazwy, słowo, którym stoi w zdaniach gry — mag „mag”, rzemieślnik „rzemieślnik” — a nazwa „Mag żywiołów” zostaje na kafelku „+ nowa postać”, na karcie postaci w Siedzibie i na ekranie Postać (Q10 b). Zdania gry, które nazywają archetyp — pasek odkrycia i wpis kroniki „Poznano: rzemieślnik” (punkt 4), powód „robi to {archetyp}” (punkt 3) i teksty śmierci i walki (punkt 15) — biorą to słowo z danych. Niezmiennik `content-identifiers` i jego test (`tests/sim/content-identifiers.test.mjs`) obejmują także to słowo, tak jak dziś nazwę z danych, tak żeby słowo wpisane wprost w plik widoku, np. „robi to mag”, nie przeszło testu — także z wielką pierwszą literą, bo tak słowo zaczyna zdanie (punkt 15): test, który szuka słowa z wielkością liter z danych, nie złapałby „Mag zamarzł” ani „Mag odskakuje”, które dziś stoją wprost w `src/browser/view/now-lines.ts` i `src/browser/view/combat-line.ts`, a jedyne „mag” małą literą poza danymi stoi w komentarzu (`judging-lines.ts`, `deathWords`); test danych archetypów sprawdza nowe pole.

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:217-217 How does an archetype come into the game?

- **(new) — How does an archetype come into the game?** — „The mage stands in the Understanding from the start of a new game, and another archetype enters it when exploring reveals a tile on which a figure of that archetype stands, on a map whose data place the figure there; the map run stops as at every discovery (D-122). From then on the player picks, when creating a character, any archetype the Understanding holds, for the whole account. The band of that discovery reads „Poznano: {archetyp}”.”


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
