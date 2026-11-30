# Executor report — Slice 19: the section of credits names the fox, and its test the new things

**Status:** done with concerns

**Commits** on `task/kamien-i-tluk` (base `ac5a4000`), slice range `ac5a4000..93aa6a0c`. Nothing pushed.

- `6056e418` — the slice (the credit names the fox; the test follows the data).
- `93aa6a0c` — second commit, as the coordinator asked: the bear pack's `changes` text names the changes to the fox's frames.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/credits.ts` | 9 | 3 |
| `tests/view/icons.test.mjs` | 45 | 6 |

Total over the slice: 2 files, 48 insertions, 13 deletions.

Second commit alone: 2 files, 3 insertions, 2 deletions. The bear pack's `changes` is now `zmienione (wycięte klatki; klatki ugryzienia i śmierci lisa złożone z przestawionych albo odwróconych klatek chodu)`, in `credits.ts` and in the test's expected line. The wording follows the executor-18 report: the bite is walk frames 1, 3, 1, 3 reordered, the death is walk frames turned upside down.

## What the slice does

- `src/browser/view/credits.ts`: the bear's pack line of `PACK_CREDITS` is renamed from „Niedźwiedź” to „Niedźwiedź i lis”. The fox files come from the same pack as the bear (`[LPC] bears, deer, lions and more`, CC BY 4.0, per D-271 and the base commit's message), so no new pack line was needed. The doc comment above `PACK_CREDITS` now names the fox.
- `tests/view/icons.test.mjs`, following the data:
  - `ITEM_ICONS`: added kamień (rock), sznur (rope-coil), tłuk (wood-club) before opatrunek; 5 → 8 entries.
  - `ACTION_ICONS`: „Uderz — patyk” → „Uderz” (the strike action's label in `actions.ts` is now „Uderz”); added „Napraw” (auto-repair) at the end.
  - `CREATURE_ICONS`: added lis (fox-head) after niedźwiedź.
  - `PACK_LINES[2]`: „Niedźwiedź i lis: …” (the bear pack line now names the fox).
  - `PACK_OF_SPRITE`: added `fox-bite.png`, `fox-death.png`, `fox-idle.png`, `fox-run.png` → `[LPC] bears, deer, lions and more`.
  - The bear test now expects „lis” after it; new test: the fox's line by Lorc, after the bear's and before the archetype's; new test: the fox's data names `fox-head.svg` and its title, and the file exists.

## Failing run on the base (before the change)

Command: `npm test -- tests/view/icons.test.mjs` on `ac5a4000`, exit 1. Result: 45 tests, 32 pass, **13 fail**. The failures were the section-count and line-content tests (`32 !== 27`, `8 !== 3`), the packs-table test (`files of assets/sprites with no pack assigned in PACK_OF_SPRITE`: the four fox files), and the links test. They were failing since Slice 3, as the Goal says.

## Checks run after the change

| Check | Command | Exit |
|---|---|---|
| Icons test file | `npm test -- tests/view/icons.test.mjs` | 0 (47 tests, 47 pass, 0 fail) |
| Icon credits invariant | `npm test -- tests/invariants/test_icon_credits.py` | 0 (3 tests OK) |
| Sprite invariant | `npm test -- tests/invariants/test_loop2_container_sprites.py` | 0 (1 test OK) |
| Icon file content invariant (also names sprites) | `npm test -- tests/invariants/test_icon_file_content.py` | 0 (2 tests OK) |
| Type check | `npm run typecheck` | 0 |
| Linter | `npx eslint src/browser/view/credits.ts tests/view/icons.test.mjs` | 0 |
| Formatter | `npx prettier --check` on the two files | 0 |

Not run: the full `npm test` (the handoff reserves it for the cycle). The sprite invariants list: the only files in `tests/invariants/` that concern sprites or icon credits are `test_loop2_container_sprites.py`, `test_icon_file_content.py` and `test_icon_credits.py`; all three were run.

**Invariant test seen failing once:** the `sprite-credits` test in `icons.test.mjs` (`each PNG file ... assigned to one of the four packs`, and the three-line pack test) failed on the base as shown above and passes now.

## Own-work check (`SKILL.md` section 3)

- Requirement most likely unmet: the section shows the fox and the pack's credit with the fox named, and the credit's text for the bear pack changed, so the rendered section must show the new text.
- Check: the running product's login card, the „Autorzy grafiki” list, read through the DOM.
- Result: all 32 list items shown; `kamień`, `sznur`, `tłuk`, `Napraw`, `lis: „Fox head icon”, Lorc, …` and `Niedźwiedź i lis: „[LPC] bears, deer, lions and more”, tapatilorenzo, opengameart.org, CC BY 4.0, zmienione (wycięte klatki)` are all present and in the order the test expects.

## Walkthrough (`walkthrough.md`)

The change alters a line the user sees (the „Autorzy grafiki” list on the login card). Walk performed:

- Way to the product: `npm run local` (started in the background, address `https://127.0.0.1:58342`), then `playwright-cli open` on that address, then one `eval` that opened the first `<details>` on the card and read its `<li>` texts.
- Case 1 — the list shows the new items, actions and creatures (kamień, sznur, tłuk, Napraw, lis): **as required** (checked in the browser, Chromium through Playwright CLI, desktop-size default window).
- Case 2 — the bear pack line reads „Niedźwiedź i lis”: **as required**.
- Case 3 — the fox's line sits after „niedźwiedź” and before „Mag żywiołów”: **as required**.
- Not checked: the phone-size layout (the credits list has no layout rule in this slice); the Siedziba copy of the section (it renders the same component, so the same text); a screenshot was not taken because nothing is shown to the human. The local start is stopped (`npm run local:stop`: "Local starts stopped: 1").
- Side observation: none.

