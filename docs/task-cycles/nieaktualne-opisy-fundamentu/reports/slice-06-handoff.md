# Handoff — executor of slice 6

You are one agent of a task cycle of the-way. The orchestrator holds the delegation of the person
who requested the cycle; no answer you get is that person's approval.

## Worktree and method

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".
- Base of your slice: `c6852f9a6d3213a7852f016fa17dc4c571ae8b99`, branch `task/nieaktualne-opisy-fundamentu`.
- The frozen task is `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`, the plan `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`; you open neither whole —
  what you need of them stands below. `cycle.md` and other files of the record are not yours.
- Git: English commit message with an emoji as in `git log`, `git add` by path.
- Report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/slice-06-report.md`. It is the input of the cycle's scripts,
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

Your directory: `.runs/slice-06/`.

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

### Slice 6 — the tabs and buttons of Siedziba

- **Goal:** The ready words stand in the rows of the task named in *Read*; they are taken word for word, and only what joins them to the sentence is the executor's. D-275 gains a sentence of its own, that „Anuluj” under the field of a new character on Siedziba is a secondary action too, so the quotations of its first sentence stay; the test in `tests/view/headquarters-screen.test.mjs` that draws that button cites the sentence. D-502 says that the chosen tab of Siedziba is a memory of the page, in neither the game state nor the save. In `tests/view/headquarters-screen.test.mjs` the line of D-276 that reaches the list of tabs is shortened, with D-502 cited for the tabs, and the line of D-446 on the picture of the character ends before „in both places”, which a later slice changes. In `tests/view/run-screen-phone.test.mjs` the line of D-276 is shortened the same way, with D-515 cited for the tabs of the phone layout. The quotation of D-276 ends after this slice at „in the phone layout alike”, words that stand before and after the change a later slice makes: that slice takes the list of each screen's tabs out of D-276. In each decision this slice touches in its binding words, in *Verification* or in a test that holds it, the clause `tests:` leaves *Verification* (*To do* 2): first each part the clause names is matched with a test that carries a `decision:` line for it; a part whose test lacks the line gets one only where this slice changes that test file, and any other part with no such line goes to the unchecked parts, with what an agent compares. Nothing left gives `none`. Here that is D-275 and D-502. Every changed decision holds at most 600 binding words.
- **Change:** `foundations/decisions.md` · `tests/view/headquarters-screen.test.mjs` · `tests/view/run-screen-phone.test.mjs`
- **Read:** see below
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/view/headquarters-screen.test.mjs` · `npm test -- tests/view/run-screen-phone.test.mjs` · `npm test -- tests/quality/test_quality_invariants.py`
- **Depends on:** Slice 4

## What to read (ranges as the files stand now)

A file is read whole before you change it, save where it is too large for that: then by these
ranges and by search.

- `guidelines/coding.md`
- `guidelines/testing.md`
- `guidelines/styleguide-browser-view.md`
- `.the-way/elements/decisions/template.md`
- `.the-way/elements/decisions/skill/SKILL.md`
- `foundations/decisions.md:5934-5980` D-275
- `foundations/decisions.md:13566-13586` D-502
- `foundations/decisions.md:5982-6001` D-276
- `foundations/decisions.md:5261-5280` D-446
- `foundations/decisions.md:14673-14696` D-515
- `tests/view/headquarters-screen.test.mjs:370-382` lines of D-276 and D-502
- `tests/view/headquarters-screen.test.mjs:748-753` line of D-446
- `tests/view/headquarters-screen.test.mjs:1412-1460` lines of D-502
- `tests/view/headquarters-screen.test.mjs:2455-2500` test of the secondary actions

## Passages of the task and the plan

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 136-136 (Decisions in play):

- D-518 (F-51): zyskuje zdanie, że trwający pokaz wyboru reguły jest pamięcią strony; D-502 tak samo mówi o wybranej zakładce Siedziby.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 139-139 (Decisions in play):

- D-275 (F-53): „„Nie pamiętam hasła”, „Wróć do logowania” and „Anuluj” of the login card” → dochodzi „Anuluj” pod polem nowej postaci na Siedzibie.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 32-33 (To do):

1. Decyzje z „Decisions in play” dostają zmiany, które tam przy nich stoją. Linie `decision:` w testach, które cytują zmienione zdania, idą za nimi.
2. Człon `tests:` z pola *Verification* znika w decyzji, której zadanie zmienia zdania wiążące, samo *Verification* albo test, który trzyma jej zdanie, razem z jego linią `decision:`. Tak mówi szablon decyzji the way. Gdy zmienia się tylko uzasadnienie, *Rejected*, *Based on* albo *Relations*, człon zostaje. Zanim zniknie, autor sprawdza, czy każdą nazwaną w nim część trzyma test z linią `decision:`; część bez niej dostaje linię, a gdy testu nie ma, przechodzi do niesprawdzonych. Gdy nie zostaje niezmiennik ani niesprawdzona część, *Verification* to `none`.
