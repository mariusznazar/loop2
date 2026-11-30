# Report of the executor of Slice 22 (make-change, a slice)

**Status:** done

**Commit:** `7545a468` on `task/kamien-i-tluk` (base `b6154d93`); one commit, staged by path.

## What was made

A row of the catalog of maps now gives, after the streak and „{n} do pokonania” and before what the map takes (`⊘ wnosisz`), the fact „{n} × {Przedmiot}” of the pieces the solving condition asks in the backpack: the count of `solving.backpackItem`, the item's name from `ITEMS` with a capital first letter, in the role of the other facts (`text-secondary`, not a warning, not the record). Zbocze shows „8 h · 10 × Kamień · bez ognia 33 min · krok 8 min” in its region „Zbocze · 0 z 1”. A map that asks no pieces has no such fact.

Files changed (lines added / removed):

- `src/browser/view/catalog-lines.ts` (+17 / −4): `rowFacts` reads `backpackItem`; a local `capitalized`; import of `ITEMS`; doc comment of `rowFacts` names the new fact.
- `tests/view/catalog-lines.test.mjs`: new first case (see Tests); six older cases follow the new maps.
- `tests/view/map-catalog.test.mjs`: new DOM case for the row of Zbocze; five older cases follow the new maps.
- `guidelines/styleguide-browser-view.md`: the rule „The screen Mapy” names the fact in the list of a row's facts (place, wording, capital letter, the map with no pieces has none), and its Good and Bad lines name the Zbocze row.

