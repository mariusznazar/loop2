PASS cf270113b11d4c2f2c78399d027d130d17c9add0

Whole-change review, range `31fa7b9856d15b7f478503dd35e359389e062ca4..cf270113b11d4c2f2c78399d027d130d17c9add0`.

## Findings

### Critical

None.

### Important

None.

### Minor

1. **A button of the tutorial window can take the keyboard's focus outside the visible page.** Within the task; from no slice.
   - Place: `windowSpot` in `src/browser/view/controls/react-tutorial-window.tsx`, with `goRound` in `src/browser/view/controls/tutorial-reach.ts`.
   - What is wrong: the window is put below the sentence of a loss, with whatever height is left. When the sentence fills the phone's screen, that height is close to nothing, and the window stands at or below the lower edge. Tab then focuses „Pomiń samouczek” and „Pokaż mi ekran”, but nothing scrolls the page to them.
   - Why it matters: until the player scrolls, the focused button and its ring cannot be seen. It does not block: the acceptance criterion asks that the player can still get to „Zamknij” and to the buttons of the hint, and the player can, as measured below. It needs a sentence of about 1000 characters together with the window of the first map run.
   - Evidence, page area 360 x 740, text of the sentence replaced in the page by a long one:
     - about 1000 characters: sentence ends at 714, window 722-752, focused „Pomiń samouczek” 713-761. After three presses of the down arrow the window is 642-732 and the button 669-717, in full view.
     - about 2900 characters: window 1751-1781, focused buttons 1742-1790 with the page at scroll 0. The next Tab goes to „Zamknij”, scrolls to it, and from there both buttons are in view.
     - by touch, a drag over the dimmed page scrolls it; „Zamknij” came to 497-545 and a tap closed the sentence.
   - Probe: `reports/review-whole-probe-window-focus.txt`. It holds three functions for `playwright-cli run-code --filename`, each to be put in a file of its own: enter the first map run, lengthen the sentence, press the keys. It needs a save that loads with a sentence of a loss.

## Declined to judge

- Whether the four faults look right on a real phone with Android. I had Chromium at the size of a phone only.
- Firefox and Edge: not run. D-396 leaves them to a check by hand.

## Checks run

- `git rev-parse HEAD`: the reviewed head; `git status --short`: clean, before and after. `.the-way` stands on the pinned commit.
- `python -B .the-way/task-cycle/change_file_sizes.py 31fa7b98 cf270113`: 16 files modified, 544 lines more.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, no error, no warning.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `npm test -- tests/view/<name>.test.mjs` for `start-anew-window`, `tutorial-step-reach`, `tutorial-window`, `tutorial-step`, `shared-controls`, `accounts-screen`: exit 0 each.
- `npm test --` with `tests/quality/test_function_and_file_size.py`, `tests/invariants/test_browser_view_focus_outline.py`, `tests/invariants/test_browser_view_token_values.py`: exit 0 each.
- `npx prettier --check` on the changed files of `src` and `tests` and on `guidelines/styleguide-browser-view.md`: all match.
- By hand in Chromium, `playwright-cli -s=review`, on `npm run local`, with made-up accounts at `example.test`:
  - Reset window at 360 x 740 and 1280 x 720, on opening and after each of five ticks made one after another: the window is 8-732 and 8-712, its buttons 671-719 and 659-699, always on the screen. The fields scroll inside, nothing scrolls sideways, and the ring of a checkbox is not cut (screenshots looked at).
  - Step of the tutorial with a sentence of a loss at 360 x 740, short and very long: Tab goes „Pomiń”, „Dalej”, „Zamknij” and round; Shift+Tab goes back. Each stands in view with its ring, and the hint stands off the sentence.
  - Window of the tutorial with a sentence of a loss at 360 x 740: with the sentence as the game wrote it, the sentence is 116-210 and the window 226-725. The long cases are in finding 1. „Zamknij” by Enter gives the focus back to the window.
  - Switch of joined buttons under the keyboard: ring 2px with offset 2px over a 6px strip in the colour of the page.
  - Owner panel with its list request made to fail: „Spróbuj ponownie” by click and by Enter leaves the focus on the panel with no ring, when the retry fails and when it succeeds; the next Tab shows a ring on the first button.
- The author's screenshots: all 13 downloaded with status 200; I looked at two, the pace after the change and the step on the phone after the change.

One reading was discarded: the synthetic touch gesture of the browser's protocol scrolled nothing, with a hint or without one, so it says nothing about the game. The touch results above come from touch events sent one by one, which scroll in both cases.

## Checks not run

- The full `npm test`: the handoff leaves it out of this review.
- A mutation probe of the changed code: not made. The assertions were judged by reading; mutation testing by tool covers the simulation only (D-94), which this change does not touch.
- The step and the window with a sentence of a loss at 1280 x 720: not measured by me.
- The step of a later moment beside a sentence of a loss: judged by reading and by the tests on jsdom, which prove no real layout.
- A sentence of a loss that names many lost things: its length was made by replacing the text in the page, not by a save that produces it.

No invariant test was changed. No check took over 15 minutes.

## Reaches beyond the dispatch

- `npm run local` rebuilt the ignored `dist/`, which stays. The start was ended with `npm run local:stop` (one start stopped).
- In that start's own database, now removed: one account was given the privilege of the previous save and one the role of owner, with the repository's operator commands.
- The author's screenshots were fetched from their public address.

## Working copies

No worktree was made. Each of these was removed:

- `.runs/review-whole` (scripts, screenshots, logs)
- `.playwright-cli` (logs of my browser sessions)
- `.runs/local-start/53056-56355-4b43e5aa41b4d18a` (data of my local start)

## Unread material

**Unread material:** of the decisions of my index, 3 were read whole (D-482, D-529, D-536). Read in long excerpts with their binding sentences, not guaranteed whole: D-42, D-47, D-88, D-286, D-396, D-402, D-501. Bearing on the change and read only as their binding sentences in the index: D-40, D-499, D-528. Guidelines: `coding.md`, `testing.md` and `styleguide-browser-view.md` were read whole; `coding-browser-module.md` was read in parts that may leave a gap among its examples.

**Searches not found or unclear:** none
