# Executor 25 — `make-change`, slice 25 of `mapy`: the skill to play the game, the last walk and what is left

## Status

done with concerns. The slice is made and committed. The concerns are the differences from mockup M named below that I did not fix, and the four new token values the merge request should name.

## Commits (branch `task/mapy`, base `4490bcb0`)

- `d7e2344a` docs: the play skill (both copies) and README reach a first map run by the circle and the card; the skill's phone measure names the strips
- `b57e6cd4` docs: the styleguide sentence about the bar of the phone says what the code does
- `8911bd74` fix: measures of the mockup on the page of a map, the card and the strips
- `aa9188df` docs: the sources of the two darkening tokens name the walk's screenshots

## Files changed (added / removed)

- `.claude/skills/loop2-play/SKILL.md` 13 / 4
- `.agents/skills/loop2-play/SKILL.md` 13 / 4
- `README.md` 1 / 1
- `guidelines/styleguide-browser-view.md` 1 / 1
- `src/browser/maps-screen.css` 24 / 13
- `src/browser/tokens.css` 6 / 2

## Plan and code

- `--font-size-map-card-title` is in no tracked file at the base: Slice 16 (`cbb04a2c`) had removed it. Nothing to remove.

## Fixes after the walk, each with the screenshot that showed it

Screenshots: `github.com/mariusznazar/screenshots`, branch `loop2/mapy`, commit `2d9cfc7b9268e2eae4aceeaf1574d42f30cec97b`, directory `loop2/mapy/`. The two `before` shots show the base `maps-screen.css` (copied over the built `dist/public` for that shot; the later test runs rebuilt `dist`).

- `s25-before-page-desk.png`:
  - the sentence of the demand touched the first bar, because `.map-page-part p { margin: 0 }` beat the `margin-bottom` of `.map-page-goal` (a defect, not only a measure); the rows now carry the mockup's 6 px over and under;
  - the sentence 15 px, mockup 17 px (line 310); now 17;
  - the words of a bar 15 px, mockup 13 px (line 311, `.muted.small`); now 13;
  - the bars square, mockup radius 3 px (line 111); now 3;
  - rows of „Co tu jest” with 4 px under only (pitch 43 px, mockup 48); now 6 px over and under;
  - the name „Program” 15 px, mockup 13 px (line 327); now 13, with the mockup's 6 px to the list (line 121);
  - „← Mapy” 16 px over the picture, mockup 4 px (line 35), and the screen Postać 4 px; now 4.
- `s25-before-krainy-desk.png`: regions 16 px apart, mockup 20 px (line 182); now 20.

No test was written for these: they are values of the stylesheet, which only a deliberate decision would change.

## Differences from mockup M that stand

Known ones from the handoff, seen as they stand:
- the arrows of a strip are the 32 px `square` button;
- the card does not stick at the top of the page at 1280 × 720;
- the state tag is a short label with a dark shadow, not a chip;
- Zbocze shows the stones twice (bar and row);
- the line of the practice wraps into 3 lines at 1280 px and 4 at 360 px beside its button, and it is 15 px where the mockup draws 13 px (not touched);
- hint 1 clears the main button at 360 px by 3.2 px now (the handoff gave 4; the smaller name „Program” with the 6 px gap moved it; hint bottom 1527.95, button top 1531.14);
- the line under a padlock on an open strip is faint.

Named, not fixed:
- the picked tile has a 1 px frame in `selected`; mockup line 115 draws 2 px (border and inset shadow). The tile is a shared control of `src/browser/styles.css`, which is not in my list.
- the counter of a region is 13 px in both layouts; the mockup draws 15 px on the computer and 13 px on the phone. The styleguide says text keeps one size in both layouts, so I left it.
- parts shared with other screens differ too: section headings with a belt where the mockup has small capitals over „Cel”, „Teren”, „Co tu jest”; 16 px page side padding, mockup 48; the menu's „Konto” on a row of its own on the phone; the 4 px inset of the bar of tabs. I did not check each against task 1's document.
- at 1280 px a few px of „Wejdzie: nic” showed under the frame of hint 1 (seen on the first-round shot at 1280 × 720).

## Screenshots beside mockup M

Embed as `https://github.com/mariusznazar/screenshots/blob/2d9cfc7b9268e2eae4aceeaf1574d42f30cec97b/loop2/mapy/<name>?raw=true`.

