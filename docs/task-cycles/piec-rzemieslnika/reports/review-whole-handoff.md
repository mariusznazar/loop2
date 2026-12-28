# Handoff: review of the whole change

The person who requested this cycle delegated intermediate choices to the orchestrator; no answer of the
orchestrator is that person's approval. The person added one condition to the task: the sword is held in
the hand by its hilt, in every movement of both characters. The drawings the person chose lie in
.runs/project-refinement/piec: read them, never change or delete anything there.

- Worktree (work from its root): the repository's root, branch task/piec-rzemieslnika
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of the whole change. Read it whole. You made none of the change and change no file of the branch.
- Range to review: 3bbc8265..caf00d7b. Read the full diff of the range.
- Frozen task: `docs/task-cycles/piec-rzemieslnika/task.md`; plan: `plan.md` beside it (amended by the orchestrator during the cycle, mostly to give later slices what earlier ones left)
- No spec. The pin of `.the-way` did not move.
- Slices and their ranges: foundation entries 3bbc8265..8dd2fa8e; slice 1 8dd2fa8e..3e1849b5, 2 ..f34f99de, 3 ..ca455e5c, 4 ..6f82141d with its fix ..db450362, 5 ..7d0775c2, 6 ..86cd859f, 7 ..02f82179, 8 ..cf0dc399, 9 ..52b8a13e, 10 ..58b6e0fd, 11 ..b71a96ce, 12 ..9a928f82, 13 ..3cdfad09, 14 ..418ec0b6, 15 ..090dd229, 16 ..5731a271, 17 ..fcc3d1fd with its fix ..cf415d2c, 18 ..6d83778d, 19 ..749a5af2, 20 ..82b358c8, 21 ..8fbfa56c, 22 ..ef7e51f5, 23 ..79a679fc, 24 ..82aa13fc, 25 ..1998051e, 26 ..45b14ce6, 27 ..0848d41d, 28 ..a11b7f09, 29 ..df15e014, 30 ..11571c95, 31 ..003c9ee3, 32 ..91016522, 33 ..9295c83b, 34 ..719609ad, 35 ..a15fa972, 36 ..caf00d7b
- Slices with a review of their own: 3, 4, 8, 9, 11, 17, 18. Their reports, with the Minor and out-of-scope findings: `reports/review-3-report.md`, `review-4-report.md`, `review-4-fix-report.md`, `review-8-report.md`, `review-9-report.md`, `review-11-report.md`, `review-17-report.md`, `review-17-fix-report.md`, `review-18-report.md`. Every other slice you judge yourself.
- Reports in `docs/task-cycles/piec-rzemieslnika/reports/`: foundation-report.md (slice 1 had no review), executor-1-report.md executor-2-report.md executor-5-report.md executor-6-report.md executor-7-report.md executor-10-report.md executor-12-report.md executor-13-report.md executor-14-report.md executor-15-report.md executor-16-report.md executor-19-report.md executor-20-report.md executor-21-report.md executor-22-report.md executor-23-report.md executor-24-report.md executor-25-report.md executor-26-report.md executor-27-report.md executor-28-report.md executor-29-report.md executor-30-report.md executor-31-report.md executor-32-report.md executor-33-report.md executor-34-report.md executor-35-report.md executor-36-report.md. Slice 27 took the walk; its screenshots are in `screens/`; the results of the measurement of the map are `trial/results.md`.
- `main` has moved since the base; the cycle merges it later. Do not judge that here.
- Say for each blocking finding the slice it comes from, or that it comes from none. List the Minor findings within the task apart from those outside it.
- Runs: check that at least 5 GB of memory is free before a test run or a build; large batches go in the background through `python .runs/heavy/heavy.py --free 10 -- <command>` with 6 processes (without `--free` and with 2 when less is free); wait with a loop. Do not run the product's full gate; CI runs it on the request. A browser, if you need one, is headless and one at a time.
- Your report: `docs/task-cycles/piec-rzemieslnika/reports/review-whole-report.md`; it is the input of the cycle's scripts.
- Your directory for working copies: `.runs/review-whole/`
- `cycle.md` and the other files of the record directory not named here are not yours to read.
