# Handoff — executor of slice 4

You are one agent of a task cycle of the-way. The orchestrator holds the delegation of the person
who requested the cycle; no answer you get is that person's approval.

## Worktree and method

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".
- Base of your slice: `49ba52071fa60b6e6341a09832232e7caca64000`, branch `task/nieaktualne-opisy-fundamentu`.
- The frozen task is `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`, the plan `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`; you open neither whole —
  what you need of them stands below. `cycle.md` and other files of the record are not yours.
- Git: English commit message with an emoji as in `git log`, `git add` by path.
- Report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/slice-04-report.md`. It is the input of the cycle's scripts,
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

Your directory: `.runs/slice-04/`.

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

The line *Read* is given under "What to read" with the current ranges; "Depends on" is done.

### Slice 4 — archetypes, judging, conditions and the test of content revision

- **Goal:** The ready words of each entry are in the plan's section Ready wordings, item by item, and in the rows of the task named in *Read*; they are taken word for word, and only what joins them to the sentence is the executor's. D-192, D-439 and D-491 stand as their rows and the Ready wordings give, and the `decision:` lines of D-192 and D-439 quote the new sentences; the line of D-491 stays, since the sentence it quotes is the one kept. The name and the comment of the test of `tests/sim/content-revision.test.mjs` on a pulled program no longer describe the pulling of programs, which the game no longer does; what the test checks stays. In each decision this slice touches in its binding words, in *Verification* or in a test that holds it, the clause `tests:` leaves *Verification* (*To do* 2): first each part the clause names is matched with a test that carries a `decision:` line for it; a part whose test lacks the line gets one only where this slice changes that test file, and any other part with no such line goes to the unchecked parts, with what an agent compares. Nothing left gives `none`. Here that is D-192. Every changed decision holds at most 600 binding words.
- **Change:** `foundations/decisions.md` · `tests/sim/team.test.mjs` · `tests/sim/weapon-wear-runs.test.mjs` · `tests/sim/content-revision.test.mjs`
- **Read:** see below
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/sim/team.test.mjs` · `npm test -- tests/sim/weapon-wear-runs.test.mjs` · `npm test -- tests/sim/content-revision.test.mjs` · `npm test -- tests/sim/condition-tree.test.mjs` · `npm test -- tests/quality/test_quality_invariants.py`
- **Depends on:** Slice 3

## What to read (ranges as the files stand now)

A file is read whole before you change it, save where it is too large for that: then by these
ranges and by search.

- `guidelines/coding.md`
- `guidelines/testing.md`
- `.the-way/elements/decisions/template.md`
- `.the-way/elements/decisions/skill/SKILL.md`
- `foundations/decisions.md:8729-8746` D-192
- `foundations/decisions.md:16519-16544` D-439
- `foundations/decisions.md:10449-10475` D-491
- `foundations/decisions.md:10863-10884` D-442
- `tests/sim/condition-tree.test.mjs`

## Passages of the task and the plan

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 181-181 (Decisions in play):

| D-192 | „the predispositions of its archetype” | „the predispositions of its archetype and the resource its actions of a fight use up (D-1260)” | Dane archetypu mówią, czy w walce zużywa energię natury, czy wytrzymałość (`src/browser/sim/data/archetypes.ts`). Przegląd proponował samą energię natury, zanim doszła wytrzymałość. | luka |

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 189-189 (Decisions in play):

| D-439 | „the counts of blows the character holds (D-145) as they stand” | „the counts of blows the character holds outside a map run (D-145) as they stand” | W trakcie przejścia ocena bierze licznik postaci sprzed wejścia na mapę, nie z trwającego przejścia (`src/browser/sim/judging.ts`). | luka |

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 64-64 (To do):

   - (loop2#233, punkty 8–10) Typ `CarriedLoad` i jego rola mają nazwę, która obejmuje też „Zacznij od nowa”; test w `tests/sim/content-revision.test.mjs` nie opisuje usuniętego wciągania programów; komentarz przy przeniesieniu zapisu na miejsce poprzedniego w `src/server/saved-game-access.ts` wymienia przypadki tak jak D-210 i D-399.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 32-33 (To do):

1. Decyzje z „Decisions in play” dostają zmiany, które tam przy nich stoją. Linie `decision:` w testach, które cytują zmienione zdania, idą za nimi.
2. Człon `tests:` z pola *Verification* znika w decyzji, której zadanie zmienia zdania wiążące, samo *Verification* albo test, który trzyma jej zdanie, razem z jego linią `decision:`. Tak mówi szablon decyzji the way. Gdy zmienia się tylko uzasadnienie, *Rejected*, *Based on* albo *Relations*, człon zostaje. Zanim zniknie, autor sprawdza, czy każdą nazwaną w nim część trzyma test z linią `decision:`; część bez niej dostaje linię, a gdy testu nie ma, przechodzi do niesprawdzonych. Gdy nie zostaje niezmiennik ani niesprawdzona część, *Verification* to `none`.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 369-370 (Ready wordings):

- D-192, binding words: „the predispositions of its archetype” → „the predispositions of its archetype and the resource its actions of a fight use up (D-1260)”
- D-192, *Rationale*: „that is the mechanism a second archetype, and a branching of archetypes, would require” → „that is how the archetypes differ”

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 407-407 (Ready wordings):

- D-491, binding words: „ and never types it as text” → strike; the sentence „Conditions are chosen from a closed list, never written as expressions.” says it and stays with its test
