# Handoff — review of the whole change

You are the reviewer of the whole change of a the-way task cycle, a fresh agent that made none of it. Your questions go to the orchestrator.

- Worktree (work from its root, read-only for the product: you change and commit nothing): `the task worktree`, branch `task/zaklinanie`. `the main checkout` outside it is another checkout, which you only read.
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the whole change. Read it whole, and a file it names only when its step comes.
- Range to review: `6f6a61a55630a9040c569eef856aa2a69e2d89d0..ba38a4b0`, the task's base to the head. Read its full diff.
- The frozen task, read whole: `.runs/task-cycles/zaklinanie/task.md`. The plan: `.runs/task-cycles/zaklinanie/plan.md`. There is no spec.
- You select your own foundation and guidelines, by the parts of the change. Judge every slice that had no review of its own, and name for each blocking finding the slice it comes from, or that it comes from none.
- Trust boundary: yes (the saved-game readers and `assets/icons/`); irreversible operation: no.
- Report: `.runs/task-cycles/zaklinanie/reports/review-whole-report.md`, its first line `PASS <sha>`, `FAIL <sha>` or `questions`, with **Unread material** (of your own selection) and **Searches not found or unclear**. That file is the input of the cycle's scripts, so write it. Return to me only that first line, one line of checks and the path.
- Your directory for working copies: `.runs/review-whole/`. Of the record directory, read only the files this handoff names.

## Slices, their ranges and whether each had a review of its own

- slice 1: `6f6a61a5 (after 7e6e02e3)` to `18d73549` — own review
- slice 2: `18d73549` to `8fc223c3` — own review
- slice 3: `8fc223c3` to `d31302c5` — own review
- slice 4: `d31302c5` to `18d8cb51` — no review of its own
- slice 5: `18d8cb51` to `4dee7ef8` — own review
- slice 6: `4dee7ef8` to `429dc989` — own review
- slice 7: `429dc989` to `fbb9262f` — no review of its own
- slice 8: `fbb9262f` to `fbb9262f (no commit)` — no review of its own
- slice 9: `fbb9262f` to `de38df5b` — no review of its own
- slice 10: `de38df5b` to `fe1b25cc` — no review of its own
- slice 11: `fe1b25cc` to `dab18e57` — no review of its own
- slice 12: `dab18e57` to `1cdf6fb6` — no review of its own
- slice 13: `1cdf6fb6` to `7d2512cf` — own review
- slice 14: `7d2512cf` to `968fca9a` — no review of its own
- slice 15: `968fca9a` to `704905d5` — no review of its own
- slice 16: `704905d5` to `6de8dbb7` — no review of its own
- slice 17: `6de8dbb7` to `c9b663d4` — no review of its own
- slice 18: `c9b663d4` to `ac9cea10` — no review of its own
- slice 19: `ac9cea10` to `cbfe317a` — no review of its own
- slice 20: `cbfe317a` to `ba38a4b0` — no review of its own

The entries of the foundation were written before slice 1 in commits 2f55a42f and 7e6e02e3; slice 1 had its own review. The order of the slices differs from nothing in the plan save that slices 19 and 20 were added to it during the cycle.

## Reports to read

- Executors of slices with no review of their own: `.runs/task-cycles/zaklinanie/reports/executor-4-report.md`, `.runs/task-cycles/zaklinanie/reports/executor-7-report.md`, `.runs/task-cycles/zaklinanie/reports/executor-8-report.md`, `.runs/task-cycles/zaklinanie/reports/executor-9-report.md`, `.runs/task-cycles/zaklinanie/reports/executor-10-report.md`, `.runs/task-cycles/zaklinanie/reports/executor-11-report.md`, `.runs/task-cycles/zaklinanie/reports/executor-12-report.md`, `.runs/task-cycles/zaklinanie/reports/executor-14-report.md`, `.runs/task-cycles/zaklinanie/reports/executor-15-report.md`, `.runs/task-cycles/zaklinanie/reports/executor-16-report.md`, `.runs/task-cycles/zaklinanie/reports/executor-17-report.md`, `.runs/task-cycles/zaklinanie/reports/executor-18-report.md`, `.runs/task-cycles/zaklinanie/reports/executor-19-report.md`, `.runs/task-cycles/zaklinanie/reports/executor-20-report.md`.
- Executors of slices with a review of their own whose slice took a walk over: `.runs/task-cycles/zaklinanie/reports/executor-5-report.md`, `.runs/task-cycles/zaklinanie/reports/executor-13-report.md`.
- The reviews of the slices, for their Minor and out-of-scope findings: `.runs/task-cycles/zaklinanie/reports/review-slice-1-report.md`, `.runs/task-cycles/zaklinanie/reports/review-slice-2-report.md`, `.runs/task-cycles/zaklinanie/reports/review-slice-3-report.md`, `.runs/task-cycles/zaklinanie/reports/review-slice-5-report.md`, `.runs/task-cycles/zaklinanie/reports/review-slice-6-report.md`, `.runs/task-cycles/zaklinanie/reports/review-slice-13-report.md`.

## Mismatches that the mechanical checks passed on

- Slice 6 changed `tests/view/scene-picture.test.mjs` and the comment in `src/browser/view/rule-picks.ts` outside its *Change*; slice 11 changed `tests/sim/fox.test.mjs`; slice 20 changed both copies of `phone-measure.js` outside its *Change*.
- Slice 14 first wrote three edits of `tests/sim/data.test.mjs` into the main checkout and reverted that file there; the orchestrator compared the reverted lines with the edits and found no other change lost.
- Slice 16 ran all of `tests/view` once (3584 of 3585), fixed the failure, an import of its new case, and reran the two affected files, not the whole directory.
- Slice 18: on seeds 1-10 the stock of `forestLairFlameClub` is incomplete (no bandages, no sticks), so the club is not made; the unenchanted `forestLairClub` got the same stock in the same run. The orchestrator measured `forestLairClub` with the programs from before slice 18, seeds 1-10: its stock was incomplete there too (105 runs, no sticks, no berries, no bandages), in `reports/probe-stock-base.txt` under the record directory.
- The `check-map` count "45 programs" in both copies of the balance skill: slice 18 brought the programs to 47.

## A decision of the human's side taken during the cycle

After the review of slice 13 found that at 360 px the row „Teraz” cut the name of the running action, the day advisor, who answers this session's questions, decided: on a phone the row ends with an ellipsis after two lines, the computer layout does not change, the request shows a photo from a phone before and after, and the row is checked again after `main` is merged in. Slice 20 is that change.

## Checks

The full gate runs in CI on the request, not here. Run the checks the method asks of you on the changed files; say what you did not run.

## Limits of this computer

- Before any test or build at least 5 GB of memory must be free; at most 2 test processes; never `npm test` whole. `npm run build` and `npm run typecheck` run directly once 5 GB is free; `tests/quality`, `npm ci`, Stryker and larger batches go through `python .runs/heavy/heavy.py -- <command>` in the background; a single test file runs directly. A browser only with at least 6 GB free, one at a time, headless. No full `progression` measurement: it runs once, later.
- A junction you make to `node_modules` is removed (the junction alone) before you remove a worktree.

## Working copies (word for word from the cycle's skill)

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."
