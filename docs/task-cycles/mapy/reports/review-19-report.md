FAIL 5310ee2b4413133d39778fd4c06b7ebd60cea3c0

# Review of slice 19 (`review-change`), task `mapy`, range `542d5cae..5310ee2b`

Counts: blocking 1, Minor 2, out of scope 0.

## Findings

### Important (blocking)

**1. The line of the practice and „Oceń na 12 ziarnach” do not stand beside each other at the real width of the card, in either form of the line.**
- Place: `src/browser/maps-screen.css` (`.send-card-foot`, `flex-wrap: wrap`; `.send-card-judge`, `margin-left: auto`) and `src/browser/view/send-card.tsx` (`FootRow`).
- What is wrong: D-329 says „under it the line of the practice of the map in `text-secondary` beside „Oceń na 12 ziarnach”” and the styleguide (`guidelines/styleguide-browser-view.md:1466`) says „w jednym wierszu … obok”. The two forms of the line (D-489) are longer than the room that is left beside a 172 px button in the 380 px column, so the row wraps and the button stands under the line, at the right. The same happens on the phone (the executor's walk). The mockup M (`mapy.html:125`, `.launch .foot`) has the same `flex-wrap` rule, but its line is the short „Pierwsze rozwiązanie da wprawę.”; the game's line is longer, so the mockup's behaviour does not carry over.
- Why it matters: the entry's binding sentence names the place of the button, and the file does not do it. The user sees the button under the line, not beside it. The effect on the user is small (the button stays next to its line, at the right, and is not hidden), but D-329 is the entry the slice implements (WAY-263).
- Evidence: my own measurement, not the executor's: a static page with the real `tokens.css`, `styles.css` and `maps-screen.css` of the head, the markup of `FootRow`, in a 380 px column (kept in `.runs/task-cycles/mapy/reports/review-19-foot-probe.html`; it linked to my working copy `.runs/review-19/wt/src/browser/`, which was removed, so to rerun it, repoint the three `wt/src/browser/` links to `src/browser/` of the worktree and serve it over HTTP). Read with `getBoundingClientRect` in Chromium: for both forms of the line the foot is 338.7 px wide and 90 px high; the line is 338.7 × 42 px at y 20.7 and 122.7; the button is 171.8 × 40 px at y 70.7 and 172.7, that is below the line, at x 1063.6. The executor's figures (line 338 × 42, button 172 × 40 under it) agree.
- The executor named this (its Concern 1) and did not touch the styleguide. The two ways out, each a decision for the human or the orchestrator, not for me: (a) let the line shrink beside the button (`flex: 1 1 0`), which gives about four short lines at 360 px; (b) keep the wrap and change D-329 and the styleguide sentence so that they say the button stands under the line where the row is too narrow (through `the-way-record-decision` and `the-way-maintain-styleguide`). Where (b) is chosen, the finding is cleared by the entry and the code needs no change.
- Contradiction: yes — D-329 (the sentence „… beside „Oceń na 12 ziarnach””).

### Minor

**2. Stale words in a changed comment of a file the slice does not own.** `src/browser/view/maps-screen.tsx:75` ff. and `src/browser/maps-screen.css` (the card's comment, first lines of the hunk) are updated, but `src/browser/view/judging-result.tsx:2-5` still says the result „unfolds under the character” and names „Kto idzie” and „list „Program:””, and `judging-lines.ts:2-4` the same. The executor lists these (its *Other places that state what changed*) as named only. They are comments in the files the slice's `JudgingResult` now draws in the card; outside the slice's *Change*. Graded Minor: no sentence of a rule is read wrongly through them.

**3. The comment of the card in `src/browser/maps-screen.css` has a line over the width of its neighbours** (`under it, the row of the practice and the judging and its result. The tile is the shared pick cell …`, joined by the edit onto one long line). Prettier passes (it does not reflow comments); polish only.

## Trust boundary (`judging-cache.ts`, invariant `judging-cache-reading`)

- `git diff 542d5cae..5310ee2b --stat -- src/browser/view/judging-cache.ts src/browser/view/maps-entry.ts` is empty: neither file changed.
- `tests/view/judging-cache-gear.test.mjs`, the case „the entry stores a judging with the count of the state it read, and the mark of it goes out with a change of the gear the player makes and stands again at the next judging”, read whole. The diff against base is two lines: the selector of `markOfWho` (`.maps-who-program .maps-who-mark` to `.send-card-program .maps-who-mark`) and the button selector (`.maps-who-judge button` to `.send-card-judge button`). The name, the `decision:` lines, the setup (the stick put on before the screen, the stand-in store, the cache opened with the earlier state), every assertion, the take-off of the stick and the second judging are unchanged. `.send-card-program` is the block of the list in `PickedLines` that holds `JudgingMarkLine`; the narrowed selector cannot match a row of the result (`.judging-row`) or the note (`.maps-who-mark-note`, a different class). The case has a positive assertion that the mark stands, so a selector that matched nothing would fail it, and the "no judging yet" assertion is not the only one that reads the selector.
- It still checks what it checked. Mutations in my working copy of the head, each restored (the other cases of the file are named only where they also fail):
  - the cache stores the count of the state it was opened with (`remember` reads `opening.state`): the case of the entry fails, three more fail;
  - the cache compares the stored count with the opening state in `read`: the case of the entry fails, four more fail;
  - `read` always lets a judging stand: the case of the entry fails, seven more fail.
  The case therefore catches the three faults its comment names, through the card. Script: `.runs/task-cycles/mapy/reports/review-19-mutation-script.sh`.
- Crafted input at the boundary: the slice adds no reader of a file or of storage; the values the cache reads are the cache's own, checked by `tests/view/judging-cache.test.mjs` (118 pass) which the slice does not change. No file from outside (no SVG, no PNG) is in the range.
- A changed invariant test is named: `tests/view/judging-cache-gear.test.mjs`, the case above (two selectors).

## What I checked against the task and the foundation

- Goal of the slice: the button in the row under the main button, active at the picked character on a map solved or not and while another character is in a loop or a manual map run (case in `send-card.test.mjs`), „Oceniam…” disabled with `aria-busy`, the page asked after a frame and a task, the result as the last child of the card, gone at another program, another character, a pass of the pick, another map, the catalog, replaced by a new judging (cases read, with their `decision:` lines; the foundation check reports no error in a file of the range). The code in `useJudging` does what the cases hold; I read the stale-click path (a click on a triple the player left asks the page for nothing, `unwait` leaves a newer wait alone) and the focus return.
- The mark beside the list follows the cache read at each draw (unchanged from Slice 18) and the entry's `judge` gives the record to the cache (`maps-entry.ts` unchanged).
- The cases moved from the old section: the old file is not in the range's reach; the new 37 cases of `send-card.test.mjs` hold the ones that still apply; the loop's and the focus-after-the-loop's are Slice 20's, as the handoff says.
- No screenshot file in the range (`git diff --stat`). The executor's screenshots stand in an outside repository, as the foundation settles.
- Code made to pass a test: none found. The row, the hook and the button hold no value or branch that names a test input.
- Reserved choice: none taken (no new library, store or language).

## Declined to judge

- The hint frame covering the first tile (Slice 18's concern, Slice 20's to re-place): outside this slice.
- The card held in the window and the result's own scroll area (D-504, row 7): Slice 21's; the executor saw the result run below the window at 1280 × 720, which is Slice 21's.
- The failing files named by the executor (`hints-maps-screen`, `account-screen`, `uncaught-failure`, `chronicle-game`, `judging-cache-page`): later slices' and not run by me; the 27 foundation-check errors all stand in `tests/view/account-screen.test.mjs` (I confirmed none stands elsewhere).
- The class names `maps-who-mark` and `maps-who-mark-note` that outlived the old section: Slice 18 and the executor named them; no sentence is read wrongly.

## Checks I ran (all in a working copy of the head, `.runs/review-19/wt`)

| Command | Exit |
|---|---|
| `npm test -- tests/view/send-card.test.mjs` | 0, 37 pass |
| `npm test -- tests/view/maps-screen.test.mjs` | 0, 8 pass |
| `npm test -- tests/view/judging-cache-gear.test.mjs` | 0, 12 pass (also once in the reviewed worktree, 0) |
| `npm test -- tests/view/judging-cache.test.mjs` | 0, 118 pass |
| `npm test -- tests/view/judging-lines.test.mjs` | 0, 12 pass |
| `npm test -- tests/view/maps-record.test.mjs` | 0, 10 pass |
| `npm run typecheck` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `node node_modules/prettier/bin/prettier.cjs --check` on the six changed files | 0 |
| `node node_modules/eslint/bin/eslint.js` on the five TypeScript and test files | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1, 27 errors, all in `tests/view/account-screen.test.mjs` (Slice 22's), none in a file of the range |
| Three mutations of `judging-cache.ts`, each `npm test -- tests/view/judging-cache-gear.test.mjs` | 1 each (the case of the entry fails in each), restored |
| Static page with the real stylesheets measured in Chromium (Playwright) | the numbers of finding 1 |

Not run: the full gate (`npm test` with no file argument, CI, `gate_times.py`), held back by the handoff. Not run by me: the walk of the whole running game (the account, the saved game, both layouts); I took the executor's walk as a claim and measured only the one thing most likely false, the row (finding 1). Its other readings (colours of the roles, focus after a click, the result gone after a pick) I confirmed only through the jsdom cases that carry them, not in a browser.

No check ran longer than 15 minutes (each focused test 5 to 15 seconds).

## Reaches beyond the dispatch

- `foundations/decisions.md` D-329 (lines 11578-11602) and the styleguide line 1466 for finding 1: named by the handoff's list; read whole for D-329.
- Mockup M `mapy.html` lines 125 and 325-331 (the rule `.launch .foot` and the foot's markup): to see whether the wrap is the mockup's own; the handoff names M.
- `src/browser/view/maps-entry.ts:40-62,140-160`, `src/browser/view/judging-cache.ts:490-540`, `src/browser/sim/programs.ts:503` (`rowProgram`), `src/browser/view/judging-result.tsx`, `tokens.css:251`: to write the mutations and to judge the selector and the triple.
- `guidelines/testing.md:160-178` (the table of trust boundaries, by search for `judging-cache`): to see what it counts for `judging-cache.ts`.

## Working copies

- `.runs/review-19/wt` (a worktree of the head with `.the-way` populated and a junction `node_modules` to the worktree's), `.runs/review-19/` with the probe, the mutation outputs and the casing files: removed (`git worktree remove --force`, `git worktree prune`, the directory removed by its full path; the junction removed before the worktree, so `node_modules` of the reviewed worktree is intact, 268 entries).
- Kept in `reports/`: `review-19-mutation-script.sh`, `review-19-foot-probe.html` (what finding 1 needs).
- The local HTTP server (python, port 8765) I started for the probe was stopped. The Playwright server's own console and page-snapshot files of my session (`.playwright-mcp\console-2026-12-12T10-47-09-193Z.log` and `page-2026-12-12T10-47-09-263Z.yml`) stand under the server's own directory; I could not find the directory on this disk to remove them, so they are left, with no sensitive content (a static probe page). No screenshot was taken.

## Unread material

- `.runs/task-cycles/mapy/task.md` and `plan.md`: not read; the slice's text and the settlements were in the handoff, which I took as given.
- `foundations/decisions.md`: D-329 read whole; D-04, D-441, D-274, D-504, D-505 not opened whole (D-274 and D-441 only through the sentences the cases quote). Invariant `judging-cache-reading` text (`foundations/invariants.md:1478-1487`) not opened; I took its boundary from the testing guidelines' table.
- `guidelines/coding.md`, `coding-browser-module.md`, `testing.md` (read only the table row for `judging-cache`), `src/browser/AGENTS.md`: not read whole; the checks that run their rules (size test, ESLint, Prettier, foundation check) passed.
- `guidelines/styleguide-browser-view.md:1359-1558`: read around line 1466 only.
- `.the-way/task-cycle/change/walkthrough.md`: not read.
- `tests/view/send-card.test.mjs`: the diff of the range read whole (885 lines of diff), the 800 lines of the file outside the diff not read.
- The executor's report: read whole; the other reports of the cycle not read.

## Searches not found or unclear

- Not run: the repeat of the executor's search for other places that state what changed (`Kto idzie`, `maps-who-*`); I read the executor's list and checked the two files I name in finding 2 by opening them (`judging-result.tsx` head); I did not repeat the repo-wide search.
- Unclear: the `.playwright-mcp` directory of the Playwright server (see Working copies).
