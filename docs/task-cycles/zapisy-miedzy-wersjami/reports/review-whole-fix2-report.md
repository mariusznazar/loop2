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
