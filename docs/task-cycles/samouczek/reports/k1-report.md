# K1 — correction 1 of the task „samouczek”, part K1: the step control and where its frame stands — report

**Status:** done with concerns. The concerns: one place in the foundation (D-528, *Verification*) still says the open menu „Konto” lies under the step, and I did not change it (see **Other places that state what changed**); and the new rule also moves steps 2 and 6 of the first map run at 1280 × 720 beside their elements, so the screenshots the executors made of those steps at 1280 no longer show where they stand now (new screenshots below).

## Commits and files

Base `fc929a20`, branch `task/samouczek`, nothing pushed to the branch.

- `4f273830` fix: a step of the tutorial keeps off the open menu „Konto”, which stands over the dimming, stands beside an element too tall for its frame under or above it, keeps the top of a tall element in the window, and a step of a later moment scrolls where its frame has no place in the window (remark items 1 (a), 5 (b), 5 (d))
- `2fabbd55` fix: the open pick of the action in the editing of a rule is a zone a step of the tutorial keeps clear (remark item 5 (c))

| File | Added | Removed |
|---|---|---|
| `src/browser/view/controls/react-tutorial-step.tsx` | 98 | 32 |
| `src/browser/styles.css` | 11 | 1 |
| `src/browser/view/menu-bar.tsx` | 4 | 2 |
| `src/browser/view/tutorial-layer.tsx` | 5 | 2 |
| `src/browser/view/rule-pick.tsx` | 4 | 2 |
| `tests/view/tutorial-step.test.mjs` | 81 | 6 |
| `tests/view/tutorial-step-place.test.mjs` (new) | 111 | 0 |
| `tests/view/tutorial-campfire-editing.test.mjs` | 30 | 0 |

Files changed outside what the assignment lists: `src/browser/view/menu-bar.tsx` (the open menu carries the mark of a zone), `src/browser/view/rule-pick.tsx` (the open pick of the action carries it, for 5 (c)), and the three test files.

## What each remark item got

- **1 (a), finding N1 — done.**
  - The open block of the menu „Konto” carries `data-tutorial-clear`, the same mark as the bar of the phone on Mapy (`menu-bar.tsx`).
  - The step reads the zones marked inside the page's `header`, besides the header itself and the zones the layer gives (`zonesOf`). The open menu hangs below the header's rectangle, so it had to be read on its own.
  - The mark's name is now one constant, `CLEAR_MARK` of the step control, which `TUTORIAL_MARKS.clear` of the layer takes.
  - One CSS rule beside the rule of the row of warnings: `body:has(> .tutorial-step-hole) header .account-menu-block { z-index: 4; }`, so the menu lies over the dimming and over the frame.
  - The discovery step still stands at once: the tracker is unchanged.
  - Browser: at 1280 × 720 and at 360 × 740 with touch, „Pokaż podpowiedzi od nowa” with the discovery band standing. The step „Odkrycie” stood at once. The menu stayed open with „Podpowiedzi wrócą, gdy przyjdzie ich chwila.”. The frame did not overlap the menu. `elementFromPoint` at the centre of „Wyloguj” returned „Wyloguj”, and a trial click (a trial tap on the phone) reached it. Numbers are under **Walk**.
- **5 (b) — done.**
  - `stepPlace` tries, after under, stuck (phone) and above, a place beside the element: at its right, else at its left. The frame stands level with the element's top, moved into the window where that top is out of it, whole in the window, at least 8 px from each edge, on neither the element nor a zone.
  - Where no side has room, the order is the one before (phone: never room at a side, 344 px frame in 360 px).
  - `standingScroll` gets one more key between „least of the element out of the window” and „nearest the middle”: the least of the element above the window. So where a tall element cannot stand whole, its top stays in the window. Before, the middle won, and the program's top was cut.
  - Browser at 1280 × 720, step 5 „Program”:
    - No-rule state: program 755–1247 × 126–593, frame at its left 363–743 × 126–394.
    - Rule state: program 113–607, frame 113–381.
    - In both the whole program stands in the window, its list „Program:” at the top. Before, the top stood 28 or 74 px above the window.
  - Phone, step 5: program 288–1087, frame above it at 0–276. That is the old order, and the program's top is in the window.
