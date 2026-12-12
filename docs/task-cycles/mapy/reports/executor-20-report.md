# Report — slice 20, executor (`make-change`), task `mapy`

**Status:** done with concerns (concerns: the walk, the row's rule, hint 1's room at 360 px; all below)

## Commits (branch `task/mapy`, after `a571a81b`)

| Commit | What |
|---|---|
| `4c1ff1dd` | tests first: the cases of the loop, the second click, the pick passing on, the focus, and hint 1 at the list „Program”; seen failing (`reports/executor-20-red-run.txt`) |
| `36950b90` | the code: `send-card.tsx`, `maps-screen.tsx`, `maps-entry.ts`, `maps-screen.css`, and the one step of a test written wrong (see Choices 7) |
| `6325e35a` | test first for the row's rule: the line of the practice keeps a floor; seen failing |
| `8e69f9de` | the row's rule in `maps-screen.css` (found by the walk) |
| `a21be41e` | comments of `hints.ts`, head of the cases of the card, two assertions (the buttons take no click while the page counts) |

Files changed against `a571a81b` (added / removed lines, `git diff --numstat`): `src/browser/maps-screen.css` 45 / 8 · `src/browser/sim/data/hints.ts` 11 / 2 · `src/browser/view/maps-entry.ts` 0 / 6 · `src/browser/view/maps-screen.tsx` 158 / 43 · `src/browser/view/send-card.tsx` 105 / 11 · `tests/view/hints-maps-screen.test.mjs` 195 / 88 · `tests/view/maps-screen.test.mjs` 1 / 4 · `tests/view/send-card.test.mjs` 823 / 12.

## What the slice does

- `send-card.tsx`: „Puść w pętlę” (action of a section) in the row of the foot, only where `character.completedMaps` holds the map (D-490); the sentence of an empty list „Wynieś” beside it in `warning` (D-326); after a first click that left a seed unsolved, „Na {k} z 12 ziaren program mapy nie rozwiązuje.” in `warning` above it and the button reading „Puść mimo to” (D-243). New props: `loopWaiting`, `loopAsking`, `loopRef`, `onLoop`, `tileRef`.
- `maps-screen.tsx`: `useJudging` now holds both clicks: the judging first (the button keeps its text and is disabled while the page counts), the loop at once on twelve of twelve or on the same twelve rows as the result of the button of a judging that stands (a result an earlier „Puść w pętlę” left is none), otherwise the result stays and the second click starts the loop with no judging. The focus after the loop starts: `moveAfterLoop` gives it to the tile of the character the pick passed to, else to the heading of the card (`tabIndex` −1 as before). `stop` is gone from `MapsScreenControls`.
- `maps-entry.ts`: no `stop`, no `stopLoop` import.
- `maps-screen.css`: the loop's block; hint 1's place laid down from the top edge of the list (`top: 0` in place of `bottom: 100%`); the row's floor (`min-width: 30%` of the line of the practice).
- `hints.ts`: comments say where hint 1 stands; identifiers unchanged.

## Checks (command, exit code)

