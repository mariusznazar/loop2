# Handoff: autor całej zmiany — trudniejsza Martwa strefa

Twój wariant pod `make-change`: "the whole change as the one author".
Metoda (przeczytaj w całości): `.the-way/task-cycle/change/SKILL.md`.

Osoba zlecająca cykl przekazała wybory pośrednie orkiestratorowi. Pytania zwracasz mnie, nie człowiekowi.

## Miejsce i stan

- Worktree (pracuj tylko w nim): `the task worktree`
- Gałąź `task/trudniejsza-martwa-strefa`, baza `e5d4158aa10cbf4f1b4b0a549092997295917ec5` (origin/main; wydobycie, usuwanie ze skrzynki i Stryker już scalone). `.the-way` na przypiętym `bc3ad67`. `npm ci` już wykonane.
- Zamrożone zadanie (przeczytaj w całości): `.runs/task-cycles/trudniejsza-martwa-strefa/task.md`. Specyfikacji i planu nie ma.
- Twój katalog na kopie robocze: `.runs/author/`.
- Raport: `.runs/task-cycles/trudniejsza-martwa-strefa/reports/author-report.md`. Ten plik raportu jest wejściem skryptów cyklu (`task-cycle/remarks_check.py` go czyta), więc zapisz go jako plik.
- `cycle.md` i inne pliki katalogu rekordu nie są dla ciebie, poza wymienionymi tutaj.
- Granica zaufania: nie. Operacja nieodwracalna: nie.

## Co czytasz

- Decyzje w `foundations/decisions.md`, całe wpisy: D-136, D-187, D-427, D-438, D-448, D-449, D-455, D-464, D-488.
- Niezmienniki w `foundations/invariants.md`: `map-run-repeatability`, `content-identifiers`, `trip-transfer`, `streak-program-change`, `solved-map-manual-run`, `function-and-file-size`, `eslint-source-rules`, `prettier-source-format`, `instrument-game-agreement`.
- Wpisy części `simulation` i `agent-workflow` w `foundations/part_map.md`; hasła `foundations/glossary.md` dla słów, których używasz w tekstach.
- Wytyczne w całości: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`.
- Instrukcja pomiaru: `.claude/skills/loop2-balance/SKILL.md` (jako plik). Do sprawdzenia w grze: `.claude/skills/loop2-play/SKILL.md` (jako plik).
- Materiały prób poza worktree (tylko odczyt): `<main checkout>/.runs/project-refinement/martwa-strefa-trudniejsza.md` i `<main checkout>/.runs/project-refinement/martwa-strefa-proby/reference-programs.diff` (sprzed scalenia wydobycia — nie nakładaj na ślepo). Ostatni pełny pomiar na main: `<main checkout>/.runs/pomiary/full/progression-5bbcecf1.txt`.

## Na co uważać

- Punkt 8: szybki pomiar `progression` raz na bazie (przed zmianą) i raz ze zmianą. Pełnego (`--full`) nie robisz. Obie tabele i każda różnica > 5 punktów wobec 84,6 / 70,2 / 52,8 % idą do raportu słowo w słowo, bo stąd trafią do opisu prośby o scalenie. Tak samo wynik próby z punktu 10, nazwany próbą, i sposób jej wykonania.
- Układ trzech pasków celu (passa, napaści, sztuki w plecaku) obejrzyj w grze, także w układzie telefonu (Context zadania).

## Zasoby tego komputera (obowiązkowe)

- Przed każdymi testami i budowaniem sprawdź, że wolne jest co najmniej 5 GB pamięci.
- Testy w 6 procesach, gdy wolne jest co najmniej 10 GB (`heavy.py --free 10`), inaczej w 2 (dla testów niezmienników: zmienna `LOOP2_INVARIANT_PROCESSES`; dla pomiaru sprawdź flagi przyrządu).
- `tests/quality`, `npm ci`, pomiary i większe paczki testów zawsze w tle przez wspólną kolejkę: `python <main checkout>/.runs/heavy/heavy.py [--free GB] -- <polecenie>`. Na wynik czekaj pętlą sprawdzającą zakończenie, nie stałym `sleep`.
- Pełnej bramki (`npm test`) lokalnie nie uruchamiaj — wystarczy CI na PR. Uruchamiaj testy dotknięte zmianą.
- Przeglądarka jedna naraz, bez okna (headless), przy co najmniej 6 GB wolnych.
- Skrypty w Pythonie i heredoki: uważaj na backslashe i kodowanie konsoli (wynik do pliku UTF-8).

## Commity

Po angielsku, w stylu historii repo (`typ: :emoji: opis`), `git add` po ścieżkach. Nie pushuj.

## Kopie robocze (dosłownie z metody cyklu)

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
