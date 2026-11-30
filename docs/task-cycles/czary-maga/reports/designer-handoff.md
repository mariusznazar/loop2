# Handoff — the designer of the spec of the task `czary-maga`

You are the designer of a spec: dispatched with the method `write-spec`, as the designer (you write; you do not review).

## The delegation

The person who requested this cycle has delegated the intermediate choices of the cycle to the orchestrator.
Answers the orchestrator gives are never the human's approval. Ask the human nothing; send questions to the orchestrator in your report.

## Where you work

- The worktree, the root of everything you read and write: `the task's worktree`
  (branch `task/czary-maga`, base `6ee55e7ece37a1d31af87c46a0ed7ac9dc65234b`). Pinned the-way: the worktree's `.the-way` (`45802dc2`).
- Your method: `.the-way/task-cycle/spec/SKILL.md` (`write-spec`), variant: **the designer writing the spec**. Read it whole, then `.the-way/task-cycle/spec/design.md` whole.
- Your stage and boundary: you write the spec and return before any plan, slice or code. Spec path: `.runs/task-cycles/czary-maga/spec.md`.
  Your report path: `.runs/task-cycles/czary-maga/reports/designer-report.md` (the report is the input of the cycle's scripts; if the harness refuses the write, return the report whole as your answer).
- Your directory for working copies: `.runs/designer/`.
- `cycle.md` and the other files of the cycle's record directory are not yours to read, except those this handoff names.

## Working copies (word for word from the process)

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

## The open choice the cycle found

The planner of this task met two open design choices and returned without a plan. Its full report, which names where each shows, the ways it saw and
what it found, is `.runs/task-cycles/czary-maga/reports/planner-report.md` — read sections 1 (1.1, 1.2, 1.3), 2.1 and 3 whole; the rest only as you need it.
Its code is none (it wrote none). Its recommendations are hypotheses to weigh, not answers.

1. **The frame of the temperature cell of the body row while Otulina lasts and nothing burns on the character's tile** (D-337, third paragraph; the
   styleguide's roles `warming-frame` and `chill-zone`; `src/browser/view/body-row.ts`, `temperatureFrame`). Which of the ways open (amber as at a fire;
   bluish as now with D-337 reworded; plain; or another you find, such as a way of the roles that touches fewer entries), and — if the frame changes — whether it also holds
   when the temperature stands at 37,0 °C, and what entries (decisions, styleguide rows) this makes the change write or change.
2. **Nature energy spent by the combat spells „Iskra”, „Podmuch” and „Zawierucha” in the minute their turns resolve** against D-141 („During M+1 through M+5 the needs,
   automatic health recovery and nature energy stand still”), and what entry (if any) the change writes so that the foundation and the code agree. The task's row 4 and
   *To do* 2 settle that the energy leaves when the spell is carried out.

Settle exactly these two, with the other entries the change needs that §1.3 of the planner's report lists (the entry list in your spec's *Foundation entries*; you name them, the
foundation step words them). If reading the code shows a third open design choice of the same kind (an entry the change needs that no row of the task's *Settlements to record*,
no *To do* item and no decision settles), settle it too and name it; do not widen the task and do not redesign what the task settles.

## What you read

1. The frozen task whole: `.runs/task-cycles/czary-maga/task.md` (265 lines).
2. The planner's report (sections above): `.runs/task-cycles/czary-maga/reports/planner-report.md`.
3. Foundation entries, each whole (the entry from its heading to the next heading, with its rationale and *Rejected*) from `foundations/decisions.md` (1.6 MB: never read it whole; search `D-<n>`):
   D-337, D-39, D-40, D-141, D-23, D-59, D-60, D-63, D-175, D-177, D-380, D-310, D-451; and the invariants `nature-energy-range` and `icon-credits` in `foundations/invariants.md`
   (each whole); `foundations/glossary.md` (short; whole). Read further entries only as you need them, selectively, and name each reach.
4. Guideline file whole: `guidelines/styleguide-browser-view.md` (the roles and the body row; 200 KB).
5. The code the choice depends on: `src/browser/view/body-row.ts`, `src/browser/sim/body.ts`, `src/browser/sim/combat.ts` (`resolveCombat`), and the places of `src/browser/sim/run.ts` where combat turns resolve and nature energy changes — read to design, not to write.

## What the spec holds

As `design.md` gives: the form `Spec — <task title>` with *Intent*, *Goals and non-goals*, *Constraints*, *Decisions* (each choice with the ways rejected and the cost if wrong), *Foundation entries* (each entry
the change writes or changes, with its kind and its meaning in one sentence), *Left to the maker*. No code. Before returning do the four checks of `design.md`.
Send your questions to the orchestrator in batches (status `questions`) where a source does not answer; the orchestrator answers from an approved source or picks the smallest reversible reading.

## What you return

The status (`done`, `questions`, or `reserved`), the spec's path and your report's path. The report holds what `design.md` says, including **Unread material** and **Searches not found or unclear** (each, or `none`).
