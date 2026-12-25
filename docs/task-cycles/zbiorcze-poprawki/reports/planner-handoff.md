# Handoff — planner

You are the planner of this cycle. Method: `.the-way/task-cycle/plan/SKILL.md` — read it whole and follow it.
The user's delegation: the person who requested the cycle handed intermediate choices to the orchestrator.

- Frozen task (read whole): `.runs/task-cycles/zbiorcze-poprawki/task.md`, base b4980988.
- Plan: `.runs/task-cycles/zbiorcze-poprawki/plan.md` (size report `plan-size.md` beside it).
- Your report: `.runs/task-cycles/zbiorcze-poprawki/reports/planner-report.md`.
- Your directory for working copies: `.runs/planner/`.
- No spec: the task leaves no open design choice.
- Trust boundary: yes — `assets/sprites/**`, `assets/sprite-variants/**` (items 1, 2). No irreversible operation.

## A limit on the division, from the human who started the cycle

At most three slices, in this grouping: (1) pictures and the scene — items 1–8; (2) screens and the
chronicle — items 9–14; (3) tests and records in the repository — items 15–18, item 19 going with the slice
or foundation step each change belongs to. Keep this grouping unless the size script makes it impossible;
then say so in the report and give the smallest departure.

## Foundation (by identifier)

Decisions to change: D-481, D-340, D-831, D-370, D-379 (Verification only), D-311 (Verification only) —
these are the plan's *Foundation entries*. New decision numbers, only if one is needed: D-931 to D-949.
Decisions that stand: D-288, D-317, D-320, D-349, D-365, D-431, D-482, D-529, D-601, D-833 (and D-178,
D-334, D-335 where a slice reaches them).
Invariants: sprite-file-content, sprite-credits, scene-picture-coverage, loop2-container-sprites,
content-identifiers, map-run-repeatability, minute-span-split, simulation-isolation, catch-up-state,
save-version, saved-game-reader, local-start-access, application-build-drawings, browser-view-token-values,
design-token-sources, node-test-selection, function-and-file-size, cross-part-imports.
Part map: browser-view, simulation, build-tools in `foundations/part_map.md`.

## Guidelines (each whole)

`guidelines/coding.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`,
`guidelines/coding-browser-module.md`, `guidelines/coding-simulation-module.md`,
`guidelines/coding-content-data.md`, `src/browser/AGENTS.md`; for items 1–8
`.claude/skills/loop2-scene-art/SKILL.md`; for running the game `.claude/skills/loop2-play/SKILL.md`.

## Also

- `.runs/` of the main checkout holds notes of the task's refinement:
  `.runs/project-refinement/zbiorcze-poprawki.md` (read-only; causes found per item).
- The human asked that tests run sparingly: a slice's *Checks* name focused test files, never the gate.
- Items 9 and 11 were not reproduced in a browser; the slice that makes them reproduces them first.
- The acceptance criteria ask for screenshots before and after in the request's description and the height
  of the end-of-run report on 360×640 before and after; place each in the slice that can measure it (take
  "before" from the base state before changing).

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
