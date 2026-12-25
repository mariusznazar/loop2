# Handoff: foundation

The person who asked for this cycle delegated intermediate choices to the orchestrator.

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-rzemieslnika`. Commit your work there, by path, never push.
- Your stage is the plan's *Foundation entries* (the foundation step). Read `.the-way/task-cycle/skill/foundation_step.md` whole and follow it; the change method beside it is `.the-way/task-cycle/change/SKILL.md`, of whose table of variants you take no row.
- Frozen task: `.runs/task-cycles/mapy-rzemieslnika/task.md`; plan: `.runs/task-cycles/mapy-rzemieslnika/plan.md`. Spec: none. Read of them what this handoff names.
- Start answers: no trust boundary touched, no operation that cannot be undone.
- Report path: `.runs/task-cycles/mapy-rzemieslnika/reports/foundation-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where the harness refuses the write, return the whole report as your answer.
- Your directory for working copies: `.runs/foundation/`.
- Do not read `cycle.md` or other files of the record directory beyond those named here. The reconciliation report named in a *Read* is `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md`.
- The ranges of decisions below are those of the worktree now; where a range of code or tests has moved, find it by name.

## Settled by the day's advisor (not yet confirmed by the project's author)

Before the merge the quick `progression` measurement is the one that counts, and the task's limits count quick measurements of every map; `--full` is never run in this cycle. New maps get layouts from pictures the game already has, no new drawing. Each reference program counts only for the archetype it names, and the results of the mage's maps stay the same to the digit: a moved one is a fault of the instrument, never a reason to tune a number.

## Limits of this computer

- Before every run of tests or of a build, check that at least 5 GB of memory are free. Tests run in at most 2 processes at a time.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A balance measurement of every map goes the same way.
- The full gate (`npm test` with no file) is not run on this computer.
- One browser at a time, headless, only with at least 6 GB of memory free. This holds for the walk of your change too.
- The full measurement of the base `c33cc25a` is `.runs/pomiary/full/progression-c33cc25a.txt`.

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

## Also for this stage

- The wording of the changes is in the task, *Decisions in play* (`task.md:354-414`), and the rows of *Settlements to record* (`task.md:473-493`) that your table's *From* names; read both. The reconciliation report (`reports/reconcile-report.md`), sections *Foundation* and list B, gives what moved on main.
- The new decision of row 4 takes number D-982. No number band was given.
- The maps and the instrument's code do not exist yet: you write what the plan's table names, and later slices make it true.

## Your section of the plan, word for word

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-136, the *complies* example of a map whose data name the archetype that measures it | decision, changed | projected entry of the task, the part its code makes true | Slices 4, 7 |
| 2. D-438, the last sentence of the fourth paragraph, the fifth paragraph and the changes of *Verification*, *Rationale*, *Rejected* and *Meaning (pl)* | decision, changed | projected entry of the task, the part its code makes true | Slices 5, 6, 8 |
| 3. D-448, measuring with another archetype, one best program for each archetype, and that any difference is enough | decision, changed | rows 8, 19 and 21 of *Settlements to record* | Slices 1, 6, 18 |
| 4. New decision „From which maps, and by whose runs, does the balance instrument take the stock of a measured map?”, first free number, 982 on the base; it takes the new paragraph written for D-477 and the narrowed sentence about the meeting map | decision, new | rows 9 and 19 of *Settlements to record*; the split of D-477 in *Decisions in play* | Slices 5, 6 |
| 5. D-477, pointing at Foundation entries, row 4, with its *Verification* narrowed to the mage in both sentences, its *Rationale* and, in *Rejected*, that the craftsman turned down there is the one for the mage's maps | decision, changed | rows 9 and 20 of *Settlements to record*; the reconciliation's list B | Slices 5, 6 |
| 6. D-468, its candidates taken by Foundation entries, row 4, and the stone in its *Rationale* | decision, changed | rows 9 and 20 of *Settlements to record* | Slice 6 |
| 7. D-466, the list of the maps of Las and the order in *Verification*, with the four base maps only; a rung enters in Slice 14, once it passed | decision, changed | the entry in *Decisions in play*, To do, item 10 | Slices 7, 10, 11, 14 |
| 8. D-427, the file names beside each program the archetype it is written for, and a program counts only for that archetype | decision, changed | choice 3 of the day's advisor | Slices 5, 6 |
| 9. D-794, the sentence of *Verification* about the meeting map read for a measurement with the mage | decision, changed | the reconciliation's list B | Slice 6 |

The agent of this step brings to the new words every quotation of a line `decision:` in `tests/` that
cites a sentence it rewords or moves, touching nothing else in the test. At risk are
`tests/balance/progression-character.test.mjs:456` (D-477, the sentence about the meeting map, which
moves to Foundation entries, row 4) and line 619 there (D-794), and
`tests/balance/progression.test.mjs:924` (D-468, the first sentence); the step ends with
`python -B .the-way/elements/common/foundation_check.py`. D-477 stays within 600 words. No entry of
this table is confirmed by the project's author where it comes from a choice of the day's advisor
(Foundation entries, row 8); the description of the request says so.

## Passages your section names, word for word



Your report gives each check with its command and exit code, **Unread material** and **Searches not found or unclear** (`none` where nothing), your own-work check as the method gives, **Other places that state what changed**, and a line on working copies. Return the short answer the method gives: status, commits, one line of checks naming what failed or did not run, and the report path.
