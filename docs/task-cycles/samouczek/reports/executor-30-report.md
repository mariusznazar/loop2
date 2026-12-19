Executor of slice 30 (the steps of the first map run) — report

**Status:** done with concerns (concerns: the reaches beyond the *Change* list below, two differences from the mockup, one observation of the step placement at 1280 × 720; none blocks the slice).

## Commits
- `ef5841ed` feat: the screen of a map run marks the scene, the frame „Teraz / Potem”, the body row, the bar of the solving condition, „Wznów”, the program and its list of rules for the seven steps of the first map run, and the dead slots … gone (6 files, +416 −32).

Files: `src/browser/view/world-area.tsx` (+, −: marks on `.scene-place` and `.now-frame`, `mark="runBodyRow"` to the body row; `underNow`/`underCells` props removed), `src/browser/view/run-header.tsx` (marks `runSolvingBar` on `.run-header-solving`, `runResume` on the „Pauza”/„Wznów” button through a callback ref, since `ReactButton` takes no attributes), `src/browser/view/program-head.tsx` (`hintStack` slot, its prop type, the comments and the import removed), `tests/view/tutorial-first-run-steps.test.mjs` (new, 5 cases), and outside the *Change* list `src/browser/view/program-panel.tsx` and `src/browser/view/body-row-cells.tsx` (reaches below).

## Checks (command, exit code)
All run from the worktree; each `npm test -- <file>` takes one file (D-77). No full gate was run.
- `npm test -- tests/view/tutorial-first-run-steps.test.mjs` — first run (before code) exit 1: 4 of 5 failing at assertions (marks missing: "runScene is marked once: expected 1, got 0"; steps `expected {...}, got null`; "what the case presses stands"); the 5th (Programy panel carries no mark) passes vacuously before the code and was seen failing with a deliberate break (`if (mode === "run")` replaced by `if (true)`: "expected 0, got 1"), then restored. After the code, one case of mine failed for my own wrong expectation (`ruled()` already holds content revision 1 through `setProgram`; the case now compares with the revision read before the steps) — fixed; final: exit 0, 5 pass.
- `npm test -- tests/view/run-header.test.mjs` exit 0 (26 pass).
- `npm test -- tests/view/world-area.test.mjs` first run after the code exit 1 (1 fail: "expected ["card now-frame","body-row"], got ["card now-frame",""]" — my first design wrapped the body row in an element; this is a failing check of my slice, not of the base); I dropped the wrapper for a `mark` prop of `BodyRowCells`; final exit 0 (20 pass).
- exit 0: `tests/view/screen-focus.test.mjs` (2), `account-screen.test.mjs` (135), `run-screen.test.mjs` (25), `program-panel.test.mjs` (62), `body-row-explanation.test.mjs` (6), `body-row-cells.test.mjs` (9), `tutorial-layer.test.mjs` (12), `tutorial-first-run.test.mjs` (8), `tutorial-tracker.test.mjs` (16), `run-screen-phone.test.mjs` (11), `run-screen-phone-acts.test.mjs` (9), `headquarters-screen.test.mjs` (66), `character-screen.test.mjs` (47), `maps-screen.test.mjs` (5).
- `npm test -- tests/invariants/test_browser_view_token_values.py` exit 0 (4 OK); `npm test -- tests/quality/test_function_and_file_size.py` exit 0 (2 OK).
- `npx eslint` on the five changed sources and the test: no output (clean); `npx prettier --check` on them: clean.
- `python -B .the-way/elements/common/foundation_check.py` exit 1 with exactly the two lines the handoff allows: `guidelines/styleguide-browser-view.md:1498` and `:1524` "`D-517` is withdrawn" (slice 39 fixes them). My test's three `// decision:` lines (D-482, two quotations) did not add an error.
- Failing tests on the base: none that fail after the change on the base; the only failing runs are the two of mine above, both fixed before the commit.
- Not run: the full gate (`npm test` with no file) — the orchestrator's or CI's; `check_instructions.py` — not named by the slice.

