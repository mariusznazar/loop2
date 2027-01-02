# Handoff — review of slice 22

You review one slice of a task cycle of the-way, which you did not make. Read-only: change no
tracked file, make no commit.

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/review/SKILL.md`, read whole.
- Range: `f74856a26..7a95e22f0`, slice 22.
- The executor's report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/slice-22-report.md`.
- Trust boundary: scripts/drawings.mjs, files from outside (variant descriptions). Check crafted input at that boundary.
- The change only prepares nothing irreversible: none of the task's operations is irreversible.
- Your report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/review-slice-22-report.md`. It is the input of the cycle's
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

Your directory: `.runs/review-slice-22/`.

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

### Slice 22 — the word „obecny” in one place

- **Goal:** The label „obecny” stands in one exported constant, in one of the three modules of `src/browser/drawings/` that each hold it today (`clip-rows.ts`, `drawings-list.ts` and `movement-rows.ts`), and the other two take it from there; `scripts/drawings.mjs`, which already loads that page's built modules, hands it to `readDrawingVariants` of `scripts/drawing-variants.mjs` as it hands the known parts, so the script holds no copy. The refusal of a variant of that label stays and its test passes the label in the same way. In `src/browser/drawings/drawings-list.ts` the comments that cite D-600 for the tempos or for another matter it does not speak of stop citing it; the same is looked for in `src/browser/view/scene-movement.ts`. The page shows what it showed.
- **Change:** `scripts/drawing-variants.mjs` · `scripts/drawings.mjs` · `src/browser/drawings/clip-rows.ts` · `src/browser/drawings/drawings-list.ts` · `src/browser/drawings/movement-rows.ts` · `tests/drawing-variants.test.mjs` · `src/browser/view/scene-movement.ts`
- **Read:** see below
- **Model:** cheaper
- **Risk:** trust boundary — `scripts/drawings.mjs`
- **Checks:** `npm run typecheck` · `npm test -- tests/drawing-variants.test.mjs` · `npm test -- tests/invariants/test_application_build_drawings.py` · `npm test -- tests/view/drawings-unit.test.mjs` · `npm test -- tests/quality/test_quality_invariants.py`
- **Depends on:** Slice 15 · Slice 21

## What to read (ranges as the files stand now)

A file is read whole before you change it, save where it is too large for that: then by these
ranges and by search.

- `guidelines/coding.md`
- `guidelines/testing.md`
- `guidelines/styleguide-browser-view.md`
- `guidelines/coding-node-script.md`
- `src/browser/AGENTS.md`
- `foundations/decisions.md:6197-6214` D-600
- `foundations/decisions.md:6216-6233` D-601
- `src/browser/view/scene-movement.ts:262-275` comment that cites D-600
- `src/browser/drawings/drawings-list.ts:262-300` label and the tempos
- `src/browser/drawings/drawings-list.ts:648-664` comment that cites D-600

## Passages of the task and the plan

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 65-65 (To do):

   - (loop2#243, N6, M1 i M2) Napis „obecny” stoi w jednym miejscu, z którego biorą go skrypt i strona rysunków. Komentarz w `tests/view/drawings-motion.test.mjs` nie powołuje się na opis cyklu, a miejsca, które powołują się na D-600 w sprawie, o której ona nie mówi, przestają to robić.

