# Return step — pierwsza-podroz

**Status:** done

Worktree `.runs/slice-34`, branch `task/pierwsza-podroz-s34`, base 8e429d6ac. Commit `48d6b4d4c`. Not pushed, not merged; `main` not joined.

## Files (added / removed)

- foundations/decisions.md: 20 / 18
- src/browser/run-screen.css: 30 / 29
- src/browser/view/item-target-pick.ts: 13 / 10
- tests/sim/journey-faults.test.mjs: 2 / 0
- tests/sim/journey-pace.test.mjs: 1 / 0
- tests/sim/journey-run.test.mjs: 1 / 0
- tests/view/journey-clock.test.mjs: 1 / 0
- tests/view/journey-saving.test.mjs: 2 / 0
- tests/view/journey-screen.test.mjs: 1 / 0

## Where each settlement went

Rows of *Settlements to record*, as the foundation step and the slices wrote them and as compared with the code:
1 D-1470, D-272, D-325, D-329 relations · 2 D-1473 · 3 D-368 · 4 D-1472, D-505 · 5 D-368, D-53 · 6 D-1474 · 7 D-1475 · 8 D-130 · 9 D-171, D-164, glossary „copy”/„trip plan”/„camp program” · 10 D-310, D-172, D-287 · 11 D-118, D-548 · 12 D-41, D-42, design-token-contrast · 13 D-207 · 14 D-281 · 15 D-283 · 16 D-338, D-339, glossary „chronicle” · 17 D-344. Project decision „When can a character go on a journey…”: D-1471.

Written by this step (the log in each case; no new decision number used):
- D-21: a journey's game minute per real second times 1× or 2×, its stop under „Pauza” and at a discovery, the slowing of its clock in a fight. Parts of the project's answer on the time of a journey that the task says it makes true and no row held. That no time passes while the game is closed stands in D-212 already and was not repeated.
- D-164: a change of the program in a journey takes nothing from what it has gathered (To do 8, the project's answer on a change of the program).
- D-93: the counts of a journey go with it at „Zakończ” and do not stand on Programy (a choice of Slice 2 that binds after the merge).
- D-1475: the marks of a journey stay with it, apart from the map run's, and go at „Zakończ” (the plan's choice).
- D-41, D-1015, D-1471, D-1473: *Verification* now names parts no test or invariant holds.
- D-332: the old description `tests:` removed, since the change altered a test that holds it; every part it named has a line or is no binding sentence, so the field reads `none`.
- `decision:` lines added: D-207 (2), D-21 (4: journey-pace, journey-run, journey-screen, journey-clock), D-1475 (2).

Environment facts: none (the change rests on no new outside source). Glossary: no new entry. Part map: no change; the patterns as they stand claim the new files, the foundation check reporting 0 errors.

Comments corrected: `run-screen.css` (five) and `item-target-pick.ts`, which executors 15 and 26 named as telling of the map run alone.

## Parts and their checks

A test named here carries the line `decision:` for the sentence; where it quotes only the sentence's start, I took the rest as held by that test on the reading of the earlier reports and did not open every test body.

- D-550 "The scene of a journey is drawn the same…": tests/view/journey-scene-host.test.mjs
  - D-550 remainder; that it is drawn by that library: also unchecked per Verification
- D-207 "The game saves in a journey at the same…": tests/view/journey-saving.test.mjs
- D-548 "It adds the action „Idź — obóz” too where…": tests/sim/carried-journey.test.mjs
- D-281 "`#/mapy/podroz` names the page of a journey, and `#/postac/{n}/podroz`…": tests/view/journey-address.test.mjs, tests/view/journey-page.test.mjs, tests/view/screen-address.test.mjs
- D-281 "With no journey of that character, `#/postac/{n}/podroz` opens the…": tests/view/journey-address.test.mjs, tests/view/screen-address.test.mjs
- D-41 "On the drawing of the map of a journey…": tests/view/journey-terrain.test.mjs
- D-41 "The role of Las alone holds `#3f6f54` in place…": unchecked (the value, and that the scene keeps its colour); the 3:1 it keeps: invariant design-token-contrast
  - D-41 remainder; that it is the colour the scene gives the land: unchecked
