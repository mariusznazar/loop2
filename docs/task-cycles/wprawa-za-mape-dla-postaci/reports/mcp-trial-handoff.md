# Handoff — the trial of the Playwright MCP way (correction 1, remark 2)

You are a session of your own, started in the worktree of a task cycle, as D-420 asks of any use of Playwright MCP. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator tells you is that person's approval.

## The remark that binds, word for word

"2. The way through the second browser tool in the new instruction for saving the console — try it in this request. The second tool is used exactly when something already went wrong, so an untried step there fails at the worst moment; the trial is a short session."

## What you do

Try, in a real run of the game, every step the skill `.claude/skills/loop2-play/SKILL.md` gives for **Playwright MCP** that bears on saving the console and the chronicle: the section "Where the CLI fails: Playwright MCP" as far as it opens the game, and the section "Save the console and the chronicle" with the deletion of `.playwright-mcp/console-*.log` in "End the check". Use the Playwright MCP tools, not Playwright CLI, for the browser. Make the calls exactly as the skill writes them, and check what each returns against what the skill says it returns: `browser_console_messages` with `level` `debug` and `all` true; the mark written through `browser_evaluate` before a reload; where the console files of this way really lie and the copy command on them, with and without a file; the chronicle through `browser_evaluate`; that the saved files under `.runs/checks/` hold the lines from before and after a reload, a `debug` line included; the deletion after the save. A game with a map run going gives the chronicle something to hold.

- Worktree (your current directory): the root of this checkout, branch `task/wprawa-za-mape-dla-postaci`, head `336fbc25`. `npm ci` has run.
- **Change no tracked file and commit nothing.** Where a step of the skill is wrong or does not work, report it with the exact text you would put in its place and the evidence; the author of the change writes the fix.
- Start no further agent or session. Do not run `npm test`, no deploy, nothing against the test server. End the game with `npm run local:stop` and close the browser.
- Your report: `docs/task-cycles/wprawa-za-mape-dla-postaci/reports/mcp-trial-report.md`. This file is the input of the cycle's scripts: give a status line (`done`, `done with concerns` or `blocked`), each step with the call, what it returned and a verdict, the findings, the commands you ran with their exit codes, the model you are, **Unread material** and **Searches not found or unclear** (`none` where nothing). Put no token, address of a player or absolute path in it.
- Your directory for working copies: `.runs/mcp-trial/`.
- `cycle.md` and the other files of the record's directory are not yours to read.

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

Send one line to the orchestrator's terminal with `hc send t244 "mcp-trial: <status>, report written"`, then stop.
