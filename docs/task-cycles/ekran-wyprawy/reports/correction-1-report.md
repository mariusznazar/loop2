Status: done with concerns

# Correction 1 — the human's remarks (a), (b), (c), (e), with the return step — task `ekran-wyprawy`

- **Status:** `done with concerns`. All four remarks are made and walked in Chromium. The concerns are four choices with a cost, each set out under **Choices**: (1) a row that carries a plaque now wraps its condition earlier; (2) the screen gives the class `card` by the layout it reads; (3) in the computer layout a screen reader now reads the goods after the program; (4) on the phone, „Konto” is reached after the items by the keyboard and a reader, while the eye sees it on the first line.
- Worktree `the task's worktree`, branch `task/ekran-wyprawy`, base `26c38c25`, `.the-way` at `389d57f1` (the pin checked: equal).

## Commits

| Commit | What |
|---|---|
| `6329272e` | fix (a): the plaques at the right of the row, on the line of its first condition |
| `1d4b75e0` | fix (c): the phone's menu bar puts the name and „Konto” on its first line, the items under them |
| `a51157e7` | fix (e) and (b): the goods after the bar in the document, placed under the world by the grid; the shared card in the phone layout |
| `c34fb762` | docs (return step): the styleguide |

The tree is clean. Nothing was pushed to the repository of loop2. The only push went to the screenshots repository (see Walk).

## Files changed (`git diff --stat 26c38c25..HEAD`; 19 files, +648 −305)

`guidelines/styleguide-browser-view.md` (+6 −3), `src/browser/program-panel.css` (49), `src/browser/run-screen.css` (96), `src/browser/styles.css` (24), `src/browser/view/discovery-band.tsx` (13), `src/browser/view/rule-list.tsx` (44), `src/browser/view/run-screen.tsx` (67), `src/browser/view/tabs-area.tsx` (18), `src/browser/view/world-area.tsx` (165, mostly re-indentation of the split), `tests/view/menu-bar-look.test.mjs` (new, +86), `tests/view/now-frame.test.mjs` (−3), `tests/view/rule-plaques-look.test.mjs` (52), `tests/view/rule-plaques.test.mjs` (38), `tests/view/run-screen-phone-look.test.mjs` (127), `tests/view/run-screen.test.mjs` (56), `tests/view/world-area.test.mjs` (40), `tests/view/world-goods-look.test.mjs` (12), `tests/view/world-goods.test.mjs` (51), `tests/view/world-look.test.mjs` (−3).

## Each remark as made, and how

**(a) The plaques at the right of the row, also when the row wraps.**
- Cause, verified in Chromium before the change: the plaques stood inside `rule-meta`, the data part that flows after the action in the line of the action. When that line wrapped, the whole part went onto a new line at the left, under the action. The handoff names that part `rule-list-meta`, but that class is the group header's. The row's own data part is `rule-meta`.
- Change:
  - `RuleLines` in `src/browser/view/rule-list.tsx` takes the plaques out of the action line and places them in the sentence, between the condition and the line of the action. A sentence that carries plaques gets the class `carries-plaques`.
  - `src/browser/program-panel.css` gives that sentence two columns (`minmax(0, 1fr) auto`): the lines in the first column, the plaques at row 1 of the second (`justify-self: end`), and the line of the action spanning both. The plaques therefore always stand at the right of the row, on the line of its first condition, above the line with the minutes and „Wykonano {n}×”.
  - These rules stand after the `.rule-sentence` rule, so the sheet's order and the specificity of the selectors agree.
  - This follows the mock-up's column at the right (`przejscie.html` lines 108 and 116–118). „teraz” comes before „potem” in one `rule-plaques`.
  - The time and the count stay where they are, after the action. The look of the program is task 5's.
- Tests:
  - `tests/view/rule-plaques.test.mjs`, new case: the plaques stand in the sentence after the condition and before the action line; the action line holds the minutes and no plaque; a sentence with no plaque has no mark.
  - `tests/view/rule-plaques-look.test.mjs`, new case through the real stylesheet: the two columns, the plaques at column 2 / row 1 / end, the condition in column 1, the action line `1 / -1`, in both layouts.
- Walked at 1280 × 720 and at 360 px with touch (Walk, cases 4–5).

