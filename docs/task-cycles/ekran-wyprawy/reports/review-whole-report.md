FAIL 4dd6f99c6ac61f370de71527238cda6f7322e9bd

# Review of the whole change — task `ekran-wyprawy`

Range `13b1327b..4dd6f99c6ac61f370de71527238cda6f7322e9bd` (54 commits, 86 files); `git rev-parse HEAD` confirmed; `.the-way` at `389d57f1`, equal to the gitlink. Method: `.the-way/task-cycle/review/SKILL.md` and `whole_change.md`. No slice had a review of its own, so every slice is judged here.

Counts: 5 blocking (0 Critical, 5 Important), 18 Minor, 0 out of scope (2 lines under Declined to judge).

## Blocking findings

### 1. Important — the number of nature energy stands in `text-strong` while D-178 says `text`, and the test that asserts `text-strong` quotes the sentence that says `text`

- Where: `src/browser/styles.css:747-750` (`.value-cell-number { color: var(--text-strong) }`, every cell, energy included); `tests/view/body-row-cells.test.mjs:170` (line `decision: D-178 "… in the role `text` at every value of the energy, zero included"`) over a case that now expects `var(--text-strong)` for the energy at 0, 90 and 100 (diff of that case, lines 192–255); `foundations/decisions.md:7833` (D-178, current, binding: „The body row ends with „Energia natury {n}” … in the role `text` at every value of the energy, zero included”; *Verification*: „the number of the energy in `text` at 0, 90 and 100”).
- What is wrong: To do 8 moves the number of every card to `text-strong` (mock-up line 86, projected D-40). D-178 is no entry of *Decisions in play*, is not projected in the definition (0 hits for D-178 in `definicja_projektu_4_loop2.md`), and neither the plan's *Foundation entries* nor the foundation step touched it. The code now does what a current binding decision forbids, and the test's `decision:` line claims the opposite of what the test asserts. The foundation check passes only because the quotation still stands in D-178. The executor of Slice 7 named the stale quotation (slice-7 report, "Tests changed") and left it.
- Why it matters: the log says one colour and the screen another; the next agent who reads D-178 will "fix" the screen back, or a reviewer will hold back a change for it. The test now protects nothing D-178 says.
- Evidence: the lines above; `npm test -- tests/view/body-row-cells.test.mjs` exit 0 (9 pass) — green while asserting against the decision it cites.
- Comes from: Slice 7 (`e46f243b`, the stylesheet and the test change); root a gap of the task and of the plan's *Foundation entries*, which did not list D-178. The cure changes an approved decision beyond what the task carries, so it is a question for the human (change D-178's sentence and *Verification* to `text-strong`, or keep the energy number in `text`).
- Contradiction: yes — D-178

### 2. Important — a second „Zakończ” from the menu „⋯” while the question stands drops the focus on the page body

- Where: `src/browser/view/controls/react-more-menu.tsx:104-106` (`pick`: the menu closes and, for an action with `takesFocus`, gives the focus to nothing); `src/browser/view/run-header.tsx:111` („Zakończ” is `takesFocus: true`); `src/browser/view/run-entry.ts:112-113` (`askToEnd`: `if (asked === null) return;`, no `focusQuestion`); `src/browser/view/run-screen-state.ts:207` (`ask` returns `null` while a question stands, and after halt).
- What is wrong: D-324 lets a second „Zakończ” act while the question stands and leave it standing. In the phone layout that „Zakończ” is an item of the menu „⋯”: the focused item is removed as the menu closes, `pick` does not return the focus to „⋯” because the action is marked as taking the focus itself, and the result does not take it (no new question, no `focusQuestion`). D-501, written by this change (row 16), says: „after the pick of an action that leaves the player on the same screen, such as „Restart”, it returns to „⋯”, unless the result of the action takes the focus itself, as the question of D-173 after „Zakończ” does.” Here the player stays on the same screen and the result takes nothing, so the focus has to return to „⋯”. The styleguide rule "Focus does not fall to the page" says the same. The same path drops the focus after halt (`ask` returns `null` there too).
- Why it matters: a keyboard user in the phone layout (a narrow computer window included) who presses „Zakończ” again lands on the page body and starts the screen from the top.
- Evidence: a probe in a worktree of the head (`.runs/review-whole/head`, removed): a copy of `tests/view/run-screen-phone-acts.test.mjs` with one case appended —

  ```js
  const { view } = await viewOf(renamed(going()));
  await fromMenu(root, "Zakończ");
  assert.ok(questionOf(root), "precondition: the question stands");
  moreOf(root).focus();
  await press(moreOf(root));
  const end = buttonIn(headerOf(root), "Zakończ");
  end.focus();
  await press(end);
  assert.notEqual(pageDocument().activeElement, pageDocument().body, "focus fell to the body");
  ```

  `npm test -- tests/view/review-probe.test.mjs`: exit 1, the 8 cases of the file pass, the probe fails with „focus fell to the body” (`activeElement` was `<body>`). No test of the range covers a second „Zakończ” of the menu.
