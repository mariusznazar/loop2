# Executor report — slice 21: the icons of ore, pickaxe and whetstone

**Status:** done with concerns

**Branch and commit:** `task/wydobycie-rzemieslnika`, commit `78db2333` ("feat: :sparkles: draw ore, pickaxe and whetstone with their own icons from game-icons.net, credited by title, author and page"). No review, no push.

## Files changed

| File | Added | Removed |
|---|---|---|
| `assets/icons/ore.svg` (new, from `faithtoken/ore`) | 1 | 0 |
| `assets/icons/mining.svg` (new, from `lorc/mining`) | 1 | 0 |
| `assets/icons/stone-block.svg` (new, from `lorc/stone-block`) | 1 | 0 |
| `src/browser/sim/data/resources.ts` (ore: icon `ore`, title "Ore icon") | 1 | 1 |
| `src/browser/sim/data/items.ts` (pickaxe: `mining`, "Mining icon"; whetstone: `stone-block`, "Stone block icon"; two stale comments dropped) | 3 | 7 |
| `src/browser/view/credits.ts` (three credit entries) | 15 | 0 |
| `tests/view/icons.test.mjs` (titles, three item lines, two new tests, Odłup/Rozłup name) | 39 | 1 |
| `tests/view/icon-credits.test.mjs` (author and title entries for the three files) | 6 | 0 |
| `tests/sim/data.test.mjs` (ore icon expectations, 4 lines) | 4 | 4 |

Total: 9 files, 72 insertions, 13 deletions.

Each in-game file takes the name of its source, as the plan's rule gives. The working names `pickaxe.svg` and `whetstone.svg` are not used: the pickaxe file is `mining.svg`, the whetstone file is `stone-block.svg`.

## Chosen icons

| Thing | In game (`assets/icons/`) | Source page | Title | Author | Second proposal (record `icons/`) |
|---|---|---|---|---|---|
| ruda (ore) | `ore.svg` | game-icons.net/1x1/faithtoken/ore.html | Ore icon | Faithtoken | `a screenshot or drawing kept out of the record, in the task's ignored working directory` (delapouite) |
| kilof (pickaxe) | `mining.svg` | game-icons.net/1x1/lorc/mining.html | Mining icon | Lorc | `a screenshot or drawing kept out of the record, in the task's ignored working directory` (lorc, pick with a hammer) |
| osełka (whetstone) | `stone-block.svg` | game-icons.net/1x1/lorc/stone-block.html | Stone block icon | Lorc | `a screenshot or drawing kept out of the record, in the task's ignored working directory` (delapouite, a grinding wheel, the current stand-in) |

All three are in the source repository at the pinned commit `82d948812bfe3f269ef8f731dcdb07b08160edc4`, so the change text is the shared one, "zmienione (bez tła, jasny kolor)". The background path was removed and the shape recoloured to `#f4f4f5`, as the other repo-origin icons are.

The record proposals are in `.runs/task-cycles/wydobycie-rzemieslnika/icons/` (`a screenshot or drawing kept out of the record, in the task's ignored working directory`, `a screenshot or drawing kept out of the record, in the task's ignored working directory`, `a screenshot or drawing kept out of the record, in the task's ignored working directory`), in the same processed form.

**Concern for the human (the choice of icon is theirs):** no icon named whetstone or sharpening stone exists in the source tree at the pinned commit (searched the tree of `game-icons/icons` for whet, grind, sharp, hone, stone and blade names). `stone-block` is the nearest in-game candidate; `stone-wheel` is the grinding-wheel candidate. The rendered candidates are in `a screenshot or drawing kept out of the record, in the task's ignored working directory`.

## Test-first evidence

- Red run (before any code change, after the new tests were added): `npm test -- tests/view/icons.test.mjs`, exit 1, 54 tests, 47 pass, 7 fail. The new credit and data tests failed on `undefined` credits, as expected. The log is `reports/executor-21-run-icons-red.log`.
- The "Odłup, Rozłup" failure (see below) was also red before my code change; I attribute it to the test list, not to this slice's code.

