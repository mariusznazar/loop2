# Findings of the review of the whole change (Minor, within the task), in the reviewer's words

Source: reports/review-whole-2-report.md. Blocking findings: none.

## Minor

### M1. The new rule on sparks forbids two of the change's own movements

- **Place:** `.claude/skills/loop2-scene-art/SKILL.md:261` ("Sparks and flames in the hand change at most three times a second"), `guidelines/styleguide-browser-view.md`, the new point of "The screen of a map run" („iskry i płomienie w ręce zmieniają się najwyżej trzy razy na sekundę”); against `src/browser/sim/data/movements-doings.ts:355-375` and `:455-471`.
- **What is wrong:** the task asks that sparks and flames do not *flash* more than three times a second. The two texts say they do not *change* more than three times a second. „Skrzesaj — ognisko” swaps the picture without a spark and the one with it every 260 ms, 3.8 changes a second; „Skrzesaj” every 300 ms, 3.3 a second.
- **Why it matters:** the task itself is met, with 1.9 and 1.7 flashes a second, so the player loses nothing. The author of a later movement reads a limit that the present data break, and either slows a movement without need or takes the rule as not binding.
- **Fix:** say "flash" („błyskają”) in both texts.
- **Evidence:** the beats and images of the two movements: two images of one beat each, 2 × 260 ms and 2 × 300 ms a cycle.

### M2. The test of the held thing takes a copy under another name for a thing of its own

- **Place:** `tests/view/doing-movements.test.mjs`, "every action outside a fight and gathering has a held thing that no other of them has".
- **What is wrong:** the test compares the identifiers of the things alone. The same file compares movements by content, with the reason "a copy under another name is the same movement". An action that holds the hammer and the block of „Wytwórz” under new identifiers passes.
- **Why it matters:** the task's projected sentence of `scene-picture-coverage` speaks of "a picture for the scene that no other of them names". The game's data are right today: 30 things, 30 files. The gap is for a later action, for which this test is meant.
- **Fix:** compare the picture file of the thing, or its whole row, in place of the identifier.
- **Evidence:** `reports/review-whole-2-probe-copied-thing.mjs <built checkout of the head>`: „Napraw” holding copies of the hammer and the block, `doing-movements` and `scene-figure` pass, 34 of 34, exit 0. In this probe the old files stay unused, which `scene-pictures.test.mjs` would notice; a new action that brings no file leaves nothing unused.

### M3. At „Zapal” the branch burns before the hand comes to it

- **Place:** `src/browser/sim/data/movements-doings.ts:416-452`, `LIGHTS_BRANCH`; `burningBranch` in `things-doings.ts:65-74`.
- **What is wrong:** the task's table says the character brings the hand to the end of the branch and raises it lit. In the first image, 520 ms, the hand is still low and the branch already burns with the same flame as in the second.
- **Why it matters:** the lighting itself is not shown, only a raised torch. The action is still told: the first look without names read it as lighting a torch with high certainty, on both characters, so this does not block.
- **Fix:** an image of the branch with no flame, or leave it and name it in the request beside the author's note on „Zapal”.
- **Evidence:** my drawing of every image from the built head.

### M4. A comment names another stance than the code

- **Place:** `src/browser/sim/data/movements-doings.ts:354`, "on both knees over the hearth".
- **What is wrong:** the movement uses `KNEELING`, which `movement-legs.ts:17` describes as the far foot flat ahead and the near knee on the ground, so one knee.
- **Why it matters:** a comment that says what the code does not do. No effect in the game; the task asks only that the character kneels.

