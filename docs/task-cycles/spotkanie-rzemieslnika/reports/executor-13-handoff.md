# Handoff: executor of slice 13 (make-change, "a slice, or the retry of a slice")

You work for the orchestrator of a the-way task cycle, under the user's delegation of intermediate choices to the cycle. Ask the orchestrator, never the human.

- Worktree (work from its root): the task worktree - branch task/spotkanie-rzemieslnika, task base 6dfcbd7e, pin .the-way 52807c1d
- Your slice's base: 3835da9f8849955cb541b8d4260baeab865307d6
- Method: `.the-way/task-cycle/change/SKILL.md`; read it whole, and a file it names only when that step comes.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-13-report.md` - this absolute path; every file you write or edit, source files included, lies under the worktree: begin each path of Read, Edit and Write with the worktree's path, never under the main checkout `` outside `.runs/worktrees/`, nor `.runs/`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md`, `plan.md`, `task.md` or other files of the record directory: what you need of them stands below.
- Your directory for working copies: `.runs/executor-13/`
- Commit by explicit paths, messages in English in the form of the repository's commits. Do not push.
- Limits of the human: never run the full gate (`npm test` with no file argument) nor a full `progression` measurement; run a long command in the background. Focused checks only.
- Before each commit run, besides your slice's checks, `npx prettier --check` and `npx eslint` on the files you changed, and `python -B .the-way/elements/common/foundation_check.py` (a line `decision:` of a test must quote from the start of a sentence).
- The foundation entries of the change are already written (they stand ahead of the code). Read each one your slice names, whole, at the range below; ranges of code and tests in the plan's section are those of the task base, find them again by their names.

## Your section of the plan, word for word

### Slice 13 — three cells in the body row of a character without nature energy

- **Goal:** In a map run whose character has no nature energy the body row holds temperature, satiety and health, each still a button with its explanation, and no cell „Energia natury” (Foundation entries, rows 19 and 20). On the computer the three stand in one line, equal in width; on the phone temperature and satiety stand side by side and health alone under them, over the whole width. The styleguide's rule of the cards of the body row says so. The mage's row does not change. No new role and no new token value. A new game has no craftsman yet and no control makes one, so the running product does not show this before slice 24, which lets the player create the craftsman; slice 25, the walk of a craftsman, takes the walk over, with these requirements of the task: *To do* 2, the body row, and *To do* 13, the body row.
- **Change:** `src/browser/view/body-row.ts` · `src/browser/view/body-row-cells.tsx` · `src/browser/run-screen.css` · `tests/view/body-row-archetype.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:28-28` To do, point 2 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:47-53` To do, point 13 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:313-313` Settlements to record, item 10 · `foundations/decisions.md:7959-7989` D-178, changed by Foundation entries, row 19 · `foundations/decisions.md:12376-12503` D-337, changed by Foundation entries, row 20 · `foundations/decisions.md:12054-12197` D-311, changed by Foundation entries, row 20 · `foundations/decisions.md:12736-12811` D-450, changed by Foundation entries, row 20 · `foundations/decisions.md:12813-12832` D-509 · `src/browser/run-screen.css:915-1060` the body row and its cells
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/body-row-archetype.test.mjs`, written first, failing · `npm test -- tests/view/body-row.test.mjs` · `npm test -- tests/view/body-row-cells.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `python -B .the-way/elements/common/foundation_check.py` · `npm run build`
- **Depends on:** Slice 12 · Foundation entries, rows 19 and 20

Rows of the task's *Settlements to record* that the section above names:
- row 10 — Wiersz ciała postaci, której archetyp nie ma energii natury, kończy się bez komórki „Energia natury”.


## Foundation entries, current ranges

- D-178: foundations/decisions.md:8014-8050
- D-337: foundations/decisions.md:12482-12609
- D-311: foundations/decisions.md:12163-12306
- D-450: foundations/decisions.md:12840-12912
- D-509: foundations/decisions.md:12913-12933
- Foundation entries, row 19: D-178, foundations/decisions.md:8014-8050
- Foundation entries, row 20: D-337, foundations/decisions.md:12482-12609
- Foundation entries, row 20: D-311, foundations/decisions.md:12163-12306
- Foundation entries, row 20: D-450, foundations/decisions.md:12840-12912

## Passages of the task and the spec your Read names, word for word

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:28-28 To do, point 2