## Own-work check
- Requirement most likely not met: "the steps stand one after another …, „Pierwsza reguła” only while the copy holds no rule, whose „Dodaj: Zawsze → Eksploruj” writes that rule as Slice 15 gives, and „Ruszamy” resumes; skipped, they write no rule; on the phone „Program” stands picked and no step picks a tab". Checks: the three flow cases of the new test (7 steps with `Samouczek · n z 7` and the rule written into the copy and its program with content revision 0 → 1 and no `.copy-line` of an unsaved change; 6 steps with a rule, program untouched; „Pomiń samouczek” writes nothing and leaves the map run paused) — all pass; and the walk below (phone: the „Program” tab read as picked at every step).

## Walk of the running product (`walkthrough.md`, `ui_check.md`)
The change alters what the screen of a map run shows, so the walk applies. Where checked: Windows 11, Chromium through Playwright CLI 0.1.22, `npm run local` over HTTPS at a local address; desktop at a page area 1280 × 720 with a mouse, phone at 360 × 740 with touch (`.playwright/cli.phone.config.json`, taps). The game states were composed with the loop2-play way (a one-off script building a game with the character „Ala”, the hints of the first visits and of the skills window counted as shown so that only the window and steps of the first map run stand; with and without the rule „Zawsze → Eksploruj” in her program), sent with `PUT /api/saved-game`. The script was in my directory for working copies and is removed.

