# Handoff — executor of slice 9

You are one agent of a task cycle of the-way. The orchestrator holds the delegation of the person
who requested the cycle; no answer you get is that person's approval.

## Worktree and method

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".
- Base of your slice: `fd12fad3d121e05ae3f195696a5ebe560c395f38`, branch `task/nieaktualne-opisy-fundamentu`.
- The frozen task is `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`, the plan `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`; you open neither whole —
  what you need of them stands below. `cycle.md` and other files of the record are not yours.
- Git: English commit message with an emoji as in `git log`, `git add` by path.
- Report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/slice-09-report.md`. It is the input of the cycle's scripts,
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

Your directory: `.runs/slice-09/`.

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

### Slice 9 — what each colour role means

- **Goal:** The ready words of each entry are in the plan's section Ready wordings, item by item, and in the rows of the task named in *Read*; they are taken word for word, and only what joins them to the sentence is the executor's. D-40 stands as its rows give: `text-label` is the name of a field, a date, a number or measure beside the content, or a word joining conditions; the second „The button of a cell of the body row (D-44) takes” is „That button takes”, which pays for the added words; and *Rationale* and *Rejected* give today's colours. The row `text-label` of the table of roles in the styleguide says the same. The `decision:` lines that quote either sentence quote the new one. The line `decision: D-267` leaves `tests/view/shared-controls.test.mjs`, since its test checks one cell alone. D-40 stands at 598 of 600 binding words on the base: count them after the change.
- **Change:** `foundations/decisions.md` · `guidelines/styleguide-browser-view.md` · `tests/view/item-details.test.mjs` · `tests/view/resurrection-plaque.test.mjs` · `tests/view/shared-controls.test.mjs`
- **Read:** see below
- **Model:** same — the longest entry of the log, at the edge of its limit of words, with today's colours to restate
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/view/item-details.test.mjs` · `npm test -- tests/view/resurrection-plaque.test.mjs` · `npm test -- tests/view/shared-controls.test.mjs` · `npm test -- tests/invariants/test_design_token_contrast.py` · `npm test -- tests/quality/test_quality_invariants.py`
- **Depends on:** Slice 8

## What to read (ranges as the files stand now)

A file is read whole before you change it, save where it is too large for that: then by these
ranges and by search.

- `guidelines/coding.md`
- `guidelines/testing.md`
- `guidelines/styleguide-browser-view.md`
- `.the-way/elements/decisions/template.md`
- `.the-way/elements/decisions/skill/SKILL.md`
- `foundations/decisions.md:5479-5508` D-40
- `tests/view/shared-controls.test.mjs:764-774` line of D-40
- `tests/view/shared-controls.test.mjs:856-864` line of D-40
- `tests/view/shared-controls.test.mjs:2692-2706` tests of D-267

## Passages of the task and the plan

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 137-137 (Decisions in play):

- D-40 (loop2#211-6): „`text-label` the name of a field, a date, or a word joining conditions” → „the name of a field, a date, a number or measure beside the content, or a word joining conditions”. Miejsce w limicie daje skrót bez zmiany sensu: w akapicie o pasku drugie „The button of a cell of the body row (D-44) takes” → „That button takes”. Wiersz `text-label` w tabeli ról przewodnika wyglądu mówi to samo.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 151-151 (Decisions in play):

- D-40 (F-65): „the dark bar has the same value as `highlight`, `divider` and `tile-edge` and is hardly visible on every row” → dzisiejszy stan: pasek bez progu kontrastu, widoczny około 2:1, a tła obu reguł to wybór z makiet.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 32-33 (To do):

1. Decyzje z „Decisions in play” dostają zmiany, które tam przy nich stoją. Linie `decision:` w testach, które cytują zmienione zdania, idą za nimi.
2. Człon `tests:` z pola *Verification* znika w decyzji, której zadanie zmienia zdania wiążące, samo *Verification* albo test, który trzyma jej zdanie, razem z jego linią `decision:`. Tak mówi szablon decyzji the way. Gdy zmienia się tylko uzasadnienie, *Rejected*, *Based on* albo *Relations*, człon zostaje. Zanim zniknie, autor sprawdza, czy każdą nazwaną w nim część trzyma test z linią `decision:`; część bez niej dostaje linię, a gdy testu nie ma, przechodzi do niesprawdzonych. Gdy nie zostaje niezmiennik ani niesprawdzona część, *Verification* to `none`.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 355-357 (Ready wordings):

- D-40, *Rejected*: „2.9:1 and 2.7:1” → „2.8:1 and 2.6:1”
- D-40, *Rationale*: „on the darker grey of the bar of practice” → „on the lighter grey of the bar of practice”
- D-40, *Rationale*: „the dark bar has the same value as `highlight`, `divider` and `tile-edge` and is hardly visible on every row” → today's state instead, with what follows from the old words in the same sentence: the bar of a condition that does not hold carries no threshold of contrast and is seen at about 2:1 (2.36:1 on `panel`, 2.09:1 on `highlight`); the backgrounds of the two rules are autor's choice from the review of the mockups, not a value computed from loop
