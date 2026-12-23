FAIL c3c2f8e2550c5013a6cded0d48cf3da29fe5e070

# Review of the fix, `450e7852..c3c2f8e2` (a032b6f3, c3c2f8e2)

All three blocking findings are fixed. The fix of the third brings one new Important finding, so the review fails.

## New in the fix

### Important — the sentence that names lost things is green, has no button to close it and is gone after one change of screen

- **Place:** `src/browser/view/page-swap-acts.ts`, `showReset`: `pendingNotice = { text: sentence, role: "positive" }`. Since a032b6f3 that text can end with „Przepadło: …” (`partResetSentence` in `previous-save-lines.ts`).
- **What is wrong:** D-286 says a sentence that says what the player has lost "stands instead above every screen, through each change of screen, until the player closes it with a button of its own", and its rationale says "the kind of the sentence, not a list of texts, decides it". The task changed this entry itself. The role `positive` means „To działa, jest w porządku” (`guidelines/styleguide-browser-view.md:35`), while the same „Przepadło” sentence in the notice of a carried game stands as a loss until closed.
- **Seen in the real game:** after a reset of „Mapy”, „… Przepadło: patyk × 4.” stood in `rgb(0, 188, 125)`, the value of `positive`, with no „Zamknij”. After one change of screen it was gone, and nothing else names the loss.
- **Why it matters:** a loss is shown as a success, and a player who clicks on at once never reads it.
- **Fix:** hand the loss over as a notice of the kind the carried game uses, apart from the sentence that the previous game waits; that one may stay as it is. With nothing lost, nothing changes.
- **Note:** my own proposal in the first review was to name the things "in that sentence". It overlooked D-286; the author followed it.
- Contradiction: yes — D-286.
- Slice: none; it comes from the fix (a032b6f3).

### Minor

- `trip-editor.ts` and `trip-plan.tsx` import from `../sim/gone-parts.js` in two separate lines each.
- D-402 speaks of "one sentence above it"; the author names it for the return step. How it is worded depends on the fix above.

## Blocking findings of the first review

1. **Reset during a map run — fixed.** `resetByScope` clears `discovery` and `realMsCarry` wherever the outings end.
   - My probe now prints `as made loads: true` and `discovery alone … true`.
   - 279 resets (31 scopes over the 7 full documents and over two runs really played, one stopped at its first discovery and one with a carry of 437): none refused, against 52 of 217 before. 276 of them went on to send a character, and those saves load too.
   - In the real game: reset during a run, then a reload. No damage notice, and the game from before the reset still in the previous save. A restore then brought the run and the loop back.
   - The new test has a moment with a carry and one with a discovery, so it would fail without the fix.
2. **False lines of the window — fixed.** For all 31 scopes the lines on the copy and on the chest agree with what the reset does.
3. **Lost things not named — fixed** as far as naming goes (seen: „Przepadło: patyk × 4.”); how it is shown is the new finding above. Naming nothing with „Skrzynka” ticked is right, since the whole backpack goes and the window says so.

## Minor findings of the first review

| No. | Verdict |
|---|---|
| 1, 2, 3, 4, 5, 7, 11, 14 | fixed |
| 6 | remains, for the return step as the handoff gives |
| 8 | the header is fixed; the sizes remain, below the threshold, which I accept |
| 9 | the paragraph is fixed; the re-padded tables remain, which I accept, as the formatter makes them |
| 10 | withdrawn: the styleguide asks for the colour in the rule row and the group header only |
| 12 | remains, damaged or crafted documents only |
| 13 | partly fixed; the author lists what is left |
| 15 | remains |

The two changed expectations are right: 10 sticks in place of 11, since the one in the hand is not lost, and `namesWithGone` in place of the removed field.

## Checks

| Check | Result |
|---|---|
| `npm run build`, `npm run typecheck` | exit 0 |
| `npm test --` each of: `reset-scope`, `carried-outings`, `carried-programs`, `carried-team` (sim); `start-anew-window`, `page-reset-scope`, `page-restore`, `page-carried-save`, `gone-part-editing` (view); `test_function_and_file_size.py` | exit 0 each |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `node reports/review-whole-reset-probe.mjs` | exit 0, as above |
| Scratch probe of the scopes and the window's lines | as above |
| Walk: reset „Mapy” in a run with changed copy and loop, change of screen, reload, restore | as above |

