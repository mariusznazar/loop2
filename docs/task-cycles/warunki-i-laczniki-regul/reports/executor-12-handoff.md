# Handoff: executor-12, slice 12

You are the executor of slice 12 in a task cycle of the-way on the product loop2. The person who requested this cycle has delegated its intermediate choices to the orchestrator; no choice or go-ahead of the orchestrator is that person's approval.

- Worktree (work from its root): the task's worktree, branch `task/warunki-i-laczniki-regul`. Your slice's base, the head as you start: `f201341a82b60ed63922cf084b3c315ba9856f01`. Dependencies are installed (`npm ci` done); Ruff for a changed Python file is `.runs/quality-venv/Scripts/ruff.exe` (`check` and `format --check`).
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), variant "a slice, or the retry of a slice".
- Stage and boundary: your slice alone, as the section below gives it; commit on the branch and return before review. Do not push.
- Trust boundary: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`. The cycle prepares the rise of the saved game's version and never deploys it.
- Limits on checks (they hold back no walk through the running game): never run `npm test` without a file, which is the whole gate; run one test file as `npm test -- <file>`. Never run the full `progression` measurement.
- `foundation_check.py` reads only the files git tracks: run it after your commit (or after `git add`), so that its verdict covers a new test file. A new test file of `tests/sim/` is listed in `stryker.config.json`.
- Frozen task: `.runs/task-cycles/warunki-i-laczniki-regul/task.md`; plan: `.runs/task-cycles/warunki-i-laczniki-regul/plan.md`. Read of them what this handoff copies below; open more only where your slice needs it, and name the reach in your report.
- Your directory for working copies: `.runs/executor-12/`.
- Report: `.runs/task-cycles/warunki-i-laczniki-regul/reports/executor-12-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, commits, a one-line check result and the report's path.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, beyond the ones this handoff names.
- Your slice changes what a user sees: walk it in the running game as `.the-way/task-cycle/change/walkthrough.md` gives, with `.claude/skills/loop2-play/SKILL.md`.
- Reference outside the worktree, read-only: the accepted mockup in `.runs/project-refinement/makieta-warunki-i-laczniki-regul/`.
- Slices 9 to 11 built the window's field „Warunek” (`src/browser/view/condition-field.tsx`); the list of rules is yours.

## Your slice, copied word for word from the plan

### Slice 12 — the rows and headers of the list show a joined condition in lines

