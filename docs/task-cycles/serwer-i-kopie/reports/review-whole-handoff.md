# Handoff — review of the whole change

You act on the delegation of the person who asked for this task cycle. You did not make this change. You are read-only towards tracked files.

- **Worktree:** `the task's worktree`, branch `task/serwer-i-kopie`.
- **Range:** `80866e7caeca983353a15b8686414ff88d9f0a3f..bd4caae3` (four commits). Read the full diff.
- **Method:** `.the-way/task-cycle/review/SKILL.md`, read whole.
- **Frozen task:** `.runs/task-cycles/serwer-i-kopie/task.md`, read whole. No spec, no plan, no slices.
- **Author's report:** `.runs/task-cycles/serwer-i-kopie/reports/author-report.md`. The other files of the record directory are not yours to read, save this handoff.
- **Your directory for working copies:** `.runs/review-whole/`.
- **Your report:** `.runs/task-cycles/serwer-i-kopie/reports/review-whole-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- You select the foundation entries and guidelines yourself, by the parts the change touches.

## Answers of step 4

- Trust boundary: **yes** — network, `src/server/**`: the new limit on requests for account messages, the cache headers of the served files, the split of the database access. Check crafted input at that boundary (a way around the limit, a difference of the answer that tells whether an account exists, a response under `/api/` or the main page that a browser would now keep).
- Irreversible operation: none.

## What the author left unread

The author read `guidelines/styleguide-browser-view.md` only by search, did not read the glossary, and of the environment-facts skill read only its `SKILL.md`. The change adds a sentence above the game and edits two environment facts, so judge those against their sources.

## Facts and limits of this run

- New decisions of this task take numbers D-660 to D-679.
- Day advisor, 2026-12-23: the people who play loop2 are Mariusz and one person besides him. The owner-panel risk is accepted by the day advisor, not confirmed by Mariusz.
- Production server: change nothing and run nothing on it. The reading of the public address after the deployment is left to the advisor.
- Do not run the whole gate (`npm test`); CI is the gate. Focused Node tests are allowed, one run at a time, with `--test-concurrency=3` at most. Before a test set or a browser check free memory; below 6 GB wait in the background, checking every minute. A background command killed for lack of memory is not a test failure. One browser at a time, closed at once. Long runs go through `run_in_background`.
- Questions go back to the orchestrator; message no other session.

## Working copies (word for word from the cycle)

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
