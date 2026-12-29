# Handoff: executor-2

The person who requested this cycle has delegated intermediate choices to the orchestrator. Your answer is never that person's approval.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/change/SKILL.md` (make-change), variant: "a slice, or the retry of a slice". Read it whole.
- Stage and boundary: slice 2 of the plan, and only it. Commit your work on the task branch (by path, English messages in the form of the repository's commits). Do not push.
- Base of the slice: ff75ddf8a
- Frozen task: `.runs/task-cycles/testy-po-przegladzie/task.md`; plan: `.runs/task-cycles/testy-po-przegladzie/plan.md` (your passages are copied below).
- Spec: none. Trust boundary: yes (scripts/audit_dependencies.py, scripts/kitchen-sink.mjs, scripts/local-start.mjs). Irreversible operation: no.
- Working copies directory: `.runs/executor-2/`
- Report: `.runs/task-cycles/testy-po-przegladzie/reports/executor-2-report.md`. That file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it).
- `cycle.md` and the other files of the cycle's record directory are not yours to read unless named here.
- How to break by hand without losing time: run each break only with the test files meant to catch it and the few that exercise the broken function, never with every save test file, and not with the slow `tests/sim/carried-fields*.test.mjs` unless the break is about the listing of fields. Any run of more than two test files, or one holding a slow file (`carried-save.test.mjs` takes minutes), goes through the shared queue, also from a script of your own.


## Your section of the plan, word for word

### Slice 2 — tests of reading old saves, second part

