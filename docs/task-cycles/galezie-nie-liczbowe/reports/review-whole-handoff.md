# Handoff: review of the whole change

Method: read `.the-way/task-cycle/review/SKILL.md` whole and follow it (the review of the whole change). Read-only: change no file of the repository except your report and your own working copies.
Range: 6f6a61a5..cc71bc48 (the task's base to the head). You made none of it.
Task (frozen): `.runs/task-cycles/galezie-nie-liczbowe/task.md`. Plan: `.runs/task-cycles/galezie-nie-liczbowe/plan.md`. No spec. The record of the cycle: `.runs/task-cycles/galezie-nie-liczbowe/cycle.md` (its table *Questions and autonomous choices* holds C1–C8).
Select your own foundation and guidelines by the parts of the change.
Name for each blocking finding the slice it comes from, or that it comes from none.

## Slices
Each slice's range is the previous head up to its commit (the column *Base* and *Commit*). Slices with a review of their own: 2, 4, 5, 6, 7, 8, 9, 11, 13, 23; judge every other slice yourself. Fix commits after a review stand in the row.


| Slice | Base | Class, executor and model | Risk | Head | Mechanical check and retry | Review, fix and review of the fix |
|---|---|---|---|---|---|---|
| Foundation entries | 6f6a61a5 | asked opus | — | 731f7423 | clean, 3 files of foundations; D-144 pointer moved to *Relations* (leaves room for enchanting) | judged by the whole-change review |
| 1 | 731f7423 | cheaper (haiku) | none | 34f7dc85 | clean; 3 files, all in *Change*; checks with exit 0; guidelines of its *Read* not read (C6) | judged by the whole-change review |
| 2 | 34f7dc85 | same (sonnet) | trust boundary: saved-game.ts | faa9efc4 | clean; 2 test files outside *Change* passed to the review | PASS faa9efc4, no finding (review-2-report.md) |
| 3 | faa9efc4 | cheaper (haiku) | none | f6ce5125 | clean; 3 files, all in *Change* | judged by the whole-change review |
| 4 | f6ce5125 | same (sonnet) | trust boundary: program-check.ts | f889894b | clean; 10 files = *Change*; 52 tests red as announced, two files with no owner given to Slices 20 and 23, the repeated campfire lookup to Slice 14 | PASS f889894b; kept for the whole-change review: Minor (header comment of branch-actions.ts omits its import of hex.js), out of scope 7 lines, the D-68/D-380/D-479 *Verification* for the return step |
| 5 | f889894b | same (sonnet) | trust boundary: program-check.ts | e837992c | clean; wear.ts changed outside *Change* on the orchestrator's send-back; craft-and-tend given to Slice 17; one browser run at 4.96 GB free, under the 6 GB limit | PASS e837992c; kept for the whole-change review: Minor (D-451 and D-773 *Verification*, for the return step); out of scope 3, each held by Slices 17, 21 and 14 |
| 6 | e837992c | same (sonnet) | trust boundary: program-check.ts | 94e13f37 | clean; 10 files = *Change*; the repeated reason sentence given to Slice 8; the pick of the view is Slice 16's | PASS 94e13f37; kept for the whole-change review: Minor (the reason sentence stands twice, given to Slice 8); the pick of „Przywołaj” is Slice 16's |
| 7 | 94e13f37 | same (sonnet) | trust boundary: saved-game.ts, program-check.ts | bc729a2d | clean; combat-discovery red is Slice 19's; guidelines read after the commit | PASS bc729a2d; kept for the whole-change review: Minor 1 (last case of paw-kick.test compares false with false on Martwa strefa), Minor 2 (D-140 *Verification*, for the return step) |
| 8 | bc729a2d | same (sonnet) | trust boundary: saved-game.ts, program-check.ts | 291379f0 | clean; the reason sentence now in `unknownPlace` of character.ts; the instrumental in the paragraph is Slice 15's | FAIL 291379f0: the paragraph of a throw names no weapon (D-147); fix dispatched; kept: Minor 1 (items.ts comment, sent back as a named place), Minor 2 (last assert of throw.test). Fix 10ee2f0e (also items.ts comment), review of the fix PASS; kept: 2 Minor (comments of items.ts:39, resources.ts:11; refillWords) |
| 9 | 10ee2f0e | same (sonnet) | trust boundary: program-check.ts | 5a12b1aa | clean; 8 files = *Change*; 4 hand-list reds as announced (Slices 18, 19, 21) | PASS 5a12b1aa; kept: Minor 1 (D-376 *Verification*, return step), Minor 2 (one case replaces the attackers of forestDeep in shared data) |
| 10 | 5a12b1aa | same (sonnet) | none | 6c76f3bc | clean; slice checks exit 0, the reds of the wider batch red on the base too | judged by the whole-change review |
| 11 | 6c76f3bc | same (sonnet) | trust boundary: saved-game.ts | 9e43ff9b | clean; 6 files = *Change*; 31 saved-game tests red on the base (fixture lacked new actions in the record) now pass; bound of 60 minutes questioned by the executor (C7) | FAIL 9e43ff9b: the bound of 60 is against D-386 and D-213; fix 4d7bf35d, review of the fix PASS; plan Goal corrected |
| 12 | 4d7bf35d | same (sonnet) | none | 7a0608a7 | clean; the temperature sentence is Slice 15's; 2 screenshots pushed to the screenshots repository | judged by the whole-change review |
| 13 | 7a0608a7 | cheaper (haiku) | trust boundary: assets/icons | 8d357980 | clean; 3 reds of spells-data red on the base | FAIL 8d357980: the three red tests of spells-data (hand lists of earlier slices); fix 113c3891, review of the fix PASS; kept: 2 Minor |
| 14 | 113c3891 | cheaper (haiku) | none | 8ff539ed | clean; 1 red badge test red on the base, given to Slice 22; walk done, 3 screenshots pushed to the screenshots repository | judged by the whole-change review |
| 15 | 8ff539ed | cheaper (haiku) | none | 952e6d17 | clean; walk done in both layouts, 2 screenshots pushed; D-450 *Verification* stale (return step); C8 | judged by the whole-change review |
| 16 | 952e6d17 | same (sonnet) | none | aa0e6e26 | clean; 8 pick-list reds as the *Goal* announces; „Przywołaj” offers the pick of the thing (walk), closes the note of Slice 6 | judged by the whole-change review |
| 17 | aa0e6e26 | cheaper (haiku) | none | 708be8c2 | clean; 134 tests pass; the reveal of `greatRenewal` with its tree is what task point 9 asks (reveal by the tree, opened by the branch), consistent with D-773 | judged by the whole-change review |
| 18 | 708be8c2 | cheaper (haiku) | none | 25524908 | 121 pass, 1 red kept: a real fault, the description of the condition from Slice 9 differs from task.md:171; fixed by executor 9 in 9b55126f, 17 and 74 tests pass | judged by the whole-change review |
| 19 | 9b55126f | cheaper (haiku) | none | e4f74594 | clean; 113 tests pass | judged by the whole-change review |
| 20 | e4f74594 | cheaper (haiku) | none | d3cefdf4 | clean; 157 tests pass; 2 new cases not witnessed red | judged by the whole-change review |
| 21 | d3cefdf4 | cheaper (haiku) | none | 066221b5 | clean; 130 tests pass; first edited five files in the main checkout by mistake and reverted them, its status is empty | judged by the whole-change review |
| 22 | 066221b5 | cheaper (haiku) | none | 8c2a7671 | clean; 56 and 88 tests pass; the executor's lost edits had gone to four test files of the main checkout, found and restored by the orchestrator (every hunk there stood in 8c2a7671); for the whole-change review: `throwWeapon`/`kickPaw` joined `COMBAT_KINDS` of the badge test; no case for the band naming „Napaść możliwa za mniej niż” | judged by the whole-change review |
| 23 | 8c2a7671 | same (sonnet) | trust boundary: saved game documents | dd54e34a | clean; 231 tests pass; discovery.test.mjs fails prettier since Slice 20, given to Slice 24 | PASS dd54e34a; kept: Minor 1 (the combat record of the full fixture is one the game could not make) |
| 24 | dd54e34a | cheaper (haiku) | none | 80a66590 | clean; 24 and 72 tests pass, prettier clean | judged by the whole-change review |
| 25 | 80a66590 | cheaper (haiku) | none | cc71bc48 | clean; 6148 of 6149 tests of tests/sim and tests/view pass, the one red (cheaper-spells, red on the base) fixed outside *Change* | judged by the whole-change review |


## Reports
- Executors of slices without a review (with their walks): `.runs/task-cycles/galezie-nie-liczbowe/reports/executor-{1,3,10,12,14,15,16,17,18,19,20,21,22,24,25}-report.md` (read the ones present; an executor's report of a slice with a review and a walk: executor-{2,4,8,9}-report.md for the walk).
- Foundation entries (slice 1 had no review of its own): `.runs/task-cycles/galezie-nie-liczbowe/reports/foundation-report.md`.
- The Minor and out-of-scope findings of the slice reviews: `.runs/task-cycles/galezie-nie-liczbowe/reports/review-{2,4,5,6,7,8,8b,9,11,11b,13,13b,23}-report.md` where present.

Report path: `.runs/task-cycles/galezie-nie-liczbowe/reports/review-whole-report.md`. Your directory for working copies: `.runs/review-whole/`. First line: `PASS cc71bc48` or `FAIL cc71bc48`.
The full `progression` measurement is not yours to run: it waits for the human's signal.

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


## Rules of this cycle that bind every agent

- Delegation: the person who requested this cycle delegated intermediate choices to the orchestrator. Questions go back to the orchestrator in your return, never to the human.
- Worktree: `the worktree of the task`, branch `task/galezie-nie-liczbowe`. Work from its root. Every other worktree and checkout of this repository is read-only for you; other cycles work in them now. Never run `git stash`.
- The files of `.runs/task-cycles/galezie-nie-liczbowe/` other than those this handoff names are not yours to read.
- Memory of the computer is nearly full. Before every test run and every build check the free physical memory and go on only with at least 5 GB free (PowerShell: `(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB`); if it is less, wait and check again. Tests run with at most 2 processes at once (`node --test --test-concurrency=2 <files>`). Do NOT run `npm test` or any other run of the whole gate: CI on the request is the gate. Run focused tests of what you change.
- Browser: at most one at a time, only with at least 6 GB free, headless (no window). Close it when done.
- Do not run a `progression` measurement of the balance instrument; the human gives its start signal later.
- New decisions of this task are numbered D-770 to D-789, and no other number. D-790 and above belong to other tasks.
- After this task `src/browser/sim/data/skills.ts` must keep at least 40 free lines of code under the limit of 800.
- The version of the saved game is one higher than the one on `main` today (29); it is checked again just before the merge, since parallel cycles raise it too.
- The pinned the-way is `.the-way` in the worktree. Name of the other parallel cycles: enchanting (`task/zaklinanie`, merges after this one) and hints of program errors (`task/podpowiedzi-bledow-programu`). Their shared behaviour is written by the cycle merged second, not by this one.
- Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so writing it is required; write it at the report path given.
- `npm run build` and `npm run typecheck` run directly (outside the queue), only with at least 5 GB free. `tests/quality` checks, `npm ci`, stryker and larger batches of test files go through the queue shared by all cycles: `python .runs/heavy/heavy.py -- <command>`, in the background. A command that has waited long at its start runs an old version of the queue: stop it and start it again; do not interrupt one that already runs. A single test file and the browser never go through the queue.
- Every path you edit lies under this worktree: the main checkout `src` and `.../tests` are not yours.
- Make no junction and no link to `node_modules`. A working copy under `.runs/` has none of its own and `npm run build` fails there; compile it with the parent worktree's `tsc -p tsconfig.browser.json`.
