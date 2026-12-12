done with concerns

# Report — the fix of the review of the whole change, task `siedziba-i-postac`

Worktree `the task's worktree`, branch `task/siedziba-i-postac`, start `9ea0181f`, end `617c22d9`. Tree clean. Nothing under `.runs/` committed.

"With concerns" because of two things only: the invariant test of B2 did run here (Docker answered) while the handoff said it could not, and `ruff` of the quality environment was not available in this worktree (see Checks).

## Findings, one by one

| Finding | What I changed | Commit |
|---|---|---|
| B1 (styleguide only) | `guidelines/styleguide-browser-view.md` (rule Main button, secondary action and tab, the list of kinds; and the bullet of "The section „Skrzynka” of Siedziba" about the link): the first sentence now says the form rule alone, and the link „Autorzy grafiki” is named as "drugi rodzaj akcji pobocznej" that stands alone as the last thing of Siedziba and opens the window of the credits, text at the small size, citing the amended D-275 and D-27; the second sentence says the link is a secondary action "drugiego rodzaju, który D-275 daje temu odnośnikowi obok akcji pod formularzem". Code untouched. | `8834fe5c` |
| B2 | `tests/invariants/test_loop2_container_sprites.py`: the first sentence of the docstring is the invariant's sentence word for word (`foundations/invariants.md` line 1220); the reading and "Does NOT cover" say "or another picture of the game D-272 places". No assertion changed. | `d8a7836a` |
| M1 | `guidelines/styleguide-browser-view.md`: the exemption list no longer names the picture on the card and in the header card; the paragraph now says the field, the drawn size of the sheet and its shift are tokens `--portrait-card-*` and `--portrait-head-*` of `src/browser/tokens.css`, each with a source, read by `src/browser/character-portrait.css`; `character-portrait.tsx` writes no number; the file name and the 64 px frame come from `scene.ts`. Read first: `character-portrait.tsx`, `character-portrait.css`, the ten tokens. | `d20fde2e` |
| M2 (styleguide part) | The Roles row of `text-disabled` and "Contrast of every pair" name `page`, `panel` and `highlight`; the pair paragraph gives 2,54:1 / 2,36:1 / 2,09:1 computed from `src/browser/tokens.css` (the values the handoff gave); the sentence of the tree-bar rule (about line 1829) that said "wobec `panel` ... a wobec `page` ma więcej" now names the three. | `d20fde2e`, path fix `617c22d9` |
| M3 | Rules `.resurrection-explanation` and `.resurrection-explanation-danger` moved from `src/browser/over-screen.css` to the new `src/browser/resurrection-plaque.css`, `<link>` after `/over-screen.css` in `src/browser/index.html` (after `/styles.css`); the shared-parts sentence of the styleguide names the sheet. New file `tests/view/resurrection-plaque.test.mjs` (two cases: values of the rules in that sheet; the page links it after `styles.css`). | `44b29287` |
| M5 | `tests/view/shared-controls.test.mjs`: the fixture text „+ nowa postać” in both cases; assertions unchanged. | `b9feeabf` |
| M6 (a, b, c) | (a) `.item-details-icon`: `box-sizing: border-box`, square 40 px, padding 5 px, border 1 px, so the icon is 28 px; token renamed `--item-details-icon-size` -> `--item-details-icon-square` (it is now the side of the square, not of the icon), source comment names mockup lines 42 and 134. (b) `.over-screen-close` top/right read the new token `--over-screen-close-offset` (10 px, source siedziba.html line 140). (c) `.button.item-tile .item-count` `right: var(--space-xs)` (4 px), bottom stays `--space-2xs` (2 px), mockup line 120. Cases: `item-details.test.mjs` (changed), `over-screen.test.mjs` (new case for the „✕”), `shared-controls.test.mjs` (two assertions added to the item-tile case). | `ad022b04` |
| M7 | `tokens.css`: `--font-size-count` source reads `.slot .n`; `--radius-pill` reads "Source: Mariusz's". | `eec2a4c9` |
| M8 | `knowledge-screen.css` comment only: the branches stand 12 px indented in the phone layout, no comparison with Postać. | `b6bc4144` |
| M9 | `guidelines/coding-browser-module.md` line 352: „ze znakiem „ⓘ””. Search of the change's added lines for the same slip (`z` before `zn`, `sz`, `s…`, `z…`): no other. | `b6ca2708` |
| M10 | `src/browser/view/over-screen.tsx`: new `isScreenHost` (an element with `tabindex="-1"` that is no button, link, input, select, textarea or summary); `closeKeepingFocus` treats it like the body, so a click outside on plain text gives the focus to the opener; the doc comment of `opener` says so. New case in `over-screen.test.mjs` written first. The three styleguide sentences (about 2890-2893, 2746-2748, 2927-2929) are true after it and are left as they were. | `c175eec1` |