## Checks run (command, exit code)

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/icons.test.mjs` (red) | 1 | 7 fail, before code change |
| `npm test -- tests/view/icons.test.mjs` | 0 | 54 pass, 0 fail |
| `npm test -- tests/view/icon-credits.test.mjs` | 0 | 3 pass, 0 fail |
| `npm test -- tests/invariants/test_icon_file_content.py` | 0 | 2 tests OK |
| `npm test -- tests/sim/data.test.mjs` | 0 | 81 pass, 0 fail |

Each run builds `dist/` first through `npm test`. Single-file runs only; no batch ran through `heavy.py`, and the only process at a time was one test file. Free memory was about 17 GB at the start.

The `icon-file-content` invariant (trust boundary: `assets/icons/**`): its test passed on the new files. I did not change that invariant's test and did not see it fail on purpose; the red run above is the only failure seen for the icon checks.

## Browser check (walkthrough, partial)

- Local game started with `npm run local`, the address `https://127.0.0.1:59472`; stopped with `npm run local:stop` (exit 0) after the check.
- Desktop 1280 × 720, no touch, login card: the collapser "Autorzy grafiki" opens and the list reads "ruda: „Ore icon”, Faithtoken, game-icons.net, CC BY 3.0, zmienione (bez tła, jasny kolor)", the same pattern for "kilof: „Mining icon”, Lorc …" and "osełka: „Stone block icon”, Lorc …". Screenshot: `a screenshot or drawing kept out of the record, in the task's ignored working directory`.
- Phone 360 × 740, touch, login card: the collapser opens by a touch; `scrollsToTheSide` false; `framesThatScrollToTheSide` empty; `textOverItsFrame` empty; `touchAreasSmallerThan48` empty; `linksInsideSentences` lists the credit links, which stand inside sentences (as D-396 requires). The phone-measure file is `.claude/skills/loop2-play/phone-measure.js`. The screenshot `a screenshot or drawing kept out of the record, in the task's ignored working directory` was taken at the desktop size, so it does not show the phone layout; the measurement is the evidence for the phone check.
- **Not checked:** the pickaxe icon and the ore icon on the screen Wiedza, in both layouts. Reaching them needs a composed game state (skill section "Compose a game state", with the pickaxe revealed) that I did not build. The pick icon's look was seen only as the rendered candidate PNG.

## Reaches beyond the dispatch

- `tests/sim/data.test.mjs` is not in the Change list. It pins the ore icon (`rock` → `ore`, title "Rock icon" → "Ore icon") in three places: the resources' icon list, the resources' title list and the ore item. The expectations were changed because the task expressly changes the ore's icon; the cause is the slice's requirement (D-27 credits; the ore gets its own icon).
- `tests/view/icons.test.mjs`: the action list had "Zbierz, Obchód" while the data (slice 8) already shows "Odłup" and "Rozłup" on the same grab icon. The name is now "Zbierz, Obchód, Odłup, Rozłup", which the plan's slice 21 asked for ("its tests hold the two actions 'Odłup' and 'Rozłup' too"). This was failing before my change.
- `.the-way` foundation check and the full `npm test` were not run; they are not among this slice's checks.

## Other places that state what changed

- Search for the old icon claims (`rock` for ore, `hatchet` for pickaxe, `stone-wheel` for whetstone): in `src/` and `tests/`, the ore's `rock` in `items.ts` comes from `resources.ts` (changed). The `hatchet` icon stays for the toporek; the `stone-wheel` icon stays for the action "Naostrz" (`tests/sim/mending.test.mjs:165` asserts it, and it is unchanged). `rock.svg` stays for stone (`kamień`).
- The credits' header comment in `credits.ts` lists the icons taken from pages; the three new icons come from the repository at the pinned commit, so the comment needs no change.
- `none` beyond the above.

## Defects left uncorrected

- none observed in the changed code.

## Unread material

- `foundations/decisions.md` D-27 read whole (5351–5426); `invariants.md` 318–328 read; `part_map.md` 3–35 read; `task.md:124` read; `guidelines/styleguide-browser-view.md` read whole across two reads (the file is 1353 lines; read in full).
- `tests/view/icons.test.mjs` read at 1–444 (not the rest of the file, 445–1049, which I did not read; it contains tests on pictures and other credits that the run covered).
- `tests/view/icon-credits.test.mjs`: read only its maps and the structure; not read whole.
- `.claude/skills/loop2-play/SKILL.md` read 31–256 and 391–465 as the handoff gave.

## Searches not found or unclear

- A whetstone or sharpening-stone icon on game-icons.net at the pinned commit: not found.
- The handoff's "Odłup" and "Rozłup" icons on their own: none; they still borrow the grab icon (slice 22 brings their own, as the plan says).

## Working copies

- `.runs/executor-21/` (raw SVG downloads, transformed candidates, a probe page, a screenshot directory, logs): its useful output is kept in `reports/` (candidate PNG, credit screenshots, logs). Removed with `rm -rf` by its full path inside the worktree. Confirmed absent.
- Scratchpad copies outside the project, which the guard blocked me from deleting, are left for the human to remove: `a file in the session's scratch directory` (a copy of the candidate SVGs and an HTML page), and `a file in the session's scratch directory` and `cand-server.log`. The preview server on port 8765 was stopped.
- The Playwright MCP may have written its own snapshot and console logs in the repository's `.playwright-mcp` folder; those are the tool's own output, not mine, and I did not remove them.
- `node_modules` was not touched.

## Choices and questions

1. Whetstone icon: `stone-block` in game (the human chooses; `stone-wheel` is the second proposal). Cost if wrong: one file rename plus one credit entry; no data change beyond `items.ts`.
2. Ore and pickaxe icons: `ore` and `mining` in game; `stone-pile` and `stone-crafting` as second proposals.
3. The Odłup/Rozłup name fix is folded into this slice's test change, as the plan asks.
4. Gap in the browser check: Wiedza with the pick and the ore is not checked (see above); the human should look at it or ask for a rerun with a composed state.
