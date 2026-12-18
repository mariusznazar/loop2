done with concerns
# Slice 24 report — the second sentence of hint 4 (`discovery`)

## Status and commits

- Status: done with concerns. The change is made and its focused checks pass. The walk is done at 1280 × 720 px and at 360 px with touch. One observation about the hints' bring-back, outside this slice, is in **Concerns** below.
- Base commit: `ef2c69cd` (branch `task/ekran-wyprawy`).
- Commit: `b6501443` — `fix: :bug: the second sentence of the hint of a discovery names the table of revealed tiles, in the tab „Teren” and, where that tab is not, in „Plecak”, with the test that writes its words out`.
- Files changed:
  - `src/browser/sim/data/hints.ts` — 1 line changed (+1 −1), the text of hint `discovery`.
  - `tests/sim/hints.test.mjs` — 1 line changed (+1 −1), the expected words of hint `discovery`, changed first.
- Tree: clean after the commit.

## Changes and the requirement they meet

The second sentence of hint `discovery` now reads: „Co leży na odkrytych polach, pokazuje tabela odkrytych kafelków — w zakładce „Teren”, a gdy jej nie ma, w zakładce „Plecak”.” The first sentence, the place (`programColumn`), the moment (`discoveryBand`) and the identifier are unchanged. This is To do 21 and the answer to Q13, option a, as the handoff copies them. The requirement: the sentence is true on the phone layout (no tab „Teren”, the table is under „Plecak”) and on the computer layout (tab „Teren”).

## Checks run (command → exit code)

- `npm test -- tests/sim/hints.test.mjs`, changed test first, before the data change → **exit 1**. Failure as expected: `the words of hint discovery`, the actual value is the old sentence and the expected one is the new one. It fails at the assertion, not on a missing module.
- `npm test -- tests/sim/hints.test.mjs`, after the data change → **exit 0** (6 of 6 pass).
- `npm test -- tests/view/hints-program-panel.test.mjs` → **exit 0** (33 of 33 pass).
- `npx eslint src/browser/sim/data/hints.ts tests/sim/hints.test.mjs` → **exit 0**.
- `npx prettier --check src/browser/sim/data/hints.ts tests/sim/hints.test.mjs` → **exit 0** ("All matched files use Prettier code style!").
- `python -B .the-way/elements/common/foundation_check.py` → **exit 0** ("0 errors").
- No test failed after the change, so no measure on the base was needed.
- Not run: the full gate (`npm test` without a file) — held back by the handoff, as WAY-160 says.

## Own-work check (WAY-164)

- Requirement most likely unmet: the sentence is true on both layouts and the hint's words still match the data in the test.
- Check: the walk below, in the running game, at both page sizes, reading the text on the page and looking at screenshots; plus the two test runs above, which compare the words in the data with the expected ones.
- Result: the text on the page is the new sentence at 1280 × 720 and at 360 × 740; it stays inside its frame on both layouts (see the walk).

## Walk (`walkthrough.md`; the executor of a slice reads it, the Goal governs)

How I ran the game: `npm run local` from this worktree, the start at `https://127.0.0.1:50362` (the line `Local game:`). Browser: Playwright CLI 0.1.22, which the handoff's Chrome route allows (the Playwright MCP plugin failed to connect, `CONNECT_TIMEOUT`, so the CLI was the way). Account: a made-up one, `walk24@example.test`. Character: „Agent”, a fresh save made with `createCharacter` from the built simulation (a script in my working directory, removed), with one rule `Zawsze → Eksploruj`, sent by the save request the play skill gives (`200`). The run's discovery stops are real game stops of the built game.

Plan of cases:

| Case | By what | Verdict |
|---|---|---|
| 1. At 1280 × 720 a discovery stops the run and the band's hint shows the new second sentence in full, under the program's rule list | Chrome via Playwright CLI, page at 1280 × 720 (no touch); text read on the page and screenshot `slice24-desktop-first` | pass |
| 2. After „Pokaż podpowiedzi od nowa” (Konto menu), while a discovery stands, the hint comes back with the new sentence | Chrome CLI, 1280 × 720; the menu item tapped by click; text read on the page; screenshot `slice24-desktop-brought-back` (the Konto menu is open over the top right) | pass |
| 3. At 360 × 740 with touch, the same hint in the program column, full sentence inside its frame, tabs of the phone layout are Program / Kronika / Plecak (no „Teren”) | Chromium phone config `.playwright/cli.phone.config.json` (width 360, height 740, touch 1, phone true); text read on the page; screenshot `slice24-phone-discovery` | pass |
| 4. At 360 × 740, after ✕ closes the hint, „Pokaż podpowiedzi od nowa” in Konto (tapped) brings it back | tap by `page.getByRole(...).tap()` in `run-code`; text read on the page | pass |
| 5. Phone measurement of the run screen (`phone-measure.js`) | the skill's function, run on the open page | no text crosses its frame in the hint; see the list below |
| 6. Side observation: the bring-back during a discovery that is still standing, and the next discovery | Chrome CLI, 1280 × 720 | see Concerns |

