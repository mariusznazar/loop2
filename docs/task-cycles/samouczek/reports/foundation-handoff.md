# Handoff: foundation entries of the plan, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the agent of the plan's *Foundation entries*: you write rows 1 to 8 of the section *Foundation entries* of the plan into the foundation, and nothing else of the change — no code, no test, no guideline file. Row 9 goes to the data and the code and is made by later slices. This stage takes no row of the table of variants of `make-change`; follow its rules of reading, committing and reporting that apply to you.

- Worktree: `the task's worktree` — work from its root. Branch `task/samouczek`, base `3c0112826ab5734129b19169a4d23add34ecc40e` (the head now). Commit your entries on the branch, by path.
- Methods: `.the-way/task-cycle/change/SKILL.md` and `.the-way/task-cycle/skill/foundation_step.md`, each read whole; the `SKILL.md` of an element, at the path `foundation_step.md` gives, when you write an entry of that element. You have no skill tool: a skill is read as a file.
- Frozen task: `.runs/task-cycles/samouczek/task.md` (sha256 2b75d118c2db6a9c). Read its *To do*, *Questions to settle*, *Decisions in play* and *Settlements to record* (lines 25-123 and 145-214).
- Plan: `.runs/task-cycles/samouczek/plan.md`. Read its sections *Foundation entries* and *Choices* whole (*Choices* C1, C2, C8, C12, C18–C21 bear on the entries); the slices are not yours to make.
- Spec: none.
- Report: `.runs/task-cycles/samouczek/reports/foundation-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/foundation/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read, save the task and the plan named above.
- Run no whole test suite and no `npm test`; the human has the full gate wait for a signal from outside the cycle. A focused test file of the foundation's own checks, where you need one, may run.

## What binds the entries

1. Choice C2: add sentences and keep word for word every sentence a test quotes by a line `decision:`. The sentence of D-337 on the health cell and the first sentence of D-450 cannot stay; the slices 17 and 18 bring the quotes of those sentences in the tests, so `python -B .the-way/elements/common/foundation_check.py` may report those quotes until then — name every quote it reports in your report, with its test file and line. The command that lists the quotes of the decisions you change: `grep -rnoE 'decision: D-(313|450|337|44|280|285|40|42) "[^"]{0,70}' tests`.
2. Rows 4 and 5 (D-337, D-44), which the task's *Decisions in play* does not list, are accepted by the orchestrator as following from row 5 of *Settlements to record* and *To do* 6 and 8.
3. The new decision carries the meanings of rows 1, 2, 7, 8, 9 and 11 of *Settlements to record*; its *Relations* and *Verification*, which the projected entry leaves `TODO`, are yours to write; its *Scope* is as Choice C1 gives.
4. Tasks 9, 10, 11, 12, 13 and 26 of the project plan were merged after the task's facts were read at 71cb1f1c: read every decision you change as it stands at the base.

## Foundation

Read each of these decisions whole, by its identifier (`foundations/decisions.md`): D-40, D-44, D-280, D-285, D-313, D-337, D-450 (the entries you change); D-18, D-39, D-45, D-118, D-119, D-121, D-122, D-123, D-124, D-206, D-288, D-311, D-396 (entries the new decision and the changes bear on). Your element's skill selects what else the entry needs.

- Invariants (`foundations/invariants.md`), each whole: `content-identifiers`, `save-version`.
- Part map: `foundations/part_map.md`, the entries `browser-view` and `simulation`.
- Glossary: `foundations/glossary.md`, whole. Choice C17: no glossary entry for „hint”; say in your report if you hold that wrong.

## Guidelines

None of the disciplines' guideline files is yours to change. Read `.claude/skills/loop2-play/SKILL.md` only if an entry's *Verification* needs it.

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
