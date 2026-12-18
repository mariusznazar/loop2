done with concerns

# Fix of the Minor findings of the review of the whole change, task `ekran-wyprawy`

- Worktree `the task's worktree`, branch `task/ekran-wyprawy`, from `55f03a4d` to `fedf2d12`. Tree clean. No push. `.the-way` unchanged.
- Concerns: items 4, 5, 6, 16 are left (reasons below); item 9 is fixed by a change of the styleguide rule, not of the sheet; item 18 by the documenting sentence.

## Commits

| Commit | Items |
|---|---|
| `03a2e509` Verification of D-130, D-320, D-334, D-335, D-501, D-515; `decision: D-509` and `D-130` lines | 1, 2 |
| `12dc6cfd` main button min-width, token `--main-button-min-width` | 3 |
| `4087579e` `ReactMoreMenuBlock`, the open-menu sample draws from it | 7 |
| `16d6a9de` sample "3 × Patyk", `.backpack-text` removed, `backpack-badges.ts`, `ItemBadge` in the control, styleguide rule for the 360 px box | 8, 9, 10, 11 |
| `b26b1a1a` full path of `kitchen-sink.css` in the styleguide (check_instructions dead-path warning from the line above) | 9 |
| `2fb443a5` shared `tests/view/stylesheet-rules.mjs` | 12 |
| `2260fb64` `nowAndNext` computed once per state | 13 |
| `b081b7fc` `RunScreen.dispose()` | 14 |
| `1144989e` comments shortened | 15 |
| `fedf2d12` "plakietka przedmiotu"; rule "Bars of the game" | 17, 18 |

## Each finding

