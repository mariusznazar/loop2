# Handoff: przegląd całej zmiany — trudniejsza Martwa strefa

Metoda (przeczytaj w całości): `.the-way/task-cycle/review/SKILL.md` (`review-change`), przegląd całej zmiany. Zmiany nie robiłeś. Niczego w repozytorium nie zmieniasz.

- Worktree: `the task worktree`, gałąź `task/trudniejsza-martwa-strefa`.
- Zakres: `e5d4158aa10cbf4f1b4b0a549092997295917ec5..b0966fa4`.
- Zamrożone zadanie (w całości): `.runs/task-cycles/trudniejsza-martwa-strefa/task.md`. Specyfikacji i planu nie ma; zmiana bez planu, jeden autor.
- Granica zaufania: nie. Operacja nieodwracalna: nie.
- Zadanie zmieniło się w trakcie cyklu (punkt 9 i pytanie 7: próba nie podnosi liczb); kopia `task.md` jest aktualna, commit b0966fa4 cofa II i III do 7 i 8.
- Raport autora (z tabelami pomiarów i próbą; skrypt próby i tabele leżą obok niego): `.runs/task-cycles/trudniejsza-martwa-strefa/reports/author-report.md`.
- Fundament i wytyczne wybierasz sam. Autor podał, że wpisów D-136, D-187, D-427, D-438, D-448, D-449, D-455, D-464, D-488 nie czytał w całości, a `tests/sim/reference-programs.mjs` tylko w zakresach — weź to pod uwagę przy ocenie.
- Autor zgłosił: w układzie 1280 x 720, przy pauzie, na „Martwa strefa III” przycisk „Zakończ” w nagłówku wyprawy spada do drugiej linii (zrzuty w raporcie).
- Katalog na kopie robocze: `.runs/review-whole-2/`.
- Raport: `.runs/task-cycles/trudniejsza-martwa-strefa/reports/review-whole-2-report.md` — jest wejściem skryptów cyklu (`task-cycle/remarks_check.py`), więc zapisz go jako plik.
- `cycle.md` i inne pliki katalogu rekordu, poza wymienionymi, nie są dla ciebie.

## Zasoby tego komputera (obowiązkowe)

- Przed testami i budowaniem co najmniej 5 GB wolnej pamięci; testy w 6 procesach przy co najmniej 10 GB wolnych, inaczej w 2.
- Testy i pomiary w tle przez kolejkę: `python <main checkout>/.runs/heavy/heavy.py [--free GB] -- <polecenie>`; na wynik czekaj pętlą, nie stałym `sleep`.
- Pełnej bramki (`npm test`) i `progression --full` nie uruchamiaj. Przeglądarka jedna naraz, bez okna, przy co najmniej 6 GB wolnych.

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
