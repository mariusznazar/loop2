# Report of the planner — Walka z zapowiedzią ruchu przeciwnika

Status: done with concerns

- Plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md`, 33 slices, 30 foundation entries (D-1240 to D-1243 new, 25 changed, D-771 withdrawn).
- Final size report: `.runs/task-cycles/walka-z-zapowiedzia/plan-size.md`; each of the 33 slices fits, some by ranges of one file.
- Order of the change against the styleguide's example of an order of work (environment and library, values in the source, one screen, its states): the environment and the values exist already, so the order starts in the simulation and its data, then the drawings, the chronicle, the scene and its clock, and last the condition in the editor. No new screen is made.

## What the orchestrator does between slices

- After Slice 8 it orders two quick measurements on GitHub, the branch and main at the base, with the flags the slice gives, and hands both results to Slice 9. Slice 9 may need another one after its corrections.
- From Slice 1 on the check of the foundation reports quotes, and from Slice 3 on tests fail, each with a named owner. A whole run of the tests in CI is green only after Slice 33.
- When version 45 comes to main, Slices 18 and 20 say what changes.

## Checks

- Passed: `.the-way` stands on its pinned commit; the check of the foundation on the unchanged worktree, 0 errors; the size check; my own script over the plan (each test a slice leaves failing has an owner, no slice between holds it in its checks, two slices that change one file depend on each other, each named test exists or is made).
- Two trials in a working copy, to find what the change breaks, both with exit 1 as expected: the new rules and numbers alone broke 53 test files of 236; with the condition, without the action and the branches, 95 test files in the two together. All are owned in the plan, but `tests/sim/content-identifiers.test.mjs`, which failed only by the form of the trial.
- Unchecked: the new record of a fight in the strict reader, the carrying to 46, the scene and the clock were not tried in code; the start numbers were not measured. The tests that these break, `tests/view/scene-timeline-view.test.mjs` and `tests/view/scene-fight-end.test.mjs` among them, are named from reading, so an executor may find one more.

## Concerns

- Numbers of the creatures may change in Slice 9, so the slices that rewrite tests start after it.
- `AGENTS.md` asks for no measurement before the merge of such a change; the plan follows To do 17, which asks for one, and says so in Choices.
- Three decisions beyond the task's list change: D-21 (the clock of a map run), D-327 and D-441 (the blow of a creature with several moves).

## Open questions

None that stops the work.

## Guidelines found missing or uncertain

None missing. `reserved_icons.md` of the skill of the drawings calls the three signs reserved; it is corrected in Slice 33.

## Reaches beyond the dispatch

None in tracked files. Dependencies were installed in the working copy with `npm ci`, to run its tests.

## Working copies

- `.runs/planner/proto`, a worktree of the base with the trial changes: removed with `git worktree remove --force`, then `git worktree prune`.
- The scripts and the output of the trials directly under `.runs/planner/`: removed before the return.

**Unread material:** none
**Searches not found or unclear:** none
