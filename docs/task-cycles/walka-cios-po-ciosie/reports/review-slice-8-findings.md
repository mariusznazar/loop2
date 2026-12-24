# Blocking findings of the review of slice 8 (reviewer's words)

Review: reports/review-slice-8-report.md, probe reports/review-slice-8-face-probe.mjs.

## Blocking

### 1. Important - at „Załóż” the near arm lies over the face, and the face test leaves „Załóż” out

- **Place:** `src/browser/sim/data/movements-fight.ts:346-366` (`PUTS_ON`, image 0, near arm `LEVEL`, usual order of the parts); `tests/view/fight-movements.test.mjs:18-21` and `:136-138`.
- **What is wrong:** D-832 says "Neither the hand nor the thing in it covers the face of the character", with no exception for „Załóż”, which D-832 speaks of itself. In the first image (300 of 900 ms) the level near arm is drawn over the head. On the craftsman it covers three skin pixels and the moustache; on the mage it covers 31 pixels of the head, the whole lower half of the face from under the eyes.
- **Why no test shows it:** `FIGHT` is made of the actions with `combat` and the three states. `equip` has `alsoInCombat` and no `combat`, so the test never reaches `putOn`. The executor's report says the check covers "every image of every fight movement with every held thing"; it does not.
- **Evidence:** in a copy, `equip` added to `FIGHT` and nothing else changed: the test fails at `craftsman, putOn, image 0, {"near":"belt"}`. The covered pixels are printed by `reports/review-slice-8-face-probe.mjs` (`node <path>` from the root, after a build): `!` is covered skin, `X` another covered pixel of the head.
- **A way out:** the branch of task 8 has since changed this movement and the belt (`35fbbad6`, 2026-12-24 06:17:47): near arm `LOW`, the belt in the far hand (`HANGS`), belt picture 9 x 24 with the grip at 4, 7. With that movement, row and picture put into the copy, all six tests pass with `equip` in `FIGHT`. Taking the present state of that branch also keeps "unchanged" true (finding 3). The test should take in every action a fight can hold, `alsoInCombat` too, read from the data.

Contradiction: yes - D-832

### 2. Important - the code does what D-720 says it does not

- **Place:** `foundations/decisions.md`, D-720, paragraph "Two actions of a fight depart from this…"; against `src/browser/sim/data/movements-fight.ts:464-465` and `src/browser/sim/data/held-things.ts:35-49`.
- **What is wrong:** D-720 states that at „Załóż”, "for which the data hold no movement, the character stands as it does with no action", and that „Ucisk” plays "with an empty hand, since the data hold no picture of the bandage or of the compress". After this slice the data hold the movement and both pictures: the character buckles a belt, and „Ucisk” shows the bandage or the poultice. Neither sentence is true any more, nor is the part of *Rejected* for these two.
- **Why it matters:** the entry is binding and was written by this change; later slices (the plan's temporary list, Slice 24) would build on two exceptions that do not exist.
- **Where the fix lies:** in the entry, not the code. The *Goal* orders the pictures and the movement to be taken where they exist, so the executor did as told and reported the clash. The orchestrator has D-720 corrected through `the-way-record-decision`; the words "(D-720)" in D-832 for a thing with no picture need a look at the same time. The branch of task 8 rewrites D-720 too, so the two texts will meet at the merge.

Contradiction: yes - D-720

