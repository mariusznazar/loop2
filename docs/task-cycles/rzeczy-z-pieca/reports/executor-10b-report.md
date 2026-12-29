# Report — slice 10b (extraction and sharpening draw the pickaxe in the hand)

**Status:** done

## Files and commit

Commit `37e36518` "feat: :sparkles: draw the pickaxe in the hand at extraction and sharpening" (not pushed).

| File | + | - |
| --- | --- | --- |
| `src/browser/view/scene-figure.ts` | 3 | 1 |
| `src/browser/sim/data/movements-doings.ts` | 4 | 1 |
| `tests/view/held-iron-pickaxe-work.test.mjs` (new) | 70 | 0 |
| `tests/view/drawings-list.test.mjs` | 1 | 0 |

## Choices and adaptations

- `scene-figure.ts` instead of the planned `scene-movement.ts` (small mismatch). „Odłup” and „Rozłup” target a material, so only the gear says which pickaxe is held, and the movement choice does not get the gear. `askedOf` already gets the wielded weapon and knows `posedAs`: a thing a movement holds that the wielded one is posed as is now drawn as the wielded one. Rejected: passing the gear through `movementNow`/`figureMovement` and its callers, or carrying the tool in the doing. Cost if wrong: any future movement holding `pickaxe` in a hand also shows the wielded iron pickaxe.
- „Naostrz” targets the item, so it has its own data row `ironPickaxe` in the plays; without it the iron pickaxe was sharpened as a hatchet. Rejected: a row naming `pickaxe` and relying on the swap. Effect: the drawings page gets a row „Naostrz · żelazny kilof”.
- `drawings-list.test.mjs`: the list of row labels gained that row. The expectation changed because the data now play one more movement, which the task asks for (item 9).

## Checks

- Written first, failing: `npm test -- tests/view/held-iron-pickaxe-work.test.mjs` (through the queue): tests 2, fail 2, each on its assertion (`held-pickaxe.png` for the iron one at „Odłup”; `held-hatchet.png` at „Naostrz”). Exit code not captured, the output was piped to `tail`.
- Same command after the change: tests 2, pass 2 (exit code not captured, piped).
- `node --test --test-concurrency=2` over doing-movements, scene-movement, held-things, scene-figure, scene-pictures, furnace-work, drawings-list, drawings-page, drawings-motion and the new test (tests/view, after the build above, through the queue): 156 tests, 155 pass, 1 fail ("the names of the present data label the groups and their motions", the new drawings row). Covers the plan's `doing-movements` and `scene-movement` checks.
- `drawings-list.test.mjs` after the fix: 35 pass, 0 fail.
- `npm run typecheck`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py` (new test already `git add`ed): 0 errors, exit 0.
- `npx prettier --check` and `npx eslint` on scene-figure.ts, movements-doings.ts and the new test: exit 0.
- `node tests/quality/eslint-size-rules.mjs`: 0 over a threshold, exit 0.
- Not run: the full suite (CI).

## Own-work check

Requirement most likely to be missed: "a character with the pickaxe looks as before", and both tools at all three actions. The new test asserts, per image, exactly `held-pickaxe.png` for the pickaxe and `held-iron-pickaxe.png` for the iron one, for both archetypes: pass.

## Walk through the running product

`npm run local` (https://127.0.0.1:49990), Windows 11, headless Playwright CLI (Chromium), computer layout 1280x720. States composed with the simulation's functions (a craftsman on „Zbocze — żleb”), sent by the save request, frames of the scene read by eye (the scene is a canvas, so there is no page state to query for the picture).

| Case | By what | Verdict |
| --- | --- | --- |
| „Odłup — Ruda” with the pickaxe: thin pickaxe swung, as before | scene frames | pass |
| „Odłup — Ruda” with the iron pickaxe: iron head swung | scene frames | pass |
| „Rozłup — Ruda” with the pickaxe | scene frames | pass (unworn tool; with wear 20 the rule does not run, too few uses left, which is the game's rule) |
| „Rozłup — Ruda” with the iron pickaxe | scene frames | pass |
| „Naostrz — Kilof”: pickaxe over the whetstone | scene frames | pass |
| „Naostrz — Żelazny kilof”: iron pickaxe over the whetstone, not a hatchet | scene frames | pass |
| Side observation | console errors | none (0 errors) |

**What I did not check:** the elemental mage in the browser (only the craftsman was walked; the unit test covers both), the phone layout and reduced motion (the change picks a picture, not a layout or a timing), the drawings page in a browser (its row list is covered by the test). No error outside the task's scope was seen. No requirement left to a later slice.

## Other places that state what changed

Searched: `posedAs`, `pickaxe` in `src/browser`, „Naostrz · kilof” over the repository, `iron pickaxe` / „żelazny kilof” in the decision log, the skills and README.

- Changed outside the plan's *Change*: `tests/view/drawings-list.test.mjs` (row list).
- Named only, outside my *Change*: `src/browser/sim/data/figures.ts`, the comment of `HeldThing.posedAs` says the thing takes the other's poses; it does not say that it is now also drawn where a movement holds the other one. Not false, but incomplete.
- D-720 „works at with the pickaxe of its main hand” stays true.

## Reaches beyond the dispatch

`worn-layers.ts`, `held-things.ts`, `scene-picture.ts`, `scene-timeline.ts`, `scene-memory.ts`, `scene-round.ts`, `scene-fight-frame.ts`, `scene-pictures.ts` (passages), to find where the gear meets the movement; `program.ts`, `mending.ts`, `items.ts` (passages), to see what „Naostrz” and „Odłup” take; D-425 for the size rule; `tests/browser/known-game.mjs` and sim test fixtures to compose the walk's states.

## Working copies

`.runs/executor-10b/` (compose script, states, frames): removed. The local start was stopped and the browser session closed; `.playwright-cli/` and `.runs/local-start/` are the tools' own files.

**Unread material:** `scene-actions.ts`, the guidelines, D-540, D-711, part map lines and the play skill's lines 1-115 were read. Named by the repository's instructions for this part, not by the dispatch: `src/browser/AGENTS.md` was read whole after the commit (the change writes no design value); of `guidelines/styleguide-browser-view.md` (144 kB) only the headings, the lines matching scene and drawing words and the section "The drawings page" were read, and nothing found there speaks against the change.

**Searches not found or unclear:** none.