**(b) The shared card.**
- Change:
  - The hand-drawn rule at the end of `src/browser/run-screen.css` is removed. It gave `background`, `border`, `border-radius`, `padding` and colour to `.discovery-band`, `.run-program-place`, `.chronicle` and `.run-tabs-table`.
  - The base `.chronicle { background; color }` is removed too; the card of its area or its own card gives both.
  - The screen now gives the class `card` by the layout it reads (`run-screen.tsx`, `areaClass`; `DiscoveryBand` prop `card`; `TabsArea` on `phone`):
    - computer layout: the areas `run-program` and `run-tabs` are the cards and the four parts are none;
    - phone layout: the areas draw no box (`display: contents`) and are no card, and each of the four parts is the shared `.card`.
  - Nothing stands as a card inside a card in either layout.
- The look:
  - In Chromium each of the four reads `card=true`, `panel` background, a 1 px border in `divider`, a 4 px radius and 12 px padding.
  - This equals the old copy, so the shared card changed nothing visible.
- Test: `tests/view/run-screen-phone-look.test.mjs`, a new case. In the phone layout each of the four carries `card`, and with `card` taken off no rule declares its `background`, `border`, `border-radius` or `padding`, in either media. The areas are no card in the phone layout and are cards in the computer layout, where the four are none. No card stands in a card in either layout. The existing case keeps its reading of border, background and colour and adds the class.

**(c) „Konto” at 360 px.**
- Change:
  - The phone block of `src/browser/styles.css` makes the bar a grid: `"name account" / "items items"`, columns `minmax(0, 1fr) auto`, gaps unchanged.
  - The name and „Konto” stand on the first line, „Konto” at the right edge, and the items wrap under them across the whole bar. „Wróć do przejścia …” wraps onto its own line under the four items.
  - The computer layout's flex line is untouched.
- Test: `tests/view/menu-bar-look.test.mjs` (new). It reads the real stylesheet: the computer layout is flex with „Konto” at `margin-left: auto` and no grid areas; the phone layout is the grid above.
- Walked at 360 px with touch, signed in, on Siedziba with „Wróć do przejścia” and on the screen of a map run; also at 1280 × 720 (Walk, cases 1–3).

**(e) Reading order equals visible order (phone layout).**
- Change:
  - The goods of the world (the backpack with the gear and the drawing of the map, `world-goods`) leave the world area. They become a component of their own, `WorldGoods` in `src/browser/view/world-area.tsx`.
  - The screen puts them in the document after the area of the program (band, bar of the tabs, program place) and before the area of the tabs (chronicle, table). The phone layout's column therefore shows every part in the order of the document: the content of every tab after the bar, and the table of „Plecak” after its two cards.
  - Every `order` rule is removed from `run-screen.css`.
  - The computer layout is unchanged:
    - the grid gets a third named row, `"world program" "goods program" "tabs program"` with rows `auto auto 1fr`, and `.world-goods { grid-area: goods }`;
    - the old `margin-top: var(--dense-card-gap)` of the goods becomes the grid's gap, which is the same `--dense-card-gap`.
  - The goods are hidden under the end-of-run window, as the areas are, and hidden while another tab of the phone is picked.
- Tests (written first and seen failing):
  - `run-screen-phone-look.test.mjs`: the case "each tab shows its content after the bar in the order of the document…" now reads the order of the document and asserts that no part declares `order` in the phone block.
  - The first case of that file now holds the computer grid: its areas, its rows and the `grid-area` of each part. It carries the `decision: D-311` line that `world-goods.test.mjs` held before.
  - `run-screen.test.mjs`: the goods stand between the program area and the tabs area, the drawing is in no area, and the window hides the goods too (`coveredState`).
- Tests changed for the new structure only:
  - `world-area.test.mjs`, `world-goods.test.mjs`, `world-goods-look.test.mjs`, `world-look.test.mjs` and `now-frame.test.mjs` mount `WorldGoods` beside `WorldArea`, or drop the props `WorldArea` no longer takes.
  - The case "the cards stand right under the body row" became "the world area ends with the body row … and the cards stand in an element of their own". Its claim about place moved to the grid case.
- Walked in Chromium at 360 px with touch: the order on the page, the accessibility snapshot and a Tab walk (Walk, cases 6–8).

## Checks (command — exit code)

