PASS 27b921ab082f8b4a2e40ca3d1bc264a6bce8b2f6

# Review of correction 1 — task wyglad-wspolny

Range `76ce27af100eebb0e210ebb4637bbcdf422cbf76..27b921ab` (three commits: `9f59856b`, `db663fdb`, `27b921ab`), branch `task/wyglad-wspolny`. `git rev-parse HEAD` = `27b921ab082f8b4a2e40ca3d1bc264a6bce8b2f6`, the head given. `.the-way` at `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72`, the commit the gitlink records. Read: `.the-way/task-cycle/review/SKILL.md` and `fix.md` whole, the remarks, the correction report, finding B of `reports/executor-17-report.md`, the full diff and log of the range.

## Remarks, made or not

| Remark | Verdict | Evidence |
|---|---|---|
| 2(b) — the container of a screen keeps the programmatic focus and draws no ring when the focus did not come from the keyboard; the ring of a control the keyboard reached is unchanged | **made** | `src/browser/view/screen-registry.ts:126-130` (`focusContainer`), used by `focusShown` (`:212-215`) and `focusIfLost` (`:223-231`), the only two places the registry moves the focus to a container. My walk in Chromium (Playwright CLI 0.1.22, 1280 × 720): after a reload at `#/mapy` the body holds the focus; after `location.hash = "#/postac/1"` the active element is `DIV.character-screen-host`, `:focus-visible` false, `outline-style: none`; the same at `#/mapy` (`DIV.maps-screen-host`); Tab then gives the input „Szukaj mapy albo zasobu” `:focus-visible` true, `outline: solid 2px`. Probe: `reports/correction-1-review-probe-setup.js`, `reports/correction-1-review-probe-focus.js`. The one `:focus-visible` rule and its prelude are unchanged. |
| 2(b) — a sentence in the style guide at the rule on focus | **made** | `guidelines/styleguide-browser-view.md:166-167` (Good, Bad), `:178-184` (rule Visible focus), `:1121-1125` (rule Focus does not fall to the page). |
| 2(b) — a test that checks no ring of the container after an entry by address | **made, in the form D-88 allows** | `tests/view/screen-focus.test.mjs` (2 cases) asserts the options `{ preventScroll: true, focusVisible: false }` of the container's focus after an address change from the body, and `focusVisible: true` from a control that shows its ring. jsdom cannot show a ring; the file's header says so, which is what D-88 requires (a jsdom test never presented as proof of real focus). The author's report gives the test failing with the option removed; the logic it holds would break if `focusContainer` dropped the option. |
| 2(d) — the „✕” without frame and side padding at least as wide as high, 40 × 40 px on a computer, 48 × 48 px on a phone | **made** | `src/browser/styles.css:984-989` (`min-width: var(--control-height)`, 40 px in `tokens.css:81`) and `:1223-1226` in `@media (width < 1280px)` (`min-width: var(--touch-target-min)`, 48 px in `tokens.css:143`). The phone repeat is needed: `.button.close` outranks the phone `.button` rule. Only two places draw the variant (`react-hint.tsx:381`, `end-window.tsx:122`); the other „✕” (`rule-window.tsx:143`, `rule-list.tsx:595`) are of the variant `square`, already 32 × 32 and out of the remark's 12 px fault. No other rule narrows `.button.close` (`run-screen.css:469-472` and `styles.css:1626-1629` set no smaller width). Measured in my walk: both hints' „✕” on the screen of a map run 40 × 40 at 1280 px. |
| 2(d) — a sentence in the style guide at the button of a sign | **made** | `guidelines/styleguide-browser-view.md:1006-1011` (rule Main button, secondary action and tab), and the three other descriptions of the „✕” (`:531-533`, `:2075-2076`, `:2797-2798`) brought to the same words. |
| 2(d) — a case on the page of all states | **made (existing case)** | `src/browser/kitchen-sink/control-samples.tsx:632-633` stood at the base (`git show 76ce27af`), draws the shared button with the variant `close`, and the page links `/styles.css` (`kitchen-sink/index.html:9`), so the case now shows the new size; `kitchen-sink.css` sets no width on it. The size itself is held by `tests/view/shared-controls.test.mjs` (the `close` row of `VARIANT_CASES` and the new case of width in both layouts), which reads the stylesheet's cascade, not values it computes itself. |

