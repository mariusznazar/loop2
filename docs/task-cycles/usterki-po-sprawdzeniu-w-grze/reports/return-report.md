# Return step: usterki-po-sprawdzeniu-w-grze

**Status:** done

Change compared: `31fa7b98..e25276f8`. The step wrote one commit, `4b111fd5`, not pushed; main not merged. No line of running code changed.

| File | + | - |
|---|---|---|
| `guidelines/styleguide-browser-view.md` | 1 | 0 |
| `src/browser/view/controls/tutorial-reach.ts` (comment) | 1 | 1 |
| `tests/view/tutorial-step-reach.test.mjs` (comment) | 2 | 2 |
| `tests/view/tutorial-window.test.mjs` (comment) | 1 | 1 |

## Where each settlement stands

| Row | Place | State |
|---|---|---|
| 1 | styleguide, „The screen Programy”, the point on the window „Zacznij od nowa” | written in the change, matches the code |
| 2 | D-482, D-529, D-536; styleguide, „Hints of the tutorial” | written in the change, match the code |
| 3 | styleguide, the point „Przełącznik złączonych przycisków” | written in the change, matches the code |
| 4 | styleguide, „Visible focus” and „Focus does not fall to the page” | written in the change, matches the code |

No row and no projected entry was missed; the task projects none.

## Written by this step

- **A choice that binds after the merge**, `the cycle's`: the scroll that the fix of the review's finding added. Place: the styleguide, „Hints of the tutorial”, by question 2 of the decisions template (a rule for the look of the product). EN: where a long sentence of a loss leaves the tutorial window less room than a button needs, a button that takes the focus from the keyboard scrolls the page until the window stands whole; a click and the opening do not. PL: gdy długie zdanie o stracie zostawia oknu mniej miejsca, niż potrzebuje przycisk, przycisk z fokusem z klawiatury przewija stronę, aż okno stoi całe; kliknięcie i otwarcie okna nie przewijają.
- **Texts that no longer matched:** the module comment of `tutorial-reach.ts` and the heading comments of the two test files said that only a hint's own buttons answer; each now names „Zamknij” of a sentence of a loss.

No decision, invariant, glossary term, part or environment fact was written.

## Compared

- **Decisions changed:** D-482, D-529, D-536, sentences and *Verification*. They match the code; none carries a pair of examples, so none was to be removed.
- **Decisions the task names or the search found:** D-286, D-402, D-546, D-507, D-501, D-526, D-528, D-499, D-42, D-47, read without their *Rationale* and *Rejected*, D-42 with them. All still hold. D-42 asks 3:1 of `focus` against the colours it touches, which the strip now gives on the switch of joined buttons. D-396 was not read again: its sizes are quoted in the task.
- **Invariants:** `browser-view-focus-outline` and `browser-view-token-values` hold: the strip is a shadow made of tokens. No new one: neither the task nor a decision sets a rule that needs it.
- **Part map:** the change adds no file, and the entry of `browser-view` still describes the part.
- **Glossary:** „hint of the tutorial” and „step of the tutorial” still hold. „sentence of a loss” takes no entry: the code used the phrase before the change, it reads as its words say, and D-529 ties it to D-286.
- **Environment facts:** none. `focusVisible` of `focus()`, `svh` and `:has()` were in the code before the change, and no decision or invariant rests on them.

## Checks

- `npm test -- tests/view/tutorial-step-reach.test.mjs`: 0
- `npm test -- tests/view/tutorial-window.test.mjs`: 0
- `npm run typecheck`: 0
- `npx eslint` on `src/browser/view/controls` and the two test files: 0
- Prettier on the four files: no change needed
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings

Not run: the whole gate, which the handoff forbids, and the other tests, since only comments and one guideline changed after their last run. No check took over 15 minutes.

**Other places that state what changed:** searched `foundations`, `guidelines`, `src`, `tests/view`, `.claude` and `README.md` for sentence of a loss and „zdanie o stracie”, `page-loss`, `start-anew`, `joined-switch` and „złączonych przycisków”, „Zacznij od nowa”, „Spróbuj ponownie”, own buttons, `focusVisible`, dimming, `windowScroll`, `goRound`; not every word in every one of these places. Changed: the four files above. Named only: the comment of `focusContainer` in `src/browser/view/screen-registry.ts:129`, which is still true, since the owner panel does not use that function for „Spróbuj ponownie”.

**Unread material:** the *Rationale* and *Rejected* of the unchanged decisions other than D-42; D-396, as said above.

**Searches not found or unclear:** none

## Choices

- The new scroll went to the styleguide. Rejected: a sentence of D-529, which would put a detail of the look into a decision, and leaving it in the code alone, where a later change could drop it without knowing why. Cost if wrong: one sentence moved.

## Left for the human or a later task

A step of the tutorial has a like fault, a focused button out of view after the player scrolls away from the step; it is described in `author-fix-report.md`. No entry was written for it.

## Working copies

None made.
