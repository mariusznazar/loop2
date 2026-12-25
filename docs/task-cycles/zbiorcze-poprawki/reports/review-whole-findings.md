# Findings of the review of the whole change, for the fix (reviewer's words, `reports/review-whole-report.md`)

## Blocking

### I1. The creature's flinch at „Odskocz” with „Kontra” now runs 350 ms late

- **Place:** `src/browser/view/scene-fight-frame.ts`, `hitOf` (with `blowLands`).
- **Slice:** 4, commit `435e3561`.
- **Reasoning:** `hitOf` gives a hit to every character step whose answer is `hurt` and that has no spell picture. Its own comment and D-831 name three only: "The answer of a creature to a blow, a kick and a throw begins when they hit". A dodge with the bought „Kontra” also hurts the creature (`answerTo` in `scene-turn-looks.ts` gives `hurt` to any action with damage above 0), so it passes the test. `blowLands` then takes the image that reaches farthest forward. The dodge's images move back (-8, -15, -7) and its last one stands at 0, so the "hit" is the moment the mage has landed and stands upright again, 350 ms into the movement.
- **What it breaks:** D-831, "the scene plays the action of each side together with the other side's answer to it", whose exception does not name the dodge; and the picture departs from D-144, by which „Kontra” deals its damage "at the moment of the dodge". The task (To do 7) asks for the change at a blow, a kick and a throw alone, so this is a regression outside what was asked. The step also grows from 400 to 750 ms, taken from the threat.
- **Evidence:** `reports/review-whole-probe-counter.mjs <root of a built checkout>`, a real fight (`resolveCombat`, `turnLooks`, `planFight`, `fightFrame`) of a mage with two ranks of „Kontra”:
  - base: step 400 ms; the wolf's hurt pose from 0 ms, standing again from 300 ms;
  - head: step 750 ms, `answersFromMs` 350; the wolf stands still from 0 to 349 ms, its hurt pose from 350 ms.
- **Why no test caught it:** the tests of the fight frame use a dodge only with the answer `stands`.
- **What a fix has to give:** the answer to a dodge that hurts begins with the dodge, and a test holds it.

## Minor, within the task

- **M1.** `src/browser/run-screen.css`, `.end-window` in the phone layout (slice 6). With a long notice of a carried game standing above the screens (D-286) and a map that opens three or more others, at 360 × 640 the report shrinks to 24 px (125 px before the change) and the buttons end at 669 px, past the frame of the window, which ends at 624 px, and past the screen; the last button is drawn outside the frame. The window has no least height, so the room above it is taken from the report without a limit. Minor, since the state is rare, „Zamknij” ends it, the page still scrolls to the buttons, and before the change they ended lower still (770 px). With no notice or a one-line one the buttons end at 623 px and the report is 189 and 104 px high (125 px before in both). Evidence: `reports/review-whole-probe-end-window.test.mjs`, run from `tests/browser/` of a built checkout; it puts the notice into the page by hand, with the class names of `page-sentences.tsx`.
- **M2.** `foundations/decisions.md`, *Verification* of D-481, D-340, D-831 and D-370 (entries; the tests came in slices 4, 6 and 7). They say no test checks parts that tests of this change now cite with `decision:` lines, in `tests/sim/clothing.test.mjs`, `tests/view/chronicle-entries.test.mjs`, `tests/view/scene-fight-plan-changes.test.mjs` and `tests/view/end-window.test.mjs`. The return step, which runs after this review, has the task of taking them out; it is listed so that it is not missed.
- **M3.** `src/browser/sim/data/scene.ts:370-374` (slice 1, from the review of slices 1 and 2). The comment says the mage stands "at the fibre as far right as that lets it"; the test of the props also passes with the mage farther right, so the sentence is untrue.
- **M4.** `tests/view/layout-rules.mjs:64-78` and `tests/view/scene-landscape.test.mjs` (slice 1, from the same review). The left bound of the figures moved from column 2 to 6, while the character at the fibre fills columns from 5 as it gathers and from 4 as it runs, so a wall could cover the edge of its cloak and no test would tell.
- **M5.** `foundations/decisions.md`, D-379 *Verification* (from the same review). "some prices of the branches" does not name which prices no test checks.
- **M6.** `src/browser/run-screen.css`, the comment above the phone rule of `.end-window` (slice 6). "the 220 px the window once reserved less those 16 px" tells the history of the code, against `### Comments` of `guidelines/coding.md`.