| Check | Exit | Result |
|---|---|---|
| `npm test -- tests/view/send-card.test.mjs` | 0 | 54 pass (red at `4c1ff1dd`: 15 fail; at `6325e35a`: 1 fail) |
| `npm test -- tests/view/maps-screen.test.mjs` | 0 | 8 pass |
| `npm test -- tests/view/hints-maps-screen.test.mjs` | 0 | 9 pass (red at `4c1ff1dd`: 2 fail; on the base `a571a81b`: 5 of 9 failed, they read the old DOM — „Kto idzie”, `.maps-who-*`; the file is in my *Change*, rewritten) |
| `npm test -- tests/view/hint-tracker.test.mjs` | 0 | 35 pass |
| `npm test -- tests/sim/hints.test.mjs` | 0 | 6 pass |
| `npm run typecheck` | 0 | |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 pass |
| `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files | 0, 0 | |
| also: `tests/view/maps-record`, `judging-cache-gear`, `map-page`, `maps-scroll` `.test.mjs` | 0 each | 10, 12, 13, 3 pass |
| also: `tests/invariants/test_browser_view_token_values.py` | 0 | the new CSS holds no px/rem/em/colour |
| `python -B .the-way/elements/common/foundation_check.py` (after writing `decision:` lines) | 1 | 27 errors, **all in `tests/view/account-screen.test.mjs`** (old „Kto idzie” quotations, a file outside my *Change*); none in my files. I did not run it on the base; the errors name lines of a file I did not touch |

Not run: the full gate (`npm test` with no file argument), CI, `gate_times.py` — held back by the handoff. No command ran longer than 15 minutes (the longest, a focused file, about 10 s).

## Own-work check (section 3)

**Requirement most likely unmet:** hint 1 stands at the list „Program” as the rule says — covering no tile, no heading of the card and no „Wejdź jako {imię} →” — and the focus after the loop goes where Choices puts it, also with the hint standing. The base had the frame over the tiles and the heading (`bottom: 100%`).

**Check and result:** in a real browser (Chromium via Playwright CLI) at 1280 × 720 and at 360 × 740 with touch, measured with `getBoundingClientRect`:

| | tiles' bottom | hint top–bottom | „Wejdź jako {imię} →” top |
|---|---|---|---|
| 1280 × 720 | 554 | 566–659 | 676 |
| 360 × 740 | 1165 | 1177–1291 | 1295 |

The frame lies from the top edge of the list over the list and „Wejdzie: …”; no tile, heading or main button is covered. At 360 px the gap above „Wejdź” is **4 px** (17 px at 1280): the rule holds but with no room to spare — a longer hint text or a wider font would cover the button (see Concerns). The focus cases are in the tests (jsdom, hand-set boxes) and in the walk below.

## The walk (`walkthrough.md`)

The change alters what a user sees, so the walk ran. Where: Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` over HTTPS (`https://127.0.0.1:58042`, a local start of this worktree), account `agent20@example.test`, state composed with the simulation's own functions (three characters Ala, Bartek, Cyryl; Las and Skraj lasu solved; Ala and Bartek completed both maps, Cyryl only Skraj lasu; two programs: the default, which solves 0 of 12 seeds on Las, and „Szczelny” = `forestSettledWrap` of `tests/sim/reference-programs.mjs`, which solves 12 of 12 on both maps) sent by the ordinary save request, as `loop2-play` gives. 1280 × 720 with a mouse, 360 × 740 with touch (`page.tap`).

| Case | By what | Verdict |
|---|---|---|
| Hint 1 at the list „Program”, covering no tile, no heading, no main button, both layouts | browser, measured (table above) + screenshots looked at | passes; 4 px of room at 360 px |
| „Puść w pętlę” only at a picked character that completed the map (Ala on Las: present; Cyryl, who has not: absent) | browser | passes |
| „Pętla nic nie zarobi do skrzynki” in `warning` beside the button, default program | browser (screenshots) | passes |
| „Puść w pętlę” with all twelve seeds solved („Szczelny”): the loop starts at once; the tile of Ala reads „Pętla: Las · wskrzeszenia 3 z 3” and is dimmed; the pick passes to Bartek, whose card shows its program and lines | browser, state read from the page, both layouts | passes |
| Focus after it: on Bartek's tile (mouse click, touch tap and keyboard Enter on the button; Tab then goes to Cyryl's tile) | browser, `document.activeElement` | passes |
| „Puść w pętlę” with the default program: result 0 of 12 in the card under the buttons, „Na 12 z 12 ziaren program mapy nie rozwiązuje.” in `warning` above the button, button reads „Puść mimo to”, focus kept on it | browser, both layouts | passes |
| „Puść mimo to” starts the loop with no new judging; the pick passes (Bartek → Cyryl, who has no loop button on Las); focus on Cyryl's tile | browser, 360 px touch | passes |
| The card with no pick after the loop: on Skraj lasu Ala, Bartek, Cyryl in turn with „Szczelny”; after the last the tiles read „Pętla: Skraj lasu · …” dimmed, no list, no row of buttons, main button „Wejdź →” disabled, focus on the heading „Wyślij na wyprawę” (`tabindex` −1) | browser, 360 px touch | passes |
| The row with both buttons: line of the practice not narrower than about 120 px, buttons wrap under one another, nothing scrolls to the side, no control under 48 px | browser: `getBoundingClientRect`, `phone-measure.js` of the skill | **fell wrong at first**, corrected (below); after the fix 159 px at 1280, 135 px at 360, measure all empty/false |
| Console | `playwright-cli console debug`, saved to `.runs/checks/executor-20-console.txt` | no `uncaught`, no error (the 401 for `/api/account` before sign-in only) |
| Side observation | | the card at 1280 × 720 stands in the page flow (its top at y 306 before scrolling) — the holding of the card in the window is D-504's, a later slice; not a fault of this slice |

