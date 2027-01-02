# Handoff — executor of slice 27

You are one agent of a task cycle of the-way. The orchestrator holds the delegation of the person
who requested the cycle; no answer you get is that person's approval.

## Worktree and method

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".
- Base of your slice: `85ad70b4a19adec441961a064b7b930ae9160b2b`, branch `task/nieaktualne-opisy-fundamentu`.
- The frozen task is `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`, the plan `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`; you open neither whole —
  what you need of them stands below. `cycle.md` and other files of the record are not yours.
- Git: English commit message with an emoji as in `git log`, `git add` by path.
- Report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/slice-27-report.md`. It is the input of the cycle's scripts,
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

Your directory: `.runs/slice-27/`.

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

### Slice 27 — the hint at the band of a discovery and the skill to play the game

- **Goal:** The hint at the band of a discovery in `src/browser/sim/data/hints.ts` says „Przy każdym odkryciu gra staje. Często można wtedy dopisać regułę z tym, co postać poznała.” in place of its sentence with „żeby można było dopisać regułę”, and the rest of it stays; `tests/sim/hints.test.mjs` is changed first and fails. Then the whole skill `loop2-play` is compared with the screens of the running game, step by step and name by name, and corrected where it says something else; it says too that the permanent tests in a real browser run with hidden scrollbars, so they see none. Both copies of the skill are byte for byte the same. The walk of this slice covers the changed hint; it is the only change of the task that the player sees.
- **Change:** `src/browser/sim/data/hints.ts` · `tests/sim/hints.test.mjs` · `.claude/skills/loop2-play/SKILL.md` · `.agents/skills/loop2-play/SKILL.md`
- **Read:** see below
- **Model:** same — a long comparison of a whole skill with the running game
- **Risk:** none
- **Checks:** `npm test -- tests/sim/hints.test.mjs` · `npm test -- tests/agent_workflow/test_loop2_play_skill.py` · `npm test -- tests/agent_workflow/test_tracked_file_private_paths.py` · `python -B .the-way/instruction-files/check_instructions.py` · `npm test -- tests/quality/test_quality_invariants.py`
- **Depends on:** none

## What to read (ranges as the files stand now)

A file is read whole before you change it, save where it is too large for that: then by these
ranges and by search.

- `guidelines/coding.md`
- `guidelines/testing.md`
- `guidelines/coding-content-data.md`
- `.the-way/task-cycle/change/walkthrough.md`
- `.the-way/task-cycle/change/ui_check.md`
- `tests/agent_workflow/test_loop2_play_skill.py`
- `foundations/decisions.md:17265-17285` D-482

## Passages of the task and the plan

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 50-50 (To do):

7. (F-11) Podpowiedź przy pasku odkrycia w `src/browser/sim/data/hints.ts` mówi „Przy każdym odkryciu gra staje. Często można wtedy dopisać regułę z tym, co postać poznała.” zamiast zdania z „żeby można było dopisać regułę”. Reszta podpowiedzi zostaje.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 72-72 (To do):

    - `loop2-play`: cały skill porównany z ekranami uruchomionej gry i poprawiony tam, gdzie mówi co innego; mówi też, że stałe testy w przeglądarce nie widzą paska przewijania (loop2#242).

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 79-82 (Acceptance criteria):

### Acceptance criteria

- Poza zdaniem z punktu 7 gracz nie widzi żadnej zmiany.
- Każda zmieniona decyzja mieści się w 600 słowach zdań wiążących; D-40 ma ich dziś 598, D-340 596, D-310 573.

## The running game on this machine

- One browser at a time on the whole machine, without a window (headless), and only when at least
  6 GB of memory is free (PowerShell: `(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory`,
  in KB). Where less is free, wait and check again.
- The build and the local start need at least 5 GB of free disk. Start the game as the skill
  `loop2-play` gives, and end the start and the browser before you return.
- This walk is the only way the skill can be compared with the game: where a screen the skill
  describes was not reached, say so in the report rather than leaving the passage as checked.