- **5 (c) — done.** The open pick of the action (`.rule-panel-action-open`, `rule-pick.tsx`) carries the mark of a zone, so the frame of the step on the campfire keeps off the cells.
  - 1280 × 720: the frame stood above the row, 231–454, row 466–523, pick from 527.
  - 360 × 740: the frame stood above the row, 47–278, row 290–368, pick from 372.
  - At both sizes, no overlap with the pick or any of its cells.
- **5 (d), finding N2 — done.** A step of a later moment does not scroll while a part of its element stands in the window and its frame has a place whole in the window. Where the frame has none, it scrolls the least that brings the frame in (`standingScroll` with `nearest`). Fix A's rule stays: no scroll where element and frame already fit. The existing case for it passes unchanged.
  - Browser, phone: the row of the action was scrolled to −20 (88 px row, partly above the window), then the cell „Wytwórz — ognisko” was picked by a script click that scrolls nothing. Under the row lay the pick (zone), stuck lay on it, above was out of the window.
  - The step called `scrollTo({ top: 953 })` from 1217: 264 px up, the least that puts the frame above the row (−20 + 264 = 244; 244 − 12 − 231 = 1 ≥ 0).
  - The frame stood whole in the window. The editing then grew 46 px above the row, and the frame went down with its element.

## Checks (command → exit code)

The tests written first, run before the code. The build failed first on a type, which I fixed without behaviour. Then each case failed at its assertion:
- `npm test -- tests/view/tutorial-step-place.test.mjs` → 1: 4 of 4 failed.
  - expected `{"side":"right","left":312,"top":100}`, got `{"side":"under","left":100,"top":612}`
  - expected `{"side":"left","left":268,"top":8}`, got under 712
  - expected 365, got 188
  - expected 300, got 692
- `npm test -- tests/view/tutorial-step.test.mjs` → 1: 2 of 30 failed.
  - expected `[{"top":288}]`, got `[]`
  - expected `["892px","300px"]`, got `["892px","152px"]`
- `npm test -- tests/view/tutorial-campfire-editing.test.mjs` → 1: 1 of 4 failed. "one zone, the open pick: expected 1, got 0".
- After the code of the step, before the CSS rule: `npm test -- tests/view/tutorial-step.test.mjs` → 1. Only "the open menu stands over the dimming: expected a true value, got false" failed, so the z-index assertion was seen failing on its own.

After the code, focused runs, each `npm test -- <file>`, from 16:22:23 to 16:25:29, all exit 0:

| File | Pass |
|---|---|
| tests/view/screen-focus.test.mjs | 2 |
| tests/view/account-screen.test.mjs | 135 |
| tests/view/tutorial-step-reach.test.mjs | 16 |
| tests/view/tutorial-layer.test.mjs | 15 |
| tests/view/tutorial-map-page.test.mjs | 6 |
| tests/view/tutorial-character.test.mjs | 4 |
| tests/view/tutorial-headquarters.test.mjs | 3 |
| tests/view/tutorial-maps-catalogue.test.mjs | 6 |
| tests/view/tutorial-band-chill.test.mjs | 8 |
| tests/view/tutorial-first-run-steps.test.mjs | 5 |
| tests/view/tutorial-window.test.mjs | 11 |
| tests/view/tutorial-menu-wait.test.mjs | 2 |
| tests/view/tutorial-copy-amber.test.mjs | 7 |
| tests/view/tutorial-moments.test.mjs | 9 |
| tests/view/tutorial-paths.test.mjs | 10 |
| tests/view/menu-bar.test.mjs | 32 |
| tests/view/menu-hints.test.mjs | 5 |
| tests/view/owner-panel.test.mjs | 4 |
| tests/view/shared-controls.test.mjs | 177 |
| tests/view/rule-editor.test.mjs | 51 |
| tests/view/program-panel.test.mjs | 62 |
| tests/view/rule-editing-place.test.mjs | 11 |
| tests/view/tutorial-campfire-editing.test.mjs | 4 |
| tests/view/tutorial-step-place.test.mjs | 4 |
| tests/view/tutorial-step.test.mjs | 30 |
| tests/invariants/test_browser_view_token_values.py | 4 tests OK |
| tests/quality/test_function_and_file_size.py | 2 tests OK |

