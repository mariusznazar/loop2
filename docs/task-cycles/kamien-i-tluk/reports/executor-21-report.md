# Report of the executor of Slice 21 — the card's „Żąda” row of pieces in the backpack

**Status:** done with concerns (one concern: the drawing in `map-card.tsx` has no automated test inside this slice's *Change*; see "Concerns").

**Commit** (branch `task/kamien-i-tluk`, base `7f059db13aec21b7026b807ed010441d8d845f22`): `b6154d93` — one commit, added by path.

## Files changed (added / removed lines, `git diff --numstat 7f059db1 HEAD`)

| File | + | - |
|---|---|---|
| `src/browser/view/map-lines.ts` | 25 | 0 |
| `src/browser/view/map-card.tsx` | 16 | 3 |
| `tests/view/map-lines.test.mjs` | 73 | 5 |
| `guidelines/styleguide-browser-view.md` | 12 | 4 |

## What was made

- `map-lines.ts`: `HoldRow` (`{ icon, text, sentence }`) and `holdRow(map)`. It reads `map.solving.backpackItem` (`{ item, count }`); null where the condition asks no pieces; otherwise the icon and the name of the item come from `ITEMS[item]` (no item name or id written in code, so `content-identifiers` is untouched), the text is `${count} × ${name} w plecaku`, the sentence is the constant „w tej samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz”. `demandRows` is unchanged: the pieces are no row of the label/value table (Zbocze's table holds the streak alone).
- `map-card.tsx`: in the part „Żąda”, between the table and the sentence of the solving condition, a `ul.maps-card-lines` with one `CardEntry` (class `maps-card-hold`): the item's icon in its column, the text as the head (`text`), the sentence as `p.maps-card-detail` (`text-secondary`, detail size). No new CSS: the existing classes of „Leży tu” already give the role and size the *Goal* names; `maps-screen.css` is untouched.
- `tests/view/map-lines.test.mjs`: two new cases for `holdRow` (written first), one for `demandRows(slope)`, and the existing cases follow the new maps (see below).
- `guidelines/styleguide-browser-view.md`, rule „The screen Mapy”: the paragraph of the card names the row, its icon (mask, D-43), its roles and the sentence under it, and says the words and the icon come from the item's data and that a map whose condition asks no pieces has no row; the *Good* line gains the card of Zbocze, the *Bad* line gains the stones as a number alone / without the icon / without the sentence / the sentence in `text`.

## Choice made (with the way rejected)

The row is drawn as an entry under the table (icon column + head + detail, the shape of the rows of „Leży tu”), not as a row of the label/value `dl`. Rejected: a `TableRow` with a label and a value — the text of the decision and of the task is one phrase, „10 × kamień w plecaku”, which a label/value split would break („w plecaku” as a label would read after the number in the wrong order), and a row spanning both columns of the grid needs a new CSS rule in `maps-screen.css`, which is outside this slice's *Change*. Cost if wrong: if the human wants it inside the `dl` grid, `holdRow` stays and only `map-card.tsx` and one CSS rule change.

## Tests and checks

The failing run first (new cases, with `holdRow` a stub returning null so the test reaches its assertion):
- `npm test -- tests/view/map-lines.test.mjs` → exit 1; two failures, both for the expected reason: `+ null - { icon: 'rock', sentence: …, text: '10 × kamień w plecaku' }` (the Zbocze case) and the same for the made-up case. `pass 15 / fail 2`.

On the slice's base (before any change of mine), the test that failed for this slice:
- `npm test -- tests/view/map-lines.test.mjs` on the base worktree → exit 1, one failure, „the list of maps hides maps until their prerequisites are solved …”: `sendMaps()` returned `slope` and `forestRavine` (the new maps) that the expected list lacked. It failed on the base too and is repaired by this slice (the *Goal*: „follows the new maps”).

After the change (all run in the worktree, after `git add`; no new file was created):
- `npm test -- tests/view/map-lines.test.mjs` → exit 0 (`pass 17 / fail 0`).
- `npm test -- tests/view/maps-screen.test.mjs` → exit 0 (`pass 52 / fail 0`).
- `npm test -- tests/invariants/test_content_identifiers.py` → exit 0 (5 tests OK).
- `npm run typecheck` → exit 0.
- `npx eslint src/browser/view/map-lines.ts src/browser/view/map-card.tsx tests/view/map-lines.test.mjs` → exit 0.
- `npx prettier --check` on the same three files → exit 0.
- `python -B .the-way/elements/common/foundation_check.py` → exit 0, „0 errors” (it checks the edited guideline and the `decision:` lines of the test).
- View invariants my change can reach: `npm test -- tests/invariants/test_browser_view_framework.py`, `…test_browser_view_token_values.py`, `…test_browser_view_focus_outline.py` → all exit 0.
- Not run: `npm test` (the full gate; not mine, as the handoff says); the Python quality checks and the other invariants, not reached by this change.

`decision:` lines: the new and changed cases carry `// decision: D-327 "The card of a map follows the card of the predecessor game"`, the start of the first sentence of D-327, which holds the row; `foundation_check.py` accepted them.

### Test changes that follow the new maps (and why)

- `sendMaps` cases: `slope` (opened by Las — głębiej) and `forestRavine` (opened by Las — wataha) are in the lists after `forestDeep4`/`forestLair` in the data's order (D-466): the full list, the list after Las — głębiej, after Las — wataha, and the two rung cases (`slope` stands after `forestDeep3` / `forestDeep4` because Las — głębiej alone opens it). Cause: the requirement of the task (the new maps), not a weakened assertion.
- `goalSentence` list gains `slope` („Osiem godzin bez jednej zmiany programu, z dziesięcioma kamieniami w plecaku.”, the sentence the task gives) and `forestRavine`; `demandRows` gains `forestRavine` (streak 9 h and 5 to beat with `fox-head`).

## Own-work check (section 3)

Requirement most likely not met: „w tej samej minucie … nie zdobyć raz” stands under the row **in the role and size of the other notes of the table**, and the words and the icon come from the item's data. Checks: (a) the test compares `holdRow(slope)` with the literal object, and a made-up condition with the club (3 pieces) and the stick (12 pieces, no streak) shows that item and count are read from the condition, and that five maps without the requirement give null; (b) in the running game (below) the DOM of „Żąda” on the card of Zbocze was read: `ul.maps-card-lines > li.maps-card-entry.maps-card-hold` with a mask icon `/icons/rock.svg`, `p.maps-card-entry-head` „10 × kamień w plecaku”, `p.maps-card-detail` the sentence (the class `maps-card-detail` is `text-secondary` at `--font-size-detail`, the same as the detail of „Leży tu” and the sentence of the condition); the card of Las — głębiej has no `.maps-card-hold` and its table holds „passa 9 h”, „do pokonania 2”.

## Walk through the running product (`walkthrough.md`)

The change alters what the card of a map shows, so the walk was made. Where: Windows 11, Chromium through `playwright-cli` 0.1.22, `npm run local`, address of the start `https://127.0.0.1:55099` (since stopped). State: a new account (`agent@example.test`), one character, composed with the functions of the built simulation and sent by the ordinary save request: `solvedMaps = [forestEdge, forest, forestDeep]` so that Zbocze is open (a new game opens only Skraj lasu).

| Case | By what | Verdict |
|---|---|---|
| The card of Zbocze at a page area 1280 × 720, no touch: „Żąda” holds „passa 8 h”, then the row „10 × kamień w plecaku” with the stone's icon, then the sentence of the same minute, then the sentence of the condition | browser, desktop session, address `#/mapy/slope`, DOM read and a screenshot looked at | as required; the row stands right under the table, the sentence is in the secondary colour at the detail size, the stone icon is drawn in the colour of the text beside it |
| The same at a page area 360 × 740 with touch (phone layout, `cli.phone.config.json`), reached by tapping „Mapy” and then the address `#/mapy/slope` | browser, phone session; the measurement of the skill | as required; the row and the sentence wrap inside the column. Measurement: `scrollsToTheSide` false, `contentWiderThanItsBox` [], `outsideTheWindow` [], `controlsSmallerThan48` [] |
| A map whose condition asks no pieces has no row (Las — głębiej) | browser, phone session, DOM | as required: no `.maps-card-hold`, the table holds „passa 9 h” and „do pokonania 2” |
| Console of the page | `playwright-cli console error` | only the ordinary 401 of the account request before sign-in and the 404 of the favicon; no `uncaught` line |
| side observation | — | the row sits directly under the table without a gap beyond the table's own spacing; it reads as part of „Żąda” — noted, no change |

What I did not check: the phone layout at 1100 px (no fault seen at 360 px; the row has no layout rule of its own); Firefox and Edge (the style guide leaves them to the human); a map whose condition asks pieces with an item other than the stone (only Zbocze exists in the data, other items are covered by the unit test); the selection of the row by keyboard (it is no control). The screenshots were looked at and are **not shown** to the human: the handoff does not ask for a screenshot to show, so nothing was pushed to the screenshots repository and the files were removed with my working directory. Nothing fell wrong in the walk. No error outside the task's scope was seen.

## Reaches beyond the handoff

- `.the-way/product-guidelines/styleguide/SKILL.md` and `.the-way/product-guidelines/styleguide/template.md` were looked for to see how a rule of the style guide is written (the skill of the-way for the styleguide is a refinement skill, not a method for editing one rule); only `SKILL.md` was read, since it says the cycle's author writes the file under the template. I wrote the paragraph in the form of the rule's existing paragraph.
- `guidelines/testing.md` was read in three reads (the Read was limited by the size of the output); the `decision:` line rules of `.the-way/elements/decisions/template.md` (sections "Verification") were read in part, by their lines (140-160, 268-292), to be sure the quotation begins at the start of a sentence.
- The old game's `the old game's repository, src\components\probe\MapPage.tsx:150-215` was read in part (how the predecessor's card draws this row: icon, text and a sub-line); D-327 says the row stands as on the predecessor's card.
- `src/browser/view/status-row.ts` and `src/browser/maps-screen.css:225-405, 580-622` were read as the neighbours of the change (the existing words of the same item in the header; the card's styles).

## Concerns

1. **The drawing in `map-card.tsx` has no automated test.** `tests/view/maps-screen.test.mjs` (not in this slice's *Change*) has no case for the card of a map with the row; a mutation that drops the row from the card would pass the tests of this slice (it was caught only by the walk). Recommended: a case in `tests/view/maps-screen.test.mjs` that opens the card of Zbocze and reads the row, its icon and the sentence, and the card of Las — głębiej with none. I made none: the file is outside the slice. The orchestrator may add it to a later slice.
2. The row is not a row of the `dl` grid (see "Choice made"). If the human wants the row inside the grid, a CSS rule in `maps-screen.css` is needed (outside this slice's *Change*).

## Mutation in the head (section 2)

`holdRow`: a count taken as the item's count of pieces, a name or icon fixed in code, the sentence left out or changed, a null turned into a row for a map without the requirement, a row for a requirement with count 0 — the first four are caught by the two cases; the last (count 0) is not a case the data can give (a count of a condition is above zero by the data's own check) and has no test. `map-card.tsx`: row dropped or drawn before the table — not caught by a test (Concern 1).

## Working copies

My directory `.runs/executor-21/` (the composed state, the script, the logs of the checks, two screenshots) stood in the worktree; it is removed. The game start (`npm run local`) is stopped (`npm run local:stop` said „Local starts stopped: 1” and, on a second call, 0); the Playwright session is closed; `.playwright-cli/` is deleted. No other working copy, no worktree, no clone.

## Unread material

none — every file and entry the handoff names was read whole: `guidelines/coding.md`, `coding-browser-module.md`, `testing.md` (in three reads), `styleguide-browser-view.md` (all 2121 lines, in reads of 150-400 lines), `foundations/part_map.md:3-32`, `foundations/decisions.md` D-327 (10621-10670), `foundations/invariants.md:236-246`, `tests/view/map-lines.test.mjs` and the three code files whole; the two passages of the task came in the handoff. `src/browser/AGENTS.md` (named by `AGENTS.md`), `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `ui_check.md`, `walkthrough.md` and `.claude/skills/loop2-play/SKILL.md` were read whole.

## Searches not found or unclear

- No text in the foundation or the task says how the row sits in the label/value table of „Żąda” (a row with its own phrase and no label); the decision gives only the phrase, the icon and the sentence. I chose the entry shape of „Leży tu” (see "Choice made").
- The style guide has no rule on the vertical gap between the table and the row; none was added, and the walk showed none needed.