- Comes from: spans Slice 3 (`95f850ad`, `takesFocus` gives the focus away unconditionally) and Slice 8b (`2cb04f7d`, `9b523229`: „Zakończ” marked `takesFocus`); Slice 18 (`11579ffb`) wired it into the game. A fix: let `pick` return the focus to „⋯” when, after `onPick`, the focus is on nothing (body, or the removed item), or have the screen tell the menu whether the question took it.
- Contradiction: yes — D-501 (row 16 of *Settlements to record*)

### 3. Important — the world stays one card round the scene, the body row and two card-looking blocks: a card in a card, and a difference from the mock-up the task does not name

- Where: `src/browser/view/run-screen.tsx:346` (`<section className="screen-area card run-world">` round the whole world in the computer layout); `src/browser/view/world-area.tsx:141-167` (`world-goods` with `world-pack` and `world-map` inside it); `src/browser/run-screen.css:2361-2368` (`.world-pack, .world-map`: `background: var(--panel)`, frame `divider`, `--radius-card`, card padding — the look of `.card`, under another name); the phone block at the end of `run-screen.css` (the frame „Teraz / Potem” and the body row drawn as one card in two pieces).
- What is wrong: the mock-up R-A (`przejscie.html`, layout `a`, the `stack` of the left column) has four separate blocks: a card holding the scene and „Teraz / Potem” only (padding 10 px), the four cells on the page with no card round them, the backpack-with-gear card and the drawing card side by side on the page, and the card of the tabs. To do 4 asks for „Scena i oba wiersze stoją w jednej karcie”, To do 15 for „Plecak z wyposażeniem stoją w jednej karcie, a rysunek mapy w drugiej, obok”. The change keeps the old world card and puts the body row and two framed blocks on `panel` inside it. The styleguide rule "Section headings, group headings and cards" binds: „Sekcja, która leży już w bloku na `panel` … dostaje tylko nagłówek, bez karty w karcie”, Bad „karta w karcie”. Dropping the class `card` while copying its look does not avoid the rule (the comments at `world-area.tsx:1-15` and `run-screen.css:2337-2351` say the blocks "carry no card class, since the world is a card already"). The phone layout keeps the body row inside the scene's card too (Slice 22 report: rejected "leaving the body row without the frame (the mockup draws the cells on the page)"). No passage of the task names these differences, so the first acceptance criterion fails for them.
- Why it matters: the player sees frames inside a frame on the computer — the double frame the styleguide forbids — and a body row fenced into the scene's block on both layouts, where the mock-up gives the scene and „Teraz / Potem” a block of their own; the screen that later agents take as the model (styleguide "Sections of screens") carries the departure.
- Evidence: the lines above; `przejscie.html` layout `a` (`<div class="stack"><div class="card" style="padding:10px">${SCENE(false)}…${NOW}</div>${BODY}<div … grid-template-columns:1fr 220px …><div class="card">${PACK}</div><div class="card">${MAPDRAW}</div></div><div class="card desk-only" …>${TABS…}</div></div>`); the Slice 21 report, "Choices", and the Slice 22 report, "Choices".
- Comes from: spans Slices 13 (`cb600cb2`, the two parts inside the world), 20 (`45820993`, the frame „Teraz / Potem” kept as the top of the world card), 21 (`48d0aa45`, the card look on the two blocks) and 22 (`2582e125`, the phone card in two pieces); a gap of the plan, whose Slices 13 and 21 ask for "two cards" inside the world element. The way that holds the task, the mock-up and the styleguide: no card round the whole world in the computer layout — a card for the scene with „Teraz / Potem”, the body row on the page, the two cards beside each other — and the same blocks in the phone column.
- Contradiction: no

