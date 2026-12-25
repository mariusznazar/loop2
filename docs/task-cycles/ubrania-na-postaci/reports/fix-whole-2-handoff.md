# Handoff: one more fix, of the finding of the second review (make-change)

Read .runs/task-cycles/ubrania-na-postaci/reports/common.md whole.
Method: .the-way/task-cycle/change/SKILL.md, the variant of fixing a review's findings (change/fix.md). Head: 7903f9bf.

The day's advisor, who answers for the human in this cycle, allowed this fix beyond the process's two rounds, in these words:
„a — jedna poprawka ograniczona do testów (i zdań w D-445, D-446, D-550, jeśli muszą wskazać ten test) oraz jedno sprawdzenie przez recenzenta. Kodu gry nie ruszaj. Test ma nie przejść po podmianie rzemieślnika na maga na każdym z tych ekranów; pokaż to w opisie."

So: change tests, and foundations/decisions.md only where D-445, D-446 or D-550 must point to the test (lines `decision:` in the tests, as the decisions template gives). No product code. Show in your report, for each screen the finding names (the picture band, the card on Siedziba, the header card of Postać, the slots) and the tile of the send card, that the test fails when that place draws the mage for the craftsman (change the built code or a working copy, never a committed file), and passes as the code stands.

The finding, in the reviewer's words; its Minor finding (worn names ending in `-parts`) is not yours.

## Important

1. **D-446 no longer guards that a character's picture shows its own archetype, and no test holds that.** New in the fix, commit `7903f9bf` (Minor 3); no slice.
   - Place: `foundations/decisions.md`, *Verification* of D-446.
   - What: the fix removed the pair "the picture of the craftsman cut from the frames of its own figure once that archetype has them" and "the picture of one archetype standing at a character of another". Both stood in the base, `8f9d9abf`. The list of unchecked parts does not name the part either, so the entry now says that a test holds it.
   - Evidence: in a built working copy I made `character-portrait.js`, `character-figure.js` and `camp.js` draw `elementalMage` for every character. A craftsman then stands as the mage on its card on Siedziba, in the picture band, in the header card of Postać, among the slots and on the tile of the send card. All of `tests/view/*.test.mjs` still pass: 4094 of 4094, exit 0. Each place changed alone, the send card's tile excepted, passes in the 56 files that touch these screens. `standing-figure.test.mjs` covers the craftsman only in the shared part, not what the screens give it.
   - Why Important: a change that leaves a part with no invariant, no test and no pair of examples, where the base gave it a pair, is Important (WAY-419).
   - The same gap touches the pairs removed from D-550 ("a new archetype whose layer files of standing are the same files for the scene, the picture band and the screen Postać") and from D-445. The tests given for them draw the mage alone. D-540 keeps its pair for the craftsman in the picture band, so that place stays guarded.
   - Repair: one case with a craftsman in each of the picture band, the card on Siedziba, the header card and the slots, asserting the `craftsman-*` files, with `decision:` lines of D-446, D-445 and D-550. Or put the pairs back and name the part as unchecked. The test is the better repair: the behaviour is what the player sees and the helper `drawnPictures` is there.


Report path: .runs/task-cycles/ubrania-na-postaci/reports/fix-whole-2-report.md
Working copies: .runs/fix-whole-2/
