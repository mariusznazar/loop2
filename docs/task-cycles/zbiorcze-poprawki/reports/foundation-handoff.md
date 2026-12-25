# Handoff — foundation entries of the plan

You are the agent of the plan's *Foundation entries* of this cycle (none of the rows of the variants of
`make-change`). Read `.the-way/task-cycle/skill/foundation_step.md` whole and do what it gives; read the
`SKILL.md` of an element at the path that file gives when you write an entry of that element.
The person who requested the cycle delegated intermediate choices to the orchestrator.

- Frozen task: `.runs/task-cycles/zbiorcze-poprawki/task.md`, base b4980988 (also the base of slice 1).
- Plan: `.runs/task-cycles/zbiorcze-poprawki/plan.md`, section *Foundation entries*.
- No spec.
- Your report: `.runs/task-cycles/zbiorcze-poprawki/reports/foundation-report.md`.
- Your directory for working copies: `.runs/foundation/`.
- Trust boundary: yes (`assets/sprites/**`, `assets/sprite-variants/**`), no irreversible operation.

## Entries

Write D-481, D-340, D-831, D-370 (changed), D-379 and D-311 (*Verification* only), as the frozen task's
*To do* 16, 18, 19, *Decisions in play* and *Settlements to record* give them (rows 1–3; row 4 is a comment
in a test, not yours). Also needed from the task: items 7, 12, 14 and Questions Q2, Q4, Q6, Q9.
D-379: „six” → the true number alone makes the sentence false (it counts the trees before those of „Żar”
and „Szron”), so reword the clause so that it is true; check „twenty-one character skills” too. D-311:
confirm first that `tests/view/run-header.test.mjs` holds what the dropped words say.
Keep sentences that tests quote by a `decision:` line word for word where the change does not touch their
meaning; the quotations in `tests/sim/clothing.test.mjs` and `tests/sim/shield.test.mjs` of D-481 change in
slice 7, so a foundation check failure on exactly those is expected until then. New numbers only if
needed: D-931 to D-949.

## Guidelines (whole)

`guidelines/coding.md`.

## Checks

`python -B .the-way/elements/common/foundation_check.py` (report what fails and why).

## Working copies (word for word from the cycle skill)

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

## Limits of this computer (from the human who started the cycle)

- Before every test run and every build check that at least 5 GB of RAM is free
  (PowerShell: `(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory` is in KB).
- At most 2 test processes at once (`node --test --test-concurrency=2`, no pytest parallelism above 2).
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared
  queue: `python .runs/heavy/heavy.py -- <command>`.
- Never run the full gate (`npm test`) locally; CI on the pull request runs it.
- One browser at a time, headless, and only with at least 6 GB of RAM free.
- A full balance measurement (`--full`) is not needed for this task.

## Common to every agent of this cycle

- The person who requested the cycle delegated intermediate choices to the orchestrator. Send questions
  to the orchestrator, never to the human.
- Work only in the worktree `.runs/worktrees/zbiorcze-poprawki`
  (branch `task/zbiorcze-poprawki`, base b4980988). Never change the main checkout.
- Do not read `cycle.md` or other files of `.runs/task-cycles/zbiorcze-poprawki/reports/` unless this
  handoff names them.
- Your report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write
  it as a file even if a note says subagents should return findings as text.
- Commit by explicit paths only (`git add <file> ...`), messages in English in the repository's style; never push.