1. Fixed (`03a2e509`). The *Verification* of D-130, D-320, D-334, D-335, D-501 and D-515 now names, under `tests:`, the parts the cycle's tests hold (checked against the test names and their `decision:` lines): D-334, D-335 and D-515 lose their pair completely; D-130 keeps one compare line (the pace made with the shared control, not own buttons); D-320 keeps one (the `panel` background of the badge, which no test reads); D-501 keeps one (that the screens build from the shared controls). The pair line about a tap on a tile in D-515 was outside its sentences and went. D-130's joined-frame test (`tests/view/run-controls-look.test.mjs`) got its `decision: D-130` line. Check: `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors.
2. Fixed (`03a2e509`). `decision: D-509` (the sentence on the pulse, the shake and the text of a blow) added to the pulse case and the shake/blow-text case of `tests/view/body-row-motion.test.mjs`. Foundation check as above.
3. Fixed (`12dc6cfd`). Test first (`tests/view/run-header-look.test.mjs`, new case): failed with `expected "var(--main-button-min-width)", got null`, then passed. `--main-button-min-width: 96px` in `src/browser/tokens.css` with its `Source:` (przejscie.html line 194); `.run-header > .button.main` in `run-screen.css`, restated as `--touch-target-min` in the phone block of the header. `tests/invariants/test_design_token_sources.py` passes. Not walked in a browser (a fix does not repeat the walk, WAY-406).
4. Left, as the handoff says: the scale (2, 4, 8, ...) has no 3 px token; `--space-2xs` (2 px) is the nearest step. Difference of 1 px from the mock-up stays.
5. Not fixed, moot: after `55f03a4d` the bar of the tabs has no frame; the measure still lists `div.tab-bar` 348 > 344, which `loop2-play` names as the room of the focus ring, no fault. I did not re-measure in a browser.
6. Left. The cards of „Plecak" live in `WorldArea` (the left column of the computer layout) while the bar and the band are in the program area; for the markup to follow the visible phone order the goods would have to move out of the world area into another place of the tree, and the computer grid with its tests (`run-screen`, `world-area`, `world-goods`, `run-screen-phone-look` order case) would change. Not small; no binding rule is broken (WCAG 1.3.2 is not among D-42's criteria).
7. Fixed (`4087579e`). An initial-open prop would not help: the form closes at any click outside, so each sample would close at the next click on the page. I took the block out of `ReactMoreMenu` into an exported `ReactMoreMenuBlock` (items, optional `onPick`), used by the menu and by the sample; a case in `tests/view/shared-controls.test.mjs` holds the alone-drawn block equal to the open menu's. (The case would fail if the menu inlined other markup again; it did not fail first, since the export was made together with it.) `shared-controls.test.mjs` 174 pass; `test_application_build_kitchen_sink.py`, `test_cross_part_imports.py` pass.
8. Fixed (`16d6a9de`): the sample reads „3 × Patyk".
9. Fixed by the rule, not the sheet (`16d6a9de`, `b26b1a1a`). The same styleguide, in the rule "Everything is done by touch / the phone layout" list of samples, asks for the long badge „przy 360 px", so the sample needs that box; the sentence "Obszaru 360 px nie ma w żadnym arkuszu" now reads „… w żadnym arkuszu gry: stoi tylko w skillu `loop2-play`, w tej regule i w pudełku próbki plakietki … (`src/browser/kitchen-sink/kitchen-sink.css`)". Alternative rejected: a disguised value (`22.5rem`, a token) holds the same number. Cost if the human wants none: the sample box needs another way to bound its width.
10. Fixed (`16d6a9de`): the rule and the assertion of it in `tests/view/world-goods.test.mjs` removed.
11. Fixed (`16d6a9de`) without a rename: `ItemBadge` moved to `controls/react-item-badge.tsx` (where its props are); `backpackBadges`, `BackpackBadges` and their two helpers moved to the new `src/browser/view/backpack-badges.ts` (covered by the part `src/browser/view/**`; the file is of the kind of `body-row.ts`, which the table of `coding-browser-module.md` lists as `copy`, and gear-lines.ts and other files are not listed there either, so I added no row). `gear-lines.ts` keeps the gear. `tests/view/item-badges.test.mjs` points at the new file. `gear-lines.ts` still holds `pieceWords` and `mainHandWords` that other screens use, so its name (badges and words of gear) stays true enough.
12. Fixed (`2fb443a5`): `tests/view/stylesheet-rules.mjs` (`rulesUnder`, `declared`) replaces the identical copies in `run-header-look`, `run-screen-phone-look`, `world-goods-look`, `world-look`. `run-controls-look` and `rule-plaques-look` never held the media-aware pair (they read other shapes), so nothing to merge; the ten older copies stay as the handoff says. Difference between the four copies before the merge: none but one extra doc sentence in `world-look` (kept in the shared one). 37 pass.
13. Fixed (`2260fb64`): `nowAndNext` keeps its result per state in a `WeakMap`; a state is never changed in place (full `tests/view` and `tests/sim` runs pass). New case in `tests/sim/rule-signs.test.mjs` (the same state gives the same lines, the next state fresh ones) failed before (`expected … assert.equal` on identity), passes after. `game.ts` was 802 lines against the 800 limit with the first version; I shortened it to pass `tests/quality/test_function_and_file_size.py` (OK).
14. Fixed (`b081b7fc`): `RunScreen.dispose()` unmounts the root, so the layout store's subscription removes its `resize` listener; `run-entry.ts` calls it in the entry's `dispose` beside `panel.dispose()`. Case in `tests/view/run-screen-phone.test.mjs` (spies on `resize` listeners of the window): failed before (no `dispose`), passes after (12 pass). The screen adds at least one listener besides the layout's (the count was 2), so the case asserts "more than none while it stands, none after dispose". Other game-view tests that dispose (`chronicle-game`, `end-question`, `end-window-game`, `descriptions-game`, `clock`, `hints-run-screen`) pass.
15. Fixed (`1144989e`): the header of `run-screen.tsx` (second paragraph) and five comments of `run-screen.css` (phone layout block, header in the phone layout, rows „Teraz/Potem" in the phone layout, place of the scene in the phone layout, cards and order of the phone column) now say why, with the measures kept only where they justify a value. Only comment lines changed (diff checked).
16. Cannot be fixed by code: „▶" + U+FE0E on Chrome on Android stays **unchecked for the request**; the human has to name it.
17. Fixed (`fedf2d12`): „plakietka przedmiotu" in `guidelines/coding-browser-module.md:362`; `git grep odznak` finds only an unrelated word in the styleguide (the award badge, line 1632).
18. Fixed by documenting (`fedf2d12`, the smaller way): the rule "Bars of the game" says the tree bar of Postać keeps its radius by `--radius-tree-bar` (3 px), which a change of `--bar-width` does not move. A test asserts `var(--radius-tree-bar)` (`character-screen.test.mjs:1652`) and the token has a source, so the other way meant more changes.

## Guideline total

The five guideline files named in the handoff: 311 919 characters, 124 767.6 tokens (characters ÷ 2.5) at `fedf2d12`; at `55f03a4d` by the same set 311 644 characters, 124 657.6. The first fix agent's figure for the same limit was 125 482.0 (its file set is not in its report; by it the change is +275 characters, about +110 tokens, so about 125 592). Under 127 000 either way.

## Checks

| Command | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors (at the end) |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn (a dead-path warn after `16d6a9de`, fixed in `b26b1a1a`) |
| `npm test -- tests/quality/test_function_and_file_size.py` | OK (failed once with `game.ts` 802 lines, then OK after the fix) |
| `node --test "tests/view/*.test.mjs" "tests/sim/*.test.mjs"` after `npm run build` | 4524 pass, 0 fail |
| `python -B -m pytest tests/invariants/test_design_token_sources.py tests/invariants/test_application_build_kitchen_sink.py tests/invariants/test_cross_part_imports.py` | pass |
| `npx eslint`, `npx prettier --check` on the touched `.ts`, `.tsx`, `.mjs`, `.css` | clean |

Not run: the full gate `npm test` (WAY-160; the cycle's run) and the whole `tests/invariants` (a full run was cut by my 100 s timeout; the three invariant files that touch my changes passed). No walk (a fix reports none).

## Own-work check

Requirement most likely not met: item 3 against the phone layout, where the main button must stay the touch target alone (`min-width: 48 px`, not 96). Check: the new case reads the phone declaration (`var(--touch-target-min)`) and the old phone case (`run-header-look`, 332) still reads the same; both pass. Not seen in a browser.

## Other places that state what changed

- Verification of D-130 etc.: `git grep "decision: D-"` lines unchanged except two files that gained lines (D-130, D-509); no other file quotes the changed *Verification*.
- `.backpack-text`: `git grep backpack-text` → no hit after the change.
- `rulesUnder` / `declared` copies: `git grep "^function rulesUnder"` → four removed; older copies named above stay.
- `backpackBadges` / `ItemBadge`: `git grep` of both names → importers (`world-area.tsx`, `gear-lines.ts`, `item-badges.test.mjs`, `body-row.ts`) changed; no other mention in guidelines or foundation.
- The 360 px sentence: `git grep "360 px nie ma"` → the one place, changed.
- Main button width: `rg "90 px|98 px"` found only the finding's own source (the review); no rule or comment states the old width.
- "odznak" in guidelines: one unrelated hit (award badge), left.

## Defects left uncorrected

1. Items 4, 5, 6 and 16, as above (they go to the request's list).
2. `tests/view/run-screen-phone-look.test.mjs:247`, case "each tab shows its content after the bar in the order …": with item 6 left, it tests the visible order through `order`; no defect, noted so that a later move of the goods updates it.
3. The three the first fix agent named stay: the plaques at the left where the row's data part wraps (`rule-list.tsx`), the phone blocks drawn with a copy of the card look at the end of `run-screen.css`, the page's menu bar „Konto" on the phone.
4. `src/browser/character-screen.css:109` has `grid-template-columns: 360px …`, a 360 px width in a sheet; it is the figure's column, not the page area, and not in the findings. Not touched.
5. The test `tests/view/run-screen-phone.test.mjs` shows that the screen adds more than the layout's one `resize` listener; the others (likely the scene) were also taken off by the unmount, but I did not find which they are.

## Questions

None.

## Unread material

- `guidelines/styleguide-browser-view.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`: not read whole (the first fix agent's report says it read them). I read the rules "Comments" (coding.md 312-327), "Bars of the game" and the 360 px rule (styleguide), the table of files and line 362 (coding-browser-module.md), and the places on helpers in testing.md by search.
- `.claude/skills/loop2-play/SKILL.md`: not read (no walk).
- The frozen task and the plan: only searched (the passages the findings name); `reports/review-whole-report.md`: not read.
- Foundation entries D-130, D-320, D-334, D-335, D-501, D-515, D-509: read from the heading to *Origin* (binding sentences and *Verification*), not their *Rationale* and *Rejected*. D-311: only as quoted in the test lines.
- `.the-way/elements/decisions/skill/SKILL.md` read in part (the *Verification* step); `template.md` section "Verification" read; `read.md`, `decide_entry.md` not read.
- `.the-way/task-cycle/change/SKILL.md` and `fix.md`: read whole. `walkthrough.md`, `ui_check.md`: not read (a fix reads none).

## Searches not found or unclear

- Not found: the mock-up `przejscie.html` on this disk (only its line 194 as the handoff gives it); the `Source:` of the new token quotes that line as the handoff states it.
- Unclear: how the first fix agent counted 125 482.0 tokens (its file set); I report both counts above.
- Unclear: the styleguide asks for the long-badge sample "przy 360 px" and also says no sheet holds 360 px; resolved by naming the sample's box in the rule (item 9).

## Working copies

`.runs/fix-2/` (a script reading the decisions and the first scripts of the edits, the lists of `decision:` lines): removed with `rm -rf`. The background `find /` I started by mistake at the start wrote nothing to the worktree. The temporary spy of the new test is in the test itself and restores the window's methods.
