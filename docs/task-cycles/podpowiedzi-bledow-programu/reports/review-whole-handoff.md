# Handoff: review of the whole change, `podpowiedzi-bledow-programu`

The person who requested this cycle delegated intermediate choices to the orchestrator; nothing here is that person's approval.

- Worktree (your root): `the task's worktree`, branch `task/podpowiedzi-bledow-programu`.
- Method: read `.the-way/task-cycle/review/SKILL.md` whole, then `.the-way/task-cycle/review/whole_change.md`, and follow them. Read-only. This is the review of the whole change.
- Range: `6f6a61a55630a9040c569eef856aa2a69e2d89d0..85bbb507`. `origin/main` has moved on since the base; reconciling with it is a later step, not part of your range.
- Trust boundary: yes, `src/browser/sim/saved-game.ts` (a new field of the saved state, save version 30) and the carrying of older saves. Irreversible operation: no.
- Frozen task: `.runs/task-cycles/podpowiedzi-bledow-programu/task.md` (read whole). Plan: `.runs/task-cycles/podpowiedzi-bledow-programu/plan.md`.
- Your working-copy directory: `.runs/review-whole/`. `.runs/measure/` belongs to the orchestrator; leave it alone.
- Report: `.runs/task-cycles/podpowiedzi-bledow-programu/reports/review-whole-report.md`.

## Slices: range, review of its own, mechanical check

Columns: slice · base · model · Risk · head · mechanical check · review.

| slice | base | model | risk | head | check | review |
|---|---|---|---|---|---|---|
| Foundation entries | 6f6a61a5 | strongest, the-way-stage, claude-opus-5-6 asked | none | e9cdfe31 | commits 6bde5350, e9cdfe31 (D-811 added after concern 1: the warning outline had no decision) | judged by the whole-change review |
| 1 | e9cdfe31 | cheaper, the-way-stage, haiku asked | none | c4b40d41 | clean, checks with exit codes; tests/sim/data.test.mjs changed outside Change (six expected rows gained the field), passed to the whole-change review; unread D-04, simulation-isolation and part map judged to bear on nothing (no import, no system state) | judged by the whole-change review |
| 2 | c4b40d41 | same (sonnet, asked) | none | f09ad0bb | clean; checks with exit codes; rule-of-size pass not run (held by CI) | judged by the whole-change review |
| 3 | f09ad0bb | same (sonnet, asked) | none | 3167a475 | clean; checks with exit codes; rule-conditions.ts changed outside Change (two exports), passed to the whole-change review; a repeat of the combat context sent back to the same agent (planning.md, no slice holds run-readouts.ts) | judged by the whole-change review |
| 4 | 3167a475 | cheaper (haiku, asked) | trust boundary | 508473b3 | clean; checks with exit codes; tests/sim/saved-game-documents.mjs outside Change; no failing run before the reader; saved-game-pieces and saved-game-spells left failing as the Goal announces | PASS 508473b3 on the third round (Q-19); Minor F2, M1-M4 kept for the whole review |
| 5 | 508473b3 | cheaper (haiku, asked) | trust boundary | f346280b | clean; checks with exit codes; header of carried-documents.mjs left: it states what that file holds; foundation quotations checked by foundation_check | PASS f346280b: 0 blocking, M1-M3 Minor, 1 out of scope (reports/review-slice-5-report.md) |
| 6 | f346280b | same (sonnet, asked) | none | f9ca5330 | clean; checks with exit codes; tests/sim/fault-marks-fixture.mjs outside Change; FAULT_WAIT_MS merged by the same agent (saved-game.ts); test batches not run through the queue | judged by the whole-change review |
| 7 | f9ca5330 | cheaper (haiku, asked) | none | bf122381 | clean; checks with exit codes; unread styleguide bears on nothing (a words module); count of 1 judged unreachable (a lacking count is at least 2), passed to the whole review with the action-noun table | judged by the whole-change review |
| 8 | bf122381 | cheaper (haiku, asked) | none | b1296fd6 | clean; checks with exit codes; dead path to rule-fault.tsx until slice 9; touch exemption added (autonomous) | judged by the whole-change review |
| 9 | b1296fd6 | cheaper (haiku, asked) | none | dd496fb9 | clean; checks with exit codes; walk not made (free memory below 6 GB), moved to slice 10 in plan.md; unread coding.md, testing.md, src/browser/AGENTS.md and part of the styleguide, passed to the whole-change review; a stray edit in the main checkout reverted, checked clean by the orchestrator | judged by the whole-change review |
| 10 | dd496fb9 | cheaper (haiku, asked) | none | f3a916b7 | clean; checks with exit codes; walk only partly (layout of one made state), the rest given to slice 14 (added by the orchestrator, plan.md); unread testing.md ranges, styleguide parts, D-294, D-298, D-308 passed to the whole review | judged by the whole-change review |
| 11 | f3a916b7 | cheaper (haiku, asked) | none | dc4014f7 | clean; checks with exit codes; finder also gives end for wastelandDenEmber and wastelandDenFrost, not named by the task's Context (reported, passed to the whole review) | judged by the whole-change review |
| 12 | dc4014f7 | cheaper (haiku, asked) | none | fdb5e4fa | clean; checks with exit codes; report first written to the main checkout, moved by the orchestrator; the unit °C stays, as the row writes it | judged by the whole-change review |
| 13 | fdb5e4fa | cheaper (haiku, asked) | none | 50cb1833 | clean; checks with exit codes; new file tutorial-shared.ts and a moved body of the tracker (size rule), accepted; known defect (amber first rule) and missing test of the panel's side given to slice 14; unread testing.md, styleguide, src/browser/AGENTS.md passed to the whole review; a stray file in the main checkout moved back | judged by the whole-change review |
| 14 | 50cb1833 | same (sonnet) | none | 85bbb507 | clean; checks with exit codes; walk made, with named cases not checked; open: advice sentence can lie under the tab bar at 360 px (general step behaviour), styleguide line 1581 stale | judged by the whole-change review |

