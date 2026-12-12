done with concerns

# Executor report — slice 6 of `siedziba-i-postac`: two new kinds of the shared button, and the sizes of the slot tile and the dashed button

Worktree: `the task's worktree`, branch `task/siedziba-i-postac`. Base: `4d2208c49d80af6e5e9d572a4500aa7ceb115d24`. `.the-way` at `c81d2fa3fe762e2ae70ba583d6997a361b1c0e72` (checked with `git -C .the-way rev-parse HEAD`).

## Status and commits

- Status: `done with concerns`. The concerns are at the end of this report (the two new kinds stand on no screen until slices 10, 12 and 13; the kitchen-sink page was not walked in a browser; a defect of the touch layout that my change exposed was corrected).
- Commits (in order):
  - `cd52473f` test: quote the new wording of D-44 and add the failing cases first (`tests/view/shared-controls.test.mjs`, 366 insertions, 6 deletions).
  - `f5e8375d` feat: the item tile, the explanation button, the variant `tall` of the dashed button, the variant `slot` of the tile of a slot (`src/browser/kitchen-sink/control-samples.tsx` 89+/2−, `src/browser/styles.css` 122+/7−, `src/browser/tokens.css` 12+/0−, `src/browser/view/controls/react-button.tsx` 119+/12−).
- Tree clean at return; nothing under `.runs/` committed.

## Changes made (the *Change* of the slice)

- `src/browser/view/controls/react-button.tsx`: kinds `item-tile` (props `icon`, `title`, `label`, `count?`, `expanded?`) and `explain` (props `text`, `danger?`, `expanded?`); variants `slot` (for kind `tile`) and `tall` (for kind `dashed`); `IconMask` extracted from the tile's face and reused; the closed-tile wording in the doc comment is „+ nowa postać”.
- `src/browser/styles.css`: the rules of the item tile (56 px square on `highlight`, frame `control-border`, 2 px `accent` frame while `aria-expanded="true"`, count 11 px in `text-strong` at the lower right corner, phone width 100 %); the explanation button (pill, padding 2 px / 10 px, small text, `highlight`, `danger` text, `text-disabled` when disabled, 32 px computer and 48 px phone); the slot variant (64 px, icon 34 px, pale name 12 px); the tile's standing `highlight`; the dashed `tall` variant (150 px computer, 56 px phone); the comment that says „+ postać” now says „+ nowa postać”.
- `src/browser/tokens.css`: new lengths with their sources (mockup line noted in each): `--font-size-count` 11 px, `--font-size-tile-name` 12 px, `--item-tile-size` 56 px, `--item-tile-icon-size` 30 px, `--slot-tile-size` 64 px, `--slot-tile-icon-size` 34 px, `--dashed-tall-height` 150 px, `--dashed-tall-height-phone` 56 px, `--explain-padding-block` 2 px, `--explain-padding-inline` 10 px, `--radius-item-tile` 6 px, `--radius-pill` 999 px. Sources: the mockup file and line as the Goal gives them, in the file's existing English form.
- `src/browser/kitchen-sink/control-samples.tsx`: the closed sample reads „+ nowa postać”; a `tall` dashed sample; item-tile samples (count, no count, open, disabled, empty/loading reasons); explanation samples (shut, open, no uses in `danger`, disabled); `tileSample` now uses the `slot` variant, so the kitchen-sink tile shows the 64 px size.
- `tests/view/shared-controls.test.mjs`: the six quotations of D-44 that the foundation check reported (lines 148, 1036, 1065, 1088, 1167, 1254) now quote the written wording from the start of a sentence; new cases for the item tile (markup and styles, including disabled), the explanation button (markup and styles, including disabled), the tall dashed button, the slot tile, and a touch case for the three kinds that stand on `highlight`.

## Checks (command and exit code)