### 4. Important — a declaration kept in the phone layout only so that a test passes; the test's phone assertion protects nothing

- Where: `src/browser/run-screen.css:103` (`grid-template-columns: minmax(0, 1fr);` inside `@media (width < 1280px) { .run-screen-areas { display: flex; flex-direction: column; … } }`), with the comment at `:228-231`: „The width of the one track the column had as a grid, `minmax(0, 1fr)`, stays declared though a flex column ignores it: a case of the left column's width in tests/view/world-goods-look.test.mjs reads it.”; `tests/view/world-goods-look.test.mjs:293-306` (the case "the left column of the screen stays 706 px wide on a computer and the program takes the rest", which asserts that declaration for the phone).
- What is wrong: the value has no effect on a flex container and exists only to make that test pass (WAY-409); the phone half of the case passes whatever the phone layout does with the column. The one column of the phone is held by `display: flex; flex-direction: column` and `display: contents`, which the case does not read.
- Why it matters: product code written for a test, and a case that would stay green with the phone column broken.
- Evidence: in a worktree of the head, the declaration deleted: `npm test -- tests/view/world-goods-look.test.mjs` exit 1 (that case alone fails), `npm test -- tests/view/run-screen-phone-look.test.mjs` exit 0 (8 pass) — the layout's own test does not miss it.
- Comes from: Slice 22 (`2582e125`), keeping what Slice 21's test (`48d0aa45`) asserts. Fix: delete the declaration and its comment, and let the case assert the phone column through the flex rules (or drop its phone half, which `run-screen-phone-look.test.mjs` covers).
- Contradiction: no

### 5. Important — the whole screen was never set beside the mock-up, as the first acceptance criterion and the plan require

- Where: Slice 23 report, section "Whole screen set beside the mock-up": „I compared the header and read the rest of the screen only for what this slice touches … I did not set the lower parts of the screen (scene, body row, program, tabs) against the mock-up in this slice”; the mock-up's screenshots kept in working copies only.
- What is wrong: the task's first acceptance criterion is a judgment „Na zestawieniu zrzutów ekranu wyprawy obok makiety … (widok komputera i telefonu 360 px)”, and the plan gives it to Slice 23 ("the whole screen in both layouts set beside the mock-up … in each state of the Acceptance criteria, naming each difference from the mock-up and the passage of the task that gives it"). Only the header was compared. The differences the slices named one by one were never gathered against the whole screen, and finding 3 is one the comparison would have shown.
- Why it matters: the human gets no set of screenshots to judge the criterion by, and the request cannot say that the screen differs only where the task allows.
- Evidence: the Slice 23 report, lines 79–96; no other report holds a whole-screen comparison.
- Comes from: Slice 23 (`a8320d99`, `d342f7fb`, `b774d85e`, `ef2c69cd`).
- Contradiction: no

## Minor findings (all within the task)

