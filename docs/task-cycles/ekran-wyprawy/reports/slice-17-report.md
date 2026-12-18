Status: done with concerns

# Report — executor of Slice 17, task `ekran-wyprawy`

Base of the slice: `86fdd6ef8bf6c33196213e4cc8ffc6a97eac62ac`. `.the-way` at `389d57f1` (matches the gitlink).

## Commits

- `e2ff911eeab42f8ef173cc9ccb22112a3b5735f4` feat: :sparkles: the screen of a map run takes the layout of the page and, in the phone layout, stands as one tree with the tabs Program, Kronika and Plecak, their counters and the contents of the tabs not picked hidden

## Files changed (added / removed lines)

| File | + | − |
|---|---|---|
| `src/browser/view/page-layout.ts` (new) | 62 | 0 |
| `src/browser/view/run-screen.tsx` | 143 | 12 |
| `src/browser/view/tabs-area.tsx` | 53 | 24 |
| `src/browser/view/world-area.tsx` | 10 | 2 |
| `tests/view/run-screen-phone.test.mjs` (new) | 727 | 0 |

(`git show --stat HEAD`: 5 files, 995 insertions, 38 deletions.)

## What was made

- `page-layout.ts`: `createPageLayout()` — the layout of the page area as a store (`subscribe`, `snapshot`), the phone below `PHONE_BELOW` read through `phoneLayout()` of `over-screen.tsx`, following `resize` while a listener stands and telling listeners only when the layout changes; `COMPUTER_LAYOUT`, the store of a screen given none.
- `createRunScreen(panel, controls, chronicle, reading = NO_WINDOW, layout = COMPUTER_LAYOUT)`: without the fifth argument the screen stays in the computer layout whatever the width, so every existing test keeps the computer layout; the game (`run-entry.ts:234`) still passes none — Slice 18's.
- `RunScreenView` reads the layout and the chronicle memory's snapshot (`useSyncExternalStore`), tells the memory the layout (`chronicle.setLayout` in a layout Effect), and in the phone layout: the header gets `phone`; the program's area holds, after the band of a discovery, the shared `ReactTabBar` (class `run-phone-tabs`) with „Program”, „Kronika”, „Plecak” and their counters; the panel's place, the chronicle, the element of the two cards (`world-goods`) and the table's wrapper are `hidden` while their tab is not picked. The tree keeps the three areas and every part at the same place in both layouts: the phone adds its bar (a fixed slot) and the `hidden` attributes and leaves out the bar „Kronika”/„Teren”. `RunScreenView` grew from about 95 to about 125 code lines.
- Counters (pure `phoneTabs`): „{n} grupa/grupy/grup” of `copy.program.groups.length` through `countedName`; „+{n}” from `snapshot.newEntries`, no counter at 0; „{pieces}/{cap}” from `backpackCount` and `backpackCap`. All in `text-label` (no `invites`).
- In the phone layout a click on „Teraz”/„Potem” that names a rule, „Zakończ” of the header and „Zakończ” and „Otwarte: {mapa} →” of the end-of-run window pick „Program” first (`programFirst`, a `flushSync` pick before the act) — see Choices, item 1.
- `tabs-area.tsx`: optional `phoneTab`; given it, no bar, the chronicle and the table both in the page, each `hidden` unless its tab; left out, the computer layout exactly as before (the content not picked is left out, as before).
- `world-area.tsx`: optional `goodsHidden` on `world-goods`.
- The hints of the program's column: nothing in `program-panel.tsx` was needed; the hidden place makes `lay` count nothing, and the shared hint reads again on the change of size when the place is shown (jsdom test with a driven `ResizeObserver`, and the real browser, below).

## Checks (command — exit code)

Test written first, failing run before the code (with `page-layout.ts` an empty stub):
- `npm test -- tests/view/run-screen-phone.test.mjs` — exit 1 (10 cases, 9 failed at their assertions; the case "a screen given no layout…" passed against the stub, see mutation 1).