Test first, on the unchanged source (the four test files changed, the source put back by `git checkout -- src`, then restored):
- `npm test -- tests/view/rule-plaques.test.mjs` — 1. The assertion `rule-sentence` on the plaques' parent failed: the parent was `rule-meta`.
- `npm test -- tests/view/rule-plaques-look.test.mjs` — 1. Expected grid / columns / `2` / `1`; got `display: flex`, `grid-column: 1 / -1`.
- `npm test -- tests/view/menu-bar-look.test.mjs` — 1. Expected grid areas; got `display: flex` and no areas.
- `npm test -- tests/view/run-screen-phone-look.test.mjs` — 1. `program` stood with `order: 1`, and `.discovery-band is a card` failed.

With the code:
- The same four:
  - `rule-plaques` — 0;
  - `menu-bar-look` — 0;
  - `run-screen-phone-look` — 0;
  - `rule-plaques-look` — 1. The base `.rule-sentence { display: flex }` stood later in the sheet than the new rule. The rules were moved after it, and the next runs pass.
- `npm run build` — 0, three times.
- `node --test --test-reporter=dot` on 55 files of `tests/view/` touched by the change, run on the built game:
  - first run — 1: 20 failures in `run-screen`, `world-goods` and `world-goods-look`, whose tests were not yet changed for the new structure;
  - after those changes — 0, 1204 passing;
  - after Prettier and a rebuild — 0, 1204 passing.
  - The 55 files: `world*`, `now-frame`, `run-screen*`, `tabs-area`, `rule-*`, `condition-lines`, `program-panel*`, `menu-*`, `chronicle-game`, `discovery*`, `hint*`, `end-window*`, `body-row*`, `scene*`, `item-badges`, `account-screen`, `owner-panel`, `uncaught-failure`, `email-status`, `run-header*`, `run-controls*`, `shared-controls`.
- `npx prettier --write <18 touched files>` — 0; `npx prettier --check` — 0; `npx eslint <the 14 touched TS/JS files>` — 0.
- `npm test -- tests/quality/test_function_and_file_size.py` — 0.
- `python -B .the-way/elements/common/foundation_check.py` — 0 (0 errors).
- `python -B .the-way/instruction-files/check_instructions.py` — 0 (0 error, 0 warn, 116 info).
- Not run: the full gate (`npm test` with no argument), as the handoff says. Nothing but the cycle runs the gate before the merge.
- No check ran longer than 15 minutes.

The five guideline files are 125 898 tokens (314 745 characters ÷ 2.5), up from 125 592, which is within 127 000. Nothing was shortened beyond keeping the added lines short.

## Own-work check

- Requirement most likely unmet: "the plaques at the right of the row on its first line in every case, with both on one row". Check: in Chromium, the rule that carries both plaques (1.7 of the composed state below):
  - 360 px: the plaques span x 239..335, where the sentence's right edge is 335; their top (1681) is inside the first condition line (1678..1720); the action line starts at 1722.
  - 1280 px: the plaques span 1015..1110, ending at the sentence's right edge before the arrows; their top (877) is inside the first condition line (874..916).
  - In both, the minutes and the count wrap under the action at the left, and the plaques do not move with them.
- For (e) the risk was the goods showing under the end-of-run window, now that they stand outside the hidden areas. `coveredState` in `run-screen.test.mjs` now includes them, and the suite passes.
- Mutations in my head:
  - dropping `covering ||` on the goods — caught by `coveredState`;
  - dropping `card={phone}` or swapping `areaClass` — caught by the phone-look case;
  - dropping `carries-plaques` — caught by the rule-plaques case;
  - dropping the grid areas of the bar — caught by `menu-bar-look`;
  - re-adding an `order` rule — caught by the order case.

## Walk (`walkthrough.md`, `ui_check.md`)

Where: Chromium through Playwright CLI 0.1.22, session `-s=corr1`, `npm run local` at `https://127.0.0.1:59300`.
- Phone: `.playwright/cli.phone.config.json`, 360 × 740 with touch; taps by `tap`.
- Computer: an ordinary session at 1280 × 720 with no touch.

Account: a made-up `agent1@example.test`, created through the login card. Two states were composed with the built simulation and sent by the page's save request, then the page was reloaded:
- a map run of Las under `forestDecent` of `tests/sim/reference-programs.mjs` at minute 60. Rule 1.7 „Zapas poniżej 8 szt. · Patyk → Zbierz — Patyk” carries both plaques. Rule 2.2 of the earlier "going state" was not rebuilt; its composing script is gone.
- a new game at its first discovery, minute 84, with the band.