1. `foundations/decisions.md` — D-130, D-320, D-334, D-335, D-501 and D-515: their *Verification* still sends to "an agent compares … the part no test holds" parts the cycle's tests now hold (D-130: the button in force in `selected`, held by `tests/view/run-header-look.test.mjs`; D-320: the words, `tests/view/scene-badge-words.test.mjs`; D-334/D-335: the word, the bar and the plaques, `tests/view/now-frame.test.mjs`, `world-look.test.mjs`, `rule-plaques*.test.mjs`; D-501: `tests/view/shared-controls.test.mjs`, `run-controls-look.test.mjs`; D-515: `run-screen-phone*.test.mjs`), and name none of those tests. The return step should move them under *tests:* as the foundation report says; until then a reader takes the pairs for the only guard.
2. `tests/view/body-row-motion.test.mjs` — the plan (Slice 7, added at the review of the foundation step) asks for `decision: D-509` lines on the tests of the pulse, the shake and the blow text, which D-509's new paragraph names in its *Verification*; none was added (`git grep "decision: D-509"` finds only `body-row-cells` and `shared-controls`).
3. `src/browser/view/run-header.tsx:44` and the header CSS — the main button changes its width with its word, „❚❚ Pauza” 90 px and „▶︎ Wznów” 98 px (Slice 8a walk, case 9), where the mock-up gives it `min-width:96px` (`przejscie.html:194`); a difference from the mock-up the task does not name. The switch does not move; the button grows to the left.
4. `src/browser/run-screen.css:399` — the gap between the words of a requirement and its bar is `--space-2xs` (2 px) for the mock-up's 3 px (`.goalbar .g { gap:3px }`), the nearest step; an unnamed difference of one pixel.
5. `src/browser/run-screen.css` phone block (`.run-phone-tabs`) — the bar of the tabs spills 3 px beyond the column (`main.app-main` content 347 > box 344, Slice 22 report), so its right frame stands 3 px right of the cards; the page does not scroll.
6. Phone layout reading order — the cards of „Plecak” and the table stand in the document before the band and the bar of tabs and are moved after them by `order` (`run-screen.css`, end); they hold no stop of the keyboard, but a screen reader reads the backpack before the bar (Slice 22 report). WCAG 1.3.2 is not among the criteria D-42 keeps, so no binding rule is broken.
7. `src/browser/kitchen-sink/run-control-samples.tsx:169` — the open menu „⋯” is drawn by hand from its classes, not from `ReactMoreMenu`, the Bad of the rule "Strona wszystkich stanów z Reactem" (`guidelines/coding-browser-module.md`); a later change of the menu's markup leaves the sample showing the old one, with nothing to catch it. The account menu sample has the same precedent.
8. `src/browser/kitchen-sink/run-control-samples.tsx:283` — the sample "Plakietka przedmiotu z liczbą" reads „Patyk 3”, the old line's form; the game's badge reads „{n} × {nazwa}” (D-311, To do 9).
9. `src/browser/kitchen-sink/kitchen-sink.css:88-90` — `width: 360px` for the box of the long badge, where the styleguide says „Obszaru 360 px nie ma w żadnym arkuszu: stoi tylko w skillu `loop2-play` i w tej regule.”
10. `src/browser/run-screen.css:1003` — the rule `.backpack-text` has no element after the backpack and the gear lines went (WAY-420, code with no user).
11. Names that stopped being true: `src/browser/view/gear-lines.ts` holds the badges of the gear and the type `ItemBadge`, which `body-row.ts` imports for the backpack; `src/browser/view/body-row.ts` holds `backpackBadges`, though the backpack left the body row.
12. Repeated test helpers: `rulesUnder` and `declared` are copied again into `tests/view/run-controls-look.test.mjs`, `rule-plaques-look.test.mjs`, `world-look.test.mjs`, `world-goods-look.test.mjs`, `run-screen-phone-look.test.mjs` and `run-header-look.test.mjs`, beside about ten older copies (Slices 21 and 23 name them); a shared helper in `tests/view/` would merge them (WAY-420).
13. `src/browser/view/rule-list.tsx:894` — `plaqueRules` calls `nowAndNext`, which rewinds a copy of the state to the end of the action, on every render of the list, while `NowRows` already calls it for the same state; the work is done twice at each reading of the clock.
14. `src/browser/view/run-entry.ts:241` — `createPageLayout()` adds a `resize` listener on the window that lives as long as the screen's React root; the run screen has no `dispose` (task *Context*, the audit's point 1), so each rebuild of the game leaves one more listener.
15. Comments that say what, not why (`guidelines/coding.md`, "Comments"): the header of `src/browser/view/run-screen.tsx:35-46` (a specification of the phone tree, the picks and the tabs, with decision numbers) and the long comments of the phone blocks of `src/browser/run-screen.css` (for example `:209-232` and the block at the end of the file) describe the code under them; the task's *Context* (audit point 3) already named the header as a model later screens will copy.
16. To do 1 — „▶” followed by U+FE0E is drawn as text in desktop Chromium; the check the task gives to the cycle, Chrome on Android, was not made (Slice 23 report). The request must name it unchecked for the human.
17. `guidelines/coding-browser-module.md:362` — „`ReactItemBadge` to odznaka przedmiotu”, where the task and the styleguide say „plakietka przedmiotu”; „odznaka” is the word of the award badge of D-440 („szczelny: 12 z 12”), which the glossary's *Not* of „badge of an item” keeps apart.
18. Rounded ends of the bars: the run screen rounds them by `calc(var(--bar-width) * n/2)` (`run-screen.css:392`, `:1495`; `styles.css:761`), the bar of a tree on Postać by the token `--radius-tree-bar: 3px` (`character-screen.css:495`); the general rule "Bars of the game" now covers both, so a change of `--bar-width` moves one and not the other.