2. Postać bez energii natury (Q7 a): wiersz ciała jej przejścia kończy się bez komórki „Energia natury”, więc ma trzy komórki — temperaturę, sytość i zdrowie — każdą dalej jako przycisk z objaśnieniem (D-509, D-450); warunek „Energia natury poniżej” u takiej postaci nigdy nie jest spełniony. Warunek zostaje w jej repertuarze, jak dziś, bo warunki nie zależą od archetypu, więc reguła z nim nie jest pomijana (D-126 pomija regułę tylko za część warunku spoza repertuaru), tylko jej pasek stoi ciemny, bez powodu (D-308); w liście warunków „którykolwiek” inna część może regułę uruchomić, w liście „wszystkie” — nigdy (D-491). Przykład: „Energia natury poniżej 30 → Jedz” u rzemieślnika nigdy nie rusza. Rozstrzyga o tym archetyp postaci, nie liczba. Pole `natureEnergy` zostaje w stanie przejścia każdej postaci, bo zapisane przejście go wymaga (`MAP_RUN_KEYS` w `src/browser/sim/saved-game.ts`); u rzemieślnika przejście zaczyna się z pełnym 100, jak dziś, ale żaden warunek ani ekran tej liczby nie czyta. Samo 100 nie dałoby „nigdy”: edytor przyjmuje próg od 0 do 100, ale wczytanie bierze z zapisanego programu każdą liczbę (`storedReading` w `src/browser/sim/program-check.ts`; D-213), a warunek porównuje `run.natureEnergy < condition.value`, więc próg 101 byłby spełniony. Przejście nie zna dziś archetypu swojej postaci (`newMapRun` w `src/browser/sim/run.ts` dostaje jej numer, cechy, umiejętności i rzeczy), więc musi dostać to, czy postać ma energię natury — tak samo w przejściu ręcznym, w pętli zarobkowej, w ocenie na 12 ziarnach i w przyrządzie balansu (`startOf` w `balance/engine.mjs`).

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:47-53 To do, point 13

13. Reguły `guidelines/styleguide-browser-view.md`, które opisują zmieniane zachowanie, cykl dostosowuje w tej samej zmianie, bez nowej roli i bez nowej wartości tokenu. Styleguide napisano od nowa po aaa97ac4; przy 6dfcbd7e są to sekcje:
    - „The screen Siedziba” — reguły o otwartym „+ nowa postać” („z polem „Imię nowej postaci”, głównym „Załóż” i pod nimi akcją poboczną „Anuluj””; „„Anuluj” i Escape zamykają kafelek i czyszczą pole”): dochodzi wybór archetypu;
    - „The screen of a map run” — reguła „Karty wiersza ciała stoją w parach, temperatura z sytością i zdrowie z energią natury: w komputerze w jednej linii po równo, w telefonie dwie linie po dwie”: u postaci bez energii natury karty są trzy — w komputerze w jednej linii po równo, w telefonie temperatura z sytością w parze, a zdrowie samo pod nimi, na całą szerokość wiersza; dzisiejszy arkusz dałby w komputerze samemu zdrowiu pół wiersza, bo każda para bierze połowę (`.body-cell-pair` w `src/browser/run-screen.css`, pary w `src/browser/view/body-row-cells.tsx`);
    - ta sama sekcja, reguły sceny, które mówią „mag” („Warstwy sceny od dołu: …”, „Poświata Otuliny …”, „Schylenie zbierającego maga …”): czytają się dla postaci każdego archetypu, a dochodzi rzemieślnik przy odkryciu i jego odejście;
    - „The screen Mapy” — reguła „Wynik oceny” („mag zamarzł”, „mag umarł z głodu” albo „mag zginął w walce”): słowo archetypu ocenianej postaci zamiast „mag” (Q11 a, punkt 15).

    Powodów szarej komórki i wiersza reguły styleguide nie wylicza (odsyła do D-289), a tekstu śmierci w oknie końca już nie podaje, więc tam nic się nie zmienia.

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:313-313 Settlements to record, item 10

| 10 | Wiersz ciała postaci, której archetyp nie ma energii natury, kończy się bez komórki „Energia natury”. | sentence of D-178 | Q7 a (Not chosen: b, c, d) — wybór człowieka | komórkę z zerem, z setką albo żadną |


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
