# Handoff — fix of the findings of the review of the whole change

Variant of make-change: "the fix of a review's findings". Worktree: .runs/worktrees/wytwarzanie-rzemieslnika (every path you edit lies under it; never edit src or /tests).
- Method: .the-way/task-cycle/change/SKILL.md (and the file it names for a fix).
- Findings: docs/task-cycles/wytwarzanie-rzemieslnika/reports/whole-findings.md — the two blocking ones and the 16 Minor ones. Fix each; answer with evidence a finding you hold wrong.
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (read the passages the findings name). The probe of I1: docs/task-cycles/wytwarzanie-rzemieslnika/reports/review-whole-probe-base-values.mjs.
- Fix range starts at a433af13. No rewrite of commits (no amend, rebase or force push): other branches build on this one.
- Do not change src/browser/sim/combat.ts, combat-spells.ts or combat-line.ts.
- Change no number of the simulation and no rule of a reference program: a full balance measurement of a433af13 is running now, and its
  result must hold for your head. A comment may change; for finding 7 (two identical programs) answer that it stays, unless a change needs none of either.
- Entries of the foundation (finding 8 and any other): write them as the-way-record-decision and its sibling skills give (read the skill's file under .claude/skills/).
- A file outside the plan's Change that a finding needs is allowed; name it in the report.
- A full balance measurement runs on this computer: no browser, no full test set, no balance run. Run the affected test files one run at a time
  (`node --test --test-concurrency=3`, at least 6 GB free), then `npx prettier --check` and `npx eslint` on every file you change, and
  `python -B .the-way/elements/common/foundation_check.py`. Build with `npm run build` before tests.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/fix-whole-report.md (write it as a file). Working copies directory: .runs/fix-whole/

## Working copies (copied from the cycle)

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

