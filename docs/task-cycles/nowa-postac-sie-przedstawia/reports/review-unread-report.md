PASS 8a809712699dea15e0a6f81de5294a548855ca68

Closing of the gap named under Unread material in `reports/review-whole-report.md`: the eight decisions bearing on the change that I had not read whole. All eight are read whole now, on this head. None changes the verdict. No new finding. Numbers below are those of this head: D-1019 is the window of an archetype, D-1020 the rules the character will not carry out.

## The decisions against the change

| Decision | What it asks here | The change |
|---|---|---|
| D-39, signal colours | `warning` says that something is not carried out, stands as text and in no bar of progress | The sentence, the lines and the note of the phone's bar stand in `warning` as text (`maps-screen.css`, `.send-card-unusable`, `.maps-phone-bar-unusable`). A rule not carried out is that meaning. The phone's bar is no bar of progress. |
| D-40, neutral roles | A window of the tutorial stands on `panel` framed in `accent`; a new use of a grey takes the grey of its meaning | The window of an archetype is the shared window, so it takes both. The change adds no neutral role and no background; the figure stands on the window's own ground. |
| D-42, accessibility | Contrast of the four WCAG criteria; no flash; what lies under a window keeps no threshold | `warning` on `panel` is a pair the contrast invariant holds. The figure moves in its standing frames, a small area with no flash. |
| D-44, shared controls | Every button and window control from the shared ones | The window, its „Rozumiem” and the buttons of the card and the bar are the shared ones. The change makes no control of its own; the list of rules is text. |
| D-88, real browser events | Events, focus and drawing checked by hand; no test on an imitation offered as proof of them | The author walked the window, the card and the bar in Chromium. The new tests say in their headers what jsdom does not prove. The fix after a reload was not walked, as the review of the fix says; it is logic of the tracker, which D-88 lets a test prove. |
| D-289, greyed cells of the rule panel | „robi to {archetyp}”, „gałąź niewykupiona” and „wygaszone na tej mapie” in their words and order | The words of the pick come from `cellTaughtElsewhere`, which the change leaves as it was, and `actionOutsideReason`, whose inner part the change rebuilt with the same causes in the same order. The card follows the order of D-310, as D-1020 says, not that of the cell. |
| D-440, remembered judging | The judging beside the list „Program”; what erases it | The mark stands where it stood; the new lines come after „Wejdzie: …” and the warnings. The change erases no judging and stores none. |
| D-445, figure of the character | The figure at twice the size, moving by CSS, no control, hidden from readers of the screen, no text on it | The window draws the same component with no gear. It keeps all of these; the only change of it is that `gear` may be null. The place in the window is given by D-272. |

## Findings

Critical, Important, Minor: none.

## What else on this head I looked at

- Commit `4ea2c9ea3` shortens the examples in Verification of D-329 and adds a test that neither the card nor the bar speaks of the rules with no character to pick. The roles taken out of the examples (the frames of the card and of the picked tile, „Wejdzie: …”, the main buttons, the action of a section) are held by tests in `tests/view/send-card.test.mjs` and `tests/view/shared-controls.test.mjs`, so no part lost its guard.
- The renumbering: every place in `src`, `tests` and `guidelines` that names D-1018, D-1019 or D-1020 names the right decision; D-1018 is now main's, on the pick of a thing in the rule panel.

I did not review the merge of main beyond this.

## Declined to judge

none

## Checks run

- `git rev-parse HEAD`: `8a8097126...`, clean tree.
- Reading of the eight decisions, of the diff `e31111dfa..HEAD` for the files they bear on, and a search for the three numbers.

Not run: tests and build, as the message says none are needed.

Commands over 15 minutes: none. Working copies: none.

## Unread material

none of the eight. Of the guidelines, what `review-whole-report.md` names stays as it says.

## Searches not found or unclear

none
