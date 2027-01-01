# Slice 8: the working „pemikan” and „polewka ziołowa” on the screens

**Status:** done with concerns. The concerns are two *Verification* lines of the decision log that this slice makes untrue and that are outside its *Change*.

## Commit and files

`005f1f7a3` feat(browser-view): say on the screens what pemmican and the herb broth do

| File | + | - |
|---|---|---|
| `src/browser/view/body-row.ts` | 34 | 11 |
| `src/browser/view/knowledge-facts.ts` | 15 | 4 |
| `tests/view/broth-and-pemmican.test.mjs` | 106 | 0 |

- The explanation of health now ends „Polewka ziołowa działa jeszcze przez {n} min i dodaje do tego powrotu 0,2 na minutę.”. The 0,2 is `BALANCE.body.healthRegain * percent / 100`, without the ranks.
- The card of a dish that hastens a return names which return: „zdrowia” or „energii natury”.
- Both tell the two returns apart by a `Record<DishReturn, …>`, so a third return is a type error.
- The two rows, the explanation of satiety and the card of „pemikan” already worked on the base from slice 5's data; no code for them.

## Checks

Before each test run at least 5 GB of memory and disk free, waited for in a loop.

| Command | Exit |
|---|---|
| `python .runs/heavy/heavy.py -- npm ci` | 0 |
| `npm test -- tests/view/broth-and-pemmican.test.mjs`, written first, before the code | 1 (3 of 5 failed: the two health explanations and the cards; the rows and satiety passed already) |
| the same, first run after the code | 1 (4 of 5 passed; my test gave `skills` in a wrong shape) |
| the same, shape fixed, and again on the committed content | 0 (5/5) |
| `npm test -- tests/view/body-row.test.mjs` | 0 (26/26) |
| `npm test -- tests/view/body-row-dish.test.mjs` | 0 (10/10) |
| `npm test -- tests/view/body-row-explanation.test.mjs` | 0 (12/12) |
| `npm test -- tests/view/stew-dish.test.mjs` | 0 (5/5), again after the last edit |
| `npm test -- tests/view/mushrooms-dish.test.mjs` | 0 (4/4) |
| `npm test -- tests/view/knowledge-facts.test.mjs` | 0 (11/11) |
| `npm test -- tests/quality/test_dish_effect_types.py`, through the heavy queue | 0 (2/2) |
| `python -B .the-way/elements/common/foundation_check.py`, first run | 1 (a test's D-1027 quotation did not begin a sentence) |
| the same, after the fix and after the commit | 0 (0 errors) |
| `npx eslint` on the three files, first run | 1 (unused `gender` in `body-row.ts`) |
| the same, after the fix | 0 |
| `npx prettier --check` on the changed files | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 functions and files over a threshold |

- The last edit of `body-row.ts` was a comment. After it I reran prettier, the new test, `stew-dish` and the foundation check, not the other files.
- Not run: the full suite and any whole directory (the cycle's constraint). No run took longer than 15 minutes. No long measurement is left to the orchestrator.

## Own-work check

Requirement most likely missed: „Szybkie gojenie” does not change the 0,2. Check: the test with two ranks, and the walk with two ranks. Both show „wraca o 0,15 na minutę” and „dodaje … 0,2”. No test can tell a hard-coded 0,2 from the one counted from the data, since the data cannot be changed from a test.

## Walk through the running product

Local start (`npm run local`), headless Chrome by Playwright CLI, Windows 11, `https://127.0.0.1:63833`. States composed with the simulation and the test fixtures, sent by the ordinary save request. Computer layout 1280 × 720; phone layout 360 × 740 with touch.

| Case | By what | Verdict |
|---|---|---|
| „pemikan 200 min” under satiety; the explanation names it with 75 % | map run on Skraj lasu, both layouts | pass |
| „polewka 200 min” under health; rate 0,05 and the sentence with 0,2 | map run, computer | pass |
| With „Szybkie gojenie” rank 2: rate 0,15, still 0,2 | map run, both layouts | pass |
| Gulasz eaten after the broth: the broth's line and sentence go | map run, computer, „Wznów” until eaten | pass |
| Broth eaten after „pemikan”: the satiety line goes, „polewka 240 min” comes | map run, computer | pass |
| Both cards with their numbers | Wiedza → Przedmioty; computer both, phone „polewka” only | pass |
| Both icons | Wiedza tiles and cards | pass |
| Both dishes cooked at the camp with „Ugotuj” and eaten: „W obozie · … · pemikan 480 min” / „polewka 240 min” | Siedziba, computer; the minutes then fell to 479 / 239 | pass |
| The camp line with each dish at 360 px | Siedziba, phone | pass |
| Layout at 360 px (map run with each explanation open, Siedziba) | `phone-measure.js` | pass: no side scroll, no text over its frame, no small target |
| Open card sheet at 360 px | `phone-measure.js` | no text over its frame; it lists the tab bar (allowed) and the controls under the sheet's layer, which D-503 makes on purpose |
| Side observation | console | 0 errors |

**What I did not check:** „Ugotuj w garnku” at the camp and any cooking on a map; the card of „pemikan” at 360 px; the icons on a chest tile or backpack badge; the minutes standing in combat; entry of the dishes to maps. The last two are rules of the simulation, not of these screens. Slice 8 leaves no requirement to a later slice.

**Noticed, not a case of this slice:** on the computer card of Wiedza the value column is very narrow (one to three words a line) beside a wide name column, seen on both new cards. This slice did not change the card layout; I did not compare with the base.

## Screenshots

Pushed to the public screenshots repository (D-418, D-419), branch `loop2/kolejne-mapy-kucharza`; no account address or secret in them. The handoff's „never push” I read as `ui_check.md` gives it, the task's branch, which I did not push.

![Explanation of health with the broth and „Szybkie gojenie”, phone](https://github.com/mariusznazar/screenshots/blob/5d76bfd4e8b0a192603c21416784657d0336c860/loop2/kolejne-mapy-kucharza/slice8-health-broth-phone.png?raw=true)

![Card of the herb broth, phone](https://github.com/mariusznazar/screenshots/blob/5d76bfd4e8b0a192603c21416784657d0336c860/loop2/kolejne-mapy-kucharza/slice8-card-broth-phone.png?raw=true)

## Other places that state what changed

Searched with `rg -U` over `git ls-files` (without `.the-way`): „powrót energii natury o”, „return of nature energy it hastens”, „checks what stands on the screen”, „pemikan” and „polewka”.

- Changed, in my files: the doc comment of `dishLine` in `body-row.ts` (it listed the words per value and left out these two), the doc comment of `dishParts` in `knowledge-facts.ts`.
- Named only, outside my *Change*:
  - `foundations/decisions.md:14651`, D-1027 *Verification*: „No invariant and no test checks what stands on the screen of a working „pemikan” or „polewka ziołowa”.” Now untrue; `tests/view/broth-and-pemmican.test.mjs` does.
  - `foundations/decisions.md:7930`, D-1023 *Verification*: „No invariant and no test checks … the numbers of „pemikan” and „polewka ziołowa” and their work at the camp.” Partly untrue: the new card test holds their satiety, minutes and percents, and `tests/sim/dish-effect.test.mjs` (slice 5) holds their work at the camp.
- No code was taken over.

## Reaches beyond the dispatch

- `src/browser/sim/body.ts`, `cooking.ts`, `data/items.ts`, `data/item-rows-dishes.ts`, `data/balance.ts`: the shape of `hastens` and the numbers.
- `tests/quality/test_dish_effect_types.py`: where the type errors are expected.
- D-1023 in the decision log: the words the tests quote for the numbers.
- `.claude/skills/loop2-play/SKILL.md`, `compose-state.mjs`, `tests/sim/camp-fixture.mjs`, `program-fixture.mjs`, `dish-effect.test.mjs`: composing the states of the walk.
- `tests/view/stew-dish.test.mjs` was named by the plan; `mushrooms-dish.test.mjs` read as a second exemplar.

## Working copies

- `.runs/wt-8/.runs/executor-8/` (compose script, states, screenshots, clone of the screenshots repository): removed.
- `.runs/executor-8-*` beside the worktrees (logs and a run script): removed.
- `.runs/wt-8/.playwright-cli/`: removed. Browser closed, local start stopped.
- Left on purpose, ignored by git: `.runs/wt-8/.runs/checks/slice8-console.txt` and `.runs/wt-8/.runs/local-start/` (as `loop2-play` gives), and `node_modules` and `dist` of the worktree.

**Unread material:** none. The plan's range for D-1027 had moved; I read 14596-14660, which holds the entry.

**Searches not found or unclear:** none.

## Choices

- A table per return in each of the two files, rather than one shared map of names: the card and the explanation say different things of a return. Cost if wrong: small.
- The sentence of health takes its verb from the dish's gender („dodaje” / „dodają”), as the other sentences do.
