# Executor report — Slice 20, the screen Postać shows the tile „Plecy”

**Status:** done with concerns

**Note:** The ninth tile „Plecy” stands on the right under „Druga ręka” in both layouts, a counted item on it gives no wear line, and the walk through the running game passed its cases; the concerns are the screenshots (not published) and a type check that was not run.

**Commits** (branch `task/sciany-drabiny`, base `97713c45`, not pushed):
- `69c17c29` feat: the screen Postać shows the ninth tile Plecy on the right under Druga ręka (D-456, D-461)
- `2865023b` test: the tile index maps of the gear pick and pieces tests take the tile Plecy at index 5, the pockets at 6 to 8 (D-456)

**Check result:** all six focused checks of the Checks line exit 0 after the change; the foundation check exits 1 with five D-188 quotation errors that another slice owns (listed below).

**Report path:** `.runs\task-cycles\sciany-drabiny\reports\executor-20-report.md`

---

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/character-gear.tsx` | 14 | 6 |
| `src/browser/character-screen.css` | 4 | 3 |
| `tests/view/character-gear-pick.test.mjs` | 4 | 3 |
| `tests/view/character-gear-pieces.test.mjs` | 4 | 3 |

What changed in the product:
- `character-gear.tsx`: `RIGHT_PLACES` is `["mainHand", "secondHand", "back"]`, so the tile „Plecy” stands third on the right. `WEAR_LINE_PLACES` lists the hands, the left places and the pockets, and leaves out `back`, so a counted item on it gives no line of wear. The header comment and the two constant comments now say nine tiles, three on each side, the back under the second hand (D-456).
- `character-screen.css`: no rule changed. The right column is already a flex column, so three tiles stack there with no CSS change needed; the walk confirmed the layout at 1280 px and 360 px. Only the comment above `.character-gear-body` changed, to say three tiles stand on each side and that „Plecy” is one of them.

Why the two test files changed: `TILE_AT` in `character-gear-pick.test.mjs` and `character-gear-pieces.test.mjs` maps each slot to its index among the tiles in document order. With the ninth tile in the document between the second hand and the pockets, the pocket indices were off by one (7 failing cases in pick, 1 in pieces, both passing on the base). The change is index-only: `back: 5`, pockets `6, 7, 8`. No assertion changed. The cause is the requirement (nine tiles, D-456), so per `slice.md` and section 2 of `change/SKILL.md` I changed the test and name the cause here. These two files are not in the slice's *Change* line; the orchestrator should know that.

## Choices made

- **Right place for „Plecy”:** the back is the last place of `RIGHT_PLACES`, so it comes after the second hand, as Choice C11 gives. Rejected: putting it in `LEFT_PLACES` or under the pockets (the styleguide and the tests both fix it on the right under „Druga ręka”).
- **Wear line for „Plecy”:** excluded by leaving it out of `WEAR_LINE_PLACES`, not by a runtime test on the item. Rejected: filtering in `wearOf` (more code, same result; the place list is the single place that decides which slots give lines).
- **CSS:** no layout rule added; only the comment changed. Rejected: a dedicated `.character-gear-right` rule for three tiles (not needed; a rule would be dead weight).

## Own-work check (section 3)

**Requirement most likely missed:** the tile „Plecy” must stand where the styleguide's rule "The screen Postać" and D-456 say, in document order as well as on screen, and the counted item on it must give no wear line.

**Check run:** `npm test -- tests/view/character-gear.test.mjs` (the Slice 19 tests), then the walk below in the running game, which checks the same thing from the page.

**What it showed:**
- Before the product change, `character-gear.test.mjs` had 7 failing cases and 8 passing (exit 1). That matches Slice 19's report.
- After the change, all 15 cases pass (exit 0), including the nine-tile order, the „Plecy” tile, the no-wear-line case and the touch case.
- The pick and pieces files passed on the base (exit 0) and failed after the product change only through the index map (see above), and pass again after the index update.

**Did any Slice 19 case need more than the change?** No. The pick cells of Slice 19's tests matched the existing pick code (`gearPick`, `ReactPickCell`), so the change in `character-gear.tsx` was enough for all of Slice 19's failing cases. The only extra edit was the index map in the two other test files, which Slice 19 did not write.

**Failing check that passed when rerun:** none. The pick and pieces files failed once after the product change (exit 1) and passed after the index update (exit 0). Both runs are the same command, so the failing run is listed here as well:
- `npm test -- tests/view/character-gear-pick.test.mjs`: exit 1 after the product change (7 failing, index shift); exit 0 after the index update (12 pass).
- `npm test -- tests/view/character-gear-pieces.test.mjs`: exit 1 after the product change (1 failing, index shift); exit 0 after the index update (6 pass).

## Checks

Run from the worktree root `the task's worktree`, after the commits.

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/character-gear.test.mjs` | 0 | 15 pass, 0 fail (base: exit 1, 7 failing) |
| `npm test -- tests/view/character-gear-pick.test.mjs` | 0 | 12 pass, 0 fail (base: exit 0; after product change only: exit 1, 7 failing from the index shift) |
| `npm test -- tests/view/character-gear-pieces.test.mjs` | 0 | 6 pass, 0 fail (base: exit 0; after product change only: exit 1, 1 failing from the index shift) |
| `npm test -- tests/view/character-screen.test.mjs` | 0 | 19 pass, 0 fail (base: exit 0) |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 | 4 tests OK |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK |
| `npx prettier --check src/browser/view/character-gear.tsx tests/view/character-gear-pick.test.mjs tests/view/character-gear-pieces.test.mjs` | 0 | all files use Prettier style |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 5 errors, all "the quotation stands in no binding sentence of `D-188`": `tests/view/end-window.test.mjs:634`, `tests/view/maps-screen.test.mjs:976`, `tests/view/run-header.test.mjs:383`, `tests/view/trip.test.mjs:157`, `tests/view/trip.test.mjs:158`. Left to Slices 5, 21b, 21c and 28 per the handoff. No error on D-456, D-64, D-461 or D-454. |

Checks not run:
- `npm run typecheck` (`node scripts/build.mjs --check`): not named by this slice's Checks, so not run. The browser build of `npm run local` compiled the code.
- The full gate (`npm test` with no file): not run, per the handoff.
- The foundation check was run once as a diagnostic; its errors are not this slice's.

## The walk through the running product

Ran the game with `npm run local` (build, then local start at `https://127.0.0.1:56428`), made an account in the login card, sent a composed state with two hide carriers in the team's chest (`compose-state.mjs` output with `team.chest.pieces.hideCarrier = 2`), and used Playwright CLI at 1280 × 720 (mouse) and at 360 × 740 with touch (`.playwright/cli.phone.config.json`). Checked the page's DOM (snapshot and `eval`) for each verdict; screenshots were taken for the human and looked at, not used as measurements.

