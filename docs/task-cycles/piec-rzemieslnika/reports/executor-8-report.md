# Executor of slice 8 — the icons of the furnace and of the sword

- **Status:** done with concerns (six sword-drawing tests fail on the base and after; two title facts are missing from the foundation)

## Files and commits

Commit `cf0dc399` (feat: add the icons of the furnace and the sword and credit them). 43 lines added, 8 removed.

| File | Change |
| --- | --- |
| `assets/icons/furnace.svg` | new, +1 |
| `assets/icons/broadsword.svg` | new, +1 |
| `src/browser/sim/data/icon-credits.ts` | +10, the two credits |
| `src/browser/view/credit-lines.ts` | +4 -2, `FURNACE` after the extinguished campfire (outside *Change*) |
| `tests/view/icon-credits.test.mjs` | +4, titles and authors |
| `tests/view/icons.test.mjs` | +23 -6, titles, sword and furnace lines, a test of the furnace line |

The titles „Furnace icon” (Delapouite) and „Broadsword icon” (Lorc), CC BY 3.0, were read on the icons' own pages on 2026-12-28 (`https://game-icons.net/1x1/delapouite/furnace.html`, `https://game-icons.net/1x1/lorc/broadsword.html`). Both match `data/furnace.ts` and the sword's row, so neither was corrected. The two source files in the main checkout are byte-identical with `delapouite/furnace.svg` and `lorc/broadsword.svg` of game-icons/icons at `ICON_SOURCE_COMMIT`, so the comment on that constant stays true. They were read only.

## Checks

| Command | Exit | Note |
| --- | --- | --- |
| `npm test -- tests/view/icons.test.mjs` before the code | 1 | written first; failed for no credit for broadsword and the missing furnace line |
| `npm test -- tests/view/icon-credits.test.mjs` before the code | 1 | `credit-lines: no credit for the icon broadsword` |
| `npm test -- tests/view/icons.test.mjs` | 0 | 58 pass |
| `npm test -- tests/view/icon-credits.test.mjs` | 0 | 3 pass |
| `npm test -- tests/view/login-card.test.mjs` | 0 | 27 pass |
| `npm test -- tests/view/page-screens-by-address.test.mjs` | 0 | 23 pass |
| `npm test -- tests/view/headquarters-screen.test.mjs` | 0 | 69 pass |
| `python -B -m unittest tests.invariants.test_icon_file_content` | 1 | mismatch in the plan: the module form cannot import `loop2_invariant_support`; the test did not run this way |
| `npm test -- tests/invariants/test_icon_file_content.py` | 0 | 2 tests; used in place of the line above |
| `npm test -- tests/sim/content-identifiers.test.mjs` | 0 | |
| `npm test -- tests/quality/test_function_and_file_size.py` (heavy queue) | 0 | |
| `npx prettier --check`, `npx eslint` on the four changed TS/JS files | 0, 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `node --test --test-concurrency=2 "tests/view/*.test.mjs"` (heavy queue, on the built tree) | tests failed: 4242 pass, 6 fail | all six fail on the base too, see below |

