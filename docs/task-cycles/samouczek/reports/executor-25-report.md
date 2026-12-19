Slice 25 - the steps of the first visit of Siedziba: status `done with concerns` (the walk left the row of warnings and the return of the steps after „Pokaż podpowiedzi od nowa” unchecked, named below).

## Commit and files

- `1930e45d` feat: the screen Siedziba marks the content of the tab „Drużyna”, the button of the tab „Skrzynka” and „Wybierz mapę →” on the card of the first character at the camp for the steps of the first visit.
- `src/browser/view/headquarters.tsx` (+19 -2), `src/browser/view/team-cards.tsx` (+20 -4), `tests/view/tutorial-headquarters.test.mjs` (new, 205 lines). Nothing outside the slice's *Change*.

## The fault the orchestrator asked about

After „Załóż” no step stood on Siedziba because the screen put no mark: the tracker (slices 21, 22) did give the step (`hints.standing()` was `{headquartersSteps, step 0}` in my test at once), and the layer draws a step only at a marked element. The registry, tracker and `game-view.ts` are not at fault; I changed none of them. Also the test's first harness version showed that the tracker waits for a first character at the camp (`firstPick`), so an empty team has no step by the tracker and not by the screen.

## Checks

- `npm test -- tests/view/tutorial-headquarters.test.mjs` before the code: exit 0 from the shell wrapper (it was a pipe to `tail`), but the three tests failed (`null` where the mark was expected: `Cannot read properties of null (reading 'classList')`, the same for `textContent`, and `expected "Drużyna", got null`). After the code: 3 pass, 0 fail.
- `npm test -- tests/view/headquarters-screen.test.mjs`: 66 pass, 0 fail.
- `python -B .the-way/elements/common/foundation_check.py`: two errors, only the two lines of `guidelines/styleguide-browser-view.md` (1498, 1524) that name D-517, as the handoff allows.
- Not run: the full gate (named by the method).
- None failed on the base, so no base measure was needed.

## What I made

