# Handoff — review of correction 1 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval. You are a **fresh** reviewer: you did not make this change and you did not write the earlier review of the whole change.

- Worktree under review (do not change it): the task's worktree, branch task/sciany-drabiny, process root `.the-way` of it (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d). Confirm `git rev-parse HEAD` is the head named below.
- Method: `.the-way/task-cycle/review/SKILL.md` and, for a review that reads the foundation widely, `.the-way/task-cycle/review/whole_change.md`; read both whole. The frozen task: `.runs/task-cycles/sciany-drabiny/task.md`; the plan: `plan.md` there.
- What you review: the correction for the human's remarks, range `defb49c335d84076c6493982360af9e28fe88f8b..HEAD` (7 commits: f60a4c56 revert of the old maps, 83b5bf8d the rule of the instrument, 3481f13b the foundation for it, ff2cb8c7 the bandages, 9dfc4f6d the retuning of Las — wyręb, 6d33ef90 D-448 lets Pustkowie through, c8ef0355 a comment). The remarks that bind it, **word for word, in `reports/correction-1-remarks.md`** (in `.runs/task-cycles/sciany-drabiny/`), take the place of a findings file. The author's reports: `reports/correction-1-a-report.md`, `correction-1-b-report.md`, `correction-1-c-report.md` (they hold the ladder on seeds 1-500, every variant tried and the places searched; read the **Defects left uncorrected**, **Searches not found or unclear** and **Unread material** of each).
- The orchestrator's two choices, which you judge too (do not accept them because they are written): Pustkowie is let through as the one map „not harder than its opener” (D-448's new paragraph; remark 1 says to put Pustkowie back to main's numbers and the check is the instrument's rule); the club does not reach Las — matecznik (38.6 % against 54.8 %) and the request carries it.

## What this review must read in full (remark 4)

The review of the whole change before it read whole one decision of the 400 in its index; remark 4 asks that this review read **in full the 101 decisions that index listed in full**, not only the sentences the change altered, because the next task of the queue (16, the rungs of the ladder) builds on the same ladder, so a decision this change made false would be built on. Rebuild the index as the earlier review did: `python -B .the-way/elements/common/decision_index.py` (its `--help` gives the options) with the sections Maps, Gathering/campfire/backpack, Discovery, Trip plan/chest/items, Balance measurement, Gear of a character, Items kept piece by piece; `--decision` for every decision named in *Decisions in play* of the frozen task and for those the tests this task altered quote with a line `decision:`; and `--part` for simulation, browser-view and balance-tools. It should list about 101 decisions in full and 299 by heading; where your index lists another number, say so and read in full what yours lists in full. For each decision read whole, judge whether the **head of the branch** (this change and the whole task) still keeps it true — its binding sentence, *Verification* and *Rationale*, against the code, the data and the tests — and report each that the change made false or stale as a finding, with the entry and the sentence.

Also read whole `guidelines/testing.md` (the earlier review read lines 1-172 only) and `guidelines/coding-balance-instrument.md`.

## What else to judge

- That the old maps equal main's numbers: `git diff origin/main -- src/browser/sim/data/maps.ts` shows only the three new walls and what the task added; D-388 equals main's.
- The rule of the instrument against remark 1 (a program counts only on its map and later maps; the map kept in the data beside the program, not in code; every program listed with its map): read `balance/progression.mjs`, `balance/cli.mjs`, `tests/sim/reference-programs.mjs` (the map of each of the 40 programs against its evidence in `correction-1-a-report.md`; spot-check ten by `git log -S`), and the tests, which must fail without the rule (run the author's mutation again on one of them). A weak point the human named: a program given an early map makes an easy map hidden — look for a program whose map is later than the evidence says and for one given a map earlier than it was written for.
- Remark 3: no program shows gear that does nothing — check every reference program's gear and `REFERENCE_PROGRAM_NEEDS`, not only the two the author changed.
- The measurements: re-run `progression` on one wall and Pustkowie on seeds 1-100 or 1-500 (a run up to 10 minutes, `--jobs` at most 18; the day advisor's start for long balance measurements is given) and compare with the author's table; and the retuning of Las — wyręb (9dfc4f6d) with its rejected variants.
- Saved-game and other limits of the whole-change handoff stand (`reports/review-whole-handoff.md` for the task's trust boundary, read the section of questions at start).

## Limits

No run of the product's full gate (`npm test` with no file) nor of every file of a directory one by one; focused runs, typecheck, `check_instructions.py`, `foundation_check.py`, the size checks, and the balance runs above are allowed. Put no file into the session's scratch directory or the system's temporary directory. Directory for working copies: `.runs/review-correction-1/`; make the worktrees of the head there, populate `.the-way` and install as the product's rules give, remove them whole by their full path at the end.

## Working copies (copied word for word)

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

## What to return

Report at `.runs/task-cycles/sciany-drabiny/reports/review-correction-1-report.md`; first line `PASS <sha>` or `FAIL <sha>` (or `questions`); blocking findings each with its commit, Minor findings with place and words, the checks with command and exit code, the count of decisions you read whole against the number your index listed in full, **Unread material**, **Searches not found or unclear**, working copies.