The full gate was not run (the cycle's).

### Tests that fail, on the base too

Run in a worktree of `02f82179`; same names, same counts.

- `tests/view/fight-coverage.test.mjs`: 2 („an action that strikes, throws or heals has the picture…”, „each thing an action of a fight is done with has a drawing…”).
- `tests/view/held-things.test.mjs`: 1 („every item that can strike has its row among the held things”).
- `tests/view/weapon-hand.test.mjs`: 3 (the two „no weapon in the hand of the …”, „a weapon thrown or struck with leaves the face free…”).

Guess, not verified: they wait for the drawing of the sword in the hand, a later slice. The 98 page tests that threw `no credit for the icon broadsword` are no longer among the failures of `tests/view`.

## Own-work check

Requirement most likely unmet: the furnace stands right after the extinguished campfire, which no file of *Change* could give, since the order lives in `credit-lines.ts`. Check: the new test of `icons.test.mjs` plus a reading of the running page. Both showed the line „piec: …” one place after „ognisko wygasłe: …”.

## Walk through the running product

Altered for the user: two more lines in „Autorzy grafiki” (login card and Siedziba), and two icon files served. Checked on Windows 11, headless Chromium through Playwright CLI, `npm run local` at `https://127.0.0.1:65453`.

| Case | By what | Verdict |
| --- | --- | --- |
| Login card: the section unfolds; „piec” right after „ognisko wygasłe”, „miecz” right after „nóż z kła”, with title, author, licence and change | page read | pass (79 lines, miecz visible) |
| The two source links lead to the icons' pages | hrefs read | pass (hrefs equal the two pages; the links were not followed) |
| The window over Siedziba shows the same two lines | page read, new account `agent@example.test` | pass |
| `/icons/furnace.svg`, `/icons/broadsword.svg` are served and draw as light shapes with no background, beside campfire and pickaxe at 96, 34 and 18 px | fetch and a screenshot of images laid on the page | pass (200, `image/svg+xml`) |
| Side observation | console | only the ordinary 401 of the account request before sign-in |

What I did not check: the phone layout of the longer list (no browser run of it); the two icons inside the screens of the game that will draw them (the sword in the chest, the furnace on the map), which need states or screens beyond this slice; the screenshot was looked at and is not shown, and no copy was kept or pushed.

## Other places that state what changed

Searched: „extinguished campfire … then”, „campfires'”, „three weapons”, Polish forms of the order of the campfire lines, `credit-lines`.

- Changed: the doc comment of `src/browser/view/credit-lines.ts` (outside *Change*); the comments and a test title in `tests/view/icons.test.mjs`.
- Named, not changed, outside *Change*: `foundations/invariants.md`, invariant `icon-credits`, *Rests on* lists a `game-icons-<file>-title` fact per icon, and `foundations/environment_facts.md` has none for `furnace` or `broadsword`. The comments of both tests say the titles are quoted by those facts, which is not yet true for these two. Sources to record: the two pages above, heading, read 2026-12-28.
- Left: `tests/sim/catalog-loot-weapons.test.mjs` says „three weapons” of the catalog's three, which stays true.

## Reaches beyond the dispatch

- `src/browser/view/credit-lines.ts`, `credits-section.tsx`: where the order of the section is decided.
- `.claude/skills/loop2-play/SKILL.md`, `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: the walk.
- `foundations/environment_facts.md` (title facts) and `foundations/invariants.md` `icon-credits`, by search.
- `plan.md`, searched by words only (the icon file names, „environment fact”, „title”), for whether another slice records the facts; the search showed this section and the line of names, and no such entry.
- The raw files of game-icons/icons at the pinned commit, to verify the source comment.

## Choices

- Credits in `sim/data/icon-credits.ts`, not in `view/credits.ts` (which stayed unchanged): both file names name a thing of the content, as `ore` and `pickaxe` do. Rejected: rows in `credits.ts`; cost if wrong: two rows to move.
- `credit-lines.ts` changed although *Change* does not list it (small mismatch, adapted): without it the furnace gets no line.

## Working copies

- `.runs/executor-8/base`, a worktree of `02f82179` with a junction `node_modules` to the task worktree's: junction removed first, then `git worktree remove --force` and `git worktree prune`.
- `.runs/executor-8/` (logs, scripts, downloaded source files under `dl/`) and `.playwright-cli/` (screenshot, walk script): removed.
- `.runs/checks/executor-8-console.txt` stays until the end of the cycle, as the play skill gives.

## Unread material

`guidelines/styleguide-browser-view.md`: the role table and the lines a search for icons and credits found, not the whole. `guidelines/coding.md`, `testing.md`, `coding-browser-module.md`, `coding-content-data.md`, `src/browser/AGENTS.md`: read. `tests/view/icons.test.mjs`: lines 60-510 and the searched places.

## Searches not found or unclear

- No environment fact `game-icons-furnace-title` or `game-icons-broadsword-title` in the foundation.
- The command `python -B -m unittest tests.invariants.test_icon_file_content` of the slice's *Checks* does not import.
