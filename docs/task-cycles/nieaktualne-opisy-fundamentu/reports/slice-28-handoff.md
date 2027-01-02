# Handoff — executor of slice 28

You are one agent of a task cycle of the-way. The orchestrator holds the delegation of the person
who requested the cycle; no answer you get is that person's approval.

## Worktree and method

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".
- Base of your slice: `fb90eec46929fd5cb13197e38417bea824d3ac9c`, branch `task/nieaktualne-opisy-fundamentu`.
- The frozen task is `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`, the plan `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`; you open neither whole —
  what you need of them stands below. `cycle.md` and other files of the record are not yours.
- Git: English commit message with an emoji as in `git log`, `git add` by path.
- Report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/slice-28-report.md`. It is the input of the cycle's scripts,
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

Your directory: `.runs/slice-28/`.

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

### Slice 28 — the skills of the scene's art and of the deployment

- **Goal:** In `loop2-scene-art` the sentence that a frame of a recording has its colour at half resolution is checked on a real frame of the running game and corrected where it is not so; the description of the label of a variant says that `obecny` is refused. In `loop2-deploy`, `references/setup_and_secrets.md`, the limits a tester minds include five requests for a message per client address in an hour (D-223). Both copies of each file are byte for byte the same, and how the frame was read stands in the report.
- **Change:** `.claude/skills/loop2-scene-art/SKILL.md` · `.agents/skills/loop2-scene-art/SKILL.md` · `.claude/skills/loop2-deploy/references/setup_and_secrets.md` · `.agents/skills/loop2-deploy/references/setup_and_secrets.md`
- **Read:** see below
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` · `npm test -- tests/agent_workflow/test_loop2_deploy_skill.py` · `npm test -- tests/agent_workflow/test_tracked_file_private_paths.py` · `python -B .the-way/instruction-files/check_instructions.py`
- **Depends on:** Slice 27

## What to read (ranges as the files stand now)

A file is read whole before you change it, save where it is too large for that: then by these
ranges and by search.

- `foundations/decisions.md:3853-3866` D-223
- `foundations/decisions.md:6216-6233` D-601
- `.claude/skills/loop2-play/SKILL.md`
- `tests/agent_workflow/test_loop2_scene_art_skill.py`
- `tests/agent_workflow/test_loop2_deploy_skill.py`

## Passages of the task and the plan

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 73-73 (To do):

    - `loop2-scene-art`: zdanie, że klatka nagrania ma kolor w połowie rozdzielczości, sprawdzone na prawdziwej klatce i w razie potrzeby poprawione; opis etykiety wariantu mówi, że `obecny` jest odrzucane (loop2#243, N3).

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 74-74 (To do):

    - `loop2-deploy`, `references/setup_and_secrets.md`: lista limitów, na które uważa testujący, obejmuje pięć próśb o wiadomość z jednego adresu sieciowego („per client address”) w ciągu godziny (loop2#239, punkt 4).

## The running game on this machine

- The check of a real frame needs the running game. One browser at a time on the whole machine,
  without a window (headless), and only when at least 6 GB of memory is free (PowerShell:
  `(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory`, in KB). At least 5 GB of free disk
  before a build. Start the game as `.claude/skills/loop2-play/SKILL.md` gives, and end the start
  and the browser before you return.
