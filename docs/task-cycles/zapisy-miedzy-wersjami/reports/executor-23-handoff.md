# Handoff — executor of slice 23

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-23-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-23/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## Your slice, copied from the plan

### Slice 23 — the reset by scope in the simulation

- **Goal:** `src/browser/sim/reset-scope.ts` holds the scope — Postacie, Skrzynka, Mapy, Odkrycia, Programy —,
  says which scope is the whole, so that the window and the page cannot differ, adds Postacie to
  Odkrycia, and makes from a game state, a scope and the real moment the next state, with the name of
  the program kept from a copy where there was one. The order and what each field takes are the
  spec's, *The reset by scope*. The closing of outings is `src/browser/sim/closed-outings.ts` of Slice
  13 and the kept copy `src/browser/sim/kept-copy.ts` of Slice 14. The whole is a new game made at the
  moment; in every other scope the moment of making, the hints, the pace and the counters stay. A
  scope with nothing ticked throws. The test runs every combination of the five fields over a game
  with a run going on, loops, a chest and discoveries: the strict load takes the result, a character
  can be made where none is left, and one can be sent to a map. The first case: „Skrzynka” alone
  empties the chest and leaves the run and the loops as they were. The page uses it from Slice 26 on.
  The test carries `decision:` lines of Foundation entries, rows 7 and 19. Slice 22 carries a saved game of the version before the current one, so the case of `tests/view/page-screens-by-address.test.mjs` that loads such a save and expects the sentence of another version fails; this slice rewrites it to what Slice 22 brought: the game opens with the notice of carrying. The quotation of D-286 in that test file is brought to the sentence as it stands now. From slice 13: a caller of closedOutings drops the run and the loops and clears ruleCounts and paused, or the strict load refuses the state. The test of this slice carries the decision line of D-173 (the unit of Slice 14 asks no question, so it could hold none).
- **Change:** `src/browser/sim/reset-scope.ts` · `tests/sim/reset-scope.test.mjs` · `stryker.config.json` · `tests/view/page-screens-by-address.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md` · `src/browser/sim/types.ts` · `src/browser/sim/game.ts` · `src/browser/sim/programs.ts` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:190-190` When the unsaved changes are kept · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:267-278` The whole and the reset by scope · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:49-56` To do, item 9 · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:61-67` Acceptance criteria · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:172-191` Fakty i ustawienia domyślne · `foundations/decisions.md:4460-4475` D-402 · Foundation entries, rows 7 and 19 · `tests/view/page-screens-by-address.test.mjs:990-1050` a save of the previous version
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/reset-scope.test.mjs` · `npm test -- tests/quality/test_mutation_test_selection.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand · `npm test -- tests/view/page-screens-by-address.test.mjs`
- **Depends on:** Slices 13, 14 and 20 · Foundation entries, rows 7 and 19

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 8 — „Zacznij od nowa” kasuje wybrany zakres: Postacie, Skrzynka, Mapy, Odkrycia, Programy albo wszystko; „Odkrycia” wymuszają „Postacie”, a okno to pokazuje. — entry: D-402

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 7 — D-173 — an outing closed by carrying or a reset asks nothing — D-173
- Foundation entries, row 19 — D-402 — „Zacznij od nowa” with its scope, the save before every reset, the marked save of a partial one — D-402

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:4413-4435` D-402
- `foundations/decisions.md:9853-9888` D-173

## Passages the slice's Read names

### From `spec.md`, lines 190-190

- **When.** A manual run is closed by carrying, or by a reset with „Mapy” or „Postacie” and without „Programy”, whether it was going on or had ended, since the copy can be edited after a death too. With „Programy” ticked as well, the copy goes with the programs. „Programy” alone leaves the run and its copy.

### From `spec.md`, lines 267-278

All five fields ticked by hand are „Wszystko”; one function of the simulation answers whether a scope is the whole, so the window and the page cannot differ.

**The reset by scope**

