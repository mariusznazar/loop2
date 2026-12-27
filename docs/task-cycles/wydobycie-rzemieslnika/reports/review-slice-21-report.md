PASS 78db2333dac812485d72357d6509e89b43875ec1

# Review of slice 21 — the icons of ore, pickaxe and whetstone

Range reviewed: 474d8f23..78db2333. HEAD is 78db2333; the worktree was clean before and after.

## Findings

### Critical

none

### Important

none

### Minor

1. **No environment fact records the three new icon titles.** Place: `foundations/environment_facts.md`, for the data in `src/browser/sim/data/resources.ts` (`iconTitle: "Ore icon"`) and `src/browser/sim/data/items.ts` (`"Mining icon"`, `"Stone block icon"`).
   - What is wrong: every other SVG file in `assets/icons/` has a fact in that file giving the title its page on game-icons.net shows. `ore`, `mining` and `stone-block` have none.
   - Why it matters: D-27 requires the title "as game-icons.net gives it", and the foundation then holds no source for these three. The values themselves are right (checked against the pages, below).
   - Evidence: a search of the file for each icon name and page address found no entry for exactly these three.
   - Suggestion: write the three facts in the return step. The slice's *Change* list does not hold that file.

## What was verified

- The three files in `assets/icons/`, and the three second proposals in the record's `icons/`, hold one `svg` and one `path`. Each path's `d` equals the foreground path of the file at the pinned source commit `82d948812bfe3f269ef8f731dcdb07b08160edc4`. So the credit's change text ("bez tła, jasny kolor") is true.
- Trust boundary `assets/icons/**`: no script, handler, reference or declaration in the new files. The invariant test passes and covers them, since they are tracked.
- Titles and authors: the pages `faithtoken/ore`, `lorc/mining` and `lorc/stone-block` on game-icons.net show "Ore icon" by Faithtoken, "Mining icon" by Lorc and "Stone block icon" by Lorc, each under CC BY 3.0. The repository's `license.txt` lists neither author as CC0.
- File names: the plan calls `pickaxe.svg` and `whetstone.svg` working names, so `mining.svg` and `stone-block.svg` follow it.
- The changed expectations in `tests/sim/data.test.mjs` (ore `rock` to `ore`) have their cause in the slice's requirement. The rename of the action line to "Zbierz, Obchód, Odłup, Rozłup" is what the plan asks.
- The new tests state their expected values as literals.

## Walk through the running product

The executor's walk left Wiedza unchecked, and its phone screenshot did not show the phone layout. I did that part: local start, a state composed with the simulation's functions (pickaxe, ore and whetstone known), one headless browser, about 16 GB free.

- Wiedza, „Przedmioty”, computer (1280 × 720) and phone (360 × 740, touch): kilof, ruda and osełka draw their new icons, legible and distinct from one another and from toporek. The card of Kilof shows the icon too.
- Phone measure on Wiedza: no side scroll, no text over its frame, no touch area under 48 px. The only frame scrolling sideways is the tab bar, which D-396 allows.
- Credits window on Siedziba, both layouts: the three lines show title, author, both links and the change. In the phone layout the measure's `touchAreasSmallerThan48` list, as far as I read it (cut at 500 characters), names menu bar items lying under the sheet's layer, which the styleguide prescribes.
- Pick of a rule: the target cells of „Wytwórz” (Kilof, Osełka) and of „Mam co najmniej” (Ruda, Kilof, Osełka) draw no icon, so there is nothing of this slice to see there. „Odłup” is greyed for the mage, so its target cells were not opened: unchecked.
- Console: only the ordinary 401 before sign-in.

## Declined to judge

- Whether `stone-block` reads as a whetstone (in the game it looks like a cracked block of stone): outside the review, the choice of pictures is the human's alone by the task, and the request shows the stand-in.

## Checks run

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/icons.test.mjs` | 0 | 54 pass, 0 fail |
| `npm test -- tests/view/icon-credits.test.mjs` | 0 | 3 pass, 0 fail |
| `npm test -- tests/invariants/test_icon_file_content.py` | 0 | 2 tests OK |
| `npm test -- tests/sim/data.test.mjs` | 0 | 81 pass, 0 fail |
| `npm run build` | 0 | built |
| `npm run local`, later `npm run local:stop` | 0 | one local start, stopped |
| Manual: comparison of path data with the source repository | — | equal for all six files |
| Manual: title, author and licence on the three pages | — | as credited |

Not run: the full `npm test` and the foundation check (the cycle's own run before the request). No test was seen failing by me; the executor's red run is its own claim.

## Reaches beyond the dispatch

- `tests/invariants/test_icon_file_content.py`: what the trust boundary's test reads.
- `foundations/environment_facts.md`, searched by icon name, and `git log -S` on the `stone-wheel` entry: whether icon titles are recorded there.
- `src/browser/sim/revealing-events.ts` (read whole) and `.claude/skills/loop2-play/compose-state.mjs`: to compose the state for the walk.
- `src/browser/sim/data/actions.ts`, `map-rows-ore.ts`, `scripts/static-files.mjs`, searched: other places naming the old icons, and how icons are served.
- The source repository's six SVG files and `license.txt`, and three pages of game-icons.net, read as material; nothing of the project was sent.

## Working copies

`.runs/review-slice-21/` in the task's worktree (downloaded source files, composed state, its script, logs, screenshots). Removed by its full path; confirmed absent. No worktree was made and `node_modules` was not touched. The Playwright CLI may have left its own working files in `.playwright-cli/`, which git ignores.

## Unread material

- The rest of `tests/view/icons.test.mjs` beyond the diff and the lines around the new tests, and `.claude/skills/loop2-play/SKILL.md` beyond lines 31-300 and 385-470.
- `foundations/part_map.md:3-35`: not read.
- `task.md`: read lines 115-130; `spec.md`: not needed by the section.

## Searches not found or unclear

- The plan asks for a look at "the pick": no pick cell for an item draws an item icon, so the phrase has no visible target apart from „Odłup” and „Rozłup”, which still borrow the grab icon until slice 22.
