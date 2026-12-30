# Executor report — slice 13

**Status:** done with concerns

## Commit and files

`735e846becd66a0c7194b649bc6ebc4272a2049b` — feat: :sparkles: show each of those fed on the run screen and tell of them in the chronicle (added / removed)

- `src/browser/view/fed-lines.ts` 42 / 0 (new)
- `src/browser/view/fed-row.tsx` 30 / 0 (new)
- `src/browser/fed-row.css` 65 / 0 (new)
- `src/browser/index.html` 1 / 0
- `src/browser/view/world-area.tsx` 4 / 1
- `src/browser/view/chronicle-entries.ts` 22 / 1
- `src/browser/run-screen.css` 9 / 7 (comments only)
- `guidelines/styleguide-browser-view.md` 7 / 5
- `guidelines/coding-browser-module.md` 2 / 0
- `tests/view/fed-row.test.mjs` 184 / 0 (new)
- `tests/view/chronicle-fed.test.mjs` 96 / 0 (new)

## Concerns

1. `src/browser/view/scene-actions.ts`, the switch of the mage's place (near line 84): `walkToFurnace` is listed with the walks to the right edge of the scene, `walkToWanderers` is not and falls to `default: return STAYS`. The styleguide now says, as the Goal asked, that „Idź — wędrowcy” goes in the ordinary step as „Idź — piec” does; by reading the code the scene may not do so. I did not run the scene to confirm it. The file is outside my *Change*.
2. The styleguide's new bullet says that a map with those fed keeps a place free where the scene draws them, as the Goal asked. No such place exists yet in `src/browser/sim/data/scene.ts` (only `SCENE_FURNACE`), so it is a rule for a later slice.

## Checks

Memory free before the runs: 17 GB.

- `npm run build` — exit 0.
- Written first, failing (stub `FedRow` returning null): `node --test --test-concurrency=2 tests/view/fed-row.test.mjs tests/view/chronicle-fed.test.mjs` — exit 1, 11 fail, 2 pass (the two cases of a map without those fed). Failures were assertion failures except the tab case, which stopped on a TypeError on the missing row; I added `assert.ok(row)` to it afterwards.
- The same command after the code — exit 0, 13 pass.
- `node --test --test-concurrency=2 tests/view/world-area.test.mjs tests/view/world-look.test.mjs tests/view/body-row-cells.test.mjs tests/view/run-screen-phone.test.mjs tests/view/page-document.test.mjs tests/view/chronicle-entries.test.mjs tests/view/chronicle-dish.test.mjs tests/view/chronicle.test.mjs` — exit 0, 163 pass.
- Extra: `fed-row`, `chronicle-fed`, `world-area`, `run-screen` together — exit 0, 60 pass; after the last CSS change `fed-row`, `world-look`, `page-document` — 76 pass.
- `PYTHONPATH=tests/invariants python -B -m unittest tests.invariants.test_browser_view_token_values tests.invariants.test_design_token_contrast` — OK, 9 tests, also after the last CSS change.
- `python -B -m unittest tests.quality.test_function_and_file_size tests.quality.test_guideline_tables` — OK, 4 tests.
- `python -B .the-way/elements/common/foundation_check.py` — prints 2 errors: `tests/sim/data.test.mjs:186` and `tests/view/map-lines.test.mjs:83`, "the quotation stands in no binding sentence of `D-466`". The same two print on a worktree of the slice's base, so they are not this slice's. Errors it found in my two new test files were fixed before the commit.
- `python -B .the-way/instruction-files/check_instructions.py` — 0 error, 0 warn.
- `npx prettier --check` on `src/browser`, `tests/view`, `guidelines`, and `npx eslint` on the changed TS and test files — pass.
- `python -B -m unittest tests.quality.test_quality_invariants` — did not run (ImportError `format_support`: it needs `PYTHONPATH=tests/quality`); not rerun, not in my *Checks*, and no Python or shell file changed.
- Not run: `npm test`, the whole `tests/view`, `tests/sim` (rules of this computer).

## Own-work check

