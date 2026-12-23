# Findings of the review of the whole change (cf270113) — no blocking finding

## Minor, within the task

1. **A button of the tutorial window can take the keyboard's focus outside the visible page.** Within the task; from no slice.
   - Place: `windowSpot` in `src/browser/view/controls/react-tutorial-window.tsx`, with `goRound` in `src/browser/view/controls/tutorial-reach.ts`.
   - What is wrong: the window is put below the sentence of a loss, with whatever height is left. When the sentence fills the phone's screen, that height is close to nothing, and the window stands at or below the lower edge. Tab then focuses „Pomiń samouczek” and „Pokaż mi ekran”, but nothing scrolls the page to them.
   - Why it matters: until the player scrolls, the focused button and its ring cannot be seen. It does not block: the acceptance criterion asks that the player can still get to „Zamknij” and to the buttons of the hint, and the player can, as measured below. It needs a sentence of about 1000 characters together with the window of the first map run.
   - Evidence, page area 360 x 740, text of the sentence replaced in the page by a long one:
     - about 1000 characters: sentence ends at 714, window 722-752, focused „Pomiń samouczek” 713-761. After three presses of the down arrow the window is 642-732 and the button 669-717, in full view.
     - about 2900 characters: window 1751-1781, focused buttons 1742-1790 with the page at scroll 0. The next Tab goes to „Zamknij”, scrolls to it, and from there both buttons are in view.
     - by touch, a drag over the dimmed page scrolls it; „Zamknij” came to 497-545 and a tap closed the sentence.
   - Probe: `reports/review-whole-probe-window-focus.txt`. It holds three functions for `playwright-cli run-code --filename`, each to be put in a file of its own: enter the first map run, lengthen the sentence, press the keys. It needs a save that loads with a sentence of a loss.