Phone measurement (case 5), result `page 360 × 740`: `scrollsToTheSide` false; `outsideTheWindow`: `img` spans 156..412 (the scene's picture, not in the hint); `contentWiderThanItsBox`: `main.app-main`, `div.game-view`, `section.screen`, `div.run-screen-areas` 347 > 344 (3 px), `div.scene-sheet` 256 > 64 (the scene), `div.tab-bar` 346 > 342 (4 px, the focus room the skill names as no fault), `button.button "Zwiń grupę"` content 43 > box 38; `controlsSmallerThan48`: `button.button "Zwiń grupę"` 40 × 40. None of these lies in the discovery hint's text (its text is inside its frame, measured at 36..268 px horizontally and 433..580 px vertically). I did not measure these items on the base, so I cannot say whether they predate this change. The change alters only one sentence's words; it alters no size of a frame or control, which the layout does not depend on. They are outside this slice's *Change*.

What I did not check, and why:
- The browser console. I closed the session and reloaded twice without saving the console and the chronicle first, which the play skill (section "End the check" and "Read the console") asks for. So the game's own lines (`uncaught`, `saved-game-load`) were not read. The page header's "Coś w grze się zepsuło" was not searched for in the page text either. This is a gap in my walk, not a verdict.
- Mail, the tunnel, and late states beyond a discovery: as the skill's "What this start cannot check" says.
- The state of hint 4 at the cold (`chill`) and the campfire: not part of the Goal.

Errors outside the task's scope observed: the phone measurement items above (`Zwiń grupę` 40 × 40, the scene image beyond the window). Not corrected; not verified on the base.

## Concerns

1. (Observation, outside this slice; browser-view hint tracker.) The bring-back during a discovery that is still standing leads to no hint at the next discovery, when the hint was still standing at the time of the bring-back. Evidence from the walk at 1280 × 720:
   - Discovery 1 at minute 20: the band's hint stood. I pressed Konto → „Pokaż podpowiedzi od nowa” while discovery 1 still stood (did not close the hint with ✕), then resumed.
   - Discovery 2 at minute 84: the page text had no hint sentence (`Co leży na odkrytych` absent), although the run stopped there with „Wznów”.
   - When I pressed „Pokaż podpowiedzi od nowa” during discovery 2, which still stood, the hint came back at once (`hint=true`).
   - My reading of `src/browser/view/hint-tracker.ts` (a reading, not verified by a test): the restore clears `shown` but not `stood`; when discovery 1's moment ended on resume, `over()` moved the hint to `due`, and `count()` marked it shown again, so discovery 2 found it shown. D-482 says a brought-back hint "returns at the next occurrence of its moment"; whether a moment that was standing when brought back counts as "next" is for the decision's owner to say. The Goal's own order (close with ✕, bring back, then the next discovery) was not run for the second discovery; I ran the bring-back order that exposed this.
   - Recommended answer: record it as a defect beside this slice for the request's findings (not corrected here), and let the decision's owner rule whether a bring-back during a standing moment should make the hint stand again.
   - Cost if left: a player who brings the hints back in the middle of a discovery does not see the discovery hint at the next discovery. It is one hint, and the next discovery is the only one it affects.

2. The walk's order: the Goal says "hint at the band of a discovery, after „Pokaż podpowiedzi od nowa”". I ran the first case with the hints as they stood (first showing), then the bring-back. On the phone, the saved state already held the bring-back, so the hint was standing when I first looked; I then closed it with ✕ and brought it back by tap, and it returned (case 4). So the Goal's order is covered on the phone; on the desktop it is covered by case 2 and by the second discovery's return.

## Other places that state what changed

- Searched the repository, excluding `.the-way`, with `git ls-files -z -- ':!.the-way' | xargs -0 rg -n -U` for the sentence, its fragments „Co leży na odkrytych” and „pokazuje zakładka”, and for „Teren” in every file.
- Found, and changed: `src/browser/sim/data/hints.ts:71` (the sentence) and `tests/sim/hints.test.mjs:18` (its expected words). Both in *Change*.
- Found, not changed (they state other things, not this sentence): `foundations/decisions.md` (D-482, which says the rule to correct and quotes no sentence), `.agents/skills/loop2-play/SKILL.md:145` (a how-to: „the row is in the table under the tab „Teren””), `README.md:92`, `guidelines/styleguide-browser-view.md` (the tabs of the screen of a map run), `foundations/glossary.md:377`, `src/browser/view/tabs-area.tsx`, `src/browser/view/chronicle.ts`, `src/browser/view/map-lines.ts`, `src/browser/run-screen.css`, `src/browser/kitchen-sink/run-control-samples.tsx:220`. These describe the tab „Teren” on the computer layout, which stays true; none quotes the hint's sentence.
- Repeated code taken over: none (a two-line data change).

## Unread material

- `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/testing.md` (read whole, in this run; the testing guideline came back as a persisted overflow and was then read whole with `Read`), `src/browser/AGENTS.md` (whole).
- `.claude/skills/loop2-play/SKILL.md`: read the sections "Start the game", "Operate the game with Playwright CLI", "Check the phone layout", "Compose a game state", "Show a screenshot to the human" and "End the check"/"What this start cannot check". Not read: "Read the console" (only its opening lines), "Save the console and the chronicle", "Read motion from a stream of frames", "Where the CLI fails: Playwright MCP". The second of these is the one I skipped in the walk (see the walk's gap above).
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md` — read whole.
- Foundation `foundations/decisions.md:14810-14927` (D-482) — read whole. The handoff's Read line gives `14788-14891` and its foundation section gives `14810-14927`; I read the wider one, which covers both.
- Frozen-task passages (To do 21, Q13): the handoff copies them word for word; I did not open `frozen-task.md`.
- `.the-way/task-cycle/change/` other files, and the cycle's other reports or handoffs: not read.

## Searches not found or unclear

- None of the sentence's other places was found in the code, so the search found nothing else to change. (This is a search that succeeded; it is listed under *Other places*.)
- The question why the second discovery showed no hint: I read the tracker's code in part (`hint-tracker.ts`, `standing`, `follow`, `over`, `count`) and did not confirm the cause by a test. It is a reading, marked as such in Concerns.
- The phone measurement items (`Zwiń grupę` 40 × 40, the scene image beyond the window): unclear whether they predate this change; not measured on the base.
- The console: not read (see the walk's gap).

## Working copies

- `.runs/slice-24/` (created by me; held the local-start log, the screenshot clone `.runs/slice-24/screenshots`, the composed state JSON and the scripts that build and send it, the snapshot files, and the state scripts). **Removed**: the whole directory, by its full path `.runs\slice-24`.
- `.playwright-cli/` in the worktree root (the CLI's screenshots, snapshots, console logs, the state and the measure script). **Removed**, with its directory: `.playwright-cli`.
- `.runs/local-start/23776-50362-5babeba9fe6ac026/` (the start's database). **Removed** after `npm run local:stop` ended the start ("Local starts stopped: 1").
- Not removed: `dist/` (the build output of `npm run build`, ignored by git; it is the product's build, and the tests import from it).
- Published (not a working copy): three screenshots in the public repository `github.com/mariusznazar/screenshots`, branch `loop2/ekran-wyprawy`, commit `2f83e09bb8368e7ecdb088899cfb26d5226e4f49`. Links for the request:
  - `![The discovery hint at 1280 × 720 with the new sentence](https://github.com/mariusznazar/screenshots/blob/2f83e09bb8368e7ecdb088899cfb26d5226e4f49/loop2/ekran-wyprawy/slice24-desktop-first.png?raw=true)`
  - `![The discovery hint at 1280 × 720 after the hints were brought back](https://github.com/mariusznazar/screenshots/blob/2f83e09bb8368e7ecdb088899cfb26d5226e4f49/loop2/ekran-wyprawy/slice24-desktop-brought-back.png?raw=true)`
  - `![The discovery hint at 360 × 740 with touch, in the phone layout](https://github.com/mariusznazar/screenshots/blob/2f83e09bb8368e7ecdb088899cfb26d5226e4f49/loop2/ekran-wyprawy/slice24-phone-discovery.png?raw=true)`
  - The screenshots show only the made-up account `walk24@example.test`.
