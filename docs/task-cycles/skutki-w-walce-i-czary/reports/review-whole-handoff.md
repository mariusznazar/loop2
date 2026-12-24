# Handoff — the review of the whole change

You are the reviewer of the whole change of a task cycle of the-way, read-only, as an agent that made none of it. The user delegated intermediate choices to the cycle's orchestrator; you never ask the human.

- Worktree (read from its root): `.runs/worktrees/skutki-w-walce-i-czary-fundament`, detached at 00fb6063, with `node_modules` installed. Leave the other worktrees of the task alone.
- Method: `.the-way/task-cycle/review/SKILL.md` and `.the-way/task-cycle/review/whole_change.md`, read whole.
- **Range: `a433af13..00fb6063`** (`git diff a433af13 00fb6063`). a433af13 is the head of the task `wytwarzanie-rzemieslnika`, which the branch holds by merges and which holds `main` at 1e83181b; its commits are another task's change and you do not review them (the human's instruction). The cycle began on an earlier commit of that branch, dba8ff75. `main` has moved since (pull request #244); the cycle merges it after your review.
- Frozen task, whole: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/task.md`. Plan: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/plan.md`; the cycle changed it during the work, and it stands as the executors had it.
- Slices, their ranges and which had a review of their own: the table below. Slices 5, 6, 8, 9 and 13 had one; 1, 2, 3, 4, 7, 10, 11, 12, 14 and 15 had none, and neither had the foundation stages 1–4.
- Reports to read, in `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/`: `executor-1-report.md` to `executor-4-report.md`, `executor-7-report.md`, `executor-10-report.md`, `executor-11-report.md`, `executor-12-report.md`, `executor-13-report.md` (its walk), `executor-14-report.md`, `executor-15-report.md` (no commit; the calculation of the fights, with its scripts `executor-15-*.mjs`), and `foundation-report.md`, `foundation2-report.md`, `foundation3-report.md`, `foundation4-report.md`.
- Minor and out-of-scope findings of the slice reviews, to grade as your own: read them in `review-slice-5-report.md`, `review-slice-6-report.md`, `review-slice-8-report.md`, `review-slice-9-report.md`, `review-slice-13-report.md` of the same directory. The table says which of them a later slice was given. Also grade: the comments `tests/sim/saved-game-spells.test.mjs:608-630` and `tests/view/combat-line-spells.test.mjs:309`, which report 14 names as stale.
- Known and left to later steps of the cycle, not findings: *Verification* lines that say no test holds what tests now hold are corrected by the cycle's return step — but list each one you find, with its entry. The full `progression` measurement (slice 16) is made after the other task is merged into `main`. The record of fights and the request's texts are not in the tracked files.
- Node tests of the merged state 6e917033 (`tests/sim`, `tests/view`, `tests/balance`): 5996 pass of 5996. Do not run the full gate or the full `progression`.
- Report: `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/reports/review-whole-report.md`, written as a file. The other files of the record directory are not yours to read.
- Your directory for working copies: `.runs/review-whole/`.
- Memory: Node tests with at most 3 processes; 6 GB free before a whole test directory or a browser.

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

## The slices

| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|
| Foundation entries (stage 1: rows 1, 2, 3, 5, 6, 7) | dba8ff75 | same, the-way-stage, asked for sonnet | — | 879dc4d1 in the side worktree, 6f5f50a5 on the task branch | done; one file, as named; check errors are the four quotations slice 2 owns | judged by the whole-change review |
| 1 | dba8ff75 | same, the-way-stage, asked for sonnet | none | ac1f7e9e | clean tree, five files as *Change*, checks with exit codes; pass | judged by the whole-change review |
| 2 | 6f5f50a5 | same, the-way-stage, asked for sonnet | none | e8401a99 | clean tree, four files as *Change*, checks with exit codes, walk; pass; places outside *Change* given to slice 7 or the return step | judged by the whole-change review |
| 3 | 6f5f50a5 | same, the-way-stage, asked for sonnet | none | b7e4ade3 (side branch) | clean tree, five files as *Change*, checks with exit codes, walk in both layouts; pass; to be cherry-picked after slice 2 | judged by the whole-change review |
| Foundation entries (stage 2: rows 4, 8–20) | 7cf6e1e4 | same, the-way-stage, asked for sonnet | — | 2a27f4a0 in the side worktree, eab91645 on the task branch | done; one file; the test quotations of D-143 and D-290 go to slices 8, 11, 12 | judged by the whole-change review |
| 4 | 7cf6e1e4 | same, the-way-stage, asked for sonnet | none | 5ca4675b | clean tree, seven files as *Change*, checks with exit codes; pass | judged by the whole-change review |
| 5 | eab91645 | same, the-way-stage, asked for sonnet | trust boundary — `saved-game.ts` | a9e5d137 | clean tree; the files of *Change* and `tests/sim/saved-game.test.mjs` (version literals, in *Checks* and *Goal*), checks with exit codes, walk; pass | PASS a9e5d137 (`reports/review-slice-5-report.md`, opus): 0 blocking; Minor 1 — no field case for version 27 (slice 9 adds it); Minor 2 — the version-27 test of `carried-versions.test.mjs` asserts no `programsWithGone` or `keptProgram`; outside the scope — versions 24 and 25 have no field case |
| 6 | f38013ce | same, the-way-stage, asked for sonnet | trust boundary — `saved-game.ts`, `program-check.ts` | ef698097 | clean tree, ten files as *Change*, checks with exit codes; pass | PASS ef698097 (`reports/review-slice-6-report.md`, opus): 0 blocking; Minor — `tests/view/rule-picks.test.mjs` red with no owner (slice 12 takes it), two stale comments (slice 7), *Verification* of D-150, D-309, D-582 says no test holds them (return step) |
| 7 | ef698097 | same, the-way-stage, asked for sonnet | none | 13c1285f | clean tree; the files of *Change* and four tests outside it (`former-names`, `spells-data`, `map-lines`, `map-page`), which its requirement makes fail; checks with exit codes, walk; pass; the strict load refusing `creatureEffects` is slice 9's | judged by the whole-change review |
| 8 | ef698097 | same, the-way-stage, asked for sonnet | trust boundary — `completed-understanding.ts` | 94be82ab (side branch), dd0639b8 and 54d1999f on the task branch | clean tree, files as *Change* plus tests named by the requirement, checks with exit codes, walk; pass | PASS 54d1999f (`reports/review-slice-8-report.md`, opus): 0 blocking; Minor — two narrow cases in `completed-understanding.test.mjs`, a stale comment of `completedUnderstanding` (slice 14 takes both) |
| 10 | ef698097 | same, the-way-stage, asked for sonnet | none | ff80bba2 (side branch), d7abe8f0 and 8c9b6514 on the task branch | clean tree, four files as *Change*, checks with exit codes; pass | judged by the whole-change review |
| 9 | 54d1999f | same, the-way-stage, asked for sonnet | trust boundary — `saved-game.ts` | 9d321153, 8e019e8c | clean tree, five files as *Change*, checks with exit codes, walk; pass | PASS 8e019e8c (`reports/review-slice-9-report.md`, opus): 0 blocking, 5 Minor — two crafted records the strict load admits (`saved-game.ts:1101`, `:1038-1066`), two test gaps (`saved-game-spells-cast.test.mjs:370`, `saved-game.test.mjs:285`), *Verification* of D-548 (out of scope, return step) |
| 11 | 54d1999f | same, the-way-stage, asked for sonnet | none | 8d514017 (side branch, onto the task branch after slice 9) | ten files pass, tests only; pass | judged by the whole-change review |
| 12 | 8d514017 | same, the-way-stage, asked for sonnet | none | cdf3afcc (side branch, onto the task branch after slice 9) | seven files pass, tests only; `spells-pick.test.mjs` red is slice 13's; pass | judged by the whole-change review |
| 13 | 8d514017 | same, the-way-stage, asked for sonnet | trust boundary — `assets/icons` | 6971acd7 (side branch) | focused tests, icon-content invariant, walk of both layouts; pass | PASS 6971acd7 (`reports/review-slice-13-report.md`, opus): 0 blocking; Minor — *Verification* of D-290 says no test holds the places of the two spells (return step), no screenshot of the credits window or of Wiedza on the phone (the request) |
| 15 | 6e917033 | same, the-way-stage, asked for sonnet | none | no commit | the condition of *Acceptance criteria* holds with today's numbers; the bear takes 36 health against 60 without the new spells; tables and the sentence for the request in `reports/executor-15-report.md`; pass | judged by the whole-change review |
| 14 | 7d58576c | same, the-way-stage, asked for sonnet | none | 22852ece (side branch), 00fb6063 on the task branch | focused tests, foundation check 0 errors, count search empty; no difference from *Questions carried to cycle* that changes the game; pass | judged by the whole-change review |
