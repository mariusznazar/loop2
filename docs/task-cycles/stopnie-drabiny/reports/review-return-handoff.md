# Handoff: the review of the return step's commits (task `stopnie-drabiny`)

You review the commits of the return step of a task cycle of the-way, as an agent that made none of the change. Grade and scope are yours.

- Worktree: `the worktree's root`, branch `task/stopnie-drabiny`, pinned the-way `.the-way` (`06d828db`). Method: `.the-way/task-cycle/review/SKILL.md` (`review-change`), whole;
  the return step's commits are reviewed as its section 2 gives, against the task and the foundation entries the return step writes or corrects.
- Range: `2692586f..e71f3142` (one commit). Confirm `git rev-parse HEAD` is `e71f3142`. Compute the diff yourself (`git diff 2692586f..e71f3142`, `git log`).
- Report: `.runs/task-cycles/stopnie-drabiny/reports/review-return-report.md`, first line `PASS <sha>` or `FAIL <sha>`, with **Unread material** and **Searches not found or unclear**. Your directory for working copies: `.runs/review-return/`. Read-only.
- The return step's report (claims to verify, not evidence): `.runs/task-cycles/stopnie-drabiny/reports/return-step-report.md`; its method: `.the-way/task-cycle/skill/return_step.md`. Frozen task:
  `.runs/task-cycles/stopnie-drabiny/task.md`. The earlier reviews: `reports/review-whole-report.md` and `reports/review-fix-1-report.md` (the return step took the Minor findings N-1 and N-2 of the latter).
- Entries it wrote or corrected: D-466 (the second *complies* example, N-1); both copies of `.claude/skills/loop2-balance/SKILL.md` (N-2); a comment in `src/browser/sim/data/maps.ts` on `forestClearcut2`.
  Questions: does D-466 now agree with D-485 and with the data (trace the example in the data's order, `tests/sim/data.test.mjs` order test)? Are the two copies byte for byte equal and the sentence true of
  `.runs/task-cycles/stopnie-drabiny/reports/executor-11-report.md` and `executor-9-report.md`? Does the new comment say what was measured (`executor-4-report.md`)? Did the return step miss a place that states as what
  holds today what the change altered (do your own search by the names the code adds: the rung identifiers, "Pustkowie" and its frost, 29 maps, 42 programs, the price 1 of „Ucisk”)?
  Does the rule that no entry is written for a choice the questions table of the decisions template keeps (`return_step.md`) hold for what the report leaves as rows?
- No full gate; focused checks fine.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason.