- **Goal:** The row of a rule and the header of a group on Programy and on the screen of a map run show a joined condition in lines (To do 3; Foundation entries, row 11): each condition of the closed list on a line of its own, the word of its connective at the start of the line („i …”, „lub …”) for each part but the first of its list, a bracket indented and in parentheses, the action „→ …” under the conditions, in one column with the actions of the other rules. The lines come from a function of `src/browser/view/rule-sentence.ts` beside the one-string sentence Slice 5 gave it, so that the list, the chronicle and the end window word a condition alike. From the accepted mockup, with the threshold of question 4, this slice takes the layout of these lines and follows the hints of its verdict on them: a bracket on the list stands so that its conditions begin in the column of the others, or as in the window, indented with a line at its left; the indent stops growing past a level measured at 360 px, „+ nawias” never held back; a rule of one condition stays in one line or takes two, the slice choosing which reads better after drawing both on the same program. The two layouts of a rule of one condition are put side by side on the same program, in the computer layout (a window of 1600 × 1000) and at a page area 360 px wide, in screenshots this slice pushes as D-418 and D-419 give, to the directory `loop2/warunki-i-laczniki-regul/` of the repository `mariusznazar/screenshots` on its branch `loop2/warunki-i-laczniki-regul`, its report naming the link of each and the layout chosen with its reason. The signs of a rule and a group on the screen of a map run (D-308) keep their colours and their bars beside the lines. The rest of the readability of the list is Slice 13's, and the rule "Program editor" of the styleguide Slice 14's. Each role stands in its meaning (the rule "Each role in its meaning"), and the slice adds no role and no value of a token. The tests come first, in the new file `tests/view/condition-lines.test.mjs`: the lines of a condition of one row, of „all”, of „any” and of brackets in brackets, and the row and the header drawn in them, the signs still at their rows; the tests that read the row of a rule today stay green or follow it where the change moves what they read, each named in the report with why. Walk in the running game, in both layouts, on Programy and on the screen of a map run, To do 3 and To do 7 for the list. The report names each departure from the mockup and why, for the request.
- **Change:** `src/browser/view/rule-list.tsx` · `src/browser/view/rule-sentence.ts` · `src/browser/program-panel.css` ·
  `tests/view/condition-lines.test.mjs`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:40-40` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:49-53` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:75-91` Questions to settle ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:129-134` Questions to settle ·
  Foundation entries, row 11 · `foundations/decisions.md:10187-10320` D-288 ·
  `foundations/decisions.md:10854-10937` D-308 · `foundations/decisions.md:1692-1720` D-418; D-419 ·
  `foundations/decisions.md:5627-5646` D-396 ·
  `foundations/invariants.md:478-496` browser-view-token-values; browser-view-focus-outline ·
  `foundations/invariants.md:1228-1236` rule-state-from-pick · `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:12-66` Roles; Each role in its meaning ·
  `guidelines/styleguide-browser-view.md:618-792` Two layouts and one threshold between them; Nothing scrolls to the side in the phone layout, and no text crosses its frame; Everything is done by touch, and every control holds the touch target; A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:1463-1547` Program editor · `.the-way/task-cycle/change/ui_check.md` ·
  `.claude/skills/loop2-play/SKILL.md` · the accepted mockup in
  .runs/project-refinement/makieta-warunki-i-laczniki-regul/ of the main checkout (../../project-refinement/makieta-warunki-i-laczniki-regul/ from the worktree's root) (notatka.md and the pictures po/komputer-programy-lista.png, po/komputer-przejscie-lista.png, po/telefon-programy-lista.png, po/telefon-przejscie-lista.png and przed/komputer-programy-lista.png), read only
- **Model:** strongest — the lines of a joined condition and the layout of a rule of one condition are designed within the threshold of the mockup
- **Risk:** none
- **Checks:** the failing tests of `tests/view/condition-lines.test.mjs` first · `npm test -- tests/view/condition-lines.test.mjs` ·
  `npm test -- tests/view/program-panel.test.mjs` · `npm test -- tests/view/rule-signs.test.mjs` ·
  `npm test -- tests/view/group-arrows.test.mjs` · `npm test -- tests/view/run-screen.test.mjs` ·
  `npm test -- tests/view/chronicle-entries.test.mjs` · `npm test -- tests/view/end-window-lines.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/quality/test_function_and_file_size.py` ·
  the measurement of section "Check the phone layout" of `.claude/skills/loop2-play/SKILL.md` at a page area 360 px wide on
  Programy and on the screen of a map run, with a rule whose condition is three brackets deep, its lists
  `contentWiderThanItsBox`, `outsideTheWindow` and `controlsSmallerThan48` empty
- **Depends on:** Slice 5 · Slice 11 · Foundation entries, row 11

Rows of the task's *Settlements to record* that the section above names:
- row 2 — W oknie reguły i w oknie grupy pole „Warunek” to lista: przełącznik „wszystkie / którykolwiek”, pod nim wiersze warunków, „+ warunek” i „+ nawias”; lista w liście stoi wcięta, z linią po lewej. (entry D-288, foundations/decisions.md:10233-10409)
- row 4 — Wiersz reguły i nagłówek grupy pokazują warunek z kilku warunków w liniach: każdy warunek w osobnej linii, łącznik słowem na początku linii („i …”, „lub …”), nawias wcięty i w nawiasach, czynność „→ …” pod warunkami; kronika podaje to samo zdanie jednym ciągiem. (entry D-288, foundations/decisions.md:10233-10409)

## Current ranges

The entries and files moved since the plan was written; these ranges hold.

- `foundations/decisions.md:10187-10320` of the plan is now `foundations/decisions.md:10233-10409`
- `foundations/decisions.md:10854-10937` of the plan is now `foundations/decisions.md:10966-11050`
- `foundations/decisions.md:1692-1720` of the plan is now `foundations/decisions.md:1692-1721`
- `foundations/decisions.md:5627-5646` of the plan is now `foundations/decisions.md:5627-5647`
- `foundations/invariants.md:478-496` of the plan is now `foundations/invariants.md:478-497`
- `foundations/invariants.md:1228-1236` of the plan is now `foundations/invariants.md:1228-1237`

## Rows of the plan's *Foundation entries* your section names

The foundation step has written rows 1, 3 to 11 and 13 (commit be8dff7a); the new decision is D-491.

- row 11 (D-288, foundations/decisions.md:10233-10409): | D-288 — the field „Warunek” of the window of a rule and of a group as a list (switch „wszystkie / którykolwiek”, rows, „+ warunek”, „+ nawias”, a list in a list indented with a line at its left), and the row of a rule and the header of a group showing a joined condition in lines, the connective's word at the start of a line, a bracket indented and in parentheses, the action under the conditions, the chronicle giving the same sentence in one string | decision change | *Settlements to record*, rows 2 and 4 | Slices 8, 9, 10 and 12 |

## Passages of the task your *Read* names, word for word

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 40-40:

3. Wiersz reguły i nagłówek grupy w liście reguł, na ekranie Programy i na ekranie przejścia, pokazują warunek z kilku warunków tak: każdy warunek w osobnej linii, łącznik słowem na początku linii („i …”, „lub …”), nawias wcięty i w nawiasach, czynność „→ …” pod warunkami — np. „Mam co najmniej 5 szt. · Patyk / i Mam co najmniej 2 szt. · Jagoda / i Mam co najmniej 1 szt. · Kieł wilka / → Wytwórz — Nóż z kła” (ukośnik = nowa linia). Wpis kroniki o zmianie reguły (D-342) podaje to samo zdanie jednym ciągiem (pytanie 2), ze słowami łączników i z nawiasami; tak samo jednym ciągiem stoi reguła na liście reguł, które w przejściu nie ruszyły (`unfiredRules` w `src/browser/view/end-window-lines.ts`), a oba zdania daje jedna funkcja.

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 49-53:

6. Edytor programu — na ekranie Programy i na ekranie przejścia, w układzie komputera i w układzie telefonu — jest czytelniejszy niż dziś w całości: wiersze reguł, nagłówki grup, okno reguły i okno grupy, nie tylko miejsce warunku złożonego (definicja, „In scope”, pozycja 7). Co w dzisiejszym edytorze najbardziej się zlewa, zapisy nie mówią (pytanie 5); kierunek zmiany pokazuje makieta, przyjęta przez doradcę dnia z uwagami (pytania 3 i 12): czynności w jednej kolumnie pod warunkami, łącznik słowem na początku linii, kolory stanu reguł na ekranie przejścia zostają, okno składa listy czytelnie. Cykl bierze z makiety układ wierszy reguł, nagłówków grup oraz okna reguły i grupy, z progiem z pytania 4 (punkt 11). Uwagi doradcy są wskazówkami dla cyklu:
   - długość: lista na ekranie Programy rośnie w makiecie z ok. 615 do ok. 960 px, głównie przez reguły z jednym warunkiem, które zajmują dwie linie (np. „Zawsze / → Idź — ognisko”); reguła z jednym warunkiem może zostać w jednej linii jak dziś (warunek → czynność), a w osobnych liniach stoją tylko warunki złożone — cykl wybiera, co czyta się lepiej, i pokazuje w prośbie o scalenie zestawienie obu na tym samym programie, w układzie komputera i przy 360 px;
   - nawias na liście (w makiecie reguła 1.2): nawias otwierający stoi przesunięty w prawo względem kolumny tekstu i wygląda jak błąd wyrównania; nawias ma stać tak, żeby warunki w nim zaczynały się w tej samej kolumnie co pozostałe, albo lista pokazuje nawias jak okno — wcięciem z linią po lewej — żeby lista i okno mówiły tym samym językiem;
   - trzy poziomy nawiasów przy 360 px nie przechodzą w makiecie sprawdzenia: cykl ogranicza wcięcie na kolejnych poziomach, bez blokowania „+ nawias”, bo wpis mówi o dowolnej głębokości (punkt 7), i pokazuje ten przypadek na zrzucie w prośbie o scalenie.
7. Edytor po zmianie mieści się w układzie telefonu przy 360 px bez przewijania w bok i bez tekstu poza ramką, także przy warunku zagnieżdżonym w kilku nawiasach, a każda jego kontrolka ma cel dotyku co najmniej 48 × 48 px (D-396). Głębokość nawiasów zostaje dowolna (punkt 1); od pewnego poziomu wcięcie przestaje rosnąć, a od którego i jak gracz widzi wtedy głębokość, ustala cykl po pomiarze przy 360 px (w makiecie przy trzecim poziomie przełącznik „wszystkie / którykolwiek” wychodzi o 3 px poza ramkę; tak samo trzecia wskazówka werdyktu makiety, punkt 6).

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 75-91:

- Pytanie 2: jak wiersz reguły i nagłówek grupy pokazują warunek z kilku warunków na liście reguł (Programy i ekran przejścia)?
  - Answer: każdy warunek w osobnej linii wiersza, łącznik słowem na początku linii („i …”, „lub …”), nawias wcięty i w nawiasach, czynność „→ …” pod warunkami. Koszt: wiersze z kilkoma warunkami są wyższe, lista dłuższa; D-288 dostaje zdanie o liniach; w kronice to samo zdanie stoi jednym ciągiem. Słaby punkt, który pytanie podało: program z wieloma regułami złożonymi robi się długi, zwłaszcza na telefonie, gdzie edytor zajmuje cały ekran.
  - Not chosen:
    - jedno zdanie łamane tam, gdzie kończy się szerokość — „Koszt: nic ponad zdanie z łącznikami; przy 360 px reguła z trzema warunkami łamie się na cztery–pięć linii (szacunek, bez pomiaru), a granicę między warunkami widać tylko po słowie „i” — tego dotyczy „wszystko się zlewa”. Cofnięcie później: tanie.”
    - skrót: pierwszy warunek i „+ 2 warunki”, cały warunek dopiero w oknie reguły — „Koszt: lista krótka, ale gracz nie widzi na niej, kiedy reguła ruszy; wiersz przestaje czytać się jak zdanie (zmiana D-288). Cofnięcie później: tanie.”
  - Source: doradca dnia w imieniu Mariusza, 2026-12-10, jak przy pytaniu 1 — tego pytania (T6 Q2) nie ma wśród wyjątków, więc przyjęta droga polecana a.
- Pytanie 3: czy przed cyklem powstaje makieta edytora z warunkiem złożonym, oceniana, zanim zadanie będzie gotowe, czy wygląd ocenia się dopiero na zrzutach w prośbie o scalenie?
  - Answer: makieta przed cyklem — edytor w kolorach i literach gry: lista reguł z trzema regułami złożonymi, także z nawiasem, nagłówek grupy z warunkiem złożonym, okno reguły w trakcie składania „(A lub B) i C”, w układzie komputera 1600 × 1000 i przy 360 px, według odpowiedzi na pytania 1, 2, 4 i 5; werdykt wchodzi do tego dokumentu (pytanie 12), a makieta idzie potem do kosza. Werdykt o makiecie wydaje doradca dnia, nie Mariusz; Mariusz ocenia całość na zrzutach w prośbie o scalenie. Słaby punkt, który pytanie podało: obraz nie pokazuje, jak wygodnie składa się warunek palcem.
  - Not chosen:
    - klikalny prototyp zamiast obrazków — „Koszt: więcej pracy agenta niż a, prototyp do kosza; za to widać, ile dotknięć kosztuje złożenie warunku. Cofnięcie później: zero.”
    - bez makiety, ocena dopiero na zrzutach w prośbie — „Koszt: nic teraz; jeśli wygląd się nie spodoba, poprawka idzie w kodzie przy prośbie, co kosztuje więcej niż poprawka makiety. Cofnięcie później: uwaga do prośby i poprawka kodu.”
  - Source: doradca dnia w imieniu Mariusza, 2026-12-10: „T6 Q3 - a (makieta przed cyklem), ale werdykt o makiecie wydaję ja, nie Mariusz: wygląd w przyjętym kierunku to szczegół gustu, który agent ustala i pokazuje Mariuszowi całość w PR-ze (jego model decyzyjny, zasada 5). Gdy makieta będzie gotowa, podaj mi ścieżki obrazków; ocenię je i odpiszę werdykt do dokumentu zadania.”
- Pytanie 4: czy odpowiedzi tego zadania o wyglądzie i makieta wiążą agenta dosłownie, czy są progiem?
  - Answer: próg, jak w zadaniach 3, 17, 18, 19, 20 i 21 Projektu 2: odpowiedzi i makieta są punktem wyjścia; agent może od nich odejść w wyglądzie, słowach, proporcjach, odstępach i ułożeniu, pokazuje to na zrzutach w prośbie i mówi, od czego odszedł i dlaczego; nie sięga po warianty niewybrane i nie zmienia sposobu składania warunku z pytania 1. Koszt: odejście, które się nie spodoba, cofa jedna uwaga do prośby. Słaby punkt, który pytanie podało: agent może odejść od makiety w szczegółach, które już oceniono.
  - Not chosen:
    - dosłownie — „Koszt: każde ulepszenie, które agent zobaczy przy robocie, czeka na twoją uwagę przy przeglądzie; edytor wyjdzie najwyżej tak dobry, jak opisują go odpowiedzi i makieta. Cofnięcie później: zero.”
  - Source: doradca dnia w imieniu Mariusza, 2026-12-10, jak przy pytaniu 1 — tego pytania (T6 Q4) nie ma wśród wyjątków, więc przyjęta droga polecana a.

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
