# Report — executor of slice 13

**Status:** done with concerns

The concern: on a phone, the row „Teraz” cuts off the top of the name of an enchanting (see "Walk", "What fell wrong"). I did not correct it.

## Commits and files

- `7d2512cf` feat: :sparkles: give the four enchanting actions their own icons and credit them

| File | + | - |
|---|---|---|
| `assets/icons/candle-flame.svg`, `flaming-arrow.svg`, `ice-spear.svg`, `sun.svg` | 1 each | 0 |
| `src/browser/sim/data/actions.ts` | 10 | 11 |
| `src/browser/view/credits.ts` | 20 | 0 |
| `src/browser/view/scene-gathering.ts` | 6 | 1 |
| `tests/view/icon-credits.test.mjs` | 8 | 0 |
| `tests/view/icons.test.mjs` | 8 | 0 |
| `tests/view/spells-pick.test.mjs` | 63 | 5 |
| `tests/view/scene-picture.test.mjs` (outside *Change*) | 4 | 0 |

The icons were fetched from `raw.githubusercontent.com/game-icons/icons/82d948812bfe3f269ef8f731dcdb07b08160edc4/lorc/<name>.svg`, all four with HTTP 200. None was drawn. Each was prepared by removing the background path and changing `fill="#fff"` to `fill="#f4f4f5"`. Control: the same steps applied to the source `frozen-orb.svg` give the file the repository already holds. Each new file holds only `svg` and `path`, with the attributes `d`, `fill` and `viewBox`.

## Entries whose sentence says no test holds yet

I left both entries as they are.

- D-290, "No test holds yet the places of the four actions „Zaklnij”": `tests/view/spells-pick.test.mjs`, the case of the group „Czary”, now holds them.
- D-306, "No test holds yet the targets of the four actions „Zaklnij” standing with no note": the same file, case "the targets of the four „Zaklnij” take no note…", now holds this.

## Checks

Failing runs, with the tests written and the product code not yet changed (the icon files already added):

- `npm test -- tests/view/icon-credits.test.mjs` exit 1 (invariant `icon-credits` seen failing; exit 0 after).
- `npm test -- tests/view/icons.test.mjs` exit 1 (13 failing).
- `npm test -- tests/view/spells-pick.test.mjs` exit 1 (only the case of the icon names).
- `npm test -- tests/view/scene-picture.test.mjs` exit 1 (the list of actions that take from the backpack).
- The other new cases of `spells-pick` (order in „Czary”, prices, descriptions, no notes) passed at once: earlier slices had made that behaviour.
- I did not see `icon-file-content` fail: it is an existing test with its own control of made-up hostile files, and I did not change it.

Final runs:

| Command | Exit |
|---|---|
| `npm test -- tests/view/icon-credits.test.mjs` | 0 |
| `npm test -- tests/view/icons.test.mjs` | 0 |
| `npm test -- tests/invariants/test_icon_file_content.py` | 0 |
| `npm test -- tests/view/spells-pick.test.mjs` | 0 |
| `npm test -- tests/view/scene-picture.test.mjs` | 0 |
| `npm test -- tests/view/gear-words.test.mjs` | 0 |
| `npm test -- tests/view/scene-gathering.test.mjs` (a *Check* of the plan) | 2, the file does not exist |
| `npm run build`, `npm run typecheck` | 0, 0 |
| `npx prettier --check src/browser tests/view`, `npx eslint` on the changed files | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 1 |

The foundation check reports 14 errors after the commit, the same list as on the base `1cdf6fb6`, so none is from this slice. They are quotations of D-495, and of D-306 at `tests/view/rule-pick-view.test.mjs:864` and `tests/view/rule-picks.test.mjs:220` and `:400`. The three D-306 ones quote the sentence that the foundation step changed (plan row 18), in files outside this slice's *Change*. A later slice or the return step has to move them.

Not run: the whole gate (CI only) and `tests/quality` apart from the size script above.

## Own-work check

The requirement most likely to be missed was "no note at the targets of the second step", read with a backpack that holds none of the weapons, where an action counted as "taking from the backpack" would show „brak w plecaku — reguła poczeka”. The new case in `spells-pick` covers all four actions in a map run and passed. The walk showed the same for „Zaklnij płomykiem”.

## Walk

The change alters what the user sees: four icons and four credit lines. Checked on Windows 11, headless Chromium through Playwright CLI, `npm run local` at `https://127.0.0.1:60161`, computer layout 1280×720 and phone layout 360×740 with touch. The state was composed and sent by the ordinary save request (probe: `reports/executor-13-probe-compose.mjs`, run from the worktree root after `npm run build`).

