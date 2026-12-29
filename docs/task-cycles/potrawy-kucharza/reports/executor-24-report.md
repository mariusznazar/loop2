# Executor-24 report — Slice 24 „Wiedza” tells how a dish is cooked and what it does

**Status:** done with concerns

Concerns, in short: (1) the walk used a composed game state that gives the cook and both dishes directly, not by play, so it checks the card and not the way the dish gets discovered; (2) no screenshot was taken; (3) the desktop measure flags menu-bar touch sizes, which I could not tell from before this slice; (4) some guideline files were read only in part (see "Unread material").

## Commits

- `8d72871f8` feat: :sparkles: tell how a dish is cooked and how long it works in the knowledge card (branch `task/potrawy-kucharza`, base `96c5c888a`). Commit author address is the one the repository's configuration gives (`the author's configured address`), checked with `git log --format='%h %ae'`.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/knowledge-facts.ts` | 24 | 3 |
| `tests/view/knowledge-facts.test.mjs` | 25 | 0 |

What changed:
- `itemOrigins`: a dish (an item with a `dish` row) gets the line `Skąd: Ugotuj (<pieces>) przy płonącym ognisku`, the pieces read by `priceText(actionPrice("cookDish", {}, id))`. It comes after the „Wytwórz” line and before the creature-loot line.
- New `dishParts`, placed in `itemBaseValues` after the food parts and before the gear parts: `działa <minutes> min` and `zwalnia spadek sytości o <percent> %` (satiety) or `zwalnia stygnięcie ciała o <percent> %` (cooling).
- File header comment updated to mention the „Ugotuj” origin (D-1023).
- Test: one new case `a dish says it is cooked of its pieces at a burning campfire, and its base values give how long it works and by how much it slows`, with the two dishes written out as literals and decision lines quoting D-1023.

## Checks run (command and exit code)

