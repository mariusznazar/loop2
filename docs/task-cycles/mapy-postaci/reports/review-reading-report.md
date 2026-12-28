PASS 39579169f7720b9870a7e10c61135344d53ff6f3

This closes the gap named in `review-whole-report.md`, section "Unread material". Reading only, no tests. The change was held against what is listed below, at the head above. Critical: 0. Important: 0. Minor: 0. Out of scope: 0.

## What was read

- **The index of the selection**, 80 decisions in full and 335 by heading, written anew at this head with the sections and decisions of the first review. Now read: the binding sentences from D-332 to the end of the part listed in full, so D-389, D-502 to D-506, D-533, D-986, D-1000 and D-1013 to D-1015 too. Read again: those of the shared controls, roles, tabs and accent (D-40 to D-48, D-272 to D-279, D-395, D-407, D-408, D-421, D-499 to D-501, D-507, D-508, D-514, D-535), and D-325 and D-331. All 335 headings had been run through before the first report.
- **Opened whole in this reading:** D-53, D-504, D-505, D-506, D-533, D-986. D-54, D-149, D-327, D-489 and D-501 are now whole as well.
- **The invariants of `browser-view`:** all 48, whole.
- **The two commits after the fix, `328f7fc82..39579169f`:** the diff was read, since the first line names this head.

## What it was held against

- **D-501**, no switch of joined buttons made by one screen for itself: the switch is a row of the shared button selected in its group (D-44), not joined buttons, so it holds.
- **D-40, D-279**, `selected` for a chosen value and `accent` for the place the player is at: the picked button is framed in `selected`. Holds.
- **D-499**, `accent` only in the uses it names: „da wprawę” is a further use, and D-1014 narrows D-499 for it. Holds.
- **D-272**, where a picture and a short label may stand: the change added the button of the switch and „da wprawę” there. Holds.
- **D-505, D-506**, a character that takes no pick, and judging for the picked character alone: the pick of the card passes on through the same `pickAfter`, so neither is changed.
- **D-327, D-986**, the page of a map: its tag still speaks of the team, and D-1013 binds the tabs alone. No conflict.
- **D-149**, padlocks: they stand as for the team, as D-1014 says.
- **D-504, D-533, D-502, D-503, D-389, D-1000, D-53, D-54:** nothing in the change touches what they bind, and the switch keeps the order of D-54.
- **The invariants:** by reading, none is broken. `design-token-contrast` names the mix of `text-secondary` that the dimmed new circle uses, and derives from D-1014. The new view files name no map, item or archetype (`content-identifiers`).
- **The two later commits:** the unchecked parts dropped from the *Verification* of D-134 and D-1013 now have tests in `tests/view/maps-who.test.mjs`, and D-1014 names more of what no test holds. The comment in `send-lines.ts` says what the code does. The tests were read, not run.

## Unread material:

- D-396 and D-446: their *Rationale* and *Rejected*. D-287, D-440, D-482, D-520, D-521: the same.
- The other decisions of the index listed in full: read as the index gives them, their binding sentences and *Scope* alone.
- The 335 decisions listed by heading: their questions alone, but for D-287, D-440, D-482, D-520 and D-521.

## Working copies

- `.runs/review-reading` held the index and the extract of the invariants. Removed.

## Searches not found or unclear:

none
