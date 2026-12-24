## Delegation

The person who requested this cycle has delegated intermediate choices to the orchestrator. Questions go to the orchestrator, never to the human. No choice is that person's approval.

Worktree (work from its root): . , branch task/krotszy-pomiar-map, base f25affc445191827fe01390a04cce76c086fc857, the-way pin 41f4444b9a8248a4437b48307309dd4c0c208073.

## Answers of the two questions at start

- Trust boundary: no.
- Irreversible operation: no.

## Files of the record that are not yours

`cycle.md` and the other files of `.runs/task-cycles/krotszy-pomiar-map/` (other agents' handoffs, reports and findings) are not yours to read unless this handoff names them.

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

## This computer (binding, from the human)

- Shared computer. Before any tests or builds check that at least 5 GB of memory is free.
- Map measurements (`npm run balance`) one at a time, and only through the shared queue: `python <main checkout>/.runs/heavy/heavy.py -- <command>`, run in the background.
- Tests at most 2 processes at once (`node --test --test-concurrency=2`). `tests/quality`, `npm ci` and larger batches of tests always in the background through the same queue.
- Never run the full gate (`npm test`) locally; CI on the pull request is the gate.
- A browser only headless, one at a time, with at least 6 GB free.

## The report

Write your full report to the report path named in your handoff; that file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. End it with the sections **Unread material** and **Searches not found or unclear** (`none` where none), each reach beyond your handoff, and the line on your working copies. Return to the orchestrator your status and the report's path, briefly.
