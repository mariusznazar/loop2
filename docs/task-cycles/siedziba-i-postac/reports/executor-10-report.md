done with concerns

# Report of the executor of slice 10, task `siedziba-i-postac`

The tab „Drużyna” of Siedziba now holds the plaque of the resurrection at the right of its card and, under it, the cards of the characters in a grid, the closed „+ nowa postać” after them. The slice's own file `tests/view/headquarters-screen.test.mjs` passes whole (53 of 53). The concern is two cases of `tests/view/account-screen.test.mjs` that fail after my change beyond the two the handoff announced (section "Concerns").

## Commits (base `49752a6a`)

- `10297369` test: the cases written first (17 cases red on the base, see "Failing tests first").
- `5d1de1ad` feat: `src/browser/view/team-cards.tsx`, `src/browser/view/headquarters.tsx`, `src/browser/headquarters.css`, `src/browser/tokens.css`, and the two copies of the skill `loop2-play` (step 2, „+ nowa postać”; the copies are byte for byte equal, `cmp` exit 0).
- `a712985e` test: one `decision:` line (D-44) at the case of the closed tile.

Changed against the base (added / removed): `.agents/skills/loop2-play/SKILL.md` 1/1, `.claude/skills/loop2-play/SKILL.md` 1/1, `src/browser/headquarters.css` 158 lines changed (the team part rewritten), `src/browser/tokens.css` 1/0, `src/browser/view/headquarters.tsx` 61 changed, `src/browser/view/team-cards.tsx` 274 changed, `tests/view/headquarters-screen.test.mjs` 454 changed (`git diff --stat 49752a6a HEAD`: 680 insertions, 272 deletions in all).

## Checks (command, exit code)

| Command | Exit |
|---|---|
| `npm test -- tests/view/headquarters-screen.test.mjs` (final) | 0, 53 pass |
| `npm test -- tests/view/character-parts.test.mjs` | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/invariants/test_design_token_sources.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `node node_modules/prettier/bin/prettier.cjs --check` on the 5 changed source, stylesheet and test files | 0 |
| `node node_modules/eslint/bin/eslint.js` on `team-cards.tsx`, `headquarters.tsx`, `headquarters-screen.test.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1 (42 errors; none in `tests/view/headquarters-screen.test.mjs` nor in any other file of my *Change*; on the base it reported 8 for `headquarters-screen.test.mjs`: lines 567, 871, 888, 889, 968, 1012, 1013, 1854, all gone now) |
| `npm test -- tests/view/account-screen.test.mjs` (not in the slice's *Checks*; run to see what my change breaks) | 1, 4 cases fail, see "Concerns" |
| `npm ci` | not run: `node_modules` was present |
| the full `npm test` | not run (held back by the cycle) |
| `python -B .the-way/instruction-files/check_instructions.py` | not run (not in the slice's *Checks*) |

The foundation check's other 42 errors are in files outside my *Change* (for instance `account-screen.test.mjs`, `character-gear*.test.mjs`, `character-screen.test.mjs`); I did not count them on the base, so I cannot say which predate the slice.

## Failing tests first

`npm test -- tests/view/headquarters-screen.test.mjs` on the base of the new cases (commit `10297369`, code still of `49752a6a`): exit 1, 36 pass, 17 fail; the output is `reports/executor-10-red-run.txt` (it prints each failure twice, so 35 `✖` lines). Reasons seen: the card has no picture (`character-portrait`), the plaque button does not exist (`querySelector("button.explain")` null), the foot of the card is missing, the grid is 250 px columns, the text of the tile is „+ postać”, the card has no radius token. After the code: exit 0, 53 pass.

Cases of that file that I changed or replaced, each naming the entry whose new wording forces it (the `decision:` lines of the cases): the card with the picture and no icon (D-446), the plaque once at the top of the tab, in no card, following the clock, closing at a change of tab and at a leaving (D-217, D-502, D-287), the line of what the character does (D-447), the foot of the card (D-447, D-330), the frame and the dot (D-39, D-42), the way to the maps (D-330, D-53), the closed tile (D-44). New without a decision line, since only the task's numbers stand behind them: the grid and foot rules (`the cards stand in columns 260 to 320 px wide…`).

### Tests that failed on the base and the base's result

- The 4 cases of `tests/view/account-screen.test.mjs` that fail after my change passed on the base: `npm test -- tests/view/account-screen.test.mjs` at `49752a6a` (before any edit of mine): exit 0, whole file passes.

## Own-work check (WAY-164)

- Requirement that my work most likely did not meet: „The explanation of the plaque closes at a change of tab and at leaving Siedziba” together with „After „Zatrzymaj” the focus stands on the card's link”. The plaque keeps its open state to itself (`resurrection-plaque.tsx`, not in my *Change*), so closing it from the screen is a remount under a new key by the closer of Slice 9.
- Check: the case „the explanation of the plaque closes at a change of tab and at a leaving of Siedziba and does not come back with it” (registry: press the plaque, press „Skrzynka”, press „Drużyna”, show Mapy, show Siedziba, each time the explanation gone and `aria-expanded` false), and, in a real browser, a cycle of second click, Escape, click outside, change of tab (all closed; the focus on the plaque after the second click and Escape, on the screen's element after a click outside, on the tab after a change of tab).
- Showed: pass in both. In the browser a tap on a card with the explanation open closed it and opened the card's screen at once (`#/postac/1`), as the task's Q10 route b says.
- Mutation in my head: the closer left out of `TeamPlaque` — only the registry case at the leaving by address catches it (a click on a tab closes the explanation itself as a click outside, so a tab press alone cannot show the closer); a dot always in `positive`, a foot for a character in a loop, the main look for „Podejrzyj wyprawę” — each caught by the cases named above.

