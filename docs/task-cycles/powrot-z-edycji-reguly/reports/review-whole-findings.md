# Findings of the review of the whole change (head 5c795a486)

The reviewer's words. Probe of finding 1: `reports/review-whole-hidden-return.test.mjs`.

## Important (blocking)

### 1. An editing left open on the hidden screen Programy scrolls the screen of the map run

- **Slice:** none, no plan.
- **Place:** `src/browser/view/list-return.ts`, `gone` (and `closed`) and the layout effect that scrolls; called from the layout effect of `src/browser/view/open-rule.ts`.
- **What is wrong:** Programy is built once and only hidden while another screen shows, so an editing left open there stays open. The player goes to the map run, deletes the same rule in the copy and presses „Zapisz w programie”. The saved program changes, the hidden panel finds its rule gone and calls `back.gone`, and the effect measures a list that is not drawn: its `getBoundingClientRect().top` is 0. It then scrolls the window by `0 - listTop`, and may scroll again with `toMiddle`. The window is the one the player sees, on the other screen.
- **Why it matters:** a press of „Zapisz w programie” throws the page to another place, the very complaint the task sets out to remove. The base does not do it, so the change brings it in. It takes an editing left open on Programy and the deletion of that rule, or by the same code of its group, saved from the run.
- **Evidence:** `reports/review-whole-hidden-return.test.mjs` (command at its use below), real Chromium. Position of the page before and after the press:

| Layout, button's place in the window | Head, editing left open | Head, no editing left open | Base, editing left open |
|---|---|---|---|
| computer, 150 px | 134 -> **0** | 134 -> 134 | 134 -> 134 |
| phone, 300 px | 746 -> **448** | 746 -> 746 | 746 -> 746 |
| phone, 500 px | 546 -> **448** | 546 -> 546 | 546 -> 546 |

  The recorded calls of `window.scrollBy` on the head were 825 px (computer) and 995 px, then -396 px (phone), and none in either control. In other positions of the button the page ends in the same place with and without the fault, since the browser moves it at the press anyway.
- **What would settle it:** the return scrolls and moves the focus only where the list is drawn, with a test that has the panel hidden as its rule goes.

### 2. The colour and thickness of the deletion line are held by nothing, though a test says it holds them

- **Slice:** none, no plan.
- **Place:** `tests/view/rule-return.test.mjs`, the last test, "the frame and the line stand in accent, 2 px thick, …"; `src/browser/program-panel.css:606`, `.change-line::before`; D-1221 in `foundations/decisions.md`.
- **What is wrong:** D-1221 says "a line of the same colour, thickness and time stands in its place, thicker than the line between two rows". The test asserts for the line only its height of 0 and its animation. The colour and thickness stand on `::before`, which the helper `declared()` does not read. No other test names them, and *Verification* of D-1221 does not say they are unchecked. The same holds for the use D-499 gains, `accent` in the place of what was deleted.
- **Why it matters:** a part of a binding sentence without an invariant, a test or a mention is Important (WAY-419), and the test's name and its comment "Breaks: a mark in another colour or thickness" tell the reader the opposite.
- **Evidence:** in a copy I changed line 612 of the CSS from `border-top: var(--bar-width) solid var(--accent);` to `border-top: var(--frame-width) solid var(--warning);` and ran `node --test --test-concurrency=2 tests/view/rule-return.test.mjs`: 25 pass, 0 fail, exit 0. The line is right today: Chromium gives 2 px, `rgb(232, 168, 56)`, height 0.
