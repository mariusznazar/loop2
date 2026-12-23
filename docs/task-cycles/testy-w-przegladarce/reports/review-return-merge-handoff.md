# Handoff: review of the return step and of the merge of main

Method: `.the-way/task-cycle/review/SKILL.md`. You made none of this change. Worktree: the task worktree ; the-way pin 49639a42 at `.the-way`.

1. The return step: range 5c158a3c..92ea2717a831589dca1e19ad42b17a684cf18897, against the frozen task (.runs/task-cycles/testy-w-przegladarce/task.md) and the entries it corrects (D-405, D-690, D-396); report .runs/task-cycles/testy-w-przegladarce/reports/return-report.md.
2. The merge of origin/main: merge commit a1b81330e1c6e2eeea4f7b5f459b63673ab5f580 (parents 92ea2717 and 5bf25c18; PR 238 combat turns, PR 239 server). Ask whether the two sides still hold together: files changed on both sides are .agents and .claude skills/loop2-play/SKILL.md, foundations/decisions.md (main brought D-223 changes, D-660, D-661), foundations/environment_facts.md, guidelines/testing.md. Do the browser tests and the screen measure still fit what main changed (screens, server routes, the save)? Run the affected checks, the browser step included: `node --test --test-concurrency=1 tests/browser/*.test.mjs` after `npm run build` (npm ci first where main changed the dependencies).

- Trust boundary: yes (package-lock.json; main may bring server changes).
- Memory is short: one browser at a time, with at least 6 GB free, closed at once; at most 3 test processes; no full npm test; never close processes you did not start.
- Directory for working copies: .runs/review-merge/ (.runs/repeat/ is the orchestrator's). Do not edit tracked files of the worktree.
- Report: .runs/task-cycles/testy-w-przegladarce/reports/review-merge-report.md (required file, input of remarks_check.py). One report, one verdict line for head a1b81330e1c6e2eeea4f7b5f459b63673ab5f580.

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
