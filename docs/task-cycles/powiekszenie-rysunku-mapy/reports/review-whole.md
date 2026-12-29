FAIL 54455f7043d2b99f951883e9f00c5e13859ed943

Whole change, `76717179d62f998354947cd0efbed518bc73316f..54455f7043d2b99f951883e9f00c5e13859ed943`, one commit. No plan, so no finding comes from a slice.

The product behaves as D-1100 says in everything I ran in a real browser. The one blocking finding is a missing test, not a fault of the screen.

## Findings

### Important (blocking)

**1. No test holds that leaving the screen of a map run closes the window of the large map.**

- **Place:** `src/browser/view/run-entry.ts:316` (`runScreen.leave();`); `tests/view/map-window.test.mjs`, the case "leaving the screen" (line 252) and line 282.
- **What is wrong:** D-1100 says the window "closes too when the player leaves the screen of the map run". The window is drawn over the page and not in the screen, so hiding the screen does not hide it: that single call is what closes it. The tests call `game.screen.leave()` on the screen themselves, so they show that the method works and not that the game calls it. *Verification* of D-1100 does not name this part as unchecked (WAY-419).
- **Evidence:** I removed the line in a working copy.
  - 36 test files of `tests/view` ran: `map-window.test.mjs` and every file that names `createGameView` or `run-entry` or uses `page-setup.mjs`. All 398 tests passed.
  - `tests/browser` holds no mention of „Powiększ” or of the window.
  - In Chromium, with the line removed and the game rebuilt, the window stayed open over the screen Mapy after the browser's back, with its tile still marked, and still stood after forward. With the line in place it closed and left no mark.
- **Why it matters:** the call can be lost in any later change of `run-entry.ts` with every test green, and the player then has a window of a map run over another screen.
- **What would settle it:** a test that opens the window in the game made by `createGameView` (or the page), goes to another screen by its address, and reads that the window is gone.
- **Kept beside this report:** `review-whole-wiring-probe.txt` (commands and output), `review-whole-acts-probe.test.mjs` (the browser probe).

### Minor

**2. The comment of the new phone block does not name D-396.** `src/browser/run-screen.css:1597-1602`. The styleguide's rule of the two layouts asks each `@media (width < 1280px)` block for a comment naming D-396, the source of the 1280 px threshold. This one names D-1100 alone. Within the task; one word. Some older blocks of the file lack the name too, which is outside the task.

### Out of scope

**3. Hints of the tutorial can stand over the window of the map.** The author reported it. It comes from how the hints are layered over every block, not from this change. I did not reproduce it.

## Suspicions checked and dropped

- **The drawing jumping under the cursor as the line of a tile changes length.** Measured by hovering every tile, half of them revealed, on `forestPack` and `forestRavine` (6 resources, the longest line in the game), `slopeLong` (6 x 6) and `forestEdge`. The drawing kept 479.8 px at 1280 x 720 and 767.8 px at 1920 x 1080, the line stayed 21 px high, and nothing overflowed.
- **The phone drawing pushing the line off the screen.** Bar of tabs, drawing and the tallest line together need 367 px at 360 x 740 and at 360 x 640, at most 636 px at 700 x 800, and at most 1127 px at 1279 x 1300. They fit in each, with the line wrapped to two lines at 360 px.
- **The other ways of closing and the focus.** In Chromium: Escape returns the focus to „Powiększ” and leaves no mark; a click on „Wznów” outside closes the window and resumes the run; the change to the phone layout closes it, it does not come back at 1280 px, and the focus goes to the screen; the clock goes on with the window open.

## Declined to judge

- Icons in the large drawing are not whole multiples of 16 px (D-512). The small drawing already scales them, and D-1100 asks for a drawing as large as the window lets it be.
- Order of the imports in `run-screen.tsx` and the length of reflowed comment lines: ESLint and Prettier pass.

**Parts neither checked nor named:** D-1100, "it closes too when the player leaves the screen of the map run": the call from the game to the screen (finding 1).

**Checks the product gives this review:**

- Mutation run with StrykerJS: not run. `guidelines/testing.md` asks for it when a change touches the game rules in `simulation`; this one touches the view only.
- Register of flaky tests, revisit of exclusions (D-89): the change adds no exclusion and I met no flaky test.
- Trust boundaries: none touched.

## Checks run

All in the working copy at the head, unless said otherwise.

| Check | Result |
| --- | --- |
| `git rev-parse HEAD`; `.the-way` against the pinned commit (reviewed tree) | the head; same commit |
| `python -B .the-way/elements/common/foundation_check.py` (reviewed tree) | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` (reviewed tree) | exit 0, 0 errors, 0 warnings |
| `python -B .the-way/task-cycle/change_file_sizes.py <base> <head>` (reviewed tree) | exit 0, +650 lines |
| `npm ci`, `npm run build` | exit 0 |
| `node --test --test-concurrency=2` on `map-window`, `world-area`, `world-goods`, `world-goods-look`, `over-screen`, `terrain-drawing-numbers`, `run-screen*` of `tests/view` | exit 0, 150 pass |
| `node --test tests/browser/screen-layout.test.mjs` | exit 0, 28 pass |
| `python -B -m unittest test_browser_view_token_values test_browser_view_focus_outline` in `tests/invariants` | OK, 7 tests |
| `python -B -m unittest test_function_and_file_size test_styleguide_length test_guideline_tables` in `tests/quality` | exit 0, 6 tests |
| `npx eslint src/browser/view` and two of the changed tests | exit 0 |
| Prettier `--check` on each changed `.ts`, `.tsx` and `.mjs` file | pass |
| Browser probe of sizes, `review-whole-probe.test.mjs` | exit 0, numbers above |
| Browser probe of acts, `review-whole-acts-probe.test.mjs`, on the head | exit 0, results above |
| The 36 view test files with `runScreen.leave();` removed from the compiled module | exit 0, 398 pass: nothing catches it |
| The browser probe of acts with the line removed from the source and the copy rebuilt | exit 1: the window stays open after back, and the probe then times out on its next step |

**Not run:** the full gate `npm test` (the handoff forbids it here; CI runs it); Prettier on the changed CSS and Markdown files; Firefox and Edge; a real phone. I did not check in a browser that a discovery leaves the window open or that the end of the run closes it; the first is named unchecked in D-1100 and the second has a test.

No check ran longer than 15 minutes.

**Reaches beyond the dispatch:** none.

**Working copies:** `.runs/review-whole/head`, made twice at the head commit, the second time to finish finding 1. Both removed with `git worktree remove --force` and `git worktree prune`, and `.runs/review-whole` deleted. The reviewed tree is clean at the head.

**Unread material:** 11 decisions of the 80 the index lists in full were read whole: D-1100, D-19, D-40, D-44, D-122, D-311, D-368, D-370, D-396, D-512, D-515. The rest I read by their binding sentences alone. Of those, D-503, D-499, D-285 and D-27 (blocks over the screen, icons), D-421 (stylesheets) and D-407 (React roots) bear on the change. The 346 listed by heading I read as headings. Guideline files not read whole: none of those that bind this change. `.claude/skills/loop2-play/SKILL.md`: its first 16 KB.

**Searches not found or unclear:** none.
