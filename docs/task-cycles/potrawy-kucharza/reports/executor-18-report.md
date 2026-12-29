# Executor report — slice 18 — the body's values name the working dish

**Status:** done with concerns

Concerns, in short: the kitchen-sink page does not yet show the new second line (the styleguide asks a new part of a shared control to reach that page in the same change; it is outside this slice's *Change* list, so I did not touch it); the size rule was reasoned, not run through its test; the walk was made with a composed document and a direct API sign-in, not through the map circle and the card. Details below.

**Commit:** `0a2dfa687` on `task/potrawy-kucharza`, "feat: :sparkles: show the working dish under satiety and temperature in the body row". Staged and committed by path. Nothing under `.runs/` is committed.

## Files changed

| File | Change |
|---|---|
| `src/browser/view/body-row.ts` | +89 / −12 (101 changed lines; 390 → 471 lines): `BodyRowCell.dish`; `dishLine`; `upperFirst`, `slowedBy`, `soupSentence`, `brewSentence`; `mealSentence` takes the dish; `WarmedRun` picks `dish`; explanations of satiety and temperature use the dish |
| `src/browser/view/body-row-cells.tsx` | +1: `dish: cell.dish` in `cellParts` |
| `src/browser/view/controls/react-button.tsx` | +10 / −1 (616 → 625 lines): `CellParts.dish` and the `value-cell-dish` line after the note, in the same button |
| `src/browser/styles.css` | +7 / −1: `.value-cell-dish` shares the note's rule (`--font-size-detail`, `--text-secondary`, `overflow-wrap: anywhere`); disabled rule extended |
| `tests/view/body-row-dish.test.mjs` | new, 9 cases |

Total staged: 5 files, 343 insertions, 13 deletions (`git diff --cached --stat` before commit).

## What changed, in the words of the player

- Under satiety, while the soup works: a second line „zupa {n} min”, under the note „bez jedzenia {n} min”.
- Under temperature, while the brew works: a second line „wywar {n} min”, under the note „bez ognia {n} min”.
- The line takes the note's colour (`text-secondary`) also where the note is in `danger` („głoduje” or „marznie”).
- A cell with no dish looks as before (no element is drawn).
- Explanation of satiety with the soup: „… Zupa jagodowa działa jeszcze przez {n} min i spowalnia ten spadek o 50 %.”
- Explanation of temperature with the brew: „… Gorący wywar z mchu działa jeszcze przez {n} min: ciało stygnie o 25 % wolniej.” The cooling figure in the same explanation now counts the brew (see the binding fix below). The sentence stands before the warm-meal sentence, which stays last. Nothing about the brew on a map that does not cool the body, nor where worn clothing and a warm meal reach the 70 % cap without it.

## Binding from slice 13 (fixed and held by a test)

`body-row.ts` called `coolingTakenAway` without the working dish, both in `mealSentence` and in the cooling of `bodyExplanation`. Both now pass the dish. Test "the cooling the explanation gives counts the brew with the clothing worn": tunic of insulation 20 plus brew gives 20 + 25 = 45 %, so 0,024 °C × 0,55 = 0,0132 °C; the explanation says „0,0132 °C”. The note under temperature and the need notes already took the dish from `needNotes`/`minutesUntilChilled` in `body.ts`, so they agree with the explanation.

## Checks run

Each command with the exit code it printed.

| Check | Exit | Result |
|---|---|---|
| `npm run build` (first, before any code change) | 0 | builds `dist/` |
| `node --test … tests/view/body-row-dish.test.mjs` (before the code change, after writing the test) | 1 | 8 of 9 fail on the missing `dish` field and on the missing sentences (the failing reasons are the expected ones, e.g. `expected "zupa 140 min", got undefined`); one passes: "the brew says nothing where the cap of 70 % is reached without it" — it passes before the code too, since nothing is named; it is a guard, not a red-first case |
| `npm run build` (after the code change) | 0 | |
| `node --test --test-concurrency=2 tests/view/body-row-dish.test.mjs tests/view/body-row.test.mjs tests/view/body-row-cells.test.mjs tests/view/body-row-explanation.test.mjs tests/view/body-row-warm-clothing.test.mjs tests/view/body-row-otulina.test.mjs` (the handoff's set) | 0 | 68 pass, 0 fail — run three times, last after the final test edits |
| `node --test … body-row-dish.test.mjs shared-controls.test.mjs body-row-archetype.test.mjs body-row-clothing.test.mjs body-row-motion.test.mjs` | 0 | 217 pass, 0 fail (tests of the shared control and of the row's other parts) |
| `npx prettier --check` on the 5 changed files | 0 | "All matched files use Prettier code style!" (the new test was reformatted once with `--write`) |
| `npx eslint` on the 4 source files and the test | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` (before commit, staged) | 0 | 0 errors. First run exited 1 with 6 quotation errors in my test: quotes that were not exact sentences of the decisions (one misquoted D-1027 without „in a map run”, lower-case fragments, one invented D-1023 quote). All were replaced with exact sentences from `foundations/decisions.md`; then exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` (after commit) | 0 | 0 errors |

Not run:
- `npm test` (the full gate): not run, as the handoff and the cycle say; the full suite is the cycle's run or CI.
- The size rule of the quality test (`tests/quality/test_function_and_file_size.py`): not run. Reasoned instead: the file limit is 800 lines and the function limit 200 (`tests/quality/eslint-size-rules.mjs`, lines 20-21). `body-row.ts` is 471 lines (was 390), `react-button.tsx` 625 lines (was 616), `bodyExplanation` is well under 200 lines. Not a pass, a reasoned no-breach.
- `tests/browser/` (browser tests of the gate): not run; the walk below was done by hand.
- The kitchen-sink page build (`npm run kitchen-sink`): not run (see concerns).

## The walk (`loop2-play` skill; both dishes, both layouts)

Way to the product: `npm run local` (address `https://127.0.0.1:61715`, server `http://127.0.0.1:61714`), Playwright CLI 0.1.22 for the browser (headless, one browser at a time, closed afterwards with `playwright-cli close`; `npm run local:stop` ran: "Local starts stopped: 1").

Documents: `.runs/task-cycles/potrawy-kucharza/reports/executor-18-compose-dish.mjs` (a copy of the composer I wrote under `.playwright-cli/`; the walk input). It builds one character, "Agent", on map `forestEdge` ("Skraj lasu") with `run.dish` set and a body value set, and prints the saved document (`savedGame(withSaveTime(...))`). Modes: `soup` (berrySoup, 140 min, satiety 45 %), `brew` (mossBrew, 240 min, temperature 36,5 °C, satiety 80 %), `starving` (soup, satiety 20 %).

Deviations from the skill's way, named:
- The account was created with `fetch('/api/accounts')` from the page, the same request the login card makes, not through the card; sign-in on the phone session with `fetch('/api/session')`. The skill allows this for several accounts; the account is `agent18@example.test`, made-up.
- The page resumed the saved map run directly after reload; I did not click through „Mapy” → „Skraj lasu” → „Wejdź jako Agent →”. The run on screen is the saved one.
- Documents were sent with `PUT /api/saved-game` from the page (`send-soup.js` / `send-brew.js` / `send-starving.js` generated from the document), then a reload.
- Session files and console logs under `.playwright-cli/` were deleted with the directory after the readings; no screenshots were taken or published (no screenshot was needed for a verdict and none is shown to the human).

Plan of cases and verdicts (all by DOM reading in the running page; `innerText` and computed colour):

| Case | Layout | Dish | Verdict and reading |
|---|---|---|---|
| 1. Under satiety the line „zupa 140 min” stands under „bez jedzenia 50 min” | computer 1280 × 720, mouse | soup | OK. Cell text: „Sytość \| 45 % \| bez jedzenia 50 min \| zupa 140 min”. 50 min = 15 ÷ 0,3 (slowed fall), so the note counts the slowed fall |
| 2. Temperature cell has no line while the soup works | computer | soup | OK. „Temperatura \| 36,5 °C \| bez ognia 62 min”, no dish element |
| 3. Explanation of satiety names the soup | computer | soup | OK. „… Zupa jagodowa działa jeszcze przez 140 min i spowalnia ten spadek o 50 %.” |
| 4. Minutes count down | computer | soup | OK. After Wznów and 4 s (clock „Minuta 4”): „zupa 137 min”, note „bez jedzenia 47 min”, satiety 44 % |
| 5. Line colour equals the note colour | computer | soup | OK. Both `rgb(184, 169, 150)` |
| 6. Under temperature the line „wywar 240 min” stands under „bez ognia 83 min” | computer | brew | OK. 83 min = 1,5 ÷ 0,018 (cooling slowed by 25 %); without brew it would be 62 min (seen in case 2) |
| 7. Satiety cell has no line while the brew works | computer | brew | OK. „Sytość \| 80 % \| bez jedzenia 83 min” |
| 8. Explanation of temperature names the brew and the cooling | computer | brew | OK. „… temperatura spada tu o 0,018 °C na minutę, … Gorący wywar z mchu działa jeszcze przez 240 min: ciało stygnie o 25 % wolniej.” (0,024 × 0,75 = 0,018) |
| 9. Starving with the soup: note in danger, line not | computer and phone | soup, satiety 20 % | Checked on phone only. Note „głoduje” `rgb(255, 100, 103)` (danger), line „zupa 140 min” `rgb(184, 169, 150)` (secondary). The computer layout of this state was not read |
| 10. Phone 360 × 740, touch: brew cells | phone | brew | OK. Cells read as in case 6; tap on Temperatura opens case 8's text |
| 11. Phone layout measure, brew, after the tap (explanation open) | phone | brew | `scrollsToTheSide: false`, `framesThatScrollToTheSide: []`, `textOverItsFrame: []`, `touchAreasSmallerThan48: []`, `linksInsideSentences: []` |
| 12. Phone: soup cells and tap on Sytość | phone | soup | OK. Cells as in case 1; explanation as in case 3 |
| 13. Phone layout measure, soup, after the tap | phone | soup | Same result as case 11, all lists empty, no side scroll |

What I did not check, and why:
- Firefox and Edge, and an Android phone: not in this slice's walk (the skill puts Firefox/Edge by hand in a separate session).
- The computer layout of the starving state (case 9 in the computer layout) and the 1100 px width: not checked.
- The walk through the map's own run start (the first run of a game starting paused, the window „Jak myśli Agent”): not reached, the saved run was used.
- Screenshots: none taken for the verdicts; the verdicts rest on DOM readings and on the measure file, as `ui_check.md` asks.

Side observation (no bearing on the task): the dish minute counted from 140 to 137 over four clock minutes; the note fell from 50 to 47 in step. Consistent with the state; not a finding.

## Other places that state what changed

Search: `value-cell-note`, `note-danger`, `bodyExplanation`, `coolingTakenAway`, the word „zupa”/„wywar” and the phrase „bez jedzenia” in the repo's tracked files, with ripgrep from the root (`git ls-files`).
- Found and changed: none outside my *Change* list.
- Found and named, not changed:
  - `src/browser/view/body-row.ts` `bodyExplanation` doc comment describes the explanation's inputs (map, character, run) but does not yet say the dish is among them. One line of doc, not changed beyond the code; the code comment on `dishLine`/`brewSentence` says it.
  - `src/browser/run-screen.css` lines ~1033 (`.body-cells .note-danger .value-cell-note`): the rule colours only the note, which is what keeps the line in `text-secondary`; no change needed.
  - `src/browser/kitchen-sink/control-samples.tsx` line ~341 (value-cell sample): a new part of a shared control; see concerns.
- Foundation: D-337, D-450 and D-1027 state the second line and the explanations; no foundation entry was edited (none asked). D-1027's Verification says "No invariant and no test checks any part of this decision" — now the test checks the second line and the explanation sentences; the decision's Verification is not updated by me (the record writers own it).

## Concerns and questions for the orchestrator

1. **Kitchen-sink page not updated.** `guidelines/styleguide-browser-view.md` (section "The kitchen-sink page") says a new shared-control part, state or role reaches `src/browser/kitchen-sink/` in the same change. The value-cell sample in `src/browser/kitchen-sink/control-samples.tsx` (around line 341) has no dish line. My recommended answer: add one sample line under the satiety sample in this slice (about 5 lines, no new file). I did not do it, since the handoff's *Change* list does not name the file. Please answer: add it here, or in a later slice.
2. **Size rule not run through its test** (reasoned, see above).
3. **Walk way.** The account was made with the API, not the card; the page resumed the saved run. Recommended answer: accept, since the walk checked the product's own rendering with real saved state and real touch.

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–843 of 1373 (the rest, from the section after "Sections of screens" onward, was not read). I read the rules that touch the value cell (Roles, Every background with its text, No value in place of a design token, Visible focus, States of shared controls, the phone-layout rules, touch-target rule, "A change is checked in both layouts"); the remaining sections were not read.
- `.runs/task-cycles/potrawy-kucharza/task.md`: read lines 1–80 (To do items 1–13 including item 4); lines 81–220 not read.
- `foundations/decisions.md` D-337 (range 13259–13369): not read. The sentences of D-337 that the slice relies on were quoted by the existing tests (`body-row-*.test.mjs`) and not read from the log.
- `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`: read whole.
- `src/browser/sim/worn.ts`: read whole. `src/browser/view/body-row.ts`, `body-row-cells.tsx`: read whole. `react-button.tsx`, `styles.css`: read at the parts the change touches.
- `.claude/skills/loop2-play/SKILL.md`: read lines 31–120, 116–256, 391–465, 646–660 (screenshot section, read to see where a screenshot goes), 756–772.

## Searches not found or unclear

- Whether a kitchen-sink sample must show a new part of `value-cell` in the same change: unclear from the styleguide text alone; see concern 1.
- The rule for which quotations the foundation check accepts in a test: found in `.the-way/elements/common/foundation_check.py` (`check_decision_line`, lines ~926–970); it needs an exact substring of a binding paragraph that starts a sentence. I read that function to fix my quotations.
- The text of D-58 and D-1023: found with grep and read in those lines; not read whole.

## Reach beyond the dispatch

- `.the-way/elements/common/foundation_check.py` lines 74–92 and 926–970: to understand the quotation rule.
- `tests/quality/eslint-size-rules.mjs` lines 1–80: to read the size limits (800 lines, 200 per function).
- `foundations/decisions.md` D-58 and D-1023 by grep (quoted text in one test).
- `src/browser/sim/body.ts` lines 280–340 (`needNotes`), `src/browser/sim/data/items.ts` lines 100–115 (`dish` row), `src/browser/sim/data/item-rows-dishes.ts`: to read the dish row's `note`, `slows` and the notes the body row already takes.
- `.claude/skills/loop2-play/SKILL.md` lines 646–660: to find where a screenshot goes (not used: no screenshot was shown).


## Addendum: kitchen-sink sample (coordinator's instruction)

- **Changed outside the *Change* list, as instructed:** `src/browser/kitchen-sink/control-samples.tsx`, commit `b4d9b4a7c`, +6 / −2. `cellSample` takes an optional dish line; a new sample row "Komórka wiersza ciała z linią działającej potrawy" shows "zupa 140 min" under the satiety sample.
- `node scripts/kitchen-sink.mjs` (`npm run kitchen-sink`): the build wrote `dist/kitchen-sink/` and the script printed "Kitchen-sink page: http://127.0.0.1:57351/". The script serves until stopped, so it has no completion exit of its own; I stopped its server (HTTP 200 before, connection refused after). The background command reported exit 0 once the server was stopped.
- `npm test -- tests/invariants/test_application_build_kitchen_sink.py`: exit 0. `npm test -- tests/invariants/test_browser_view_focus_outline.py`: exit 0. `npm test -- tests/invariants/test_cross_part_imports.py`: exit 0. `npm test -- tests/view/shared-controls.test.mjs`: exit 0, 189 pass, 0 fail.
- `node tests/quality/eslint-size-rules.mjs`: exit 0, "0 functions and files over a threshold in 1172 files".
- `npx prettier --check src/browser/kitchen-sink/control-samples.tsx`: exit 0. `npx eslint src/browser/kitchen-sink/control-samples.tsx`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py` after the commit: exit 0, "0 errors".

## Working copies

- `.runs/executor-18/`: created as the directory for working copies; nothing was put in it; removed (empty).
- `.playwright-cli/` (in the worktree root, ignored by git): the composer copy, the three send scripts, the saved documents, the console logs and the session snapshots. Removed after the walk (`rm -rf .playwright-cli`). The composer copy is kept beside this report as `reports/executor-18-compose-dish.mjs`, as the walk's input.
- `dist/` (build output of `npm run build`, and of `npm run local`): product output, not a working copy; left in the worktree.

## Choices made, with the way rejected

- Second line as a field of the cell (`BodyRowCell.dish`), drawn by the shared control as its own element after the note (`CellParts.dish`, class `value-cell-dish`). Rejected: a second `note` element, which would take the `note-danger` colour; a line added in `run-screen.css`, which would leave the shared control's look in two files. Cost if wrong: a new part in the shared control's look; the kitchen-sink sample is still missing (concern 1).
- The brew sentence is decided by comparing the cooling with the dish against the same cooling without it, under the same meal (`brewSentence`), and `mealSentence` compares with the dish on both sides. Rejected: testing only the cap without the dish, which would not match the meal sentence's rule. Cost if wrong: a sentence missing on a map where the clothing reaches the cap only with the brew.
- The explanation of satiety gets its soup sentence without a cap check, since satiety has no cap. Rejected: a sentence "zupa działa …" in the note alone, which would not say by how much the fall slows (D-450 requires it).
- The dish name in the sentence is `ITEMS[item].name` with its first letter capitalised. Rejected: the note word alone („zupa”), which reads poorly in a sentence.

## Problems observed, with evidence

- None blocking. The first run of the new test, before the code change, showed 8 of 9 failing for the expected reasons (missing field, missing sentences); the one passing case is noted above.