- Order: „Odkrycia” adds „Postacie”; then, for „Mapy”, the closing of outings, unless „Postacie” is ticked, which drops the outings with their backpacks; then, without „Programy”, the unsaved changes of the copy kept as a program; then the fields.
- *Postacie:* no character, no loop, no run, no list of stopped loops, no report on absence, no program choices; the resurrections full. The number for the next character goes on.
- *Skrzynka:* the chest and its pieces empty; going outings untouched. With „Mapy” the emptying comes after the closing. The window then says that the backpacks are lost. With „Mapy” alone, what does not fit in the chest is lost, and the window says that too.
- *Mapy:* the opened maps of a new game, no completed map of any character, no list of stopped loops, no report on absence.
- *Odkrycia:* the Understanding and the counts seen on Wiedza of a new game.
- *Programy:* one empty program under the next number; the choices, the last entered program and the counts by rule go as after the deletion of every other program, and a run going on keeps its copy, which then belongs to no program.
- *Everything:* a new game made at the given moment. In every other scope the moment of making, the hints, the pace and the counters stay.
- A scope with nothing ticked is a programming error; the window cannot confirm it.

### From `task.md`, lines 49-56

9. Miejsce „Zacznij od zera” na ekranie Programy zajmuje „Zacznij od nowa”, które otwiera okno z polami wyboru (Q7). Okno mówi przed potwierdzeniem, co zniknie i że grę da się potem przywrócić z poprzedniego zapisu, a bez zaznaczonego pola potwierdzić się go nie da. Pola:
   - **Postacie** — znikają postacie z imieniem, wprawą, drzewami i założonym wyposażeniem, ich pętle z czekającą wprawą i trwająca wyprawa z zawartością plecaka; wskrzeszenia wracają do pełnej liczby.
   - **Skrzynka** — znika jej zawartość. Wyposażenie założone na postaciach zostaje.
   - **Mapy** — zostają otwarte tylko mapy początku gry, a postacie zapominają, które mapy przeszły, więc pierwsze przejście znów daje wprawę. Trwająca wyprawa i pętle kończą się jak w punkcie 4.
   - **Odkrycia** — Zrozumienie wraca do stanu nowej gry. To pole zaznacza i blokuje pole „Postacie”, a okno mówi dlaczego: „Postacie znają umiejętności, które trzeba będzie odkryć od nowa.”
   - **Programy** — zostaje jeden pusty program na start. Trwająca wyprawa i pętle idą dalej ze swoją kopią programu.
   - **Wszystko** — skrót, który zaznacza wszystkie pola; wynik jest taki jak nowa gra, z podpowiedziami samouczka od początku.
   Przy „Mapy” razem ze „Skrzynka” najpierw kończy się wyprawa, a potem znika skrzynka, więc plecak przepada i okno to mówi. Sama „Skrzynka” nie przerywa wyprawy ani pętli.

### From `task.md`, lines 61-67

### Acceptance criteria

- Test trzyma po jednym pełnym zapisie każdej przenoszonej wersji i sprawdza, co z niego zostało i co zostało nazwane jako utracone.
- Każda kombinacja pól okna „Zacznij od nowa” daje grę, którą ścisłe wczytanie przyjmuje i w której da się założyć postać, jeśli żadnej nie ma, i wysłać ją na mapę.
- Test wymaga, żeby każde pole pełnego zapisu bieżącej wersji było albo przeniesione, albo wymienione wprost jako pomijane; nowe pole bez jednego z tych dwóch oblewa test (Q1).
- Test oblewa zmianę, która usuwa z danych gry element możliwy w programie, przedmiot, umiejętność, gałąź, mapę, stworzenie albo archetyp bez wiersza ze starą nazwą.
- Żadna wartość, jaką może zawierać stary dokument, nie powoduje wyjątku, a błąd kodu czytnika zostawia zapis na serwerze nietknięty, jak dziś (D-213).

### From `task.md`, lines 172-191

### Fakty i ustawienia domyślne

