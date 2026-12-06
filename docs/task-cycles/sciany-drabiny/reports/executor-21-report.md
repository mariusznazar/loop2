# Report — executor of Slice 21 (task cycle `sciany-drabiny`)

**Status:** done with concerns (one failing test of the file `tests/view/maps-screen.test.mjs` fails on the base too; see Checks)

**One-line note:** The three warning reads and the „Wejdzie” read now use `backpackCap` (the height, D-64) instead of `traits.carryingCapacity`; the walk in the running product shows „Wejdzie: patyk 20” for the wearer and „patyk 15” for the bare character.

**Commits (branch `task/sciany-drabiny`, base `2865023b`):**
- `88291bef` fix: :bug: the screen's „Wejdzie” line, the clipped-plan warning of the card and the header and of the end window read the backpack's height (D-64)

**Files changed (added / removed lines):**
- `src/browser/view/end-window.tsx` +2 / −1 (import added; the warning read replaced in place, so `EndWindowView` keeps its line count)
- `src/browser/view/run-header.tsx` +2 / −1 (import added; read replaced in place)
- `src/browser/view/maps-screen.tsx` +2 / −1 (import added; `const capacity = backpackCap(character);` at `CharacterRow`, which keeps its line count)
- `tests/view/maps-screen.test.mjs` +48 / −0 (new test: the height raised by „Plecy” is what „Wejdzie” and the warning read)
- `tests/view/run-header.test.mjs` +39 / −0 (new test: the header's warning reads the height)
- `tests/view/end-window.test.mjs` +35 / −0 (new test: the window's warning reads the height)

The three new tests use a map with `carryIn: 18` set in the test and restored in `finally`, a character with `gear.back = "hideCarrier"` (raise 5), and a plan of 20 sticks. Expected values are written out as literals: bare 15, worn 20, warning „…najwyżej 18 sztuk.”.

**Choices made:**
- Changed the reads at the call sites, not `tripWarning`'s signature. Choice rejected: changing `tripWarning` or `sendTake` to take the character. Cost if wrong: none seen; the rejected change would touch sim-side callers.
- Left the parameter name `capacity` in `src/browser/view/trip-lines.ts` (`tripWarning`, `entersLine`) unchanged, since that file is not in this slice's *Change*. It now receives the height. Named as a place outside *Change* in the search below.
- No `decision:` line quotes D-188 in the new tests (the quotes of D-188 in the view's tests belong to Slices 21b and 21c).

## Own-work check

- **Requirement:** The card's warning and „Wejdzie”, the header's warning and the window's warning must read the backpack's height (D-64), where the item on „Plecy” raises it. Also: `EndWindowView` and `CharacterRow` gain no lines.
- **Check:** (a) the new test in `maps-screen.test.mjs` run before the fix; (b) mutation: the read in `run-header.tsx` and in `end-window.tsx` put back to `carryingCapacity`, each test run and then the file restored; (c) line count: `EndWindowView` and `CharacterRow` unchanged, only one-line replacements; (d) the size test `tests/quality/test_function_and_file_size.py` run.
- **Result:** (a) failed before the fix: `expected "Wejdzie: patyk 18", got "Wejdzie: patyk 15"`. (b) run-header mutant: exit 1, the new test fails; restored, exit 0 on the fixed file. end-window mutant: exit 1, the new test fails; restored, exit 0. (c) confirmed by `git diff` (3 lines per file). (d) exit 0.

## Walk of the running product (`.claude/skills/loop2-play/SKILL.md`, `walkthrough.md`)

Change alters what a user sees (numbers on the Mapy card), so the walk ran.

- **Way:** `npm run local` (start line `Local game: https://127.0.0.1:53874`), an account made through the login card with the made-up address `walk21@example.test`, a composed save document (`.runs/task-cycles/sciany-drabiny/reports/executor-21-walk-state.json`, made by `executor-21-walk-compose.mjs` from the built simulation), sent by the page's save request (`200 {"revision":1}`), then Playwright MCP through the skill's CDP certificate workaround. Browser: Chromium (Playwright MCP), at the default viewport. Local start stopped after the walk.
- **Plan of cases and verdicts:**
  1. Card of Skraj lasu (`forestEdge`, no entry cap in the data), „Agent” wearing `hideCarrier`, plan 20 sticks, chest 25 sticks → „Wejdzie: patyk 20”. **Pass.**
  2. Same, control: the same state with `back` null, saved as revision 2 → „Wejdzie: patyk 15”. **Pass** (the difference is the worn item).
  3. Warning on that card for the wearer → none, since the map has no entry cap. **Pass.**
  4. Header of a run and the end window with a cut plan on real data → not reached: the real maps with an entry cap are `wasteland` and `wastelandDen` (cap 10) and `forestLair` (cap 0). With those caps the warning is the same before and after the change (both 15 and 20 are above 10), so the real data cannot show the difference. Covered by the unit tests above instead. **Unchecked, reason given.**
  5. „Wejdź” sends 20 pieces with the item worn → not walked. The send already uses `backpackCap` (`src/browser/sim/game.ts`, not changed). **Unchecked.**
  6. Side observation: the catalog shows „Las · 0 z 10” while `maps-screen.test.mjs:229` expects 9 (see Checks).
- **What I did not check:** the phone layout (the slice changes no layout); no screenshot shown to the human (the change alters a number in text; verdicts rest on DOM reads, as `ui_check.md` allows when the case can be read from the page); the header and window on the running product (case 4).
- **Requirements left to a later slice:** none of the walk's requirements; D-188's view tests belong to Slices 21b and 21c.
- **Errors outside the task's scope:** none found by the walk.

## Checks (command and exit code)

- `npm test -- tests/view/maps-screen.test.mjs` → exit 1 after the fix: 53 pass, 1 fail: `with no map named the catalog holds the open maps alone…` (`expected ["Las · 0 z 9"], got ["Las · 0 z 10"]`, line 229). **This test also fails on the base** (measured with the four files stashed and restored; same failure, exit 1). Not my slice's; not changed. Before the fix the new test failed (exit 1, see Own-work check).
- `npm test -- tests/view/run-header.test.mjs` → exit 0 (25 pass).
- `npm test -- tests/view/end-window.test.mjs` → exit 0 (15 pass).
- `npm test -- tests/view/trip.test.mjs` → exit 0.
- `npm test -- tests/invariants/test_content_identifiers.py` → exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py` → exit 0.
- `npm run build` → exit 0 (for the walk).
- `npx prettier --write` on the six changed files → exit 0 (formatting only).
- Not run: the full gate (`npm test` with no file), as the handoff forbids; `foundation_check.py` (not named by this slice's *Checks*).

## Working copies

No worktree or clone was made. `.runs/executor-21/` holds my logs, the composing script, the state file and the diff of the work (`slice21-work.diff`); these are plain files, not copies to remove. The `.playwright-mcp/` files the browser tool wrote (console and snapshots, no screenshots) sit in the working tree's ignored output and are not removed by me. The local start is stopped.

## Other places that state what changed

- Searched `carryingCapacity` and `backpackCap` in `src/` and `tests/`. Places that read the capacity as the height: `src/browser/view/end-window.tsx:113` (changed), `src/browser/view/run-header.tsx:75` (changed), `src/browser/view/maps-screen.tsx:262` (changed; feeds `:264` and `:333`). Others already use `backpackCap`: `src/browser/view/body-row.ts:328`, and the simulation files.
- Named, not changed (outside *Change*): `src/browser/view/trip-lines.ts` — `tripWarning(plan, capacity, map)` and `entersLine(plan, chest, capacity, map)` keep the parameter name `capacity`, which now holds the height.
- Test quotations: the existing `tests/view/run-header.test.mjs` and `end-window.test.mjs` tests quote D-188 with the words of the carrying capacity; those quotations belong to Slices 21b and 21c and are not changed here.
- Styleguide: no text, role or layout changed; no styleguide edit needed.

## Unread material

- `guidelines/styleguide-browser-view.md` (2426 lines): read whole for lines 1–840 and at 1100–1170 and 2305–2324; lines 840–1100 and 1170–2305 and 2324–2426 not read whole (what I did read covered the Mapy card's rules, the end window's cut-plan line, and the states of shared controls). It is over a read's cap; read in parts with the Read tool, and the parts about layout and touch were not needed for a change of a number.
- `guidelines/testing.md`: read lines 6–157 (levels, choosing the level, expected values, changing a test, behaviour not implementation); lines 157–509 not read (trust boundaries, AI in tests, mutation, flaky tests, recipes, examples).
- `.claude/skills/loop2-play/SKILL.md`: read lines 1–100, 285–352 and 420–476; lines 100–285, 352–420, 476–499 not read (phone layout, console, motion frames, screenshot, ending the check). Not needed for the walk's cases, which were a desktop card read.
- `foundations/part_map.md`: read lines 3–33 only; the rest not needed.
- `foundations/decisions.md`: read D-64 (6891–6918), D-188 (9507–9530), D-187 (9481–9506), D-329 (11178–11207), D-439 (13443–13481) whole. `foundations/invariants.md`: function-and-file-size whole.
- Passages of `task.md` (line 28) and `plan.md` rows: as the handoff copies them; not opened.
- `src/browser/view/trip-lines.ts`, `src/browser/sim/character.ts`: read whole.
- Slice 6 report and probe (`executor-6-probe-card.mjs`): not read; the handoff's description was enough.

## Searches not found or unclear

none

## Problems as observed

- `tests/view/maps-screen.test.mjs:229` fails on the base (`Las · 0 z 9` expected, `Las · 0 z 10` shown). The product shows 10. Not in this slice's *Checks*; not fixed here; the orchestrator should carry it to the request as a failure of the base.
- The walk hit a certificate error that the skill's CDP workaround fixes; no product defect there.