No finding is contested.

## Checks (command, exit code)

Failing runs first (red), each for the expected reason:
- M6a: `npm test -- tests/view/item-details.test.mjs` exit 1: "the token --item-details-icon-square is in tokens.css: expected a true value, got null" (before the token existed).
- M6b: `npm test -- tests/view/over-screen.test.mjs` exit 1: expected "var(--over-screen-close-offset)", got "var(--space-xs)".
- M6c: `npm test -- tests/view/shared-controls.test.mjs` exit 1: "4 px from the right edge ...: expected "var(--space-xs)", got "var(--space-2xs)"".
- M10: `npm test -- tests/view/over-screen.test.mjs` exit 1: "expected <button>, got <div>" (the focus stayed on the host).
- M3: `npm test -- tests/view/resurrection-plaque.test.mjs` exit 1: "the stylesheet of the plaque has the rule .resurrection-explanation" and "it is linked" (empty sheet created first). This one is a characterization of a move: it fails only because the rules were not yet in the new sheet.
- M5, M7, M8, M9, B1, B2, M1, M2: prose, comments, a fixture text and a docstring; no failing run applies.

Passing, after the last commit (`617c22d9`):
- `npm test -- tests/view/over-screen.test.mjs` 0
- `npm test -- tests/view/item-details.test.mjs` 0
- `npm test -- tests/view/shared-controls.test.mjs` 0
- `npm test -- tests/view/character-parts.test.mjs` 0
- `npm test -- tests/view/team-lines.test.mjs` 0
- `npm test -- tests/view/headquarters-screen.test.mjs` 0
- `npm test -- tests/view/resurrection-plaque.test.mjs` 0
- also run earlier after M3/M10: `character-screen.test.mjs` 0, `account-screen.test.mjs` 0, `knowledge-screen.test.mjs` 0
- `npm test -- tests/invariants/test_browser_view_token_values.py` 0; `test_design_token_sources.py` 0; `test_design_token_contrast.py` 0; `test_browser_view_focus_outline.py` 0
- `npm test -- tests/invariants/test_loop2_container_sprites.py` 0 (ran, 1 test OK in 61 s, not skipped; Docker answered here, contrary to the handoff's expectation)
- `npx prettier --check src/browser tests/view tests/invariants` 0; `npx eslint` on the changed ts/mjs files 0
- `python -B .the-way/elements/common/foundation_check.py` 0 ("0 errors")
- `python -B .the-way/instruction-files/check_instructions.py` 0 ("0 error, 0 warn, 128 info"); one warn that my first styleguide edit raised (bare `tokens.css` as a dead path) was fixed in `617c22d9`.
- The build ran with `npm run local` (typecheck inside `npm run build`) 0.

Not run:
- The full gate (`npm test` with no file): not mine to run.
- `ruff format --check` / `ruff check` on `tests/invariants/test_loop2_container_sprites.py`: `.runs/quality-venv` does not exist in this worktree and I did not create it; the change is inside a docstring and the file's test passed.
- `tests/view/game-stylesheets.test.mjs`: does not exist (only the helper `game-stylesheets.mjs`).

## Own-work check (WAY-164)

Requirement of the task most likely not met: acceptance criterion 1, the values of the mockup (here the icon square, the „✕” offset and the count offset), and the focus after a click on plain text. Checks: in a real browser, computer layout 1280x720 and phone layout 360x740 (Chromium by Playwright CLI, `https://127.0.0.1:57251`), measured by reading the page:
- details of an item: square 40 x 40, icon 28 x 28 (both layouts); „✕” `top` and `right` 10 px (both layouts); the sheet in the phone layout scrolls to no side, „✕” 48 x 48 inside the block.
- count of a chest tile: 5 px from the right and 3 px from the bottom of the tile border box at rest (4 + the 1 px border, 2 + 1), 6 and 4 on the open tile (2 px border): the mockup's 4 px and 2 px inside the border.
- M10: with the details of the first tile open, a click on the heading „Siedziba”: block gone, `document.activeElement` is the tile „patyk: 4” (red before in jsdom; in the browser the host takes the click as the review described).
- plaque explanation (M3): `.resurrection-explanation` computes `color` rgb(184,169,150) = `text-secondary`, 13 px, margin 0, the same as the lead of Siedziba.
Result: all as the mockup and the findings.

## The walk

The change alters what a user sees (M3, M6, M10); the handoff asked for a walk although `walkthrough.md` leaves it out for a fix. State: made-up account `…@example.test`, a team of one character „Agent”, a chest of 4 sticks, 3 berries and 2 clubs composed by a script of mine through the ordinary save request (`PUT /api/saved-game`, 200).

| Case | By what | Verdict |
|---|---|---|
| Details of an item, computer: icon square 40 px, icon 28 px, „✕” 10 px from the corner | browser, reading computed rect/style | right |
| Same in the phone layout (sheet) | browser with touch, 360x740 | right |
| Count in a chest tile 4 px / 2 px | browser, rect of tile and count | right (see above for the border) |
| Focus after a click outside the block on plain text („Siedziba” heading) | browser, `document.activeElement` | right: the opener tile |
| Explanation of the plaque of the resurrection opens and keeps its look (`text-secondary`, 13 px) | browser, both layouts | right; in the phone layout it opens as a window beside its anchor (the plaque's block is not a sheet) |
| Explanation sentence in `danger` after a death | not checked | needs a game state in which uses are spent; the rule `.resurrection-explanation-danger` moved with the others and its colour is held by the new case of `resurrection-plaque.test.mjs` |
| Side observation | console read at the end | one `401` of `/api/account` before sign-in, which the skill calls ordinary; no `uncaught` line |

What I did not check: the plaque of the resurrection on the screen Postać (the same part, the same rule); the rest of the screens. The details window in the computer layout stands partly below the 720 px viewport when opened from the first tile; I did not compare that with the mockup or earlier walks (not in my findings).

Screenshots (made-up account only), repository `github.com/mariusznazar/screenshots`, branch `loop2/siedziba-i-postac`, commit `940b66d3e14a2216999a7945c83de31cd7e1ae74`:
- ![details of an item, computer layout](https://github.com/mariusznazar/screenshots/blob/940b66d3e14a2216999a7945c83de31cd7e1ae74/loop2/siedziba-i-postac/fix-whole-details-computer.png?raw=true)
- ![details of an item as a sheet, phone layout](https://github.com/mariusznazar/screenshots/blob/940b66d3e14a2216999a7945c83de31cd7e1ae74/loop2/siedziba-i-postac/fix-whole-details-phone.png?raw=true)
- ![explanation of the plaque of the resurrection, computer layout](https://github.com/mariusznazar/screenshots/blob/940b66d3e14a2216999a7945c83de31cd7e1ae74/loop2/siedziba-i-postac/fix-whole-plaque-computer.png?raw=true)

## Choices and the ways rejected

- M6a: border-box with the square as the token (`--item-details-icon-square`), and the rename of the token. Rejected: keeping content-box and setting `--item-details-icon-size` to 28 px (the square would be 28 + 10 + 2, matching the mockup in size but not in the box model the handoff named). Cost if wrong: one token name.
- M6b: a new token `--over-screen-close-offset` (10 px) used for both `top` and `right`.
- M10: the host is recognised by `tabindex="-1"` and not being a control, as the finding says; no class name is read. Not guarded: a second open block of the same part (its own `tabindex="-1"`); at most one block stands at a time in the screens, and a click on another block's text would move the focus to the opener of the first. Cost if wrong: that focus in a case that does not occur today.
- M3: the new sheet carries a header comment and the old comment of the rules (two comments in a row); kept for the sources the rules cite (D-217).
- M2: besides the two sentences the handoff named, I changed the tree-bar sentence of the Roles-adjacent rule (about line 1829), which stated the old pair, since my fix altered what it states.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-446 and D-42 (read, not edited), to match wording ("the backgrounds it stands on"): the styleguide now says "teł, na których stoi".
- `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md` (read, the handoff asked for the walk), `.claude/skills/loop2-play/SKILL.md` (named).
- `tests/view/game-stylesheets.mjs`, `scripts/test.py` (to see how the stylesheet list and the single-file test run work).
- `guidelines/testing.md`: read to line 165 only (the rest of its 510 lines unread).

## Other places that state what changed

- Searched `item-details-icon-size` and the 52 px / 40 px icon wording across the repository: no place other than the stylesheet, the tokens and the test stated it; changed all three.
- Searched the repository for the old offsets of „✕” and the count (`✕ ... 4|10 px`, `px od prawej`, the count's corner): the styleguide gives only "w rozmiarze 11 px" for the count (line 2850), no offset; nothing to change.
- Searched `character-portrait.css`, `item-details.css`, `over-screen.css`, `resurrection-plaque.tsx` across the repository for places that list stylesheets: `index.html` and the styleguide sentence only; both changed. `tests/view/game-stylesheets.mjs` reads the list from `index.html`; nothing to change.
- Searched `D-275` and `Autorzy grafiki` with "poboczn/secondary" in the styleguide, tests and source: the two styleguide sentences of B1 changed; comments in `src/browser/headquarters.css:131-133` and `src/browser/view/headquarters.tsx:236` call the link "the secondary action of the shared button", which stays true with the amended D-275 (not changed); `tests/view/headquarters-screen.test.mjs:400` quotes D-27 and D-502, not D-275 (see Defects).
- Searched the styleguide for `2:1` / `panel` / `page` around the tree bar: three places (Roles row, Contrast of every pair, the tree-bar rule near line 1829); all changed.
- Searched `\bz\s+zn` (and a wider pattern over added lines) for the Polish slip: one place, changed.

## Unread material

- `guidelines/testing.md`: read lines 1-165 of 510 (the part before "Trust boundaries" is the part on choosing, expected values and changing a test; the rest, about the levels per part and the browser view's cases, not read).
- `guidelines/styleguide-browser-view.md` (3165 lines): read only the ranges around the lines the findings name (about 18-33, 100-175, 228-240, 1030-1050, 1820-1832, 1323-1332, 2740-2750, 2820-2835, 2885-2931), not whole.
- `.the-way/task-cycle/change/SKILL.md` and `fix.md`, `walkthrough.md`, `ui_check.md`, `loop2-play/SKILL.md`: read whole.
- `reports/review-whole-report.md`, `task.md`, `plan.md`: not read (the findings file was enough; no finding asked for them).
- `src/browser/AGENTS.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`: read whole. `.claude/skills/loop2-scene-art/SKILL.md` and `loop2-balance`: not needed.

## Searches not found or unclear

- The handoff says the test of B2 "needs Docker and cannot run here"; it ran and passed here (61 s). Unclear whether the handoff's premise held on its author's machine.
- Handoff M6: it says "change its tokens (`--item-details-icon-size` and the padding)"; the padding already was 5 px and needed no change, and the icon-size token became the square. Taken as written in the Choices.
- Handoff M2 line "state no number the styleguide did not state before": ambiguous with its own values (2,54 / 2,36 / 2,09). I stated those three, in the Contrast section only, since the handoff gave them as the values.
- Finding M2 says the styleguide "already says it" at lines 1825-1827; it named `panel` alone there (and `page` as the safer one), so I changed it.

## Defects left uncorrected

- `tests/view/headquarters-screen.test.mjs:400-402`: the case „„Autorzy grafiki” is a secondary action of the shared button ...” has no `decision: D-275` line quoting the new sentence of D-275 (it quotes D-27 and D-502). Under `guidelines/testing.md` a case whose break goes against a sentence of a decision holds that sentence. Left because the handoff keeps the code and tests of B1 out of the fix.
- The styleguide's three sentences about the focus (about 2890-2893, 2746-2748, 2927-2929) say "gdy to miejsce fokusu nie przyjmuje"; the host of a screen does take focus programmatically (`tabindex="-1"`), so the wording is true to what the player sees but loose; left as the handoff says.
- `D-40`'s sentence that names `panel` alone for the track: left to the return step by the handoff.

## Working copies

- `.runs\fix-whole\` held logs, `compose.mjs`, `state.json` (the composed state) and the clone `screenshots/`; removed before returning (the directory itself too). `.playwright-cli/` (screenshots, scripts) in the worktree root removed. The local game start was stopped (`npm run local:stop`, "Local starts stopped: 1") and the browser closed.
