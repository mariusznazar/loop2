# Handoff: executor of slice 24 (make-change, "a slice, or the retry of a slice")

You work for the orchestrator of a the-way task cycle, under the user's delegation of intermediate choices to the cycle. Ask the orchestrator, never the human.

- Worktree (work from its root): the task worktree - branch task/spotkanie-rzemieslnika, task base 6dfcbd7e, pin .the-way 52807c1d
- Your slice's base: a33a1ddbafc64d1ed54c0e0b359dfb0f106d6606
- Method: `.the-way/task-cycle/change/SKILL.md`; read it whole, and a file it names only when that step comes.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/executor-24-report.md` - this absolute path; every file you write or edit, source files included, lies under the worktree: begin each path of Read, Edit and Write with the worktree's path, never under the main checkout `` outside `.runs/worktrees/`, nor `.runs/`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md`, `plan.md`, `task.md` or other files of the record directory: what you need of them stands below.
- Your directory for working copies: `.runs/executor-24/`
- Commit by explicit paths, messages in English in the form of the repository's commits. Do not push.
- Limits of the human: never run the full gate (`npm test` with no file argument) nor a full `progression` measurement; run a long command in the background. Focused checks only.
- Before each commit run, besides your slice's checks, `npx prettier --check` and `npx eslint` on the files you changed, and `python -B .the-way/elements/common/foundation_check.py` (a line `decision:` of a test must quote from the start of a sentence).
- Where you add an import, a test's included, run `npm test -- tests/invariants/test_cross_part_imports.py`; after your last edit run `npm test -- tests/quality/test_quality_invariants.py`.
- The foundation entries of the change are already written (they stand ahead of the code). Read each one your slice names, whole, at the range below; ranges of code and tests in the plan's section are those of the task base, find them again by their names.

## Your section of the plan, word for word

### Slice 24 — the choice of the archetype on „+ nowa postać”

