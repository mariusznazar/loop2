# Handoff — the second trial of the Playwright MCP way (correction 1, remark 2)

You are a session of your own, started in the worktree of a task cycle (D-420). The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator tells you is that person's approval.

A first trial (`reports/mcp-trial-report.md` of the record directory, yours to read) found faults F1-F3, and the skill `.claude/skills/loop2-play/SKILL.md` has since been corrected (head `fb67bd75`). **Run only the corrected steps**, as the skill now writes them, on a real start of the game: the chronicle saved through `browser_evaluate` to `.runs/checks/<name>-chronicle.json` and made into lines with the skill's command; the reload call with the mark before it; the deletion of `.playwright-mcp/console-*.log` after the last save with the browser closed, and that no file comes back. A game with a map run going and a chronicle entry gives the chronicle something to hold.

- Change no tracked file and commit nothing; start no further agent or session; no `npm test`, nothing against the test server. End the game with `npm run local:stop`. Remove the `.playwright-mcp/` your session made.
- Your report: `docs/task-cycles/wprawa-za-mape-dla-postaci/reports/mcp-trial-2-report.md`: a status line (`done`, `done with concerns` or `blocked`), each step with the call, what it returned and a verdict, the model you are, **Unread material** and **Searches not found or unclear** (`none` where nothing). No token, player address or absolute path in it. It is the input of the cycle's scripts.
- Your directory for working copies: `.runs/mcp-trial/`. `cycle.md` is not yours to read.

## Working copies (word for word)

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

## When you end

Send one line to the orchestrator's terminal with `hc send t244 "mcp-trial-2: <status>, report written"`, then stop.