**Judgement first:** the change alters what a user sees on the screen Postać, so the walk applies. Requirement "To do 2" of the task (line 29) is what the cases follow.

Plan of cases and verdicts:

| # | Case | By what | Verdict |
|---|---|---|---|
| 1 | Screen Postać at 1280 shows nine tiles: left „Głowa”, „Tułów”, „Nogi”; right „Ręka główna”, „Druga ręka”, „Plecy”; three pockets under the figure | DOM read and snapshot, `#/postac/1` | pass |
| 2 | Empty „Plecy” shows its pale name and no icon | DOM read | pass |
| 3 | A mouse click on the empty „Plecy” opens the pick: heading „Plecy: nic”, one cell „2 × nosidło ze skóry” with the knapsack icon, no „Zdejmij” | click, DOM read | pass |
| 4 | Click on the cell puts the item on: tile shows the knapsack icon, its name for a reader „Plecy: nosidło ze skóry”, the pick closes, focus returns to the tile; chest count goes from 2 to 1 | click, DOM read; chest read from the Siedziba heading „Skrzynka 1/60” in the page (see note) | pass |
| 5 | Worn „Plecy” opens the pick: heading „Plecy: nosidło ze skóry”, cell „1 × nosidło ze skóry”, and „Zdejmij” | click, DOM read | pass |
| 6 | „Zdejmij” takes the item off: tile back to pale „Plecy”, pick closes, focus on the tile | click, DOM read | pass |
| 7 | Put on again, then send to the map „Skraj lasu” with „Wejdź” at „Agent”: the run screen shows „Plecak 0/20” | click, DOM read | pass |
| 8 | A counted item on „Plecy” gives no line of wear under the tiles | DOM read `.character-gear-wear` count, 1280 and 360 px | pass |
| 9 | At 360 px during a run (locked): the sentence „Przejście na mapie Skraj lasu jest niezakończone. Wyposażenie zmienisz po jego zakończeniu.” stands under the heading; the tiles are disabled, the item icon shows on „Plecy” | screenshot and DOM read | pass |
| 10 | At 360 px the page does not scroll to the side; the tile rectangles lie inside the section (`body` x 21 to 339, tiles 67 × 67 px at x 45 to 315); no tile smaller than 48 px | phone measurement script (`contentWiderThanItsBox` and `controlsSmallerThan48` read) and `getBoundingClientRect` | pass (see note on the figure sprite) |
| 11 | After „Zakończ” the run ends and the item is still on „Plecy”: the item leaves the map back to its slot | tap on „Zakończ”, DOM read | pass |
| 12 | At 360 px, touch only: tap the worn tile opens the pick; tap „Zdejmij” empties the tile; tap the empty tile; tap the cell puts the item on again | `page.locator(...).tap()` through the phone config (touch on), DOM read | pass |
| 13 | At 360 px with the pick open on „Plecy”: cells 157 × 48 px, two in a row, „Zdejmij” with them; no scroll to the side; no control smaller than 48 | phone measurement script and `getBoundingClientRect` | pass |
| 14 | At 1280 px the section keeps three tiles on each side; tiles 67 px; figure centred | `getBoundingClientRect`, screenshot | pass |
| 15 | Side observation: the skill tree buttons (28 × 22.8 px) and the menu items are smaller than 48 at 1280 px | phone measurement run at 1280 | not a finding: D-396 holds the 48 px minimum for the phone layout only; these controls predate this change |

