# Handoff: review of the whole change "przeciwnicy krain"

The person who requested this cycle delegated it; no human answers during the work.

- Worktree: the task's worktree (run every command from its root). Read-only: you change no tracked file.
- Method: .the-way/task-cycle/review/SKILL.md — read it whole. No skill tool; skills named by name are files.
- Range to review: 4cd1e2ac5..fefebd3df (branch task/przeciwnicy-krain). No spec, no plan, one author, no slice reviews.
- Frozen task (read whole, Polish): .runs/task-cycles/przeciwnicy-krain/task.md
- Author's report: .runs/task-cycles/przeciwnicy-krain/reports/author-report.md . Other files of the record are not yours to read, except reports/author-decisions-index.md if useful.
- You select your own foundation and guidelines by the parts of the change.
- The author did not read elements/decisions/skill/projected.md: check the projected sentences of D-1161 and D-1162 (quoted in the task, "Decisions in play") against what the log now says, and against the definition text the task quotes.
- Trust boundary: YES — the saved game document (saved-game.ts and the carried readers). Check crafted input there. Irreversible operation: no.
- Save version 55 is set by the requester; 53 and 54 belong to branches not yet on main; origin/main moved (PRs 337, 338) and is merged later, by another step — do not review that.
- Checks: CI run 53132210715 ran the product's whole gate on fefebd3df and passed (the orchestrator's final gate is the CI run on the request). Rules of this computer, binding: never run the whole suite, nor the whole of tests/sim or tests/view, nor the full gate locally — name each such check as held back (CI ran it); run only the test files that concern a finding; at least 5 GB memory and disk free before a test or build; 2 processes; bigger batches, tests/quality and npm ci in the background through python .runs/heavy/heavy.py of the main checkout -- <command>; wait with a loop that checks for the end, no fixed sleep; breaking code as a probe only with the test meant to catch it; no browser.
- Your directory for working copies: .runs/review-whole/ . Your report: .runs/task-cycles/przeciwnicy-krain/reports/review-whole-report.md (write it as a file; it is input of the cycle's script task-cycle/remarks_check.py).

## Working copies (binding, word for word)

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