## Walk (`walkthrough.md`; `.claude/skills/loop2-play/SKILL.md`)

What the change alters for the user: the tab „Drużyna” shows a plaque of the resurrection instead of a line, cards in 260–320 px columns (one in a row on a phone) with the character's picture, the dot before the line of what it does, and a button at the foot; „+ nowa postać” is a tall dashed button. Shared code touched: none beyond the three modules named; `resurrectionLine` stays for the screens Postać and Mapy.

Where: Chromium of Playwright CLI 0.1.22, the game of `npm run local` at `https://127.0.0.1:53176`, Windows 11; computer layout 1280 × 720, phone layout 360 × 740 with touch (`.playwright/cli.phone.config.json`). The states came from a document composed with the built simulation (five characters; the document stamped six hours back for the report; an earning loop, a stop, a manual map run; the resurrection with spent uses), sent by the ordinary save request.

| Case | By what | Verdict |
|---|---|---|
| Empty team, computer layout: the note, the open tile, no plaque | screenshot, snapshot | passed |
| Empty team, phone layout: the same, no scroll to the side | screenshot, measurement | passed |
| One character, closed tile 56 px high on the phone, at least 150 px high on the computer (it stretches to the row) | reading of the page's boxes | passed (56; 175 at a row of 175) |
| Five characters: camp, earning loop, after a stop, manual map run, camp of generation 2, computer layout: three columns of 320 px (as many as fit at 1280 px: auto-fill counts by the 320 px maximum), gap 16, card 8 px radius, padding 20, 8 px between rows, picture 56 px with the sheet 336 × 84 shifted −14/−28, name 17 px in `text-strong` | reading of computed styles, screenshot | passed |
| Frames and dots: `positive` for the loop and the manual map run, `control-border` and `text-secondary` dot at the camp, no background of its own | computed styles | passed |
| Under the pointer: the card takes `highlight` with the frame unchanged (also the green one); the plaque keeps background and frame | computed styles after a real hover | passed |
| Plaque at the right at the top, 164 × 32 on the computer and 164 × 48 on the phone | boxes | passed |
| Explanation: opens by a click, closes by a second click and Escape (focus on the plaque), by a click outside, by a change of tab; no „✕”; 300 px wide, 8 px under the plaque; on the phone a block by the plaque, no sheet and no layer; a tap on the card closes it and opens the card's screen | browser, both layouts | passed |
| Time of the explanation rewritten while it stands (spent uses, next return in minutes) | browser, phone: „4 min” read, 75 s later „2 min” with the dialog still open | passed (read once, on the phone; not repeated on the computer, the code is the same) |
| The card as one link: a click on the empty part opens `#/postac/1`; „Wybierz mapę →” opens `#/mapy` (also after a stop); „Podejrzyj wyprawę” opens `#/postac/4/przejscie`; „Zatrzymaj” navigates nowhere and the focus goes to the card's link | browser | passed |
| The foot: none at the card of a loop; the main button of a plain height at the camp; the plain button at the manual map run; across the card (284 of 314 px) and 48 px high on the phone | boxes, screenshots | passed |
| With a report: the line „362 min” in the card of the loop under a line in `divider`, above no foot (the loop has none) | screenshot | passed |
| Phone layout, no scroll to the side, no control under 48 px | `phone-measure.js` | passed; the list `contentWiderThanItsBox` holds only the picture band's signs, as the skill says |
| Console | `console error` | 0 errors, 0 warnings (the one ordinary 401 of the first load was before the sign-in) |
| Side observation | — | see below |