- **Goal:** Where the Understanding knows more than one archetype, the open tile „+ nowa postać” holds a choice from the shared cells of a pick, one for each known archetype, with its icon and name, in the order of the list, the first chosen at the start; with one archetype the tile looks as today (Foundation entries, row 38). „Załóż” creates a character of the chosen archetype. „Anuluj”, Escape and the creation bring the choice back to the first. Escape closes the tile from a cell too, but not with an empty team; Enter on a cell chooses and does not create. The cells have a name a screen reader reads as one choice. The styleguide's rules of the tile say so, with no new role and no new token value. This slice walks through its own change on the computer and on the phone, after a meeting in play or in a composed game state. The walk of what a craftsman changes on the other screens is slice 25's.
- **Change:** `src/browser/view/team-cards.tsx` · `src/browser/view/headquarters-entry.ts` · `src/browser/view/headquarters.tsx` · `src/browser/headquarters.css` · `tests/view/archetype-choice.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/testing.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:32-32` To do, point 6 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:47-53` To do, point 13 · `.runs/task-cycles/spotkanie-rzemieslnika/task.md:311-311` Settlements to record, item 8 · `foundations/decisions.md:6694-6718` D-52, changed by Foundation entries, row 38 · `foundations/decisions.md:5336-5355` D-44 · Foundation entries, row 28 · `src/browser/view/headquarters.tsx:40-135` imports, the controls · `src/browser/view/headquarters.tsx:340-395` the team's cards · `src/browser/view/controls/react-pick-cell.tsx` · `.claude/skills/loop2-play/SKILL.md:23-103` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:403-474` Compose a game state · `.claude/skills/loop2-play/SKILL.md:599-615` End the check · `.claude/skills/loop2-play/SKILL.md:104-281` Check the phone layout
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/archetype-choice.test.mjs`, written first, failing: one archetype, two, the order, the reset, Escape and Enter on a cell, the empty team · `npm test -- tests/view/headquarters-screen.test.mjs` · `npm test -- tests/view/camp-picture.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py` · `npm run build`
- **Depends on:** Slice 12 · Slice 23 · Foundation entries, row 28 and Foundation entries, row 38

Rows of the task's *Settlements to record* that the section above names:
- row 8 — Gdy Zrozumienie zna dwa archetypy, otwarty kafelek „+ nowa postać” ma wybór archetypu — po jednym polu z ikoną i nazwą, w kolejności poznania, z magiem wybranym na start; przy jednym archetypie kafelek wygląda jak dziś. [Dopisek, wynika z Q15 c: na start wybrany jest pierwszy archetyp listy — w każdej grze, którą robi sama gra, to mag, a inny może nim być tylko we wczytanym zapisie, którego lista nie zaczyna się od maga.]


## Foundation entries, current ranges

- D-52: foundations/decisions.md:6744-6776
- D-44: foundations/decisions.md:5365-5385
- Foundation entries, row 28: D-541, foundations/decisions.md:9149-9165
- Foundation entries, row 38: D-52, foundations/decisions.md:6744-6776

## Passages of the task and the spec your Read names, word for word

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:32-32 To do, point 6

6. Od spotkania gracz wybiera przy zakładaniu postaci każdy archetyp, który zna Zrozumienie, w całym koncie (projektowany wpis „How does an archetype come into the game?”). Gdy lista archetypów w Zrozumieniu ma jeden archetyp, otwarty kafelek „+ nowa postać” wygląda jak dziś: stoi sama linia z ikoną i nazwą tego archetypu, a „Załóż” zakłada jego postać; gdy ma ich więcej, ta linia staje się wyborem — po jednym polu na archetyp, każde z ikoną i nazwą, w kolejności listy, czyli poznania, z pierwszym archetypem listy wybranym na start — zbudowanym ze wspólnych kontrolek (Q6, punkt 2; D-44) — ze wspólnych komórek wyboru, które mają już ikonę, nazwę i wybraną komórkę w ramce `selected` (D-40; `src/browser/view/controls/react-pick-cell.tsx`). W każdej grze, którą robi sama gra, pierwszy na liście jest mag, więc to on jest wybrany na start (Q6, punkt 2); ogólny zapis obejmuje też wczytany zapis z inną listą (punkt 11), a zapis bez żadnego archetypu się nie wczytuje (punkt 11; Q15 c). Każde otwarcie kafelka zaczyna od pierwszego archetypu listy: „Anuluj”, Escape i założenie postaci cofają wybór, tak jak czyszczą pole imienia (styleguide, „The screen Siedziba”: „„Anuluj” i Escape zamykają kafelek i czyszczą pole”); wybór trzeba cofnąć wprost, bo komponent żyje przez całe życie strony. Escape zamyka kafelek także wtedy, gdy fokus stoi na polu wyboru archetypu — dziś kafelek słucha klawiszy tylko z pola imienia (`event.target !== field.current` w `CharacterCreation`) — a Enter na polu wyboru wybiera archetyp i nie zakłada postaci; przy pustej drużynie Escape dalej kafelka nie zamyka. Ekran Wiedza zostaje bez zmian: archetypów tam nie ma, a liczniki pod nazwami zakładek, kropka przy zakładce i plakietka „nowe” dalej dotyczą tylko dzisiejszych pięciu rodzajów rzeczy Zrozumienia (Q6, punkt 3; D-416, D-531), więc stan gry nie trzyma liczby archetypów widzianych na tym ekranie (`src/browser/sim/knowledge-seen.ts` bez szóstego pola).

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:47-53 To do, point 13

13. Reguły `guidelines/styleguide-browser-view.md`, które opisują zmieniane zachowanie, cykl dostosowuje w tej samej zmianie, bez nowej roli i bez nowej wartości tokenu. Styleguide napisano od nowa po aaa97ac4; przy 6dfcbd7e są to sekcje:
    - „The screen Siedziba” — reguły o otwartym „+ nowa postać” („z polem „Imię nowej postaci”, głównym „Załóż” i pod nimi akcją poboczną „Anuluj””; „„Anuluj” i Escape zamykają kafelek i czyszczą pole”): dochodzi wybór archetypu;
    - „The screen of a map run” — reguła „Karty wiersza ciała stoją w parach, temperatura z sytością i zdrowie z energią natury: w komputerze w jednej linii po równo, w telefonie dwie linie po dwie”: u postaci bez energii natury karty są trzy — w komputerze w jednej linii po równo, w telefonie temperatura z sytością w parze, a zdrowie samo pod nimi, na całą szerokość wiersza; dzisiejszy arkusz dałby w komputerze samemu zdrowiu pół wiersza, bo każda para bierze połowę (`.body-cell-pair` w `src/browser/run-screen.css`, pary w `src/browser/view/body-row-cells.tsx`);
    - ta sama sekcja, reguły sceny, które mówią „mag” („Warstwy sceny od dołu: …”, „Poświata Otuliny …”, „Schylenie zbierającego maga …”): czytają się dla postaci każdego archetypu, a dochodzi rzemieślnik przy odkryciu i jego odejście;
    - „The screen Mapy” — reguła „Wynik oceny” („mag zamarzł”, „mag umarł z głodu” albo „mag zginął w walce”): słowo archetypu ocenianej postaci zamiast „mag” (Q11 a, punkt 15).

    Powodów szarej komórki i wiersza reguły styleguide nie wylicza (odsyła do D-289), a tekstu śmierci w oknie końca już nie podaje, więc tam nic się nie zmienia.

### .runs/task-cycles/spotkanie-rzemieslnika/task.md:311-311 Settlements to record, item 8

| 8 | Gdy Zrozumienie zna dwa archetypy, otwarty kafelek „+ nowa postać” ma wybór archetypu — po jednym polu z ikoną i nazwą, w kolejności poznania, z magiem wybranym na start; przy jednym archetypie kafelek wygląda jak dziś. [Dopisek, wynika z Q15 c: na start wybrany jest pierwszy archetyp listy — w każdej grze, którą robi sama gra, to mag, a inny może nim być tylko we wczytanym zapisie, którego lista nie zaczyna się od maga.] | sentence of D-52 | Q6, punkt 2 — wybór człowieka; dopisek: Q15 c i punkt 6 *To do* | listę rozwijaną albo wybór bez zaznaczenia na start |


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
