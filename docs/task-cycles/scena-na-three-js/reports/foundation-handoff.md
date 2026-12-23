# Handoff: the agent of the plan's *Foundation entries* — task "Scena na three.js"

You write foundation entries in a the-way task cycle. The person who requested the cycle delegated intermediate choices to the cycle; questions go to the orchestrator, never to a human.

- Worktree (work from its root): 
- Method: `.the-way/task-cycle/change/SKILL.md` — read it whole; your stage is the foundation step, which takes none of its table's variants. Read `.the-way/task-cycle/skill/foundation_step.md` whole and follow it; read the `SKILL.md` of an element, at the path it gives, when you write an entry of that element.
- Stage and boundary: write rows 1 to 15 of the table *Foundation entries* of the plan, commit them, write no product code and no test. Row 16 (the part map) is written in slice 8, not by you.
- Frozen task: `.runs/task-cycles/scena-na-three-js/task.md` — read whole *Settlements to record*, *Decisions in play* and *Context*.
- Spec: `.runs/task-cycles/scena-na-three-js/spec.md` — read whole.
- Plan: `.runs/task-cycles/scena-na-three-js/plan.md`, section *Foundation entries* (lines 1-29) alone.
- Base commit: 32172129, branch task/scena-na-three-js.
- Report: `.runs/task-cycles/scena-na-three-js/reports/foundation-report.md`; give each entry its row of the plan and its identifier, and name under *Other places that state what changed* every place outside the entries' files that still states what you altered. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/foundation/`
- You do not read `cycle.md` or other files of the record directory beyond those named here.
- Run no full gate (`npm test`); run `python -B .the-way/elements/common/foundation_check.py`. The plan says which quotations in tests it reports until later slices; those are expected.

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

## Rulings that bind the entries

- Q1 to Q6 of the task and the rulings named in the spec are the day's advisor's for the human, not yet confirmed by the human; an entry's text says so where the definition's text says so, and D-415's *Rationale* is written only after checking that it still holds (task *Context*).
- D-315: the wording for the flying icon stands in the spec under *Settled by the orchestrator after the review of the spec*; correct its *Verification*, *Rationale* and *Rejected* with it. The definition of project 5 is getting a new fingerprint for this sentence; the rest of that change is about the fight and is not this task's.
- D-271 also gets the sky among the things drawn without a picture file (spec), accepted by the advisor.
