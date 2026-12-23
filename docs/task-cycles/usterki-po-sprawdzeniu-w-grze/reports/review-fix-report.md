PASS e25276f8ac7b0d1e9b2c22538acc597349503d63

Review of the fix, range `cf270113..e25276f8`, one commit.

## The findings file

1. **A button of the tutorial window can take the keyboard's focus outside the visible page: fixed.** Measured in Chromium on the new head, the text of the sentence replaced in the page:

   | Page area | Sentence ends at | Window before Tab | After the first Tab |
   |---|---|---|---|
   | 360 x 740 | 210, as the game wrote it | 226-725 | no scroll, button 662-710 |
   | 360 x 740 | 588 | 596-732 | no scroll, button 669-717 |
   | 360 x 740 | 672 | 680-732 | scroll 447, window 233-732, button 669-717 |
   | 360 x 740 | 714 | 722-752 | scroll 489, window 233-732, button 669-717 |
   | 360 x 740 | 1743 | 1751-1781 | scroll 1518, window 233-732, button 669-717 |
   | 360 x 740 | 2688 | 2696-2726 | scroll 2463, window 233-732, button 669-717 |
   | 1280 x 720 | 121, as the game wrote it | 198-644 | no scroll, button 589-629 |
   | 1280 x 720 | 730 | 738-768 | scroll 472, window 266-712, button 657-697 |

   In each row Tab and Shift+Tab then go round both buttons and „Zamknij” with all three in view and no further scroll. The page does not scroll when the window opens, or when a button is pressed by mouse or touch in a window with too little room.

## New findings in the fix

### Critical

None.

### Important

None.

### Minor

1. **No test holds that a click or a tap scrolls nothing.** Within the task.
   - Place: `makeRoomFor` in `src/browser/view/controls/react-tutorial-window.tsx`; `tests/view/tutorial-window.test.mjs`.
   - What is wrong: with the condition `!target.matches(":focus-visible")` taken out of a copy of the build, all tests of the file still pass.
   - Why it matters: were the condition lost, the page would move under the pointer between press and release, and the button might miss its click. The behaviour is right today, seen in the browser. Real focus is left to a check by hand by D-88, so this is broader coverage and not a gap that rule forbids.
   - Evidence: the mutation runs below.

## Declined to judge

- The like fault at a step of the tutorial, which the fix report names: out of scope. It lies outside the fix diff and needs a player who scrolls the step away first, and D-529 accepts that such a player scrolls back.

## Checks run

- `git rev-parse HEAD`: `e25276f8ac7b0d1e9b2c22538acc597349503d63`; tree clean before the review.
- `npm test --` with `tests/view/tutorial-window.test.mjs`, `tests/view/tutorial-step-reach.test.mjs`, `tests/view/tutorial-step.test.mjs`, `tests/quality/test_function_and_file_size.py`: exit 0 each.
- `npx prettier --check` on both changed files: all match. `npx eslint src/browser/view/controls tests/view/tutorial-window.test.mjs`: exit 0.
- Mutations in a copy of the built file, `node --test tests/view/tutorial-window.test.mjs`: unchanged, exit 0; handler taken off, exit 1; guard for the frame itself taken off, exit 1; guard for enough room taken off, exit 1; condition of the keyboard's focus taken off, exit 0 (Minor 1).
- By hand in Chromium, `playwright-cli -s=review` on `npm run local`: the table above, and one press by mouse at 1280 x 720 and one by touch at 360 x 740. Events seen at both: focus not `:focus-visible`, click received, no scroll. Probe: `reports/review-fix-probe.txt`, three functions, each to be put in a file of its own.
- Repeat of the author's search for other places that state what changed, in the controls, `src/browser/styles.css`, the styleguide and D-529: „scrolls inside” stays true, and no place says that the page does not scroll at a window.
- `guidelines/coding-browser-module.md` compared with the fix: no departure. The scroll is made in an event handler, not in an effect.

## Checks not run

- The full `npm test`, typecheck on its own and the foundation check: the first is the cycle's own run, `npm test -- <view test>` builds the code, and the fix changes no foundation file.
- Firefox, Edge and a real phone.

No check took over 15 minutes. No invariant test changed.

## Reaches beyond the dispatch

- D-529, read whole in `foundations/decisions.md`, to judge the scrolling at a window.
- `npm run local` rebuilt the ignored `dist/`, which stays; the start was ended with `npm run local:stop`.

## Working copies

No worktree was made. Each of these was removed:

- `.runs/review-fix` (scripts, logs, the copy of the build and tests for the mutations)
- `.playwright-cli`
- `.runs/local-start/32168-60765-4af7d0b0109f6c5c`

**Unread material:** none. `guidelines/coding-browser-module.md` was read whole for this review, which closes the gap the report of the whole change names.

**Searches not found or unclear:** none

## Unread material closed

D-42, D-47, D-88, D-286, D-396, D-402, D-501, D-40, D-499 and D-528 were read whole in `foundations/decisions.md` at `727f6713`; the text of each is byte for byte the one at `e25276f8`. They were judged against `31fa7b98..e25276f8`. No tests were run.

**The verdict stays PASS for both ranges.** No blocking finding is added; one Minor finding is.

- D-42: agrees. The strip under the ring of the switch of joined buttons keeps the ring apart from the light fill `selected`, and a sentence of a loss is no longer dimmed. The owner panel that takes the focus with no ring is no control the keyboard reaches (D-47), and the next Tab shows a ring.
- D-47: agrees. The strip is a `box-shadow`, and no `outline` is set outside the one rule. `focusVisible: false` sets no outline and acts on the panel, whose `tabIndex` is -1, not on a control.
- D-88: agrees. Focus and layout were checked by hand in a browser. Minor 1 above stays Minor: this decision leaves real focus to that check.
- D-286: agrees. The sentence stands until „Zamknij”, which closes that one alone, and no field is added to the save.
- D-396: agrees. The checks were made at 360 px upright and at 1280 x 720, and nothing seen scrolls sideways. „Zamknij” and the buttons of the hint are 48 px high at 360 px.
- D-402: agrees. The change touches the layout and the focus of the reset window, not its scopes or what it says before the confirmation.
- D-501: agrees. The step, the window and the switch stay the shared controls.
- D-499: agrees. No use of `accent` is added or moved.
- D-528: agrees. The menu „Konto” still stands over the dimming, now at z-index 5, over the sentence of a loss at 4.
- D-40: agrees in what the player sees, with the finding below.

### Minor, added

2. **The strip under the focus ring is a use of `page` beside its meaning that the table of roles does not name.** Within the task, in the range of the whole change.
   - Place: the rule of `.joined-switch > .button.pace:focus-visible` in `src/browser/styles.css`; the row `page` of the table of roles in `guidelines/styleguide-browser-view.md`.
   - What is wrong: D-40 gives `page` the meaning „here is the game”, and the strip marks no such thing. The row names the other use beside that meaning, the text of the plaque „nowe”, and not this one. The styleguide names the strip only at the switch itself.
   - Why it matters: a later change of the value of `page`, or of its uses, that starts from the table misses the strip. The player sees nothing wrong, so it blocks nothing.
   - Evidence: the row reads „Tu jest gra; stoi też jako napis plakietki „nowe” na jej wypełnieniu w `discovery`.”

This closes the entry **Unread material** of `review-whole-report.md` for these ten decisions.
