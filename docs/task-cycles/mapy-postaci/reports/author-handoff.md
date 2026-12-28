# Handoff — the one author

The person who requested this cycle delegated intermediate choices to the orchestrator; answers you get are not that person's approval.

- **Worktree:** `.` (branch `task/mapy-postaci`, base `ed1ecbd5a871cae6af2008ef4e6f3a9137d4b830`). Work only there, from its root. Never `cd` to the main checkout; never use bare `git stash`.
- **Method:** `.the-way/task-cycle/change/SKILL.md`, your variant: "the whole change as the one author". Foundation step: `.the-way/task-cycle/skill/foundation_step.md`.
- **Frozen task (read whole):** `.runs/task-cycles/mapy-postaci/task.md`. No spec, no plan.
- **Start answers:** no trust boundary is touched; no operation that cannot be undone.
- **Your directory for working copies:** `.runs/author/`
- **Report path:** `.runs/task-cycles/mapy-postaci/reports/author-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it; if the write is refused, return the report whole as your answer.
- `cycle.md` and the other files of the record directory are not yours to read beyond those named here.

Working copies (copied word for word from the cycle's rules):

> An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
> clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
> directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
> in the system's temporary directory, in the scratch directory of a session or in the main checkout
> of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
> populated, and the dependencies those checks need installed as the product's own rules give,
> before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
> itself under its session's directory is moved into the agent's directory and the original removed,
> except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
> says, to the place the product's foundation settles for screenshots, and into the agent's directory
> only where no such place is settled. The files that a product's own tools and tests make by
> themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
> each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
> `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
> command of a probe that shows a finding among them, and states in
> the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
> all the same and names in the report the remainder, with its full path and the reason it stayed. It
> removes a copy, as any directory, by its path written out in full in the command, never through a
> shell variable: an empty variable turns the removal on the directory the shell stands in.

## What to read

- Decisions of the task's *Decisions in play* (in `foundations/decisions.md`): change D-134, D-331, D-325, D-329, D-330, D-280, D-272; hold D-499, D-39, D-40, D-44, D-42, D-489, D-327, D-54, D-149, D-396. Row 1 of *Settlements to record* goes to a decision: write it through the element's skill, with the next free number of this branch's log (the orchestrator renumbers before the request if `main` took it). Add others your search of the foundation finds.
- Invariants (`foundations/invariants.md`): browser-view-framework, browser-view-token-values, browser-view-focus-outline, design-token-contrast, design-token-sources, cross-part-imports, page-address-fragment, function-and-file-size, eslint-source-rules, prettier-source-format, tracked-file-private-paths, tracked-file-private-names.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/styleguide-browser-view.md` (its example of the order of work is an example), `guidelines/testing.md`; `src/browser/AGENTS.md`.
- Code named in the task's *Context*.

Note: the task's *Context* says another task (`kucharz`) may run in parallel; do not look into or depend on other branches.

## Machine limits (from the human; three sessions share this computer — they override anything else)

- Before every run of tests or a build, check that at least 5 GB of memory is free.
- Tests always run in **2 processes** (for example `node --test --test-concurrency=2 …`). Do **not** use `heavy.py --free 10` and never 6 processes.
- `tests/quality`, `npm ci` and every larger batch of tests run in the background through the shared queue: `python the shared queue script heavy.py in the main checkout's .runs/ -- <command>`.
- Wait for a result with a loop that checks for it, not with a fixed sleep.
- Do **not** run the full gate (`npm test`) locally; CI on the request does that.
- At most one browser at a time, only with at least 6 GB free, headless (no window). To run the game: `.claude/skills/loop2-play/SKILL.md`.
