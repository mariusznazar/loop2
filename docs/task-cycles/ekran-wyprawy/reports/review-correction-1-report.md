PASS c34fb7626430fed5f760ec397e76b1ff9f18238d

# Review of correction 1 (the human's remarks (a), (b), (c), (e)) — task `ekran-wyprawy`

- Range: `26c38c25289b755ef50e1b1d62a60a40bf46246d..c34fb7626430fed5f760ec397e76b1ff9f18238d` (commits `6329272e`, `1d4b75e0`, `a51157e7`, `c34fb762`). `git rev-parse HEAD` = `c34fb762…` as given. `.the-way` at `389d57f1`, equal to the gitlink.
- Method: `.the-way/task-cycle/review/SKILL.md` and `fix.md` (review of a correction made for the human's remarks; the remarks take the place of the findings file).
- Blocking findings: 0. Minor findings: 3 (all within the task). Out of scope: 0.

## Each remark: made or not

**(a) The plaques at the right of the row, also when it wraps — made.**
- `src/browser/view/rule-list.tsx:445-460` puts `rule-plaques` in the sentence, between `rule-condition` and the action line. The sentence gets `carries-plaques` (`rule-list.tsx:390-394`).
- `src/browser/program-panel.css:467-488` sets that sentence as a grid of `minmax(0, 1fr) auto`. The plaques are at column 2, row 1, `justify-self: end`. The action line, with the minutes and „Wykonano {n}×”, spans both columns underneath.
- The rules are written outside every `@media` block, so both layouts get them.
- The author's screenshots at 360 px and 1280 × 720 show rule 1.7 with „teraz” before „potem” at the right of the first condition line, above the action and its data. The screenshots are `correction-1-phone-plaques.png` and `correction-1-computer-plaques.png`, in `mariusznazar/screenshots@8f7b9862`, which I opened.
- With one plaque the CSS is the same as with two (`rule-plaques` holds one child instead of two). The author did not walk that case.
- My judgement on "about 100 px less for the condition": acceptable, for three reasons.
  - Before the correction, a row with a plaque already took one extra line. The removed rule `.rule-meta:has(> .rule-plaques)` made the data part an `inline-grid`: the plaques on a line of their own, with the time and count under them.
  - Now a row with a plaque takes an extra line only when its condition does not fit beside the plaques. Rule 1.7 does not fit. Rows 1.3, 1.8 and 1.9, which have no plaque, keep their height.
  - The arrows of all rules still stand in one column, because the action line spans both columns. The mock-up's right column (`przejscie.html` lines 108, 116–118) also takes width from the text of a row.
- Other program states stay as they were. A saved program shown during a run has no plaques. A folded group draws no rule rows. On Programy there are no plaques. In all three, no sentence carries `carries-plaques`, so those rows are unchanged.
- To do 6 places the plaques "w dzisiejszej części wiersza z jego danymi (`rule-list-meta`)". The class `rule-list-meta` belongs to the group header, and the remark binds the place on the row ("at the right of the row as the task says"). So moving the plaques out of `rule-meta` is not a departure.

**(b) The shared card — made.**
- The hand-drawn rule at the end of `src/browser/run-screen.css` is gone. It set background, border, radius, padding and colour on `.discovery-band`, `.run-program-place`, `.chronicle` and `.run-tabs-table`. The base `.chronicle { background; color }` is gone too.
- In the phone layout, `run-screen.tsx:303-305`, `:557`, `:566` and `tabs-area.tsx:265-276` give those four parts the class `card`. The two areas stop being cards there (`areaClass`), since `display: contents` gives them no box.
- In the computer layout the class set of the areas is unchanged (`screen-area card run-program`, `screen-area card run-tabs`), and the four parts are not cards.
- No card in a card:
  - the program panel element is `program-panel dense-place` (`program-panel.tsx:933`), not a card;
  - `.card` has no other user in the program panel, the rule list, the rule window or the tile table;
  - the new case in `tests/view/run-screen-phone-look.test.mjs` asserts no nested `.card` in either layout.
- No look change the remark did not ask for:
  - `.card` (`styles.css:330-337`) declares the same five properties the copy did, and `--dense-card-padding` resolves the same;
  - `.card > :last-child { margin-bottom: 0 }` changes nothing, because the last children already have margin 0 (`.chronicle-list`, `.chronicle-empty`, `run-screen.css:188-194` and `:231-234`);
  - `--radius-card` is used by `.card` alone, so the new styleguide sentence "nigdy kopią jej wyglądu w arkuszu ekranu" holds for the whole product.

**(c) „Konto” at 360 px — made.**
- The phone block of `src/browser/styles.css:298-318` makes the bar a grid with areas `"name account" "items items"`. The class names match the markup (`menu-bar.tsx:355-381`).
- The computer rules are untouched: still flex, with `margin-left: auto` on `.account-menu`.
- The author measured at 360 px with touch: „Konto” is on the first line, nothing scrolls to the side, `controlsSmallerThan48` is empty, and the open menu stays inside the window. The screenshot `correction-1-bar-phone.png` agrees.
- The focus order is judged under Minor 3.

**(e) Reading order equals visible order on the phone — made.**
- `WorldGoods` (`world-area.tsx:773-849`) is now a sibling placed after the program area and before the tabs area (`run-screen.tsx:572-581`).
- The phone column therefore shows the parts in document order: frame, body row, band, bar, then the content of the picked tab. For „Plecak” that is the two cards, then the table.
- Every `order` rule is removed from `run-screen.css`.
- The computer layout keeps its places. The grid has `"world program" "goods program" "tabs program"` with rows `auto auto 1fr`, and `.world-goods { grid-area: goods }`. The old `margin-top: var(--dense-card-gap)` became the grid gap, which has the same value. The screenshot `correction-1-computer-screen.png` shows the same placement as before.
- The goods are hidden under the end-of-run window too (`hidden={covering || hiddenUnless("backpack")}`), which keeps D-370 and To do 12's second sub-point.
- The case "each tab shows its content after the bar in the order of the document…" checks every phone tab, with no `order` declared for any part.
- Keyboard: the goods hold no focus stop. `react-item-badge.tsx:4` says the badge "holds no stop of the keyboard", and `terrain-drawing.tsx` has no `tabIndex` and no button. So the Tab order is unchanged in both layouts.
- My judgement on the screen reader order in the computer layout (now world, program, goods, tabs; before, world with goods, program, tabs): acceptable.
  - It follows from one tree for both layouts (D-515; the styleguide's reworded rule at `guidelines/styleguide-browser-view.md:1676` gives "czytnik i klawiatura idą za dokumentem" as its reason).
  - Neither order matches the two-column view in reading order anyway.
  - The goods keep their headings „Plecak …”, „Wyposażenie” and „Rysunek mapy”, so a reader can still jump to them.
- The goods now stand in no `screen-area`. D-282's *Verification* ("the world, the program and the tabs of the screen of a map run … each an area of its own") still holds. The hint code only looks up `.screen-area` from a hint stack (`react-hint.tsx:79-93`), and no stack lies in the goods. So nothing reads the goods as part of the world area any more. That is a note, not a finding.

**Let through — not touched.**
- „▶︎” (`run-header.tsx`): not in the diff.
- The 2 px gap (`--tab-padding-inline-run-phone`): not in the diff.
- Hint (f) (`hints.ts`): not in the diff.
- Invariant tests: none changed.
- Token budget: the correction adds 306 tokens of styleguide text required by the return step, and stays within 127 000 (re-measured below).

## Findings

### Critical
none

### Important
none

### Minor

**Minor 1 — the new styleguide rule says more than the code does.**
- Place: `guidelines/styleguide-browser-view.md:1677`, the rule „Kartą jest w komputerze obszar programu i zakładek, a w telefonie każda ich część”.
- What is wrong: in the phone layout, the program area also holds the bar of the tabs (`run-phone-tabs`), which is no card. `run-screen.css:2414` says "The bar has no frame of its own (`przejscie.html` line 121)". So "każda ich część" names a part the code deliberately leaves unframed.
- Why it matters: a later change that follows the rule literally would frame the bar, against the mock-up.
- Fix: name the four parts — „a w telefonie pasek odkrycia, miejsce programu, kronika i tabela”.
- Evidence: `run-screen.tsx:557`, `:566`, `tabs-area.tsx:265-276` (the only parts given `card`), and `run-screen.css:2409-2417`.

**Minor 2 — two costs of the phone bar's grid that the report does not name.**
- Place: `src/browser/styles.css:298-318`.
- (i) Waiting screens and the login card. Their bar is `div.menu-bar` with the name alone (`menu-bar.tsx:346-351`). In the phone layout it now has an empty explicit row `items` and an empty column `account`. A grid keeps the gap between explicit tracks even when they are empty, so this bar is `--space-xs` (4 px) taller than before at phone widths. I did not measure this in a browser.
- (ii) Page areas from about 800 to 1279 px. These are in the phone layout by D-396. The bar now always takes two lines there, while the old `flex-wrap` kept one line wherever everything fitted.
- Neither breaks anything. D-396 and the styleguide (`:943-948`) make 360 px the width the phone layout is designed for. Both are look changes the remark did not ask for, and both are cheap to accept or to fix. For (i), a separate phone rule for the name-only bar, or giving it no areas, removes the gap.

**Minor 3 — on the phone, „Konto” comes after the items for the keyboard and a reader, while the eye sees it on the first line.**
- Place: `styles.css:298-318` with `menu-bar.tsx:355-381`. The DOM order is name, items, „Konto”; the eye sees name and „Konto” on line 1 and the items under them.
- Judgement: acceptable.
  - Remark (e) is scoped to „Plecak” on the screen of a map run.
  - No rule of the styleguide requires document order to equal visual order in the bar.
  - Focus still moves through the bar in an order that keeps its meaning: navigation first, then the account.
  - Each fix the author rejected moves the mismatch into the computer layout. Putting „Konto” before the items would need `order` there, and that is the layout where keyboard users are.
- Still Minor, because the trade-off is written nowhere. The styleguide line at `:1342-1343` gives the phone placement but not that the keyboard reaches „Konto” after the items. A later change could "repair" it by reordering the DOM and break the computer layout.
- Fix: add half a sentence there, e.g. „klawiatura i czytnik dochodzą do „Konto” po pozycjach, jak w układzie komputera”.

## Declined to judge
- How „▶︎” is drawn in Chrome on Android: let through by the human's remark 1.
- The 2 px gap where the mock-up has 3 px: let through by remark 2 (d).
- The discovery hint that does not return after „Pokaż podpowiedzi od nowa”: let through by remark 2 (f), moved to task 6.

## Checks

| Check | Command or method | Result |
|---|---|---|
| Head and pin | `git rev-parse HEAD`; `git -C .the-way rev-parse HEAD`; `git ls-files --stage -- .the-way` | `c34fb762…`; `389d57f1…` on both |
| Build | `npm run build` | exit 0. It rebuilt the ignored `dist/`; `WorldGoods` and `carries-plaques` are present in the output |
| Focused view tests | `node --test --test-reporter=dot` on `menu-bar-look`, `rule-plaques`, `rule-plaques-look`, `run-screen-phone-look`, `run-screen`, `world-area`, `world-goods`, `world-goods-look`, `world-look`, `now-frame`, `tabs-area`, `condition-lines`, `menu-bar` (`tests/view/*.test.mjs`) | exit 0, 138 passing, 12 s |
| Foundation check, without `--skip-test-citations` | `python -B .the-way/elements/common/foundation_check.py` | exit 0, "0 errors" |
| Instruction files | `python -B .the-way/instruction-files/check_instructions.py` | exit 0, "0 error, 0 warn, 126 info" |
| Formatting | `npx prettier --check <the 18 touched .ts/.tsx/.mjs/.css files>` | exit 0 |
| Lint | `npx eslint <the 14 touched .ts/.tsx/.mjs files>` | exit 0 |
| Size rule | `npm test -- tests/quality/test_function_and_file_size.py` | exit 0, 2 tests, 16 s |
| Guideline budget | characters ÷ 2.5 of `styleguide-browser-view.md` (158 467), `testing.md` (104 124), `coding.md` (18 419), `coding-browser-module.md` (30 015), `coding-browser-api-client.md` (3 720), via PowerShell `Get-Content -Raw -Encoding utf8` | 314 745 characters = 125 898 tokens, at or under 127 000; matches the author's number |
| Do the new tests fail on the base? (by reading, not run) | compared each new assertion with the base code | Every new case would fail on the base: `menu-bar-look` (the base is `flex-wrap`, no areas); `rule-plaques` (plaques under `rule-meta`); `rule-plaques-look` (no `carries-plaques` rules); `run-screen-phone-look` order case (`order: 1` declared, goods before the band) and card case (no `card` class, hand-drawn look). Not run: it needs a second worktree with dependencies and a build. |
| The author's screenshots | the six files of `mariusznazar/screenshots@8f7b9862`, `loop2/ekran-wyprawy/correction-1-*.png`, downloaded with `gh api` and viewed | They agree with the report: bar at 360 px; rule 1.7 plaques at 360 and 1280; „Plecak” order at 360; band and chronicle as cards at 360; the computer screen's placement unchanged |
| Changed tests outside the correction's need | read the whole test diff | None. `now-frame`, `world-look`, `world-goods-look`: props removed or mount switched to `WorldGoods` only. `world-area`, `world-goods`: structural expectations moved for the split, and D-311's "under them the backpack…" `decision:` line moved with its claim to the grid case of `run-screen-phone-look.test.mjs`, where it is held through the grid areas. No expectation was weakened without a reason in the remark. |
| Other places that state what changed | `rg` over the tracked files outside `.the-way` for `world-goods`, `run-world`, `world-area`, `order:`, `przestawia`, `.menu-bar`, `rule-plaque`, `rule-meta`, `goodsHidden`, and over `src` for `card.run-`, `.screen-area.card`, `radius-card` | No stale statement in the code or guidelines beyond Minor 1. `coding-browser-module.md:97` lists `world-area.tsx` as `copy`, which is still true. |
| Run in a browser | not done | The author's measured boxes and screenshots leave no doubt on the four remarks. Minor 2 (i) is reasoned from the grid's gap rule, not measured. |

No check ran longer than 15 minutes.

## Reaches beyond the dispatch
- D-282 and D-370's sentence in D-311, in `foundations/decisions.md:4685-4722`: whether the goods may stand outside every area.
- `src/browser/view/controls/react-hint.tsx:55-244`: how a hint finds its area and gives focus, now that the goods left the world area.
- `src/browser/view/page-layout.ts` and `phoneLayout` in `over-screen.tsx:51-53`: whether the class `card` given by the layout store crosses 1280 px together with the media query.
- `src/browser/view/menu-bar.tsx:255-384` and `src/browser/tokens.css:182-186`: the classes of the bar and the gap values, for (c) and Minor 2.
- `src/browser/view/program-panel.tsx:925-933`: whether the program place holds a card.
- `frozen-task.md` lines 78-85 (the sub-points of To do 12): the goods hidden under the end-of-run window, and the contents of tabs not picked kept hidden rather than removed.
- The author's six screenshots in `mariusznazar/screenshots@8f7b9862`: to check the report's measured claims by eye.

## Working copies
- `.runs/review-correction-1/`: the two diffs, the logs of the checks and the six downloaded screenshots. Removed by full path before returning. I took no screenshot of my own and kept none.
- `dist/` was rebuilt in place by `npm run build`. It is the ordinary ignored build of the same head.

## Unread material
- `D-285`: read to the start of its *Verification* (`decisions.md:4724-4744`); the rest is not read.
- `D-346`: read to the start of its rationale (`:12598-12617`); the rationale is not read.
- `D-335`: read to the start of its rationale (`:12366-12406`); the rationale is not read.
- `D-334`, `D-311`, `D-515`, `D-280`, `D-276`, `D-157`, `D-282`: read whole.
- `reports/review-whole-report.md` and `reports/review-fix-1-report.md`: not read. The handoff names them for context only.
- `reports/correction-1-handoff.md` and `correction-1-report.md`: read whole.
- The guideline files `styleguide-browser-view.md`, `coding.md`, `coding-browser-module.md` and `testing.md`: each read whole.
- The frozen task: To do 6 with its sub-points, 8, 9, 12 with its sub-points, 15, and the acceptance criteria are read. Its Questions to settle, Decisions in play and Settlements to record are not read.

## Searches not found or unclear
- The paths `.runs/task-cycles/ekran-wyprawy/reports/…` in the dispatch resolve under the worktree's `.runs/`. They do not resolve under the main checkout's `.runs/`, where the first read found nothing.
- To do 6 names the plaques' place `rule-list-meta`. In the code that class belongs to the group header, and the row's data part is `rule-meta`. This does not change the judgement above.