Not run: the whole gate, StrykerJS, the phone layout. No check ran longer than 15 minutes.

**Declined to judge:** none.
**Reaches beyond the dispatch:** D-286 and the role table of the styleguide, for the new finding.
**Working copies:** `.runs/review-whole/` and `.playwright-cli/` removed. The browser and the local start were ended.
**Unread material:** the end of the test diff of c3c2f8e2 (`page-reset-scope`, `page-restore`): run, not read whole. `review-whole-findings.md` past its first finding, which carries my own report's findings.
**Searches not found or unclear:** none.

---

# Appended: review of the second fix (also in `review-whole-fix2-report.md`)

PASS f400095ec5d9a5b4eb594daf64b5eee91332a0a4

# Review of the second fix, `c3c2f8e2..f400095e`

The finding is closed. No new Critical or Important finding, one Minor note.

## The finding: a loss at a reset shown in green and gone after one change of screen — fixed

- „Przepadło: …” is now a notice of its own, of the kind the carried game uses (`role: "carried"`, `page-swap-acts.ts`, `resetPart`). The sentence that the previous game waits stays alone in `positive`. With nothing lost there is no notice.
- Seen in the real game: after a reset of „Mapy”, „Przepadło: patyk × 4.” stood in the warning colour with one „Zamknij”, under the green „Poprzednia gra czeka jako poprzedni zapis.”. After a change of screen the green sentence was gone and the loss still stood. „Zamknij” took it away, and it did not come back after a reload.
- This is what D-286 asks. The new case in `tests/view/page-carried-save.test.mjs` goes through the whole page: reset, change of screen, „Zamknij”.

## What the fix touches

- `app.ts` reads `start.notice` in two more places. The one on a conflict asks only for `refused-load`, so the new notice changes nothing there. The other saves at once, which a reset of a part does anyway.
- The two notices have different roles, so the row of sentences keeps them apart.
- My first try of „Zamknij” on Mapy did nothing. The cause was a hint of the tutorial standing open in my new game: while one stands, the page behind it takes no press, for the notice of a carried game too. With the hint dismissed, the button works. Not a defect of this fix.

## Minor

- The type and the role are still called `CarriedLoad` and `carried`, though they now serve a reset as well. The comments say so.

Still open from before, none blocking: the return step words D-402 ("one sentence above it") to allow the separate notice of a loss, and corrects the example of D-547.

## The check of the reset in the real game, for the request

> Checked in the real game (local start, Chromium, computer layout), after the fix a032b6f3, on commit c3c2f8e2: a reset of „Mapy” during a map run of Las stopped between two game minutes, with unsaved changes of the program's copy, an earning loop beside it and a nearly full chest.
> After the reset and a reload the game opened with no notice of a damaged save, and the previous save still held the game from before the reset. „Przywróć poprzedni zapis” then brought the map run and the loop back.
> The same reset and reload, with no loop and no changed copy, was repeated on f400095e with the same result.
> Not walked: the other scopes, a run stopped at a discovery, the phone layout and touch. All 31 scopes, a discovery included, were checked in the simulation only: 279 resets, none refused by the load. The game state was built by the game's own functions, not played by hand.

## Checks

| Check | Result |
|---|---|
| `npm test --` each of `tests/view/page-carried-save`, `page-reset-scope`, `previous-save`, `carried-notice` `.test.mjs` | exit 0 each |
| `npm run typecheck` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| Walk: reset, change of screen, „Zamknij”, reload | as above, no page error |

Not run: the whole gate, StrykerJS, the phone layout. No check ran longer than 15 minutes.

**Declined to judge:** none.
**Reaches beyond the dispatch:** `app.ts`, `page-places.ts`, `screen-registry.ts`, to see who reads the notice and why the button did not answer.
**Working copies:** `.runs/review-whole/` and `.playwright-cli/` removed. Every browser and local start was ended.
**Unread material:** none.
**Searches not found or unclear:** none.