- Side by side: `s25-beside-krainy-desk.png`, `s25-beside-page-desk.png`, `s25-beside-krainy-ph.png`, `s25-beside-page-ph.png`, `s25-beside-page-end-ph.png`.
- Lists: `s25-early-krainy-desk.png`, `s25-early-krainy-ph.png`, `s25-rich-krainy-desk.png`, `s25-rich-krainy-ph.png`, `s25-early-search-desk.png`, `s25-{early,rich}-codaje-{desk,ph}.png`, `s25-{early,rich}-postep-{desk,ph}.png`.
- Page: `s25-early-page-desk.png`, `s25-early-page-ph.png`, `s25-early-page-whole-ph.png`, `s25-early-page-end-ph.png`, `s25-early-page-solved-desk.png`, `s25-early-page-odbiera-desk.png`, `s25-rich-page-zbocze-desk.png`, `s25-rich-page-lair-judged-desk.png`, `s25-rich-lair-judged-ph.png`, `s25-early-judged-desk.png`, `s25-weak-loop-asks-desk.png`.
- Card and bar in each state: `s25-{zero,paused,completed,dead,alone,allLoop,empty,hint}-card-{desk,ph}.png`.

The mockup draws „Krainy” and one page only; the other states stand beside no drawing of their own. They were looked at against the same look: no filled-less main button, no „▸”, no fuchsia frame, no grey caption-size section heading (acceptance criterion 2). I looked at a sample of the final shots, not at every one of the 47 files; states were also read from the DOM.

## Walk

Windows 11, Chromium through `playwright-cli` 0.1.22, the local game (`npm run local`, `https://127.0.0.1:<port>`); computer 1280 × 720 without touch, phone 360 × 740 with touch. Mockup M served by `python -m http.server` on 127.0.0.1:58781.

| Case | By what | Verdict |
|---|---|---|
| The rewritten steps of the skill reach a first map run: circle „Czeka Skraj lasu”, page, „Wejdź jako Ala →” | browser, computer | pass: `#/postac/1/przejscie`, „Minuta 2” |
| „Krainy”: solved, waiting with wolf, fox, bear and „●”, padlocks, a strip of padlocks, strips longer than their area with fade and „jeszcze n →” | browser, both layouts | pass |
| The search dims the circle it does not find | browser, computer | pass |
| „Co daje” and „Postęp” | browser, both layouts | pass |
| Page: waiting, solved, „Odbiera”, Zbocze with the pieces to hold, matecznik with its record | browser, computer; waiting page and matecznik's card on the phone | pass |
| Card: resurrections at zero, run paused, completed, dead, only character in the run, all in loops, empty team | browser, both layouts, text read from the DOM | pass |
| Bar of the phone in the same states: name and program, or neither; „Wejdź →” active or not | browser, phone, DOM | pass |
| Judging with its result in the card; first click of „Puść w pętlę” with unsolved seeds | browser, computer (judging on the phone too) | pass |
| Hint 1 over the list, main button free | browser, both layouts | pass |
| Phone measure on „Krainy”, a page and matecznik's page: no sideways scroll, no control under 48 px | `phone-measure.js` | pass: `scrollsToTheSide` false, no small control |
| Side observation | — | see below |

What I did not check: the full `npm test` (held back); Firefox, Edge, a real phone; the sentence „Nic nie pasuje do …”; the badge „szczelny: 12 z 12” and judging rows „rozwiązane” and „bez rozstrzygnięcia” (my composed judgings solved no seed); the line „gasi:” (I opened no page of a map that suppresses a skill); the second click „Puść mimo to” actually starting the loop, and the first click on the phone; arrows, drag and kept places of a strip (no change of mine).

Side observations:
- on the phone measure, the strip's content stands on `outsideTheWindow` too; the styleguide rule „Nothing scrolls to the side…” names the strip for `contentWiderThanItsBox` only. The skill says both now.
- the phone measure lists `content 348 > box 344` on every screen with a bar of tabs (seen on Siedziba too): the tabs' negative margin of `styles.css`. `content 352 > box 344` on a page of a map is the bar's side margin. Both named in the skill.

Browser console: only the 401 of `/api/account` before sign-in and the mockup server's 404 for `/favicon.ico`. Saved in `.runs/checks/executor-25-console-files.txt`.

## Checks

