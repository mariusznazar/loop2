PASS a1b81330e1c6e2eeea4f7b5f459b63673ab5f580

# Reading of D-276 against the browser tests and the changed Verification examples

D-276 was read whole: binding text, relations, Verification, rationale and rejected alternatives. By reading only; no test and no browser ran.

## Findings

**Critical:** none. **Important:** none.

**Minor**

1. `tests/browser/screen-acts.test.mjs:157`. The test's name says that a screen "keeps each tab in sight". D-276 lets a bar whose tabs do not fit scroll sideways, so a tab may lie beyond the edge, and the test itself allows that: `tabsScrolled` leaves such a tab out and `assertBarInSight` asks for one tab in sight at least. The name promises more than the decision asks and the test checks. "keeps its bar of tabs on top and each tab in sight open to a tap" would say what it checks. The checks themselves do not contradict D-276.

## screen-acts.test.mjs

- The quote at line 158 stands word for word in D-276.
- `barScrolled` expects the bar where the content carries it, and at 0 once the content would carry it out: "stays at the top of the window while the content under it scrolls". The height of the bar's own start and a bar below the window are allowed for, which D-276 leaves open.
- Tabs are found by the bar and its buttons and the chosen one by `aria-pressed`, not by `role="tab"`; no arrow key is used.
- The test taps tabs in the part of the bar that is in sight, so it does not demand that all fit. The fade over a tab takes no pointer (`src/browser/styles.css`, `.tab-bar-fade`), so it is not counted as lying over it.
- The tests of the focus and of the dragged rule touch nothing D-276 settles.

## screen-layout.test.mjs

- `ALLOWED` lets `div.tabs` scroll sideways on every screen and names D-276, which gives that to any bar whose tabs do not fit. The page itself may not scroll, as D-276's rationale says.
- The walk opens the tabs one by one, in both layouts, and treats the switch of the login card as tabs. Both agree with D-276.
- The measure does not see a bar wrapped to a second line, one of D-276's violations. D-276 leaves that example to an agent, so this is no contradiction.

## Changed Verification examples of foundations/decisions.md

- D-75 ("the tabs on top and open to a tap while a screen scrolls") and D-88 (the scrolling of a screen under its tabs) repeat D-276's rule.
- D-396 ("no frame scrolling to the side save the two the decision names") keeps the bar of tabs as an exception; its example of the four tabs of Wiedza equals D-276's.
- D-81, D-83, D-85, D-89, D-405, D-417, D-690 and D-691 say nothing of tabs.
- D-276 is not changed by the diff, and its own Verification stays true: the browser tests hold more of it than it lists, and take nothing from the part it leaves to an agent.

## Unread material

none

## Searches not found or unclear

none