| Case | By what | Verdict |
|---|---|---|
| 1. (c) Phone, Siedziba with „Wróć do przejścia”: name and „Konto” on line 1, items under them, nothing to the side, targets ≥ 48 px | screen 360 px, measured boxes; the skill's phone measurement | pass: „Loop” y 20..44, „Konto” x 278..352 y 8..56; the 4 items at y 60..108; „Wróć…” at y 112..160; `scrollsToTheSide` false; `controlsSmallerThan48` empty |
| 2. (c) A tap on „Konto” opens its menu inside the window; a second tap closes it | screen 360 px, tap | pass: `aria-expanded` true, block x 88.75..352, no side scroll; second tap: `false` |
| 3. (c) Computer bar unchanged: one line, „Konto” at the right | screen 1280 × 720 | pass: all at y 8..48 / 15..42, „Konto” x 1190..1264 |
| 4. (a) Phone: rule 1.7 with both plaques at the right, on its first line | screen 360 px, measured; screenshot | pass (Own-work check) |
| 5. (a) Computer: the same | screen 1280 × 720, measured; screenshot | pass |
| 6. (e) Phone „Plecak”: order of the page = top-to-bottom order | screen 360 px: `querySelectorAll` order vs. `top` of each shown part | pass: frame 274, body row 578, bar 719, goods 781, table 1243, in document order |
| 7. (e) Phone „Plecak”: what a reader reads | Playwright `ariaSnapshot` of the areas | pass: the buttons „Program”, „Kronika”, „Plecak 2/15” [pressed], then the headings „Plecak 2/15”, „Wyposażenie”, „Rysunek mapy”, then the table |
| 8. (e) Phone: the keyboard after the bar | Tab walk from the tabs | pass: „Program” picked → „Kronika”, „Plecak”, then „Program:” and „Nowy program” of the program place; „Kronika” picked → „Plecak”, then the filters „Wszystko”, „Odkrycia”, „Czynności” |
| 9. (b) Phone: band, program place, chronicle, table are cards; areas draw no box | screen 360 px, computed styles on each tab | pass: each `card=true`, bg rgb(28,24,20), 1 px rgb(48,40,31), radius 4 px, padding 12 px; the three areas `display: contents` and no `card` |
| 10. (b)/(e) Computer layout unchanged | screen 1280 × 720, boxes; full-page screenshot | pass: world 16..722 y 120..615; goods y 631..890 (pack 16..490, map 502..722); tabs y 906..1047 (card); program 738..1264 y 120..1477 (card); the band, the program place and the chronicle are no card |
| 11. Nothing scrolls to the side; no control under 48 px on the changed phone screens | the skill's measurement on Siedziba and on „Program”, „Kronika”, „Plecak” | pass. `scrollsToTheSide` false everywhere. The lists hold only the signs the skill names as no fault: the 4 px of the bar of tabs, the cropped pictures of the scene and the camp, the badge over the head. The collapser „Zwiń grupę” is 40 × 40, which D-500 allows by its row's touch field. |
| 12. Side observation | — | the console held only the ordinary 401 before sign-in, and no `uncaught`. The collapser is listed with content 43 > box 38 on `contentWiderThanItsBox` (not judged: the collapser is untouched by this change, and the screenshot shows no crossing) |

