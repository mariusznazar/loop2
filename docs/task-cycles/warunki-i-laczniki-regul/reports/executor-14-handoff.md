# Handoff: executor-14, slice 14

You are the executor of slice 14 in a task cycle of the-way on the product loop2. The person who requested this cycle has delegated its intermediate choices to the orchestrator; no choice or go-ahead of the orchestrator is that person's approval.

- Worktree (work from its root): the task's worktree, branch `task/warunki-i-laczniki-regul`. Your slice's base, the head as you start: `618a8b8dbbcb7bc0f0436675ca5380793b70c6ab`. Dependencies are installed (`npm ci` done); Ruff for a changed Python file is `.runs/quality-venv/Scripts/ruff.exe` (`check` and `format --check`).
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), variant "a slice, or the retry of a slice".
- Stage and boundary: your slice alone, as the section below gives it; commit on the branch and return before review. Do not push.
- Trust boundary: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`. The cycle prepares the rise of the saved game's version and never deploys it.
- Limits on checks (they hold back no walk through the running game): never run `npm test` without a file, which is the whole gate; run one test file as `npm test -- <file>`. Never run the full `progression` measurement.
- `foundation_check.py` reads only the files git tracks: run it after your commit (or after `git add`), so that its verdict covers a new test file. A new test file of `tests/sim/` is listed in `stryker.config.json`.
- Frozen task: `.runs/task-cycles/warunki-i-laczniki-regul/task.md`; plan: `.runs/task-cycles/warunki-i-laczniki-regul/plan.md`. Read of them what this handoff copies below; open more only where your slice needs it, and name the reach in your report.
- Your directory for working copies: `.runs/executor-14/`.
- Report: `.runs/task-cycles/warunki-i-laczniki-regul/reports/executor-14-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, commits, a one-line check result and the report's path.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, beyond the ones this handoff names.
- Your slice changes what a user sees: walk it in the running game as `.the-way/task-cycle/change/walkthrough.md` gives, with `.claude/skills/loop2-play/SKILL.md`.
- Reference outside the worktree, read-only: the accepted mockup in `.runs/project-refinement/makieta-warunki-i-laczniki-regul/`.
- Slices 9 to 13 changed the editor; their reports `reports/executor-9-report.md` to `reports/executor-13-report.md` of the cycle's record name the screenshots they pushed to `mariusznazar/screenshots` on the branch `loop2/warunki-i-laczniki-regul` and the departures from the mockup, which you may read.
- The screenshots repository is public: no screenshot shows an address, a name or a note of a real person.

## Your slice, copied word for word from the plan

### Slice 14 — the styleguide's rule of the program editor and the screenshots before and after

