# Slice 2: points 3 and 4

**Status:** done with concerns. The one concern is how the sheet looks under a standing step (walk, side observation).

## For the description of the merge request (point 4)

Point 4 was reproduced in the running game, in the phone layout. With the sheet „Autorzy grafiki” open on Siedziba, the first step of Siedziba („Samouczek · 1 z 3, Drużyna”) came when the earning loop stopped, scrolled the page (80 to 165 and on to 195) and the sheet closed. It is fixed: the sheet stays, and a scroll by the player still closes it.

| Panel | Hint | What came out |
|---|---|---|
| Credits (Siedziba) | step 1 „Drużyna” | closed the sheet before the fix; stays now |
| Credits (Siedziba) | step 2 „Skrzynka”, after „Dalej” | stays (walked after the fix only) |
| Chest, item sheet (Siedziba, tab Skrzynka) | step 1 | no step stands: the element it lights is hidden on that tab, nothing scrolls, the sheet stays |
| Wiedza, card (`#/wiedza`) | none | no step or window stood, the sheet stays; by the code Wiedza has no tutorial mark |

By reading code, not walked: step 3 („Pierwsza wyprawa”) scrolls through the same call. A window of the tutorial scrolls only when the keyboard focuses one of its buttons, not when it appears, and I found no way for one to stand over one of the three sheets, so the window is unchanged.

## Files and commits

- `0fcb2a46c087f25d6fb68283198fb72e9a21fce6` refactor (point 3): `src/browser/view/scene-actions.ts` +15 -9
- `5ec624d728e15f526de743f4f8de94c87382f2ab` fix (point 4):
  - `guidelines/styleguide-browser-view.md` +1 -1
  - `src/browser/view/controls/react-tutorial-step.tsx` +2 -1
  - `src/browser/view/controls/tutorial-reach.ts` +33 -2
  - `src/browser/view/over-screen.tsx` +5 -4
  - `tests/view/over-screen.test.mjs` +83 -1

Nothing pushed. `react-tutorial-window.tsx` of the slice's *Change* is untouched.

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/view/scene-fed.test.mjs` | 0 | 9 pass, after point 3 |
| `npm test -- tests/view/scene-picture.test.mjs` | 0 | 88 pass, after point 3 |
| `npm test -- tests/view/scene-props.test.mjs` | 0 | 14 pass, after point 3 |
| `npm test -- tests/view/over-screen.test.mjs`, test written first | 1 | 30 pass, 2 fail: „the scroll of the hint leaves the sheet: expected a true value, got null”; the second was a test of the window whose setup made no scroll („expected 1, got 0”), dropped for the reason above |
| `npm test -- tests/view/over-screen.test.mjs` | 0 | 31 pass |
| the same, mutation: player acts not heard | 1 | the test of a finger, pointer, wheel or key fails |
| the same, mutation: `scrollend` not heard | 1 | the test of the hint's scroll fails |
| `npm test -- tests/view/tutorial-step.test.mjs` | 0 | 33 pass |
| `npm test -- tests/view/tutorial-window.test.mjs` | 0 | 15 pass |
| `npm test -- tests/quality/test_styleguide_length.py` (through the heavy queue) | 0 | 2 pass; the file has 152907 characters |
| `npx eslint` on the five changed code and test files | 0 | |
| `npx prettier --check` on the changed code and test files | 0 | |

Not run: the full gate, the whole test directories and `foundation_check.py` (the limits of this computer and the slice's list; all tests run on GitHub).

## Own-work check

Requirement most likely not met: "a scroll by the player still closes it", since a mark that is never cleared would keep the sheet open for good. Checked by the two mutations above (each caught) and in the game by a wheel scroll after step 2, which closed the sheet.

## Walk

Point 3 alters no behaviour a user sees; the three scene test files hold the places. Point 4 was walked in headless Chromium, 360×740 with touch, on `npm run local`, on a composed state (a character in an earning loop that dies with no resurrection left).

| Case | By what | Verdict |
|---|---|---|
| Credits sheet open, step 1 comes | run before and after the fix | before: sheet closed; after: stays |
| „Dalej” with the sheet open | tap | step 2 stands, sheet stays |
| Player scrolls after the hint | mouse wheel | sheet closes |
| System asks for no motion (instant scroll) | emulated media, step 1 | sheet stays |
| Close the sheet while the step stands | tap on its „Zamknij” | sheet closes, step stays |
| Chest item sheet while the loop stops | tap, wait | no step, sheet stays |
| Wiedza card while the loop stops | tap, wait 75 s | no step, sheet stays |
| Side observation | screenshot of step 1 over the credits sheet | the step's dimming lies over the sheet too: the part over the lit team list is light, the part below it is dimmed, and the sheet covers part of the lit list |

What I did not check: a finger's drag as a player's scroll in the browser (the unit test fires `touchstart`, the walk used a wheel); a tap on the layer under the sheet while a step stands; a real phone; Safari or another browser without `scrollend` (there the mark should last until the player's next touch, pointer, wheel or key; read from the code, not run); step 3; the computer layout, which has no sheet.

Side observation explained: before the fix the sheet was gone by the time the player saw the step, so this look is new. It is what "the panel stays open" gives with the dimming as it is. Changing the dimming or the step's place would change the look of hints, which the task leaves out.

Screenshots: none kept or published (nothing is pushed by this slice).

## Reaches beyond the dispatch

None. The local server and the browser were started for the walk and stopped.

## Working copies

`.runs/executor-2/` (compose script, walk scripts, logs, screenshots, a backup of `tutorial-reach.ts` for the mutations), three logs `.runs/executor-2-scene-*.log`, `.playwright-cli/` and `.runs/local-start/` (the local server's test data), all in the worktree: removed.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' ':!tests' | xargs -0 rg -U -i` for texts on a sheet closing at a scroll, `besideFed` and `window.scrollTo`, and earlier `foundations/decisions.md` for scroll together with a sheet.

- Changed: the sentence of the styleguide's rule „A block over the screen closes where the click lands”; the module comment of `over-screen.tsx`; the module comment of `tutorial-reach.ts`; the doc comment of `goalOf` in `scene-actions.ts`.
- Changed in the head comment of `tests/view/over-screen.test.mjs`.
- No decision states the scroll that closes a sheet; none changed, none added.
- Repeats: none taken over.

## Unread material

`plan.md`: only the passages the handoff names. None other.

## Searches not found or unclear

None.

## Choices

- The mark of a hint's scroll lasts until `scrollend` or the player's `touchstart`, `pointerdown`, `wheel` or `keydown`. Rejected: a flag around the `scrollTo` call (the scroll is smooth and its events come later); comparing scroll positions (breaks when the page changes height during the scroll). Cost if wrong: where `scrollend` never comes, a later scroll made by code alone leaves the sheet open.
- While the mark stands, the sheet ignores every scroll in the document, a scrolling box outside the sheet too. The span is the length of one smooth scroll.
- The helper lies in `tutorial-reach.ts`, which already holds what tells a hint from the player for the blocks. No new decision.
- The window of the tutorial keeps its own `window.scrollTo`. Rejected: marking it too, with a test of a state the game does not reach. Cost if wrong: a sheet would close at a keyboard focus in a window.
