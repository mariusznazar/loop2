Status: done

# Slice 16 report — the memory of the chronicle: the pick of the phone and the counter of new entries

## Commits and files
- `86fdd6ef` on `task/ekran-wyprawy` (base `fc43258d`): `src/browser/view/chronicle.ts` (+74/-11), `tests/view/chronicle-picks.test.mjs` (new, +268).
- `createChronicle` still far under D-425's 200 lines (ESLint size run OK); no move needed, none made.

## What was made
- New types `PhoneTab` ("program" | "chronicle" | "backpack") and `ChronicleLayout` ("computer" | "phone"); snapshot gains `phoneTab` and `newEntries`; `Chronicle` gains `pickPhoneTab(tab)` and `setLayout(layout)` (the screen, Slice 17, tells the layout; the memory starts as "computer").
- Both picks live apart; a layout change changes neither, only `setLayout` may zero the count (when the new layout shows the chronicle). A send (mapRunStarted without mapRunEnded in the same result) picks "chronicle"/"all"/"program"; "Restart" keeps all picks. A memory built after a reload starts with "chronicle" and "program".
- Count: each entry added while the chronicle is not shown in the layout in force adds one; showing it (pick or layout change) zeroes it; `clear()` (send, "Restart", "Zakończ") zeroes it. Not in state, save or storage (memory of the page only).

## Checks (command, exit code)
- `npm test -- tests/view/chronicle-picks.test.mjs` — failing run first (assertions failing on stubs: `actual 0 expected 1` etc., exit 1), then passing, exit 0 (9 tests).
- `npm test -- tests/view/chronicle.test.mjs` — exit 0
- `npm test -- tests/view/tabs-area.test.mjs` — exit 0
- `npm test -- tests/quality/test_function_and_file_size.py` — exit 0 ("OK")
- `npx eslint src/browser/view/chronicle.ts tests/view/chronicle-picks.test.mjs` — exit 0
- `npx prettier --check src/browser/view/chronicle.ts tests/view/chronicle-picks.test.mjs` — exit 0
- `python -B .the-way/elements/common/foundation_check.py` — exit 0 after the fix below ("0 errors"); first run exit 1, 6 errors: my `decision:` quotations began mid-sentence; fixed to quote from the start of the decision's sentence.
- Also run, extra: `tests/view/chronicle-loot`, `hints-run-screen`, `run-screen`, `maps-record` `.test.mjs` — exit 0 each.
- Not run: the full gate (`npm test` without a file), held back as the handoff says. No test outside the slice's Change broke, so no failing test to measure on the base.

## Own-work check (WAY-164)
Requirement most likely missed: "a change of width through 1280 changes neither pick, and the counter counts while the chronicle is not shown in the layout in force" (Settlements row 19). Check: the tests "a change of the layout ... changes neither pick" and "the counter counts while ... whatever the other layout picked" (computer "Teren" + phone "Kronika" across `setLayout`). Both pass. Mutations applied to the code and each made the file fail (exit 1), then code restored (exit 0): send not resetting the phone pick; `shown()` ignoring the layout; `clear()` keeping the count; counting while shown; `setLayout` resetting the phone pick.

## Walk
No walk: this slice's Goal says no change a player sees (Slices 17 and 19 show the tabs and the counters and walk them); nothing calls the new methods yet. The handoff's general walk paragraph gives way to the Goal.

## Other places that state what changed
Searched `createChronicle`, `ChronicleSnapshot`, `pickTab` across tracked files outside `.the-way`: consumers are `src/browser/view/tabs-area.tsx`, `game-view.ts` and tests; none states the snapshot's fields or the send's reset in prose. Changed: the header and `createChronicle` doc comments of `chronicle.ts` (in the Change). Nothing else named.

## Choices (with the way rejected and cost if wrong)
1. After a send on the phone layout the first activity's entry (a wait at minute 0) counts as +1, because "Program" is picked and the entry is gained while the chronicle is not shown: the count always equals "entries gained since the clear while hidden". Rejected: skipping entries recorded in the same result as the start. Cost if wrong: the counter would show "+1" right after a send; one line in `add`/`clear` order to change. Tests "a send and „Restart” zero the count with the entries..." and the first test pin this (newEntries 1 after send).
2. The paragraph of the last encounter (an `attacked` event) is not an entry and adds nothing.
3. `setLayout` is not in the snapshot (the screen holds the layout); the memory starts as "computer" so a screen that never calls it (before Slice 17) changes nothing a player sees.
4. Layout change that shows the chronicle zeroes the count and notifies listeners once.

## Reach beyond the dispatch
None.

## Defects / mismatches
- The plan says D-339 at `foundations/decisions.md:12982-13028`; the handoff's current range 13013-13060 held (read as that). D-383 read at 13373-13391 as the handoff gives.
- Test lint: none.

## Unread material
- The handoff said to read each guideline whole: all five were read whole (`styleguide-browser-view.md` 1-1658, `coding.md`, `coding-browser-module.md`, `testing.md`, `src/browser/AGENTS.md`). `tests/view/chronicle.test.mjs` read 1-140 plus 520-560 and 905-945 (the handoff names 1-60). The task's passages were read as copied in the handoff, not from the frozen task file; the foundation entries D-339, D-346, D-383, D-425, D-515 read whole. `walkthrough.md` and `ui_check.md` not read (no walk, no screen change).

## Searches not found or unclear
- None not found. Unclear: the handoff and plan do not say whether the first activity entry of a send counts on the phone (see choice 1).

## Working copies
`.runs/slice-16/chronicle.ts.bak` (a backup for the mutation checks) stood in the worktree; removed by full path `.runs/slice-16`. No other copies.
