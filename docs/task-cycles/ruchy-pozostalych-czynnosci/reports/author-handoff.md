# Handoff: the one author of the change „ruchy pozostałych czynności”

The person who requested this cycle delegated intermediate choices to the orchestrator. Never present a choice as that person's approval.

## Where and how

- Worktree (your only place to write): `the task's worktree`, branch `task/ruchy-pozostalych-czynnosci`, base `b6d9a9f5`. Every other worktree of this repository: read only.
- Method: `.the-way/task-cycle/change/SKILL.md`; your variant is "the whole change as the one author". The foundation step: `.the-way/task-cycle/skill/foundation_step.md`.
- Frozen task, read it whole: `.runs/task-cycles/ruchy-pozostalych-czynnosci/task.md` (Polish). Spec, plan: none.
- Your report: `.runs/task-cycles/ruchy-pozostalych-czynnosci/reports/author-report.md`. It is the input of the cycle's script `task-cycle/remarks_check.py`, so write the file.
- Your directory for working copies: `.runs/author/`.
- `cycle.md` and other files of the record directory are not yours to read.

## Working copies (word for word)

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

## What to read

- Foundation entries of `foundations/decisions.md`: D-18, D-271, D-316, D-317, D-318, D-319, D-349, D-364, D-373, D-415, D-418, D-419, D-540, D-552, D-600, D-640, D-710, D-711, D-720. D-445 for its doubt about walking in place.
- Invariants of `foundations/invariants.md`: scene-picture-coverage, sprite-file-content, sprite-credits, icon-credits, content-identifiers, cross-part-imports, function-and-file-size, application-build-drawings, tracked-file-private-paths, tracked-file-private-names, loop2-container-sprites.
- Parts: `browser-view`, `simulation` in `foundations/part_map.md`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `src/browser/AGENTS.md`. `guidelines/coding-node-script.md` or `coding-python-script.md` only if you write such a script.
- Skills: `.claude/skills/loop2-scene-art/SKILL.md`, `.claude/skills/loop2-play/SKILL.md`.

## Facts found at the start

- Task 7 (PR 252) is on `main`: `movements-gathering.ts`, facing through `mageFaces` of a place and `turnsToProp` of a play (`scene-gathering.ts` `propSide`, `scene-timeline.ts` `characterThing`, `scene-memory.ts` `facingAfter`). Extend that shape.
- Decision numbers for new entries of this cycle: D-870 to D-889 only.
- Two other cycles run now: the landscapes of the maps and the fight shown blow by blow; the latter changes the same files of the scene. Keep the new movements in `src/browser/sim/data/movements-doings.ts` as the task says, and keep edits of shared files small.
- Tests failing before the change: none.

## Deliverables beyond the code

1. A recording that shows every movement in motion (on both characters; GIF or animated PNG the request can show as an image), and the walking in place at the right edge with the task's question about it. It lies where D-418 and D-419 give screenshots; put in your report the Markdown that embeds each file.
2. For a blind look by another agent, which the orchestrator dispatches: for each of the 21 actions, consecutive frames in motion at the phone size, with no caption and no name of the action in the picture or the file name (neutral labels in shuffled order), in `.runs/author-frames/`, which you do NOT remove; the key from label to action goes into your report only, never into that directory.
3. Your judgment about walking in place at the right edge (acceptance criterion 3), followed as the task gives.

## The computer — binding, from the human

- Memory is nearly full. Before every test run and build check that at least 5 GB is free.
- Tests in at most 2 processes at a time (for `node --test`, `--test-concurrency=2`).
- `npm ci`, `tests/quality` and larger sets of tests always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>` (run it from your worktree).
- Never run the full gate (`npm test`) here; CI on the request is enough.
- One browser at a time, headless, and only with at least 6 GB free. Stop what you start.

## Questions

You do not ask the human. A question goes to the orchestrator (status `questions`), who may forward it to the day's advisor; go on with the work that does not depend on it and return it with that work done.
