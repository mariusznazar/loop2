# Handoff — review of the spec

You are dispatched by the task cycle of the-way; you did not write the spec.

- Worktree (read only for tracked files): . — base fe5dce56, HEAD 79135d51 (this task's split into parts). Commits up to the base belong to task 2.
- Method: .the-way/task-cycle/spec/SKILL.md (write-spec), your variant: the review of a spec.
- Frozen task: .runs/task-cycles/ruch-osobno-od-rysunku/task.md — read whole.
- Spec: .runs/task-cycles/ruch-osobno-od-rysunku/spec.md
- Also: reports/parts-report.md and reports/spec-report.md in the record directory. Do not read cycle.md or other files there.
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/spec-review-report.md
- Your directory for working copies: .runs/spec-reviewer/
- Foundation (foundations/decisions.md), each whole: D-18, D-87, D-271, D-316, D-317, D-318, D-319, D-322, D-349, D-364, D-415, D-539, D-540, D-550, D-552, D-600; the invariants the spec names; foundations/part_map.md for the parts touched.
- Guidelines: guidelines/coding.md, coding-content-data.md, coding-browser-module.md, testing.md, styleguide-browser-view.md, src/browser/AGENTS.md.
- Context: new decisions are numbered D-710..D-719; the game must not differ by one pixel; task 4 runs beside and draws its mage by figure-parts.ts (its spec, read only: .runs/worktrees/wlasny-mag-i-wilk/.runs/task-cycles/wlasny-mag-i-wilk/spec.md). Memory is scarce: no browser; if you run tests, at most 3 processes at once.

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
