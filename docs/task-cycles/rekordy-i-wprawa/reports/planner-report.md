# Report — planner

- Status: done with concerns
- Plan: `.runs/task-cycles/rekordy-i-wprawa/plan.md` — 13 slices
- Final size report: `.runs/task-cycles/rekordy-i-wprawa/plan-size.md` — every slice fits (exit code 0); five fit by the ranges of one file
- Trust boundary: Slices 2, 8 and 12. Nothing that cannot be undone. No open design choice, no reserved choice, no block found.

## Result of the checks

- `python -B .the-way/task-cycle/slice_size.py` on the plan: passed, every slice fits.
- `python -B .the-way/elements/common/foundation_check.py` on the base: 0 errors.
- Unchecked: no test of the product was run, since the stage changes no code. That the tests named as failing after Slice 2 are all that fail was read from their imports, not measured; the executor of Slice 2 measures it. Likewise the estimates of the length of `src/browser/sim/game.ts` (774 lines of code now, about 8 more) and of `EndWindowView` (about 180 lines now, about 5 more).

## The order, and what goes side by side

1, then 2; then 3, 4, 5, 6 and 7 side by side; then 8 and 9 side by side (9 as soon as 4 stands, 8 as soon as 3 and 4 stand); then 10 after 9; then 11; then the merge of main with versions 54 and 55; then 12 and 13. The order does not follow the example in the styleguide, "Plan of a user-interface change" (fonts, tokens, shared controls, one screen, its states), since this change adds no font, no value of a token and no shared control; it starts from the state the screens read.

## Concerns for the orchestrator

1. **A merge of main has to happen between Slice 11 and Slice 12.** The number 56 is set only there (the reason stands under *Choices*). Until then the branch says 53 with a new shape. If tasks with versions 54 and 55 merge earlier, the merge may be taken earlier, before any slice not yet dispatched; then the ranges of the plan shift and the names beside them lead.
2. **Conflicts to expect at that merge**, read from the two task branches: `passMinutes` of `src/browser/sim/game.ts` and `advanceJourney` of `src/browser/sim/journey.ts` (one branch counts the farthest tile in another way), `src/browser/view/journey-page.tsx` and `src/browser/journey-page.css` (the other adds lines under „Krainy”), `tests/sim/saved-game-fixture.mjs`, `tests/sim/saved-game-journey.test.mjs`, `tests/sim/saved-game-documents.mjs`, `guidelines/coding-saved-game.md` and the skill `loop2-play`. The walk of Slice 11 is made before the merge, so after it the page of a journey and a fight on a journey need one more look.
3. **Purchases beside a map run.** The task says „Kup” works during the whole journey, and that buying at characters on maps does not change. Where a manual map run of another character goes on unpaused, the plan keeps purchases closed for everybody, as now. Proposed answer: leave it so; the choice stands under *Choices* and costs one condition to change.
4. **Side-by-side slices need their own worktrees**, each with the build in its own `dist/`, and about 145 000 tokens of reading each for Slices 3, 5, 6 and 7. Slice 6 is the tightest, at 149 628 of 150 000; anything added to its *Read* makes it too large.
5. **The path of the shared queue of heavy commands is not in the plan**, since the record may be committed and the repository is public. The handoffs have to give it.
6. **The picture of the look is not named in the plan.** What it shows is written out in the *Goal* of Slice 6. Its executor may need it from the handoff.
7. The frozen task itself names a private path and titles of private notes. If the record is committed, that is to be settled by the orchestrator; I changed nothing in it.

## Guidelines missing or uncertain

- No guideline says how the number of the save version is set when several tasks raise it at once; the plan settles it for this task.
- The table of files of `guidelines/coding-browser-module.md` gets no new entry, since no view module is created.

## Reaches beyond the dispatch

- The task branches `task/przeciwnicy-krain`, `task/drogowskazy-w-programie` and `task/porzadek-po-mapach-kucharza`, read only, through git: which files and version numbers they change, to place the merge and the version.
- The commit that raised the version to 53 (`cecfa9a1c`), to see what such a raise changes.
- Decisions beyond the list of the handoff: D-170, D-179, D-183, D-212, D-213, D-216, D-221, D-396, D-421, D-494, D-931, D-1166, D-1550, by their place or content, for the *Read* fields.
- `balance/engine.mjs`, for whether it builds a character of its own: it does not, it takes the created one.

## Working copies

`.runs/planner` held three helper scripts of the planner. It was removed before the return. No worktree was made.

## Unread material

- `guidelines/styleguide-browser-view.md`: read were the sections about screens, stylesheets, the two layouts, the touch target and the check in both layouts, and those of Siedziba, Postać, Mapy (its last part excepted) and the screen of a map run; the rest was not read.
- `guidelines/testing.md`: the end, from the middle of the recipe „integration test”, was not read.
- `guidelines/coding-browser-module.md`: the table of its files was read only in part.
- The task branches were read as lists of files and in chosen differences, not whole.

## Searches not found or unclear

- No standing decision answers what a journey pays, which records a character keeps or what a change of the program on the way does; the section „Journeys” was searched by its headings.
- No other place in the code was found that reads a discovery from the growth of the practice than the three calls of `practised`; no code of the view was found that reads that growth.
- Whether a test outside `tests/sim` compares a whole created character was searched by the field `judgingResets`, and none was found; a comparison that does not name the field would not show.

## Open questions

none that stops the work; concern 3 gives a proposed answer.
