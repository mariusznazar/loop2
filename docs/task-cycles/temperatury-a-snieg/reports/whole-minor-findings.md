# Findings of the review of the whole change (PASS 6181eb81d): Minor, within the task

In the reviewer's words, from review-whole-report.md.

### Minor

1. `src/browser/run-screen.css:1062` (a file the change did not touch): the comment above `.frame-warming` says the frame stands in `chill-zone` "while nothing warms the character and the map is colder than its body". That is the rule D-509 had before this change; it now says the map cools the body (D-58), and on a map of 20 to 37 °C the two differ. The code is right, the comment is not. Within the task, *To do* 7. The same leftover stands in the test comment `tests/view/body-row-cells.test.mjs:443-444` ("bluish away from fire on Las, colder than the body"). Evidence: `git grep -niE 'colder than'`.
2. `src/browser/sim/data/maps.ts:510`: a comment line of about 170 characters after the edit, not wrapped as the lines beside it. `src/browser/sim/data/map-rows-furnace.ts`, the comment above `slopeForge`, breaks after "Sticks" in mid-line. The header of `tests/sim/dish-effect.test.mjs` has such a line too. Form alone.
3. `tests/sim/catch-up.test.mjs:45`: the constant `FOREST` now holds `mapId: "forestEdge"`, so its name says another map than its value. A reader of the file takes its loops for loops of Las.
4. `src/browser/view/body-row.ts:447`: the explanation of temperature shows as many decimals as the rule gives, such as „0,02604 °C na minutę” on Las (screenshot `forest.png`) and up to six with clothing, where it showed three before. The number is true and D-450 asks for the numbers of the game's data, so no entry is broken; it reads worse than before. The author names it as left. A rounding is a choice of the human, not a fix this review asks for.