Other checks:
- `npx prettier --check` and `npx eslint` on the changed files → 0.
- `python -B .the-way/elements/common/foundation_check.py` → 0, "0 errors", after `git add` of the new test file, before each commit and on the final head `2fabbd55`.

Not run:
- The full gate (`npm test` with no file), as the handoff says.
- `python -B .the-way/instruction-files/check_instructions.py`, because I changed no guideline and no instruction file. For the same reason the four browser-view guideline files keep their 126 998 tokens.

No check ran longer than 15 minutes.

## Choices (way rejected, cost if wrong)

- **The open menu as a zone, by a mark read from the header.** Rejected: matching the class `.account-menu-block` in the step, as `tutorial-reach.ts` matches it for Escape. That would tie the step to the menu's markup a second time. Cost if wrong: another block that hangs out of the header needs the mark too.
- **The menu lifted over the frame as well as the dimming (z-index 4 > 3).** Where the player opens the menu while a later step stands, the menu lies over the frame. The frame does not move away until the next scroll, resize or drawing of the layer. Rejected: watching the header for changes to place the frame anew. A document-wide watch broke tests on React's `act` warnings in fix A, and the remark's case, the step standing while the menu is open, is held by the zone. Cost: in that order the frame's lower part may stand under the menu until the menu closes.
- **The rule lifts the menu while any step stands.** It does not restrict to a step of a later moment, since a modal step never stands with the menu open (`isModal` in the tracker). Cost: none today.
- **Right before left for the side.** Neither the mockup nor the remark orders them. Cost: a frame at the right of an element where the left had room too.
- **The new key „least above the window” for every step.** It is not limited to the step „Program”, since a tall element is read from its top everywhere. It only breaks ties among scrolls that leave equally much of the element out of the window, so an element that fits is placed as before.
- **The open action pick as a zone for every step, not only the campfire step.** The layer gives every step the same zones. Rejected: a zone for one hint only, which needs a new input to the layer. Cost: another step standing over an open action pick also keeps off it (today none can: the hints at a rule's row do not stand while the editing stands, D-525).
- **The pure placement tests in a new file `tests/view/tutorial-step-place.test.mjs`.** `tests/view/tutorial-step.test.mjs` stood at 709 counted lines of D-425's 800. With all new cases it would have passed 800, by my estimate about 849. With the page cases alone it stands at 769. No code was moved.
- **The campfire test checks the mark, not the frame's place.** The editing's zone is asserted on the real screen and layer: one zone, holding the cells, apart from the lit row. That the step never lies on a zone it is given is asserted in `tutorial-step.test.mjs`. Rejected: a third copy of the rectangle helpers (`measured`, `frameSize`) in the campfire test. Cost: the chain is held in two files.

**Changed tests, cause in the requirement:** three existing cases of `tests/view/tutorial-step.test.mjs` had elements with room at their right in 1280 or 1400 px:
- „a frame that would lie on the header of the page stands under its element…”
- „a frame that would cross the top edge of the window above its element stands under it…”
- „the frame keeps off the header of the page…”

Remark 5 (b) now puts the frame beside such an element. I widened each element (right edge 500 → 1100) so that no side has room, and kept their expected values. They still test what their names say. The case of a frame beside an element is in the new file.

## Own-work check

- **Requirement most likely unmet:** „Wyloguj” reachable while the brought-back discovery step stands, in a real browser at both sizes. jsdom has no layout, no stacking and no hit testing.
  - Check: `document.elementFromPoint` at the centre of „Wyloguj”, plus a Playwright trial click (desktop) and trial tap (phone).
  - Result: at both sizes the point returned „Wyloguj” and the trial reached it; the menu's computed `z-index` was 4. Fix A's measurement before this correction returned the step's frame.
- **Mutations read in my head:** each is caught by a case above.
  - the side order, or the check of the window's edges, in `besidePlace`
  - the new key removed
  - the header's marks not read
  - the CSS rule removed
  - the mark removed from the menu or from the pick
  - the later-step test „frame whole in the window” inverted, or always scrolling: the existing case „partly in the window … nothing” catches it
  - Not caught: the clamp of the side frame's top to the bottom of the window (`area.height − 8 − height`) changed to another bound. No case puts an element's top below that bound with a side free.

## Walk

Where:
- Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` over HTTPS at a local address.
- 1280 × 720 in an ordinary session with clicks; 360 × 740 with `.playwright/cli.phone.config.json` (touch, taps).
- Made-up accounts `k1desk@`, `k1desk2@`, `k1camp@` and `k1phone@example.test`.
- The campfire state was composed as slice 33's was, checked with `loadSavedGame` and sent by `PUT /api/saved-game`. It holds Ala, who knows everything, a map run on Las, one rule „Zawsze → Eksploruj”, every hint but the campfire shown, and the hints brought back.

| Case | Result |
|---|---|
| 1280, steps 1–6 of the first map run, no-rule state: frame on element / on a zone / out of the window | none of them at any step. Steps 2 („Teraz” i „Potem”, 734–1114 × 120–321, at the right of the scene card) and 6 („Pierwsza reguła”, at the left of the program) now stand beside their elements too. |
| 1280, step 5 „Program”, no-rule and rule state | the whole program in the window, frame at its left (numbers above) |
| 1280, „Pokaż podpowiedzi od nowa” with the band standing | step at once; menu open with the sentence; frame 755–1135 × 302–548 off the menu 819–1264 × 48–293; „Wyloguj” 836–925 × 240–280 takes the click; menu z-index 4 |
| 360 touch, the same | step at once; frame 8–352 × 431–707 off the menu 24–352 × 56–367; „Wyloguj” 41–130 × 306–354 takes the tap; menu z-index 4. The band stood at 719–906, mostly under the window, no scroll (the frame had a place). |
| 1280 / 360, campfire step at the pick of „Wytwórz — ognisko” | frame above the row, off the pick and every cell, in the window, at both sizes |
| 360, campfire row partly above the window | the step scrolled 264 px up, frame whole in the window |
| 360, step 5 „Program” (rule state, brought back) | frame above the program at 0–276, the program's top in the window |
| 360 measure (`phone-measure.js`), campfire step and menu-with-step | `scrollsToTheSide` false. `contentWiderThanItsBox` holds only the known 4 px of the tab bar and the scene. `controlsSmallerThan48` holds only „Zwiń grupę” 40 × 40, the collapser, whose target its row holds. |
| Console | only the ordinary 401 of `/api/account` before sign-in in each session; no `uncaught`, no `saved-game-load` (`.runs/checks/k1-console.txt`, `.runs/checks/k1-console-files.txt`) |

Screenshots in `github.com/mariusznazar/screenshots`, branch `loop2/samouczek`, looked at before the push, made-up accounts only:

- ![discovery step brought back with the menu „Konto” open, 1280](https://github.com/mariusznazar/screenshots/blob/7e8c33b9ff2cec2eab8da86e0dd56f1528a20b39/loop2/samouczek/k1-discovery-menu-open-1280.png?raw=true)
- ![discovery step brought back with the menu „Konto” open, 360](https://github.com/mariusznazar/screenshots/blob/7e8c33b9ff2cec2eab8da86e0dd56f1528a20b39/loop2/samouczek/k1-discovery-menu-open-360.png?raw=true)
- ![step 5 „Program” beside the whole program, 1280](https://github.com/mariusznazar/screenshots/blob/7e8c33b9ff2cec2eab8da86e0dd56f1528a20b39/loop2/samouczek/k1-program-step-1280.png?raw=true)
- ![step 5 „Program” above the program, 360](https://github.com/mariusznazar/screenshots/blob/7e8c33b9ff2cec2eab8da86e0dd56f1528a20b39/loop2/samouczek/k1-program-step-360.png?raw=true)
- ![campfire step above the row, off the open pick, 1280](https://github.com/mariusznazar/screenshots/blob/7e8c33b9ff2cec2eab8da86e0dd56f1528a20b39/loop2/samouczek/k1-campfire-editing-1280.png?raw=true)
- ![campfire step above the row, off the open pick, 360](https://github.com/mariusznazar/screenshots/blob/7e8c33b9ff2cec2eab8da86e0dd56f1528a20b39/loop2/samouczek/k1-campfire-editing-360.png?raw=true)
- ![campfire step after the scroll that brought its frame in, 360](https://github.com/mariusznazar/screenshots/blob/7e8c33b9ff2cec2eab8da86e0dd56f1528a20b39/loop2/samouczek/k1-later-step-scrolled-in-360.png?raw=true)
- ![step 2 „Teraz” i „Potem” at the right of its element, 1280](https://github.com/mariusznazar/screenshots/blob/d28844947cde5cbc145d310f94cd365d8ea1fd2b/loop2/samouczek/k1-step2-now-next-1280.png?raw=true)
- ![step 6 „Pierwsza reguła” at the left of the program, 1280](https://github.com/mariusznazar/screenshots/blob/d28844947cde5cbc145d310f94cd365d8ea1fd2b/loop2/samouczek/k1-step6-first-rule-1280.png?raw=true)

Not checked:
- 1100 px.
- Firefox and Edge, which stay with Mariusz.
- The menu opened after a later step already stands (see Choices).
- A real click on „Wyloguj”, which would have ended the session. The trial click proves the hit, not the log-out.

## Reaches beyond the dispatch

- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md` and `src/browser/AGENTS.md`, each whole. The product's `AGENTS.md` requires them before changing product code and tests and a file of `browser-view`.
- `.claude/skills/loop2-play/SKILL.md` whole, for the walk.
- `.the-way/task-cycle/change/ui_check.md` whole.
- `.the-way/elements/decisions/skill/SKILL.md` whole, to judge whether I could change D-528's example (see below).
- `.the-way/task-cycle/remarks_check.py`, its docstring, for the form of the section below.
- Code read for the change:
  - `src/browser/view/tutorial-layer.tsx` whole
  - `src/browser/view/menu-bar.tsx` lines 150–330
  - `src/browser/view/rule-pick.tsx` lines 380–486
  - `src/browser/view/rule-panel.tsx` lines 560–627
  - `src/browser/styles.css` lines 55–204 and 2040–2252
  - `src/browser/view/controls/tutorial-reach.ts` around `OPENED_BLOCKS`
  - `tests/view/menu-hints.test.mjs` lines 1–100
  - `tests/view/tutorial-campfire-editing.test.mjs` whole
  - `tests/sim/understanding-fixture.mjs` lines 1–45
  - `src/browser/sim/saved-game.ts` around `loadSavedGame` and `savedGame`
  - `tests/quality/eslint-size-rules.mjs` lines 1–80
- `foundations/decisions.md`: D-482 and D-518 to D-530, each whole (lines 14584–14812), and D-501 whole, since my tests cite D-501 and D-482.
- `task-frozen.md`: item 1 (lines 34–41), the acceptance criteria (113–117), *Questions carried to cycle* (268–275), rows 6, 13, 14, 20, 21, 22.

## Working copies

- `.runs/k1/` held:
  - the logs of the test runs
  - the scripts of the walk and the state composer `compose-camp.mjs`
  - the line counter `count.mjs`
  - the clone `screenshots/` of the screenshots repository

  Removed before return.
- `.playwright-cli/` held the CLI's working files, the screenshots before the push, `state.json`, `send-state.js`, `phone-measure.js` and the console logs. Removed before return.
- These stay, as `.claude/skills/loop2-play/SKILL.md` gives:
  - `.runs/checks/k1-console.txt` and `.runs/checks/k1-console-files.txt`, until the end of the cycle.
  - The database of the local start under `.runs/local-start/`, until the next start.
- The browser is closed, and the local start is stopped („Local starts stopped: 1”).

## Other places that state what changed

Searched, over the files git lists outside `.the-way`, with `rg -U`:
- the phrases `wholly\s+out\s+of\s+the\s+window`, `partly\s+in\s+the\s+window`, `stuck\s+to\s+the\s+bottom`, `przykleja\s+się`, `under\s+its\s+element`, `beside\s+its\s+element`, `account-menu-block`, `data-tutorial-clear`, `strefę\s+wolną`, `keepClear`, `zones?\s+to\s+keep\s+clear`, `zone\s+kept\s+clear`
- the phrases `ramka\s+(kroku\s+)?stoi`, `frame\s+…\s+stands\s+(under|above|beside)`, `scrolls\s+the\s+page\s+only`, `przewija\s+stronę\s+tylko`, `menu\s+„Konto”\s+still\s+open`, `over\s+the\s+open\s+menu`, `nad\s+otwartym\s+menu`

Found and changed (inside my files):
- the module comment and the function comments of `src/browser/view/controls/react-tutorial-step.tsx`: sides, zones and the later step's scroll
- the comment of the layers of the step in `src/browser/styles.css`, and the new rule's comment
- the comment of `AccountMenu` in `src/browser/view/menu-bar.tsx`
- the comment of `ActionPickView` in `src/browser/view/rule-pick.tsx`

Found and only named:
- **`foundations/decisions.md:14773`, D-528 *Verification*, complies.** It reads: „„Pokaż podpowiedzi od nowa” clicked while the band of a discovery stands, and the step of a discovery standing at that band at once, with the menu „Konto” still open under it”. The part „under it” no longer holds: the menu now stands over the dimming and the frame keeps off it.
  - I did not change it. A foundation entry is written only through `the-way-record-decision`, whose example pairs the human accepts. My handoff gives me no foundation entry.
  - Proposed wording for the foundation step: „…standing at that band at once, with the menu „Konto” still open beside it, over the dimming and clear of the frame, „Wyloguj” answering a click”.
  - The binding sentence of D-528 („…so its step stands at once”) holds unchanged.
- `task-frozen.md`, item 1: „Ramka stoi pod elementem, a gdy pod nim nie ma miejsca — nad nim; na telefonie przykleja się do dołu ekranu…”. It is a record of the frozen task, which stays. Remark 5 (b) extends it with the side.
- The screenshots the executors made of steps 2, 5 and 6 of the first map run at 1280 (slice 30's set) show the old places. Remark item 6 asks to link them in the request. The ones above replace them for steps 2, 5 and 6 at 1280.
- `guidelines/styleguide-browser-view.md`, rule "Hints of the tutorial": „Ramka kroku i okno nie leżą na pasku menu…”. I read the open menu as part of the menu bar, as the reviewer does, so it holds; nothing to change. No guideline names the sides of the frame, so none says the old order.
- `src/browser/view/controls/tutorial-reach.ts:54` names the open menu by its class `.account-menu-block` for Escape, while the zone uses the mark. The two are similar and deliberately apart: one asks whether a block the player opened stands, the other where the frame may stand. Left apart.

Repeated code: none taken over. `besidePlace` is new; `windowPlace` of `over-screen.tsx` places a block only under or above its anchor.

## Defects left uncorrected

- The open pick of the action stands under the dimming while the campfire step stands (`src/browser/styles.css`, the hole's shadow). The cells are in sight but dimmed. The remark asks only that the frame not cover them, and the styleguide's contrast rule exempts what lies under the dimming while a step stands.
- On the phone, „Pokaż podpowiedzi od nowa” is reached with the page at its top. The discovery band then stands mostly under the window: 21 of 187 px in it at 360 × 740. The frame stands whole above it, and nothing scrolls, by fix A's rule, which the handoff keeps (`measuredStandingScroll`, `react-tutorial-step.tsx`). I name it so that the human can judge it on the screenshot at 360.

## Unread material

- `.runs/task-cycles/samouczek/task-frozen.md`: read in part (the passages listed above). The plan was not opened, as the handoff says.
- `reports/review-whole-fix-report.md`: lines 10–89 read, findings N1 and N2 included; the rest not.
- Executor reports:
  - 18: whole
  - 30: the passage on step 5 (lines 75–78)
  - 33: its walk and observations (lines 24–44)
  - 17, 31 and 37: only the lines a search for the place, the zones, the campfire and step 5 found
- `reports/fix-a-report.md`: lines 43–49, 95–119, 180–191 and 275–299.

## Searches not found or unclear

- none

## Problems observed

- A game state made by `createCharacter(newGame(), …)` and saved by `savedGame` without `withSaveTime` was refused by `loadSavedGame` as `shape`. My composed state, once stamped with `withSaveTime` as `.claude/skills/loop2-play/compose-state.mjs` does, loaded. I did not run the plain state with the stamp, so that the stamp alone made the difference is a reading, not a verified cause. The skill's step 2 says „check a new state with `loadSavedGame`” but does not say the stamp is required; a reader who copies only the building part meets the refusal. Not a defect of this task; noted.
