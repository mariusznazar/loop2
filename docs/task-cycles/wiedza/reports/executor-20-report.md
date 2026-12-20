# Executor report — slice 20: the trees of „Umiejętności” in the look of the mockup

**Status:** done with concerns (the walk found one fault, now corrected; walk items not checked are listed below).

**Commit:** `ab957611` on `task/wiedza` (one commit, 3 files, +289 / −89):

| File | Added | Removed |
|---|---|---|
| `src/browser/knowledge-screen.css` | 49 | 30 |
| `src/browser/view/knowledge-trees.tsx` | 19 | 16 |
| `tests/view/knowledge-trees.test.mjs` | 221 | 43 |

**Check result (one line):** trees test 9/9 pass; knowledge-view test 11/11 pass; token-values invariant OK; foundation check exit 1 with 2 errors, both in `tests/view/knowledge-lines.test.mjs` (lines 68 and 110, not my files); full gate not run (held back).

**Screenshots (outside the worktree, on the route of `task-cycle/change/ui_check.md` and the skill's "Show a screenshot to the human"):** repository `github.com/mariusznazar/screenshots`, branch `loop2/wiedza`, commit `3021ff5296074f988553f766a760d426eed2d0e7`, files `loop2/wiedza/trees-desktop-1280x720.png` and `loop2/wiedza/trees-phone-360x740.png`. Embed links:

```text
![Umiejętności at 1280 × 720: a tree with its branches and step tiles, the plaque nowe beside the name of the new tree](https://github.com/mariusznazar/screenshots/blob/3021ff5296074f988553f766a760d426eed2d0e7/loop2/wiedza/trees-desktop-1280x720.png?raw=true)
![Umiejętności at 360 × 740 with touch: trees folded, one open with its step tiles](https://github.com/mariusznazar/screenshots/blob/3021ff5296074f988553f766a760d426eed2d0e7/loop2/wiedza/trees-phone-360x740.png?raw=true)
```

The screenshots show only the made-up account's screen Wiedza (no address, password or token). The clone used for the push was removed.

---

## What changed

- `src/browser/view/knowledge-trees.tsx`: each step of a branch is now a tile of two lines — the head („bez gałęzi”, or „I · 1 pkt”) and, under it, the value; the name and the plaque „nowe” share one cell (`knowledge-tree-title`), so the count of branches stays at the right of the row. The doc comments name the new classes.
- `src/browser/knowledge-screen.css`: the count of branches of a tree in `text-label`; the prices of a branch in `text-secondary` at `--font-size-detail`; step tiles on `highlight`, framed in `divider` (longhand border properties), with the tokens of Slice 8 (`--radius-step-tile`, `--step-tile-padding-*`, `--step-tile-gap`, `--font-size-step-numeral`); the title cell; the phone block now sets the branch indent to 0 (the computer layout keeps `--space-xl`).
- `tests/view/knowledge-trees.test.mjs`: the step expectations now read the tile's head and value (behaviour the task changes: the line of steps became tiles, so the old text `I 75 % · 1 pkt` no longer holds); new cases: the tiles under the description on `highlight`/`divider` with no control; the roles of the tree name, the count, the branch head and the prices; the plaque on the new tree only, with its style and its cell; the phone indent. Decision lines quote whole sentences of D-416, D-534 and D-500 (the existing D-416 lines of the earlier cases were kept). Prettier was applied to this file.

Cause of each change of an existing expectation: the step tiles (task *To do* 7; D-416 „its steps as tiles”).

## Walk in the running product (task-cycle/change/walkthrough.md)

**Judgement:** the change alters what the user sees in the Wiedza screen, so the walk was made.

**How and where:** `npm run local` at `https://127.0.0.1:64438` (the start's own database under `.runs/local-start/`, which the skill says stays until the next start); browser Chromium through Playwright CLI 0.1.22; computer page area 1280 × 720 without touch; phone page area 360 × 740 with touch (`.playwright/cli.phone.config.json`). The account was made through the login card (`walk20@example.test`). The state was composed by `.claude/skills/loop2-play/compose-state.mjs`, with `knowledgeSeen.trees` set to 11 so that only the last tree (`Jedzenie`) is new; the document was sent with `PUT /api/saved-game` (200). Each entering that counts was done by a real click on the menu link „Wiedza”.

**Plan of cases and verdicts:**

| Case | By what | Verdict |
|---|---|---|
| Entering Wiedza opens the first tab with something new (`Czynności`); the tab „Umiejętności” has its dot and „12 drzew” | desktop, DOM and screenshot | PASS |
| All 12 trees folded at the entering (`aria-expanded` false) | desktop and phone, DOM | PASS |
| The plaque „nowe” only on the new tree (`Jedzenie`), on no other of the 12 | desktop and phone, DOM | PASS |
| The plaque beside the name on one line; the count of branches at the right edge | desktop: name at x 60 / y 308, plaque x 130 / y 311, count x 1210 · phone: name 60–122, plaque 130–172 on the same line, row right edge 352 | PASS after the fix (see below) |
| A click on the tree's line opens it | desktop: click on the name `Jedzenie`; phone: tap on the name `Jedzenie` | PASS |
| Enter on the collapser opens the tree | desktop: `focus()` on the collapser of `Eksploracja`, Enter → `aria-expanded` true, focus ring visible; phone: same with Enter on `Eksploracja` | PASS (opening only) |
| Step tiles under each branch with a number, `bez gałęzi` first; none under a branch without numbers | desktop: `Eksploracja` 4/3/0/2 tiles, `Zwiad` 0; phone: same counts; `Jedzenie` 4/3 | PASS |
| Tile look: background `highlight` (rgb 41, 34, 28), border 1 px `divider` (rgb 48, 40, 31), no button or link in a tile | desktop computed style | PASS (desktop); phone not measured for colours (the rule does not depend on the width) |
| „do ” before a value above 0 of „Szybki posiłek” (`do 1 min skrócenia`), none before 0 | desktop text | PASS |
| No indent of the branches in the phone layout | phone: `padding-left` 0px; branch head left 8 px = collapser left 8 px | PASS |
| A change of tab keeps the open trees | phone: `Czynności` → `Umiejętności`: `Eksploracja` and `Jedzenie` still open | PASS |
| A new entering folds the trees again and the plaques are gone | phone: `Siedziba` → `Wiedza` → `Umiejętności`: 0 open, 0 plaques (the counts were set at the first entering, D-531) | PASS |
| Phone measurement (`phone-measure.js`): no sideways scroll | `scrollsToTheSide` false | PASS |
| Phone measurement: `contentWiderThanItsBox` and `outsideTheWindow` | 4 px on `div.tab-bar` and the boxes above it (the focus-ring room the skill names); the tabs scrolled off to the left inside their own bar frame (D-276) | PASS, no fault (per the skill's notes) |
| Phone measurement: `controlsSmallerThan48` | 12 collapsers at 40 × 40 px; each row is 56 px high, which holds the 48 px touch target (D-500, D-396) | PASS as designed |
| Console | desktop and phone logs: only the expected 401 of `/api/account` before sign-in; no `uncaught` line | PASS |

**What fell wrong, and the correction:** in the first desktop screenshot the „Jedzenie” row showed the plaque at the right edge and the count „2 gałęzie” had dropped out of the row, because the plaque was a fourth grid item of the row. Correction: the name and the plaque sit in one cell (`knowledge-tree-title`, flex with wrapping). The test case „a tree gained since the last visit carries the plaque…” now also asserts that the row has three children and that the plaque shares the name's cell. Honest note: this case was added after the correction, so I did not see it fail first; the walk is what showed the fault.

**What I did not check, and why:**
- Enter that folds the tree again (only the opening was walked on the keyboard route).
- A tap on the collapser on the phone (the tap on the line was checked; the collapser was used with Enter).
- The tile colours in the phone layout (measured on the desktop; the same rule applies).
- Hover highlight of the row under the pointer; Firefox, Edge and a real Android phone (D-396 leaves them to a person).
- The chronicle the skill asks to save: no map run was played, so there is no chronicle to save.
- Rules 31 to 35 of the styleguide: not in this slice's *Change*; they come back in a later slice.

**Side observation (no bearing on the task):** after a navigation by changing the address (`location.hash`) the bar of tabs of Siedziba stayed in the DOM hidden next to the bar of Wiedza (`checkVisibility()` false for the Siedziba tabs on the phone). Not visible; not investigated further.

**Errors outside the task's scope:** none observed.

## Foundation check

`python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 1, 2 errors, both `the quotation stands in no binding sentence of D-416` at `tests/view/knowledge-lines.test.mjs:68` and `:110`. None in `tests/view/knowledge-trees.test.mjs` or the other files I touched. The handoff expected six such errors across `knowledge-lines` and `knowledge-screen`; I saw two (see *Searches not found or unclear*).

## Tests and checks run

| Check | Command | Result |
|---|---|---|
| Red run before the view change | `npm test -- tests/view/knowledge-trees.test.mjs` (log `.runs/executor-20/trees-red-1.log`) | exit 1; 3 pass, 6 fail: missing tile heads (`.knowledge-step-head` null), counter colour `text-secondary` (expected `text-label`), phone indent `var(--space-m)` (expected 0), tile border-colour null; the plaque case passed (it covers a look that already existed) |
| Trees after the change | same command (`trees-green-2.log`, `trees-final-2.log`) | exit 0, 9/9 pass |
| Knowledge view | `npm test -- tests/view/knowledge-view.test.mjs` (`final-view.log`) | exit 0, 11/11 pass |
| Token values | `npm test -- tests/invariants/test_browser_view_token_values.py` (`final-tokens.log`) | exit 0, OK (4 tests) |
| Foundation | `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` (`foundation-final.log`) | exit 1, 2 errors (see above) |
| Format and lint | `npx prettier --check` and `npx eslint` on the two JS/TS files | pass |

Not run: `npm test` with no file argument (held back by the human's instruction). Not run: the other focused checks of the cycle's gate.

## Unread material

- The handoff's *Read* list: read whole — `guidelines/styleguide-browser-view.md` (1748 lines, in three pages), `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`; `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`.
- `.runs/task-cycles/wiedza/task.md` lines 30–35 (items 4–8, read as a block) and 145–148 (*Context*, rules 31–35 and the paragraph before it), read.
- `foundations/decisions.md`: D-416, D-531, D-534, D-500 and D-499, D-507 and D-508 (in the same window) read in full, located by heading. **Not read: D-535** (the tile of a thing), which the handoff lists among the entries the foundation step wrote; I did not need it for the trees.
- Foundation entries "rows 1, 11": I did not find a table of rows in the passages I read. I took row 1 as D-534 by its text and row 11 as the tree paragraphs of D-416; this is a guess, marked as such.
- `.claude/skills/loop2-play/SKILL.md`: read lines 1–103, 104–281, 282–311 (the console), 403–541 (compose a state, motion, screenshot), 599–626 (end of the check, what this start cannot check). **Not read: 312–402** (save the console and the chronicle, in detail), **542–598** (Playwright MCP, the fallback I did not need).
- Reach beyond the dispatch (named as the step gives): `src/browser/tokens.css` lines 352–378 (the step-tile tokens); `src/browser/view/knowledge-lines.ts` (the data mapping, to see the step values; not changed); `src/browser/view/knowledge-view.tsx` lines 60–130 (the wiring of the trees tab); `src/browser/sim/understanding.ts` lines 585–640 (how a tree enters the Understanding, to set up the walk); `src/browser/sim/knowledge-seen.ts`; `tests/view/game-stylesheets.mjs` and `tests/view/stylesheet-rules.mjs` (the helpers that read the look in a case); `.claude/skills/loop2-play/compose-state.mjs` (run as the skill gives); the user's global rules `scripts.md` and `git.md` (read when the hook asked, before a script and before a commit).

## Searches not found or unclear

- The handoff gives `foundations/decisions.md:5773-5787` for D-500. Those lines are now D-506/D-507; D-500 was found by its heading at line 5746–5759 (the range drifted, as the handoff anticipated).
- The handoff expected six foundation errors (`knowledge-lines` and `knowledge-screen` tests) until Slices 18 and 21. The check shows two, both in `tests/view/knowledge-lines.test.mjs`; none in `knowledge-screen` (unclear why the count differs; the check did not say).
- "Foundation entries, row 11" — no table of rows found; see *Unread material*.
- The screenshot skill names the clone at `.runs/screenshots`; I used `.runs/executor-20/screenshots` as the handoff's working-copy rule requires.
- Chronicle to save (skill step): not found, because no map run was played.

## Other places that state what changed

**Searched:** the tracked files (excluding `.the-way/`) with `rg -U` for `linia stopni|line of steps|knowledge-step-price|knowledge-step-name|knowledge-step-value|12 px indented|bez wcięcia|telefonowi gałąź|indented|knowledge-tree-branches`; the hits were read.

**Changed by me inside my *Change*:** the comments of `knowledge-trees.tsx` (lines 5, 8–17, 104 — „tiles of its steps”, the new classes); the comments of `knowledge-screen.css` for the branches and the phone block; the test names and comments of `knowledge-trees.test.mjs` that said „line of steps” (now „tiles of steps”).

**Named, not changed (outside my *Change*):**
- `guidelines/styleguide-browser-view.md:1663` — the file line of the screen Wiedza says „drzewa, linia stopni” (a line of steps); now stale: the steps are tiles. Also this line names `knowledge-screen.tsx` where the trees are drawn in `knowledge-trees.tsx`.
- `src/browser/view/knowledge-lines.ts:47`, `:51`, `:203` — comments „line of steps” about the data mapping; the data are unchanged.
- `src/browser/view/knowledge-facts.ts:32` — comment „as each step of the line of steps does”.
- `tests/view/knowledge-lines.test.mjs:182`, `:245`, `:271`, `:273` — comment and test names „line of steps”; the mapping they check is unchanged.
- `tests/view/spell-trees.test.mjs:2`, `:240`, `:242` — comments and a test name „line of steps” for the Wiedza trees; the file imports only `knownTrees` from `knowledge-lines.js`, so it is unaffected by the view change.
- `foundations/decisions.md` D-416 already says „its steps as tiles”; no change needed there.
- The `guidelines/styleguide-browser-view.md:1596` line about branches „telefon bez wcięcia” concerns the screen Postać, not Wiedza; not affected.

## Own-work check

- **Requirement:** the trees stand in the mockup's look: folded rows, the plaque beside a new tree, the step tiles under each branch with a number and none under one without, the phone layout with no indent, 48 px touch targets. **Check:** the trees test (9 cases), the walk at 1280 × 720 and at 360 px with touch. **Shown:** all pass after the grid fix; the first walk showed the plaque breaking the row (fixed, see above).
- **Requirement:** no control in a step tile; a tile on `highlight` framed in `divider`. **Check:** the test for the tile's background, border and no button; the computed style in the browser. **Shown:** pass.
- **Requirement:** the counts of branches in `text-label`, the names in `text-strong`, the prices in `text-secondary`. **Check:** the test reads the real stylesheet's declarations (jsdom does not lay out). **Shown:** pass; the desktop screenshot agrees by eye.
- **Requirement:** the look uses tokens only. **Check:** the token-values invariant. **Shown:** pass.
- **Requirement most likely not met, still open:** the walk did not check Enter that folds a tree, a tap on a collapser on the phone, or the phone colours of the tiles (see *What I did not check*). **Check that would catch it:** the same walk, two more keys/taps. Not done in this slice; named.
- **Requirement left to a later slice:** the styleguide's rules 31–35 (not in this *Change*).

## Working copies

- Removed: `.playwright-cli/` (screenshots, console files, `phone-measure.js`, `send-state.js`); the clone of the screenshots repository `.runs/executor-20/screenshots` (after the push); the state documents `.runs/executor-20/state.json` and `state-seen11.json`; the check logs in `.runs/executor-20/` (their results are in this report).
- Kept, as the skill and handoff allow: the two console files saved to `.runs/checks/executor-20-console-desktop.log` and `.runs/checks/executor-20-console-phone.log` (they stay until the end of the cycle); `.runs/local-start/` (the start's database, which the skill says stays until the next start).
- The local game was stopped (`npm run local:stop`: one start).

## Not done / notes for the orchestrator

- The walk's screenshots are in the public screenshots repository on `loop2/wiedza`; that is the route the skill gives. The branch existed already (earlier check), and this commit sits on top of it.
- The commit author address is the one the git rules give for the `mariusznazar` remote (`mariusznn@gmail.com`).
