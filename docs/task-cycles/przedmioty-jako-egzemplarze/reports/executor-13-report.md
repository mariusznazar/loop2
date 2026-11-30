done

# Report of the executor of slice 13 — the styleguide follows the change, the changed screens checked in both layouts

## Commits (range from base `70096f0f`)

- `7223de64` docs: the styleguide of the browser view follows the pieces (screen Postać, body row, new rule for the chest list of Siedziba)
- `4cff637a` docs: the styleguide of the screen Postać keeps the numbers of the weapon in the hand apart from the numbers of the pieces in the cells of the pick

Files changed: `guidelines/styleguide-browser-view.md` only (about +94 / −30 lines over both commits). No stylesheet changed: the browser check found no fault in the three screens (see the walk), so `src/browser/headquarters.css`, `src/browser/character-screen.css` and `src/browser/run-screen.css` stay as they were.

## What the styleguide change holds

- Rule „The screen Postać”: decisions list gains D-471 and D-474; Good and Bad examples carry the pieces (two clubs as two cells in chest order, the numbers of the piece in the hand over the pick; bad: „2 × tłuk” as one cell, order by damage or wear, numbers of the kind in place of the piece's); the tile bullet and the pick header give the piece's words; the „Zużycie broni w ręce głównej” bullet gives both forms (`wearWords` for the stick, `pieceWords` for the club, the damage as one number, no bought ranks added); the cells bullet gives the cell of a counted item („4 × patyk”) and the cell of a piece (its words, one cell per piece, order of arrival, choosing it moves that piece); the phone sentence says the longer words of a piece cell wrap between words in two lines at 360 px and the cell keeps the touch target. The old words of the cell, „nazwą i liczbą sztuk, jakie ma skrzynka”, are gone for such a kind.
- Rule „The body row of a map run”: D-471 added; Good and Bad carry the damage of the piece in the line of the gear and the backpack line counting by kind („tłuk 2”); the description gives both forms of the words in brackets and says the line wraps between words in two lines at 360 px.
- New rule „The section „Skrzynka” of Siedziba” after the rule of „Drużyna” (D-184 · D-475 · D-474 · D-471 · D-50 · D-40 · D-396), with Invariant `none`, a Good and a Bad example and a description (heading, list lines, order of arrival, empty chest, the end-of-run window and trip lists counting by kind, phone layout, no new role or token).

## Checks (command, exit code)

- `rg -U "liczbą\s+sztuk,\s+jakie\s+ma\s+skrzynka" guidelines/styleguide-browser-view.md` — finds no line, exit 1 (the file has no match). It matched before my edit (the old cell sentence).
- `npm test -- tests/invariants/test_browser_view_token_values.py` — exit 0 (4 tests OK)
- `npm test -- tests/invariants/test_browser_view_focus_outline.py` — exit 0 (3 tests OK)
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, „0 errors” (run after `git add`, also after the second commit)
- The browser measure (commands of „Check the phone layout” of `.claude/skills/loop2-play/SKILL.md`), below.
- Not run: `npm test` without a file (the orchestrator's); `python -B .the-way/instruction-files/check_instructions.py` (no instruction file changed; only a guideline); `tests/quality/test_mutation_test_selection.py` and `test_node_test_selection.py` (the slice adds no test file).

## The browser check (the walk of `walkthrough.md`, `ui_check.md`)

Where: Chromium through Playwright CLI 0.1.22 on Windows 11, `npm run local` (HTTPS, address `https://127.0.0.1:55061`, an account `agent13@example.test` made through the login card), 1280 × 720 px without touch (`.playwright/cli.config.json`) and 360 × 740 px with touch (`.playwright/cli.phone.config.json`, taps by `page.tap`). The measure is the exact script of the skill.

Composed state (script `reports/executor-13-compose.mjs`, run in the root after `npm run build`: `node <script> > state.json`, then sent by the ordinary `PUT /api/saved-game` as the skill gives, checked with `loadSavedGame` before sending): one character „Agent” with the tree „Wytwarzanie prostych narzędzi” known and 400 practice; chest of 4 sticks, 6 berries, 3 moss, 5 fibre, 2 ropes and three clubs (numbers damage/blows/wear: 14/22/6, 11/19/0, 17/27/2); the first club put on the main hand by `putOnPiece(..., place 0)`, so the hand holds 14/22/6 (reads „Tłuk — 16 z 22 ciosów, 14 obrażeń”) and the chest two clubs (19 z 19, 11 obrażeń; 25 z 27, 17 obrażeń). Two documents: „idle” (Siedziba, Postać) and „running” (the same state after `send` to Skraj lasu, the map run comes back paused, the hand holding the club).

| Case | By what | Verdict |
|---|---|---|
| Siedziba, chest list: counted kinds as „{name}: {n}”, the two clubs as two lines with their numbers in chest order, heading „Skrzynka 22/60” | browser, 1280 × 720 and 360 px, read from the DOM (`.chest-list li`) and screenshot | passes. The seven lines read patyk: 4, jagoda: 6, mech: 3, włókno: 5, sznur: 2, Tłuk — 19 z 19 ciosów, 11 obrażeń, Tłuk — 25 z 27 ciosów, 17 obrażeń; heading 22/60 (4+6+3+5+2+2). At 360 px every line is one line high (18 px), list width 318 = scrollWidth 318. |
| Siedziba at 360 px: nothing scrolls to the side, no text crosses its frame, controls hold 48 px | measure at 360 px with touch | `scrollsToTheSide` false, `controlsSmallerThan48` `[]`. `contentWiderThanItsBox` and `outsideTheWindow` hold only the picture band of the camp (`div.camp`, `img.camp-background`, sprite sheets), the clipped pictures that the styleguide allows (picture cropping is no scrolling); no text line. |
| Postać, pick of the main hand open: header with the hand's numbers over the pick, a cell for each chest club in chest order, „4 × patyk” as one cell, „Zdejmij” | browser, both layouts, accessibility snapshot and screenshot | passes. Header „Ręka główna: Tłuk — 16 z 22 ciosów, 14 obrażeń”; cells in the order 4 × patyk, Tłuk — 19 z 19…, Tłuk — 25 z 27…, Zdejmij; the line under the tiles and the name of the tile read the same words; the tile keeps the icon alone. |
| Postać at 360 px with the pick open and the tree „Wytwarzanie prostych narzędzi” expanded: touch targets, wrapping, the longer description of „Mocne wiązanie” | measure at 360 px with touch, taps | `scrollsToTheSide` false, `controlsSmallerThan48` `[]` (cells 157 × 48, tiles and „Kup” hold the minimum). `contentWiderThanItsBox`/`outsideTheWindow` hold only `div.character-figure` and `div.scene-sheet` / sprite images (pictures). The cells wrap the piece words in two lines (content 155 = box 155, no crossing). The description „Mocne wiązanie 0/3 — Wiązana broń znosi więcej ciosów — stopień dodaje je przy wytworzeniu · teraz 0 dodatkowych ciosów → po kupnie 5 dodatkowych ciosów · cena 1” wraps by words in the frame at 360 px (screenshot). |
| Postać at 1280 × 720: measure | measure, no touch | no side scroll; the only list entries are the figure picture and sprite sheets. Controls below 48 px are expected at this layout (the minimum is the phone layout's). |
| Screen of a map run, line of the gear with a club in hand: „Wyposażenie: tłuk w ręku (Tłuk — 16 z 22 ciosów, 14 obrażeń)” under „Plecak 0/15”; row 8: fits 360 px | browser, 1280 × 720 and 360 px, DOM text, measure and screenshot | passes. At 360 px the line wraps by words into two lines (box 318 = scrollWidth 318, height 36 px), no crossing; `controlsSmallerThan48` `[]`; `scrollsToTheSide` false. `contentWiderThanItsBox` lists `div.world-area` (content 330 > box 318 at 360 px; 676 > 672 at 1280) and `div.scene-sheet`; the elements past the world area's edge are `div.scene-place`, `div.scene`, `div.scene-tint` and the rows „Teraz”/„Potem” (the scene picture, which the styleguide lets crop by a few pixels), and the gear line's own box is not among them. |
| Backpack line counts pieces by kind (D-311, D-467) | not checked in the browser | unchecked: the composed run starts with an empty backpack (`Plecak 0/15`); the case „tłuk 2” in the line of the backpack is held by the tests of slice 10 only. |
| Side observation | — | The „Kieszeń” tiles of the screen Postać read as „Kieszeń” without numbers when empty (the accessibility names of empty tiles); this is how the styleguide has them (the numbered form is for filled slots). No error line was read from the console (the console was not read beyond the snapshot header „Console: 2 errors” on the login page before sign-in, which the skill calls ordinary: a 401 for the account request and a 404 for the favicon; not opened). |

What I did not check: the worst-case line of the gear (a club in hand and three filled pockets, numbers with three digits) — only the line with the club alone; a page area of 1100 px; Firefox and Edge (D-396 leaves them to a human); the screen of a map run with the explanation of a body cell open (not changed by this change); the screens with a club piece in a map run's backpack; motion.

What fell wrong: nothing in the three screens, so no stylesheet change and no new test. The 4 px (1280) and 12 px (360) world-area overshoot is caused by the scene picture, not by the gear line (guess from the list of elements past the edge; not measured on the base).

## Screenshots shown to the human

Pushed to `github.com/mariusznazar/screenshots`, branch `loop2/przedmioty-jako-egzemplarze`, directory `loop2/przedmioty-jako-egzemplarze/`, commit `82446e42ff19e904e293cef5f50d8aba703968b9`. Each shows only the made-up account's game („Agent”), no address, password or token. The links for the request:

- Siedziba, chest list, 1280 × 720: `![Siedziba with two clubs in the chest list, 1280 px](https://github.com/mariusznazar/screenshots/blob/82446e42ff19e904e293cef5f50d8aba703968b9/loop2/przedmioty-jako-egzemplarze/slice13-desktop-siedziba.png?raw=true)`
- Siedziba, chest list, 360 px: `![Siedziba with two clubs in the chest list, 360 px](https://github.com/mariusznazar/screenshots/blob/82446e42ff19e904e293cef5f50d8aba703968b9/loop2/przedmioty-jako-egzemplarze/slice13-phone-siedziba.png?raw=true)`
- Postać, pick of the main hand, 1280 × 720: `![Postać with the pick of the main hand open, 1280 px](https://github.com/mariusznazar/screenshots/blob/82446e42ff19e904e293cef5f50d8aba703968b9/loop2/przedmioty-jako-egzemplarze/slice13-desktop-postac.png?raw=true)`
- Postać, pick of the main hand, 360 px: `![Postać with the pick of the main hand open, 360 px](https://github.com/mariusznazar/screenshots/blob/82446e42ff19e904e293cef5f50d8aba703968b9/loop2/przedmioty-jako-egzemplarze/slice13-phone-postac-pick.png?raw=true)`
- Screen of a map run, line of the gear, 1280 × 720: `![Screen of a map run with the line of the gear, 1280 px](https://github.com/mariusznazar/screenshots/blob/82446e42ff19e904e293cef5f50d8aba703968b9/loop2/przedmioty-jako-egzemplarze/slice13-desktop-run.png?raw=true)`
- Screen of a map run, line of the gear, 360 px: `![Screen of a map run with the line of the gear, 360 px](https://github.com/mariusznazar/screenshots/blob/82446e42ff19e904e293cef5f50d8aba703968b9/loop2/przedmioty-jako-egzemplarze/slice13-phone-run-gear.png?raw=true)`

The clone of the screenshots repository, the screenshot files of the session and `.playwright-cli/` were removed.

## The styleguide read against the three screens (whole file, 2150 lines, read in seven reads)

I judged the screens against the rules the view slices reach: „The screen Postać”, „The body row of a map run”, States of shared controls (pick cell), Everything is done by touch, Nothing scrolls to the side, A name typed by the player (not reached: no name is typed here), A change is checked in both layouts, No value in place of a design token, Two layouts and one threshold. Rules the view slices broke: none found in the rendered screens. Two points of text that were out of date and are now corrected: the Postać rule still said „liczba stoi tylko tu” for the wear numbers (the cells now carry piece numbers too; clarified in `4cff637a`), and the body-row rule still gave the club's words without damage. I did not read the CSS of slices 10–12 against the token rule beyond running the two invariant tests, which pass.

## Choices

- The new rule is placed after the rule of „Drużyna” and before „The chronicle of a map run”, so the rules of Siedziba stand together. Rejected: a place at the end of the part (away from its screen). Cost if wrong: a move of a section.
- The rule's decision list names D-184, D-475, D-474, D-471, D-50, D-40, D-396; D-469 is left out since the rule rests on the numbers of the piece (D-471), not on which items are pieces. Cost if wrong: one id in a list.
- The styleguide says the pick's cells follow the data's order of kinds and, within a kind, order of arrival (that is what `gearPick` does), instead of only „order of arrival”. Cost if wrong: one sentence.
- No stylesheet was touched: the screens fit at 360 px with the long description of „Mocne wiązanie” and the piece words, so there was nothing to fix (the slice says a fault found is fixed in the stylesheet; none was found).

## Reach beyond the handoff

- `foundations/decisions.md` D-471, D-474, D-475 (the handoff gave only their numbers in a table): the new rule cites them and the decisions say what the chest list and the pick show.
- `src/browser/view/gear-lines.ts`, `src/browser/view/character-gear.tsx`, `src/browser/view/headquarters.tsx`, `src/browser/headquarters.css`, `src/browser/view/team-lines.ts`, `src/browser/view/body-row.ts` (backpack line): to write the styleguide text to what the code does (words of `pieceWords`, order of cells, structure of the chest section, backpack line „tłuk 2”).
- `src/browser/sim/pieces.ts`, `gear.ts` (`putOnPiece`, `gearPick`), `game.ts` (`send`), `skills.ts` (`paidPractice`), `saved-game.ts` (`loadSavedGame` result shape), `src/browser/sim/data/skills.ts`, `items.ts`: to compose the state.
- `.claude/skills/loop2-play/compose-state.mjs`: as the model of the composing script.

## Unread material

- `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md`: read lines 1–151 of 247 (the passages the handoff names — *To do* 1–13, the questions 1–8 and the common questions up to „Gdzie gracz widzi zużycie” — are in that part); lines 152–247 not read. The line numbers the handoff names (38–42, 51, 88–93) do not match the file's numbering, so I read the passages by content.
- `foundations/decisions.md` D-461, D-467, D-184, D-396, D-311: read whole at the ranges the handoff gave (the handoff says „D-311 sentence”; I read the whole entry, lines 11067–11234).
- The plan rows 6–8: the handoff carries them; I did not open `plan.md`.

## Searches not found or unclear

- None unclear that changed the work. One mismatch to name: the handoff's *Read* gives `foundations/decisions.md:13087-13099` for D-461 and `13130-13142` for D-467 and `8972-8986` for D-184, while the same handoff's later table (and the file) put them at 13138–13154, 13185–13199 and 9016–9030; I used the table's ranges.
- The handoff says „slice 12 changed `headquarters.tsx`”; the heading and the empty-chest sentence there are unchanged and the only change is the list; this matched.

## Problems as observed

- None outside the scope. The 4 px / 12 px overshoot of `div.world-area` is named above (the scene picture; a guess that it predates this change, not measured on the base).
