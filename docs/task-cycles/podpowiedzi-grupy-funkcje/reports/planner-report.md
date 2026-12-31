# Report — planner

- Status: done with concerns
- Plan: `.runs/task-cycles/podpowiedzi-grupy-funkcje/plan.md`
- Size report: `.runs/task-cycles/podpowiedzi-grupy-funkcje/plan-size.md`
- Commits: none

## Result

Eight slices, all of risk `none`. Four of them fit by ranges of one file they change (slices 1 to 4). Every two neighbours were tried as one slice and each pair reads more than 150 000 estimated tokens (the smallest, slices 7 and 8, 161 460), so none is joined. The whole guideline files of `browser-view` with those of the tests take about 120 000 of the 150 000 tokens, which is why the view's work is in seven slices.

Order: the phone frame first (slices 1 to 3), the small repairs of PR 309 and PR 315 (slice 4), the move of code because of the rule of size (slice 5), the readings and data with the trees of PR 312 (slice 6), the drawing (slice 7), the hints on the screen (slice 8).

Saved game: my reading shows no change of its shape. The two new hints only add two names that `state.hints.shown` can hold; version 46 stays.

## Concerns

1. After slice 1 alone the last rules of a short page can stand covered, until slice 3 gives the blank room. Nothing is merged in between.
2. The foundation check may name `tests/view/tutorial-window.test.mjs` from the writing of Foundation entries, row 5 until slice 4: two of its lines `decision:` quote the sentence of D-482 that a step moves nothing. Four lines of the same words stand in the tests altogether; two, in `tests/view/tutorial-step.test.mjs`, are slice 1's. The check names nothing if the entry keeps that sentence and adds the exception as a sentence of its own.
3. Slice 4 is where the window's scroll of PR 309 is mended, not slice 1: the task asks for it in the first piece, and the first piece is over the size of one agent. It is in the same change.
4. Slice 2 reads 148 947 of 150 000 tokens and slice 1 148 558, so an addition to their *Read* makes them too large.
5. Not measured by me, only read in the code: whether the trees of „Las — rozstaje” vanish, whether a pace button is under 48 px, and how the amber frame looks under a step. Slices 6, 3 and 4 look first and repair only what they see.

## Order and the styleguide

The example "Plan of a user-interface change" goes environment, values, one screen, its states. This change adds no environment, library or token, so its first steps are empty. The plan goes from the shared control (slices 1 to 3) to the screen (slice 4) and from data (slice 6) to the drawing and the states (slices 7 and 8), with the phone frame first since the task orders it.

## Guidelines missing or uncertain

- None missing. Uncertain: the styleguide's section "Hints of the tutorial" gives as its good example a step under its element, which is no longer true of a later step on the phone; slice 4 corrects it.

## Reaches beyond the dispatch

- Decisions D-18, D-43, D-75, D-425, D-501, D-622, D-1147 and D-1221 in `foundations/decisions.md`: the task or an entry it names rests on them, or the rule of size and the rule for a new browser scenario do.
- `.the-way/task-cycle/slice_size.py`, `.the-way/product-guidelines/reading.md`: why a slice is too large, and whether a guideline may be read in part.
- The plans and size reports of three earlier cycles in git (commits d3524c1ba, 31e5407e6, ab18c3b87), headings and *Read* fields only: how they fit slices of this part under the limit.
- `tests/quality/eslint-size-rules.mjs` was not run; the sizes of functions come from a small counter of mine that leaves out comments and blank lines: `ProgramPanelView` 195, `createTutorialTracker` 196, against the threshold of 200 in D-425.

## Working copies

- `.runs/planner/` held the index of decisions, a list of ranges, the counter of sizes, the script that wrote the plan and the trial of joined slices. Removed.

## Checks run

- `.the-way` stands on the pinned commit `d1746f451396b8a38e49c22eb75156fcd703d8ed`.
- `python -B .the-way/elements/common/foundation_check.py` on the base: 0 errors.
- `python -B .the-way/task-cycle/slice_size.py` on the plan: every slice fits.
- No test of the product was run and no screen was opened.

**Unread material:**

- `.claude/skills/loop2-play/SKILL.md` and `.claude/skills/loop2-scene-art/SKILL.md`: only their headings, by which the ranges in *Read* are named.
- The index of the section "Tutorial" that `decision_index.py` gives: its first 80 lines or so. The decisions the handoff names were read whole from the log.
- `src/browser/sim/data/hints.ts`, lines 330-640: the texts of the hints already there.
- D-501, D-622 and D-1147: found by their ranges, not read whole. D-75 and D-536 were read whole.
- `guidelines/coding-saved-game.md`: not read; the task quotes it and no slice changes the shape of the saved game.

**Searches not found or unclear:**

- How the pace button once came out 48 × 24 px: the phone layout's rule in `src/browser/styles.css` names `.button.pace` for the least height, so the code shows no cause.
- The files where the pictures of the kinds of place would change if trees move: left to the section "The still pictures of the kinds of place" that slice 6 reads.

## Open questions

None. The question about the words with „zapisz program” is answered: point 9 of the task now says the same as P-9.

## Correction after the review of the plan

- Slices 1 and 2 walk their own changes in a browser on the phone, since the product shows them before slice 3 is made (WAY-406). Their *Goal*, *Read* and *Checks* say so. Slice 1 leaves to slice 3 the blank room alone, with the first acceptance criterion; slice 2 leaves nothing. Slice 3 walks the blank room, and point 1 whole once more on the finished frame.
- Both slices now read the start of the game, the check of the phone layout, the making of a game state and the end of the check in `.claude/skills/loop2-play/SKILL.md`. To keep them under the limit their *Read* lost D-425 (the rule of size stands in `guidelines/coding.md` and in the invariant function-and-file-size, which they keep), and slice 2 also lost D-528 and the ranges of `tests/view/tutorial-layer.test.mjs` it does not need. No slice had to be split.
- The size script ran again and every slice fits; `plan-size.md` holds the new report. The joins of neighbours were not tried again: slices 1 and 2 grew, and the others are as they were.
- The task file changed after my first return: point 9 of *To do* now settles the words of a map run. The plan already said the same; only the rejected way of P-9 was reworded. The ranges of the task the plan names still hold.
