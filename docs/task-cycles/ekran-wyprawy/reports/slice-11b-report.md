done with concerns

# Slice 11b report — the look of the plaques and the bar of the running rule

Resumed after the orchestrator's answer: `src/browser/view/rule-list.tsx` and `tests/view/rule-plaques.test.mjs` joined this slice's *Change* (orchestrator's decision, not the human's approval).

## What was made

Base `19efbb99`. Commits on `task/ekran-wyprawy`, tests before code each time:

- `250c5efa` test — `tests/view/rule-plaques-look.test.mjs`: the bar of a running row (new file)
- `c1c9a891` feat — `src/browser/program-panel.css`: the bar of the running row in `running`; the plaques as pills at the right of the row over the minutes and the count
- `8e6b5d80` test — `tests/view/rule-plaques.test.mjs` (+22): each plaque carries the class of its word; `tests/view/rule-plaques-look.test.mjs` (colour cases, helper `declared`)
- `cf15593a` feat — `src/browser/view/rule-list.tsx` (the plaque gets `rule-plaque-now` / `rule-plaque-next`, +4 −1), `src/browser/program-panel.css` (`.rule-plaque-now` in `running`, `.rule-plaque-next` in `positive`; the frame as longhands `border-width/style/color: currentColor` so the frame follows the word)

Tree clean after the commits. Total over the base: 5 files.

## Checks (command, exit code)

Failing runs first:
- `npm test -- tests/view/rule-plaques-look.test.mjs` before css: exit 1 (3 of 4 failing: `expected "var(--running)", got "var(--positive)"` / `--warning` / `--condition-unmet`).
- `npm test -- tests/view/rule-plaques.test.mjs` before the markup: exit 1 (`expected [["teraz",true,false],["potem",false,true]], got [["teraz",false,false],["potem",false,false]]`).
- `npm test -- tests/view/rule-plaques-look.test.mjs` before the colour rules: exit 1 (2 failing: `expected "var(--running)", got null`, and the same for `--positive`).

