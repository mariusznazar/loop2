# Handoff — executor of slice 14

You are one agent of a task cycle of the-way. The orchestrator holds the delegation of the person
who requested the cycle; no answer you get is that person's approval.

## Worktree and method

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".
- Base of your slice: `5047927d00d50c3bed3b71c2c3b741dfb8f64db0`, branch `task/nieaktualne-opisy-fundamentu`.
- The frozen task is `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`, the plan `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`; you open neither whole —
  what you need of them stands below. `cycle.md` and other files of the record are not yours.
- Git: English commit message with an emoji as in `git log`, `git add` by path.
- Report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/slice-14-report.md`. It is the input of the cycle's scripts,
  so write it as a file.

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

Your directory: `.runs/slice-14/`.

## Rules of this cycle and of this machine

- Do not touch D-207, D-208, D-239, D-247, D-404 or the invariant `new-account-first-pass`: a
  parallel task changes them. D-448, D-449, D-980 and D-1030 are read in their present wording.
- A new decision, should one be needed, is numbered from D-1675.
- The repository is public: no private path, no title of a private note, in a file or a commit.
- `npm ci` has run in this worktree; do not run it again without need.
- Before every test run or build, check that at least 5 GB of disk is free. Tests run in 2
  processes: set `LOOP2_INVARIANT_PROCESSES=2`, and do not run two test files at once.
- `npm test -- <file>` takes exactly one file. Never run the whole gate, nor the whole of
  `tests/sim` or `tests/view`.
- `tests/quality/*` and any larger batch of test files (and `npm ci`) run in the background
  through the shared queue of this machine, also for your own agents:
  `python the shared heavy-run queue script -- <command>`. The time a command waits in
  the queue does not count against its limit. Wait for a result by reading the output in a loop,
  not by one long fixed sleep.
- Break code on trial only together with the test that is to catch the break, and restore it.
- Never use `git stash`: other sessions share its stack.
- A Bash hook of this machine may refuse a first call and print a file of rules: read it and
  repeat the call.

## Your section of the plan (copied from `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`)

The line *Read* is given under "What to read" with the current ranges; The order of the slices was changed: slices 6, 14 and 18 are made last, so a slice
named in "Depends on" may not be made yet; it shares files with yours, not content.

### Slice 14 — the memories the view may draw from

- **Goal:** The ready words stand in the rows of the task named in *Read*; they are taken word for word, and only what joins them to the sentence is the executor's. D-421 names `.part-name` beside its classes, as *Decisions in play* row of section G gives, and its test line changes only where it quotes a changed sentence. D-532 states a condition in place of its closed list: the browser view may draw as well from a memory of the page or from the browser's lasting storage, where that memory enters neither the game state nor the save and the decision of the thing it serves names it; its paragraph on the scene stays, and *Rejected* loses the reason of the list that was not whole. The sentence of D-04 on the memories D-532 names follows it. The lines that quote the first sentence of D-532 quote the new one. In each decision this slice touches in its binding words, in *Verification* or in a test that holds it, the clause `tests:` leaves *Verification* (*To do* 2): first each part the clause names is matched with a test that carries a `decision:` line for it; a part whose test lacks the line gets one only where this slice changes that test file, and any other part with no such line goes to the unchecked parts, with what an agent compares. Nothing left gives `none`. Here that is D-04: the parts on each path of the page that makes a new game and on the hints kept in a memory of the page are matched with the tests of `tests/view/judging-cache-page.test.mjs` and the other lines of D-04; what none holds goes to the unchecked parts. Every changed decision holds at most 600 binding words.
- **Change:** `foundations/decisions.md` · `tests/view/descriptions-setting.test.mjs` · `tests/view/judging-cache-page.test.mjs` · `tests/view/maps-record.test.mjs`
- **Read:** see below
- **Model:** same — the sentence on what the view may draw from is the one every later memory is judged by
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/view/descriptions-setting.test.mjs` · `npm test -- tests/view/judging-cache-page.test.mjs` · `npm test -- tests/view/maps-record.test.mjs` · `npm test -- tests/quality/test_quality_invariants.py`
- **Depends on:** Slice 13

## What to read (ranges as the files stand now)

A file is read whole before you change it, save where it is too large for that: then by these
ranges and by search.

- `guidelines/coding.md`
- `guidelines/testing.md`
- `guidelines/styleguide-browser-view.md`
- `.the-way/elements/decisions/template.md`
- `.the-way/elements/decisions/skill/SKILL.md`
- `foundations/decisions.md:444-459` D-532
- `foundations/decisions.md:5224-5239` D-421
- `foundations/decisions.md:59-199` D-04
- `tests/view/maps-record.test.mjs:512-520` line of D-532

## Passages of the task and the plan

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 188-188 (Decisions in play):

| D-421 | „(`.section-heading`, `.group-heading`, `.group-heading-count`)” | dochodzi `.part-name` | Klasa stoi w `src/browser/styles.css` i używa jej kilka ekranów. | luka |

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 211-211 (Sekcja G, D-421):

Z listy odpada dopisanie członu `tests:` do D-421, bo szablon decyzji już go nie zna; w D-421 zmienia się tylko linia `decision:` testu, jeśli cytuje zmienione zdanie. Z mapy części: `test-helpers` dostaje w *Depends on* `product-foundation`, a `build-tools` `deployment`. W `tests/flaky-tests.md` znikają numery linii 1234 i 1221 z opisu porażki w `tests/account-api.test.mjs`. Zdania z liczbami w D-207 i D-239 zmienia a note of the author's private notes, punkty 2 i 3, więc tych dwóch decyzji to zadanie nie rusza.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 135-135 (Decisions in play):

- D-04 i D-532 (F-51): „Besides the sources D-04 names, the browser view draws the game only from these memories, none of them in the game state or the save” → warunek zamiast zamkniętej listy: widok może rysować także z pamięci strony albo trwałej pamięci przeglądarki, jeżeli nie wchodzi ona do stanu gry ani do zapisu i nazywa ją decyzja tej rzeczy. Akapit D-532 o scenie zostaje. Zdanie D-04 „and from the memories that the decision D-532 names” idzie za tym. Stan jednego ekranu trzymany w jego własnym komponencie nazywa już D-407, więc nie wymaga dalszych dopisków. *Rejected* D-532 traci powód o niepełnej liście.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 32-33 (To do):

1. Decyzje z „Decisions in play” dostają zmiany, które tam przy nich stoją. Linie `decision:` w testach, które cytują zmienione zdania, idą za nimi.
2. Człon `tests:` z pola *Verification* znika w decyzji, której zadanie zmienia zdania wiążące, samo *Verification* albo test, który trzyma jej zdanie, razem z jego linią `decision:`. Tak mówi szablon decyzji the way. Gdy zmienia się tylko uzasadnienie, *Rejected*, *Based on* albo *Relations*, człon zostaje. Zanim zniknie, autor sprawdza, czy każdą nazwaną w nim część trzyma test z linią `decision:`; część bez niej dostaje linię, a gdy testu nie ma, przechodzi do niesprawdzonych. Gdy nie zostaje niezmiennik ani niesprawdzona część, *Verification* to `none`.
