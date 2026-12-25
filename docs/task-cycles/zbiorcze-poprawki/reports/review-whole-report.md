FAIL 57cc1122af99d905db1eb63058ea3149a77ebc3c

Range `b4980988..57cc1122`. Findings: 0 Critical, 1 Important (blocking), 6 Minor within the task, 3 out of scope.

## Critical

None.

## Important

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

## Minor

Within the task:

- **M1.** `src/browser/run-screen.css`, `.end-window` in the phone layout (slice 6). With a long notice of a carried game standing above the screens (D-286) and a map that opens three or more others, at 360 × 640 the report shrinks to 24 px (125 px before the change) and the buttons end at 669 px, past the frame of the window, which ends at 624 px, and past the screen; the last button is drawn outside the frame. The window has no least height, so the room above it is taken from the report without a limit. Minor, since the state is rare, „Zamknij” ends it, the page still scrolls to the buttons, and before the change they ended lower still (770 px). With no notice or a one-line one the buttons end at 623 px and the report is 189 and 104 px high (125 px before in both). Evidence: `reports/review-whole-probe-end-window.test.mjs`, run from `tests/browser/` of a built checkout; it puts the notice into the page by hand, with the class names of `page-sentences.tsx`.
- **M2.** `foundations/decisions.md`, *Verification* of D-481, D-340, D-831 and D-370 (entries; the tests came in slices 4, 6 and 7). They say no test checks parts that tests of this change now cite with `decision:` lines, in `tests/sim/clothing.test.mjs`, `tests/view/chronicle-entries.test.mjs`, `tests/view/scene-fight-plan-changes.test.mjs` and `tests/view/end-window.test.mjs`. The return step, which runs after this review, has the task of taking them out; it is listed so that it is not missed.
- **M3.** `src/browser/sim/data/scene.ts:370-374` (slice 1, from the review of slices 1 and 2). The comment says the mage stands "at the fibre as far right as that lets it"; the test of the props also passes with the mage farther right, so the sentence is untrue.
- **M4.** `tests/view/layout-rules.mjs:64-78` and `tests/view/scene-landscape.test.mjs` (slice 1, from the same review). The left bound of the figures moved from column 2 to 6, while the character at the fibre fills columns from 5 as it gathers and from 4 as it runs, so a wall could cover the edge of its cloak and no test would tell.
- **M5.** `foundations/decisions.md`, D-379 *Verification* (from the same review). "some prices of the branches" does not name which prices no test checks.
- **M6.** `src/browser/run-screen.css`, the comment above the phone rule of `.end-window` (slice 6). "the 220 px the window once reserved less those 16 px" tells the history of the code, against `### Comments` of `guidelines/coding.md`.

Out of scope, outside the task:

- **O1.** Outside the task: in the fox's dodge (pose 5) the paws lift while the sign at the paw stays on the ground (side observation of the executor of slice 1).
- **O2.** Outside the task: `away-report.ts` keeps a `MINUS` constant of its own beside the new `withMinusSign` of `body-row.ts`.
- **O3.** Outside the task: `D-481 "The break of a shield gives no event…"` is cited in `tests/sim/shield.test.mjs`, which looks only at the record of the fight. The absence of the event is checked, but in `tests/sim/encounter-gear.test.mjs`, with no `decision:` line.

The concern of the executor of slice 3 about the test of the throw to the left is no finding: the test checks that no piece lies under reduced motion.

## Declined to judge

- The look of the chosen fibre and herb, the fog of the ravines, the colours and the movements in motion: I judged the numbers and the code, not the picture.
- That the 220 px and the 80 px of the task were measured with the warning beside „Restart” at 360 × 640: my probe had no such warning.

**Parts neither checked nor named:** none

## Checks run

Tests, size, tokens, sprites, types, lint and format ran in the copy of `57cc1122`.

| Command | Exit code |
|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree) | 0: 0 errors, 0 warnings |
| `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree) | 0 errors |
| `git -C .the-way rev-parse HEAD` against the pin | the same |
| `python -B .the-way/task-cycle/change_file_sizes.py b4980988 57cc1122` | 0 |
| `npm run build`, head and base | 0, 0 |
| `node --test --test-concurrency=2` over the scene, chronicle, end-of-run window, body row, map and clothing tests of `tests/view` and `tests/sim` | 0: 1393 pass, 0 fail |
| `test_function_and_file_size.py` | 0 |
| `test_browser_view_token_values.py` | 0 |
| `test_sprite_file_content.py` | 0 |
| `npm run typecheck`, ESLint, Prettier `--check` | 0, 0, 0 |
| `python -B -m unittest test_local_start_access.StartAttempts` | 0: 5 tests |
| `node --test --test-concurrency=1 tests/browser/end-window.test.mjs` | 0: 4 pass |
| `node --test --test-concurrency=1 tests/browser/screen-layout.test.mjs` | 0: 28 pass |
| `reports/review-whole-probe-counter.mjs`, base and head | 0, 0: shows I1 |
| `reports/review-whole-probe-end-window.test.mjs`, base and head | 6 pass each; it measures and asserts nothing: shows M1 |

## Checks not run

- `npm test`: the dispatch forbids the whole gate locally.
- The other tests of `tests/sim`, `tests/view`, `tests/browser` and `tests/invariants`, the real local starts of `test_local_start_access.py` among them: left to the gate.
- `progression`: the task does not require it. That balance results stay the same I judged by reading only: the states a map run returns are unchanged and no file of `balance/` reads `pieceBroke`.
- A walk through the running game for points 3 to 8 of the task: not made.

**Check commands longer than 15 minutes:** none.

**Reaches beyond the dispatch:** none. Local starts and a headless Chromium of the browser tests, on 127.0.0.1.

**Working copies:** git worktrees `.runs/review-whole/head` (`57cc1122`) and `.runs/review-whole/base` (`b4980988`), removed with all else in `.runs/review-whole/`.

**Unread material:** of the index of my selection I read whole all 93 decisions it lists in full, and the other 434 by heading or not at all; I wrote that index late, after reading the diff. I read the *Verification*, *Rationale* and *Rejected* only of the entries the change alters and a few beside them. Not read whole, though the method asks it: `guidelines/styleguide-browser-view.md` (only the parts on the changed places), `guidelines/testing.md` past line 155, `guidelines/coding-node-script.md`, `guidelines/coding-python-script.md`, `guidelines/coding-saved-game.md`, the skills `loop2-play` and `loop2-scene-art`, the glossary, and the invariants other than the 13 that touch the changed parts.

**Searches not found or unclear:** no test of a dodge that hurts the creature in the scene (`dodge` and `Kontra` searched in the fight and turn tests of `tests/view`).
