# Handoff — executor of slice 17

You are one agent of a task cycle of the-way. The orchestrator holds the delegation of the person
who requested the cycle; no answer you get is that person's approval.

## Worktree and method

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".
- Base of your slice: `358c2d28e25e5e5c9f3e673e9d9199064a5c7ba7`, branch `task/nieaktualne-opisy-fundamentu`.
- The frozen task is `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`, the plan `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`; you open neither whole —
  what you need of them stands below. `cycle.md` and other files of the record are not yours.
- Git: English commit message with an emoji as in `git log`, `git add` by path.
- Report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/slice-17-report.md`. It is the input of the cycle's scripts,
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

Your directory: `.runs/slice-17/`.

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

### Slice 17 — what the account client returns

- **Goal:** The ready words of each entry are in the plan's section Ready wordings, item by item, and in the rows of the task named in *Read*; they are taken word for word, and only what joins them to the sentence is the executor's. `account-client-outcomes` says only where an account the browser account client returns may come from: the success status of its request, with a body holding a non-empty string `id` and `email` and the booleans `emailConfirmed` and `previousSaveAllowed`. In `tests/account-api.test.mjs` the tests of an answer with an account keep its line, and the tests of any other answer keep or get `decision: D-117` alone; a test that would be left with neither line gets the one of D-117. The rule „Sukces tylko dla własnego statusu i kształtu” and the rule „Ograniczone oczekiwanie” of `guidelines/coding-browser-api-client.md` name the invariant only where it still holds them. In each decision this slice touches in its binding words, in *Verification* or in a test that holds it, the clause `tests:` leaves *Verification* (*To do* 2): first each part the clause names is matched with a test that carries a `decision:` line for it; a part whose test lacks the line gets one only where this slice changes that test file, and any other part with no such line goes to the unchecked parts, with what an agent compares. Nothing left gives `none`. Here that is D-117; the part on the documented refusal of a save as an outcome of its own is looked for in the same file.
- **Change:** `foundations/decisions.md` · `foundations/invariants.md` · `tests/account-api.test.mjs` · `guidelines/coding-browser-api-client.md`
- **Read:** see below
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/account-api.test.mjs` · `npm test -- tests/quality/test_quality_invariants.py`
- **Depends on:** Slice 16

## What to read (ranges as the files stand now)

A file is read whole before you change it, save where it is too large for that: then by these
ranges and by search.

- `guidelines/coding.md`
- `guidelines/testing.md`
- `guidelines/styleguide-browser-view.md`
- `.the-way/elements/decisions/template.md`
- `.the-way/elements/decisions/skill/SKILL.md`
- `.the-way/elements/invariants/template.md`
- `.the-way/elements/invariants/skill/SKILL.md`
- `foundations/decisions.md:694-707` D-117
- `foundations/invariants.md:878-886` account-client-outcomes
- `tests/account-api.test.mjs:225-233` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:286-296` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:324-334` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:378-388` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:425-435` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:454-464` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:571-581` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:596-606` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:623-633` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:718-726` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:737-747` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:784-794` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:827-835` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:841-851` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:860-870` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:903-913` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:1008-1018` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:1115-1123` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:1134-1144` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:1178-1188` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:1242-1261` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:1353-1363` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:1478-1486` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:1533-1541` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:1553-1561` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:1619-1627` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:1656-1664` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:1678-1686` lines of account-client-outcomes and D-117
- `tests/account-api.test.mjs:1720-1728` lines of account-client-outcomes and D-117

## Passages of the task and the plan

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 34-36 (To do):

3. Niezmienniki, `foundations/invariants.md`:
   - (F-58) `action-duration-minimum` zostaje wycofany, bo powtarza D-374 słowo w słowo. Obie linie `invariant:` w `tests/sim/skills.test.mjs` stają się liniami `decision: D-374`.
   - (F-41b) `account-client-outcomes` mówi tylko, skąd może pochodzić konto, które oddaje klient kont. Testy innych odpowiedzi niż konto trzyma sama linia `decision: D-117`.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 32-33 (To do):

1. Decyzje z „Decisions in play” dostają zmiany, które tam przy nich stoją. Linie `decision:` w testach, które cytują zmienione zdania, idą za nimi.
2. Człon `tests:` z pola *Verification* znika w decyzji, której zadanie zmienia zdania wiążące, samo *Verification* albo test, który trzyma jej zdanie, razem z jego linią `decision:`. Tak mówi szablon decyzji the way. Gdy zmienia się tylko uzasadnienie, *Rejected*, *Based on* albo *Relations*, człon zostaje. Zanim zniknie, autor sprawdza, czy każdą nazwaną w nim część trzyma test z linią `decision:`; część bez niej dostaje linię, a gdy testu nie ma, przechodzi do niesprawdzonych. Gdy nie zostaje niezmiennik ani niesprawdzona część, *Verification* to `none`.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 364-364 (Ready wordings):

- D-117, *Verification*: „previous-save and report routes” → moot: the clause `tests:` goes with the lines of the tests