After the code:
- `npm test -- tests/view/run-screen-phone.test.mjs` — exit 1 once (a harness bug in the test: `layout: undefined` fell to the destructuring default; fixed in the test with the option `pageLayout: false`), then exit 0 (10/10); after the eleventh case and the quotation fixes, on the committed source: exit 0 (11/11).
- `npm test -- tests/view/run-screen.test.mjs` — exit 0
- `npm test -- tests/view/tabs-area.test.mjs` — exit 0
- `npm test -- tests/view/world-area.test.mjs` — exit 0
- `npm test -- tests/view/hints-run-screen.test.mjs` — exit 0
- `npm test -- tests/view/hints-program-panel.test.mjs` — exit 0
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0
- `npx eslint src/browser/view/page-layout.ts src/browser/view/run-screen.tsx src/browser/view/tabs-area.tsx src/browser/view/world-area.tsx tests/view/run-screen-phone.test.mjs` — exit 1 once (two unused imports in the test), then exit 0
- `npx prettier --check` (same five files) — exit 0
- `python -B .the-way/elements/common/foundation_check.py` — exit 1 once (9 errors: `decision:` quotations of the new test not beginning a sentence of D-396, D-276, D-515, D-346), then exit 0 ("0 errors") after the quotations were made whole sentences or sentence starts.

Mutations seen failing (each restored from a copy before the commit):
- `COMPUTER_LAYOUT.snapshot` reading the page area — `npm test -- tests/view/run-screen-phone.test.mjs` exit 1 ("a screen given no layout…").
- `chronicle.setLayout(layout)` removed — same command exit 1 (the „Kronika” counter case).
- The eleventh case ("„Zakończ” and „Otwarte: {mapa} →” of the end-of-run window pick „Program” first…, and the acts of the computer layout leave the pick of the phone as it was") was written after the code and was not seen failing.

Not run: the full gate (`npm test` with no file) — held back by the handoff (WAY-160); `python -B .the-way/instruction-files/check_instructions.py` — not among the slice's Checks. No failing test on the base to measure: none of the focused checks failed.

No check ran longer than 15 minutes.

## Own-work check (WAY-164)

- Requirement most likely unmet: To do 12/13 and D-482 as the Goal puts it — "hidden, they count nothing, and they stand and count once it is shown (D-482), which the shared hint reads again on a change of size". jsdom lays nothing out, so the test drives a stand-in `ResizeObserver`; whether a real browser reports the change of size of a frame inside a part that stops being `hidden` was unproven.
- Check: the game wired for a moment to give the run screen `createPageLayout()` (`run-entry.ts`, reverted with `git checkout` before the end), `npm run local`, Chromium through `playwright-cli` at a page area 360 × 780 px, a fresh account, „+ reguła” so that hint 8 („Zmiana działa już w tym przejściu…”) stands in the program's column, „Kronika” picked, a `ResizeObserver` of the page put on that frame, „Program” picked.
- Result: under „Kronika” the frame is in a `hidden` part with a box of height 0; after „Program” the frame is shown (box 114 px), the observer reported the sizes `[0, 84]`, and the stack had laid itself again (2 controls under it `inert`, none while hidden). Passed.

## Walk (walkthrough.md)

