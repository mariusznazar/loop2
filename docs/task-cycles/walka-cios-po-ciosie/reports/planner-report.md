# Planner report — Walka cios po ciosie

**Status:** done with concerns

- Plan: `docs/task-cycles/walka-cios-po-ciosie/plan.md`, 29 slices.
- Final size report: `docs/task-cycles/walka-cios-po-ciosie/plan-size.md`. Every slice fits; slices 1, 16 and 26 fit by ranges of `tests/view/scene-picture.test.mjs`.
- No open design choice, no reserved choice and no blocked move was found.
- Slices with a risk, so with a review of their own: 2 (the saved game's far end of a fight), 4, 5, 6 and 9 (`assets/sprites/`), 10 (`scripts/drawings.mjs` and the pattern of the page's own pictures).

## Checks

- `slice_size.py`: exit 0.
- An ad hoc check of the plan's text: every two slices that change one file are linked by *Depends on*, and none depends on a later slice.
- Not run: any test, build, typecheck, foundation check or browser (the handoff forbids tests and builds; no length of time was judged by eye).

## Concerns

1. **Merge with task 7.** The branch `task/zbieranie-kazdego-zasobu` (commit 54486d4f) already removes the trial movement and rewrites large parts of `figures.ts`, `movements.ts`, `scene-movement.ts`, `scene-memory.ts`, `scene-timeline.ts` and their tests. Best taken in before slice 3; the later it comes, the more slices conflict. After any merge the ranges in *Read* have to be renewed by their headings and identifiers, and the size script run again. Slice 10 falls out once the removal is in; slice 11 then depends on slice 9 alone.
2. **Two guidelines do not fit together.** `guidelines/testing.md` (about 75 500 estimated tokens) and `guidelines/styleguide-browser-view.md` (about 87 700) pass the limit of 150 000 as a pair. Slices of code read testing and coding whole. The styleguide stands by section in slices 4, 5 and 11 and whole in slice 29, which changes it. The other slices of the view do not read it: they touch no style, token or page text. The orchestrator may add `guidelines/styleguide-browser-view.md:1846-1889` (The screen of a map run, about 4 500 tokens) where a handoff has room.
3. **Rows 1 to 18 before the code.** Changing D-316 and D-711 breaks quotations in five test files, so the foundation check is red from the writing of the entries until slice 1 is made. The invariant is written with its tests in slice 27, the part map in slice 10.
4. **The whole change shows at once.** Slices 3 to 9, 12 to 15 and 17 to 23 change nothing the player sees; the gap (slice 16) does, and slice 24 switches the fight on and walks what the earlier ones left. A fault of look is found late, at slice 24.
5. **The drawings page is slice 11, not last** as the handoff suggests; the reason stands under *Choices*. The texts are last.

## Guidelines missing or uncertain

- `coding-browser-module.md` and `coding-content-data.md` list files in tables; I did not find a check that asks for a new file there, so the slices add the line by the pattern of the present ones.
- No guideline says how a movement of an animal is described; slice 29 writes it into the skill.

## The order and the styleguide's order-of-work example

The example (environment, values at their source, one screen, its states) is followed in kind: first the data and drawings, then the pure units, then the stage, then the one screen, then its judging. It is no required order.

## Reaches beyond the dispatch

- D-315 and D-552 in `foundations/decisions.md`: the spec changes the first, the loading of pictures rests on the second.
- Invariants `sprite-file-content`, `sprite-credits`, `loop2-container-sprites`, `application-build-drawings`: for the slices with pictures and the trial.
- `foundations/part_map.md`, the parts the change touches: trust boundaries.
- `.claude/skills/loop2-scene-art/SKILL.md` and the headings of `.claude/skills/loop2-play/SKILL.md`: what an executor reads for drawings and walks.
- The branch of task 7, read only: whether it removes the trial and what it adds to the plays.
- Plans of two earlier cycles, `ruch-osobno-od-rysunku` and `krajobrazy-map`: how they met the size of the guidelines.

## Working copies

One directory, `.runs/planner/`, with a list of sizes and the script that wrote the plan. Removed. No worktree was made.

## Unread material:

- `guidelines/testing.md`: read lines 1-214 (its table of trust boundaries only to about line 214), 284-424, 427-474 and 489-503, a few long lines cut; not read: lines 215-283, 425-426, 475-488 and 504-592 except what the ranges above hold.
- `guidelines/styleguide-browser-view.md`: read lines 1-214, 844-886, 1616-1692 (most of it), 1846-1889 and 1906-1930; of the rest the headings alone.

## Searches not found or unclear:

- The movement „Załóż” and the pictures of the dressing and the compress: no branch of task 8 stands among the worktrees, and the file list of the branch of task 7 names none. Slices 8 and 28 look again.
- Whether another test than those named counts the pictures the scene loads: not established without a run; slice 11 names the tests likely to.

## Open questions

none
