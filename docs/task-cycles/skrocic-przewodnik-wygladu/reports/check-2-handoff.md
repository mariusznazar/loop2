# Handoff — checker of part 2 of the removed sentences

You check removals in a task cycle of the-way. You wrote none of them. Your questions go to the orchestrator, never to a human. Read-only: you change no tracked file and commit nothing.

- Worktree (work from its root): the task's worktree
- Your part: `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/check-2-handoff-list.md`. Each numbered entry is a sentence removed from `guidelines/styleguide-browser-view.md` (its text at the base: `git show 238c6ce5:guidelines/styleguide-browser-view.md`) and the place said to hold it now.
- The human's remark that asks for this check is `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/correction-1-remarks.md`, point 1 (in Polish). It binds.
- The criterion (task document `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md`, item 4 of *To do*, lines 34-39; read them): a sentence may be gone only when its content stands in a binding sentence of a decision (the paragraphs before the entry's first field, never *Verification*, *Rationale* or *Rejected*), in an invariant's sentence, in another rule of the styleguide as it stands now, or in an assertion of a test of `npm test` that fails when someone breaks it; that place covers at least the same cases. For the mere reason that a state does not apply to a control, the kitchen-sink page is enough (D-45). A sentence that only lists the state of the code may go, unless a change of the code against it would be a fault. Code, a stylesheet and a comment are no place.

For every entry of your part, not a sample: open the named place (the decision's binding text, the body of the test case, the rule of the styleguide, the page of samples) and compare the content, requirement by requirement, case by case, and reason by reason. That a decision or a test exists is not enough. An entry marked "state of the code": check that the sentence required nothing. Where the named place does not cover it, look whether another accepted place covers it fully before you count it as lacking. An entry may already be restored in the file (marked, or found there): count it as covered and say so. A part of a sentence that is lacking counts as lacking.

Write a report to `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/check-2-report.md`:
1. First line: `checked <n> of <n of your part>, lacking <m>`.
2. For each lacking entry: its number, what exactly no place holds, the rule of the styleguide it goes back to (by heading), and a proposed Polish wording, as short as keeps every requirement, case and reason. Length is no aim; do not drop a case to be short.
3. For each entry covered by another place than the named one: its number and that place.
4. A list of the numbers covered as named, so that every number of your part stands in the report once.
5. **Unread material:** and **Searches not found or unclear:** (each `none` or the items), and the checks you ran.

No tests need running; if you run one, at least 5 GB of memory free and through `python .runs/heavy/heavy.py -- <command>`. Do not read `cycle.md`, other checkers' parts or reports.

Your directory for working copies: `.runs/check-2/`

## Working copies (word for word from the cycle's rules)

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
