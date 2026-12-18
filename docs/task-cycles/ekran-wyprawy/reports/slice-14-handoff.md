# Handoff — executor of Slice 14, task `ekran-wyprawy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator answers is that person's approval. You never ask the human; questions go back to the orchestrator in your answer.

- Worktree (work only here): `the task's worktree`, branch `task/ekran-wyprawy`; the base of your slice is the commit `git rev-parse HEAD` prints when you start (the orchestrator wrote it in the record). `.the-way` is at `389d57f1`.
- You make: a slice. Method: read whole `.the-way/task-cycle/change/SKILL.md` and then `.the-way/task-cycle/change/slice.md` (variant "a slice, or the retry of a slice"); read the other files that method names only when the step that names them comes. You have no skill tool.
- Your slice's section of the plan, the passages of the task its *Read* names, and the foundation entries, are below. You open neither the whole plan nor the whole task. The task binds where your section says less. Guideline files named in *Read* are read whole; code and tests by the ranges named, each file you change whole (a file the plan counts by ranges you read by those ranges and the part you change).
- Report path: `.runs/task-cycles/ekran-wyprawy/reports/slice-14-report.md` (first line is your status). It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); the note on files named `report...` leaves that case open. If the harness refuses the write, return the report whole.
- Your directory for working copies: `.runs/slice-14/`.
- `cycle.md` and other files of the record directory (other agents' handoffs, reports) are not yours to read unless this handoff names them.
- Commits: on the task branch, by path (`git add <paths>`, never `-A`, `.` or `-a`), messages in English in the repository's style (see `git log`), no push. Commit your work; leave a clean tree.
- Do not run the product's full gate (`npm test` with no file, or `python -B .the-way/gate/...`) — it is the orchestrator's or CI's (WAY-160); run the focused checks your slice's *Checks* name, and report each with its command and exit code. The mock-up the plan cites lies outside the repository, read-only, at `the folder of the mock-ups in the author's notes` (`przejscie.html`), its line numbers as the plan gives them.
- Your report holds your own-work check (WAY-164), **Other places that state what changed**, **Unread material**, **Searches not found or unclear**, the commands and exit codes of every check, for each failing test its result on your slice's base, and the working copies line.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository.

Remove your copies by full path before returning and say in the report where each stood and that it was removed.

## The walk

This slice alters what a user sees in the running product and its Goal names a walk: run the product as `.the-way/task-cycle/change/walkthrough.md` gives (read that file whole at the walk; read only the sections of `.claude/skills/loop2-play/SKILL.md` you need to run the game on this computer and to operate it in a browser, after you have read the code). The full gate (`npm test` without a file, the whole `npm test`) is held back and is not run by you; the walk is not held back. Where the Playwright MCP is unavailable, use the Playwright CLI as `loop2-play` gives. Screenshots go where `.the-way/task-cycle/change/ui_check.md` says; none stays in `reports/`.

## The foundation entries your slice reads, by identifier with the range as it stands now

- D-450: `foundations/decisions.md:12850-12926` as it stands now

(Entries marked "tied" were not edited because the current entry already states the part; read the current one.)

## The passages of the task your *Read* names (copied word for word, each with its file as its address)

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:62-62` To do, point 8

8. Wiersz ciała stoi jako cztery karty, każda z paskiem swojej wartości i minutami potrzeby, z objaśnieniem wartości tuż pod kartami (rzutowana D-311; dzisiejsze D-337 i D-450 bez zmiany), na telefonie w dwóch rzędach po dwie (makieta, linie 82–89 i 205–210). Tor paska stoi w `highlight`, a nie w ciemniejszej szarości makiety (rzutowana D-40, część wiążąca: „The bar of the button of a cell of the body row (D-44) has its track in `highlight`”; uzasadnienie: „The bar of the button of a cell of the body row takes the dark track of loop's bars”). Który kolor wypełnia pasek której wartości, jak stoi skala temperatury i ramka komórki temperatury oraz progi 3:1 stref, znacznika i ramki — to D-509, którą zapisuje to zadanie (punkt 19); przebudowa na karty ich nie zmienia.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:66-66` To do, point 9

9. Na komputerze pod wierszem ciała, obok rysunku mapy z linią kafelka pod nim, stoją plecak i wyposażenie jako plakietki przedmiotów (rzutowana D-311; makieta, linie 90–92, 211–214, 225 i 252): plecak pod nagłówkiem „Plecak {pieces}/{cap}”, jedna plakietka na rodzaj, z ikoną, nazwą i liczbą, dwa tłuki w jednej plakietce; wyposażenie pod nagłówkiem „Wyposażenie”, ręka główna przed kieszeniami, każda plakietka z ikoną, sztuką i miejscem, jak „tłuk w ręku” albo „2 × opatrunek pod ręką”, a „nic”, gdy postać nic nie trzyma. Plakietka broni w ręku głównej daje jej słowa z rzutowanej D-467, „{Przedmiot} — {n}/{limit} ciosów”, a dla egzemplarza „{Przedmiot} — {n}/{limit} ciosów, {d} obrażeń”, zaraz po sztuce; każdy toporek w kieszeni stoi w osobnej plakietce, w kolejności kieszeni, jako „{rzecz} pod ręką ({Przedmiot} — {n}/{limit} użyć)”, bez minut. Wyposażenie nie wchodzi do plakietek plecaka (rzutowana D-455). Wiersze pod plecakiem (D-186) stoją pod plakietkami wyposażenia. Plakietki łamią się w rzędy w swojej kolumnie i niczego nie przewijają w bok, także przy obszarze strony 360 px (rzutowane D-311, D-467). Plakietka przedmiotu jest nową wspólną kontrolką (rzutowana decyzja o wspólnych kontrolkach, w dzienniku D-501, i hasło „badge of an item”), której używa i plecak, i wyposażenie.

#### `.runs/task-cycles/ekran-wyprawy/frozen-task.md:78-78` To do, point 12

    - Pod wierszem ciała stoi najpierw otwarte objaśnienie wartości, potem pasek odkrycia, potem pasek zakładek (obecna D-450: objaśnienie „right under the four cells and above the backpack”; wpis o układzie telefonu: pasek odkrycia „above the tabs, under the body row”).


## Your section of the plan (copied word for word)

### Slice 14 — the tests of the body row after the backpack left it

- **Goal:** `tests/view/body-row-cells.test.mjs` and `tests/view/body-row-explanation.test.mjs` pass again: the cases that read the line of the backpack under the cells read what the body row draws after Slice 13 — the cells, the explanation right under them, and, where a case needs what stands under the row, as the explanation in the flow that moves it down (D-450), an element the case places after the row — each change naming its cause, the backpack leaving the body row for its card (To do 9; rule "Changing an existing test"), the numbers of the backpack held by `tests/view/item-badges.test.mjs` and `tests/view/world-goods.test.mjs`. No code changes; no player sees anything: no walk.
- **Change:** `tests/view/body-row-cells.test.mjs` · `tests/view/body-row-explanation.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md`
  · `src/browser/view/body-row-cells.tsx`
  · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:62-62` To do, point 8 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:66-66` To do, point 9 · `.runs/task-cycles/ekran-wyprawy/frozen-task.md:78-78` To do, point 12
  · `foundations/decisions.md:12842-12917` D-450
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/body-row-cells.test.mjs` · `npm test -- tests/view/body-row-explanation.test.mjs` · `npx eslint tests/view/body-row-cells.test.mjs tests/view/body-row-explanation.test.mjs` · `npx prettier --check tests/view/body-row-cells.test.mjs tests/view/body-row-explanation.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 13