Invariant `browser-view-focus-outline`: holds — no `outline` declared in the range; `tests/invariants/test_browser_view_focus_outline.py` exit 0. D-47: holds, by my reading — the container (`tabindex=-1`) is no control by D-47's first sentence (the keyboard does not reach it), `focusVisible` sets no `outline` property, and the ring of every control is still drawn by the one rule (see Minor 4 for the line of D-47 that a later reader may set against it). D-88, D-396, D-44: still true of the code. Foundation entries and guideline rules compared: D-47, D-88, D-396, the invariant above and `browser-view-token-values`; the style-guide rules Visible focus, Focus does not fall to the page, Main button, secondary action and tab, Hints of the tutorial, The end-of-run window. None is left untrue.

## Findings

### Critical

None.

### Important

None.

### Minor

1. **The keyboard branch of `focusContainer` does not fire on the game's keyboard paths to a screen** — `src/browser/view/screen-registry.ts:127-128`, called from `maps-entry.ts:113-120` after `port.show(...)`. The sign of the keyboard is read from `document.activeElement` after `show()` has already disposed the screen whose control held the focus (the maps entry lives `while-shown`), so the active element is the body and `fromKeyboard` is false. Evidence (my probe, `reports/correction-1-review-probe-focus.js`): „Wejdź: Ala, mapa Skraj lasu” reached by Tab (`:focus-visible` true, `solid 2px`), Enter → active element `SECTION.screen.run-screen`, `:focus-visible` false, `outline-style: none`. Why it matters little: the remarks and the settlement ask for no ring when the focus did not come from the keyboard, and say nothing that requires a ring when it did; the keyboard player keeps the focus on the screen, and the next Tab shows the control's ring. But the sentence of the style guide at `guidelines/styleguide-browser-view.md:1121-1123` („chyba że element, który trzymał fokus dotąd, pokazuje własną obwódkę …, czyli klawiatura przeniosła fokus”) and the comment at `screen-registry.ts:117-125` present this as the keyboard's case, while on these paths it does not happen. The author's own walk says no such path was found; this is one. A fix, if wanted: read the sign before `show()` (for example in the port's callers), or state in the guide that the ring follows the keyboard only where the control stays in the page.
2. **`focusVisible: true` is not "the browser's own rule left as it is"** — `src/browser/view/screen-registry.ts:120-122` and `:129`, `guidelines/styleguide-browser-view.md:1123` („wtedy zostaje reguła przeglądarki”), test name `tests/view/screen-focus.test.mjs:136` („leaves the ring to the browser”). The HTML standard's `focusVisible: true` asks the browser to show the indication; leaving the browser's heuristic would be omitting the option. In Chromium the result is the same where the previous element matched `:focus-visible`, so no user sees a difference; the words describe a different mechanism from the code.
3. **The Good line reads as if a reload alone gave the container the focus** — `guidelines/styleguide-browser-view.md:166`: „po otwarciu ekranu przez adres, po przeładowaniu, kontener ekranu ma fokus”. After a reload the body holds the focus (my probe: `afterReload` → `BODY`; the author's phone probe says the same); the container takes it at the address change that follows. A reader writing a check from this line could expect the container focused right after the reload.
4. **Out of scope.** D-47's Verification lists as violating "an outline set or turned off from TypeScript" (`foundations/decisions.md:5251`); `focusVisible: false` from TypeScript decides that the one rule does not draw on the container. I judge D-47 holds (the container is no control by its first sentence, and no `outline` is set), and the style guide now states the case (`:178-184`), but the decision itself does not name a programmatic focus of a non-control, so a later reviewer may read the line against `focusContainer`. A clarification of D-47 goes through `the-way-record-decision` and lies beyond the remarks.

## Declined to judge

- The keyboard-moved focus to a container elsewhere (`accounts-screen.tsx:284`, `:372`, `:384` and the screens' own `focus()` methods) — not in the range, named by the author as left; outside "a screen opened by its address".
- Prettier on `guidelines/styleguide-browser-view.md` reports issues, but the file is outside the repository's Prettier scope (`tests/quality/test_quality_invariants.py:18-26` names no `guidelines/`) and the base was already not Prettier-clean (74 lines of diff at `76ce27af`); not a finding of this range.
- The collapser's phone rule in `px` (`styles.css` after `:1229`), named by the author — not in the range.

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/screen-focus.test.mjs` | 0 (2 pass) |
| `npm test -- tests/view/shared-controls.test.mjs` | 0 (130 pass) |
| `npm test -- tests/view/screen-registry.test.mjs` | 0 (15 pass) |
| `npm test -- tests/view/hint-frame.test.mjs` | 0 (14 pass) |
| `npm test -- tests/view/end-window.test.mjs` | 0 (16 pass) |
| `npm test -- tests/view/end-window-game.test.mjs` | 0 (27 pass) |
| `npm test -- tests/invariants/test_browser_view_focus_outline.py` | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/invariants/test_application_build_kitchen_sink.py` | 0 (3 tests) |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 (2 tests) |
| `node node_modules/prettier/bin/prettier.cjs --check --no-config --no-editorconfig --ignore-path .gitignore` on the five changed code files (the repository's flags) | 0 |
| `npx eslint` on the four changed TypeScript and JavaScript files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (`0 errors`) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (`0 error, 0 warn, 116 info`) |
| The build of `npm test` runs `tsc` (`scripts/build.mjs`), so the option `focusVisible` type-checks | 0 (within the first run above) |

Manual check: `npm run local` (https://127.0.0.1:60611), Playwright CLI 0.1.22, Chromium headless at 1280 × 720; account and character made through the card (`reports/correction-1-review-probe-setup.js`), then `reports/correction-1-review-probe-focus.js`. Result, word for word from the probe: `afterReload` BODY; `afterHashToCharacter` `DIV.character-screen-host`, fv false, `none`; `afterHashToMaps` `DIV.maps-screen-host`, fv false, `none`; `afterTab` INPUT „Szukaj mapy albo zasobu”, fv true, `solid 2px`; `onEnterButtonByKeyboard` BUTTON „Wejdź”, fv true, `solid 2px`; `afterEnterByKeyboard` `SECTION.screen.run-screen`, fv false, `none`. Visible `button.close` at 1280 px: two „Zamknij podpowiedź”, 40 × 40.

Not run: the full gate (`npm test` with no file), by the handoff; CI on the request is the gate. Not checked: the phone layout in the browser (the author's walk and the test of both layouts cover the 48 × 48; I did not repeat it), Firefox and Edge, the page of all states in the browser, screen readers. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-47 (`:5242-5255`) and D-88 (`:1143-1156`), whole — to judge the invariant's decision and whether a jsdom test of focus is acceptable as the remark's test.
- `foundations/invariants.md` `browser-view-focus-outline` (`:488-496`), whole — named by the handoff.
- `src/browser/view/game-view.ts:299-312`, `maps-entry.ts:105-122`, `run-entry.ts:88-94`, the `lives:` of every `*-entry.ts` — the callers of `focusShown`/`focusIfLost`, to find a keyboard path (Minor 1).
- `src/browser/run-screen.css:465-472`, `src/browser/styles.css:1195-1235` and `:1615-1630`, `src/browser/kitchen-sink/kitchen-sink.css` (by `grep button`), `tokens.css:81`, `:143` — rules that could override the „✕” width.
- `tests/quality/test_quality_invariants.py:18-28` — the Prettier scope.
- `.claude/skills/loop2-play/SKILL.md` lines 1-100 and 590-616 — to run and end the game for the walk, as `AGENTS.md` requires.

## Working copies

- `.runs/correction-1-review/` held the test logs, a copy of the base and head style guide for Prettier, and the two probes; the probes were copied to `reports/` as `correction-1-review-probe-setup.js` and `correction-1-review-probe-focus.js`; the directory is removed.
- `.playwright-cli/` (the CLI's own working files) removed; the browser closed (`playwright-cli close`, exit 0) and the local start stopped (`npm run local:stop`, "Local starts stopped: 1"). The database of the start under `.runs/local-start/` stays, as the play skill says, until the next start. No screenshot was taken.

## Unread material

- `guidelines/styleguide-browser-view.md`: read in the hunks of the range and their surrounding rules (`:160-190`, `:525-535`, `:1000-1015`, `:1115-1130`, `:2070-2080`, `:2790-2800`), not whole; the handoff names it as context of the change, not as a file to read whole.
- `.claude/skills/loop2-play/SKILL.md`: lines 101-589 not read (phone layout, console, composed state, screenshots); not needed for the computer-layout walk made.
- `reports/executor-17-report.md`: only the section "Faults outside the files of Change" and row 21 of its table.

## Searches not found or unclear

- Unclear: the claim of the style guide (`:182-183`) and of the comment (`screen-registry.ts:123-124`) that the browser counts a focus a script moves "after a click" as visible. The walk shows it after a reload (the author's before/after probe); after a mouse click Chromium's heuristic usually does not show it. Not probed; it is a reason in the text, not a behaviour of the code.
- Not found: a keyboard path in the game on which `fromKeyboard` comes out true; the one I tried („Wejdź” by Enter) gives false (Minor 1). The `true` branch is held only by the jsdom case.
