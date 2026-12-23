FAIL 42b304a9ce2193502893a70f4a6ddd4ee37a8d60

# Review of slice 26, range `5480ca63..42b304a9`

Blocking findings: 1. Minor: 2. Out of scope: 0.

## Findings

### Critical

None.

### Important

**I1. The sentence of a partial reset names a program the player typed and does not break it, so the phone layout scrolls sideways.**
`src/browser/view/previous-save-lines.ts`, `partResetSentence`, shown by `src/browser/view/page-swap-acts.ts` (`resetPart`, role `positive`) in `PageSentence` (`src/browser/view/page-sentences.tsx:78`) with the class `confirmation-notice`. That class (`src/browser/styles.css:201`) sets no `overflow-wrap`; `.page-notice`, which carries the other sentences with program names, sets `anywhere` for this reason. This is the first sentence of the kind `confirmation-notice` that names something the player typed. A program name has no length limit in the UI and may have no space.
Why it matters: the styleguide rule "A name typed by the player breaks in its row" names sentences that mention such a name, and "Nothing scrolls to the side in the phone layout" (D-396) forbids the sideways scroll. The player of a phone gets a page wider than the window and a sentence cut at its edge. The screen reaches a partial reset from Slice 29, whose *Change* does not hold `styles.css`, so the plan as written does not repair it.
Evidence: probe `reports/review-26-width-probe.js`, Chromium at width 360 with the product's `tokens.css` and `styles.css`, the sentence with a name of 60 letters without a space: `scrollWidth` 513 against `clientWidth` 345 with `confirmation-notice positive`; 360 against 360 with the breaking class `page-notice`. The probe builds the paragraph itself and does not run the whole game.
Fix: `overflow-wrap: anywhere` on `.confirmation-notice`, checked in both layouts.
Contradiction: yes — D-396 ("Nothing in the phone layout scrolls to the side, in a frame either")

### Minor

**M1. A whole reset answered with no session keeps the game state without letting the game go on.**
`src/browser/view/page-swap-acts.ts:117`. After a saved first step the game stands still. On a 401 from `POST /api/saved-game-reset` the code calls `page.calls.expire()` with no `view.goOn()` first, so `expire` takes `view.keep()`, whose `clock.flush()` does nothing while the game stands. The other failures of the act go through `keepPresentGame`, which calls `goOn`. D-207 and spec section 4 say that where the act fails, the first reading passes the time that went by. Effect: the kept state of a passing manual map run lacks the time the reset request took. Loops lose nothing, since the kept document carries the save time and the catch-up passes from it. The loss is normally milliseconds and at most the request's time limit, hence Minor. Fix: `view.goOn()` before `expire()`. Evidence by reading: `state-store.ts` `keep()`, `clock.ts` `reads()`.

**M2. The browser-module guideline still places the reset in `page-game-acts.ts`.**
`guidelines/coding-browser-module.md:400` (the passage "działaniom na stojącej grze z `page-game-acts.ts` — wylogowaniu, resetowi gry, …"). The reset now stands in `page-swap-acts.ts`. A reader looking for it opens the wrong file. The file is outside the slice's *Change*; the executor named it (concern 2).

## What was checked and holds

- Order of the act: save, stand still, then the request (whole) or the marked save at the revision given (part). A save that fails, is too large, conflicts, is outdated or ends the session resets nothing; a held conflict or signed-out outcome runs after `goOn`.
- The state of a partial reset (`view.keep()` while standing) is the state saved: no reading is made, and the save time is that of the save, so the new game's catch-up passes the loops' time.
- The real page (`app.showGame`) for a part, which the slice's tests replace with their own: probe below. Two saves, the second at revision 4 with the mark, no reset request, control at rest, „Wyloguj” pressable, the retry of a failed marked save still marked; an error nothing handled during the act builds no game and sends nothing more. This closes the case the executor left uncovered.
- Trust boundary: `app.ts` gives the control flag and the act from the one function `mayRestoreAndStartAnew`; no other view code decides the offer from `previousSaveAllowed` (`accounts-screen.tsx` only lists and grants). `src/server/**` is unchanged. The scope comes from the screen only, and this slice reads no new document from outside.
- Changed and removed tests: each has its cause in D-402 as it now stands. The removed cases (an outcome of the old saver after the reset request left) can no longer arise, since the request leaves only after every save is answered and the saver stands. No invariant test is changed.
- The `decision:` lines of the new test quote sentences of D-402, D-204, D-207 and D-544; the foundation check reports none of them.
- Walk: the report's judgment that the whole reset changes behaviour agrees with the diff; its cases follow the requirements; each unchecked case gives a reason. I did not repeat the browser walk. No screenshot is among the commits. No element or style changed, but the new sentence with a name stands in an existing element (I1); the report's walk did not reach it.

## Declined to judge

