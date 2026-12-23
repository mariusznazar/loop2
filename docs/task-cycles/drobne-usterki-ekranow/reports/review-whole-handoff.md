# Handoff: review of the whole change

The person who requested this cycle has delegated intermediate choices to the orchestrator. Never call an answer that person's approval.

## Stage and boundary

- Worktree (your only working root): `the worktree of the task`, branch `task/drobne-usterki-ekranow`.
- Method: `.the-way/task-cycle/review/SKILL.md`. You made none of the change. You change no tracked file.
- Range: `c7bb6455..4e59e2ff`.
- The frozen task: `.runs/task-cycles/drobne-usterki-ekranow/task.md`. Read it whole. No spec, no plan. One author, no slices.
- The author's report: `.runs/task-cycles/drobne-usterki-ekranow/reports/author-report.md` (its probe files stand beside it).
- You select your own foundation and guidelines, by the parts of the change.
- Report path: `.runs/task-cycles/drobne-usterki-ekranow/reports/review-whole-report.md`. The report file is the input of the cycle's script `task-cycle/remarks_check.py`, which reads it.
- Your directory for working copies: `.runs/review-whole/`.
- `cycle.md` and the other files of the record directory are not yours to read, save this handoff, the task, the author's report and its probe files.

## Answers of the two questions at start

- Trust boundary: yes — `src/server/**`; the change touches `src/server/account-routes.ts` and `src/server/account-policy.ts` (the refusal of a registration). Check crafted input there.
- Irreversible operation: no.

## A gap of the author's reading

The author wrote the foundation entries without reading `.the-way/elements/common/rules.md` and the examples file of the decisions element, and searched the foundation by entry numbers and by text, not through the decision index. Judge the entries with that in view. The author also reworded two sentences the task's settlements give for D-199, to keep the decision under its word limit; compare their meaning with rows 6 and 9 of the task.

## StrykerJS

The change rewrites D-94 (point 12 of the task): the reviewer of the whole change runs StrykerJS on the whole changed functions of the simulation, with the range written as `od-do`. Run it by that wording.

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

## Machine and runs

- Two other cycles work on this computer; do not touch their worktrees or stop processes you did not start.
- Node tests and StrykerJS may run in the background, one run at a time. Do not run the full gate `npm test` and no `progression` measurement of the balance instrument. Run long commands with `run_in_background`.

## Return

The report's first line `PASS <sha>` or `FAIL <sha>`, or `questions`; a one-line check result naming what failed or did not run; the report path. Questions go to the orchestrator, never to a human.
