# fix-whole — obraz-obozu, the fix of the review of the whole change

- **Status:** done with concerns (the seated mage in its starting robe, see finding 2)
- **Range:** `e7caac021..0a72bd54a`, not pushed.

## Commits and files

- `0a36f7eb5` fix: :bug: seat an idle or stopped character of the camp with its legs stretched out
- `13b472917` fix: :bug: keep the marks of neighbours out of the close-up of the camp
- `ed372dd58` fix: :bug: give the focus to the pressed character of the camp without scrolling the page
- `0a72bd54a` docs: :memo: let the camp picture read reduced motion and the state of its pictures (D-04, D-532)

| File | + | - |
|---|---|---|
| `foundations/decisions.md` | 10 | 22 |
| `guidelines/styleguide-browser-view.md` | 4 | 6 |
| `guidelines/testing.md` | 1 | 1 |
| `src/browser/sim/data/camp-scene.ts` | 11 | 8 |
| `src/browser/view/camp-canvas.ts` | 6 | 2 |
| `src/browser/view/camp-scene.ts` | 7 | 1 |
| `src/browser/view/camp-view.tsx` | 6 | 2 |
| `tests/view/camp-canvas.test.mjs` | 22 | 0 |
| `tests/view/camp-view.test.mjs` | 61 | 1 |
| `tests/view/tutorial-step.test.mjs` | 1 | 1 |

## Findings