(The commit's diffstat: 4 files, +210 / −44.)

## Tests

**First case, seen failing before the code.** `tests/view/catalog-lines.test.mjs`, „the pieces to hold in the backpack stand as „{n} × {Przedmiot}” after the streak and the attacks to beat, before what the map takes, the name capital and from the data”. Break each part catches: the fact after `⊘ wnosisz` or after the record; a lower-case name; the stone written into the code (a made-up condition on Las — matecznik asks 3 × rope and must read „3 × Sznur”); the fact given to a map that asks none; Zbocze counted in Las (the case reads the regions `["Las","Zbocze"]` and the header „Zbocze · 0 z 1”). Run before the code: `npm test -- tests/view/catalog-lines.test.mjs`, exit 1, the new case failing at its assertion on the missing `10 × Kamień` fact (the header, `bez ognia 33 min` and `krok 8 min` already matched); with it the six older cases failing as on the base. Expected values are written out by hand (33 minutes from the 7 °C of the data as the file's own comment gives; 8 h = streak 480; Las has nine maps).

**The older cases that follow the new maps** (cause: the new data of Slices 17–20 and the new fact, not a weakened assertion): counters „z 8” → „z 9” (Las has nine maps now; Zbocze is a region of its own), the open and solved counts („6 poznanych · 3 rozwiązane”, „8 poznanych · 4 rozwiązane”, „6 rozwiązanych z 10 poznanych”), empty places 7 → 8 (Las) and 6 → 7 (Skraj lasu and Las open), the lists of names and links (Las — jar after Las — matecznik, Zbocze last in its region), the catalog's children (two regions) and the header list. Test titles that said „eight” now say „nine”.

**New DOM case** (`map-catalog.test.mjs`, the row of Zbocze): region, link, the text of the facts and each fact an element of its own, no warning and no record in the row. Seen failing with `src/browser/view/catalog-lines.ts` stashed (`npm test -- tests/view/map-catalog.test.mjs`, exit 1, only that case) and passing with it.

### Results of the tests that failed for the slice, on the base

Measured on the slice's base (`b6154d93`, the working tree before my edits; the base's `dist` was built by the test command):

| Test | On the base |
|---|---|
| `catalog-lines.test.mjs`: region's counter; solved map folds; facts of a row; „Postęp” empty places; „Postęp” rungs; counters of „Dokąd” and „Postęp” | fail (6) |
| `map-catalog.test.mjs`: catalog opens on „Dokąd”; a region with no solved map; „Postęp” empty places; typed text finds open maps; every row is a link | fail (5) |

All eleven are the cases the slice's Goal names as following the new maps; all pass now.

## Checks (command, exit code)

- `npm test -- tests/view/catalog-lines.test.mjs` — 0 (16 pass)
- `npm test -- tests/view/map-catalog.test.mjs` — 0 (14 pass)
- `npm run typecheck` — 0
- `npx eslint src/browser/view/catalog-lines.ts tests/view/catalog-lines.test.mjs tests/view/map-catalog.test.mjs` — 0
- `npx prettier --check` on the same three files — 0
- `npm test -- tests/view/maps-screen.test.mjs` — 0 (52 pass)
- `npm test -- tests/view/map-lines.test.mjs` — 0 (17 pass)
- `npm test -- tests/invariants/test_content_identifiers.py` — 0
- `npm test -- tests/invariants/test_browser_view_framework.py` — 0
- `npm test -- tests/invariants/test_browser_view_token_values.py` — 0
- `python -B .the-way/elements/common/foundation_check.py` — 0 (0 errors)
- Not run: `npm test` (the full gate; the handoff keeps it for the orchestrator), `check_instructions.py` (no instruction file changed). The size rule: `catalog-lines.ts` is 480 lines, far below the 800-line and 200-line-function limits of `tests/quality/eslint-size-rules.mjs`; I did not run `tests/quality/test_function_and_file_size.py`.

## Own-work check

Requirement most likely not met: the fact stands in the old game's place (after the streak and „do pokonania”, before „⊘ wnosisz”), with the item's name from the data and a capital letter, and the new maps stand as the Goal says (Zbocze in a region of its own, the jar after Las — matecznik). Check: the first case above (hand-written expectation, a made-up item to expose a hard-coded stone, the record kept last), and the running game (below). It showed: the order and text are right; Zbocze is in „Zbocze · 0 z 1”; the jar after the matecznik.

## Walk of the running product (walkthrough.md)

The change alters what a screen shows (the facts of a row of the catalog on the screen Mapy), so a walk was made. The slice's passages of the task: To do 3 (the fact „10 × Kamień” in the row of the catalog, after the streak and the attacks).

Plan and verdicts (Windows 11, Chromium under `playwright-cli` 0.1.22, `npm run local`, the game at an address `https://127.0.0.1:<port>` of the start, an account at `example.test` made through `POST /api/accounts`, a saved state sent by `PUT /api/saved-game` with Las — wataha solved, so Zbocze and the jar are open):

| Case | By what | Verdict |
|---|---|---|
| Computer layout, page area 1280 × 720, no touch: row of Zbocze in „Dokąd” reads „8 h · 10 × Kamień · bez ognia 33 min · krok 8 min” under the header „Zbocze · 0 z 1”, after Las; the Las region lists Las — głębiej II, Las — matecznik, Las — jar and „▸ 4 rozwiązane” | browser, DOM text and a screenshot | right |
| Phone layout, page area 360 × 740 with touch: same rows; the fact does not cross its frame, breaks between facts | browser, the measurement of the skill: `scrollsToTheSide` false, `contentWiderThanItsBox` [], `outsideTheWindow` [], `controlsSmallerThan48` [] | right |
| „Postęp” at 360 px (tap): Zbocze after Las with the same fact; the measurement again empty | browser, tap and the measurement | right |
| Side observation | — | none: no console error read (I did not read the console list; see below) |

What I did not check: „Co daje” in a real browser (its rows hold the stock of a resource, not these facts; the lines' tests cover it); Firefox, Edge and a real phone (the skill leaves them to the human); the card of Zbocze and its „Żąda” table (Slice 21's work); the console of the page was not read. Nothing fell wrong, so no correction.

Screenshots: two (computer and phone layout) were inspected and are not shown: the handoff does not ask for a screenshot for the request, and pushing to the public screenshots repository is an outside action I did not take on my own. They were removed with the working copies.

## Choices

- **A local `capitalized(word)` in `catalog-lines.ts`** (a third copy of a two-line helper that `combat-line.ts` and `chronicle-entries.ts` each hold privately). Rejected: exporting one shared function and changing those two files — outside the slice's *Change* list. Cost if wrong: three copies of two lines; merging them is a small later refactor.
- **The fact stands in the default role** (`text-secondary`), as the rule lists the facts and as the old game's fact is plain; `role: "text"` stays for the record only. Cost if wrong: one `role` field.
- **The Good/Bad lines of the Mapy rule name the Zbocze row** as well as the list of facts. A Bad example I added: „10 × kamień” in lower case or after „⊘ wnosisz”. Cost if wrong: two phrases in the guide.
- **Did not touch D-325.** Its text does not name the item fact, and the handoff gives no decision change for this slice; the task freezes the fact under D-325. If the orchestrator wants the decision's text or its *Verification* to name it, that goes through `the-way-record-decision`, not through me.

## Reaches beyond the handoff

- `src/browser/view/map-lines.ts` (`holdRow`, lines 100-165) and `src/browser/sim/data/items.ts` (the `ItemDef`, `name`) — to place the name and the count as Slice 21 does.
- `src/browser/sim/data/maps.ts` (lines 285-470) and a one-off script printing the order of `MAPS` — to derive the expected order, regions and openers.
- `tests/quality/eslint-size-rules.mjs` — the limits of D-425.
- `the old game's repository, src\components\probe\mapFacts.ts` (lines 15-40) — the old game's row, named by the task.
- `.claude/skills/loop2-play/SKILL.md`, `.claude/skills/loop2-play/compose-state.mjs`, `.the-way/task-cycle/change/ui_check.md`, `.the-way/task-cycle/change/walkthrough.md` — the real-browser check.
- Other tests run as the handoff asks for the reach of the change: `tests/view/maps-screen.test.mjs`, `tests/view/map-lines.test.mjs`, three invariants.

## Working copies

All in `.runs/executor-22/` of the worktree: the output files of the runs, a one-off script that composed a state, the state, the two screenshots, the log of `npm run local`. The directory and `.playwright-cli/` were removed. The browser session was closed (`playwright-cli close`) and the start stopped (`npm run local:stop`: one start stopped); no process of this worktree remained. `.runs/local-start/` holds the database of my start, which the skill says is no leftover.

## Unread material

- `foundations/part_map.md:3-32` — read with each line cut at 400 characters (the `browser-view` paragraph's long first line was cut); the file list and the trust boundary were read.
- `task-frozen.md` — not opened; the passage of To do 3 came word for word in the handoff.
- `guidelines/coding.md`, `coding-browser-module.md`, `testing.md`, `styleguide-browser-view.md` — read whole.
- `foundations/decisions.md` D-325 — read whole (10570-10601).

## Searches not found or unclear

- None not found. Unclear: the handoff's „case first” (in the Goal) — I read it as „write the new case first”, and wrote it before the code; it stands first in the file.
- The handoff's *Checks* line does not list the invariant tests and `maps-screen`; the dispatch message does, and I ran them.
