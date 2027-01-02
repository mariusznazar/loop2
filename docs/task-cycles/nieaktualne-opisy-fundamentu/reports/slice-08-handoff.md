# Handoff — executor of slice 8

You are one agent of a task cycle of the-way. The orchestrator holds the delegation of the person
who requested the cycle; no answer you get is that person's approval.

## Worktree and method

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".
- Base of your slice: `b845fe96d89e69bda305081116cc3c9c0f35bb54`, branch `task/nieaktualne-opisy-fundamentu`.
- The frozen task is `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`, the plan `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`; you open neither whole —
  what you need of them stands below. `cycle.md` and other files of the record are not yours.
- Git: English commit message with an emoji as in `git log`, `git add` by path.
- Report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/slice-08-report.md`. It is the input of the cycle's scripts,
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

Your directory: `.runs/slice-08/`.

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

### Slice 8 — the picture of the character and the roots of the view

- **Goal:** The ready words of each entry are in the plan's section Ready wordings, item by item, and in the rows of the task named in *Read*; they are taken word for word, and only what joins them to the sentence is the executor's. D-446 says „in both of these places” and loses the passage on one archetype and its „once”; every line that quotes the sentence on the picture quotes the new one. In `tests/view/character-screen.test.mjs` the line of D-276 that reaches the list of tabs is shortened, with D-446 cited for the tabs of Postać. The quotation of D-276 ends after this slice at „in the phone layout alike”, words that stand before and after the change a later slice makes: that slice takes the list of each screen's tabs out of D-276. D-407 names the account card, the layer of the tutorial and the notice of a long catch-up (D-240) among the places with a root of their own. In each decision this slice touches in its binding words, in *Verification* or in a test that holds it, the clause `tests:` leaves *Verification* (*To do* 2): first each part the clause names is matched with a test that carries a `decision:` line for it; a part whose test lacks the line gets one only where this slice changes that test file, and any other part with no such line goes to the unchecked parts, with what an agent compares. Nothing left gives `none`. Here that is D-407: whether a test holds the part on the tracker of the hints is looked for in `tests/view/tutorial-program-advice.test.mjs`; where it does, it gets the line, and otherwise the part goes to the unchecked ones. Every changed decision holds at most 600 binding words.
- **Change:** `foundations/decisions.md` · `tests/view/character-parts.test.mjs` · `tests/view/character-screen.test.mjs` · `tests/view/tutorial-program-advice.test.mjs`
- **Read:** see below
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/view/character-parts.test.mjs` · `npm test -- tests/view/character-screen.test.mjs` · `npm test -- tests/view/headquarters-screen.test.mjs` · `npm test -- tests/view/tutorial-program-advice.test.mjs` · `npm test -- tests/quality/test_quality_invariants.py`
- **Depends on:** Slice 7

## What to read (ranges as the files stand now)

A file is read whole before you change it, save where it is too large for that: then by these
ranges and by search.

- `guidelines/coding.md`
- `guidelines/testing.md`
- `guidelines/styleguide-browser-view.md`
- `.the-way/elements/decisions/template.md`
- `.the-way/elements/decisions/skill/SKILL.md`
- `foundations/decisions.md:5271-5290` D-446
- `foundations/decisions.md:5162-5177` D-407
- `foundations/decisions.md:5992-6011` D-276
- `tests/view/character-screen.test.mjs:354-370` line of D-446
- `tests/view/character-screen.test.mjs:1786-1796` line of D-276
- `tests/view/character-screen.test.mjs:2260-2268` line of D-446
- `tests/view/character-screen.test.mjs:2291-2299` line of D-446

## Passages of the task and the plan

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 167-167 (Decisions in play):

- D-446 (F-64): „while the game has one archetype, the picture and the sign tell no character from another” → znika, jak i „once each has frames of its own”.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 187-187 (Decisions in play):

| D-407 | „the waiting screen and the rows of sentences” | „the waiting screen, the rows of sentences, the account card, the layer of the tutorial and the notice of a long catch-up (D-240)” | Karta konta, samouczek i komunikat „Przeliczam zdarzenia” mają własne korzenie Reacta. Przegląd nie wymieniał komunikatu. | luka |

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 32-33 (To do):

1. Decyzje z „Decisions in play” dostają zmiany, które tam przy nich stoją. Linie `decision:` w testach, które cytują zmienione zdania, idą za nimi.
2. Człon `tests:` z pola *Verification* znika w decyzji, której zadanie zmienia zdania wiążące, samo *Verification* albo test, który trzyma jej zdanie, razem z jego linią `decision:`. Tak mówi szablon decyzji the way. Gdy zmienia się tylko uzasadnienie, *Rejected*, *Based on* albo *Relations*, człon zostaje. Zanim zniknie, autor sprawdza, czy każdą nazwaną w nim część trzyma test z linią `decision:`; część bez niej dostaje linię, a gdy testu nie ma, przechodzi do niesprawdzonych. Gdy nie zostaje niezmiennik ani niesprawdzona część, *Verification* to `none`.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 401-402 (Ready wordings):

- D-446, binding words: „in both places” → „in both of these places”
- D-446, *Rationale*: „while the game has one archetype” → strike the passage that the picture and the sign tell no character from another, and the „once” of „once each has frames of its own” and of *Verification*