- **Goal:** First, the rule "Program editor" of `guidelines/styleguide-browser-view.md` says what the rows and headers of the list show after Slices 12 and 13, its examples "Good" and "Bad" standing on them (To do 10); this is the slice's one commit. Slice 13 drew the condition of a row in the role `text`, and the rule "Program editor" still gives it `text-secondary` (about lines 1467, 1475-1477, 1497-1498 and 1523-1526 of the file): the rule says the roles the list draws now. Then the request can show what To do 11 asks: screenshots of the program editor before the change and after it, in the computer layout (a window of 1600 × 1000) and in the phone layout at a page area 360 px wide, in states as alike as can be — a program with several groups and rules, the rows with the signs of a map run, and an open window of a rule; after the change also a rule and a group with a joined condition, a bracket among its parts, and the window of a rule while such a condition is composed; also a condition three brackets deep at 360 px, and the controls „W nawias” and the arrows of a row at work. The screenshots "before" are taken from the base commit 2db16d16, in a worktree of it under the slice's directory for working copies, made and removed as the dispatch's paragraph on working copies gives; those "after" from the slice's head; the state of the game "before" may be composed as `zrodlo/stan-przed.mjs` of the mockup composed it. Each is pushed as D-418 and D-419 give, to the directory `loop2/warunki-i-laczniki-regul/` of the repository `mariusznazar/screenshots` on its branch `loop2/warunki-i-laczniki-regul`, beside those Slice 12 pushed. The report gives for each screenshot its link, the commit, the screen, the layout and the state, pairs before and after side by side, ready for the description of the request; beyond the rule of the styleguide it changes no file.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `.runs/task-cycles/warunki-i-laczniki-regul/task.md:49-53` To do ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:62-66` To do; Acceptance criteria ·
  `.runs/task-cycles/warunki-i-laczniki-regul/task.md:87-91` Questions to settle ·
  `foundations/decisions.md:1692-1720` D-418; D-419 · `foundations/decisions.md:5627-5646` D-396 ·
  `guidelines/styleguide-browser-view.md:1463-1547` Program editor · `src/browser/view/rule-list.tsx` ·
  `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md` · the mockup's
  zrodlo/stan-przed.mjs in .runs/project-refinement/makieta-warunki-i-laczniki-regul/ of the main checkout (../../project-refinement/makieta-warunki-i-laczniki-regul/ from the worktree's root), read only
- **Model:** same — it writes a rule of the styleguide from the screens built, beside taking the screenshots
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `gh api repos/mariusznazar/screenshots/branches/loop2/warunki-i-laczniki-regul` answers with the branch ·
  each link of the report, opened with `?raw=true`, gives the picture it names
- **Depends on:** Slice 13

## Current ranges

The entries and files moved since the plan was written; these ranges hold.

- `foundations/decisions.md:1692-1720` of the plan is now `foundations/decisions.md:1692-1721`
- `foundations/decisions.md:5627-5646` of the plan is now `foundations/decisions.md:5627-5647`

## Passages of the task your *Read* names, word for word

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 49-53:

6. Edytor programu — na ekranie Programy i na ekranie przejścia, w układzie komputera i w układzie telefonu — jest czytelniejszy niż dziś w całości: wiersze reguł, nagłówki grup, okno reguły i okno grupy, nie tylko miejsce warunku złożonego (definicja, „In scope”, pozycja 7). Co w dzisiejszym edytorze najbardziej się zlewa, zapisy nie mówią (pytanie 5); kierunek zmiany pokazuje makieta, przyjęta przez doradcę dnia z uwagami (pytania 3 i 12): czynności w jednej kolumnie pod warunkami, łącznik słowem na początku linii, kolory stanu reguł na ekranie przejścia zostają, okno składa listy czytelnie. Cykl bierze z makiety układ wierszy reguł, nagłówków grup oraz okna reguły i grupy, z progiem z pytania 4 (punkt 11). Uwagi doradcy są wskazówkami dla cyklu:
   - długość: lista na ekranie Programy rośnie w makiecie z ok. 615 do ok. 960 px, głównie przez reguły z jednym warunkiem, które zajmują dwie linie (np. „Zawsze / → Idź — ognisko”); reguła z jednym warunkiem może zostać w jednej linii jak dziś (warunek → czynność), a w osobnych liniach stoją tylko warunki złożone — cykl wybiera, co czyta się lepiej, i pokazuje w prośbie o scalenie zestawienie obu na tym samym programie, w układzie komputera i przy 360 px;
   - nawias na liście (w makiecie reguła 1.2): nawias otwierający stoi przesunięty w prawo względem kolumny tekstu i wygląda jak błąd wyrównania; nawias ma stać tak, żeby warunki w nim zaczynały się w tej samej kolumnie co pozostałe, albo lista pokazuje nawias jak okno — wcięciem z linią po lewej — żeby lista i okno mówiły tym samym językiem;
   - trzy poziomy nawiasów przy 360 px nie przechodzą w makiecie sprawdzenia: cykl ogranicza wcięcie na kolejnych poziomach, bez blokowania „+ nawias”, bo wpis mówi o dowolnej głębokości (punkt 7), i pokazuje ten przypadek na zrzucie w prośbie o scalenie.
7. Edytor po zmianie mieści się w układzie telefonu przy 360 px bez przewijania w bok i bez tekstu poza ramką, także przy warunku zagnieżdżonym w kilku nawiasach, a każda jego kontrolka ma cel dotyku co najmniej 48 × 48 px (D-396). Głębokość nawiasów zostaje dowolna (punkt 1); od pewnego poziomu wcięcie przestaje rosnąć, a od którego i jak gracz widzi wtedy głębokość, ustala cykl po pomiarze przy 360 px (w makiecie przy trzecim poziomie przełącznik „wszystkie / którykolwiek” wychodzi o 3 px poza ramkę; tak samo trzecia wskazówka werdyktu makiety, punkt 6).

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 62-66:

11. Opis prośby o scalenie pokazuje zestawienie zrzutów edytora programu przed zmianą i po niej, w układzie komputera (okno 1600 × 1000) i w układzie telefonu przy 360 px, w możliwie podobnych stanach: program z kilkoma grupami i regułami, wiersze ze znakami stanu w przejściu i otwarte okno reguły; po zmianie dochodzą reguła i grupa z warunkiem złożonym, także z nawiasem, i okno reguły w trakcie składania takiego warunku. Zrzuty leżą w repozytorium zrzutów tak, jak dają D-418 i D-419. Odpowiedzi tego zadania o wyglądzie i przyjęta makieta są progiem: cykl może od nich odejść w wyglądzie, słowach, proporcjach, odstępach i ułożeniu, a opis prośby mówi przy zrzutach, od czego odszedł i dlaczego; nie sięga po drogi niewybrane i nie zmienia sposobu składania warunku z punktów 1 i 2 (pytanie 4). Do zestawienia dochodzą zrzuty, których żądają wskazówki werdyktu makiety (punkt 6) — reguła z jednym warunkiem w jednej linii i w dwóch na tym samym programie oraz trzy poziomy nawiasów przy 360 px — i zrzuty kontrolek brania w nawias i przestawiania wierszy (punkt 2).

### Acceptance criteria

- Na zestawieniu zrzutów Mariusz ocenia edytor programu po zmianie jako czytelniejszy niż przed nią, w układzie komputera i przy 360 px.

From `.runs/task-cycles/warunki-i-laczniki-regul/task.md`, lines 87-91:

- Pytanie 4: czy odpowiedzi tego zadania o wyglądzie i makieta wiążą agenta dosłownie, czy są progiem?
  - Answer: próg, jak w zadaniach 3, 17, 18, 19, 20 i 21 Projektu 2: odpowiedzi i makieta są punktem wyjścia; agent może od nich odejść w wyglądzie, słowach, proporcjach, odstępach i ułożeniu, pokazuje to na zrzutach w prośbie i mówi, od czego odszedł i dlaczego; nie sięga po warianty niewybrane i nie zmienia sposobu składania warunku z pytania 1. Koszt: odejście, które się nie spodoba, cofa jedna uwaga do prośby. Słaby punkt, który pytanie podało: agent może odejść od makiety w szczegółach, które już oceniono.
  - Not chosen:
    - dosłownie — „Koszt: każde ulepszenie, które agent zobaczy przy robocie, czeka na twoją uwagę przy przeglądzie; edytor wyjdzie najwyżej tak dobry, jak opisują go odpowiedzi i makieta. Cofnięcie później: zero.”
  - Source: doradca dnia w imieniu Mariusza, 2026-12-10, jak przy pytaniu 1 — tego pytania (T6 Q4) nie ma wśród wyjątków, więc przyjęta droga polecana a.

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
