# Handoff — the reviewer of the spec of the task `czary-maga`

You review a spec with `write-spec`, variant: **the reviewer of a spec** (you did not write it; do not rewrite it).

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; ask the human nothing; questions go to the orchestrator in your report.

## Where you work
- Worktree root: `the task's worktree` (branch `task/czary-maga`, base `6ee55e7ece37a1d31af87c46a0ed7ac9dc65234b`); pinned the-way: its `.the-way` (`45802dc2`).
- Method: `.the-way/task-cycle/spec/SKILL.md` (read whole), then `.the-way/task-cycle/spec/review.md` (read whole) and follow it.
- Boundary: you review; you write no plan, code, entry or spec. The spec: `.runs/task-cycles/czary-maga/spec.md`. The frozen task: `.runs/task-cycles/czary-maga/task.md` (read whole).
- Your report: `.runs/task-cycles/czary-maga/reports/spec-review-report.md`; its first line is `PASS` or `FAIL`. The report is the input of the cycle's scripts; if the harness refuses the write, return it whole as your answer.
- Your directory for working copies: `.runs/spec-review/`. `cycle.md` and other files of the record directory are not yours to read, except those named here.
- Working copies: make none outside your directory `.runs/spec-review/` directly under the ignored `.runs/` of the worktree (never in the system's temporary directory, a session scratch directory or the main checkout); remove each before you return, by its path written out in full (never through a shell variable), and state in the report where it stood and that it was removed.

## What the spec settles
The designer settled two open choices the planner returned (`.runs/task-cycles/czary-maga/reports/planner-report.md`, sections 1.1–1.3; read them): (1) the frame of the temperature cell while Otulina lasts away from fire; (2) the energy of combat spells in the minute their turns resolve against D-141 — and a third gap (Otulina's minutes standing still in combat), plus the order of the notes under the temperature and the list of foundation entries the change writes. The designer's report: `.runs/task-cycles/czary-maga/reports/designer-report.md` (read it; it lists its readings and reaches).

## What you read (against what you judge)
- The foundation, each entry whole (search `D-<n>` in `foundations/decisions.md`, 1.6 MB: never read it whole): D-337, D-39, D-40, D-141, D-23, D-59, D-60, D-63, D-175, D-177, D-380, D-310, D-451, D-199, D-416, D-379, D-290; invariants `nature-energy-range`, `icon-credits` (`foundations/invariants.md`); glossary whole.
- Guideline: `guidelines/styleguide-browser-view.md` — its Roles table (`warming-frame`, `chill-zone`) and the rule „The body row of a map run”, and what bears on the colour of the frame; read whole if the spec's choice depends on more than those (name the reach).
- The code the choices depend on: `src/browser/view/body-row.ts`, `src/browser/sim/body.ts`, `src/browser/sim/combat.ts`, the places of `src/browser/sim/run.ts` where combat turns resolve and nature energy changes.
- The old game, for the designer's claims about it: `git -C a path on the author's disk show cdc7c0d:src/components/probe/RunWorld.tsx` (read the line that sets the bar's tone) and the corresponding combat/wrap data of that commit, only to check what the spec claims.

## Report
Report only what would make the build go wrong (a requirement of the task the spec drops or changes; behaviour it invents; a contradiction with the task, the foundation or itself; a place where a builder must guess). Skip wording and style. In particular check: (a) every *To do* item and accepted row of the task's *Settlements to record* that touches these choices is respected, and the spec's *Foundation entries* does not contradict the rows; (b) the claim "amber also at 37,0 °C, when chilled, on a map that does not cool the body, and with Druga skóra while blows are left" against D-337/D-39 and the code, and that `chill-zone` stays; (c) the order of the notes under the temperature (the Otulina note replaces only „bez ognia {n} min”) against row 6 and D-337; (d) the D-141 change (energy of combat spells in M+5; Otulina standing still in combat; blows against Druga skóra in M+5) against *To do* 3–5, D-23, D-60, D-141, and the code of `resolveCombat`; (e) the list of foundation entries (D-199/D-416 counts: the base's numbers).
Your report ends with **Unread material:** and **Searches not found or unclear:** (each, or `none`). Return its first line and its path.