## Judgments the orchestrator asked for

1. Slice 7 against `coding.md`, `coding-browser-module.md`, `testing.md`, D-40, D-42, D-343, D-509: the cards, pills, tab description and `.part-name` follow D-40/D-343 and the styleguide; the misses are finding 1 (D-178, found through the test Slice 7 changed outside its *Change*), Minor 2 (D-509 lines) and the hand-made kitchen-sink tab samples are React forms (fine). The two tests it edited outside its *Change* changed expectations with a named cause (To do 8), as "Changing an existing test" allows — but one of them now contradicts its own `decision:` line (finding 1).
2. Differences from the mock-up: the two-line break of the right text of „Teraz” at 360 px follows from To do 4 (the number and minutes do not shrink, the row holds two lines) — no finding. The two sections framed with no `card` class — finding 3. The clock text is the game's data (task: numbers and names of the mock-up are examples) — no finding. The main button width — Minor 3. The 2 px gap — Minor 4.
3. Phone layout: one tree with `page-layout.ts` holds the picks, the counters and the hidden contents as the task gives (tests pass; walks of Slices 17, 18, 22); the order of „Plecak” is right on screen (Minor 6 for reading order); the focus rules of „⋯” hold for Escape, a second click, a click outside and „Restart”, and fail for a second „Zakończ” (finding 2); the counter of „Kronika” counting the first entries right after a send in the phone layout follows Settlements row 1 (a new entry while the tab is not shown raises it) — no finding; `scrollToRule` with a group open for editing keeps the edit and scrolls nothing (case in `run-screen-phone-acts.test.mjs`, passing).
4. Tests edited outside a slice's *Change*: Slice 8a `639f3f8d` (button lookup by `aria-label` too), Slice 18 `8b6959e3` (`innerWidth` 1280 in four harnesses), Slice 19 `73eb69fe` (tab lookup by its first text) change lookups and harnesses only, no expectation. Slice 10 `e8617210` changes inputs of `scene-picture.test.mjs` (targets given to actions) and one expectation of `scene.test.mjs` („no text on it” → no text but the badge's words), with its cause in D-320; Slice 15a `5951d875` moved the case of `wearable-words.test.mjs` to `item-badges.test.mjs:393`. Slice 7's two edits — see point 1.
5. Foundation step: `git diff 13b1327b..33778b83 -U0 -- tests` holds 98/97 changed lines, all comment lines (0 non-comment lines).
6. Foundation entries: D-130, D-132, D-43, D-64, D-21, D-320, D-335, D-343, D-62, D-455, D-456, D-509, D-515, D-276 (with row 3), D-40 (row 8), D-42 (row 9), D-282, D-474, D-346, D-368, D-370 and the invariant and the glossary term read faithful to the projected wording and the rows. D-467 written in its map-run part only is right: the projected Postać sentences („in the line right under the tiles”) would state what the code does not do; that part belongs to the plan of project 4 (Declined to judge). D-274, D-44 and D-499 already hold the parts the plan names. D-178 is missing from the entries (finding 1).
7. Dead or inert code: finding 4 (the inert declaration), Minor 10 (`.backpack-text`), Minor 12 (repeated helpers); `backpackText` and `gearLine` are gone with no other user left.
8. Focused checks below; the full gate not run (CI on the request).