- D-42 "Each role of a land on the drawing of…": invariant design-token-contrast
- D-272 "The page of a journey has a picture of…": unchecked
- D-272 "The label „Las · Pustkowie · Martwa strefa” on…": unchecked
- D-21 "A journey the player starts passes at one game…": tests/sim/journey-pace.test.mjs
- D-21 "It stands still under „Pauza”, and from a new…": tests/sim/journey-run.test.mjs, tests/view/journey-screen.test.mjs
- D-21 "In a fight its clock may pass slower, as…": tests/view/journey-clock.test.mjs
- D-130 "A journey has in that place a switch of…": tests/sim/carried-journey.test.mjs, tests/sim/saved-game-journey.test.mjs, tests/view/journey-saving.test.mjs, tests/view/journey-screen.test.mjs
- D-118 "The action „Idź — obóz” enters it too by…": tests/sim/journey-opening.test.mjs
- D-93 "The counts of a journey stand on its screen…": unchecked
  - D-93 remainder; that Programy shows none and where they stand: unchecked
- D-164 "A journey carries out a copy as a manual…": tests/view/journey-screen.test.mjs
- D-164 "A change of the program during a journey takes…": unchecked
  - D-164 remainder; last sentence (nothing taken from the gathered): unchecked
- D-166 "While the game state holds a journey, „Zmiany tutaj…": tests/view/journey-program.test.mjs
- D-171 "The screen of a journey shows the copy of…": tests/view/journey-screen.test.mjs
- D-172 "In a journey these lines say „w tej podróży”…": tests/view/journey-program.test.mjs
- D-990 "A journey goes over no map, so the check…": tests/sim/outing.test.mjs
- D-1144 "A journey holds a function as a map run…": tests/sim/outing.test.mjs, tests/view/journey-program.test.mjs
- D-310 "In a journey a text of the game that…": tests/sim/journey-opening.test.mjs, tests/view/journey-picks.test.mjs
- D-310 "In a journey the pick of „Wyczuj” leaves open…": tests/view/journey-picks.test.mjs
- D-53 "„Otwarte: podróż →” of that window leads to the…": tests/view/journey-screen.test.mjs
- D-325 "The same holds under `#/mapy/podroz`.…": tests/view/journey-page.test.mjs
- D-505 "A character on a journey takes no pick either,…": tests/view/journey-elsewhere.test.mjs
- D-1015 "The card „Wyślij w podróż” of the page of…": tests/view/journey-page.test.mjs
  - D-1015 remainder; no pick, and the pick held with „Cała drużyna”: unchecked
- D-283 "Leaving the screen of a journey pauses it the…": tests/view/journey-clock.test.mjs, tests/view/journey-screen.test.mjs
- D-287 "While the game state holds a journey, one that…": tests/view/journey-elsewhere.test.mjs
- D-368 "The window stands at the end of a journey…": tests/view/journey-end-window.test.mjs
- D-368 "After the solving of „Las — głębiej” that opens…": tests/view/journey-end-window.test.mjs
- D-338 "A journey keeps a chronicle of its own of…": tests/view/journey-chronicle.test.mjs
- D-339 "The chronicle of a journey lives and stands after…": tests/view/journey-chronicle.test.mjs
- D-343 "The chronicle of a journey, which has no streak,…": tests/view/journey-chronicle.test.mjs
- D-344 "A return of a journey to the camp gives…": tests/view/journey-chronicle.test.mjs
- D-551 "A journey shows in the place of its scene…": tests/view/journey-scene.test.mjs
  - D-551 remainder; a journey with a scene that cannot be drawn, and an error there: unchecked
- D-552 "All of this holds on the screen of a…": unchecked for the loading and failure of pictures; the still picture by the kind of the land: tests/view/journey-scene.test.mjs (line of D-551)
- D-1470 "Once the journeys are open (D-1471), the strip „Podróż”…": tests/view/journey-page.test.mjs, tests/view/journey-strip.test.mjs
- D-1470 "The card holds no judging of a program, no…": tests/view/journey-page.test.mjs
- D-1471 "A character can go on a journey once the…": tests/sim/journey-opening.test.mjs, tests/view/journey-page.test.mjs, tests/view/journey-strip.test.mjs
- D-1471 "The character may take along all that its backpack…": tests/view/journey-page.test.mjs
  - D-1471 remainder; every land standing from the first journey: unchecked
- D-1472 "Outside the screen of a journey the menu bar…": tests/view/journey-links.test.mjs
- D-1472 "The line that says what a character does (D-447)…": tests/view/journey-elsewhere.test.mjs
- D-1473 "The screen of a journey is laid out as…": tests/view/journey-screen.test.mjs
  - D-1473 remainder; the rest of the screen as on a map run: unchecked