- **Goal:** Each of these behaviours has been broken by hand, one at a time, and each has a test that fails on that break, added only where no existing test fails: the game carried over after a conflict with the server; the positions of the outings; the waiting practice; the renamed names in full documents of a save (for each place of a full document where a renamed name is read). Take first those whose defect would damage or lose something of a player's save. No run of a mutation tool. Where breaking shows a real defect of the game: no test for it, nothing changed in `src/`, and the executor reports it with the way to reproduce it at once, saying whether it damages or loses a player's save. The report lists each behaviour with the break made and the test that failed, existing or new. Expected values come from the foundation, not from the output of the code. The tests of the first part of point 7 (the earlier slice on `tests/sim/carried-*.test.mjs`) stand already.
- **Change:** `tests/sim/carried-outings.test.mjs` · `tests/sim/carried-save.test.mjs` · `tests/sim/carried-programs.test.mjs` · `tests/sim/carried-versions.test.mjs`
- **Read:** `.runs/task-cycles/testy-po-przegladzie/task.md:38-48` To do, point 7 · `.runs/task-cycles/testy-po-przegladzie/task.md:94-99` Questions to settle, 3 · `.runs/task-cycles/testy-po-przegladzie/task.md:121-126` Questions to settle, 8 · `.runs/task-cycles/testy-po-przegladzie/task.md:78-78` Acceptance criteria · `.runs/task-cycles/testy-po-przegladzie/task.md:195-195` Out of scope · `foundations/decisions.md:1149-1163` D-82 · `foundations/decisions.md:4092-4140` D-206 · `foundations/decisions.md:4586-4598` D-545 · `foundations/decisions.md:4599-4619` D-546 · `foundations/decisions.md:9943-9963` D-547 · `foundations/decisions.md:4620-4641` D-548 · `foundations/decisions.md:4642-4659` D-549 · `foundations/decisions.md:4660-4676` D-563 · `foundations/decisions.md:15598-15622` D-469 · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/sim/carried-outings.ts` · `src/browser/sim/carried-programs.ts` · `src/browser/sim/carried-save.ts`
- **Model:** same — breaking save reading by hand and choosing what a test must hold needs judgment over several modules
- **Risk:** none
- **Checks:** Before the first run: at least 5 GB of memory free; where `node_modules` is absent, `npm ci` through the queue `python .runs/heavy/heavy.py of the main checkout -- <command>`; tests in 2 processes; single files first, a larger batch and `tests/quality` through the queue; never `npm test` with no file. Each changed or added test is seen failing once on product code broken by hand for that purpose; the break is undone (`git diff --stat -- src scripts balance` prints nothing of it) and the report gives the break and the failure. Then `npm test -- <each changed test file>`; `python -B .the-way/elements/common/foundation_check.py` where a `decision:` line is written. The conflict with the server may be read outside `src/browser/sim/`: find it by search.
- **Depends on:** Slice 1

## Passages of the task your *Read* names

`.runs/task-cycles/testy-po-przegladzie/task.md:38-48` (To do, point 7):

7. Zachowania czytania starych zapisów gry, które https://github.com/mariusznazar/loop2/pull/233 („Minor findings”, punkt 2) zostawił bez testu: każde zepsuć ręcznie i dopisać test tam, gdzie żaden dzisiejszy nie pada. Najpierw te, których usterka zepsułaby albo zgubiła coś z zapisu gracza. Są to:
    - `at < seen` w `src/browser/sim/carried-save.ts`;
    - `ownerPlace` w `src/browser/sim/carried-closing.ts`;
    - sztuka, której rodzaj nie zgadza się z zapisanym;
    - umiejętność zapisana pod kluczem, którego gra już nie ma;
    - `judgingResets` w `src/browser/sim/carried-team.ts` i `changedSlots` w `src/browser/sim/carried-closing.ts`;
    - przeniesiona gra po konflikcie z serwerem;
    - pozycje wypraw;
    - czekająca wprawa;
    - zmienione nazwy w pełnych dokumentach zapisu;
    - selektor, którym `closeSentence` w `src/browser/view/page-places.ts` wybiera, dokąd wraca fokus po „Zamknij”: zepsuć każdą jego część osobno; sam powrót fokusu na ekran sprawdza już `tests/view/page-carried-save.test.mjs`.

`.runs/task-cycles/testy-po-przegladzie/task.md:94-99` (Questions to settle, 3):

- 3. Co z niedokończonym sprawdzianem psującym kod na czytaniu starych zapisów gry?
  - Answer: b — tylko lista zachowań z punktu 7, ręcznym psuciem; bez przebiegu narzędzia.
  - Not chosen:
    - a, także jeden przebieg narzędzia do 15 minut na czytaniu programów i wypraw — wyjątek od zasady przyjętej tego samego dnia, że narzędzie rusza przy zmianie reguł gry
    - c, odpuścić — luka wyjdzie przy zepsutym zapisie gracza
  - Source: doradca dnia, sesja „Pętla /doradca-dnia”, za Mariusza, 2026-12-29; Mariusz nie potwierdził osobno: „3 b; Mariusz przyjął dziś węższą zasadę narzędzia i nie robimy od niej wyjątku. Lista ok. 10 zachowań sprawdzona ręcznym psuciem, testy na to, co przejdzie; najpierw to, co mogłoby zepsuć zapis gracza”

`.runs/task-cycles/testy-po-przegladzie/task.md:121-126` (Questions to settle, 8):

- 8. Co z testem, gdy ręczne psucie z punktu 7 pokaże prawdziwą usterkę gry?
  - Answer: a — test nie wchodzi; prośba opisuje usterkę i sposób jej odtworzenia, a poprawka z testem idzie jako osobne zadanie. Usterkę, która psuje albo gubi zapis gracza, sesja zgłasza doradcy dnia od razu.
  - Not chosen:
    - b, test jako oczekiwana porażka — w repozytorium zostaje wyjątek, który trzeba potem zdjąć
    - c, poprawka w tym zadaniu — zadanie o testach zmienia kod gry i może zderzyć się z potrawami
  - Source: doradca dnia, sesja „Pętla /doradca-dnia”, za Mariusza, 2026-12-29; Mariusz nie potwierdził osobno: „1 a; usterkę, która psuje albo gubi zapis gracza, sesja zgłasza doradcy dnia od razu, nie dopiero w opisie PR, a ja od razu ruszam osobną poprawkę”. Słaby punkt pokazany przy pytaniu: bez testu w repozytorium nic o usterce nie przypomina.

`.runs/task-cycles/testy-po-przegladzie/task.md:78-78` (Acceptance criteria):

- Każdy test zmieniony albo dodany w punktach 1–8 raz widziano z porażką na celowo zepsutym kodzie.

`.runs/task-cycles/testy-po-przegladzie/task.md:195-195` (Out of scope):

- Kod gry (`src/`). Usterkę gry znalezioną przy psuciu kodu cykl opisuje w prośbie razem ze sposobem odtworzenia, a nie poprawia i nie dodaje dla niej testu (pytanie 8). Gdy usterka psuje albo gubi zapis gracza, sesja od razu pisze o niej do sesji „Pętla /doradca-dnia”, a gdy tej sesji nie ma, do Mariusza.

## Also read (current ranges; where they differ from the plan's, these hold)

- `foundations/decisions.md:1149-1163` D-82
- `foundations/decisions.md:4092-4140` D-206
- `foundations/decisions.md:4586-4598` D-545
- `foundations/decisions.md:4599-4619` D-546
- `foundations/decisions.md:9943-9963` D-547
- `foundations/decisions.md:4620-4641` D-548
- `foundations/decisions.md:4642-4659` D-549
- `foundations/decisions.md:4660-4676` D-563
- `foundations/decisions.md:15598-15622` D-469
- `guidelines/coding.md` 
- `guidelines/testing.md` 
- `src/browser/sim/carried-outings.ts` 
- `src/browser/sim/carried-programs.ts` 
- `src/browser/sim/carried-save.ts` 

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
