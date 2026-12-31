# Findings of the review of Slice 15 (blocking, in the reviewer's words)

## Findings

### Important (blocking)

**1. The sign of a move does not stand over the head; it floats in front of the creature, towards the character.**

- Place: `src/browser/sim/data/fight-effects.ts`, `OVER_THE_HEAD = { along: -0.2, up: 1.25 }` and its comment; `tests/view/fight-effects.test.mjs`, the case "the sign of a move stands over the head of every creature and covers neither the stars nor another sign".
- What is wrong: `along` runs from the nose, so -0.2 is ahead of the nose. Columns of the signs against the columns of each creature's box:
  - wolf: box 1..62, signs -19..-4, 0 sign pixels over the box's columns.
  - bear: box 2..61, signs -18..-3, 0 sign pixels over the box's columns.
  - fox: box 7..62, blow -8..-2, strong blow -12..2, guard -12..3, 0 sign pixels over the box's columns.
- Why it matters: To do 13 says "po małym znaku nad jego głową", D-1243 "a sign over its head", the slice's *Goal* "standing over the head". The place carries whose sign it is. In the author's wolf preview (`reports/executor-15-preview-wolf.png`) the blue shield stands between the mage and the wolf, clear of the wolf, and can be read as the character's own cover. The bear and fox previews show the same detachment.
- The test does not hold the requirement its name states. It asserts only `place.up * height >= height`, that is `up >= 1`. Nothing about `along`: a sign moved further towards the character, over the mage, would still pass "stands over the head".
- The comment says this is "the one place that clears the stars of a lost turn and the fire of the back". That is false. The probe puts `{ along: 0.2, up: 1.55 }`, above the stars: every sign pixel lies over the creature's box columns on all three, no overlap with any effect sign, and the top line on screen is 46 (bear), 72 (wolf), 74 (fox), inside the frame.
- Evidence: `reports/review-slice-15-probe.mjs`, run as `node <probe>` from the root of a built checkout of `86d73760f`. It prints the numbers above for the committed place and for the place above the stars.
- Note for the fix: the *Goal* says "beside the place of the stars, never on it". The author rejected "above the stars" as "not beside". The stars span the whole head (26 of 28 px), so a place cannot be both over the head and horizontally next to them. "Over the head" is what the task and D-1243 require. The place above the stars satisfies it and "never on it". I did not look at that place in a preview, so the fix should, also against the trees and the closer camera of a fight. The test should assert that the sign's columns lie over the head.