- D-1474 "Where D-96 leads after signing in, and after a…": tests/view/journey-address.test.mjs
- D-1475 "In a journey the program editor marks a program…": tests/sim/journey-faults.test.mjs
- D-1475 "The marks of a journey are kept with the…": tests/sim/journey-faults.test.mjs
- D-1475 "None of them stands on the screen Programy.…": unchecked
  - D-1475 remainder; no mark of a journey on Programy: unchecked
- D-1476 "The drawing of the map of a journey holds…": tests/view/journey-terrain.test.mjs
- D-1476 "That tile stays unrevealed, and the drawing is as…": tests/view/journey-terrain.test.mjs

Invariant changed: design-token-contrast (the land roles), held by `tests/invariants/test_design_token_contrast.py`. page-address-fragment: its statement is unchanged by this change.

## Checks

| Command | Exit |
|---|---|
| `git -C .the-way rev-parse HEAD` against the gitlink | 05c7b272, equal |
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 errors, 0 warnings |
| `npm run build` | 0 |
| `node scripts/test-node-file.mjs` on sim/journey-faults, sim/journey-pace, sim/journey-run, view/journey-clock, view/journey-saving, view/journey-screen, view/screen-address, view/journey-picks, view/rule-picks, view/run-screen, view/run-screen-phone, view/held-items-bar, view/item-at-least-editor, view/item-badges, view/item-details, view/item-verb-panel | 0 each |
| `prettier --check` on the changed non-Markdown files, `eslint` on the changed `.ts` and `.mjs` | 0 |

Not run: the whole `npm test`, `tests/sim`, `tests/view`, `tests/quality`, `tests/browser` (handoff limits; CI runs them); `test_browser_view_token_values.py` (only comments of the stylesheet changed). The added lines are comments; no test was seen failing for them. No command ran longer than 15 minutes.

## Own-work check

Requirement most likely unmet: a *Verification* that says `none` while a part has no `decision:` line. Check: a script matched each new binding sentence of the changed entries against the `decision:` lines under `tests/`; its result is the list above. It showed D-1471 (lands) and D-41 (the colour of Las) as unnamed and unheld, now named. It matches quotations, not what a test asserts.

## Walk

The step alters no behaviour a user sees: foundation, comments and `decision:` lines only.

## Choices

- The time of a journey went into D-21 as a paragraph. Rejected: a new decision, which task 10 of the project plan writes whole; and leaving it unwritten. Cost if wrong: task 10 moves the paragraph.
- Counts and marks of a journey written as binding. Rejected: leaving them rows of the plan. Cost if wrong: a later task that keeps them for Programy rewrites two sentences.

## Other places that state what changed

Searched: the executors', reviewers' and fix's lists of places; the foundation for journey sentences on time, pause, saving and the explanations of the reset window. Named, not changed:
- Other comments of the view that say „map run” of `state.run`, which on the screen of a journey holds the journey (`journeyShown`): left as they are beyond the two files above; a search for the words gives too many places to judge each within this step.
- `onStore` in `tests/view/state-store.test.mjs` and `fight-clock.test.mjs` repeats the setup of `tests/view/store-fixture.mjs`; they differ (one counts intervals and holds the date still, the other never answers a save), so not merged.
- The land's name read as `LANDS[journeyTile(…).land].name` in more than one view file: one expression, not merged.
- The frozen task and its settlement 12 still say `#3f6e54`: a record of the cycle.

## For the orchestrator

- Seen by the fix's walk, not changed: on a journey with nothing gatherable revealed, „Zbierz” reads „nie znasz jeszcze celu” while its targets read „nie ma go w odkrytym świecie” (`ownCellReason`, `rule-picks.ts`).
- The fix of the whole review left the third part of its Minor 12 (the page of a journey styled by `maps-screen.css`).

**Reaches beyond the dispatch:** `.the-way/elements/decisions/template.md` (*Verification*), executor and review reports, tests and sources named above. The method files of `the-way-record-decision` other than that template were not read.

**Unread material:** `plan.md` read whole; `task.md` whole; the foundation diff whole. The part map was read at its two touched parts alone.

**Working copies:** none in the worktree; `.runs/return/` was not created. Scripts and logs stand in the session scratchpad.

**Searches not found or unclear:** none.