What I did not check: „Odbierz” in the browser (the composed loops gathered no practice, so no line with the button stood; the button and its focus are covered by the existing cases of the file); the explanation's time rewritten on the computer layout; the open tile on the phone beside cards (checked empty-team and one-character states only); the picture band's signs. Side observation: while the pointer touched the plaque on the phone, the browser's own tap highlight painted a teal rectangle over it in the screenshot; it is the browser's, not a rule of the game.

Screenshots shown to the human (public repository of screenshots, only the made-up account of this start, no address visible):

- ![Siedziba, tab „Drużyna”, computer layout: the plaque, the cards at the camp, in an earning loop with its report line, after a stop, in a manual map run, and the closed „+ nowa postać”](https://github.com/mariusznazar/screenshots/blob/deadcd1ec4eff941a4c7ac84a2a3b3f6bb502635/loop2/siedziba-i-postac/siedziba-druzyna-komputer.png?raw=true)
- ![The same in the phone layout, one card in a row, the button at the foot across the card](https://github.com/mariusznazar/screenshots/blob/deadcd1ec4eff941a4c7ac84a2a3b3f6bb502635/loop2/siedziba-i-postac/siedziba-druzyna-telefon.png?raw=true)

Requirements left to a later slice: none of the walk's. The plaque in the header card of the screen Postać and the dot there (row 9, second half) are the slices of the screen Postać; here the dot stands on the card of Siedziba.

## Concerns

1. **Two cases of `tests/view/account-screen.test.mjs` fail beyond the two announced, and both are forced by the task.** On the base all pass (exit 0); after my change:
   - „each act of the player that changes the game state is saved at once…” (`account-screen.test.mjs:2615`, the act „creating a character”): `buttonNamed(root, "+ postać")` finds nothing, since the closed tile now reads „+ nowa postać” (D-44, D-502).
   - „a player with one character, who has picked nothing, goes from Siedziba through „Mapy”…” (`account-screen.test.mjs:4573-4581`): the list of buttons of Siedziba is now `["♥ Wskrzeszenia 3 z 3 ⓘ", "+ nowa postać"]`, not `["+ postać"]` (the plaque is a button; the tile's new text) and its message „no button of Siedziba leads to the maps or sends” stays true of buttons (the way to the maps is a link, and the case's own quotation of D-330 already names „Wybierz mapę →” on the card).
   Both are in the file the handoff says this slice does not change; I left it. Slice 18, which holds that file in its *Checks*, needs these two lines as well as the two announced cases. Answer I recommend: slice 18 changes the literal at 2615 and 4580 and the expected list at 4580, which is a one-line change each.
2. **The class `card` of the picture collides with the card of a section.** `src/browser/view/character-portrait.tsx` (slice 8) gives the picture the class `card` for its size; the rule `.card` of `src/browser/styles.css` (background, frame, radius 4 px, padding 20 px) then also applies to it. I overrode it for the card of Siedziba in `headquarters.css` (`.team-member .character-portrait` padding 0 and radius 0, since the mockup's field is square), and a case reads those rules. The header card of Postać (the size `head`) is not affected. Cleaner fix, if the orchestrator wishes: rename the size class in the portrait (`character-portrait.tsx`, its stylesheet and `tests/view/character-parts.test.mjs`), a change outside my *Change*; then my override goes.
3. The check of the plan „no report about `tests/view/headquarters-screen.test.mjs`” holds, but the foundation check as a whole still exits 1 (42 errors elsewhere).

## Choices (each with the way rejected and its cost if wrong)

1. **The explanation closes by a new `key` of the plaque.** `TeamPlaque` in `headquarters.tsx` registers the closer of Slice 9 and bumps a counter that keys `ResurrectionPlaque`, which remounts it with its explanation closed. Rejected: a prop `onClose`/`closed` on `ResurrectionPlaque`, which means a change of `resurrection-plaque.tsx` (outside my *Change*). Cost if wrong: the button is a new element after each change of tab and each entering, which loses a focus standing on the plaque at that moment; no case or walk step needs that focus.
2. **The gap of the cards is the shared `card-stack`**, put on the card of the tab and on the list (`headquarters-section headquarters-team card card-stack`, `team-list card-stack`), so no gap is written in `headquarters.css`; the plaque, the note and the grid in the tab are apart by it. Rejected: a gap of my own (`--space-l`/`--space-m` twice). Cost if wrong: the card of the tab got a class, and the first case's list of classes changed (I changed the expected list in the case „the title stands in the size of a title…”; the requirement is the task's „odstęp `--gap`”).
3. **One token added: `--radius-character-card` (8 px)**, with its source (`siedziba.html` line 97). No existing 8 px radius fits its meaning (`--radius-block` and `--radius-picture` name other places). The other lengths come from tokens that exist (`--card-padding`, `--card-padding-phone`, `--space-s`, `--space-m`, `--dashed-tall-height`). Widths 260 and 320 px stand as layout dimensions in the stylesheet (D-43), as the former 250 px did.
4. **„Wybierz mapę →” and „Podejrzyj wyprawę” are links (`a.button`)**, not buttons: they have addresses (`#/mapy`, `#/postac/{n}/przejscie`), as the styleguide says; the card's one link stays the name. Rejected: buttons that call the address from code. Cost if wrong: none seen.
5. **The status line's text size is the body size (15 px), the line of a stop and the report 13 px**, as the mockup's `.status` inherits the body; the old stylesheet had 13 px for all. A visual choice the human can overrule on the screenshot.
6. **`team-member active`** replaces the old class `looping`: the frame and the dot go by `inCamp`, which is also true of a manual map run. No other file read `looping`.
7. **Nothing splits the cards' modules further**: `TeamCard` is cut into `CardStatus`, `CardReport` and `CardFoot` in the same file; `headquarters.tsx` stays at about 530 lines, `HeadquartersView` far below the 200-line function limit (the size test passes).

## Reaches beyond the handoff

- `.claude/skills/loop2-play/SKILL.md` (lines 455-465 „Compose a game state”), read to compose the states of the walk: not changed.
- `tests/view/character-parts.test.mjs` and `src/browser/view/resurrection-plaque.tsx`, `src/browser/view/over-screen.tsx` (read, not changed): to see the explanation's text and how the block closes by a click outside.
- `src/browser/view/screen-address.ts` and `src/browser/view/character-status.ts` (read): the address of the screen of a map run and `inCamp`.
- `.runs/task-cycles/siedziba-i-postac/reports/executor-9-report.md` and `executor-8-report.md` (sections of the choices and of the interface): to see how slice 9 hands the closers and what slice 8 made of the plaque.

## Unread material

- `guidelines/testing.md`: read lines 1-160 and 320-440; the table of the trust boundaries (160-319) and the sections on mutation testing, flaky tests and AI in tests not read.
- `foundations/decisions.md`: D-502 (read in part: the statement and the verification), D-447, D-446, D-217 and D-330 (statement read, rationale not), D-39 and D-42 (the passages about the card), D-44 (the sentence about the kinds of button), D-27, D-282, D-184, D-246, D-445, D-461, D-201, D-389, D-474, D-475, D-499, D-40, D-276, D-274, D-272, D-280, D-287, D-51, D-199, D-503: not read whole (rows 2, 3, 4, 5, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 21, 22, 23, 25 and 27 of the handoff's table; I took their wording from the quotations in the task and the styleguide).
- `foundations/invariants.md:478-516` not read; `foundations/part_map.md:3-33`, `guidelines/styleguide-browser-view.md:734-921` and `:1088-1126` not read; of the styleguide I read the section „The section „Drużyna” of Siedziba” (2685-2808).
- `.runs/task-cycles/siedziba-i-postac/task.md:38-46` read as the copies in the handoff plus the lines of the file that carried them (I read 30-50 and 100-115 of the task file).
- `foundations/decisions.md:6442-6507` (D-51, D-52, D-54), `:6785-6806` (D-218) and `:10112-10171` (D-244, D-245): not read.
- Mockups: `siedziba.html` lines 80-112, 185-189 and 245-262 read; `postac.html` not read.

## Searches not found or unclear

- `foundation_check.py` demands that a quotation begin a sentence of the entry; the one I wrote for D-44 had to start at the head of a long sentence, so it is long. Not unclear, only costly.
- No place settled the screenshot's directory other than the repository of screenshots; used as `loop2-play` gives.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -U` for `\+\s+postać`, `resurrection\s+line`, `team-resurrection`, `team-member-head` and the words „wiersz wskrzeszenia”, in the code, tests, guidelines and skills.

Changed inside my *Change*: the comments of `team-cards.tsx`, `headquarters.tsx` and `headquarters.css` that said „+ postać” (now „+ nowa postać”) and the docstring of `headquarters.tsx` that said the screen holds the resurrection line and leads to no map; the step 2 of the two copies of `loop2-play` (`cmp` equal).

Named, outside my *Change* (not changed):

- `guidelines/coding-browser-module.md:345` — „`dashed` (przerywany przycisk „+ postać” na Siedzibie)”; should read „+ nowa postać”.
- `tests/view/account-screen.test.mjs` — `:2614-2615`, `:4580` say „+ postać”; `:3329-3330`, `:5330-5331` quote D-217 and read the line (announced); `:3344`, `:5342` read `.team-resurrection` (announced).
- `tests/view/shared-controls.test.mjs:150`, `:1264` use „+ postać” as an arbitrary text of a dashed button: true as it stands, no change needed.
- `src/browser/view/headquarters-entry.ts:76`, `src/browser/view/game-view.ts:167,186`, `src/browser/view/state-store.ts`, `src/browser/view/maps-screen.tsx:67`: comments say „the resurrection lines” are drawn at the clock's moment; Siedziba now draws a plaque, the others still draw lines; true of the screens Postać and Mapy, imprecise for Siedziba.
- `guidelines/styleguide-browser-view.md` line 2790-ish rules of the section are already as the slice made it; the line of the skill `loop2-play` about the report („above „Drużyna” and its lines in the cards”) stays true.

## Working copies

`.runs/executor-10/` held the outputs of the runs, the scripts that composed the states of the walk and the clone of the screenshots repository (`.runs/executor-10/screenshots`, removed after the push, commit `deadcd1ec4eff941a4c7ac84a2a3b3f6bb502635` on the branch `loop2/siedziba-i-postac`); `.playwright-cli/` held the walk's files and screenshots (removed). The local start was ended with `npm run local:stop`. Kept: `reports/executor-10-red-run.txt` and `.runs/checks/executor-10-console.txt` (the console of the walk). The directory `.runs/executor-10/` is removed before I return.

## Changed after the return to the agent

The orchestrator asked to rename the class of the picture that collided with the card of a section. Changed outside my *Change* because the orchestrator sent me back: `src/browser/view/character-portrait.tsx` and `src/browser/character-portrait.css` (concern 2 above is resolved).

- Commits: `c1c0b798` (the rename; the override in `src/browser/headquarters.css` removed; selectors of `tests/view/headquarters-screen.test.mjs` and `tests/view/character-parts.test.mjs` changed) and a follow-up (the box fix below). The picture now has `character-portrait character-portrait-card` / `character-portrait-head`; no rule of `.card` applies to it. The type `PortraitSize` keeps `"card" | "head"`.
- A defect the rename uncovered, found in the walk: the rule `.card` had given the field `box-sizing: border-box`, so after the rename the 56 px field measured 58 px (its frame outside). Fixed with `box-sizing: border-box` in `.character-portrait` (it holds the header card's 96 px field inside its size too, as the token says), with the case „the field of the picture holds its frame inside its size” in `character-parts.test.mjs`. I did not run that case red before the CSS line (it stands after it in time); its assertion reads the rule text, which lacked `box-sizing` before.
- Checks (final, after the follow-up): `npm test -- tests/view/character-parts.test.mjs` exit 0; `npm test -- tests/view/headquarters-screen.test.mjs` exit 0; both token invariants exit 0; prettier `--check` and eslint on the changed files exit 0. The foundation check reports nothing in `headquarters-screen.test.mjs` or the portrait files; the errors of `character-parts.test.mjs` (lines 53, 74, 96 and others, D-446) were there before and are not from this change.
- Walk, Chromium of Playwright CLI at `https://127.0.0.1:65157`, a team of two: both layouts (1280 × 720 and 360 × 740): the field 56 × 56, radius 0, padding 0, the idle sheet 336 × 84 at −14 / −28, background `panel`, the card's radius 8 px, no scroll to the side, 0 console errors; the screenshot of the computer layout shows the picture as before. First measurement showed 58 × 58, which led to the box fix; the second shows 56 × 56. The local start was ended; the working copies are removed.
