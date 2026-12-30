# Handoff: reviewer of Slice 13 (a slice with a risk at a trust boundary)

Method: read .the-way/task-cycle/review/SKILL.md whole and follow it. You made none of this change and you write no code.
- Range to review: 151967872..d412e4412 (Slice 13 of the plan).
- Trust boundary: the reader of the saved game (src/browser/sim/saved-game.ts) and the program check: check crafted documents (functions, uses, composed negative numbers, counters, sizes, prototype keys) and, no less, that every state the game itself can save still loads (D-386). The executor departed from the plan there: for the action under way, the turn of a fight and the starts of rules the reader checks only the form of a composed number, because the game saves such numbers after the acting rule is deleted. Judge that.
- The executor's report: .runs/task-cycles/funkcje-w-programach/reports/executor-13-report.md
- The executor's selection (entries, answers, the slice's section): .runs/task-cycles/funkcje-w-programach/reports/executor-13-handoff.md — read it as your selection; its instructions to write code and to walk are not yours.
- Known and left to Slice 14: saved-game-pieces, saved-game-spells, carried-fields, carried-fields-versions, carried-versions, carried-save and the carried sweeps fail until the carrying from version 43 stands. To Slice 15: screen-layout.
- Report path: .runs/task-cycles/funkcje-w-programach/reports/review-slice-13-report.md (write the file; if refused, return it whole). Your directory for working copies: .runs/review-slice-13/
- Worktree (work from its root): the worktree
- Branch: task/funkcje-w-programach
- Frozen task: .runs/task-cycles/funkcje-w-programach/task.md ; plan: .runs/task-cycles/funkcje-w-programach/plan.md (read only the passages this handoff names)
- Spec: none. Base of the task: c5b4d6638777df004ae5c0d52f55e12e76a8ab91
- Answers of step 4: trust boundary yes (saved-game reader, carried-*.ts, program-check.ts, assets/icons, screen-address.ts); irreversible operation no.
- Other files of the record directory (cycle.md, other agents' handoffs and reports) are not yours to read unless named here.
- The person who requested the cycle delegated intermediate choices to the orchestrator. Questions come back to me; ask the human nothing.
- New decisions of this task are numbered D-1140 to D-1159, as the plan's table gives.
- Another cycle merges into main first and raises the saved game's version; do not fetch, merge or push, and change no saved-game shape unless your slice says so.
- Machine limits: never run a whole tests/sim or tests/view directory or the full gate; run only the files your Checks name. Before tests or a build at least 5 GB of memory free, tests in 2 processes; npm ci, builds, tests/quality and larger test batches run in the background through: python .runs/heavy/heavy.py -- <command> ; wait for a result in a loop, not with a fixed sleep. Break code as a probe only together with the test that must catch it. A browser: one at a time, only with at least 6 GB free, headless. Dependencies are installed (npm ci done).
- Do not commit with git add -A or -a: add by path; commit messages in English in the repository's form, ending with the line "Co-Authored-By: Claude <noreply@anthropic.com>".

## Working copies (copied word for word from the cycle's skill)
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