**5 (blocking) — fixed.** D-04 names the camp picture of Siedziba (D-1690) beside the scene for the setting for reduced motion. D-532 says the camp picture also draws from whether its pictures have loaded and whether the browser can draw them. The styleguide sentence says "tylko scenie i obrazowi obozu w Siedzibie". Because D-04's binding sentences changed, its *Verification* lost the earlier `tests:` clause, as the decisions' template requires; the part of that clause that no line `decision:` holds (the memory of the tutorial's hints) moved to the unchecked part. The pairs of examples are unchanged. Both *Rejected* fields say `unknown` for the added words. The comment in `tutorial-step.test.mjs` that said "the scene only" is corrected.

**Minor 1 — fixed.** `tests/view/camp-scene.test.mjs` and `camp-pictures.test.mjs` stand in the *Files* of the integration test.

**Minor 2 — fixed in part.** `CAMP_SITTING` now stretches both legs along the ground (`straight`, one quarter turn) in place of the crouch. Because the hand then lies low, the weapons got their own poses (level ahead raised 2 px; club and pickaxes behind). The cook and the craftsman are clearly lower than standing and read as seated. The mage drops only about 3 px in any leg pose I tried, since the box of its upright torso (the robe) fixes its height; its legs stick out forward a few pixels above the hem. It reads as seated by the legs, not by the height. A lower mage needs new part drawings, which is beyond this finding. `CAMP_PICTURE.figure.sitting` stays 31: the mage's hat still reaches it; the cook (28) and craftsman (25) stand lower in the shared box, so their exclamation marks float a little higher. The craftsman's resting arm reaches 2 rows under the ground line.

**Minor 3 — fixed.** Each mark carries its character (`over`), and the close-up paints only the chosen one's. Styleguide rule rewritten with the reason that the close-up shows neighbours. Test: "the close-up holds the mark of the chosen character and of no other".

**Minor 4 — fixed.** `pressAt` moves the focus to the control of the character taken. Assertion added to the press test of `camp-view.test.mjs`.

**Minor 6 — fixed.** The second exception to the touch target is a short sentence with `(D-396, D-1691)`; the flashing rule now speaks of the close-up and refers to D-1690 for the picture.

**Minor 7 — fixed.** The hand-over calls `focus({ preventScroll: true })`, as does the focus of Minor 4. Asserted in the „›” test. Not tried by scrolling in a browser.

## Parts and their checks

- D-04, the setting read for the camp picture: `camp-view.test.mjs`, "the picture stands still where the system asks for less motion" and "... moves where the system asks for nothing" (lines `decision:` D-04 and D-1690).
- D-532, the camp picture drawing from whether its pictures have loaded and can be drawn: `camp-canvas.test.mjs`, the painting once the pictures have come and the two cases "writes one line and leaves the canvas clear".
- D-04 *Verification*, unchecked: whether the game runs in the browser, the shape of the simulation's functions that pass game time, how the view uses the game state, the memory of the page for the tutorial's hints. The first three were unchecked before; the fourth had only the description, no line `decision:`.

## Checks

All test runs went through the shared queue, one file at a time, `npm test -- <file>`.

- `tests/view/camp-view` 21/21, `camp-canvas` 11/11, `camp-scene` 9/9, `camp-pictures` 3/3, `camp-choice` 22/22, `camp-figures` 18/18, `tutorial-step` 41/41, `headquarters-screen` 75/75, `tests/sim/camp-scene-data` 3/3: exit 0.
- `tests/quality/test_styleguide_length.py` and `test_function_and_file_size.py`: exit 0.
- `npm run typecheck`, `npx eslint` and `npx prettier --check` on the changed code and tests: clean.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors, 0 warnings.
- Failed runs on the way: `camp-pictures.test.mjs` exit 1 with bent arms (weapons over the face, spear half hidden) and again with straight arms before the weapon poses (craftsman's weapons under the ground); passes on the final code. One command giving nine test files at once printed no matching line; I did not look for the cause and ran them one by one.
- The new tests were written after the code and were not seen failing against the old code.
- Not run: the full suite, `tests/browser/`, `npm run drawings` (CI's run covers the first two).

## Own-work check

Most at risk: the new pose breaking what D-832 asks of a weapon (face, hand, ground), and still reading as standing. Check: `camp-pictures.test.mjs` over every weapon, pickaxe, outfit and figure (passes, after the two failures above), and the six screenshots from the built game: seated figures read as seated.

## Screenshots

Taken again from the built game (local start, headless Chromium, made-up names, `example.test` accounts), all six; branch `loop2/obraz-obozu` of `mariusznazar/screenshots`, commit `6f6479d6d1d8769e5a2460a3cc37789f27dd8350`. States composed by `reports/executor-9-compose.mjs` (`shot`, `dark`, `dozen`, `lone`).

- `![Camp with a burning fire and several actions](https://github.com/mariusznazar/screenshots/blob/6f6479d6d1d8769e5a2460a3cc37789f27dd8350/loop2/obraz-obozu/camp-burning-fire.png?raw=true)`
- `![Camp with the fire out and stopped work](https://github.com/mariusznazar/screenshots/blob/6f6479d6d1d8769e5a2460a3cc37789f27dd8350/loop2/obraz-obozu/camp-fire-out.png?raw=true)`
- `![Twelve characters on a phone](https://github.com/mariusznazar/screenshots/blob/6f6479d6d1d8769e5a2460a3cc37789f27dd8350/loop2/obraz-obozu/twelve-phone.png?raw=true)`
- `![Closer view on a computer](https://github.com/mariusznazar/screenshots/blob/6f6479d6d1d8769e5a2460a3cc37789f27dd8350/loop2/obraz-obozu/closeup-computer.png?raw=true)`
- `![Closer view on a phone](https://github.com/mariusznazar/screenshots/blob/6f6479d6d1d8769e5a2460a3cc37789f27dd8350/loop2/obraz-obozu/closeup-phone.png?raw=true)`
- `![One character at work, the rest on maps](https://github.com/mariusznazar/screenshots/blob/6f6479d6d1d8769e5a2460a3cc37789f27dd8350/loop2/obraz-obozu/one-at-camp.png?raw=true)`

The first phone screenshot of the close-up failed on one start (the page stayed on the login card after five accounts made in a row; guess: the limit on registration attempts) and was taken on a new start. The browser's console was not saved under `.runs/checks/`.

## Choices (way rejected; cost if wrong)

- Legs stretched forward with arms hanging (rejected: bent arms, which put weapons over the faces; knees drawn up, which reads as holding boots). A change of one data object.
- The mark carries `over` on its item (rejected: a new item kind, which changes the existing assertions on kinds).
- `preventScroll` only on the two focus moves the findings touch; „✕” still scrolls to its control.
- D-04's sentence extended in place (rejected: a separate decision for the camp picture's sources).

## Reaches beyond the dispatch

- I listed `reports/` and read `reports/executor-3-report.md` and `reports/executor-9-new-game-probe.js`, which the handoff does not name; I used the first only to learn how the sitting pose was measured (the robe fixing the mage's height, which I also saw in my own renders).
- Code and tests beside the findings: `scene-figure.ts`, `figure-canvas.ts`, `worn-layers.ts`, `ready-hands.ts`, `movement-legs.ts`, `page-watch.ts`, the camp tests, `figure-pixels.mjs`; the `loop2-play` skill, to start the game.

## Defects left uncorrected

- `foundations/decisions.md`, D-1690 and D-1691, *Verification*: they say that no invariant and no test checks what the picture shows (D-1690) or any part of the decision (D-1691), while tests with lines `decision:` for both stand in `tests/view/camp-*.test.mjs` and `headquarters-screen.test.mjs`.

## Working copies

`.runs/fix-whole/` (pose and search scripts, composed states, screenshot scripts and images, the clone of the screenshots repository) and `.playwright-cli/` of the worktree. Both removed. The local starts are stopped; `.runs/local-start/` holds what the start script makes itself.

## Other places that state what changed

Searched the files git lists, without `.the-way`, for `scene only`, `only the scene`, `tylko scenie`, `for the scene (D-317)`, `for the scene alone`, `bez strzałki`, `without the arrow`, `jedną, wybraną`. Changed: the styleguide sentence, the comment in `tutorial-step.test.mjs`, the header comment of `camp-canvas.ts`. The other hits speak of other things (`scene-picture` and `scene-timeline` tests, `react-tutorial-step.tsx`, two other decisions) or quote D-04's start, which still stands. Code taken over: none.

## Unread material

`guidelines/testing.md`: read the recipes of the unit and integration tests only. `guidelines/styleguide-browser-view.md`: the rules around the findings only, as the handoff gives.

## Searches not found or unclear

none
