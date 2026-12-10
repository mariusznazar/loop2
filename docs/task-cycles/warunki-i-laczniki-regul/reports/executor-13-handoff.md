# Handoff: executor-13, slice 13

You are the executor of slice 13 in a task cycle of the-way on the product loop2. The person who requested this cycle has delegated its intermediate choices to the orchestrator; no choice or go-ahead of the orchestrator is that person's approval.

- Worktree (work from its root): the task's worktree, branch `task/warunki-i-laczniki-regul`. Your slice's base, the head as you start: `a1ad1414caf9399ce528c010ea31282508a0d82f`. Dependencies are installed (`npm ci` done); Ruff for a changed Python file is `.runs/quality-venv/Scripts/ruff.exe` (`check` and `format --check`).
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), variant "a slice, or the retry of a slice".
- Stage and boundary: your slice alone, as the section below gives it; commit on the branch and return before review. Do not push.
- Trust boundary: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`. The cycle prepares the rise of the saved game's version and never deploys it.
- Limits on checks (they hold back no walk through the running game): never run `npm test` without a file, which is the whole gate; run one test file as `npm test -- <file>`. Never run the full `progression` measurement.
- `foundation_check.py` reads only the files git tracks: run it after your commit (or after `git add`), so that its verdict covers a new test file. A new test file of `tests/sim/` is listed in `stryker.config.json`.
- Frozen task: `.runs/task-cycles/warunki-i-laczniki-regul/task.md`; plan: `.runs/task-cycles/warunki-i-laczniki-regul/plan.md`. Read of them what this handoff copies below; open more only where your slice needs it, and name the reach in your report.
- Your directory for working copies: `.runs/executor-13/`.
- Report: `.runs/task-cycles/warunki-i-laczniki-regul/reports/executor-13-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, commits, a one-line check result and the report's path.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, beyond the ones this handoff names.
- Your slice changes what a user sees: walk it in the running game as `.the-way/task-cycle/change/walkthrough.md` gives, with `.claude/skills/loop2-play/SKILL.md`.
- Reference outside the worktree, read-only: the accepted mockup in `.runs/project-refinement/makieta-warunki-i-laczniki-regul/`.
- Slice 12 put a joined condition into lines in the list of rules, and a rule of one condition now takes two lines; its report `reports/executor-12-report.md` of the cycle's record names its choices and departures, which you may read. It saw: „(” stands in the grey of the connective words, „)” in the grey of the condition.

## Your slice, copied word for word from the plan

### Slice 13 — the whole list of rules reads more clearly

