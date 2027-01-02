# Handoff — executor of slice 26

You are one agent of a task cycle of the-way. The orchestrator holds the delegation of the person
who requested the cycle; no answer you get is that person's approval.

## Worktree and method

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".
- Base of your slice: `b1c3eb8c3a4bd67c3784daa9205d4aee162c1586`, branch `task/nieaktualne-opisy-fundamentu`.
- The frozen task is `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`, the plan `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`; you open neither whole —
  what you need of them stands below. `cycle.md` and other files of the record are not yours.
- Git: English commit message with an emoji as in `git log`, `git add` by path.
- Report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/slice-26-report.md`. It is the input of the cycle's scripts,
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

Your directory: `.runs/slice-26/`.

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

### Slice 26 — one name for a game begun after a loss

- **Goal:** The type `CarriedLoad` and its role `"carried"` of `src/browser/view/page-sentences.tsx` have a name that covers „Zacznij od nowa” too, in every place that uses them: `app.ts`, `page-swap-acts.ts` and `tests/view/page-reset-scope.test.mjs`. The `kind: "carried"` of `opened-save.ts` and of the simulation is another thing and stays. The comment of `tests/view/memory-limit.mjs` gives the largest file on the imitation of a document after the division, 644 MiB, as D-268 does, and „about twice”, „24 files” and „2.9 GiB” follow it; the limit stays. Nothing the player sees changes.
- **Change:** `src/browser/view/page-sentences.tsx` · `src/browser/view/app.ts` · `src/browser/view/page-swap-acts.ts` · `tests/view/page-reset-scope.test.mjs` · `tests/view/memory-limit.mjs`
- **Read:** see below
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run typecheck` · `npm test -- tests/view/page-reset-scope.test.mjs` · `npm test -- tests/view/page-restore.test.mjs` · `npm test -- tests/view/page-carried-save.test.mjs` · `npm test -- tests/quality/test_quality_invariants.py`
- **Depends on:** none

## What to read (ranges as the files stand now)

A file is read whole before you change it, save where it is too large for that: then by these
ranges and by search.

- `guidelines/coding.md`
- `guidelines/testing.md`
- `guidelines/styleguide-browser-view.md`
- `guidelines/coding-browser-module.md`
- `src/browser/AGENTS.md`
- `foundations/decisions.md:1626-1705` D-268

## Passages of the task and the plan

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 64-64 (To do):

   - (loop2#233, punkty 8–10) Typ `CarriedLoad` i jego rola mają nazwę, która obejmuje też „Zacznij od nowa”; test w `tests/sim/content-revision.test.mjs` nie opisuje usuniętego wciągania programów; komentarz przy przeniesieniu zapisu na miejsce poprzedniego w `src/server/saved-game-access.ts` wymienia przypadki tak jak D-210 i D-399.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 62-62 (To do):

   - (F-73) Komentarz w `tests/view/memory-limit.mjs` podaje największy plik na imitacji dokumentu po podziale, 644 MiB, jak D-268; idą za tym jego „about twice”, „24 files” i „2.9 GiB”.