Requirement most likely unmet: the values stand above the tabs of the phone, before the character arrives, and fit 360 px. jsdom applies no `@media`, so I rendered the built `BodyRowCells` and `FedRow` into the game's stylesheets in headless Chromium at 360 × 700 (touch) and 1280 × 720, with `MAPS.forest` patched. Result: no sideways scroll, no text over its frame, the row starts 10 px (phone) and 8 px (computer) under the body row. The phone picture showed one value breaking its name off and the other not; I gave the name its own line in the phone layout and measured again.

## Walk and screenshot

The change alters what a user sees only on a map with those fed, and the game has none until slice 19. By the Goal the walk of both requirements (the values on the run screen, the entries of the chronicle) is left to slice 26. No walk was made and no screenshot of the running product taken; the pictures above were of a static render, were a check of my own and are removed.

## Choices (rejected way, cost if wrong)

- Word of hunger is „głoduje”, taken from `satietyNoteText`, the word at the character. Rejected: „głodny” / „głodna” from the person's data. Cost: one line in `fed-lines.ts` and two tests.
- The number is written „sytość {n} %”, cut down as the character's. Rejected: a bare „{n} %” beside the name, which does not say of what. Cost: one literal.
- A value is name, satiety, word, dish on a `panel` block with a `divider` frame, no bar, equal columns. Rejected: a copy of the body-row cell with its bar, which looks like a button. Cost: CSS only.
- Any working dish of one of those fed is shown, also one that does not slow satiety.
- The list has the accessible name „Wędrowcy”, from `FED_GROUP.name`.
- Kinds of the chronicle: a portion is `world` / `text`, hunger is `streak` / `danger` (D-344).

## Adaptations

- `src/browser/run-screen.css` is not in the *Change* list, though the Goal asks for its comments; changed there.
- No map of the game has `fed` yet (`forestCrossroads` comes later), so the tests patch `MAPS.forest`, as `tests/view/fed-header.test.mjs` does.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' ':!foundations/decisions.md' | xargs -0 rg -nU` for the phrases "body row (below)", "then the body row", "and the body row", „scena i wiersz ciała”, "longest streak in the end", "one bar of".

- Changed: `src/browser/run-screen.css` — the two comments on the bar of the end window (near 356 and 369) and two that list the parts of the world (near 26 and 57); `src/browser/view/world-area.tsx` header comment; `guidelines/styleguide-browser-view.md` — file list of the screen, the sentence on movements, the new bullets on the layout and on the values, the phone-layout bullet of the world, the two rules of the screen Mapy.
- Left, still true: `tests/view/world-area.test.mjs:240` (the order on a map without those fed), `tests/view/map-page.test.mjs:174` (Skraj lasu has one bar).

## Reach beyond the dispatch

- `src/browser/sim/fed.ts`, `data/fed-people.ts`, `run.ts` (the two events and that a portion gives no `dishReplaced`): the shape of the data.
- `view/body-row.ts`, `camp-lines.ts` (`dishWords`): words to reuse.
- `view/map-lines.ts`, `map-page.tsx`, `catalog-lines.ts`, `maps-screen.css`: the words and roles for the stale rules of the screen Mapy.
- `view/scene-actions.ts`: to check the sentence on movements.
- `tests/view/fed-header.test.mjs`, `run-screen-phone.test.mjs`, `world-area.test.mjs`, `page-document.mjs`: patterns of the tests.
- D-numbers cited by the new Mapy sentence (D-1094) come from the code's comments; I did not read that entry.

## Working copies

`.runs/executor-13/` (test logs, the edit script, the render script and pictures) and `.runs/executor-13/base` (worktree of the slice's base for the foundation check): both removed, the worktree with `git worktree remove --force` and `git worktree prune`.

## Unread material

`guidelines/styleguide-browser-view.md`, `coding-browser-module.md`, `coding.md`, `testing.md`, `src/browser/AGENTS.md`, the named passages and D-1090, D-344, D-311 were read. `body-row-cells.tsx` 1–80 and about 250–end of the component; `run-screen.css` the head and the passages changed.

## Searches not found or unclear

- `forestCrossroads` is not in `src/browser/sim` yet.
