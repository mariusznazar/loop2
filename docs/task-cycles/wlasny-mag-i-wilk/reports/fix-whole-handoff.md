# Handoff — the fix of the review of the whole change (make-change: the fix of a review's findings)

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer as that person's approval.

- Worktree (work only here, from its root): , branch task/wlasny-mag-i-wilk, head 6aa75d70.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "the fix of a review's findings".
- Findings file: `docs/task-cycles/wlasny-mag-i-wilk/reports/whole-review-findings.md`. Fix all eight findings in it, those headed "may stay" too: each Minor finding of this review within the task is fixed before the request opens. Where you hold one wrong, or cannot repair it without making the drawing worse, answer it with evidence.
- Frozen task: `docs/task-cycles/wlasny-mag-i-wilk/task.md`. Spec: `docs/task-cycles/wlasny-mag-i-wilk/spec.md` (decisions 2, 5, 6 and 7 bind the drawings and the script). Plan: `plan.md` beside them.
- Report: `docs/task-cycles/wlasny-mag-i-wilk/reports/fix-whole-report.md`. The report file is the input of the cycle's scripts; writing it is required.
- Your directory for working copies: `.runs/fix-whole/`.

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

`cycle.md` and the other files of the record directory are not yours to read unless this handoff names them.

## What to read

- `.claude/skills/loop2-scene-art/SKILL.md`; `guidelines/coding.md`, `guidelines/coding-node-script.md`, `guidelines/testing.md`.
- Drawing code, where each drawing came from: `.runs/drawing-code/wolf-3/`, `mage-1/`, `mage-2/`, `mage-3/`. A mage's finished frames come only from `node scripts/mage-sprites.mjs`, never edited by hand; a wolf's frames are the drawing itself. Change the materials or the drawing code so that both stay the source of the committed files.
- The file form of the materials: the head of `scripts/mage-materials.mjs`. The names of parts and drawings: `git show 79135d51:src/browser/sim/data/figure-parts.ts`.
- Reviewer's probes: `reports/reviewer-2-tail-probe.py`, `reports/reviewer-whole-wear-probe.mjs`.

## Limits

- Nobody outside the cycle has seen the drawings yet: a correction changes a drawing in place, under its label (spec decision 4).
- At least 5 rows of each leg stay visible below the starting clothes and below the kaftan in every frame of `idle`.
- Run no full test gate and no browser; Node tests at most 3 processes (--test-concurrency=3), one run at a time; give each check its full command and exit code, run on its own.
- Commit by path, message in English in the form of the repository's commits. Do not push.
