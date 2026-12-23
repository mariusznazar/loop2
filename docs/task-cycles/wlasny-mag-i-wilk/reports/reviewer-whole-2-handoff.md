# Handoff — reviewer of the whole change, second phase (review-change)

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer as that person's approval.

- Worktree: , branch task/wlasny-mag-i-wilk. Change no file of the repository.
- Method: `.the-way/task-cycle/review/SKILL.md`.
- Range: this task's own commits after 8bc47261 up to d8277093: 2b5ba7a0, e1ea397b, edabba82, 5761feb9, a41535c3, and the two merge commits' conflict resolutions (54311939 had none; d8277093 resolved four files: both copies of the skill loop2-scene-art, foundations/part_map.md, guidelines/testing.md). The commits the merges bring from the drawings page branch and from main are not this task's change and are not reviewed; say whether the two sides still hold together.
- Frozen task: `docs/task-cycles/wlasny-mag-i-wilk/task.md` (read whole). Spec: `spec.md`; plan of this phase: `plan-2.md` beside it.
- The human chose mage 2 and wolf 3, both as seen: no correction of a drawing was asked. The first phase (the variants) passed its own review of the whole change and is not reviewed again.
- Report: `docs/task-cycles/wlasny-mag-i-wilk/reports/reviewer-whole-2-report.md`. The report file is the input of the cycle's scripts; writing it is required.
- Your directory for working copies: `.runs/review-whole-2/`.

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

`cycle.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read unless this handoff names them.

## Slices

| Slice of plan-2 | Commit | Review of its own | Report to read |
|---|---|---|---|
| 1 style guide and skill | 2b5ba7a0 | no: judge it | reports/executor-9-report.md |
| 2 foundation entries | e1ea397b | no: judge it | reports/executor-10-report.md |
| 3 mage in the game | edabba82 | yes, PASS, two Minor | reports/reviewer-11-report.md |
| 4 wolf in the game | 5761feb9 | yes, PASS, two Minor | reports/reviewer-12-report.md |
| 5 view numbers and credits | a41535c3 | no: judge it | reports/executor-13-report.md |

A Minor finding of a slice review is fixed before the request only where your report lists it.

## Answers of the start of the cycle

- Trust boundary: yes — `assets/sprites/**`, `assets/sprite-variants/**` (files from outside). Irreversible operation: no.
- Run no full test gate and no browser; one Node test run at a time, at most 3 processes. The orchestrator ran on d8277093: 651 Node tests of the sprite, drawing and view files pass, typecheck and foundation_check 0 errors, `npm run drawings -- --build-only` exit 0, the two tests of the skill loop2-scene-art OK.
- Say in your report whether an acceptance criterion of the task is left unmet, and judge the known overlap of the lying dead mage's hat with the standing wolf's muzzle.
