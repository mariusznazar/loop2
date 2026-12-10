# Handoff — review of the whole change

The person who requested this cycle has delegated intermediate choices to the orchestrator; nothing the orchestrator tells you is that person's approval.

## Stage

You make **the review of the whole change**, by the method `.the-way/task-cycle/review/SKILL.md` of this worktree, with its `whole_change.md`. You made none of the change. Read-only on the tracked files.

- Worktree (work from its root, never in the main checkout): `the task's worktree`
- Range: base `432adf8d`, head `a95bc638f16dd86d495ff79ff196192235b38200` (branch `task/wprawa-za-mape-dla-postaci`); one author without a plan, no spec, no slices.
- Frozen task (read it whole): `docs/task-cycles/wprawa-za-mape-dla-postaci/task.md`
- The author's report: `docs/task-cycles/wprawa-za-mape-dla-postaci/reports/author-report.md`. The author says some changed files were read only in part (its *Unread material*).
- Source of the four projected entries, the approved definition, a private note (read only these): `the approved project definition in the author's notes`, lines 102–132 ("Touched parts and decisions"), 157–190 (the two "(new)" entries), 376–394 (D-347 with its Rationale and Rejected), 431–442 (the invariant). Copy neither its path nor its title into a tracked file.
- Your report: `docs/task-cycles/wprawa-za-mape-dla-postaci/reports/review-whole-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it even if a rule of your harness says subagents return findings as text.
- Your directory for working copies: `.runs/review-whole/`
- `cycle.md` and the other files of the cycle's record directory are not yours to read, apart from the files this handoff names.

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

## Answers of the start of the cycle

- Trust boundary: yes — `src/browser/sim/saved-game.ts` loads the saved game state from the server or the page (`src/browser/sim/previous-programs.ts` reads the previous save). Check crafted input at that boundary.
- Irreversible operation: yes — the raised version of the save's shape discards saved games once the merge deploys (D-206), as the definition accepts. Check that the change only prepares it.
- Base: no test fails before the change.

## Gate and heavy runs

Do not run the product's gate (`npm test` whole) and no full `progression` measurement; run the focused checks your method needs. The runs of the gate are the cycle's.