## Reports to read (all under `.runs/task-cycles/podpowiedzi-bledow-programu/reports/`)

- Slices with no review of their own: `executor-1-report.md`, `executor-2-report.md`, `executor-3-report.md`, `executor-6-report.md` to `executor-14-report.md` (9, 10 and 14 took the walks).
- Slice 4 and slice 5 had reviews: `review-slice-4-report.md`, `review-slice-4-fix-report.md`, `review-slice-4-fix2-report.md` (PASS 508473b3), `review-slice-5-report.md` (PASS f346280b). Take their Minor, out-of-scope and unresolved findings from these files and grade each.
- `foundation-report.md`: the agent that wrote the plan's Foundation entries (slice 1 had no review).

## What the mechanical checks and the walks passed on, ungraded

- Slice 1 changed `tests/sim/data.test.mjs`, slice 3 `rule-conditions.ts`, slice 4 `tests/sim/saved-game-documents.mjs`, slice 6 `tests/sim/fault-marks-fixture.mjs`, each outside its *Change*.
- After slice 3 and slice 6 the orchestrator had two merges made (`attackContext` into `combat.ts`; `FAULT_WAIT_MS` exported from `fault-marks.ts`).
- Slice 8: the orchestrator had the styleguide say that the mark's 48 px touch field is the exception to "buttons do not reach above the row's middle".
- Slice 11: the finder also advises the reference programs `wastelandDenEmber` and `wastelandDenFrost`, which the task's *Context* does not name.
- Slice 12: the condition in the advice keeps its unit (“36,5 °C”), which the task's example omits. A threshold of one piece would read “wymaga 1 patyków” in the action sentence, if it can occur.
- Slice 14, open: at 360 px on the run screen the lit sentence of the advice can lie under the sticky tab bar; `guidelines/styleguide-browser-view.md:1581` still says `rule-fault.tsx` does not exist. Named cases of the walk were not checked (its report, *Walk*).
- Slices 9 to 14 skipped parts of the guidelines their handoffs named (their *Unread material*).

## Working copies (word for word from the cycle's skill)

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


## Limits of this cycle, set by the person who requested it

- Work only in this worktree. Other worktrees and the main checkout: read only.
- Node tests in the background, at most 3 processes at once (`node --test --test-concurrency=3 <files>`). Do not run the full gate (`npm test`) locally; CI on the request is the final gate.
- Heavy commands (tests/quality, typecheck, build, npm ci, larger batches of tests) run through the machine-wide queue, in the background: `python the heavy-command queue script of the main checkout -- <command>`; it waits for its turn and 5 GB free and returns the command's exit code. A single test file and the browser do not go through it.
- A browser: one at a time, only when at least 6 GB of memory are free, headless.
- Tasks 11 and 8 of project 3 run in parallel in other sessions (new actions, new creature effects, the save version). Do not prepare for their code; take the save version from `main` as it is now.
- New decisions of this task get numbers D-810 to D-829.
- Never `git stash`.

A question of yours comes back to the orchestrator as your return status; do not ask the human.
Do not read `cycle.md` or the other files of `.runs/task-cycles/podpowiedzi-bledow-programu/` that this handoff does not name.
The report file you write is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it at the path given.
