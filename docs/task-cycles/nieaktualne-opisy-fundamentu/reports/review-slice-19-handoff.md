# Handoff — review of slice 19

You review one slice of a task cycle of the-way, which you did not make. Read-only: change no
tracked file, make no commit.

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/review/SKILL.md`, read whole.
- Range: `02200742d..9af1f6543`, slice 19.
- The executor's report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/slice-19-report.md`.
- Trust boundary: the slice adds assets/sprite-sources/** to the Trust boundary of browser-view (files from outside). Check crafted input at that boundary.
- The change only prepares nothing irreversible: none of the task's operations is irreversible.
- Your report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/review-slice-19-report.md`. It is the input of the cycle's
  scripts, so write it as a file; its first line is `PASS <sha>` or `FAIL <sha>` as your method gives.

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

Your directory: `.runs/review-slice-19/`.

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


The rules above hold for you too. Below is what the executor got: the slice's section of the plan,
what it read and the passages of the task.

## Your section of the plan (copied from `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`)

The line *Read* is given under "What to read" with the current ranges; The order of the slices was changed: slices 6, 14 and 18 are made last, so a slice
named in "Depends on" may not be made yet; it shares files with yours, not content.

### Slice 19 — the boundary of the sources of the sprites

- **Goal:** The part `browser-view` has `assets/sprite-sources/**` in *Trust boundary*, and the table of boundaries in `guidelines/testing.md` has a row for that directory that names the refusals tested in `tests/craftsman-sprites.test.mjs`. The script that joins these pictures is no new way into `assets/sprites/`, so the test D-273 defers stays deferred.
- **Change:** `foundations/part_map.md` · `guidelines/testing.md`
- **Read:** see below
- **Model:** cheaper
- **Risk:** trust boundary — the part map's own entry for `assets/sprite-sources/**`
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/craftsman-sprites.test.mjs`
- **Depends on:** Slice 1 · Slice 18

## What to read (ranges as the files stand now)

A file is read whole before you change it, save where it is too large for that: then by these
ranges and by search.

- `.the-way/elements/part-map/template.md`
- `.the-way/elements/part-map/skill/SKILL.md`
- `tests/craftsman-sprites.test.mjs`
- `foundations/part_map.md:3-35` browser-view
- `foundations/part_map.md:83-138` build-tools
- `foundations/decisions.md:5891-5904` D-273
- `foundations/decisions.md:1106-1119` D-76

## Passages of the task and the plan

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 37-41 (To do):

4. Mapa części, `foundations/part_map.md`:
   - (F-59) `assets/sprite-sources/**` wchodzi do *Trust boundary* części `browser-view`, a tabela granic w `guidelines/testing.md` dostaje wiersz o tym katalogu, który wskazuje testy odmowy w `tests/craftsman-sprites.test.mjs`. Skrypt sklejający te obrazki nie jest nową drogą wejścia do `assets/sprites/`, więc odroczenie testu z D-273 zostaje.
   - (F-59) `agent-workflow` dostaje w *Depends on* `browser-view`, bo `.claude/skills/loop2-scene-art/preview.mjs` czyta obrazek sceny.
   - (loop2#155-3) Zdanie o `agent-workflow`, które zaczyna się od „It holds as well the skill to measure the balance”, nie podaje już czytania programów wzorcowych jako powodu zależności od `balance-tools`. Zależność zostaje, bo skill uruchamia przyrząd balansu.
   - (loop2#89-1) W zdaniu o `build-tools` „for a test of the test gate that needs a Docker daemon” staje się „for a test the gate runs that needs a Docker daemon”.

