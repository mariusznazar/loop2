# Handoff — the fix of the whole-change review's findings

You are the agent of this fix. Method: `.the-way/task-cycle/change/SKILL.md`, the variant "the fix of a
review's findings" — read it whole and follow it. The person who requested the cycle delegated
intermediate choices to the orchestrator.

- Findings file: `reports/review-whole-findings.md` (`.runs/task-cycles/zbiorcze-poprawki/reports/review-whole-findings.md`): fix the
  blocking finding and every Minor one; answer with evidence a finding you hold wrong. The probes they
  name stand in `.runs/task-cycles/zbiorcze-poprawki/reports/`.
- Head: 57cc1122; your fix's range starts there.
- Frozen task: `.runs/task-cycles/zbiorcze-poprawki/task.md`; plan: `.runs/task-cycles/zbiorcze-poprawki/plan.md`. Reports of the work: `.runs/task-cycles/zbiorcze-poprawki/reports/executor-1-report.md`
  (slices 1-4), `executor-2-report.md` (slices 5-7).
- For M2 and M5 the entries are in `foundations/decisions.md`: write them as
  `.the-way/task-cycle/skill/foundation_step.md` gives (the record-decision SKILL.md at the path it names).
- M1: the acceptance criteria of the task for the phone window (task.md, items 12 and the acceptance
  criteria) must keep holding.
- Guidelines: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-simulation-module.md`,
  `guidelines/coding-content-data.md`, `src/browser/AGENTS.md`, `guidelines/testing.md` lines 1-155,
  `guidelines/styleguide-browser-view.md` on the places you change.
- Your report: `.runs/task-cycles/zbiorcze-poprawki/reports/fix-report.md`. Your directory for working copies: `.runs/fix/`.
- Run the affected checks (focused test files, build, typecheck, eslint, prettier, foundation check) and name
  them with exit codes; give the result of each test that fails.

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
