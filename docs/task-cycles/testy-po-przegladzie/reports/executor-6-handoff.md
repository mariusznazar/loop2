# Handoff: executor-6

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your answer is never that person's approval.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/change/SKILL.md` (make-change), variant: "a slice, or the retry of a slice". Read it whole.
- Stage and boundary: slices 6, 7, 8, 9, 10 of the plan, in this order, and only them; you are the one agent of this package (the orchestrator's choice). Commit your work on the task branch (by path, English messages in the form of the repository's commits). Do not push.
- Base of the slice: 86c589d41
- Frozen task: `.runs/task-cycles/testy-po-przegladzie/task.md`; plan: `.runs/task-cycles/testy-po-przegladzie/plan.md` (your passages are copied below).
- Spec: none. Trust boundary: yes (scripts/audit_dependencies.py, scripts/kitchen-sink.mjs, scripts/local-start.mjs). Irreversible operation: no.
- Working copies directory: `.runs/executor-6/`
- Report: `.runs/task-cycles/testy-po-przegladzie/reports/executor-6-report.md`. That file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it).
- Keep each slice's own commits (never one commit across two slices), do each slice's checks, and give in your one report a section per slice with its base, head, checks with exit codes and the sections the method asks.
- `cycle.md` and the other files of the cycle's record directory are not yours to read unless named here.
- `main` with two other tasks was merged in (86c589d41) after the plan was written: where a line range of code or tests in your *Read* no longer matches, find the passage by name. `foundation_check.py` shows 22 errors that stand on `main` itself (D-1023 used twice); they are not yours and you do not fix them.
- How to break by hand without losing time: run each break only with the test files meant to catch it and the few that exercise the broken function, never with every save test file, and not with the slow `tests/sim/carried-fields*.test.mjs` unless the break is about the listing of fields. Any run of more than two test files, or one holding a slow file (`carried-save.test.mjs` takes minutes), goes through the shared queue, also from a script of your own.


## Your section of the plan, word for word

### Slice 6 — the gate test catches the lost time limit of the start command

- **Goal:** A case of `tests/quality/test_docker_gate.py` fails when the time limit on the command `docker desktop start` itself (`START_COMMAND_LIMIT` in `scripts/docker_gate.py`) disappears while that command hangs. The case uses the stand-in of Docker, never the computer's Docker, and ends by itself on the broken code too. `scripts/docker_gate.py` does not change.
- **Change:** `tests/quality/test_docker_gate.py`
- **Read:** `.runs/task-cycles/testy-po-przegladzie/task.md:32-32` To do, point 1 · `.runs/task-cycles/testy-po-przegladzie/task.md:78-78` Acceptance criteria · `foundations/decisions.md:1675-1691` D-390 · `foundations/invariants.md:1368-1377` gate-docker-start-waits-once · `guidelines/coding.md` · `guidelines/testing.md` · `scripts/docker_gate.py` · `tests/quality/docker_standin.py`
- **Model:** same — a test on a hanging command that must end by itself on broken code
- **Risk:** none
- **Checks:** Before the first run: at least 5 GB of memory free; where `node_modules` is absent, `npm ci` through the queue `python .runs/heavy/heavy.py of the main checkout -- <command>`; tests in 2 processes; single files first, a larger batch and `tests/quality` through the queue; never `npm test` with no file. Each changed or added test is seen failing once on product code broken by hand for that purpose; the break is undone (`git diff --stat -- src scripts balance` prints nothing of it) and the report gives the break and the failure. Through the queue `npm test -- tests/quality/test_docker_gate.py`; `python -B .the-way/elements/common/foundation_check.py` where a `decision:` line is written.
- **Depends on:** none

## Passages of the task your *Read* names

`.runs/task-cycles/testy-po-przegladzie/task.md:32-32` (To do, point 1):