What the change alters for a user of the game as committed: nothing visible — the game gives the screen no layout until Slice 18, so it stays in the computer layout at every width; the phone tree is reachable only through `createRunScreen` with a layout. The walk therefore checks that the computer layout and the shared paths (the header's controls, the hints, „Zakończ”) are unchanged, and, as the own-work check, the phone tree with a temporary wiring.

Requirements left to a later slice, as the Goal gives: the walk of `frozen-task.md:77-81` and `:85-88` (To do 12 and 13) in the game — Slice 18; the arrangement by `@media` (the bar sticking to the top of the window, the order of the parts in one column, the equal height of „Kronika” with and without its counter, hint 6 lying over the band or the bar) — Slice 22.

| Case | By what | Verdict |
|---|---|---|
| 1. Computer layout 1280 × 720: bar „Kronika”/„Teren”, „Kronika” picked, the chronicle shown, the table left out, the two cards and the program panel shown, header with „Restart” and „Zakończ”, no bar of the phone, no „⋯” | Chromium (playwright-cli, session without touch), `https://127.0.0.1:65500`, page state read by `eval` | pass |
| 2. „Teren” shows the table and leaves out the chronicle; „Kronika” back | same | pass |
| 3. The game as committed at 360 × 780: the computer tree stays (no bar of the phone, no `hidden` part), as the Goal gives until Slice 18 | same | pass |
| 4. „Zakończ” in the computer layout with no unsaved changes ends the map run at once and the game opens `#/postac/1` (the wrapper of `end`) | same | pass |
| 5. Hints 2 and 3 stand on the run screen of a fresh game (the controls the screen now spreads still carry the tracker) | second session, fresh account | pass |
| 6. Phone tree with the temporary wiring at 360 px: bar „Program 1 grupa” (picked), „Kronika +1”, „Plecak 0/15”; chronicle, cards, table `hidden`; „⋯” in the header | `https://127.0.0.1:50589`, `eval` | pass |
| 7. Hint 8 of the program's column hidden under „Kronika”, shown and laid again under „Program” | same (own-work check above) | pass |
| 8. Width across 1280 px both ways: „Plecak” at 360 → 1300 shows „Kronika” (nothing picked there yet) → „Teren” picked → 360 shows „Plecak” → 1300 shows „Teren” | same, `playwright-cli resize` | pass |
| 9. Side observation | — | see below |

What I did not check: touch (both sessions without touch: no case here needs a tap); Firefox and Edge; the look of the phone tree (no stylesheet yet — Slice 22); hint 6 over the band or the bar; Teraz/Potem in the real browser (covered by the jsdom case only); the console beyond the expected 401 of `/api/account` before sign-in and the expected mail `ESOCKET` lines.

Side observations:
- With the temporary wiring and today's stylesheet, „Plecak” shows its two cards in the world area, above the band and the bar of the tabs, and with „Program” picked the area under the drawing stands as an empty card — the tree is in place, its arrangement is Slice 22's. The document order puts the two cards before the band and the bar, so in the phone layout the keyboard order of „Plecak” differs from the visual order Slice 22 will give unless it rearranges by more than `order` (concern for Slice 22).
- In the first session, after „Pokaż podpowiedzi od nowa”, „Restart” and a new send, hints 2 and 3 did not stand again, while hint 1 did on the page of the map. Not compared with the base; the code of the tracker, of the restoring and of the game view is untouched by this slice, and case 5 shows the screen draws hints 2 and 3. Verdict: do not know.

Screenshots: two inspected (computer 1280 px; phone 360 px with the temporary wiring), none kept or moved to the screenshots repository — the first shows no change of the product, the second a wiring the game does not have yet; both removed.

## Choices

1. „Zakończ” (header and end-of-run window), „Otwarte: {mapa} →” and a click on „Teraz”/„Potem” that names a rule pick „Program” first in the phone layout, in `createRunScreen`. The Goal does not name this, but To do 12 and D-515 do, the slice owns `onShowRule` and the controls the screen hands on, and the handoff says the task binds where the section says less. Way rejected: leave it to a later slice — cost if wrong: if a later slice holds the same requirement (for example in the game view), the two need merging there. „Otwarte: {mapa} →” was included because D-173 lets it ask the same question.
2. The bar of the phone stands in the program's area after the band, and the two cards stay in the world area, so no part changes its place in the tree between the layouts (the Goal); the visual order is left to `@media` (Slice 22).
3. In the computer layout the content not picked („Kronika”/„Teren”) is still left out, as before; only the phone hides. Way rejected: hiding in both layouts — changes the computer layout, which the Goal keeps "as it is". Cost: crossing from the phone to the computer with „Kronika” picked in the computer leaves the hidden table out (built again when „Teren” is picked); no state of its own is lost.
4. The bar of the phone takes `dense onPanel` and the class `run-phone-tabs`, as the run screen's other bar; Slice 22 may change it.
5. The store calls `phoneLayout()` and listens on `window` only while a listener stands; it tells listeners only at a crossing.
6. The „Kronika” tab at zero has no counter element; the same height with and without it is a rule of the stylesheet (Slice 22).
7. The new test builds its own harness (as `tests/view/run-screen.test.mjs:77` and `tests/view/hints-run-screen.test.mjs:108` each do) with a real `createPageLayout()` driven by `innerWidth` and `resize`.

No adaptation of section 4 (plan vs code); no invariant test changed.

## Reaches beyond the dispatch

- `src/browser/view/chronicle.ts:120-230` — the semantics of `setLayout`, `pickPhoneTab` and the counting, which the screen calls.
- `src/browser/view/controls/react-hint.tsx:1-380` — whether hidden stacks count and what reads them again (the Goal's stop condition).
- `src/browser/view/controls/react-tab-bar.tsx:100-152`, `src/browser/view/controls/react-button.tsx:60-68, 380-409` — the bar's classes and how a counter renders.
- `src/browser/view/run-header.tsx:56-244` — the `phone` prop and the menu „⋯”.
- `src/browser/view/body-row.ts:320-354` — the backpack heading the „Plecak” counter follows.
- `src/browser/sim/data/hints.ts` (ids and places), `src/browser/view/hint-moments.ts:43-92` — which hint stands in the program's column, for the test and the walk.
- `src/browser/view/run-entry.ts:180-260` — how the game builds the controls (plain object, safe to spread).
- `foundations/decisions.md` D-396 and D-276 (their first sentences) — to quote them in the test.
- Tests read for their harnesses: `tests/view/run-screen.test.mjs` (1-460, 700-850, 1030-1210), `tests/view/hints-run-screen.test.mjs:1-200`, `tests/view/hints-program-panel.test.mjs:1-280, 385-425`, `tests/view/hint-frame.test.mjs:40-100, 360-440`, `tests/view/over-screen.test.mjs:20-60`, `tests/view/run-header-phone.test.mjs:1-60`, `tests/view/page-document.mjs:1-160`, `tests/sim/program-fixture.mjs`.
- `.claude/skills/loop2-play/SKILL.md:1-102` — to run and operate the game.

## Working copies

- `.runs/slice-17/` (logs, a probe script, editing scripts, two backups for mutations, two screenshots) — removed.
- `.runs/local-start/43924-65500-5832632ff2a1ddc2/` and `.runs/local-start/13744-50589-3e8f1626a39e2abd/` (databases of the two local starts) — removed.
- `.playwright-cli/` (the CLI's working files of my three sessions, created by them) — removed.
- The temporary edit of `src/browser/view/run-entry.ts` — reverted with `git checkout`; `dist/` rebuilt from the committed source by the last run of the phone test. Tree clean.

## Other places that state what changed

Searched (`git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U`) for `createRunScreen\(`, `phoneLayout\(`, `PHONE_BELOW`, `Kronika”\s+i\s+„Teren”`, `trzema\s+obszarami`, `three\s+areas`, `foundations/decisions.md` left out (the foundation step's).

Changed, in the files of the Change: the module comments of `run-screen.tsx` (a paragraph on the layout and the phone tree), of `RunScreenView` and `createRunScreen`; of `tabs-area.tsx` and `TabsArea`; of `world-area.tsx`.

Named only, outside the Change:
- `guidelines/styleguide-browser-view.md:837` (Good of "Two layouts…": the run screen in the phone layout with three areas „Kronika” i „Teren”), `:892-894` (the run screen in the phone layout: world, program and the area with „Kronika” and „Teren”), `:1159` („Kronika” and „Teren” as the run screen's tabs, with no word of the phone's „Program”/„Kronika”/„Plecak”) — they state the old phone layout against D-515.
- `src/browser/run-screen.css:12` and `:80` — the phone layout as one column of the three areas; Slice 22.
- `src/browser/view/run-entry.ts:234` — the game gives no layout yet; Slice 18.
- Still true, unchanged: "three areas" in `run-screen.tsx`, `tests/view/run-screen.test.mjs`, `tests/view/end-window-game.test.mjs`, `src/browser/styles.css:239` (the tree keeps three areas).

Repeats (code taken over), none in the files of the Change to merge with:
- The „Plecak” counter `${backpackCount(...)}/${backpackCap(...)}` (`run-screen.tsx`, `phoneTabs`) repeats the numbers of `backpackHeading` in `src/browser/view/body-row.ts:326`; a shared `backpackFill` there would serve both.
- Following the layout on `resize`: `src/browser/view/map-catalog.tsx:212` and `src/browser/view/over-screen.tsx:222` each read `phoneLayout()` on their own; `createPageLayout` could serve them.
- `PageLayout` (`page-layout.ts`) is the same union as `ChronicleLayout` (`src/browser/view/chronicle.ts:30`).
- The test's stand-in `ResizeObserver` (`drivenSizes`) is like the one of `tests/view/hint-frame.test.mjs:377`, and its harness like `tests/view/run-screen.test.mjs:77` — test files, each with its own harness as the repository does today.

## Unread material

none — every guideline file named was read whole (`guidelines/styleguide-browser-view.md` in two pages, 1-995 and 996-1659), D-346, D-370, D-425, D-482 and D-515 whole, the given ranges of code and the passages of the task as copied in the handoff.

## Searches not found or unclear

- Whether picking „Program” first at „Zakończ” and at „Teraz”/„Potem” (To do 12, D-515) belongs to Slice 17: the Goal does not name it and I could not see the rest of the plan; implemented here (Choices, item 1).
- Why hints 2 and 3 did not come back after „Pokaż podpowiedzi od nowa”, „Restart” and a new send in the running game (side observation 2): not compared with the base, cause unknown.