Passing, after the commits (the slice's checks and the neighbours):
- `npm test -- tests/view/rule-plaques-look.test.mjs`: exit 0 (6 pass)
- `npm test -- tests/view/rule-signs.test.mjs`: exit 0 (6 pass)
- `npm test -- tests/view/rule-plaques.test.mjs`: exit 0 (7 pass)
- `npm test -- tests/view/rule-editor.test.mjs` (renders `rule-list.tsx`): exit 0 (92 pass)
- `npm test -- tests/invariants/test_browser_view_token_values.py`: exit 0 (4 OK)
- `npm test -- tests/quality/test_function_and_file_size.py` (I touched `rule-list.tsx`, 960 lines): exit 0
- `npx eslint tests/view/rule-plaques-look.test.mjs tests/view/rule-plaques.test.mjs src/browser/view/rule-list.tsx`: exit 0
- `npx prettier --check src/browser/program-panel.css src/browser/view/rule-list.tsx tests/view/rule-plaques-look.test.mjs tests/view/rule-plaques.test.mjs`: exit 0
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors" (the `decision:` lines of the new tests quote D-308, D-334, D-335)

No test failed after my change on any file I ran, so no base measure was needed. The full gate was not run (held back).

## Own-work check (WAY-164)

Requirement most likely unmet: word and frame of „teraz” in `running`, of „potem” in `positive`, and the bar of the running row in `running` whatever its condition, the bar of a group's header unchanged (To do 6, D-308, D-334, D-335). Checks: the colour test through the real stylesheet (see above) and the walk, which measured the computed styles of the running product. Both agreed.

## Walk (`walkthrough.md`, `ui_check.md`; Chrome via Playwright CLI at `https://127.0.0.1:58875` on Windows 11, `npm run local`)

What the change alters: in the program of a map run, the rows named by „Teraz” and „Potem” carry a pill „teraz” (blue) or „potem” (green) at the right over the minutes and the count; the bar of the row whose action runs while another rule wins is blue. Shared code touched: `.rule-meta` (also the data of rows of Programy and of the editor outside a run) and the rows' bars.

I built the state with the skill's `compose-state.mjs` pattern (a character Ala, program group „Group 1” with rules 7 „Eksploruj” and 8 „Wędruj”, both „Zawsze”, sent to „Las”), and made the 1.2 over 1.1 case by moving rule 8 up with „↑” while rule 7's action ran.

| Case | By what | Verdict |
|---|---|---|
| 1280 × 720, no touch: row of the rule „Teraz” names carries the pill „teraz” in `running` (word and frame), the row „Potem” names the pill „potem” in `positive`; no other row | browser; `getComputedStyle` of the rows: „teraz” colour `rgb(0, 166, 244)`, border `rgb(0, 166, 244) 1px`; „potem” `rgb(0, 188, 125)`, `1px`; radius 999px, 11px, weight 500, padding `1px 7px`; screenshot | passed |
| the pills stand at the right of the row over the minutes and the count | same: pill box 43 × 19 px at the right end of the meta block of 42 px height; screenshot | passed |
| the running row while another rule wins: bar in `running` whatever its condition | browser: row 7 classes `rule-list-row running bar-go`, `border-left-color` `rgb(0, 166, 244)`; row 8 `winning bar-go` bar `rgb(0, 188, 125)`; screenshot | passed |
| the header of the group keeps its summary bar | browser at 360 px (screenshot): header bar green, as the rules' summary | passed |
| 360 px, touch: the same pills and bars | browser with `cli.phone.config.json` (360 × 740, touch 1, phone layout true), after a tap on „Wznów”; screenshot | passed |
| 360 px: nothing scrolls to the side, no text of a rule row crosses its frame, controls at least 48 px | `phone-measure.js`: `scrollsToTheSide` false; `contentWiderThanItsBox` lists the known `div.world-area` 330 > 318, plus `div.now-frame`, `div.scene`, `div.scene-sheet`, `span.now-text` 49 > 45, `div.tab-bar`, `button "Zwiń grupę"`; `outsideTheWindow` one `img` (the scene's picture); `controlsSmallerThan48` only the collapser 40 × 40 | passed for the rows I changed; the other entries stand outside my change (see below) |
| folded group: no pill at all; the pills return with the unfolded group (settlement rows 11, 12) | browser at 360 px: tap „Zwiń grupę” → 0 visible plaques; „Rozwiń grupę” → `["teraz","potem"]` | passed |
| settlement row 17 (the bar of „Teraz” grows smoothly, jumps under reduced motion) | not in this slice's *Change* and not seen | not checked: another slice's |
| one row carrying both pills side by side at the right | the markup in the first, one-rule program was seen in the page's snapshot (both pills in one `.rule-plaques` span) but not as a screenshot | not checked as drawn; the gap `--space-xs` between two pills is unseen |
| after a death, a completion, a wait, a fight: no pill | Slice 11a's tests (`rule-plaques.test.mjs`) cover them; not walked | not checked in the browser |
| side observation | with the program's hint frames open at 360 px, the frames lie over the rule rows in the page (I closed them to see the rows); nothing of this slice | recorded, outside this slice's scope |

What I did not check: the two-pills-in-one-row look, death/completion/wait/fight in the browser, row 17, Firefox/Edge, a real phone.

Errors found: none in this slice's requirements. Outside the task's scope: the scene's `div.scene-sheet "" content 256 > box 64` (a 256 px-wide sheet inside a 64 px box) stands on `contentWiderThanItsBox` at 360 px; the skill names other entries as expected but not this one; I did not diagnose it (a sprite sheet of the mage, a guess).

Console: one `401` on `/api/account`, before sign-in; none after.

Screenshots (public repo `github.com/mariusznazar/screenshots`, branch `loop2/ekran-wyprawy`, commit `92c9126178e195ff522babbc8888e925f07b42e6`, made-up account `agent@example.test` not visible in them):

![the plaques „teraz” and „potem” on two rows, 1280 px](https://github.com/mariusznazar/screenshots/blob/92c9126178e195ff522babbc8888e925f07b42e6/loop2/ekran-wyprawy/plaques-1280.png?raw=true)
![the program at 360 px with touch, the plaques and the blue bar](https://github.com/mariusznazar/screenshots/blob/92c9126178e195ff522babbc8888e925f07b42e6/loop2/ekran-wyprawy/plaques-360.png?raw=true)
![the blue bar of the running row while another rule wins, 1280 px](https://github.com/mariusznazar/screenshots/blob/92c9126178e195ff522babbc8888e925f07b42e6/loop2/ekran-wyprawy/running-bar-1280.png?raw=true)

## Choices (with the way rejected and cost if wrong)

- The class of the plaque names the role, not the word: `rule-plaque-now` / `rule-plaque-next`. Rejected: `data-plaque`. Cost if wrong: one rename.
- Colour by two single-class rules; the frame is `currentColor` in longhands, because jsdom drops a shorthand holding `var()`, so the test could not otherwise read the frame; behaviour in the browser is the same as the shorthand.
- Placement: `.rule-meta:has(> .rule-plaques)` as an `inline-grid` of two columns, the plaques across both, at the right. Verified in the browser at both sizes. Rejected: a wrapping flex row (its intrinsic width would not wrap). Cost if wrong: Firefox/Edge unseen; `:has` is supported by current ones.
- No test of the pill's token names (a constant's name is a decision, not behaviour, make-change §2).
- `decision:` lines of the colour test quote D-334 and D-335 sentences; of the bar test, D-308 from „A rule whose condition holds” to „whatever its condition”.

## Other places that state what changed

Searched, from the root over tracked files outside `.the-way` (`git ls-files -z | xargs -0 rg`): `rule-plaque` — `src/browser/program-panel.css`, `src/browser/tokens.css` (the three tokens, unchanged), `src/browser/view/rule-list.tsx`, `tests/view/rule-plaques.test.mjs`, `tests/view/rule-plaques-look.test.mjs`; the phrase `plaque\s+„teraz”` — the same files plus `foundations/decisions.md` (D-334, D-335 say what holds: the word and frame in `running` / `positive`, which now stand so). The styleguide's rule "The screen of a map run" and "Program editor" do not name the plaques of a row; the styleguide's states section names „plakietka teraz i potem” only as not the explain button. Found nothing stating a count, a name or a list that the change made old. Changed outside my *Change*: nothing.

## Reach beyond the dispatch

`.claude/skills/loop2-play/SKILL.md` lines 1–290, 404–473, 489–623 (running the game, phone layout, composing a state, screenshot, ending the check); `.claude/skills/loop2-play/compose-state.mjs` (pattern for the composed state); `tests/view/body-row-cells.test.mjs:135-165` (how a declared colour is read from the real stylesheet); `tests/sim/understanding-fixture.mjs` (the fixture the composed state follows); `.the-way/elements/decisions/template.md:288-300` (the form of `decision:`). Why: the handoff asked for those sections and the form of the line.

## Unread material

- `guidelines/styleguide-browser-view.md`: now read whole in the two passes (the second after the orchestrator's message covered 1037–1186, 1241–1367, 1469–1605). Lines 320–520 were read, 520–648, 648–1036 too. None left unread.
- D-334, D-335 read whole (`foundations/decisions.md:12321-12447`); D-308 only 11343–11350 and the grep of its bar passages (not whole).
- `src/browser/program-panel.css` as a whole: read 280–410 and the insertion points, not the whole file.
- `src/browser/view/rule-list.tsx` read whole.
- Mock-up `przejscie.html`: lines 105–120 and 232–236.

## Searches not found or unclear

- A hook in the markup to tell „teraz” from „potem”: absent in Slice 11a's markup; resolved by the orchestrator's answer.
- The two-pills-in-one-row look: no program was walked with both on one row.
- Whether the scene's `div.scene-sheet 256 > 64` on the phone-measure list is expected: not named by the skill, not diagnosed.

## Working copies

All stood under `` and were removed before returning: `.runs/slice-11b/` (compose script, quote file), `.playwright-cli/` (screenshots, probe and measure scripts, state), `.runs/screenshots/` (the clone of the screenshots repository; the pushed commit stays there as the public place), `.runs/local-11b.log`. The local game and the Playwright session were closed (`npm run local:stop`: one start stopped). Left: nothing.