1. `tests/quality/test_docker_gate.py`: test łapie zniknięcie limitu czasu na samo polecenie `docker desktop start` (`START_COMMAND_LIMIT` w `scripts/docker_gate.py`), gdy to polecenie wisi (loop2#89-3).

`.runs/task-cycles/testy-po-przegladzie/task.md:78-78` (Acceptance criteria):

- Każdy test zmieniony albo dodany w punktach 1–8 raz widziano z porażką na celowo zepsutym kodzie.

## Also read (current ranges; where they differ from the plan's, these hold)

- `foundations/decisions.md:1675-1691` D-390
- `foundations/invariants.md:1368-1377` gate-docker-start-waits-once
- `guidelines/coding.md` 
- `guidelines/testing.md` 
- `scripts/docker_gate.py` 
- `tests/quality/docker_standin.py` 

## Slice 7: your section of the plan, word for word

### Slice 7 — three view tests catch their defects

- **Goal:** (a) In `tests/view/send-card.test.mjs` the release `holdFrames` gives fails when no frame was held. (b) In `tests/view/body-row-motion.test.mjs` the test of the text of a blow fails on any movement of the text however written (`margin-bottom`, `inset`, `scale`, `rotate` among them), since the frames of its motion change only `opacity`, and on a fading in jumps instead of a smooth one (`steps(…)`, `step-start`, `step-end`, written inside a frame too), except under reduced motion, where `step-end` stays required. (c) `tests/view/tutorial-campfire-editing.test.mjs` fails when the step of the tutorial on the campfire no longer gets the open pick of an action as a place to keep clear of; today it checks only the mark on the pick. No code in `src/` changes.
- **Change:** `tests/view/send-card.test.mjs` · `tests/view/body-row-motion.test.mjs` · `tests/view/tutorial-campfire-editing.test.mjs`
- **Read:** `.runs/task-cycles/testy-po-przegladzie/task.md:33-35` To do, points 2 to 4 · `.runs/task-cycles/testy-po-przegladzie/task.md:78-78` Acceptance criteria · `.runs/task-cycles/testy-po-przegladzie/task.md:195-195` Out of scope · `foundations/decisions.md:13470-13529` D-450 · `foundations/decisions.md:13530-13572` D-509 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `tests/view/send-card.test.mjs:1225-1250` · `tests/view/send-card.test.mjs:1695-1735` · `tests/view/send-card.test.mjs:2580-2625` · `src/browser/run-screen.css:1150-1290` · `src/browser/view/controls/react-tutorial-step.tsx:365-420` · `src/browser/view/tutorial-layer.tsx:50-90`
- **Model:** same — tests on motion and tutorial placement that must catch every way of writing the defect
- **Risk:** none
- **Checks:** Before the first run: at least 5 GB of memory free; where `node_modules` is absent, `npm ci` through the queue `python .runs/heavy/heavy.py of the main checkout -- <command>`; tests in 2 processes; single files first, a larger batch and `tests/quality` through the queue; never `npm test` with no file. Each changed or added test is seen failing once on product code broken by hand for that purpose; the break is undone (`git diff --stat -- src scripts balance` prints nothing of it) and the report gives the break and the failure. For (b) one break of each kind named: a movement by another property, and a fading in jumps written inside a frame. Then `npm test -- <each of the three files>`.
- **Depends on:** none

## Slice 7: passages of the task

`.runs/task-cycles/testy-po-przegladzie/task.md:33-35` (To do, points 2 to 4):

2. `tests/view/send-card.test.mjs`, funkcja `holdFrames`: zwolnienie wstrzymanych klatek pada, gdy żadna klatka nie została wstrzymana (loop2#177-15).
3. `tests/view/body-row-motion.test.mjs`: test napisu z ciosem pada przy każdym przesunięciu napisu, jakkolwiek zapisanym (`margin-bottom`, `inset`, `scale`, `rotate`), bo klatki ruchu napisu zmieniają tylko `opacity`, i przy znikaniu skokami zamiast płynnie (`steps(…)`, `step-start`, `step-end`, także wpisanymi w klatkę), poza ograniczonym ruchem, gdzie `step-end` zostaje wymagany (loop2#179-5).
4. `tests/view/tutorial-campfire-editing.test.mjs`: test pada, gdy krok samouczka o ognisku przestaje dostawać otwarty wybór czynności jako miejsce, które ma omijać; dziś sprawdza tylko znacznik na wyborze (loop2#223-6).

`.runs/task-cycles/testy-po-przegladzie/task.md:78-78` (Acceptance criteria):

- Każdy test zmieniony albo dodany w punktach 1–8 raz widziano z porażką na celowo zepsutym kodzie.

`.runs/task-cycles/testy-po-przegladzie/task.md:195-195` (Out of scope):

- Kod gry (`src/`). Usterkę gry znalezioną przy psuciu kodu cykl opisuje w prośbie razem ze sposobem odtworzenia, a nie poprawia i nie dodaje dla niej testu (pytanie 8). Gdy usterka psuje albo gubi zapis gracza, sesja od razu pisze o niej do sesji „Pętla /doradca-dnia”, a gdy tej sesji nie ma, do Mariusza.

## Slice 7: also read

- `foundations/decisions.md:13577-13638` D-450
- `foundations/decisions.md:13639-13681` D-509
- `guidelines/coding.md` 
- `guidelines/testing.md` 
- `guidelines/styleguide-browser-view.md` 
- `tests/view/send-card.test.mjs:1225-1250` 
- `tests/view/send-card.test.mjs:1695-1735` 
- `tests/view/send-card.test.mjs:2580-2625` 
- `src/browser/run-screen.css:1150-1290` 
- `src/browser/view/controls/react-tutorial-step.tsx:365-420` 
- `src/browser/view/tutorial-layer.tsx:50-90` 

## Slice 8: your section of the plan, word for word

### Slice 8 — figure, end-of-run window and focus tests

- **Goal:** (a) The test of the figure of a character on the screen Postać (D-445) covers a paused map run, and the test of the end-of-run window (D-323) presses Escape after an error no code of the game handled and finds the window standing; where one of these cases stands already, nothing is added for it and the report names the test for the description of the request. (b) The selector by which `closeSentence` in `src/browser/view/page-places.ts` chooses where the focus returns after „Zamknij” has each of its parts broken on its own (`:scope >`, `[tabindex="-1"]`, `:not([hidden])`), and a test fails on each, added only where none does; the return of focus to the screen itself is already checked by `tests/view/page-carried-save.test.mjs`. Where breaking shows a real defect of the game: no test for it, nothing changed in `src/`, and the executor reports it with the way to reproduce it at once, saying whether it damages or loses a player's save.
- **Change:** `tests/view/character-screen.test.mjs` · `tests/view/end-window-game.test.mjs` · `tests/view/page-carried-save.test.mjs`
- **Read:** `.runs/task-cycles/testy-po-przegladzie/task.md:37-37` To do, point 6 · `.runs/task-cycles/testy-po-przegladzie/task.md:38-39` To do, point 7 · `.runs/task-cycles/testy-po-przegladzie/task.md:48-48` To do, point 7, the selector · `.runs/task-cycles/testy-po-przegladzie/task.md:121-126` Questions to settle, 8 · `.runs/task-cycles/testy-po-przegladzie/task.md:78-78` Acceptance criteria · `foundations/decisions.md:5072-5090` D-323 · `foundations/decisions.md:5195-5214` D-445 · `foundations/decisions.md:5055-5071` D-286 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `tests/view/character-screen.test.mjs:1120-1250` · `tests/view/end-window-game.test.mjs:100-125` · `tests/view/end-window-game.test.mjs:1330-1348` · `src/browser/view/page-places.ts` · `tests/view/page-carried-save.test.mjs`
- **Model:** same — breaking the focus selector part by part needs judgment
- **Risk:** none
- **Checks:** Before the first run: at least 5 GB of memory free; where `node_modules` is absent, `npm ci` through the queue `python .runs/heavy/heavy.py of the main checkout -- <command>`; tests in 2 processes; single files first, a larger batch and `tests/quality` through the queue; never `npm test` with no file. Each changed or added test is seen failing once on product code broken by hand for that purpose; the break is undone (`git diff --stat -- src scripts balance` prints nothing of it) and the report gives the break and the failure. Then `npm test -- <each changed test file>`; `python -B .the-way/elements/common/foundation_check.py` where a `decision:` line is written.
- **Depends on:** none

## Slice 8: passages of the task

`.runs/task-cycles/testy-po-przegladzie/task.md:37-37` (To do, point 6):

6. Test postaci na ekranie Postać (D-445) obejmuje wstrzymane przejście mapy, a test okna końca przejścia (D-323) naciska Escape po błędzie, którego gra nie obsłużyła. Jeśli któryś przypadek już stoi, opis prośby go wskazuje.

`.runs/task-cycles/testy-po-przegladzie/task.md:38-39` (To do, point 7):

7. Zachowania czytania starych zapisów gry, które https://github.com/mariusznazar/loop2/pull/233 („Minor findings”, punkt 2) zostawił bez testu: każde zepsuć ręcznie i dopisać test tam, gdzie żaden dzisiejszy nie pada. Najpierw te, których usterka zepsułaby albo zgubiła coś z zapisu gracza. Są to:
    - `at < seen` w `src/browser/sim/carried-save.ts`;

`.runs/task-cycles/testy-po-przegladzie/task.md:48-48` (To do, point 7, the selector):

    - selektor, którym `closeSentence` w `src/browser/view/page-places.ts` wybiera, dokąd wraca fokus po „Zamknij”: zepsuć każdą jego część osobno; sam powrót fokusu na ekran sprawdza już `tests/view/page-carried-save.test.mjs`.

`.runs/task-cycles/testy-po-przegladzie/task.md:121-126` (Questions to settle, 8):

- 8. Co z testem, gdy ręczne psucie z punktu 7 pokaże prawdziwą usterkę gry?
  - Answer: a — test nie wchodzi; prośba opisuje usterkę i sposób jej odtworzenia, a poprawka z testem idzie jako osobne zadanie. Usterkę, która psuje albo gubi zapis gracza, sesja zgłasza doradcy dnia od razu.
  - Not chosen:
    - b, test jako oczekiwana porażka — w repozytorium zostaje wyjątek, który trzeba potem zdjąć
    - c, poprawka w tym zadaniu — zadanie o testach zmienia kod gry i może zderzyć się z potrawami
  - Source: doradca dnia, sesja „Pętla /doradca-dnia”, za Mariusza, 2026-12-29; Mariusz nie potwierdził osobno: „1 a; usterkę, która psuje albo gubi zapis gracza, sesja zgłasza doradcy dnia od razu, nie dopiero w opisie PR, a ja od razu ruszam osobną poprawkę”. Słaby punkt pokazany przy pytaniu: bez testu w repozytorium nic o usterce nie przypomina.

`.runs/task-cycles/testy-po-przegladzie/task.md:78-78` (Acceptance criteria):

- Każdy test zmieniony albo dodany w punktach 1–8 raz widziano z porażką na celowo zepsutym kodzie.

## Slice 8: also read

- `foundations/decisions.md:5072-5090` D-323
- `foundations/decisions.md:5195-5214` D-445
- `foundations/decisions.md:5055-5071` D-286
- `guidelines/coding.md` 
- `guidelines/testing.md` 
- `guidelines/styleguide-browser-view.md` 
- `tests/view/character-screen.test.mjs:1120-1250` 
- `tests/view/end-window-game.test.mjs:100-125` 
- `tests/view/end-window-game.test.mjs:1330-1348` 
- `src/browser/view/page-places.ts` 
- `tests/view/page-carried-save.test.mjs` 

## Slice 9: your section of the plan, word for word

### Slice 9 — true names and comments, first four files

- **Goal:** Only words change, every check stays: (1) in `tests/view/character-gear.test.mjs` the name of the test „the blows left of a club…” and the comment above it no longer say that the limit of a stick follows the skills, since the test checks the limit from the data; (2) in the same file the comment „a slot that nothing fits (the second hand, the head, …)” no longer lists places each of which has its item; (3) in `tests/view/rule-panel-descriptions.test.mjs` the name with „no window of a rule holds one” no longer speaks of a window of a rule, which the game does not have; (4) `tests/view/rule-pick-view.test.mjs` and `tests/view/rule-editing-place.test.mjs` lose „They stand against no code yet” and the numbers of the slices of an old plan.
- **Change:** `tests/view/character-gear.test.mjs` · `tests/view/rule-panel-descriptions.test.mjs` · `tests/view/rule-pick-view.test.mjs` · `tests/view/rule-editing-place.test.mjs`
- **Read:** `.runs/task-cycles/testy-po-przegladzie/task.md:65-71` To do, point 17, items 1 to 4 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** Before the first run: at least 5 GB of memory free; where `node_modules` is absent, `npm ci` through the queue `python .runs/heavy/heavy.py of the main checkout -- <command>`; tests in 2 processes; single files first, a larger batch and `tests/quality` through the queue; never `npm test` with no file. `git diff` shows only comments and names of tests; `npm test -- <each of the four files>`.
- **Depends on:** none

## Slice 9: passages of the task

`.runs/task-cycles/testy-po-przegladzie/task.md:65-71` (To do, point 17, items 1 to 4):

Nazwy i komentarze testów, które mówią nieprawdę:

17. Zmieniają się tylko słowa, a sprawdzenia zostają, poza jednym wskazanym niżej:
    1. `tests/view/character-gear.test.mjs`: nazwa testu „the blows left of a club…” i komentarz nad nim mówią, że granica patyka idzie za umiejętnościami, a test sprawdza granicę z danych (loop2#190-10).
    2. `tests/view/character-gear.test.mjs`: komentarz „a slot that nothing fits (the second hand, the head, …)” wymienia miejsca, z których każde ma już swój przedmiot (loop2#194-7).
    3. `tests/view/rule-panel-descriptions.test.mjs`: nazwa z „no window of a rule holds one”, choć gra nie ma okna reguły (loop2#221-4).
    4. `tests/view/rule-pick-view.test.mjs` i `tests/view/rule-editing-place.test.mjs`: „They stand against no code yet” i numery kawałków planu (loop2#221-8).

## Slice 9: also read

- `guidelines/coding.md` 
- `guidelines/testing.md` 
- `guidelines/styleguide-browser-view.md` 

## Slice 10: your section of the plan, word for word

### Slice 10 — true names and comments, the rest

- **Goal:** (5) In `tests/view/condition-window.test.mjs` the check that there is no `.combiner-pill` goes, since the game has no such name (the one check that changes); (6) in the same file the comment „which D-306 names as a violation” says that D-306 gives that jump as a rejected way; (7) in `tests/sim/archetypes.test.mjs` each `decision:` line beside the names of the figures that points at a sentence the test does not check gets a sentence the test does check, and where the foundation holds none, the line goes.
- **Change:** `tests/view/condition-window.test.mjs` · `tests/sim/archetypes.test.mjs`
- **Read:** `.runs/task-cycles/testy-po-przegladzie/task.md:72-74` To do, point 17, items 5 to 7 · `foundations/decisions.md:11820-11847` D-306 · `foundations/decisions.md:1149-1163` D-82 · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md`
- **Model:** same — picking the sentence a test checks among foundation entries needs judgment
- **Risk:** none
- **Checks:** Before the first run: at least 5 GB of memory free; where `node_modules` is absent, `npm ci` through the queue `python .runs/heavy/heavy.py of the main checkout -- <command>`; tests in 2 processes; single files first, a larger batch and `tests/quality` through the queue; never `npm test` with no file. `npm test -- tests/view/condition-window.test.mjs`; `npm test -- tests/sim/archetypes.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`. The decisions the `decision:` lines of `tests/sim/archetypes.test.mjs` quote are found by their identifiers with the skill `the-way-find-foundation-entries`.
- **Depends on:** none

## Slice 10: passages of the task

`.runs/task-cycles/testy-po-przegladzie/task.md:72-74` (To do, point 17, items 5 to 7):

    5. `tests/view/condition-window.test.mjs`: sprawdzenie, że nie ma `.combiner-pill`, nie może się nie udać, bo tej nazwy nie ma w grze; znika (loop2#221-8).
    6. `tests/view/condition-window.test.mjs`: komentarz „which D-306 names as a violation”; D-306 podaje ten przeskok jako odrzuconą drogę (loop2#211-5).
    7. `tests/sim/archetypes.test.mjs`: linie `decision:` przy nazwach postaci wskazują zdania, których test nie sprawdza; linia dostaje zdanie, które test sprawdza, a gdy takiego nie ma, znika (loop2#231-8).

## Slice 10: also read

- `foundations/decisions.md:11925-11952` D-306
- `foundations/decisions.md:1149-1163` D-82
- `guidelines/coding.md` 
- `guidelines/testing.md` 
- `guidelines/styleguide-browser-view.md` 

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

## Limits of this computer (the user's words bind every agent)

Several sessions work on this computer at once.
- Before every test run or build, check that at least 5 GB of memory is free.
- Tests always run in 2 processes. Never use `--free 10` and never 6 processes.
- Run single test files first. Every larger batch of tests, `tests/quality`, `npm ci` and every longer
  measurement goes in the background through the shared queue:
  `python .runs/heavy/heavy.py of the main checkout -- <command>`
- Wait for a background result with a loop that checks for it, never with one fixed sleep.
- Never run the full gate (`npm test` with no file) on this computer; CI on the request is the gate.
- At most one browser at a time, only with at least 6 GB free, headless.
