# Handoff — the agent of the plan's Foundation entries

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`, base `51590dde` (also the base of slice 1). `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md` for commits, checks, own-work check and report; your stage is the foundation step: `.the-way/task-cycle/skill/foundation_step.md` — read it whole. For each element you write, the `SKILL.md` it names, read as a file. You take no row of the method's table of variants.
- **Stage and boundary:** write the entries of the plan's *Foundation entries*, all rows except the row „sharpening counts on a map with ore” (slice 42 writes it from the measurements), and commit them. No code.
- **Plan:** `.runs/task-cycles/wydobycie-rzemieslnika/plan.md` — read its *Foundation entries* (lines from the heading to *Slices*) and, as you need the facts of an entry, the slices its column *What depends on it* names.
- **Frozen task:** `.runs/task-cycles/wydobycie-rzemieslnika/task.md` (Polish) — read it whole; **spec:** `spec.md` beside it — whole.
- **Note of the spec's reviewer:** D-469's sentence about how many pieces a map run counts as made there also needs extracted pieces; D-622 "seven props" becomes eight; „Rozłup” always breaks the pickaxe.
- Numbers D-953 to D-969 are reserved for this task. The project entries of D-136 and D-438 are changed in place as the task's *Decisions in play* gives. Entries name no file or test that does not exist yet; where an entry's check is a test a later slice writes, follow the element's rule and say in the report which slice makes it.
- **Directory for working copies:** `.runs/foundation/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/foundation-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file. Give for each entry its row in the plan, its meaning in English and in Polish, and its mark (`row <n>`, `projected`, `the cycle's`).
- **Places outside your files that still state what you altered** (guideline texts, skills, comments): name them in the report.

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

## Rules of the human for this cycle

- Never remove `node_modules`, or any directory you did not make; never touch `.runs/worktrees/martwa-strefa-proba` or `.runs/worktrees/pakowanie-proba`.
- Before any test or build, at least 5 GB of memory must be free; at most 2 test processes at once; `tests/quality`, `npm ci` and larger test batches always in the background through `python .runs/heavy/heavy.py -- <command>`; no full gate locally.
- Do not read `cycle.md` or other agents' files in the record directory, save those this handoff names.
- Heavy runs of the balance instrument and of the cycle's trial script count as test batches: run them through the same queue, in the background, at most 2 worker processes at once per run.
- One browser at a time, headless, only with at least 6 GB of memory free.
