# Handoff: the review of correction 1 (task `stopnie-drabiny`)

You review a correction made for the human's remarks on the open request, as an agent that made none of the change and did not write the earlier reviews. Grade and scope are yours.

- Worktree: `the worktree's root`, branch `task/stopnie-drabiny`, pinned the-way `.the-way` (`06d828db`). Method: `.the-way/task-cycle/review/SKILL.md` (`review-change`), whole; for a correction made for the human's remarks it names `fix.md` beside it: read it and follow it
  (what you read and what bounds the review: the remarks stand in the place of a findings file).
- Range: `1386b7da..30dcc471` (one commit; the commits before `1386b7da` are the reviewed change and its record's pair). Confirm `git rev-parse HEAD` is `30dcc471`. Compute the diff yourself.
- The human's remarks, word for word: `.runs/task-cycles/stopnie-drabiny/reports/correction-1-remarks.md` (item 3 (a) to (d) are the correction's; the other items need no code). The correction's report (claims to verify, not evidence): `.runs/task-cycles/stopnie-drabiny/reports/correction-1-report.md`.
  The earlier findings the remarks cite: `.runs/task-cycles/stopnie-drabiny/reports/review-return-report.md` (M-1 and M-2). Frozen task: `.runs/task-cycles/stopnie-drabiny/task.md`.
- Report: `.runs/task-cycles/stopnie-drabiny/reports/review-correction-1-report.md`, first line `PASS <sha>` or `FAIL <sha>`, with **Unread material** and **Searches not found or unclear**. Your directory for working copies: `.runs/review-correction-1/`. Read-only; run no full gate.
- Questions: (a) the correction changed nothing for item 3 (a) and says no form costs less than a design of its own: is each reason true (the 13 min 31 s of the narrowest measurement, the CI gate's 8 min 7 s, D-449 and the testing guidelines' "Where the expected value comes from", the 100-seed reading of exactly 10)? Is there a form
  cheaper than a design that it missed (the remarks name "a test or a check of the instrument")? (b) does the new sentence of the skill state what the run measured, equal in both copies? (c) is the comment of `forestClearcut2` true against `executor-4-report.md`? (d) does the new passage of the style guide say what the game does
  (check the code: the catalog's view „Postęp”), and is the claim that no decision requires open maps first true (read D-466, D-325, D-149, D-331 and search the log for others about that view)? Did the correction change anything outside the four items?
- Only a new Critical or Important finding fails this review; a Minor finding that remains goes to the request's list.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason.
