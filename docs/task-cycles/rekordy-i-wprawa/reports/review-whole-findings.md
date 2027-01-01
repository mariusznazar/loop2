# Findings of the review of the whole change (a0564dd5c), in the reviewer's words

## Important

### I1. During a journey, a purchase that closes „Kup” drops the keyboard focus to the page

- **Slice:** 10, commit `0b7ebb841`.
- **Place:** `src/browser/view/character-trees.tsx`, `BranchTile`, `act` (`if (held && pressed.disabled) other.current?.focus();`).
- **What is wrong:** when „Kup” disables itself, the tile hands the focus to „Cofnij”. The change makes „Cofnij” disabled while the journey of the character goes on, and a disabled button takes no focus. The focus falls to `<body>`.
- **Why it matters:** `guidelines/styleguide-browser-view.md` binds this twice. The rule "Focus does not fall to the page" names exactly this as its bad example, and "The screen Postać" says „Gdy „Kup” albo „Cofnij” z fokusem samo się wyłącza, fokus przechodzi na drugi przycisk kafelka”. It is the usual case, not an edge: spending the last point closes „Kup”. To do 13 is what makes buying on a journey possible. Before the change „Cofnij” was always active after a purchase, so the rule held. The comment of `BranchTile` still claims the hand-over.
- **Evidence:** a temporary browser test on the built game, one character with exactly one point in „Eksploracja”, „Kup: Wprawny krok” focused and pressed with Enter. At the camp: focus on `BUTTON „Cofnij: Wprawny krok”`. On a paused journey: focus on `BODY`; the rank was bought in both. Executor 10 noted the case from reading and left it.
- **A fix has to settle:** where the focus goes when both buttons are disabled (for instance the collapser of the tree), the sentence of the styleguide for that case, and a test.

### I2. `loop2-play` says „Najdalej z powrotem” stays after a death

- **Slice:** 11, commit `bd04ce04e`.
- **Place:** `.claude/skills/loop2-play/SKILL.md:180-181` and the identical copy in `.agents/`.
- **What is wrong:** „Both are 0 for a new character and stay after „Zakończ”, „Restart” and a death.” A death that takes all the practice sets „Najdalej z powrotem” to 0. The sentence has no such qualification and nothing else in the section says it.
- **Why it matters:** the change itself writes that rule (D-1531, D-190, To do 2), and a file of the change restates it more broadly than it is. An agent that checks the game by this skill would take the zeroed record for a fault, or a record wrongly kept for correct.
- **Evidence:** D-1531; `tests/sim/journey-practice.test.mjs`, „a death of a … that takes all practice zeroes „Najdalej z powrotem” alone”, passes; a search of the skill for „takes all”, „resurrection” and „Najdalej z powrotem” finds no mention of the zeroing.

## Minor (all inside the task)

1. `.claude/skills/loop2-play/SKILL.md:208-209` (and the `.agents` copy): „A journey that has already ended cannot be composed, since the load refuses its shape” is not true as written. Executor 7 composed two returned journeys (its cases B and C) that loaded, and `tests/sim/saved-game-records.test.mjs` and `tests/view/journey-end-window.test.mjs` save and load ended ones. The load refuses only ends whose fields disagree. Slice 11. Worth correcting together with I2.
2. Same section, lines 194 and 201-202: „Practice is paid at the return alone” leaves out the carrying to a new version, and „„Kup” … works … for the whole journey” leaves out that a manual map run going on refuses it (D-200).
3. `src/browser/sim/types.ts:969-970`: a doubled `/**` above `practiceFrom`, left by merge `71e99b97a`.
4. `foundations/decisions.md`, D-201 *Verification*: the former list of what tests check was replaced by the journey's test alone and „An agent compares a change with the rest”. The tests of the words, the roles and the absence of the line of a map run still stand (`tests/view/world-area.test.mjs:249-251, 687-707`, `tests/view/character-skills.test.mjs:223-237`), so the entry now presents tested parts as compared by hand. No part lost its test. D-200 *Verification* likewise names two of the many tests that cite it.
5. `src/browser/sim/branch-ranks.ts`, `buyBranch`: at a journey going on, only the faults of the journey are judged anew. Marks kept beside a program from an ended and closed map run of the same character (`state.ruleFaults`) are not, which the former path did. By reading only: nothing wrong is shown, since `standingMarks` finds the faults anew at each showing, but the stale entry stays in the saved game until the next judging.
6. `guidelines/coding-browser-module.md`, the passage on „Kup” and „Cofnij” of the screen Postać: it first says both buttons follow `purchaseOpen`, then that „Cofnij” follows `takeBackOpen`, in one line several times longer than those around it.
7. `guidelines/styleguide-browser-view.md`: a doubled blank line after the added bullets of Siedziba, Postać and Mapy.
8. `tests/sim/closed-outings.test.mjs:303-304`: the marker quotes D-546 „its practice paid”, while the test takes the path of a reset and asserts no practice; neither title nor marker says it is the reset (D-1530). From the review of slice 8, still at the head.
9. `src/browser/sim/carried-outings.ts`, `carriedTravel`: a journey going on in a document of version 50 or 51 raises no record, since those hold no distance, while D-546 says „with both records raised” with no exception. The plan chose the behaviour and a test states it; the sentence of D-546 lacks the exception. From the review of slice 8.
10. `src/browser/sim/carried-closing.ts:~480`: no test separates `journey.run?.characterId` from the character the closing counts, which differ only in a damaged document with the character in two outings. The behaviour is right. From the review of slice 8.
11. `tests/sim/carried-versions.test.mjs:1498-1514`: cites „Both records stay with the character…” (D-1531) on documents that hold no record, so it cannot see that sentence broken; `carried-journey.test.mjs` and `carried-team.test.mjs` can. From the review of slice 12.
12. Two tests weakened by the merge with the attacks of the lands: in `tests/sim/journey-practice.test.mjs`, „a blow of a fight counts by the same rule”, the built fight lacks `tilesToCamp`, so the game could not hold it; in `tests/sim/saved-game-records.test.mjs`, „a span of many minutes raises „Najdalej”…”, the spans after a death do nothing (`nobodyAttacks(t)` restores them). From the first merge review.

Closed since its review: the Minor of slice 2 („Najdalej” through the death that takes all practice) is held by `journey-practice.test.mjs` for a journey, a map run and a loop.

