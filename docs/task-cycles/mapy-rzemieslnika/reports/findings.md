# Findings of the review of the whole change to fix

The blocking finding first, then the Minor ones, in the reviewer's words (full report: review-report.md).

## Important

### I1. The sentence under the first table says of the craftsman's maps what the instrument does not do

- **Place:** `balance/progression.mjs:1037`, the string that starts "Each map was measured with the practice and ranks from the first solvings of the maps before it". **Slice 6, commit 8d881a12.** The line itself is older; slice 6 made it untrue and changed the file around it.
- **What is wrong:** the sentence says that *each* map was measured with the practice of *the maps before it*, each by "the best of the programs written for that map or for a map before it". D-438, in the paragraph this change adds, says the character has its practice "only from those maps before it that were measured with a character of the same archetype", and D-427, in the sentence this change adds, that a program counts "only for a character of that archetype". The code does the narrower thing (`takenBefore` and `countingOn` in `balance/counted-programs.mjs`). The printed sentence drops both qualifications.
- **Why it matters:** this output is what the human reads to judge the balance, and its tables go into the request (acceptance criterion on the tables). For the eight order maps it tells the reader that the craftsman brought the practice of some twenty maps, while he brings that of Zbocze and of the order maps before. The shares of 13.8 to 49.8 % then read as those of a far stronger character. The line "Measured with the craftsman: …" names the maps but does not correct the sentence. This is an account of a changed entry given more broadly and without its qualification, which WAY-263 grades Important.
- **Evidence:** the output in `reports/executor-18-quick.md`: the sentence stands under the table that holds Las — polana to Las — wilczy trop II. Break probe: with the practice taken from all maps before, 10 tests of `tests/balance/progression-archetype.test.mjs` fail, so the code does the opposite of what is printed.
- **Fix:** name the archetype in the sentence, for the practice and for the programs; for example "… of the maps before it that were measured with a character of the same archetype, each by that map's best program for that archetype …". A test or sample output that quotes the sentence follows it.

## Minor

All within the task unless said otherwise.

- **M1.** `foundations/decisions.md`, D-982, *Verification* (78d9f162): it names as checked by no test "that a thing of the craftsman stays for the craftsman on the meeting map and before it". On the meeting map the test "the craftsman's fibre clothing is made on Zbocze from the stock's fibre and worn there…" in `tests/balance/craftwork.test.mjs` does hold it: with the rule of the mage forced on the craftsman, it fails (probe below). It has no line `decision:`, and by the template such a part "reads as unchecked until the author of the line adds it", so the entry keeps the form and the finding is Minor. Add the line and narrow the sentence.
- **M2.** `foundations/decisions.md`, D-466, *Verification* (78d9f162, 77aa8a95): it names as unchecked the place of a line of rungs and the places listed for the maps of Las and for Zbocze. `tests/sim/data.test.mjs` ("the maps stand in the order D-466 gives…") and `tests/view/map-lines.test.mjs` compare the whole order of the 37 maps. Their `decision:` lines quote only the first sentence, so again the entry follows the template, but the quoted sentence already covers "after the line of rungs". Quote the list too and narrow *Verification*. What stays unchecked is the place of a map a later change adds.
- **M3.** `foundations/decisions.md`: the blank line before `### D-448` and before `### D-428` was lost (78d9f162). Form only.
- **M4.** `tests/view/order-header.test.mjs:4-5`: the comment "No map of the data holds an order, so each case lays one on Las" is untrue since slice 7 (c3387b4a). Slices 7, 10 and 13 named it and none changed it.
- **M5.** `guidelines/coding-balance-instrument.md`, rule „Programy wzorcowe”: it says the instrument reads from the file of the reference programs the map a program is written for, and does not mention `REFERENCE_PROGRAM_ARCHETYPES`, by which a program also counts (D-427). Not false, but the file was changed here (slice 3) and an author of a new mode would miss the second table (slices 5, 6).
- **M6.** `foundations/decisions.md`, D-368, last paragraph: the buttons „Otwarte: {mapa} →” "stay fixed at its bottom". Since slice 19 (54254243), on a phone with three or more of them, they scroll in a box that is itself fixed. No *violates* example is met and the way is the one the advisor settled, but the sentence no longer tells the whole. Executor 19 named it. Add half a sentence at the return step.
- **M7.** `tests/view/scene-frost-contrast.test.mjs`, the comment over `WORST_GROUND`: one line is left far longer than the paragraph around it (slices 12, 15).