| Check | Result |
|---|---|
| `npm run build` via `heavy.py` (before the code change) | exit 0 |
| `node --test tests/view/knowledge-facts.test.mjs`, written first, before the code | exit 1: the new dish case fails with `AssertionError`, actual `[]`, expected `['Skąd: Ugotuj (3 jagody) przy płonącym ognisku']`; the other 8 pass |
| `npm run build` via `heavy.py` (after the change) | exit 0 |
| `node --test --test-concurrency=2 tests/view/knowledge-facts.test.mjs tests/view/knowledge-card-facts.test.mjs tests/view/knowledge-card.test.mjs tests/view/knowledge-lines.test.mjs` | exit 0, 40 tests, 40 pass, 0 fail (`.runs/executor-24/focused.txt`) |
| `npx prettier --check` on the two changed files | exit 0 |
| `npx eslint` on the two changed files | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py`, after the commit | exit 0, output `0 errors` |

Not run:
- `npm test` — not run, per the cycle's rule that the full gate is not run on this computer.
- The size-rule test (`tests/quality/test_function_and_file_size.py`) — not run. My attempt at the size-rule ESLint run with the wrong invocation exited 2 (no files matched), so it did not run. By reasoning only: the file is 244 lines against the 800-line limit, and no function in it is near 200 lines.
- `python -B .the-way/instruction-files/check_instructions.py` — not part of this slice's checks; not run.

## Walk of the Goal in the running game

Judgement: the change alters what a user sees in Wiedza, so the walk applies.

Setup: local game started with `npm run local`. An account was made through the login card. A state was composed by `.runs/executor-24/compose-dishes.mjs` (copy in `reports/executor-24-compose-dishes.mjs`): a character with the cook archetype added to the Understanding, and both dishes added to `understanding.items` directly. The state was sent with the page's own save request (`PUT /api/saved-game`, answered `200 {"revision":1}`), then the page was reloaded. The state was loaded through `loadSavedGame` before sending (`loaded: ok`).

| Case | By what | Verdict |
|---|---|---|
| Zupa jagodowa card: „Skąd” reads `Ugotuj (3 jagody) przy płonącym ognisku` | browser at 1280×720, Wiedza → Przedmioty → zupa, page text read with `innerText` | checked, correct |
| Zupa base values read `+50 % sytości · jedzenie 5 min · działa 180 min · zwalnia spadek sytości o 50 %` | same | checked, correct |
| Gorący wywar z mchu card: „Skąd” reads `Ugotuj (3 mchy) przy płonącym ognisku` | browser at 360×740 (phone), card sheet opened by tap; `innerText` read | checked, correct. Not read at 1280 px |
| Brew base values read `+10 % sytości · jedzenie 5 min · działa 240 min · zwalnia stygnięcie ciała o 25 %` | same as above | checked, correct |
| Phone layout, zupa sheet open | `phone-measure.js` at 360×740 with touch | no side scroll, no text over its frame; touch flags only for page items behind the backdrop layer (`over-screen-layer`, expected while a sheet is open) |
| Phone layout, brew sheet open | same | same result |
| Phone layout, bare Wiedza screen (sheet closed) | same | clean: no side scroll, no text over frame, no touch flags |
| Desktop 1280×720, zupa card open | `phone-measure.js` at 1280×720 | no side scroll, no text over frame; touch flags on menu-bar items („Siedziba”, „Mapy”, „Programy”, „Wiedza”, „Konto”) and their size below 48 px. This slice does not touch the menu bar. Whether the flag predates this slice is **do not know**: I did not run the base |
| Screenshot of the dish card | none taken | unchecked: `ui_check.md` asks for one; I did not settle the place the foundation keeps screenshots, so none was kept. The verdict rests on the page text and the measure |
| Other entries unchanged („berry”, „driedBerry”, „club”, „stick”, „stoneHatchet”, `campfire`, etc.) | not walked in the browser: the composed state has no other items; checked by unit tests of the existing cases | checked by tests only; all pass in the focused run |
| Cooking itself in the camp or on the map | not in this slice's Goal | left to other slices |
| Side observation: the page logs one `401` at load (`/api/account`) | browser console | expected: the page's own account probe before sign-in; not a defect |

Stopping: `npm run local:stop` ended one start. The browser session was closed and `.playwright-cli/` removed. No `.playwright-mcp/` or `.runs/screenshots/` files were made.

## Choices made

1. Order of the origin line: after „Wytwórz”, before loot, following the order in D-487's list. Cost if wrong: a reordering of one line in the card; no test changes except the expected lists.
2. Dish parts in base values come after the food parts and before the gear parts. Cost if wrong: order only.
3. Wording of the slowdown: `zwalnia spadek sytości o 50 %` and `zwalnia stygnięcie ciała o 25 %`, following the task's wording „satiety falls 50 % slower” and „the body cools 25 % slower”. Rejected: `wolniej o 50 %` alone, since it does not say what slows. Cost if wrong: Polish wording a human may want to reword; the test literals hold it.
4. The pieces read through `actionPrice("cookDish", ...)`, the same source as the price on the camp action, rather than from `dish.of` directly. Cost if wrong: none seen; both give the same pieces.

## Own-work check (section 3)

- Requirement most likely unmet: the „Skąd” line for a dish could show the wrong pieces, or be missing for `mossBrew`.
- Check: the new test (literal expected lines for both dishes) and the browser read of both cards.
- Shown: the new test failed before the code and passes after; both cards in the browser show the right lines.

## Other places that state what changed

Search: I looked for the lines of Wiedza that state the ways an item comes from and the base-value line, in `foundations/` and `guidelines/`. Results:

- `foundations/decisions.md:9487` — **D-487**, the sentence "Where an item comes from — gathered from the tiles of maps by „Zbierz”… made by „Wytwórz” from the pieces of its recipe, left as the loot of a beaten attack by a creature …". It lists the ways an item comes from and does not list „Ugotuj” on a campfire. **Named, not changed**: it is a foundation entry outside my Change, and foundation entries are written only through the-way skills. The orchestrator should decide whether a skill amends it. The new test quotes this sentence unchanged; the quote still matches the decision as it stands.
- `guidelines/styleguide-browser-view.md:1133` — the line on the Wiedza item card (split at the first colon into name and value). Still true for the new lines; no change needed.
- D-416 (`foundations/decisions.md:5146`) — general rule for the card's facts; still true; no change needed.

Nothing else in the repository states the origin or base-value lines as a list.

"Other places that state what changed" also holds: no repeat of code was taken over by this change; `itemOrigins` and `itemBaseValues` stay the only places that build these lines.

## Reaches beyond the dispatch

- `src/browser/sim/data/items.ts` (the `dish` type at about lines 35–36 and 103–112), `src/browser/sim/data/item-rows-dishes.ts` (whole), `src/browser/sim/data/actions.ts` (`cookDish` at about lines 505–516, `cooks` at about 143–144), `src/browser/sim/program.ts` (`actionPrice`, about line 243, and the `cookDish` case at about line 298), `src/browser/view/item-target-pick.ts` (`priceText`, about line 44) — to learn the dish data and the price source.
- `src/browser/sim/understanding.ts` (about lines 870–900, the reveal logic), `src/browser/sim/game.ts` (`createCharacter`, about line 358), `src/browser/sim/saved-game.ts` (`loadSavedGame`, about line 2343) and `.claude/skills/loop2-play/compose-state.mjs` — to compose the walk state.
- `src/browser/view/knowledge-entry.ts` — to see how the screen is entered.
- `foundations/decisions.md` D-425 (lines 898–902) and `tests/quality/eslint-size-rules.mjs` (header) — to read the size thresholds.
- `the task's note in the author's backlog`, read because the user's rules require it before writing a script; the composer script was written after it.

## Each working copy

- No git worktree was made.
- `.playwright-cli/` (the browser session folder) — removed.
- `.runs/executor-24/` (ignored by git) is kept, with the logs (`focused.txt`, `foundation.txt`, `local.log`, `local2.log`, `size.txt`), the composed state (`state.json`), the save helper (`send-state.js`) and the composer (`compose-dishes.mjs`). The reports copies are in `reports/executor-24-focused.txt`, `reports/executor-24-foundation.txt` and `reports/executor-24-compose-dishes.mjs`. The rest stays because the walk evidence refers to it.

## Unread material

Read whole: the slice section of the handoff's Read list is covered except as noted below. Specifically read whole: `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`, `reports/common.md`, `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, `src/browser/view/knowledge-facts.ts`, `src/browser/view/knowledge-card-facts.ts`, `tests/view/knowledge-facts.test.mjs`, `.claude/skills/loop2-play/SKILL.md` lines 31–115, 116–175, 391–465, 756–772.

Not read whole or not read:
- `guidelines/styleguide-browser-view.md` (1372 lines): only searched; read lines 669, 1133 and 1239–1250 by search results. **Not read whole.**
- `guidelines/coding-browser-module.md`: read whole (it was in the list).
- `.claude/skills/loop2-play/SKILL.md` lines 176–256 (the rest of the phone-layout section and its checks): **not read**.
- `.runs/task-cycles/potrawy-kucharza/task.md`: read lines 20–44 (the Goal, the To-do items 1 and 2 and the lines after). Not read in full.
- `foundations/decisions.md`: D-1023 (lines 7685–7704) read whole; D-487 read in part (line 9487 and its verification lines); D-425 read as an excerpt.
- `.claude/skills/loop2-play/SKILL.md` line 116–175 read, but the section "Operate the game with Playwright CLI" was read at lines 31–115 only.

## Searches not found or unclear

- None that were not reported above. The D-487 list (see "Other places") is named, not found-and-changed.
- The guideline files in "Unread material" were not read in full; a reviewer may want that done before merge.