What I did not check:
- Firefox and Edge (D-396: by hand);
- Chrome on Android;
- the end-of-run window in the browser: the goods hidden under it are held by the jsdom case only;
- the phone at 1100 px;
- a hint lying over the band or the bar (unchanged code);
- the menu bar for an owner, with „Panel właściciela”, and for an unconfirmed address (the menu's content is unchanged).

Screenshots (repository `mariusznazar/screenshots`, branch `loop2/ekran-wyprawy`, commit `8f7b9862dc59f544d933b825433c652971b718f6`):
- `![The menu bar at 360 px: Loop and „Konto” on the first line, the items under them](https://github.com/mariusznazar/screenshots/blob/8f7b9862dc59f544d933b825433c652971b718f6/loop2/ekran-wyprawy/correction-1-bar-phone.png?raw=true)`
- `![Rule 1.7 at 360 px with „teraz” and „potem” at the right of its first line](https://github.com/mariusznazar/screenshots/blob/8f7b9862dc59f544d933b825433c652971b718f6/loop2/ekran-wyprawy/correction-1-phone-plaques.png?raw=true)`
- `![Rule 1.7 at 1280 × 720 with both plaques at the right of its first line](https://github.com/mariusznazar/screenshots/blob/8f7b9862dc59f544d933b825433c652971b718f6/loop2/ekran-wyprawy/correction-1-computer-plaques.png?raw=true)`
- `![„Plecak” at 360 px: the bar, then the two cards and the table](https://github.com/mariusznazar/screenshots/blob/8f7b9862dc59f544d933b825433c652971b718f6/loop2/ekran-wyprawy/correction-1-phone-plecak.png?raw=true)`
- `![The band of a discovery and the chronicle at 360 px as the shared card](https://github.com/mariusznazar/screenshots/blob/8f7b9862dc59f544d933b825433c652971b718f6/loop2/ekran-wyprawy/correction-1-phone-cards.png?raw=true)`
- `![The screen of a map run at 1280 × 720, layout unchanged](https://github.com/mariusznazar/screenshots/blob/8f7b9862dc59f544d933b825433c652971b718f6/loop2/ekran-wyprawy/correction-1-computer-screen.png?raw=true)`

Each was looked at before the push: they show only the made-up account, and no address (the open-menu shot with the address was not pushed). The browser was closed and the start stopped (`npm run local:stop`: 1 stopped).

## Choices, with the way rejected and the cost

1. **(a) The plaques in a column of the sentence (grid).**
   - Rejected:
     - moving the whole data part (minutes, count and plaques) into a right column for every row, as the mock-up draws it — a change of the look of every row of the program, which is task 5's;
     - `margin-left: auto` on the data part — the plaques still fall to a later line when it wraps.
   - Cost: a row that carries a plaque gives its condition about 100 px less, so the condition wraps earlier. Rule 1.7 „Zapas poniżej 8 szt. · Patyk” takes two lines at both 1280 and 360 px; other rows are unchanged.
2. **(b) The class `card` given by the screen by the layout it reads** (the page's layout store, which reads `innerWidth` against the same 1280 px as the media query).
   - Rejected:
     - a phone-only copy rule in `styles.css` — still a copy of the card's look;
     - the four parts as cards in both layouts — the computer layout would change, the band standing as a card of its own above the program card.
   - Cost: the drawn card follows the JavaScript layout store, not the media query. Both cross at 1280 px, and the screen already draws by that store (the tabs of the phone, the header).
3. **(e) The goods as an element of their own after the program area, placed by a grid area.**
   - Rejected: moving the band and the bar into the world area — the band would leave the program's card in the computer layout.
   - Cost:
     - in the computer layout a screen reader reads the goods after the program, where before it read them before. The keyboard order is unchanged in both layouts, since the goods hold no control;
     - the world area in the DOM no longer holds the goods, though the grid still puts them visually under the world, as D-311 says.
4. **(c) A grid with the name and „Konto” on the first row.**
   - Rejected:
     - letting the items and „Konto” wrap together — with „Wróć do przejścia …” on its own line, „Konto” still stands alone on the next one;
     - moving „Konto” before the items in the document — that only shifts the mismatch between reading order and visual order to the computer layout, where keyboard users are.
   - Cost: on the phone the keyboard and a reader reach „Konto” after the items, while the eye sees it on the first line beside the name. Remark (e) concerned this kind of mismatch on the screen of a map run; here it is the common header pattern. Accepting it is the orchestrator's choice.

There was no adaptation, no invariant test, and no move for the size threshold (the size test passes).

## Return step (`return_step.md`)

- **Foundation compared with the code changed:**
  - D-515 still holds; it says nothing of the DOM order.
  - D-311 holds: in the computer layout the goods still stand under the world. Its *Verification* `tests:` clause ("the world from the top … the backpack and the gear …") is now held through the grid case of `run-screen-phone-look.test.mjs`, which carries its `decision:` line.
  - D-334 and D-335 hold; they name no place in the row.
  - D-280 holds ("at its left the game's name … the menu „Konto””).
  - D-285 and D-157 hold (the menu's behaviour is unchanged).
  - D-276 holds (the bar of tabs is unchanged).
  - D-282 holds (three areas; "areas of their own").
  - D-370 holds (the goods are hidden with the areas).
  - D-40, D-396 and D-425 hold.
  - The *Verification* clauses of these decisions name behaviour, not structure, so none changes.
- **Decisions written or changed:** none. **Invariants:** none. **Glossary:** none. **Part map:** none; the new test file lies in `tests/view/`, and the foundation check reports 0 errors. **Rows of settlements:** none. **Environment facts:** none.
- **Guidelines corrected** (`guidelines/styleguide-browser-view.md`, edited directly by the return step's method — no skill tool, so not through `the-way-maintain-styleguide`):
  - "Section headings, group headings and cards": a card is drawn by the shared class `card`, never by a copy of its look in a screen's stylesheet;
  - "Menu bar, the menu „Konto” and the list of programs": in the phone layout the name and „Konto” stand on the first line, with the reason;
  - "The screen of a map run": the rule "Oba układy stawiają jedno drzewo … a telefon przestawia je arkuszem" now gives the phone's order and the grid in place of `order`, with the reason. Two rules are added: the cards by the layout, and the plaques at the right of the row on the first line of its condition, each with its reason.
- **Code comments corrected:**
  - the headers of `run-screen.tsx`, `world-area.tsx` and `tabs-area.tsx`;
  - the doc comments of `RunScreenView`, `TabsArea`, `DiscoveryBand` and `RuleLines`;
  - the comments of the grid, the world, the program area, the chronicle, the phone column and the goods in `run-screen.css`;
  - the plaque comments in `program-panel.css`;
  - the phone shell comment in `styles.css`.

## Other places that state what changed

- **Searches:**
  - Outside `src` and `tests`: `git ls-files -z -- ':!.the-way' ':!tests' ':!src' | xargs -0 rg -n -U` for the old test names, `goodsHidden`, `WorldArea`, `world-goods`, `run-program-place`, `order:\s`, `przestawia`, `rule-meta`, `rule-plaques`, `carries-plaques`, `menu bar wraps`, `wraps its name`.
  - In `src`: `rg -n -U` for `goods`, `order`, and the world area holding the backpack.
- **Found and changed:**
  - `guidelines/styleguide-browser-view.md:1673` (the one-tree rule; changed);
  - the comments of the source files listed above (changed).
- **Found and only reported:** none.
- **Taken over and repeated code:** none. The hand-drawn card rule was removed in favour of the shared `.card`, which merges the copy into its source.

## Defects left uncorrected

none

## Reaches beyond the dispatch

- The mock-up `the mock-up przejscie.html in the author's notes`, lines 108–118 and 226–235: where the plaques stand in a row (the column `meta` at the right, the tag above the minutes). To do 6 cites it.
- D-277, D-279, D-282, D-499, D-500, D-501 and D-507: read where they stood inside the ranges I read for the named entries. Not needed for the decision.
- Code read, to make and test the change:
  - `src/browser/view/page-layout.ts` and `phoneLayout` of `over-screen.tsx`, for the layout store;
  - `src/browser/view/controls/react-hint.tsx:62-240`, how hints find their area;
  - `tests/view/stylesheet-rules.mjs`, `tests/sim/reference-programs.mjs` (`forestDecent`) and `.claude/skills/loop2-play/compose-state.mjs`, to compose states.

## Unread material

- `plan.md` (Slices 11b, 17, 21, 22): not read.
- `reports/review-whole-report.md`, `reports/fix-2-report.md`, `reports/review-fix-1-report.md` and `reports/return-step-report.md`: not read.
- `reports/fix-1-report.md`: only lines 5, 67, 99, 113, 164, 174 and 195 (a search for the plaques and the composed states).
- `frozen-task.md`: To do 1–24 read (lines 27–117). Its other passages on the plaques, the phone tabs and the menu bar (Questions to settle, Decisions in play, Settlements to record) were not read.
- `guidelines/coding-browser-api-client.md`: measured for tokens, not read. Not touched.
- D-308: read to the start of its list of examples in *Verification* (line 11384); the rest of the entry was not read.

## Searches not found or unclear

- The handoff's paths `reports/…` resolve under the cycle's directory inside the worktree (`.runs/task-cycles/ekran-wyprawy/reports/`), not under the main checkout's `.runs/`, where the first read found nothing.
- The handoff and To do 6 name the plaques' part `rule-list-meta`. In the code that class is the group header's; the data part of a rule's row is `rule-meta`.
- Rule 2.2 of the earlier "going state" could not be rebuilt: its composing script was removed. The walk used rule 1.7 of a state composed from `forestDecent`.

## Working copies

- `.runs/correction-1/`: scripts, logs, the source copies set aside for the failing runs, the screenshots and the clone of the screenshots repository. Removed.
- `.runs/correction-1-local.log`: the log of `npm run local`, written by mistake outside the named directory. Removed.
- `.playwright-cli/`: the CLI's session files and console logs; the logs were read before. Removed.
- Left in place: the start's database under `.runs/local-start/` stays until the next start, as `loop2-play` says, and `dist/` is the ordinary build.