**What fell wrong, what I corrected, with which test:** with both buttons and no sentence beside them, the line of the practice shrank to **28 px at 1280 and 4 px at 360** (height 189 px): both buttons fit beside a line shrunk to nothing, which is what the review of slice 19's fix warned of. The row's rule now gives the line a floor of 30 % of the row (`min-width: 30%`), so the buttons wrap under one another; test first in `6325e35a` (`the line of the practice takes the room left of the button of a judging …`, now asserting a positive share ≤ 50 % in place of `0px`), fix `8e69f9de`; measured after: 159 px / 135 px. Cause of the old width of 0: `min-width: 0` and `flex: 1 1 0` (verified by the measure before and after).

**Not checked and why:**
- a map that cuts the plan (the clipped-plan warning under the hint): no map of the data does today, so only the tests of `send-card` cover the line, and the hint's room with that line is a reading of the layout, not a measurement;
- „Puść w pętlę” where the store refuses the start: not reachable through the game;
- Safari/iOS (a button does not take the focus on a tap there, so `hadFocus` is false and no focus is moved; by reading the code, not measured);
- the real store's `startLoop` effect on „the program becomes the one the character used last … and the pick clears”: seen only as Bartek's list showing „Szczelny” after Ala's loop (the sim's own tests cover the rule; the entry's start is `store.startLoop`, unchanged);
- left to a later slice: the holding of the card in the window (D-504) and the result's own scroll area.

**Errors outside the task's scope:** `tests/view/account-screen.test.mjs` still reads the old „Kto idzie” DOM (`.maps-who-member`, `.maps-who-loop`, …) and quotes sentences of D-243, D-329 and others as they stood before the foundation step; the foundation check reports 27 errors there (lines 2763, 2904–3095, 3195, 4105–4621, 5386 …). Not mine to correct (not in *Change*); it needs a slice of its own.

## Choices (the way rejected, the cost if wrong)