- `tests/view/saved-game-controls.test.mjs:131` quotes "sends no save of its own", which this slice makes false in code. The file is outside the slice's *Change*; the quotation was already broken by the rewritten D-402 and the foundation check reports it.
- The window „Zacznij od nowa” with its fields, and walking the partial resets on the screen: Slice 29.
- The other foundation-check errors (withdrawn identifiers in guidelines, quotations in other test files, two invariant listings): none names a file of this slice's *Change*.
- The server: unchanged in this range.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD` | 42b304a9, the head given; `.the-way` on the pinned commit 49639a42 |
| `npm test -- tests/view/page-reset-scope.test.mjs` | exit 0, 5 pass |
| `npm test -- tests/view/previous-save.test.mjs` | exit 0, 21 pass |
| `npm test -- tests/view/uncaught-failure.test.mjs` | exit 0, 19 pass |
| `npm test -- tests/view/page-session-and-forms.test.mjs` | exit 0, 18 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0, 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 20 errors, none naming a file of this slice's *Change* |
| Width probe in Chromium (`reports/review-26-width-probe.js`) | scroll width 513 in a window of 345, finding I1 |
| Probe in a worktree of the head, `npm ci`, `npm run build`, `node --test --test-name-pattern=PROBE tests/view/previous-save.test.mjs` | exit 0, 2 pass |

Probe input: in the copy only, `src/browser/view/programs-reset.ts` was changed so that `confirm` asks for „Skrzynka” alone (`onReset?.({ ...WHOLE_GAME, characters: false, maps: false, discoveries: false, programs: false })`), and the two cases of `reports/review-26-probe.mjs` were appended to `tests/view/previous-save.test.mjs`.

Not run: the whole gate (handoff); StrykerJS (no file of `simulation` changed); the browser walk. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `page-game-acts.ts`, `app.ts`, `page-places.ts`, `game-view.ts`, `game-saver.ts`, `state-store.ts`, `clock.ts`, `reset-scope.ts`, `programs-reset.ts`: the callers and contracts of the act.
- D-441 (`foundations/decisions.md`): whether a partial reset, which keeps the game's moment, breaks the remembered judgings. No finding.
- `task.md` points 9 to 11 and the head of spec section 4: what the reset asks.
- `rg` over `src`, `guidelines`, `tests` for the moved names and the old rule.

## Working copies

`.runs/review-26/` with the worktree `.runs/review-26/wt` (and its `node_modules`, logs): removed with `git worktree remove --force` and `git worktree prune`. Check logs `.runs/review-26-t1.log` to `t6.log`: removed. Kept: `reports/review-26-probe.mjs`, `reports/review-26-width-probe.js`. The browser of the width probe was closed and wrote no file. No Node process of this worktree is left.

## Unread material

The passages of `tests/view/previous-save.test.mjs` that the slice's *Read* names were read through the diff and in part. All other material of the dispatch, `guidelines/styleguide-browser-view.md` included, was read whole.

## Searches not found or unclear

none

## Review of the fix of I1, range `42b304a9..6f526412`

PASS 6f5264125e22b1c9721cff5d714e598d4a48509d

The first line of this file and the sections above record the review of `42b304a9`; this section is the verdict on the fix.

- **I1: fixed.** `.confirmation-notice` (`src/browser/styles.css`) now sets `overflow-wrap: anywhere`, and its comment says why. No other rule of the game's stylesheets sets that class's wrapping.
- **New defects:** none. The class also carries the sentence of the login card; there a long name breaks inside the card, and a short sentence stands on one line as a block of the card's width.
- **The new assertion** in `tests/view/page-reset-scope.test.mjs` reads the `overflow-wrap` that the game's stylesheets give the sentence outside the layout blocks. Without the added declaration it gets no value and fails (by reading; I did not run it against the old stylesheet). It proves the declaration, not the layout, which the browser measure below covers.
- **Places that state what the fix altered:** the comment of the class is the only one, and the fix changed it (`rg` for `confirmation-notice` over `src/browser` and `tests`).
- M1 and M2 stand as they were; they are Minor and block nothing.

Checks:

| Check | Result |
|---|---|
| Chromium, viewport 360 and 1280, `tokens.css`, `styles.css`, `account-card.css` of the head; a name of 60 letters without a space | scroll width equals window width in every case: page sentence above the game 360/360 and 1280/1280, login card with the long name the same, login card with a short sentence the same |
| `npm test -- tests/view/page-reset-scope.test.mjs` | exit 0, 5 pass |
| `npm test -- tests/view/page-session-and-forms.test.mjs` | 18 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | OK |
| `npx prettier --check` on the two changed files | pass |
| `python -B .the-way/elements/common/foundation_check.py` | 20 errors, the same count as before the fix |

The browser probe built the paragraphs itself and did not run the whole game. No fix report of this commit stands in `reports/`, and the dispatch named none; I reviewed the diff and the commit message against I1. Not run: the whole gate. No working copy was made; the browser was closed and no test process is left.