**Verdict per layer:** the page draws the nine tiles correctly at 1280 px and 360 px, and the screen reads the simulation's values as shown (the chest count, the put-on, the backpack line „Plecak 0/20” at a send). I did not re-check the simulation's own tests in this slice; the walk reads its results on the page only.

**Note on case 4:** the chest count is read from the Siedziba heading that the page keeps hidden in its DOM while the screen Postać is open. That is a reading of the page, not a visible result, so case 4's chest part is weaker than the tile part.

**Note on case 10:** the measurement script lists `div.character-figure` (content 192 px, box 128 px) and `div.scene-sheet`, and an `img` outside the window (for instance -204 to 820 px). These are the figure's sprite sheet, which the figure box clips on purpose (`overflow: hidden`, `.character-figure` in `character-screen.css`, which this change does not touch). The 360 px screenshot shows the figure whole and no text crossing a frame, so I read these as signs of the sprite, not as a fault. Checked in: Chromium (Playwright CLI), 360 × 740 px, touch.

**What I did not check:**
- Hover states of the tiles (the styleguide's "hover" state of the tile kind): not checked.
- Visible focus ring on the tiles: not checked by eye; focus did return to the tile after each act (DOM read).
- Firefox, Edge and Chrome on a real phone: not checked (the styleguide asks for them by hand).
- The phone layout at 1100 px: not checked; no usability fault was seen at 1280 or 360 px that would call for it.
- The „Plecak” line at 360 px: checked only at 1280 px in the send case.
- Mail, account recovery and the test server: not touched.
- The death path with the item worn: not in this slice's requirements; not walked.

**Requirements left to a later slice:** none of the Goal's list; the walk covered the whole list of this slice's Goal.

**Errors outside the task's scope:** none found in the walk. Side observations (not defects of this change): the figure's sprite is clipped by its box (pre-existing); the Siedziba screen stays in the DOM hidden while the screen Postać is open (pre-existing, as far as I can see).

## Screenshots

Taken: five screenshots in the walk (1280 px worn; 360 px locked during the run; 360 px worn after put-on; 360 px with the pick open; 1280 px Postać). Looked at three of them (360 locked, 360 worn, 1280). They show the layout described above; they are not measurements.

They are not published. The screenshot place is settled by the product's foundation (D-418, D-419: a branch `loop2/sciany-drabiny` in `github.com/mariusznazar/screenshots`), but the handoff says no push, and a push to a public repository is outward and kept in its history. I did not publish, and I removed my copies (the working copies are removed under the rule for working copies). If the request needs the images, the orchestrator must authorize the publication and the walk's screenshots would be taken again.

## Other places that state what changed

Search: `grep` over `src`, `tests`, `guidelines`, `foundations/part_map.md` and `.claude` for statements of the old layout ("eight slots", "eight tiles", "two hands on its right", the eight-tile wording of the screen Postać).
- Found and changed: `src/browser/view/character-gear.tsx` header and constant comments (part of my *Change*); `src/browser/character-screen.css` comment above `.character-gear-body` (part of my *Change*); `tests/view/character-gear-pick.test.mjs` and `tests/view/character-gear-pieces.test.mjs` `TILE_AT` (named above).
- Found and left: `tests/sim/saved-game.test.mjs:1049`, `:1523`, `:2690` ("eight slots" of versions 11 to 18, the older documents) — these state the past, and the file is outside my *Change*.
- Found and left: `guidelines/styleguide-browser-view.md` ("nine tiles", rule "The screen Postać") already says nine, as Slice 18 wrote it.
- `foundations/` decisions D-456 and D-461 stay as written; they are not changed here.

## Unread material

Read, and where: `.the-way/task-cycle/change/SKILL.md` (whole), `slice.md` (whole), `walkthrough.md` (whole), `ui_check.md` (whole); `guidelines/coding.md` (whole), `guidelines/coding-browser-module.md` (whole), `guidelines/styleguide-browser-view.md` (whole, in 350-line parts), `src/browser/AGENTS.md` (whole), `.claude/skills/loop2-play/SKILL.md` (whole); `foundations/decisions.md` ranges D-461 (13756–13770), D-454 (13637–13655), D-456 (13670–13690), D-64 (6891–6918), D-445 (4948–4972); `foundations/invariants.md` ranges `browser-view-token-values` (478–487) and `function-and-file-size` (1428–1437); `foundations/part_map.md` lines 3–33; `tests/view/character-gear.test.mjs` lines 1–420 (the Slice 19 tests); `.runs/task-cycles/sciany-drabiny/reports/executor-19-report.md` (whole).

Not read whole:
- `tests/view/character-gear.test.mjs` lines 421–822: not read, since the file's cases were run and all pass; the cases of that range are the touch and the other-character tests.
- `tests/view/character-gear-pick.test.mjs` and `character-gear-pieces.test.mjs` beyond the index map and the first tests: read only where they fail (the index map and the tests in the failing output).
- `.claude/skills/loop2-play/SKILL.md`: read whole.
- `foundations/decisions.md` D-467, D-471, D-474 etc.: not read (cited only by the tests and the styleguide).
- `foundations/invariants.md`: only the two named ranges.

## Searches not found or unclear

- None of the old-layout wording was found in the product's code, outside the saved-game test comments named above (they describe older versions).
- Unclear: whether the chest count shown in the hidden Siedziba heading is a reliable reading of the chest. I used it only for case 4's chest part.

## Reaches beyond the dispatch

- `src/browser/sim/data/gear.ts`, `src/browser/sim/data/items.ts` (slot list, the hide carrier), `tests/view/character-gear-pick.test.mjs` and `character-gear-pieces.test.mjs` (the tile maps), `.claude/skills/loop2-play/compose-state.mjs` (to compose the walk's state): reads needed for the tests and the walk.
- `the author's rule files, scripts.md` and `git.md` (read because the rules-on-demand hook asked before a script and a commit).

## Choices and adaptations of section 4

- Adapted the test index maps of two test files (named above, `TILE_AT`). The cause is the requirement. No assertion weakened.
- No CSS rule changed (see above); the plan's CSS line is met by the existing layout, plus a comment.

## Working copies

- `.runs\executor-20\` (state documents, patch and send scripts, phone measurement script, screenshots, check logs): removed with `rm -rf` by its full path. Its check logs are not kept; the commands and exit codes are in the Checks table above.
- `.playwright-cli\` (the Playwright CLI session files): removed by its full path.
- `.runs\local-start\` (the local start's database and files, made by `npm run local`): left in place as the skill describes; it is ignored by git and is removed by the next start. The local game was stopped with `npm run local:stop`.
- The worktree is clean (`git status --short` prints nothing).

## Questions for the orchestrator

1. Publish the walk's screenshots to `github.com/mariusznazar/screenshots` under `loop2/sciany-drabiny`? My recommendation: yes, if the request embeds them. Without that, the request has no image of the screen. Cost: a public push that cannot be taken back. If you say yes, the walk has to be repeated to take them (about the same steps as the walk above).

## Problems as observed

- No problem with the product change found in the walk.
- The foundation check's five D-188 errors remain (not this slice's).