- Before the code, on the slice's base plus the new cases: `npm test -- tests/view/shared-controls.test.mjs` → exit 1, 6 new cases failed for the missing kinds and variants (`expected … got …` at the first missing attribute or size). Those six are new cases, so their result on the base is the same failure, since the base has no kind `item-tile`, `explain`, nor variants `slot`, `tall`.
- After the code: `npm test -- tests/view/shared-controls.test.mjs` → exit 0, 136 of 136.
- Touch case added (failing first): `npm test -- tests/view/shared-controls.test.mjs` → exit 1, 3 failing (`expected "var(--highlight)", got "transparent"`), for a tile of a slot, an item tile and an explanation button under the sticky hover of a device that cannot hover. After the rule in the `(hover: none)` block: exit 0, 139 of 139.
- `npm test -- tests/view/character-gear.test.mjs` → exit 0, 15 of 15.
- `npm test -- tests/invariants/test_browser_view_token_values.py` → exit 0.
- `npm test -- tests/invariants/test_design_token_sources.py` → exit 0.
- `npm test -- tests/invariants/test_browser_view_focus_outline.py` → exit 0.
- `npm test -- tests/invariants/test_application_build_kitchen_sink.py` → exit 1 at first (a type error: `ButtonLook.kind` in `control-samples.tsx` did not admit the new kinds), then exit 0 after the fix (3 of 3).
- `node node_modules/prettier/bin/prettier.cjs --check` on the five changed files → exit 1 at first (three files), then `--write` on the five, then exit 0.
- `node node_modules/eslint/bin/eslint.js` on the three TS/MJS files → exit 0.
- `python -B .the-way/elements/common/foundation_check.py` → exit 1 before the change: 54 errors, six of them in `shared-controls.test.mjs` (the D-44 quotations). After: 48 errors, none in my five files. The 48 are in other files of the repository (quotations in `headquarters-screen`, `character-screen`, `account-screen`, `chest-pieces` and others, and `foundations/invariants.md:1218`, `loop2-container-sprites`, which belongs to another slice); none is a file of this slice.
- `npm run build` → exit 0 (after the touch fix).
- `npm run local` started, `npm run local:stop` → exit 0.
- Full gate `npm test` with no file: not run (held by the cycle's start argument). Not run: `python -B .the-way/instruction-files/check_instructions.py`, not run by me.

## Own-work check (WAY-164)

- Requirement most likely not met: the item tile and the explanation button must keep their look under the pointer, and a tile of a slot on `highlight` must not change under the pointer, on both layouts. Check: the cases for hover in the shared-controls file, plus the walk below. Result: the computer-layout check passed; the phone check found that a sticky hover cleared the background of the tile (corrected, see below) and passed after the correction.
- Requirement: the explanation button is 48 px high in the phone layout and the item tile takes the width of its column. Check: the styles cases with `[PHONE]`. Passed in jsdom. Not checked on a screen: neither kind stands on a screen until later slices.

## Walk (`.the-way/task-cycle/change/walkthrough.md`)

What the change alters that a user sees: the tiles of the gear on the screen Postać now stand on the background `highlight` (they were transparent). Sizes on Postać stay as they were (the screen sets no variant; slice 14 sets `slot`). The new kinds stand on no screen.

Walk: the running game (`npm run local`, `https://127.0.0.1:57971`), Chromium through Playwright CLI 0.1.22, an account made through the login card (made-up address `agent@example.test`), a character „Ala” on the screen `#/postac/1`.

| Case | By what | Verdict |
|---|---|---|
| Gear tiles on Postać at rest, computer layout (default page area of the CLI, not measured): background, frame, colour | `playwright-cli --raw eval` reading computed styles of each `.button.tile` | Pass: `rgb(41, 34, 28)` (`highlight`), frame `1px rgb(122, 107, 88)` (`control-border`), text `rgb(251, 244, 234)` (`text-strong`). Size 73 × 73 px, the default of the tile, as expected before slice 14. |
| Same tile under the pointer, computer layout | `playwright-cli hover` on the head tile, then the same reading | Pass: background and frame unchanged. |
| Gear tiles at rest, phone layout (360 × 740, touch, `hasTouch`) | the same reading, and `phone-measure.js` (scrolling, content, controls under 48 px) | Pass for the tiles: background `highlight`, frame `control-border`, 73 × 73 px. `scrollsToTheSide` false; `controlsSmallerThan48` empty. |
| Head tile after a hover on the phone layout (sticky hover of touch) | the same, after `playwright-cli hover` | Defect, then fixed: the background became `transparent`, because the existing rule in the block `@media (width < 1280px) and (hover: none)` clears `:hover` backgrounds of controls whose background at rest is transparent; the tile stands on `highlight` at rest. Corrected in `styles.css` (a rule for `.button.tile`, `.button.item-tile`, `.button.explain` under `:hover` in that block) with the touch case in the test file (failed first, then passed). After `npm run build` and reload: background `rgb(41, 34, 28)`, frame unchanged. Pass. |
| Console on the walk | `playwright-cli --raw console debug`, saved to a working copy | No `uncaught` line and no `saved-game-load` line. |
| Phone measure: `contentWiderThanItsBox`, `outsideTheWindow` | `phone-measure.js` | Reported, not caused by this change: `div.character-figure` (content 192 > box 128), `div.scene-sheet` (content 1024 > box 256), `img` spanning −460..564. The diff touches no rule of these elements (checked with `git diff` for `character-figure` and `scene-sheet`: none). Not compared with the base, so the verdict is "do not know" whether they are older than this change. |

Not checked, with reasons:
- The kitchen-sink page in a browser: the samples are checked through the tests (markup and the real stylesheet in jsdom) and the page builds; I did not open it in a browser.
- The item tile, the explanation button, the dashed `tall` and the `slot` variant on any screen: they stand on no screen until slices 10, 12, 13 and 14.
- The phone layout of the item tile and the explanation button in a browser: covered by jsdom cases with the real stylesheet only.
- No screenshot was taken and none is shown to the human, so `ui_check.md` gives no place to report.

Side observation: the phone measure lists the scene picture and figure on Postać as wider than their box (above). Left alone.

## Reaches beyond the handoff (what, where, why)

- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`: read whole, as the method names them.
- `guidelines/styleguide-browser-view.md:552-590` (the states of the item tile and the explanation button) and `:386-393` (the dashed button): read because the Goal's states are there; not named by the handoff's *Read* ranges.
- `the author's rules file` and `git.md`: read because the user's instructions require it before scripts and commits (the hook asked for them).
- `foundations/decisions.md` D-40 (5155–5177), D-43, D-48, D-499, D-44, D-217: read whole; D-503 was not read (not a row of this slice; the styleguide's states of the item tile give its wording).
- `.claude/skills/loop2-play/SKILL.md`: lines 1–330 of 616 read; the rest (Playwright MCP, saving the console at the end) not read.

## Unread material

- `guidelines/styleguide-browser-view.md:607-733` (Every value with its source; the kitchen-sink page) and `:835-893` (Everything is done by touch): not read. The Goal's touch rule was taken from the handoff text.
- `foundations/invariants.md:478-526` (the five invariants of the *Read*): not read; I ran their tests.
- `foundations/part_map.md:3-33`: not read.
- Mockups `makiety_interfejsu/siedziba.html` (lines 85–87, 108–109, 112–120) and `postac.html` (lines 71–73): not in this repository and not opened; the values come from the task's text and the styleguide, as the Goal and the styleguide give them.
- `tests/view/shared-controls.test.mjs:140-155`: read only lines 1–68, 148 and the ranges of the tile, the dashed button and the variants.
- `src/browser/kitchen-sink/control-samples.tsx`: read in parts (the helpers, the samples I changed and their neighbours).
- Task passages: `task.md:27-29`, `:39`, `:47-51`, `:70`, `:77` read; the rest of *To do* 12 read by the lines the Goal names only.
- Plan rows 1, 5, 6, 10 (*Settlements to record*): read as quoted in the handoff, not in `task.md`'s table.

## Searches not found or unclear

- The mockup files named by the Goal are not in the repository, so the sizes in `tokens.css` rest on the task's own text and the styleguide's sizes (`:552-590`), not on a reading of the mockups.
- The kitchen-sink page's own states for the new kinds (in the browser) were not compared with the mockups.

## Other places that state what changed

- Searched: `+ postać`, with `\s+` between words over the files git lists (`git ls-files | rg`), and the kinds list in the guidelines. Found, not changed (outside my *Change*):
  - `guidelines/coding-browser-module.md:344-347`: the list of the kinds of the shared button (`destructive` … `collapser`) lacks `item-tile` and `explain`, and line 345 names the dashed button „+ postać” on Siedziba. A foundation guideline; the foundation step left it as it stands.
  - `src/browser/headquarters.css:3, 292`, `src/browser/view/team-cards.tsx:5, 150, 154, 199 (text "+ postać"), 216`, `src/browser/view/headquarters.tsx:8`: the screen Siedziba still builds the closed tile with its own text „+ postać”; slice 10 owns the screen.
  - `tests/view/headquarters-screen.test.mjs` (lines 129–130, 388, 1058, 1115–1178, 1400), `tests/view/account-screen.test.mjs` (2614–2615, 4575), `tests/view/condition-window.test.mjs:546`: tests of that screen, quoting its current text; they change with that screen.
  - `.claude/skills/loop2-play/SKILL.md:93` and `.agents/skills/loop2-play/SKILL.md:93`: the play skill names the closed tile „+ postać”; it describes the product as it is today.
  - `tests/view/shared-controls.test.mjs:150` and `:1264`: test inputs, with the text `"+ postać"` for the dashed button's case; they are inputs, not the sample, and I left them (in my *Change* file; the case asserts no text).
- Changed in my files: `react-button.tsx` doc comment, `styles.css` comment at the dashed button and the `.button` comment of the looks, `control-samples.tsx` sample text.

## Choices made (the way rejected and its cost if wrong)

1. Tile of a slot at 64 px as the variant `slot`, not as the default size. Rejected: making 64 px the default, which would change the gear on Postać before slice 14 sets the variant. Cost if wrong: slice 14 must set `variant="slot"` on the gear tiles; until then the gear keeps 73 px.
2. Dashed `tall` as variant value `tall`, not a kind of its own. Rejected: a new kind; the styleguide calls it the dashed button at a height. Cost if wrong: small (rename of one value).
3. Item tile takes both `title` (the hint) and `label` (the name for a reader of the screen), each given by the screen. Rejected: one name for both, which the styleguide separates (the counted item's words differ between the hint and the reader). Cost if wrong: the screen passes the same string twice.
4. The explanation button's sign " ⓘ" is a `span` with `aria-hidden`, so the name is the text alone. Rejected: a sign inside the text. Cost if wrong: none known.
5. Explanation button computer height: `--control-height-small` (32 px, the existing token from program.html), which the mockup line 87 gives. Rejected: a new token. Cost if wrong: none.
6. Touch correction: the three kinds (and the tile) keep `highlight` under the sticky hover of a device that cannot hover, by a rule in the `(hover: none)` block. Rejected: a transparent resting background for these kinds, which the styleguide does not allow. Cost if wrong: the rule is one more place to keep in step with the touch block.
7. The explanation's `danger` is the class `danger` on the button. Rejected: a separate tone prop. Cost if wrong: the screen must pass `danger` for the zero-uses plaque; that is its own slice.

No adaptation of section 4 was needed; the plan and the code agreed on the sizes and kinds the Goal names. No invariant test was changed.

## Defects left uncorrected

None in my files. The phone-layout overflow of the character figure and scene sheet on Postać (above) is not mine and was not compared with the base.

## Problems as observed

- The phone layout overflow listed in the walk: observed, cause not verified.
- The foundation check's 48 remaining errors (other files; see Checks).

## Working copies

- My working directory for copies: `.runs\executor-6\`. It held 34 entries: the three probe scripts (`tiles.js`, `tile-state.js`, `phone-measure.js`), the test and check outputs of *Checks* (`run-1` to `run-4`, `sc*`, `cg*`, `tv*`, `ts*`, `fo*`, `ks*`, `fc*`, `pf`, `pw*`, `es`, `eslint*`, `prettier`), the game's start, build and stop output (`local.log`, `build.txt`, `stop.txt`) and the browser console (`console.txt`, whose findings are in the walk above). Removed with `rm -rf`; the directory no longer exists. Each run's exit code is in *Checks*.
- The browser tool's own session files, 14 files in `.playwright-cli\` (page snapshots and console logs of this walk, made by the tool itself), were removed after the console was saved. The folder is empty now.
- No screenshot was taken, so none was moved or removed.

## Changed after the return to the agent

Trigger: the executor of slice 17 measured the plaque of the resurrection (kind `explain`) at 32 px high at 1280 px. The mockup gives the chip its 32 px least height only in the phone layout (`siedziba.html` line 87, `.phone .chip`), so the computer layout takes no least height.

- Commit: `04236d84` fix: drop the least height of the explanation button in the computer layout (`src/browser/styles.css` 4+/3−, `tests/view/shared-controls.test.mjs` 2+/1−). The rule `.button.explain` now sets `min-height: 0` (the base `.button` rule would otherwise give 40 px); the phone layout keeps `min-height: var(--touch-target-min)` (48 px) in the `(width < 1280px)` block.
- Test first: the case „the stylesheets draw the explanation button …” was changed to expect no least height in the computer layout and failed red: `expected null, got "var(--control-height-small)"`. After the CSS change it reported `0px` (jsdom's reading of `min-height: 0`), so the expectation was set to `0px`; green after that.

Checks (command, exit code):
- Red run before the CSS change: `npm test -- tests/view/shared-controls.test.mjs` → exit 1, 1 failing (the case above).
- `npm test -- tests/view/shared-controls.test.mjs` → exit 0, 139 of 139.
- `npm test -- tests/invariants/test_browser_view_token_values.py` → exit 0.
- `npm test -- tests/invariants/test_design_token_sources.py` → exit 0.
- `node node_modules/prettier/bin/prettier.cjs --check src/browser/styles.css tests/view/shared-controls.test.mjs` → exit 0.
- `node node_modules/eslint/bin/eslint.js tests/view/shared-controls.test.mjs` → exit 0 (eslint does not lint CSS).
- Kitchen-sink page in a browser: `node scripts/kitchen-sink.mjs --build-only` → exit 0; served with `python -m http.server 8765 --bind 127.0.0.1 --directory dist/kitchen-sink` (the script itself opens a browser window, so it was not used), opened by Playwright CLI 0.1.22.
  - At 1280 × 720: each „Przycisk objaśnienia” sample is 164 × 24 px, `min-height` 0px, padding 2 px / 10 px, radius 999 px, text 13 px, background `rgb(41, 34, 28)` (`highlight`), text `rgb(231, 220, 205)`; the danger sample text `rgb(255, 100, 103)` (`danger`).
  - At 360 × 740: the same samples are 164 × 48 px, `min-height` 48 px; the page does not scroll sideways (scrollWidth 360 = clientWidth 360).
  - Both measured by reading computed styles (`eval`), not by eye; no screenshot taken or shown.
- Server stopped (PowerShell `Stop-Process` on the port's owner); the browser was closed; the temporary run files and `.playwright-cli/` session files were removed (`find … -delete`).

Working copies: no screenshot was made; the build output `dist/kitchen-sink/` is the product's own build output, and the git status is clean after the commit.
