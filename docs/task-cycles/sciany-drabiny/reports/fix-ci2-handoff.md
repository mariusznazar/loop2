# Handoff — fix of the second red CI run (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, head d639a32c93e7ba0810f89f59900f03ff7dcd0b73. The process root is `.the-way` of this worktree.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "the fix of a review's findings", and `fix.md`; read both whole.
- Findings file: `reports/ci-findings-2.md` (in `.runs/task-cycles/sciany-drabiny/`). Fix it by running Prettier with the flags of the test on the two files it names (`node node_modules/prettier/bin/prettier.cjs --no-config --no-editorconfig --ignore-path .gitignore --write tests/sim/actions.test.mjs tests/view/rule-editor.test.mjs`), reading the diff to see that it changes only the formatting, and then running the quality test `npm test -- tests/quality/test_quality_invariants.py` (one file, not the full gate), the two files' own tests (`npm test -- tests/sim/actions.test.mjs`, `npm test -- tests/view/rule-editor.test.mjs`), and `npm run typecheck`. Name in your report which earlier commit left each of the two files unformatted (`git log` of each file) and why that commit's own check did not show it.
- Commit by path, no push, an English message in the style of the log. No run of the full gate. Put no file into the session's scratch directory or the system's temporary directory. Your directory for working copies: `.runs/fix-ci2/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/fix-ci2-report.md`; the report file is the input of the cycle's scripts, so write it as a file; it holds the finding as fixed with the check that shows it, your checks with command and exit code, **Own-work check**, **Other places that state what changed**, **Defects left uncorrected**, **Unread material**, **Searches not found or unclear**, working copies. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Working copies (copied word for word)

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