| Case | By what | Verdict |
|---|---|---|
| A rule „Zaklnij płomykiem — Tłuk” runs: candle icon over the mage's head, in the rule's row and in „Teraz” | screen, DOM icon masks | passed, both layouts (icons); phone text of „Teraz” failed, below |
| Cells of „Czary”: the four after „Odnów”, own icons, price „1 kieł wilka, 40 energii natury”, description; żar and szron greyed „gałąź niewykupiona” | screen, DOM | passed, both layouts |
| Targets of „Co zakląć?” with no note | screen, DOM | passed for „Zaklnij płomykiem”, both layouts; the other three by the test only |
| The four on Wiedza with their icons; card of „Zaklnij ciepłem” with time and „Zużywa” | screen | passed; tiles in both layouts, the card read on the phone |
| Four credits with title, Lorc, page, licence, change | window „Autorzy grafiki” on Siedziba | passed, both layouts |
| Side observation | screen | below |

**What fell wrong.** Phone layout, map run screen: in „Teraz” the text „Zaklnij płomykiem — Tłuk” wraps to three lines beside „reguła 1.1 · zostało 46 z 60 min”, and the row has room for two, so „Zaklnij” is cut in half. `phone-measure.js` reports `textOverItsFrame` for it (text top -684.7, frame top -675.2). The row's height is set in `src/browser/run-screen.css` (about lines 878-883, `.now-row`, D-334). The geometry does not depend on which icon stands there, so I infer (not measured on the base) that it was there with the lent icon since the actions got their names. Longer targets would wrap as much or more; I did not try them. The fix needs a layout choice in a file outside this slice's *Change*, so I left it for the orchestrator.

**Side observations, outside the task.** In the window „Autorzy grafiki”, the „✕” stands over the text of the credit that scrolls under it, in both layouts.

**What I did not check.** The icons over the head and in the rule for żar, szron and ciepło in a running map run (only the flame ran; the branches for żar and szron are not bought in the composed state). The login card's copy of the credits (the same component; held by the tests). Motion of the scene. The console was read once, at the end of the phone session: one line, the expected 401 before signing in. I did not save the console or chronicle to `.runs/checks/`; the computer-layout session was closed without reading its console.

**Screenshots** (public repository of screenshots, made-up account only):

- ![Pick „Czary” with the four enchanting cells and their icons](https://github.com/mariusznazar/screenshots/blob/73b5a49aa1220454f757026937340c655bfb3cf5/loop2/zaklinanie/slice13-pick.png?raw=true)
- ![Phone layout: the row „Teraz” cuts off the name of the enchanting](https://github.com/mariusznazar/screenshots/blob/73b5a49aa1220454f757026937340c655bfb3cf5/loop2/zaklinanie/slice13-now-row-phone.png?raw=true)

The handoff's "Do not push" I read as the task's branch, as `ui_check.md` states; the task's branch is not pushed.

## Other places that state what changed

Searched: `glowing-hands`, „Glowing hands”, the icon of „Odnów”, "lent", "icons of their own", `USES_BACKPACK` and the sentence of the list of actions that take from the backpack.

- Changed: the comment above the four actions in `src/browser/sim/data/actions.ts` (it said they show the icon of „Odnów”); the comment of the list in `src/browser/view/scene-gathering.ts`.
- The remaining `glowing-hands` places belong to „Odnów” and stand.
- `tests/view/scene-picture.test.mjs` holds the list of those actions by hand: four kinds added, outside *Change*.
- No repeat of code was taken over.

## Mismatches with the plan

- `tests/view/scene-gathering.test.mjs` does not exist. The tests of `scene-gathering.ts` are in `tests/view/scene-picture.test.mjs` (and one case in `gear-words.test.mjs`); I added the case there.

## Choices

- Added the four kinds to the existing case in `scene-picture.test.mjs` rather than writing a new test file. Cost if wrong: one file outside *Change* for the review to see.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md` and `walkthrough.md` (the method names them).
- `tests/view/scene-picture.test.mjs`, `gear-words.test.mjs` (to find the tests of the list).
- `tests/sim/enchanting.test.mjs` (head) and `understanding-fixture.mjs` (to compose the walk's state).
- `src/browser/view/rule-picks.ts` (the two functions of the pick) and `run-screen.css` (the `.now-row` rules, for the defect found).

## Working copies

All stood under `.runs/executor-13/`: the downloaded icons, edit scripts, the walk's scripts and outputs, a worktree of the base (removed with `git worktree remove --force` and `prune`) and a clone of the screenshots repository. The directory is removed. `.playwright-cli/` of the worktree is removed. The browser is closed and the local start stopped.

## Unread material

- `guidelines/testing.md`: read lines 1-200, which covers the named ranges.
- `.the-way/task-cycle/change/SKILL.md`, the guidelines and the decisions named: read in the ranges given. `.claude/skills/loop2-play/SKILL.md` read whole.
- `.runs/task-cycles/zaklinanie/task.md`: lines 30-59, which covers the named ranges.

## Searches not found or unclear

- `tests/view/scene-gathering.test.mjs`, named in *Checks*: not found.
