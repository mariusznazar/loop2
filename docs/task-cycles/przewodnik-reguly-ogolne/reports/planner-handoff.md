# Handoff — planner (`plan-task`)

You are the planner of one task cycle of the-way. Method: read `.the-way/task-cycle/plan/SKILL.md` whole, and a file it names only when the step or variant that names it comes. Work from the worktree root `` (branch `task/przewodnik-reguly-ogolne`, base `27e72a9ea4331e85530c3e609c7380b2562de215`, `.the-way` at `389d57f135b5a412c9eb4088675ea51271316711`). You write no code and no foundation entry.

Delegation: the person who requested this cycle has delegated intermediate choices to the orchestrator; never label an answer as that person's approval. Ask questions of the orchestrator only through your report (status `questions`).

## Inputs

- Frozen task (read whole): `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md` (sha256 86445e30426f). It is in Polish; write the plan in English, with Polish quotations where the plan quotes the task, the guidelines or the decision log.
- Answers of step 4: trust boundary: no; irreversible operation: no; open design choice: none; route: planned slices (the styleguide `guidelines/styleguide-browser-view.md` is ~122 k tokens and cannot be read whole by one agent together with the testing and coding guidelines inside the 150 k limit of a slice's reading — see the task's *Context*, "Cykl tego zadania sam nie mieści się…"). Plan the work so that each slice's reading fits (`.the-way/task-cycle/slice_size.py`, "fits by ranges of <file>"), the styleguide being changed in ranges or in slices separate from decisions and tests.
- Foundation: read by "Reading the foundation" in `.the-way/elements/common/way_of_working.md`; the decisions of the task's *Decisions in play* (D-38, D-39, D-40, D-44, D-502 changed; D-280, D-288, D-246, D-466 relied on) and the ones the sentences of D-39/D-40/D-44 move to or name (D-199, D-217, D-222, D-320, D-337, D-461, D-503, D-157, D-173, D-271, D-279, D-311, D-329); the invariant `design-token-contrast`; `foundations/part_map.md`.
- Guidelines: `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` (the last in ranges, as the plan's slices will), and `.the-way/product-guidelines/styleguide/template.md` ("Sections of screens", "Required form", `## Roles`), `.the-way/elements/decisions/template.md` ("Binding sentences", "Where a sentence does not fit the decision within these limits", the table of fields, *Verification*).

## What the plan must cover

Every item (1–11) of *To do*, both rows of *Settlements to record* (row 1: the decision of destructive buttons; row 2: the criterion for a shared control), the acceptance criteria (five guideline files ≤ 120 000 tokens counted by `slice_size.py`'s measure, characters ÷ 2.5; no screen changes appearance or behaviour), both *Questions carried to cycle* (answer them in the plan's *Choices* from the task's rules; where no source settles one, say so), and the *Out of scope* list. Items worth deciding in the plan's order of slices: the new and changed decisions (written through the project skills `the-way-record-decision` / `the-way-record-invariant`, which the agent of the plan's *Foundation entries* reads through `.the-way/task-cycle/skill/foundation_step.md`); the styleguide changes in separate slices by region; the `decision:` lines of tests (17 lines named in item 7 plus the lines citing the sentences that leave); comments and the two copies of the skill `loop2-scene-art` (item 9); the `## Roles` table (item 8); D-38's example (item 10); `design-token-contrast` (item 11); the shortening of screen rule lists when the five files exceed 120 000 tokens (item 3), including the rule that a removed rule is named in the request and a rule about a thing that the rebuild does not change goes to `a file of the project's notes outside the repository` (outside the worktree; the orchestrator writes it, not the executors — tell the executor to report such rules in its report).

## Constraints from the human's launch message

- No full gate (`npm test`) is run by any agent before the orchestrator tells you the start signal has come: no slice's *Checks* may name the full gate; name focused checks only (a single test file with `node --test <file>`, `python -B .the-way/elements/common/foundation_check.py`, `python -B .the-way/instruction-files/check_instructions.py`, and a script that counts the tokens of the five files). Also say in the plan which slice's checks need `npm install` (the worktree has no `node_modules`; the main checkout's is outside it).
- The whole change is made by agents; no screenshot or walk through the running product is needed, since no screen changes (acceptance criteria).
- Model classes (`*Model*` of a slice): `cheaper` than the orchestrator's by default; `strongest` is `claude-opus-5-5`. Give a reason for any class other than `cheaper`. The orchestrator is on a model weaker than the strongest, so `same` means the orchestrator's own model.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository.

Your directory: `.runs/planner/`. Remove each copy before you return, as the method says; state in the report where each stood and that it was removed.

## Files of the cycle

`cycle.md` and the other files of `.runs/task-cycles/przewodnik-reguly-ogolne/` — other agents' handoffs, reports and findings — are not yours to read, except this handoff and the frozen task.

## Output

Write `plan.md` and `plan-size.md` to `.runs/task-cycles/przewodnik-reguly-ogolne/` and the full report to `.runs/task-cycles/przewodnik-reguly-ogolne/reports/planner-report.md` (the report file is the input of the cycle's scripts: `task-cycle/remarks_check.py` reads it). The report's first line is yours; it holds **Unread material** and **Searches not found or unclear** (each `none` or an item). Return your status, a one-line check result, and the report's path.