| Command | Exit |
|---|---|
| `cmp .claude/skills/loop2-play/SKILL.md .agents/skills/loop2-play/SKILL.md` | 0 |
| `npm test -- tests/invariants/test_design_token_sources.py` (again after the last token edit) | 0, 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` (again after the last token edit) | 0, 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0, „0 errors” |
| `python -B .the-way/instruction-files/check_instructions.py` | 0: 0 error, 1 warn (`styleguide-browser-view.md:516 postac.html` does not exist, a line I did not touch) |
| `git ls-files -z -- ':!.the-way' \| xargs -0 rg -U -n 'font-size-map-card-title'` | no match printed |
| `npm test -- tests/invariants/test_design_token_contrast.py` (beside the slice's) | 0 |
| `npm test -- tests/agent_workflow/test_loop2_play_skill.py` (beside) | 0 |
| `npm test -- tests/view/hints-maps-screen.test.mjs` (beside) | 0, 8 pass |
| `npm test -- tests/view/icons.test.mjs` (beside, it reads README) | 0, 50 pass |

No command ran longer than 15 minutes. Not run: the full `npm test` and the other view tests (no `.ts` or `.tsx` changed; no test reads `maps-screen.css`).

## Own-work check

Requirement most likely unmet: acceptance criterion 1, the screen differs from mockup M only by agreed changes. Check: screenshots beside the mockup in both layouts, with the positions, sizes, fonts and paddings of the same elements read from both pages. It showed the eight differences fixed above and the ones that stand. After the fix the measures matched: „← Mapy” 4 px over the picture, the demand 17 px, bar words 13 px, radius 3 px, rows with 6 px. So the criterion is met only with the standing differences above accepted.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| fix the spacing and sizes the screen's own sheet holds | name all of them | a few lines of `maps-screen.css` to revert |
| four new tokens with the mockup's values and lines: `--requirement-bar-radius` 3 px, `--map-row-padding-block` 6 px, `--map-region-gap` 20 px, `--map-field-gap` 6 px. The request should name them (styleguide rule „Every value with its source”) | the nearest steps of the spacing scale | four token lines |
| `row-gap: 0` on the screen and the margins of „← Siedziba” on „← Mapy” | a negative margin on the page | one rule |
| region counter left at 13 px | 15 px on the computer | one rule |
| the 6 px gap over the list „Program” keeps hint 1 clear of the main button | keep the 4 px gap (clearance 1.2 px) or keep the name at 15 px | one token |
| the sources of the two darkening tokens now name the screenshots they were seen on, since they said no screen reads them | leave the stale sentence | two comments |
| the state-page screenshots that repeat the card shots are not pushed | push all | a reviewer asks for one |

## Unread material

- `ustalenia_makiet_interfejsu_loop2.md`: lines 1–70 read, the rest not (I needed how the mockup is served).
- The foundation entries listed in the handoff: the slice changes and quotes none, so I opened only D-327 and D-440, each whole (to judge a size and the record „0 z 70”); the others not opened.
- The sample pictures folder `mapy_loop2_probka/`: not opened.

## Searches not found or unclear

- `--font-size-map-card-title`, which the plan's Goal for slice 25 says `tokens.css` loses, was already removed by slice 16 (`cbb04a2c`).
- Unclear which binds for the size of the region counter: mockup M draws 15 px on the computer and 13 px on the phone, the styleguide says text has one size in both layouts.

## Other places that state what changed

Searched over git-listed files without `.the-way`: „Wejdź”, „Wejdź: ”, „Kto idzie”, `row "Skraj` and `row „Skraj`, „suma tokenów”, „Miejsce paska”, the new token names, „Kto idzie” in `foundations/` and „„Wejdź” at a character” in `tests/`.

Changed: the places in the files listed above (all of my *Change*).

Named only, outside my *Change*:
- `foundations/decisions.md:5555-5556`, D-274 *Verification*: „tests: „Wejdź” at a character in „Kto idzie” of the card of a map of the kind `main`” states a test of the old card; the card has one main button „Wejdź jako {imię} →”. No test quotes the sentence.
- code comments that still name „Kto idzie” or a „Wejdź” at a character: `src/browser/sim/game.ts:534`, `src/browser/sim/programs.ts:499` and `:772`, `src/browser/sim/types.ts:690`, `src/browser/view/game-view.ts:187`, `src/browser/view/judging-result.tsx:2`, `src/browser/view/judging-lines.ts:2`, `src/browser/view/trip-lines.ts:19` and `:34`, `src/browser/styles.css:459`.
- the styleguide's *Bad* lines 1025 and 1407 name „Wejdź” as what is wrong, so they stay.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-327 and D-440 (above).
- `guidelines/styleguide-browser-view.md` 649–694, 695–778 and 987–1016: the stylesheet rule, the token source rule, the rest of the both-layouts rule.
- `wyglad_wspolny_loop2.md` (vault), a search for the size of counters.
- `.the-way/.claude/skills/the-way-maintain-styleguide/SKILL.md`: read, not followed, since it serves the refinement of a styleguide task.
- view and sim sources of the screen, passages of `styles.css`, `knowledge-screen.css`, `character-screen.css`, `hints.ts`, the play skill's `compose-state.mjs` and test, the head of the token sources test.

## Working copies

- `.runs/executor-25/` (state composer, helper scripts, saved-game documents, screenshots, a clone of the screenshot repository): removed. The composer is kept as `reports/executor-25-compose-state.mjs`; it reads `dist/` and writes to `.runs/executor-25/states/`.
- `.playwright-cli/`, made by the browser tool: removed, its console files saved to `.runs/checks/` first.
- All three browser sessions closed, the local game stopped (`npm run local:stop`), the mockup server stopped.
