# Report — executor of slice 34

**Status:** done

## Files and commits

Commit `6001d588` on `task/wydobycie-rzemieslnika` (not pushed).

| File | Added | Removed |
|---|---|---|
| `src/browser/view/knowledge-facts.ts` | 12 | 6 |
| `guidelines/styleguide-browser-view.md` | 2 | 2 |
| `tests/view/extraction-chronicle.test.mjs` (new) | 92 | 0 |

`src/browser/view/chronicle-entries.ts`, named in *Change*, is unchanged: the generic `pieceBroke` entry (`brokenItemWords`) already writes „Kilof pękł” and „Osełka pękła”. The test of this slice holds that behaviour.

No new `tests/sim/*.test.mjs` file, so `stryker.config.json` is unchanged.

## Checks

- `npm test -- tests/view/extraction-chronicle.test.mjs`, test written first, before the code: exit 1 as read in the output (1 pass, 1 fail). The „Skąd” case failed with actual „Skąd: Zbierz z kafelków mapy”. The chronicle case passed, because the behaviour already existed.
- Same command with the `pieceBroke` entry of `chronicle-entries.ts` broken for a moment (text only for the item `stone`, else empty): exit 1, the chronicle case failed with `actual: []`, expected „Kilof pękł”. The break was removed with `git checkout --` of that file.
- Same command on the final code: exit 0 (2 pass).
- `npm test -- tests/view/knowledge-facts.test.mjs`: exit 0 (8 pass).
- `npm test -- tests/view/knowledge-card.test.mjs`: exit 0 (7 pass).
- `npm test -- tests/view/item-details.test.mjs`: exit 0 (13 pass).
- `npm test -- tests/view/chronicle-entries.test.mjs`: exit 0 (19 pass).
- `npx prettier --check` and `npx eslint` on the two changed TS/JS files: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`, with the new test tracked: exit 0, 0 errors.
- Not run: the full suite, `tests/quality`, the instruction-files check (the full run is the cycle's).

No check command ran longer than 15 minutes.

## Own-work check

The requirement I held most likely to be unmet: the line „Skąd” and the two chronicle entries reach what the player sees, not only the functions. Checked by the walk below; all shown.

## Walk

The change alters what a user sees (the ore's line „Skąd”). Checked on Windows 11, headless Chromium of `playwright-core`, one browser at a time, the local game over HTTPS (`scripts/local-start.mjs`), computer layout 1280×720 and phone layout 360×740 with touch. State built from the game's functions and sent by the ordinary save request: a craftsman on „Zbocze — żleb”, pickaxe in hand, the current activity one minute from its end.

| Case | By what | Verdict |
|---|---|---|
| „Odłup” taking the last use writes „Kilof pękł” in the chronicle | run screen; on the phone under the tab „Kronika” | pass, both layouts |
| „Rozłup” writes „Kilof pękł” | as above | pass, both layouts |
| „Naostrz” taking a whetstone's last use writes „Osełka pękła” | as above | pass, both layouts |
| The card of the ore says „Skąd: Odłup i Rozłup z kafelków mapy” | Wiedza, tab „Przedmioty”; on the phone in the sheet | pass, both layouts |
| side observation | | see below |

Not checked: the chronicle entries were read from the page, not judged on a screenshot (on the computer they stand below the fold of the screenshot). The wear rows „Kilof — n/30 użyć” and „Osełka — n/6 użyć” are not changed by this slice; only the pickaxe's was seen on screen, the whetstone's words were computed with `pieceWords`. The layout measure `phone-measure.js` was not run: the change adds one short value to an existing card, which wraps inside the sheet on the screenshot.

Side observations, none an error of this task:
- On the phone a script's tap right after scrolling a tile into view leaves no sheet, as the sheet closes at a scroll of the page (`knowledge-kind-tab.tsx`, as designed). The script waits for the page to settle first.
- A prepared save with the run's minute set by hand was refused by the loader as damaged; with the run's own minute it loaded. Expected of the loader's checks.

No error was found, nothing was corrected from the walk, and no requirement is left to a later slice.

Screenshots (made-up account, no address in view), commit `ef5e1342908ed1c7af1bf6f84f637fa34a4bf48b` of the public repository of screenshots, branch `loop2/wydobycie-rzemieslnika` (the only push of this slice, as `.claude/skills/loop2-play/SKILL.md` and `ui_check.md` give):

![Wiedza, the card of the ore, computer layout](https://github.com/mariusznazar/screenshots/blob/ef5e1342908ed1c7af1bf6f84f637fa34a4bf48b/loop2/wydobycie-rzemieslnika/slice34-ore-wiedza-1280.png?raw=true)

![Wiedza, the sheet of the ore, phone layout](https://github.com/mariusznazar/screenshots/blob/ef5e1342908ed1c7af1bf6f84f637fa34a4bf48b/loop2/wydobycie-rzemieslnika/slice34-ore-wiedza-360.png?raw=true)

## Choices

- Wording of the ore's line: „Odłup i Rozłup z kafelków mapy”, one line, verb labels from the data, chosen by the item's mark of extraction. Rejected: two lines, one per verb (longer card, same content). Cost if wrong: one string.
- Styleguide, rule of the words of wear: added „Kilof — 24/30 użyć” and „Osełka — 5/6 użyć”. In the rule before it (which places get a wear row) I also wrote „z bronią albo z egzemplarzem” and „ręka bez broni i bez egzemplarza”: it said only a hand with a weapon has a row, while the pickaxe in hand has one (`mainHandWords`, seen on screen). This is one sentence beyond the plan's „words of wear”. Rejected: leaving it and naming it. Cost if wrong: revert one line.

## Reaches beyond the dispatch

- `combat-line.ts` (`brokenItemWords`), `gear-lines.ts`, `character-gear.tsx` (`wearOf`), `sim/data/items.ts`, `sim/data/actions.ts`: what the entries and wear words already write.
- `knowledge-view.tsx`, `knowledge-kind-tab.tsx`, `knowledge-screen.css`, `tests/browser/local-game.mjs`, `known-game.mjs`: how to walk the screens.
- `walkthrough.md`, `ui_check.md`, `.claude/skills/loop2-play/SKILL.md` (start, phone layout, screenshot sections): the method and `AGENTS.md` require them.
- Existing tests as exemplars: `chronicle-entries`, `chronicle-loot`, `extraction-pick`, `tests/sim/extraction`, `tests/sim/whetstone`.

## Working copies

- `.runs/executor-34/` (walk and probe scripts, logs, screenshot originals) under the worktree: removed.
- `.runs/screenshots/` (clone of the screenshots repository) under the worktree: removed.
- No worktree was made and no `node_modules` installed. `.runs/local-start/` is the product's own; each start of the walk removed its directory.

## Other places that state what changed

Searched with `rg -U` over tracked files: „tiles of maps”, „z kafelków mapy”, „Toporek — 24/30”, „Wiersz zużycia”, „gathered as a”.

- Changed: the header comment and the doc comment of `itemOrigins` in `knowledge-facts.ts`; the two styleguide lines.
- Unchanged, still true: „Zbierz z kafelków mapy” in `tests/view/knowledge-facts`, `item-details`, `knowledge-card` (items that are gathered); the quotations of D-487 in tests.
- Named for the return step (outside *Change*, as the *Goal* gives): `foundations/decisions.md`, *Verification* of D-340 (entries of the break of a pickaxe and of a whetstone, about lines 13735-13748) and of D-487 (about lines 9649-9652) still say no test checks them; `tests/view/extraction-chronicle.test.mjs` now does, with a `decision:` line for each.

No code was taken over. The new test repeats the shape of a map-run fixture of its neighbours (a run on Las with ore laid by hand, as in `tests/sim/extraction.test.mjs`), with its own values.

## Unread material

- `guidelines/styleguide-browser-view.md` (1352 lines): read only the lines a search on wear, „Skąd”, „Odłup”, hatchet and flint found, lines 1130-1175 with them, not the whole file.
- The `browser-view` part of `foundations/part_map.md`: lines 3-35, as named.

## Searches not found or unclear

- No source gives the exact words of the ore's line „Skąd”; D-487 gives only which verbs it names.