- `headquarters.tsx`: `data-tutorial="headquartersTeam"` on the section of the tab „Drużyna” (`.headquarters-team`, hidden while the other tab stands); the mark `headquartersChestTab` on the second button of `.tabs`, put by a `useLayoutEffect` after each drawing, since the shared `ReactTabBar` and `ReactButton` take no attribute and the bar is a shared control outside my *Change*; `pickMark` passed to the card whose character is `firstPick(state)` (the same character the tracker's rule uses).
- `team-cards.tsx`: `TeamCard`/`CardFoot` take `pickMark` and put `headquartersPickMap` on „Wybierz mapę →” of that card only.
- Choice: the effect for the tab button, rejected: a new optional `mark` on `Tab` in the shared bar (cleaner, but a shared control and outside the *Change*). Cost if wrong: if React re-creates the button the effect puts the mark again on the next drawing, so a short window without the mark is possible; none seen.

## Test (tests/view/tutorial-headquarters.test.mjs)

Real entry of Siedziba, real store, tracker and layer on jsdom (as `tutorial-character.test.mjs`). Cases: the three marks on the right elements (breaks if a mark is on another element or missing); „Wybierz mapę →” marked on the first character at the camp, not on one in a loop (breaks on a mark on the card of a character that is away, or on every card); empty team has no step, then type the name, „Załóż”, and the steps 1 to 3 stand in order with „Samouczek · n z 3”, and „Rozumiem” counts the hint as shown. Lines `// decision: D-482` and `D-520` quote binding sentences; the foundation check accepts them. I did not run a test for the empty-team marks: with no character the section and the tab carry marks but the tracker gives no step (seen in the browser).

## Own-work check

Requirement most likely unmet: D-520 „the steps stand right after „Załóż” of the first character”, in the real page with the real registry. The check is the test above and the walk below; both show the step 1 at once after „Załóż”.

## The walk (walkthrough.md, ui_check.md)

Where: Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` at `https://127.0.0.1:55078` (stopped). Computer: 1280 × 720, no touch, a new account. Phone: 360 × 740 with touch (`.playwright/cli.phone.config.json`), taps, another new account. Both accounts made through the login card at `example.test`.

| Case | By what | Verdict |
|---|---|---|
| Empty team: no step, „Drużyna nie ma jeszcze postaci.”, open field with „Załóż” | browser, both layouts, reading the page | pass: no `.tutorial-step`; the marks of the team content and the chest tab stand, none of „Wybierz mapę →” |
| Right after „Załóż” the steps stand, 1 z 3 „Drużyna” → 2 z 3 „Skrzynka” → 3 z 3 „Pierwsza wyprawa” with „Pomiń”, „Dalej”, last „Rozumiem” | browser, both layouts | pass, texts as the data hold them |
| No frame over its element | rectangles from `getBoundingClientRect` | pass. 1280 × 720: step 1 frame 102–302 above the content 315–572; step 2 frame 311–489 under the tab 247–299; step 3 frame 542–720 under the button 490–530. 360 × 740: step 1 frame 100–308 above the content 321–660 (the page scrolled by 63); step 2 321–507 under the tab 261–309; step 3 379–565 above the button 577–625 |
| No frame over the menu bar | rectangles | pass: bar 0–56 (computer), 0–116 or scrolled to −63…53 (phone), each frame lies below it |
| Frame over the row of warnings | - | unchecked: no row of warnings stood in this walk (it needs a refused save); the frame never reached the top of the page |
| No scrolling to the side at 360 px with a step standing; no control under 48 px | measure of the skill, step 3 standing | pass: `scrollsToTheSide` false, `controlsSmallerThan48` empty; `contentWiderThanItsBox` holds the known 4 px of the tab bar and its parents and the camp picture, `outsideTheWindow` only the picture |
| Steps come back after „Pokaż podpowiedzi od nowa”, none after a reload once shown | - | unchecked: covered by earlier slices' walk (slice 24) for Postać; not repeated here |
| Side observation | - | step 1 on the computer layout covers the title and the tab bar (not its element), step 3's frame touches the window's bottom edge at 720 (the window's last pixel, so it lies inside) |

What I did not check: the row of warnings (above), „Pokaż podpowiedzi od nowa” on Siedziba, a character in a loop while the steps stand, Firefox and Edge (D-396).

### Difference from the mockup `siedziba.html`

I did not open the mockup file (see Unread material), so I name no difference against it; the differences the slice 24 report names for the shared frame (width 380 against 340, dimming 0.7, hole cut instead of a raised element, „Pomiń” as the side action) hold here as well, since the frame is the same control.

### Screenshots (public repo `github.com/mariusznazar/screenshots`, branch `loop2/samouczek`, commit `35e195f3f34ffebf722c64746154877f9a7f13aa`; I looked at steps 1 and 3 of each layout before the push; made-up accounts only)

- 1280 × 720, step 1: ![computer, step 1](https://github.com/mariusznazar/screenshots/blob/35e195f3f34ffebf722c64746154877f9a7f13aa/loop2/samouczek/slice25-desk-1.png?raw=true)
- 1280 × 720, step 2: ![computer, step 2](https://github.com/mariusznazar/screenshots/blob/35e195f3f34ffebf722c64746154877f9a7f13aa/loop2/samouczek/slice25-desk-2.png?raw=true)
- 1280 × 720, step 3: ![computer, step 3](https://github.com/mariusznazar/screenshots/blob/35e195f3f34ffebf722c64746154877f9a7f13aa/loop2/samouczek/slice25-desk-3.png?raw=true)
- 360 × 740 touch, step 1: ![phone, step 1](https://github.com/mariusznazar/screenshots/blob/35e195f3f34ffebf722c64746154877f9a7f13aa/loop2/samouczek/slice25-ph-1.png?raw=true)
- 360 × 740 touch, step 2: ![phone, step 2](https://github.com/mariusznazar/screenshots/blob/35e195f3f34ffebf722c64746154877f9a7f13aa/loop2/samouczek/slice25-ph-2.png?raw=true)
- 360 × 740 touch, step 3: ![phone, step 3](https://github.com/mariusznazar/screenshots/blob/35e195f3f34ffebf722c64746154877f9a7f13aa/loop2/samouczek/slice25-ph-3.png?raw=true)

I did not save the console of the walk (no `.runs/checks` file); no error showed in the page's reads.

## Other places that state what changed

Searched, over the files git lists outside `.the-way`, for `headquartersTeam|headquartersChestTab|headquartersPickMap`: the data (`hints.ts`), `tests/sim/hints.test.mjs`, `tests/view/tutorial-layer.test.mjs` and my files; nothing states the old. The header comment of `headquarters.tsx` I changed to name the marks. `guidelines/coding-browser-module.md` was not searched for a description of the boundary of Siedziba (it lists `createHeadquarters` boundary, which did not change). No code was taken over.

## Reach beyond the handoff

None.

## Unread material

- The mockup `siedziba.html` (private notes): not read, so no difference list against it (see above).
- `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, the foundation entries D-482 and D-520 and the rows 15 and 25 of the *Foundation entries*, `task-frozen.md:43`: I read neither whole; I used the cited sentences of D-482 and D-520 from the sibling test of slice 24 and the code's own comments. A reviewer should check the styleguide for the look of marks (none added) and the testing guidelines for the test's form.
- `loop2-play` SKILL.md I read in the ranges needed (1–330, 487–539, 597–613).

## Searches not found or unclear

None.

## Defects left uncorrected

None found in the walk. (Not a fix report.)

## Working copies

`.runs/executor-25/` (the scripts of the walk), `.runs/executor-25-local.log`, `.playwright-cli/` and the clone `.runs/screenshots/` stood in the worktree and were removed; the local start was stopped (`npm run local:stop`: one stopped).