| Case | By what | Verdict |
|---|---|---|
| Window „Jak myśli Ala” stands first, the clock reads „Minuta 0 (pauza)”, no side scroll (both layouts, both states) | DOM read in the browser + screenshot | pass |
| No-rule copy, desktop: 7 steps „Samouczek · 1 … 7 z 7” in order scene, „Teraz” i „Potem”, Ciało, Cel mapy, Program, Pierwsza reguła, Ruszamy; frame overlaps neither its lit element (0 px²) nor the run header; no side scroll | DOM read of rects at every step + screenshot of each | pass; observation 1 below |
| No-rule copy, phone: the same 7 steps; „Program” tab picked at every step; no side scroll; frame overlaps no lit element | DOM read + screenshot of each | pass |
| „Dodaj: Zawsze → Eksploruj” writes the rule (list shows „1.1 Zawsze → Eksploruj”) and step 7 follows; „▶ Wznów” resumes („Minuta 0” running, no step standing) | DOM read after the walk, desktop and phone | pass |
| Copy with a rule: 6 steps „n z 6”, no „Pierwsza reguła”, last is „Ruszamy” with „▶ Wznów” (desktop and phone) | DOM read + screenshot of each | pass |
| Phone: the tabs are out of reach while a step stands | a touch at the „Plecak” tab at step 2 hit the step frame (`elementFromPoint` inside `.tutorial-step`), tab stayed „Program”; at other steps I did not probe (the reach layer is an earlier slice's, with its own test) | partly checked: reach by cover at step 2 only |
| Side observation | see below | — |

Screenshots (every step and the window in both layouts, no-rule state 8 each, rule state 7 each; made-up account only, no address visible), commit `cd8549d17fdea4e404d7ca4810ec86fd9b475440` of `github.com/mariusznazar/screenshots`, branch `loop2/samouczek`, directory `loop2/samouczek/`, files `w30-<desktop|phone>-<norule|rule>-<nn>-<element>.png`. Link form: `https://github.com/mariusznazar/screenshots/blob/cd8549d17fdea4e404d7ca4810ec86fd9b475440/loop2/samouczek/w30-desktop-norule-02-runNowNext.png?raw=true` (replace the name; the 30 files are `w30-desktop-norule-00-window`, `-01-runScene`, `-02-runNowNext`, `-03-runBodyRow`, `-04-runSolvingBar`, `-05-runProgram`, `-06-runEmptyProgram`, `-07-runResume`; `w30-desktop-rule-00-window` … `-06-runResume` (no `runEmptyProgram`); the same eight and seven for `phone`). The record of the cycle keeps no image.

What I did not check: the mockup side by side as images (I compared in words from `samouczek.html` lines 190–210 and 292–313); 1100 px; Firefox/Edge; step placement while the lit element or the frame is partly under a sticky element on the phone beyond the screenshots; the touch probe at steps other than 2; a first map run that dies or stops at a discovery during the steps (nothing runs while they stand).

### Differences from the mockup (named, each)
1. „Teraz” i „Potem” (step 2) lights the whole card of the frame, scene included (`.now-frame`), because in the game the frame „Teraz / Potem” is one card that holds the scene and the rows (D-334) and the rows are subgrid children of that card, so no element holds only the rows; the mockup lights only the `.nowbox` rows (`id="now"`) below the scene. Cost if wrong: a wrapper of the rows needs a change of `run-screen.css` (subgrid) and `now-rows.tsx`; decision for the orchestrator.
2. Step 4 „Cel mapy” lights the bar of the solving condition (`.run-header-solving`), as the mockup lights `#goal`; the text differs by the table of the task (no map name). Step 7 lights the main button „Pauza”/„Wznów” itself (the mockup `#pausebtn`), not a new button. Step 5 lights the whole program panel (the mockup lights `#prog`, the card with the head and rules); the step „Pierwsza reguła” lights the list of rules area (`.program-editing`), the mockup lights the „+ reguła” button (`#addrule`). The marks are unconditional (not only while the copy holds no rule) so that the element does not vanish while „Dodaj” writes the rule; the tracker alone decides that the step stands only for a copy with no rule (`sim/hints.ts`, `standingSteps`).

## Choices (way rejected, cost if wrong)
- The body row carries its mark through a new optional prop `mark` of `BodyRowCells` (file outside the *Change* list). Rejected: a wrapper element in `world-area.tsx` — it broke `world-area.test.mjs` (the area's structure is asserted) and I would have had to change that test with no requirement behind it. Cost if wrong: one prop to remove.
- „Wznów” is marked through a callback ref (`buttonRef`) because `ReactButton` takes no attributes. Rejected: a data attribute in the shared control (a change of a shared control, `shared-controls.test.mjs` case, outside the slice). Cost: if the control starts to set attributes itself, the ref still works.
- The program mark (`runProgram`) and the list mark (`runEmptyProgram`) are set in `program-panel.tsx` only for mode `"run"`, so the panel of Programy carries none (guard test).
- No move of code ahead of a size threshold was needed (the size test passes).

## Reaches beyond the handoff
- `src/browser/view/program-panel.tsx` (outside the *Change* list): `RunHead` lost its `hintStack` prop, so the call `hintStack={null}` had to go (compile error otherwise), and the panel is the only place that holds the program's root element and the list's element, so the marks of `runProgram` and `runEmptyProgram` stand there. Why: `program-head.tsx` returns a fragment and holds neither element.
- `src/browser/view/body-row-cells.tsx` (outside the list): the `mark` prop above.
- No foundation entries or guidelines beyond the named ones were read for this reach. `tests/view/page-document.mjs`, `tests/view/run-screen.test.mjs` (pattern of building the screen), `src/browser/sim/hints.ts`, `src/browser/sim/tutorial.ts`, `src/browser/view/tutorial-layer.tsx`, `src/browser/view/page-places.ts`, `src/browser/view/controls/react-tutorial-step.tsx` (parts), `src/browser/view/now-rows.tsx`, `run-screen.tsx`, `run-screen.css` (parts) and `.claude/skills/loop2-play/compose-state.mjs` were read to place marks and build the walk. `foundations/decisions.md` D-482, D-518 and D-519 read whole; no other decision read.

## Other places that state what changed
- Searched (all tracked files outside `.the-way`, with `rg -U`): `hintStack`, "stack of the hints", `underNow`, `underCells`, and the names `runSolvingBar|runResume|runEmptyProgram`.
- Changed (in files of my *Change*): `world-area.tsx` (props and header comment), `program-head.tsx` (slot, type, comments), `run-header.tsx` (header comment).
- Named, not changed (outside my *Change*): `src/browser/view/now-rows.tsx:142,148,154,180` — the dead `underNow` prop and its comment (no caller; remove in a slice that owns the file); `src/browser/view/body-row-cells.tsx:57,236,296` and the module comment lines 8–9 ("What the screen gives it for the place under the cells, its hints (D-482) …") — the dead `underCells` prop, still exercised by `tests/view/body-row-explanation.test.mjs:75`, so removing it needs that case changed with it; I did not touch the prop since the file is outside my list and a test pins it. No place in guidelines or foundations states "the stack of the hints" any more.
- Code taken over: none.

## Unread material
- `guidelines/styleguide-browser-view.md` (1747 lines): read lines 1–560 (Roles, token values, visible focus, contrast, States of shared controls up to the pick cell), 1039–1073 (both layouts check), 1290–1319 (focus, menu bar), 1496–1535 (editing, Hints of the tutorial, start of Siedziba), 1667–1708 (The screen of a map run). Not read: 560–1039, 1073–1290, 1320–1495, 1536–1666, 1708–1747 (rest of the shared-control states, kitchen sink, layout rules, button rules, menu bar, headings and cards, screens Siedziba/Postać/Mapy/Programy/Wiedza, list of accounts). The sections I read hold nothing that I found contradicted; the part of the file I did not read may.
- `guidelines/coding-browser-module.md`, `guidelines/coding.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`: read whole (the trust-boundary table of `testing.md` skimmed, not studied).
- `.claude/skills/loop2-play/SKILL.md` lines 1–290 and 480–550 read; 290–480 (console, frames, compose-state, which I used by reading `compose-state.mjs` and lines 400–470) in part.
- The task `task-frozen.md` lines 30–69 read (To do items 1–11 up to the start of the table, rows of the table through the second block); the rest of the table and the sections after it (lines 69–140) read in part; mockup `samouczek.html` lines 186–214 and 286–330 read, not the whole file.
- Foundation entries "rows 1, 13" of the handoff: I read D-482 whole (its relevant rows), D-518, D-519; I did not locate "rows 1, 13" as such (the handoff does not say of which file), so I took them as the task's To do items 1 and 13 whose text I read in part.

## Searches not found or unclear
- "Foundation entries, rows 1, 13" under *Read* names no file or table; unclear which entries are meant.
- The handoff's *Change* lists no file that can hold the program's marks or the body row's mark (`program-panel.tsx`, `body-row-cells.tsx`); the plan seems to have taken them from `world-area.tsx`/`program-head.tsx` alone.

## Observations (not corrected)
1. At 1280 × 720 the step „Program” (5) lights a program panel taller than the window can hold with the frame below it: the top of the panel (the list „Program:” and its buttons) stands 28 px (no-rule state) or 74 px (rule state) above the window's top edge, the frame under it, overlap 0 px². The frame stands only under or above its element (`react-tutorial-step.tsx`, an earlier slice), though room stands at the left of the program. Not a violation of "the frame never covers the element"; it is the placement of the shared step.
2. On the phone the frame of step 5 stands at the top of the window (y 0) over the menu bar's place while the menu bar is scrolled out of the window (scroll 506 px); no overlap of the bar is possible there.
3. Steps 1 and 2 both light the scene on the desktop (step 2 lights the card that holds it) — difference 1 above.

## Working copies
- `.runs/executor-30/` of this worktree (the composing script, the walk JSONs, the log of `npm run local`): removed. `.runs/screenshots/` (the clone for the push, deleted after the push, as the skill says): removed. The local game start: stopped (`npm run local:stop`, "Local starts stopped: 1"). `.playwright-cli/` of the worktree: emptied. The Playwright CLI session: closed. Nothing stands outside the worktree except the pushed screenshots.
