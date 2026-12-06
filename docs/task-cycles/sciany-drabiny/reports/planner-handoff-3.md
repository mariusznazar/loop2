# Handoff 3 — planner, split the slices grown past their limit (task cycle `sciany-drabiny`)

Same worktree, boundary, method, working directory (`.runs/planner/`) and rules as `reports/planner-handoff.md`, whose
"Working copies" paragraph still binds. Report to `.runs/task-cycles/sciany-drabiny/reports/planner-report-3.md`.

Since your repair the foundation step wrote its entries (head 8d62b254; reports `reports/foundation-report.md` and
`reports/foundation-report-2.md`, which you may read), with two further rows, 29 (D-188, D-439) and 30 (D-466), and a
comment of `src/browser/sim/loot.ts`. The orchestrator then edited `plan.md` (WAY-420): rows 29 and 30 in
*Foundation entries*, and additions to the *Goal*, *Change*, *Read* or *Checks* of Slices 5, 6, 8, 11, 13, 21 and 28
that give an owner to the places the foundation reports name. The plan before those edits stands in
`.runs/orchestrator/plan.before-edit1.md`.

`python -B .the-way/task-cycle/slice_size.py .runs/task-cycles/sciany-drabiny/plan.md` now exits 1: Slices 5, 6, 13
and 21 are too large (the output is in `.runs/orchestrator/size.txt`). Split them, or move the added work into other
slices, so that every slice fits, keeping each addition owned by exactly one slice and each failing test named in a
*Goal* with the slice that makes it pass. Line ranges of decisions in `foundations/decisions.md` moved with the
foundation step: refresh the *Read* ranges of the slices you touch; the orchestrator gives current ranges at each
dispatch. Do not change the foundation or any product file.

Return: status, a one-line note, the report path; in the report **Unread material**, **Searches not found or
unclear**, working copies and checks with command and exit code.