- **Goal:** The editor of a program reads more clearly as a whole, not only where a condition is joined, on Programy and on the screen of a map run, in both layouts (To do 6). Slice 12 put a joined condition into lines; this slice takes from the accepted mockup, with the threshold of question 4, the rest of its layout of the rows of rules and the headers of groups and the notes of its maker that bear on them — the header of a group set apart from the row of a rule, the number of a rule in a column of its own, the parts of a row in roles that part them (the condition, the connective, the action, the time and the count), the space between groups and the line between rules, the buttons of a row in the computer layout in a column of their own at the height of its first line — and the colours of the signs of rules on the screen of a map run stay. Each role stands in its meaning (the rule "Each role in its meaning"): where the mockup gives a part a role whose meaning in the table Roles does not fit it, the slice takes a role that fits or names the question in its report, and it adds no role and no value of a token (the rule "Every value with its source"). „+ reguła” keeps its look (Choice „no dashed look”: "„+ warunek”, „+ nawias” and „+ reguła” take the look D-44 gives them, not the dashed look of the mockup, which D-44 and the styleguide give to „+ postać” alone."). Where the change gives the list an element or a class a test can read, the test comes first in `tests/view/condition-lines.test.mjs`; the tests that read the row of a rule or the header of a group today stay green or follow it where the change moves what they read, each named in the report with why. Walk in the running game, in both layouts, on Programy and on the screen of a map run, To do 6 and To do 7 for the list, every control of a row and a header in the phone layout holding 48 × 48 px. The report names each departure from the mockup and why, for the request.
- **Change:** `src/browser/view/rule-list.tsx` · `src/browser/program-panel.css` · `tests/view/condition-lines.test.mjs`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:49-53` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:61-61` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:87-94` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:129-134` Questions to settle ·
  `foundations/decisions.md:10187-10320` D-288 · `foundations/decisions.md:10322-10337` D-292 ·
  `foundations/decisions.md:10399-10456` D-295; D-296 · `foundations/decisions.md:10854-10937` D-308 ·
  `foundations/decisions.md:8835-8896` D-93 · `foundations/decisions.md:5105-5124` D-40 ·
  `foundations/decisions.md:5175-5198` D-44 · `foundations/decisions.md:5627-5646` D-396 ·
  `foundations/invariants.md:478-496` browser-view-token-values; browser-view-focus-outline · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:12-152` Roles; Each role in its meaning; Every background with its text; No value in place of a design token ·
  `guidelines/styleguide-browser-view.md:504-582` Every value with its source ·
  `guidelines/styleguide-browser-view.md:618-792` Two layouts and one threshold between them; Nothing scrolls to the side in the phone layout, and no text crosses its frame; Everything is done by touch, and every control holds the touch target; A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:794-883` Main button, secondary action and tab; A line at a text takes the colour of that text ·
  `guidelines/styleguide-browser-view.md:1463-1547` Program editor · `.the-way/task-cycle/change/ui_check.md` ·
  `.claude/skills/loop2-play/SKILL.md` · the accepted mockup in
  .runs/project-refinement/makieta-warunki-i-laczniki-regul/ of the main checkout (../../project-refinement/makieta-warunki-i-laczniki-regul/ from the worktree's root) (notatka.md and the pictures po/komputer-programy-lista.png, po/komputer-przejscie-lista.png, po/telefon-programy-lista.png, po/telefon-przejscie-lista.png and przed/komputer-programy-lista.png), read only
- **Model:** strongest — the readability of the whole list is designed within the threshold of the mockup
- **Risk:** none
- **Checks:** `npm test -- tests/view/condition-lines.test.mjs` · `npm test -- tests/view/program-panel.test.mjs` ·
  `npm test -- tests/view/rule-signs.test.mjs` · `npm test -- tests/view/group-arrows.test.mjs` ·
  `npm test -- tests/view/rule-window.test.mjs` · `npm test -- tests/view/run-screen.test.mjs` ·
  `npm test -- tests/view/hints-program-panel.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_browser_view_focus_outline.py` · `npm test -- tests/quality/test_function_and_file_size.py` ·
  `python -B .the-way/elements/common/foundation_check.py` · the measurement of section "Check the phone layout" of
  `.claude/skills/loop2-play/SKILL.md` at a page area 360 px wide on Programy and on the screen of a map run, its lists
  `contentWiderThanItsBox`, `outsideTheWindow` and `controlsSmallerThan48` empty
- **Depends on:** Slice 12

## Current ranges

The entries and files moved since the plan was written; these ranges hold.

- `foundations/decisions.md:10187-10320` of the plan is now `foundations/decisions.md:10233-10409`
- `foundations/decisions.md:10322-10337` of the plan is now `foundations/decisions.md:10410-10426`
- `foundations/decisions.md:10399-10456` of the plan is now `foundations/decisions.md:10487-10545`
- `foundations/decisions.md:10854-10937` of the plan is now `foundations/decisions.md:10966-11050`
- `foundations/decisions.md:8835-8896` of the plan is now `foundations/decisions.md:8830-8892`
- `foundations/decisions.md:5105-5124` of the plan is now `foundations/decisions.md:5105-5125`
- `foundations/decisions.md:5175-5198` of the plan is now `foundations/decisions.md:5175-5199`
- `foundations/decisions.md:5627-5646` of the plan is now `foundations/decisions.md:5627-5647`
- `foundations/invariants.md:478-496` of the plan is now `foundations/invariants.md:478-497`

## Passages of the task your *Read* names, word for word

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 49-53:

6. Edytor programu — na ekranie Programy i na ekranie przejścia, w układzie komputera i w układzie telefonu — jest czytelniejszy niż dziś w całości: wiersze reguł, nagłówki grup, okno reguły i okno grupy, nie tylko miejsce warunku złożonego (definicja, „In scope”, pozycja 7). Co w dzisiejszym edytorze najbardziej się zlewa, zapisy nie mówią (pytanie 5); kierunek zmiany pokazuje makieta, przyjęta przez doradcę dnia z uwagami (pytania 3 i 12): czynności w jednej kolumnie pod warunkami, łącznik słowem na początku linii, kolory stanu reguł na ekranie przejścia zostają, okno składa listy czytelnie. Cykl bierze z makiety układ wierszy reguł, nagłówków grup oraz okna reguły i grupy, z progiem z pytania 4 (punkt 11). Uwagi doradcy są wskazówkami dla cyklu:
   - długość: lista na ekranie Programy rośnie w makiecie z ok. 615 do ok. 960 px, głównie przez reguły z jednym warunkiem, które zajmują dwie linie (np. „Zawsze / → Idź — ognisko”); reguła z jednym warunkiem może zostać w jednej linii jak dziś (warunek → czynność), a w osobnych liniach stoją tylko warunki złożone — cykl wybiera, co czyta się lepiej, i pokazuje w prośbie o scalenie zestawienie obu na tym samym programie, w układzie komputera i przy 360 px;
   - nawias na liście (w makiecie reguła 1.2): nawias otwierający stoi przesunięty w prawo względem kolumny tekstu i wygląda jak błąd wyrównania; nawias ma stać tak, żeby warunki w nim zaczynały się w tej samej kolumnie co pozostałe, albo lista pokazuje nawias jak okno — wcięciem z linią po lewej — żeby lista i okno mówiły tym samym językiem;
   - trzy poziomy nawiasów przy 360 px nie przechodzą w makiecie sprawdzenia: cykl ogranicza wcięcie na kolejnych poziomach, bez blokowania „+ nawias”, bo wpis mówi o dowolnej głębokości (punkt 7), i pokazuje ten przypadek na zrzucie w prośbie o scalenie.
7. Edytor po zmianie mieści się w układzie telefonu przy 360 px bez przewijania w bok i bez tekstu poza ramką, także przy warunku zagnieżdżonym w kilku nawiasach, a każda jego kontrolka ma cel dotyku co najmniej 48 × 48 px (D-396). Głębokość nawiasów zostaje dowolna (punkt 1); od pewnego poziomu wcięcie przestaje rosnąć, a od którego i jak gracz widzi wtedy głębokość, ustala cykl po pomiarze przy 360 px (w makiecie przy trzecim poziomie przełącznik „wszystkie / którykolwiek” wychodzi o 3 px poza ramkę; tak samo trzecia wskazówka werdyktu makiety, punkt 6).

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 61-61:

10. Reguły „Program editor” i „The window of a rule and of a rule group” styleguide'u `guidelines/styleguide-browser-view.md` mówią, co edytor pokazuje po zmianie, a ich przykłady „Good” i „Bad” stoją na edytorze po zmianie. Przykład „Bad” reguły „The window of a rule and of a rule group” — „strzałki albo „Usuń” w oknie w układzie komputera” — mówi odtąd o strzałkach i „Usuń” samej reguły i grupy, nie o kontrolkach wierszy warunku (punkt 2).

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 87-94:

- Pytanie 4: czy odpowiedzi tego zadania o wyglądzie i makieta wiążą agenta dosłownie, czy są progiem?
  - Answer: próg, jak w zadaniach 3, 17, 18, 19, 20 i 21 Projektu 2: odpowiedzi i makieta są punktem wyjścia; agent może od nich odejść w wyglądzie, słowach, proporcjach, odstępach i ułożeniu, pokazuje to na zrzutach w prośbie i mówi, od czego odszedł i dlaczego; nie sięga po warianty niewybrane i nie zmienia sposobu składania warunku z pytania 1. Koszt: odejście, które się nie spodoba, cofa jedna uwaga do prośby. Słaby punkt, który pytanie podało: agent może odejść od makiety w szczegółach, które już oceniono.
  - Not chosen:
    - dosłownie — „Koszt: każde ulepszenie, które agent zobaczy przy robocie, czeka na twoją uwagę przy przeglądzie; edytor wyjdzie najwyżej tak dobry, jak opisują go odpowiedzi i makieta. Cofnięcie później: zero.”
  - Source: doradca dnia w imieniu Mariusza, 2026-12-10, jak przy pytaniu 1 — tego pytania (T6 Q4) nie ma wśród wyjątków, więc przyjęta droga polecana a.
- Pytanie 5 (ocena, otwarte): co w dzisiejszym edytorze programu najbardziej się zlewa — wiersze reguł, nagłówki grup, okno reguły, coś innego — i na którym ekranie i w którym układzie?
  - Answer: zapisy tego nie mówią — niewiadome są: co najbardziej się zlewa, na którym ekranie (Programy czy ekran przejścia) i w którym układzie (komputer czy telefon). Jedyny zapis o zlewaniu się edytora to zdanie Mariusza w definicji, „In scope”, pozycja 7: „interfejs edycji programu nadal jest toporny i mało przyjazny w zrozumieniu, wszystko się zlewa […]”; nie wskazuje miejsca. Notatka dzienna `a daily note` nie ma żadnej uwagi o grze — ani w obecnej treści (sha256 8c105bc4a1cc), ani w żadnej wersji zapisanej w historii vaultu (commity c53b3cf3, 918cd637, 53102006, be70c118, 1b8b297c); jej „Notatki podręczne” trzymały sprawy z pracy. Rejestr `a register of observations` (sha256 866860a2abaf) ma pustą sekcję „Pozycje” („_(pusty — uzupełniany w trakcie sesji)_”) i dotyczy repozytorium `loop`, nie loop2. Z uwag tego samego przejścia, które przetrwały w innych notatkach, edytora programu dotyczą uwaga 2 o przeciąganiu („Mam problem z drag and dropem w programie - strasznie miga na granicy między dwoma opcjami i nie widać przez to dobrze w którym miejscu wyląduje reguła/grupa.”, `a task note in the author's private notes`) i uwaga 6 o kopii w przejściu (`a task note in the author's private notes`); żadna nie mówi o zlewaniu się, a obie prowadzą inne zadania. Dlatego punkt 6 *To do* obejmuje cały edytor, a niewiadome pokażą Mariuszowi makieta (pytania 3 i 12) i zestawienie zrzutów przed zmianą i po niej w prośbie o scalenie (punkt 11 *To do*).
  - Source: doradca dnia w imieniu Mariusza, 2026-12-10: „T6 Q5 - Mariusz nie odpowie w nocy. Weź odpowiedź z zapisów: definicja projektu 3 (cytat o edytorze: toporny, wszystko się zlewa) i notatki dzienne Mariusza z przejścia gry 2026-12-06 (a note in the author's private notes) oraz rejestr obserwacji Notes\Projects\the project folder\a register of observations, jeśli tam coś jest. Czego zapisy nie mówią, zapisz jako niewiadomą, a makieta i zestawienie zrzutów przed/po w PR-ze pokażą to Mariuszowi.”; zapisy odczytane 2026-12-10: definicja sha256 15ca430f6396 (odcisk 46c8f5ca), „In scope” 7; notatka dzienna i rejestr jak wyżej.

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 129-134:

- Pytanie 12: jaki werdykt dostaje makieta edytora z pytania 3 i co z niej bierze cykl?
  - Answer: makieta przyjęta z uwagami. Kierunek przyjęty: czynności w jednej kolumnie pod warunkami, łącznik słowem na początku linii, kolory stanu reguł na ekranie przejścia zostają, okno składa listy czytelnie; cykl bierze z makiety układ wierszy reguł, nagłówków grup oraz okna reguły i grupy, z progiem z pytania 4. Uwagi 1–3 doradcy — długość listy przez reguły z jednym warunkiem w dwóch liniach, nawias na liście przesunięty względem kolumny tekstu, trzy poziomy nawiasów przy 360 px — wchodzą do punktu 6 *To do* jako wskazówki dla cyklu, nie jako wymagania, bez nowej makiety (najbliżej drogi b pytania, z tą różnicą, że poprawki są wskazówkami, a dwie z nich zostawiają wybór cyklowi). Uwaga 4 odpowiada na pytanie 14. Obejrzane obrazki: `po/komputer-programy-lista.png`, `po/komputer-programy-okno.png`, `po/telefon-przejscie-lista.png`, `przed/komputer-programy-lista.png` w katalogu makiety `.runs/project-refinement/makieta-warunki-i-laczniki-regul/` repozytorium loop2.
  - Not chosen:
    - przyjęta jako kierunek, bez uwag — „punkt 6 *To do* mówi, że cykl bierze z makiety układ wierszy reguł, nagłówków grup i okna reguły i grupy, z progiem z pytania 4 (może odejść w szczegółach i powie dlaczego); zadanie idzie dalej do gotowości. Koszt: nic teraz. Cofnięcie później: uwaga do prośby o scalenie.”
    - odrzucona — „agent rysuje makietę od nowa według twoich uwag, a zadanie czeka na drugi werdykt, jedną rundę dłużej. Koszt: druga makieta i runda. Cofnięcie później: zero.”
  - Source: doradca dnia w imieniu Mariusza, który wydaje werdykt o makiecie z odpowiedzi na pytanie 3, 2026-12-10: „T6 Q12 (makieta edytora) - przyjmuję z uwagami (obejrzane: po/komputer-programy-lista, po/komputer-programy-okno, po/telefon-przejscie-lista, przed/komputer-programy-lista). Kierunek dobry: czynności w jednej kolumnie pod warunkami, łącznik słowem na początku linii, kolory stanu reguł na ekranie przejścia zostają, okno składa listy czytelnie. Uwagi dla cyklu, jako wskazówki: 1. Długość: lista na Programach rośnie z ok. 615 do ok. 960 px głównie przez reguły z jednym warunkiem, które zajmują teraz dwie linie (np. Zawsze / -> Idź - ognisko). Reguła z jednym warunkiem może zostać w jednej linii jak dziś (warunek -> czynność), a w osobnych liniach stoją tylko warunki złożone; cykl wybiera, które czyta się lepiej, i pokazuje w PR-ze zestawienie obu na tym samym programie, komputer i 360 px. 2. Nawias na liście (reguła 1.2): nawias otwierający jest przesunięty w prawo względem kolumny tekstu, więc wygląda jak błąd wyrównania. Nawias ma stać tak, żeby warunki w nim zaczynały się w tej samej kolumnie co pozostałe, albo lista pokazuje nawias tak jak okno - wcięciem z linią po lewej - żeby lista i okno mówiły tym samym językiem. 3. Trzy poziomy nawiasów przy 360 px nie przechodzą sprawdzenia: cykl ogranicza wcięcie na kolejnych poziomach (bez blokowania + nawias, bo wpis mówi o dowolnej głębokości) i pokazuje ten przypadek na zrzucie w PR-ze.”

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