1. **The focus after the loop moves only where the pressed button held the focus**, as slice 19 does for the judging (a focus the player had moved to the list stays). Rejected: always moving it (the sentence of Choices has no such condition) — it would take a focus from where the player put it. Cost if wrong: where a browser does not focus a button on a click (Safari), no focus moves after the loop and none was lost either.
2. **The focus goes through a layout effect in `useJudging`**, set before `controls.startLoop` and consumed by the commit that draws the pick passed on, so `picked` in `moveAfterLoop` is the new one. Rejected: moving it in the click handler (the new pick is not drawn yet) and an effect on `picked` (it would also fire on a pick the player made).
3. **The tile is found by a callback ref of the card's `li`** (`tileRef`) and its `button` by `querySelector`, not a `buttonRef` on `ReactPickCell`, because `controls/react-pick-cell.tsx` is a shared control outside my *Change*. Cost: one `querySelector`; adding a `buttonRef` to the control is a possible later change.
4. **One judging at a time:** both buttons of the row are disabled while either judges (`judgeWaiting`/`loopWaiting`). The old screen let both wait at once through an array; D-243 says nothing. Rejected: two waits at once (the page blocks while it counts, and one state would clobber the other). Cost if wrong: a player cannot press the second button during the few hundred ms of a judging. Two assertions hold it.
5. **After a start the result is kept only where the new judging gives the rows of the result that stood** (`resultKept` of the old screen, ported); in the real game the character leaves the pick and the result goes anyway, so this changes only a screen whose page leaves the character picked.
6. **The row's floor is a percentage (`min-width: 30%`)**, not a length: a px/rem value would need a token with its source settled (`src/browser/AGENTS.md`), and no token fits (`--requirement-label-width` is another thing). Rejected: a new token (needs a human's source); `flex-basis: 40%` (at 360 px it pushes „Oceń na 12 ziarnach” under the line, against slice 19's fix). Cost if wrong: a card narrower than about 300 px would put the line on a row of its own.
7. **A test of mine was wrong and I corrected it in `36950b90`:** the case „where a result with a failure already stands …” pressed „Puść w pętlę” where the button already read „Puść mimo to” (the second click) in its last step; I added a judging by the button of a judging before it (judge count 7 then 8). This is the case's own error, not a change of an expectation to pass.
8. **`maps-screen.css` is not in the slice's *Change*** but the loop's block, hint 1's place and the row's floor live there; changed because nothing else holds them (a small mismatch, adapted).
9. The loop's block is right-aligned (`margin-left: auto`, `align-items: flex-end`): under the button of a judging, which stands at the right; the mockup draws no „Puść w pętlę”.

## Concerns

- **Hint 1 at 360 px clears „Wejdź jako {imię} →” by 4 px** (frame bottom 1291, button top 1295). The rule's place holds, so I did not return it as a question, but it holds by the text's length (four lines in the frame): a longer text from task 6 or a larger system font would cover the button. A frame is `height: auto`; nothing caps it.
- The styleguide's rule „The screen Mapy”, the paragraph of the row under the main button, does not say that the line keeps a floor and that the buttons wrap under one another; the guideline is outside my *Change* (the *Other places* below).
- „Puść w pętlę” and the sentence of an empty list wrap onto two lines at 1280 and 360 when the sentence of the seeds is also there; looked at in screenshots, readable.

## Reaches beyond the dispatch (section 1)

- `.the-way`/styleguide ranges: the handoff's `styleguide-browser-view.md:1195-1212` for „Focus does not fall to the page” stood at **1232-1248** in the worktree (shifted by 37 lines); I read 1232-1248, and „Hints of the tutorial” at 2094-2181 (the plan's range 2173-2254 holds other rules). The rule „The screen Mapy” I read at 1402-1478 (the plan's 1359-1558 covers it).
- `.runs/task-cycles/mapy/reports/executor-18-maps-screen-test-removals.diff` (named by the handoff) for the removed cases; `git show bd4dffed:src/browser/view/maps-screen.tsx` for the old loop logic (lines 120–700); `foundations/decisions.md` D-326 and D-482 (for the sentences of the `decision:` lines), searched by identifier; `tests/sim/reference-programs.mjs` and `tests/sim/understanding-fixture.mjs` for the walk's state; `src/browser/maps-screen.css` and `src/browser/styles.css` (the hint's place, `.hint`) to read the rules I changed. The mockup M lines 105–135 and 318–340 (the card's rules and the foot) — the handoff named no range.

## Other places that state what changed

Searched (by `rg -U` over the files git lists, `.the-way` left out): `MapsScreenControls|controls\.stop|stop\(characterId|asks the page for … stop`; `hint 1|whoGoes|podpowiedź 1`; `fokus … na kafelku|nagłówku` / `focus … on the tile|heading`; `Kto idzie|whoGoes` in `foundations/` outside `decisions.md`; D-482 in `foundations/decisions.md` for hint 1.

- Found and changed in my files: the comment of `MapsScreenControls.startLoop` (`maps-screen.tsx`), the head of `maps-screen.tsx`, the head of `send-card.tsx`, the comments of `hints.ts`, the head of `tests/view/send-card.test.mjs`, the comment of hint 1's place in `maps-screen.css`, the row's comment in `maps-screen.css`.
- Not changed, outside my *Change* (named): `tests/view/account-screen.test.mjs` (the old DOM and old quotations, 27 foundation errors, above); `src/browser/view/maps-choose-bar.tsx:3-15`, `src/browser/view/judging-lines.ts:2`, `src/browser/view/judging-result.tsx:2`, `src/browser/view/game-view.ts:187`, `src/browser/sim/programs.ts:499,772`, `src/browser/sim/game.ts:534`, `src/browser/sim/types.ts:690` still say „Kto idzie” for the card; `guidelines/coding-browser-module.md:344` (the kinds of `ReactButton`) names „Wejdź” „w Kto idzie”; `guidelines/styleguide-browser-view.md`, paragraph of the row under the main button (~line 1466) and the paragraph „Układ telefonu i komputera” do not say the line's floor and the wrapping of the two buttons.
- `headquarters-entry.ts:40` and `headquarters.tsx:355` keep their own `stop` (Siedziba), unrelated.

## Unread material

- `guidelines/testing.md`: read whole (the harness's first read cut it at line 165; I read the rest in a second call, with the whole of the long trust-boundary table lines). `guidelines/coding-content-data.md`: whole. All other named guidelines whole.
- `guidelines/styleguide-browser-view.md:1359-1558`: read 1359-1558 as the plan gives, but the rule „The screen Mapy” stands at 1402-1478 and the plan's 1195-1212 and 2173-2254 are shifted; I read the rules by their headings (see Reaches). The rest of that range (the screens Wiedza and neighbours) I read only to its edge.
- `tests/view/maps-screen.test.mjs:1-232`, `1033-1080`, `1383-1423`, `2418-3008` (the plan's ranges of the old file): the file now has 460 lines; I read 1-232 and grepped the rest for loop/focus/stop (none left there, slice 18 moved them). The old cases I used came from the removals diff, read in full for the loop and focus parts.
- `src/browser/view/controls/react-hint.tsx:1-80`: read 1-80 and the function `focusClearOfHints` and its neighbours.
- mockup M: lines 105–135 and 318–340 only (no range was named).

## Searches not found or unclear

- The handoff's ranges of `guidelines/styleguide-browser-view.md` (1195-1212 for „Focus does not fall to the page”, 2173-2254 for „Hints of the tutorial”) do not match the worktree (1232-1248; 2094-2181); the handoff says it gives ranges as they stand in the worktree.
- „task 6 replaces it (task To do 15)”: nothing in my reading says where the hint goes then; not needed.
- Choices „hint identifiers” and „focus after the loop”: I did not have the Choices section; I worked from the slice's quotation of „focus after the loop” and from the identifiers in the code (`whoGoes`, `whoGoesProgram`, `mapCard`) kept as they stand.
- `foundation_check.py` on the base: not run; I cannot say from a measure that the 27 errors of `account-screen.test.mjs` were there at `a571a81b`, only that they name a file and decisions I did not touch.

## Working copies

My directory `.runs/executor-20` (compose and search scripts, the copies of the test outputs, 5 screenshots, the local start's log) and `.playwright-cli` (the CLI's working files and the screenshots it wrote) were removed. Before that, one directory made by mistake in the main checkout, `.runs/executor-20 of the main checkout` (empty but for one script I had moved), was removed too. `npm run local:stop` ended the start (and a second call said 0 starts). Left, by the skill's rule until the end of the cycle: `.runs/checks/executor-20-console.txt`. The red runs are kept in `reports/executor-20-red-run.txt`. No screenshot was shown to the human and none pushed.