## Resolved: the pack's `changes` text now names the fox's changed frames

The concern in the first return was that the bear pack's `changes` text named only the cut frames, while the fox's bite and death frames are changed. The coordinator confirmed it (CC BY 4.0 asks that modifications be indicated), and the second commit `93aa6a0c` fixes it. The line now reads, in full: `Niedźwiedź i lis: „[LPC] bears, deer, lions and more”, tapatilorenzo, opengameart.org, CC BY 4.0, zmienione (wycięte klatki; klatki ugryzienia i śmierci lisa złożone z przestawionych albo odwróconych klatek chodu)`. The test's expected line follows it, and the rendered section was not re-checked in a browser after this wording change (the text is the same component's output, checked by the test).

## Choices made

- Name of the merged pack line: „Niedźwiedź i lis” (rejected: „Niedźwiedź, lis”, and a new pack line for the fox — the fox is in the bear's pack, so a new line would credit the same pack twice).
- `ACTION_ICONS` label for the strike icon: „Uderz” (as the data now names it), not the old „Uderz — patyk”. Cost if wrong: none; the test follows `actions.ts`.

## Reach beyond the handoff

- `src/browser/view/credit-lines.ts`, `src/browser/view/credits-section.tsx` — to confirm how the section is built from the data (the test reads it through `CreditsSection`).
- `src/browser/sim/data/actions.ts`, `items.ts`, `creatures.ts`, `resources.ts` — to read the labels, icons and order the test lists.
- `README.md` point 2 — to confirm the four fox files and their pack (already present).
- `foundations/invariants.md:1308-1314` (sprite-credits) and D-271 (`foundations/decisions.md:5230-5350`) — read whole.
- `tests/quality/eslint-size-rules.mjs` and D-425 — checked the file-size limit: it does not cover `tests/` files, and `credits.ts` is 251 lines, so no move was needed.
- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md` — read whole (the walk above).
- `.claude/skills/loop2-play/SKILL.md` — read the start and browser sections for the walk.
- `tests/invariants/test_icon_credits.py` — read its header and the title/author tables.

## Second round of checks (after the wording fix, commit `93aa6a0c`)

| Check | Command | Exit |
|---|---|---|
| Icons test file | `npm test -- tests/view/icons.test.mjs` | 0 (47 of 47 pass) |
| Icon credits invariant | `npm test -- tests/invariants/test_icon_credits.py` | 0 (3 OK) |
| Sprite invariant | `npm test -- tests/invariants/test_loop2_container_sprites.py` | 0 (1 OK) |
| Icon file content invariant | `npm test -- tests/invariants/test_icon_file_content.py` | 0 (2 OK) |
| Type check | `npm run typecheck` | 0 |
| Linter | `npx eslint src/browser/view/credits.ts tests/view/icons.test.mjs` | 0 |
| Formatter | `npx prettier --check` on the two files | 0 |

The local game was stopped in the first round (`npm run local:stop`, "Local starts stopped: 1") and no process was left running.

## Working copies

No worktree was made. The walk's files were removed: the log directory `.runs/executor-19/` (text outputs of the check runs, both rounds; its useful content is in this report) and the Playwright session folder `.playwright-cli/` were removed. The second round's log directory was removed too. The Playwright session was closed. `.playwright/` (the product's tracked config directory) was not touched. The local start's database under `.runs/local-start/` stays until the next start, as the product's skill describes.

## Unread material

- `.runs/task-cycles/kamien-i-tluk/task-frozen.md` line 39 — read as quoted in the handoff, not the file itself. The Goal and the handoff's quotation match the plan; no other passage was needed.
- `foundations/part_map.md:3-32` — not opened; the slice's Change list is two files, both in browser-view and tests, and the handoff names the part.
- `guidelines/styleguide-browser-view.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md` — read whole (in chunks, since each exceeds the read limit in one call).

## Searches not found or unclear

- A reference to „Niedźwiedź” in the styleguide's text (line 1575) — it describes a map name, not the credit line; no change needed.
- No other test or source reads the old credit name „Niedźwiedź”; grep found none besides the two files changed.