## Declined to judge

- D-467's projected Postać part („under the tiles”, the line of the chest list): outside this task — the code of Postać belongs to task 2, and the plan of project 4 has to place it; the request should name the gap.
- Hints 2 and 3 not standing again after „Pokaż podpowiedzi od nowa”, „Restart” and a new send (Slice 17 side observation, not compared with the base): outside this task — the tracker and the restoring are untouched by the range.

## Checks

| Check | Command or method | Exit / result |
|---|---|---|
| head | `git rev-parse HEAD` | `4dd6f99c…` |
| pin | `git -C .the-way rev-parse HEAD` vs `git ls-files --stage -- .the-way` | both `389d57f1` |
| instruction files | `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree, head) | exit 0; 0 error, 0 warn, 126 info |
| foundation | `python -B .the-way/elements/common/foundation_check.py` | exit 0; 0 errors |
| file sizes | `python -B .the-way/task-cycle/change_file_sizes.py 13b1327b 4dd6f99c` | exit 0; +7988 lines, largest growth `run-screen.css` 2126→2503, `run-screen.tsx` 394→535 |
| size of functions and files, head | `node tests/quality/eslint-size-rules.mjs` (the script the invariant's test runs; the invariant is not marked violated) | exit 0; 0 over a threshold in 549 files |
| same, base | same, in a worktree of `13b1327b` | exit 0; 0 over a threshold in 528 files |
| guideline size | `python -B -c "…sum(len(read_text()) of the five files)…"` | exit 0; `313712 125484.8` — under 127 000 |
| foundation step tests | `git diff 13b1327b..33778b83 -U0 -- tests`, non-comment changed lines | 0 |
| focused tests (worktree of head) | `npm test -- tests/view/body-row-cells.test.mjs` / `world-goods-look` / `run-screen-phone` / `shared-controls` / `chronicle-picks` / `tests/invariants/test_design_token_contrast.py` | each exit 0 (9, 6, 11, 172, 9 pass; OK) |
| probe of finding 2 | copy of `run-screen-phone-acts.test.mjs` with the case quoted under finding 2, `npm test -- tests/view/review-probe.test.mjs` | exit 1; 8 pass, the probe fails „focus fell to the body” |
| probe of finding 4 | `run-screen.css:103` deleted in the head worktree; `npm test -- tests/view/world-goods-look.test.mjs`; `npm test -- tests/view/run-screen-phone-look.test.mjs` | exit 1 (the left-column case alone); exit 0 (8 pass) |

Not run: the full `npm test` (the cycle's own run, CI on the request); a walk in a real browser (Playwright MCP did not connect, and the findings needed none); Chrome on Android (no device). No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-178, whole (found through `tests/view/body-row-cells.test.mjs:170`): finding 1.
- `definicja_projektu_4_loop2.md` passages of D-467 (2788–2805), D-276 (323–342), the phone-layout entry (1068–1089), D-130 (1091–1111), D-334 (1113–1137), D-282 (576–600) and D-474 (3543–3560): fidelity of the entries.
- `przejscie.html` lines 30–40, 50–92, 105–135, 140–165 and 186–260: the mock-up's structure (finding 3).
- `src/browser/view/run-entry.ts:100-200`, `src/browser/view/run-screen-state.ts:60-230`: finding 2. `src/browser/character-screen.css:485-505`, `src/browser/tokens.css:155`: Minor 18. `src/browser/run-screen.css:990-1012`: Minor 10.
- Reports read: foundation-entries, slices 7, 21, 23 whole; slices 8a, 9, 10, 11b, 13, 17, 18, 19, 20, 22, 24, 25 by search for their walks, choices and unchecked cases.
- `.the-way/product-guidelines/reading.md` whole, `.the-way/elements/common/way_of_working.md` "Reading the foundation", `.the-way/product-guidelines/template.md` "Required form" and "Rules of writing".

## Working copies

`.runs/review-whole/` of the reviewed worktree: the index files of `decision_index.py`, the extracts of the diff and of the mock-up, a worktree of `13b1327b` (`.runs/review-whole/base`) and one of the head (`.runs/review-whole/head`, with a junction to the worktree's `node_modules`, removed first with `rmdir` so that its target stayed, and the probe file and `dist/` inside it). All removed: `git worktree remove --force` for both, `rm -rf .runs/review-whole`; `git worktree list` no longer lists them and `git status` of the reviewed worktree is clean at `4dd6f99c`. Seen and not mine, left as found: `.runs/slice-1/` and `.runs/probe1.txt`.

## Unread material

Decisions of the index read whole: 17 of the 100 listed in full — D-40, D-43, D-62, D-130, D-276, D-311, D-320, D-334, D-335, D-346, D-368, D-370, D-455, D-467, D-501, D-509, D-515 (through the full hunks of the diff and the index). Decisions that bear on the change and stayed unread whole, read by their binding sentences in the index and their changed hunks: D-21, D-42, D-64, D-132, D-282, D-308, D-322, D-343, D-456, D-474, D-336, D-349, D-396, D-482, D-285, D-274, D-44, D-499, D-508, D-133, D-135, D-339, D-383, D-337, D-450, D-186, D-173, D-122. The 239 headings outside the topic sections were run through; none was opened beyond D-178. Invariants `design-token-contrast` and `rule-state-from-pick`: binding sentences and fields from the diff, not their test files. Glossary: „badge of an item” whole; the-way's glossary not read.

Guideline files read whole: `guidelines/styleguide-browser-view.md` (head), `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/coding-content-data.md`. Not read: `guidelines/coding-browser-api-client.md` (its index row, a client of the server's API, matches no file of the range); `.the-way/product-guidelines/styleguide/template.md` and `.the-way/product-guidelines/coding/template.md` (the change adds rules inside the existing form and drops no required rule; the discipline templates' required rules were not compared — budget).

Diff: the source diff of `src/browser/view`, `src/browser/sim`, the kitchen-sink and every stylesheet read whole; the foundation diff whole; the guideline diffs through the head files; of the ~7000 changed test lines, read: the foundation step's comment lines (by check), the out-of-*Change* edits of point 4 whole, `world-goods-look.test.mjs:121-156` and `:272-306`, `run-screen-phone-acts.test.mjs:150-290`, the case list of `item-badges.test.mjs`, `run-screen-phone-acts.test.mjs` and `run-header-phone.test.mjs`; the other new test files were not read line by line.

Reports: the 15 not named under Reaches (slices 1–6, 8b, 11a, 12, 14, 15a, 15b, 16, 26, 27, 28) were not read.

## Searches not found or unclear

- D-178 in the definition of project 4: no hit, so no projected wording settles the energy number's role.
- A test of a second „Zakończ” from the menu „⋯” while the question stands: none found in `tests/view/` (`run-screen-phone-acts`, `run-header-phone`, `end-question`).
- A whole-screen comparison with the mock-up in any report: none (finding 5).
- Unclear: whether the plan meant the "two cards" of Slices 13 and 21 to sit inside the world card; the styleguide's card rule and the mock-up both say no (finding 3).
