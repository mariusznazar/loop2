# Findings of the review of the whole change to fix (the reviewer's words): I1, I2 blocking; M1-M5 Minor within the task

### Important (blocking, within the task)

**I1. Parts of the new paragraph of D-331 have no test, no invariant and no mention as unchecked.**
Place: `foundations/decisions.md`, D-331, *Verification*; `tests/view/region-strips.test.mjs`, the test "past the circle of a map with somebody a sign stands at that edge…"; `src/browser/view/region-strips.tsx`, `scrollToSomebody`.
*Verification* names as unchecked only "the measures and the colours of the badge and of the sign at an edge, or the field of the touch of that sign". These parts are left over:
- "which comes where the map a strip opens at comes". The one test uses Zbocze, the first circle of its strip, whose place is 0. With the scroll replaced by a constant 0 every focused test passes (probe M1). With today's data the author could not walk any other case either, so a figure on a later map (the task expects the cook of project 6) could be scrolled to the wrong place with nothing to show it.
- "the same bust" in the sign. The test reads only the text "←". With the icon taken out of the pill all focused tests pass (probe M2).
- "on its upper right edge" (badge) and "in the top corner" (sign). With both moved to the bottom all 917 tests that read the stylesheets pass (probe M3).
Why it matters: these are requirements 1 and 3 of the task, and no later review would learn that they are guarded by nothing (WAY-419). Fix: a test case with the figure on a later circle, whose expected scroll is written out, and an assertion of the pill's icon; and name the two positions in *Verification*, or assert their declarations as the neighbouring stylesheet tests do.
Evidence: `reports/review-whole-probe.md`.

**I2. The new kind `edge-sign` of the shared button contradicts the guidelines, which the change leaves as they were.**
Place: `src/browser/view/controls/react-button.tsx`, `src/browser/styles.css` (`.button.edge-sign`), against `guidelines/styleguide-browser-view.md`, "States of shared controls" (lines 217-227 and the list of departures), and `guidelines/coding-browser-module.md`, line 385 on.
- The styleguide says that a background of their own is held by exactly four kinds of button, in `highlight`, and that under the pointer a control takes `highlight`, save those four. The new pill has its own background in `text-strong` and changes nothing under the pointer. The rule asks that a control departing from the list of states stand in the list of departures with its path and reason, unless a decision, an invariant, another rule or a test gives the departure. D-331 gives the light pill; nothing gives the behaviour under the pointer but a comment in the stylesheet.
- `coding-browser-module.md` lists the kinds of the button as a closed list ("Rodzaje to: …"), with `thing-tile`, `explain` and the rest; `edge-sign` is missing.
- The same guideline says that `tests/view/shared-controls.test.mjs` draws each kind and state a screen uses and that a new state gets its case in the same change. There is none for `edge-sign`. (`tile`, `item-tile`, `explain`, `thing-tile` and `collapser` have none there either, so this point alone would be Minor.)
Why it matters: the guidelines are what the next change is made and reviewed by. Made to follow the rule as it stands, the pill takes `highlight` under the pointer, and its dark arrow and bust disappear on it. Fix: one entry in the list of departures with the reason, one entry in the list of kinds, one case in the test (which can also hold the icon of I1).

### Minor (within the task)

**M1.** `src/browser/sim/data/ready-hands.ts`, the standing frames of `elementalMage`: frames 0, 2 and 3 have a pose of their own for the pickaxe with `forward: 3`, frame 1 keeps the shared `AT_SIDE` with `forward: 2`, though its hand stands where that of frame 2 does. The pickaxe of a standing mage therefore jumps one pixel back and forth in every round of the loop (x 27, 26, 27, 27), in the scene and in the pictures of the character that move; before the change x was the same in all four frames. Giving frame 1 the pose of frame 2 passes both tests of the hands. The author's sheet of poses shows only frames with a pose of their own, so frame 1 is not on it. Evidence: `reports/review-whole-probe.md`, "Pose".

**M2.** The tests of the change pass `"mage"` as the known archetype (`tests/view/strip-lines.test.mjs`, `region-strips.test.mjs`, `region-strip-layer.test.mjs`, `map-catalog.test.mjs`, `map-page.test.mjs`, `tests/sim/archetype-meeting.test.mjs`), but the identifier of the game is `elementalMage` (`src/browser/sim/data/archetypes.ts:24`). The results hold only because no map has a figure of the mage. An older test does the same (`tests/sim/completed-understanding.test.mjs`).

**M3.** `README.md`, section "Icons": the new sentence on the two own drawings stands just before "Their sources lie in `assets/icons`", so "Their" now reads as those two files and not all icons. Move the new sentence behind it.

**M4.** `src/browser/maps-screen.css`, the comment at `.map-page-somebody` cites D-327 for the sentence, while D-986 decides it.

**M5.** `guidelines/styleguide-browser-view.md`: the *Decision* line of "The screen Mapy" lacks D-986 and D-541, which now decide what stands on that screen, and the row `text-strong` of the table of roles lacks D-331, which uses the role as a fill.