- Opis prośby o scalenie pokazuje zrzut okna „Zacznij od nowa” i komunikatu po przeniesieniu, na komputerze i na telefonie, i prosi Mariusza, żeby na własnej grze z wersji 24 sprawdził, co przeszło; to jego pierwsze wejście na serwer po przerwie (doradca dnia, 2026-12-22).
- Kolejność: zadanie rusza po scaleniu spotkania rzemieślnika (gałąź `task/spotkanie-rzemieslnika`, wersja zapisu 25), a przed wytwarzaniem (Mariusz, „1a”). Wytwarzanie i czary podnoszą wersję po nim, więc skorzystają z przenoszenia pierwsze.
- Zadanie samo podnosi wersję o jeden, bo program zaczyna trzymać oznaczone elementy; pierwszy przeniesiony zapis to więc zapis sprzed tego zadania.
- Serwer trzyma jeden poprzedni zapis (D-399). Gra zapisana w wersji 25 wypchnie na to miejsce grę 24, a przeniesienie do następnej wersji wypchnie ją stamtąd.
- Serwer przenosi obecny zapis na miejsce poprzedniego przy zapisie wyższej wersji i przy zapisie ze znacznikiem `afterRefusedLoad` (`src/server/database.ts`). Przywracanie i reset wybranego zakresu mogą użyć tego znacznika, więc nowa trasa serwera nie jest potrzebna; czy pełny reset zostaje przy trasie `POST /api/saved-game-reset`, wybiera cykl.
- Mapy i postacie są powiązane w zapisie: mapa przebyta przez postać musi być otwarta dla gry, a pętla idzie tylko po mapie, którą postać przeszła (`game` i `earningLoop` w `src/browser/sim/saved-game.ts`, D-490). Dlatego „Mapy” czyści listę przebytych map postaci i kończy pętle.
- Po „Odkrycia” bez „Skrzynka” w skrzynce leżą rzeczy, których Zrozumienie nie zna; zapis to przyjmuje, a programy mówią o nich „jeszcze nieodkryte”.
- Punkty umiejętności liczą się z wprawy i kupionych stopni (`skillProgress` w `src/browser/sim/skills.ts`), więc opróżnienie drzewa samo je oddaje.
- Dzisiejszy czytnik programów poprzedniego zapisu, `src/browser/sim/previous-programs.ts`, czyta wersje od 1 i ma tabelę przemianowanych czynności; nowy czytnik zajmuje jego miejsce, a wiersze sprzed pierwszej przenoszonej wersji odpadają.
- Ustawienie domyślne: zapamiętane w przeglądarce oceny programów (D-441) nie przechodzą, bo nowa wersja mogła zmienić ich wynik; gracz ocenia program od nowa; przeniesiona gra dostaje w tym celu nowy moment powstania. Reset wybranego zakresu ich nie kasuje, bo ocena i tak znika, gdy zmieni się jej postać albo program; kasuje je dopiero „Wszystko”.
- Ustawienie domyślne: przywrócona gra bieżącej wersji wczytuje się jak każdy zapis — wyprawa ręczna wraca zatrzymana, a pętle nadrabiają nieobecność.
- Ustawienie domyślne: gdy poprzedni zapis jest starszy niż pierwsza przenoszona wersja, przycisk przywracania nie zmienia nic i mówi, że ta wersja gry nie umie go wczytać.
- Ustawienie domyślne: „nie działa w tej wersji” stoi przed każdym innym powodem reguły z D-310.
- Ustawienie domyślne: wyposażenie, które po zmianie danych nie pasuje do swojego miejsca, idzie do skrzynki.
- Ustawienie domyślne: przy pełnej skrzynce pierwszeństwo ma zdjęte wyposażenie, potem plecak; skrzynka ponad pojemność zostaje, jaka jest (D-386).
- Ustawienie domyślne: „wynika wprost z już odkrytego” znaczy tyle, ile dane gry wiążą z samym odkryciem; zdarzeń, które gracz pewnie przeżył, gra się nie domyśla.
- Ustawienie domyślne: „Przepadło” wymienia też postacie, mapy i odkrycia, których gra już nie ma.
- Ustawienie domyślne: po resecie „Programy” żadna postać nie ma wybranego programu, więc bierze pierwszy z listy, jak nowa.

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
