# Handoff — the review of the return step

## Delegation and place

The person who requested this cycle has delegated intermediate choices to the orchestrator; never take an answer of the orchestrator for that person's approval. You did not make this change. Work only in the task's worktree, `.runs/worktrees/opisy-czynnosci-i-przedmiotow` (branch `task/opisy-czynnosci-i-przedmiotow`), from its root; `.the-way` is at the pinned commit `1c4e3df4f2b9d2e30ab8a93d5345ad27b0ef5178`; `node_modules` is installed. Do not `cd` to the main checkout. You are read-only on the product's files.

## Stage, method and variant

Stage: the review of the commits of the return step. Method: `.the-way/task-cycle/review/SKILL.md` (`review-change`), read whole; the return step's commits are reviewed as its section 2 gives, against the task and the foundation entries the return step writes or corrects. Range: `f9ad7c48fd18b0b87f947d9720b77b74d7f94d2e..acda13e7` (one commit, `acda13e7`; run `git rev-parse acda13e7` for the full id). It changes `foundations/decisions.md` (D-486 and D-416) and `guidelines/styleguide-browser-view.md`.

`cycle.md` and the other files of the cycle's record directory (`.runs/task-cycles/opisy-czynnosci-i-przedmiotow/`) are not yours to read unless this handoff names them. It names: `task.md`, `reports/author-return-report.md`, `reports/author-return-handoff.md`.

## Inputs

- The frozen task, whole: `.runs/task-cycles/opisy-czynnosci-i-przedmiotow/task.md`.
- The return step's report: `.runs/task-cycles/opisy-czynnosci-i-przedmiotow/reports/author-return-report.md` (its method: `reports/author-return-handoff.md`, which names `.the-way/task-cycle/skill/return_step.md`). The report is the author's account, not evidence: judge the diff.
- Foundation entries the step writes or corrects, read whole: D-486 and D-416 in `foundations/decisions.md`; the rules of `guidelines/styleguide-browser-view.md` it edits ("The window of a rule and of a rule group" and "The screen Wiedza"). The tests the changed `tests:` clauses name must exist and hold what the clauses say: `tests/view/rule-panel-descriptions.test.mjs`, `tests/view/descriptions-game.test.mjs`, `tests/view/knowledge-facts.test.mjs`, `tests/view/knowledge-screen.test.mjs`; the pair of examples of D-486 must keep only a part no test holds (`.the-way/task-cycle/skill/return_step.md`). Run `python -B .the-way/elements/common/foundation_check.py` and `python -B .the-way/instruction-files/check_instructions.py` and report them with their exit codes.
- The earlier reviews' result: the whole change `FAIL` and fixed (`reports/review-whole-report.md`, `reports/review-fix-report.md`, `PASS f9ad7c48`); not yours to redo. Trust boundary: yes (`src/browser/view/descriptions-setting.ts`); the return step touches no code, so this review checks that nothing in the entries it corrects weakens the invariant `descriptions-setting-reading`. Irreversible operation: no.
- The gate: CI is the final gate; no full `npm test`.

## Working copies (first paragraph of the cycle's rule, word for word)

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

Your directory for working copies: `.runs/review-return/`.

## Report

Write the full report to `.runs/task-cycles/opisy-czynnosci-i-przedmiotow/reports/review-return-report.md`; its first line is `PASS <sha>` or `FAIL <sha>`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py`); where the harness refuses the write, return the report whole as your answer. It holds findings graded as the method gives, the checks with command and exit code, **Unread material**, **Searches not found or unclear** and the working copies line. Return the first line, status, a one-line check result and the path.
