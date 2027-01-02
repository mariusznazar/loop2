# Handoff — review of slice 21

You review one slice of a task cycle of the-way, which you did not make. Read-only: change no
tracked file, make no commit.

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/review/SKILL.md`, read whole.
- Range: `6d7f9a52e..f74856a26`, slice 21.
- The executor's report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/slice-21-report.md`.
- Trust boundary: scripts/static-files.mjs (which kitchen-sink.mjs calls), scripts/kitchen-sink.mjs and scripts/drawings.mjs, files from outside. Check crafted input at that boundary.
- The change only prepares nothing irreversible: none of the task's operations is irreversible.
- Your report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/review-slice-21-report.md`. It is the input of the cycle's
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

Your directory: `.runs/review-slice-21/`.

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

### Slice 21 — files whose names hold #, ? or %

- **Goal:** A stylesheet, a font or an icon whose name holds `#`, `?` or `%` is copied whole by `copyStaticFiles` of `scripts/static-files.mjs` and by `scripts/kitchen-sink.mjs`, which join the name as a path and not as an address, as `copySpriteFiles` does. The failing tests come first: a file of such a name in `tests/invariants/test_application_build_output.py` and in `tests/invariants/test_application_build_kitchen_sink.py`. `checkPicturesOfData` of `scripts/drawings.mjs` already refuses a picture of such a name (the message „the page cannot ask for …”), but no test names it: `tests/invariants/test_application_build_drawings.py` gets one, and the script changes only where that test shows a name that passes. In the same file the test of a bad description of a variant no longer cites D-600, which does not speak of it. The long line of a description in `tests/invariants/test_application_build_output.py` is broken. On a system that forbids a character in a name the test uses those it allows and says so.
- **Change:** `scripts/static-files.mjs` · `scripts/kitchen-sink.mjs` · `scripts/drawings.mjs` · `tests/invariants/test_application_build_output.py` · `tests/invariants/test_application_build_kitchen_sink.py` · `tests/invariants/test_application_build_drawings.py`
- **Read:** see below
- **Model:** cheaper
- **Risk:** trust boundary — `scripts/drawings.mjs` and `scripts/kitchen-sink.mjs`
- **Checks:** `npm test -- tests/invariants/test_application_build_output.py` · `npm test -- tests/invariants/test_application_build_kitchen_sink.py` · `npm test -- tests/invariants/test_application_build_drawings.py` · `npm test -- tests/png-check.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/quality/test_quality_invariants.py`
- **Depends on:** none

## What to read (ranges as the files stand now)

A file is read whole before you change it, save where it is too large for that: then by these
ranges and by search.

- `guidelines/coding.md`
- `guidelines/testing.md`
- `guidelines/coding-node-script.md`
- `foundations/decisions.md:6197-6214` D-600
- `foundations/decisions.md:5586-5599` D-45

## Passages of the task and the plan

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 70-70 (To do):

    - (loop2#246) Plik o nazwie z `#`, `?` albo `%` kopiuje się cały przy arkuszach stylów, krojach i ikonach w `scripts/static-files.mjs` i `scripts/kitchen-sink.mjs`. Obrazek o takiej nazwie nie przechodzi kontroli listy rysunków w `scripts/drawings.mjs`.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 60-60 (To do):

   - (loop2#237) Komentarz przy `--scene-sky` w `src/browser/tokens.css` nazywa prawdziwe źródło koloru, a długi wiersz opisu w `tests/invariants/test_application_build_output.py` jest złamany.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 65-65 (To do):

   - (loop2#243, N6, M1 i M2) Napis „obecny” stoi w jednym miejscu, z którego biorą go skrypt i strona rysunków. Komentarz w `tests/view/drawings-motion.test.mjs` nie powołuje się na opis cyklu, a miejsca, które powołują się na D-600 w sprawie, o której ona nie mówi, przestają to robić.

